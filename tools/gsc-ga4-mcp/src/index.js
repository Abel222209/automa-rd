// Custom MCP (solo lectura) de Google Search Console + GA4 para Stitch Loop.
// Cloudflare Worker sin dependencias externas. Transporte: MCP Streamable HTTP
// (JSON-RPC 2.0, sin sesiones ni SSE: cada POST es independiente).
//
// Seguridad:
// - Bearer token separado por proyecto; el proyecto se deduce del token y
//   ningún parámetro de las herramientas puede cambiarlo.
// - Cuenta de servicio de Google con alcances de solo lectura.
// - Sin herramientas de escritura.

const PROTOCOL_VERSION = "2025-06-18";
const SERVER_INFO = { name: "gsc-ga4-readonly", version: "1.0.0" };

const GOOGLE_SCOPES = [
  "https://www.googleapis.com/auth/webmasters.readonly",
  "https://www.googleapis.com/auth/analytics.readonly",
];
const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GSC_API = "https://www.googleapis.com/webmasters/v3";
const URL_INSPECTION_API =
  "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect";
const GA4_API = "https://analyticsdata.googleapis.com/v1beta";

const KEY_EVENTS = ["whatsapp_click", "phone_click", "quote_form_submit"];

// Proyectos fijos. El siteUrl de Search Console se puede ajustar con una
// variable no secreta cuando se confirme el identificador exacto
// (propiedad de dominio "sc-domain:..." o de prefijo URL "https://.../").
const PROJECTS = {
  sol_caribe: {
    id: "sol_caribe",
    label: "Sol Caribe RD",
    domain: "solcariberd.com",
    ga4PropertyId: "569356415",
    tokenEnv: "SOL_CARIBE_MCP_TOKEN",
    siteUrlEnv: "SOL_CARIBE_GSC_SITE_URL",
  },
  automatiza: {
    id: "automatiza",
    label: "Automatiza RD",
    domain: "automatizard.com",
    ga4PropertyId: "569301262",
    tokenEnv: "AUTOMATIZA_MCP_TOKEN",
    siteUrlEnv: "AUTOMATIZA_GSC_SITE_URL",
  },
};

const MAX_LIMIT = 1000;
const RATE_LIMIT_PER_MINUTE = 60;
const RATE_LIMIT_PER_DAY = 1000;
const URL_INSPECTION_PER_DAY = 20;
const CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 horas
const CACHE_MAX_ENTRIES = 200;

// Estado en memoria del isolate (se reinicia cuando Cloudflare recicla el
// isolate; para límites duros se recomienda además una regla de rate
// limiting de Cloudflare al desplegar).
const rateBuckets = new Map(); // projectId -> { minute: number[], day: number[], inspections: number[] }
const responseCache = new Map(); // key -> { expiresAt, value }
let googleTokenCache = null; // { accessToken, expiresAt, email }

export function __resetStateForTests() {
  rateBuckets.clear();
  responseCache.clear();
  googleTokenCache = null;
}

class RpcError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}

class ToolError extends Error {}

// ---------- Utilidades ----------

function timingSafeEqual(a, b) {
  const enc = new TextEncoder();
  const ba = enc.encode(String(a));
  const bb = enc.encode(String(b));
  let diff = ba.length ^ bb.length;
  const len = Math.max(ba.length, bb.length);
  for (let i = 0; i < len; i++) {
    diff |= (ba[i % Math.max(ba.length, 1)] || 0) ^ (bb[i % Math.max(bb.length, 1)] || 0);
  }
  return diff === 0 && ba.length === bb.length && ba.length > 0;
}

function base64UrlEncode(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function jsonResponse(body, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json", ...extraHeaders },
  });
}

function rpcResult(id, result) {
  return { jsonrpc: "2.0", id, result };
}

function rpcError(id, code, message) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

function toolTextResult(data) {
  return {
    content: [{ type: "text", text: JSON.stringify(data) }],
    isError: false,
  };
}

function toolErrorResult(message) {
  return {
    content: [{ type: "text", text: message }],
    isError: true,
  };
}

function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

// Rango [start, end] de `days` días terminando hoy (UTC), y el período
// anterior de la misma duración.
function dateRanges(days, now = new Date()) {
  const end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const start = new Date(end.getTime() - (days - 1) * 86400000);
  const prevEnd = new Date(start.getTime() - 86400000);
  const prevStart = new Date(prevEnd.getTime() - (days - 1) * 86400000);
  return {
    current: { startDate: isoDate(start), endDate: isoDate(end) },
    previous: { startDate: isoDate(prevStart), endDate: isoDate(prevEnd) },
  };
}

function round(value, decimals = 4) {
  if (typeof value !== "number" || !Number.isFinite(value)) return value;
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

function pctChange(current, previous) {
  if (!previous) return current ? null : 0;
  return round(((current - previous) / previous) * 100, 1);
}

// ---------- Validación de entradas ----------

function validateArgs(args, spec) {
  if (args === undefined) args = {};
  if (typeof args !== "object" || args === null || Array.isArray(args)) {
    throw new ToolError("Los argumentos deben ser un objeto JSON.");
  }
  for (const key of Object.keys(args)) {
    if (!(key in spec)) {
      throw new ToolError(
        `Parámetro no permitido: ${key}. El proyecto lo fija el token; no se aceptan project/site/property.`
      );
    }
  }
  const out = {};
  for (const [key, rule] of Object.entries(spec)) {
    const value = args[key];
    if (value === undefined) {
      if (rule.required) throw new ToolError(`Falta el parámetro obligatorio: ${key}.`);
      if (rule.default !== undefined) out[key] = rule.default;
      continue;
    }
    out[key] = rule.parse(value, key);
  }
  return out;
}

function intRule({ min, max, def }) {
  return {
    default: def,
    parse(value, key) {
      if (!Number.isInteger(value) || value < min || value > max) {
        throw new ToolError(`${key} debe ser un entero entre ${min} y ${max}.`);
      }
      return value;
    },
  };
}

const daysRule = (max) => intRule({ min: 1, max, def: 28 });
const limitRule = () => intRule({ min: 1, max: MAX_LIMIT, def: 100 });

function enumRule(values, { required = false, def } = {}) {
  return {
    required,
    default: def,
    parse(value, key) {
      if (!values.includes(value)) {
        throw new ToolError(`${key} debe ser uno de: ${values.join(", ")}.`);
      }
      return value;
    },
  };
}

const countryRule = {
  parse(value, key) {
    if (typeof value !== "string" || !/^[a-z]{3}$/.test(value)) {
      throw new ToolError(`${key} debe ser un código de país ISO de 3 letras en minúscula (ej. "dom", "usa").`);
    }
    return value;
  },
};

const deviceRule = enumRule(["DESKTOP", "MOBILE", "TABLET"]);

// ---------- Autenticación MCP (token por proyecto) ----------

function authenticate(request, env) {
  const header = request.headers.get("authorization") || "";
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  if (!match) return null;
  const presented = match[1].trim();
  for (const project of Object.values(PROJECTS)) {
    const expected = env[project.tokenEnv];
    // Falla cerrada si el secreto no está configurado o es demasiado corto.
    if (typeof expected !== "string" || expected.length < 16) continue;
    if (timingSafeEqual(presented, expected)) return project;
  }
  return null;
}

function checkRateLimit(project, toolName, now = Date.now()) {
  let bucket = rateBuckets.get(project.id);
  if (!bucket) {
    bucket = { minute: [], day: [], inspections: [] };
    rateBuckets.set(project.id, bucket);
  }
  bucket.minute = bucket.minute.filter((t) => now - t < 60000);
  bucket.day = bucket.day.filter((t) => now - t < 86400000);
  bucket.inspections = bucket.inspections.filter((t) => now - t < 86400000);
  if (bucket.minute.length >= RATE_LIMIT_PER_MINUTE) {
    throw new ToolError("Límite de llamadas por minuto alcanzado; espera un momento.");
  }
  if (bucket.day.length >= RATE_LIMIT_PER_DAY) {
    throw new ToolError("Límite diario de llamadas alcanzado para este proyecto.");
  }
  if (toolName === "url_inspection" && bucket.inspections.length >= URL_INSPECTION_PER_DAY) {
    throw new ToolError(
      `Cuota diaria de url_inspection alcanzada (${URL_INSPECTION_PER_DAY}/día por proyecto).`
    );
  }
  bucket.minute.push(now);
  bucket.day.push(now);
  if (toolName === "url_inspection") bucket.inspections.push(now);
}

// ---------- Google: cuenta de servicio (JWT RS256 con WebCrypto) ----------

export function buildJwtClaims(email, nowSeconds) {
  return {
    iss: email,
    scope: GOOGLE_SCOPES.join(" "),
    aud: GOOGLE_TOKEN_URL,
    iat: nowSeconds,
    exp: nowSeconds + 3600,
  };
}

function pemToArrayBuffer(pem) {
  let value = String(pem).trim();
  // Acepta el JSON completo de la cuenta de servicio o el valor entre comillas,
  // formatos comunes al pegar el secreto en Cloudflare.
  if (value.startsWith("{")) {
    try {
      const parsed = JSON.parse(value);
      if (typeof parsed.private_key === "string") value = parsed.private_key;
    } catch {
      // Sigue con la extracción del bloque PEM de abajo.
    }
  }
  value = value.replace(/^["']|["']$/g, "");
  const normalized = value.replace(/\\n/g, "\n");
  const block = normalized.match(
    /-----BEGIN [^-]+-----([\s\S]*?)-----END [^-]+-----/
  );
  const base64 = (block ? block[1] : normalized).replace(/[^A-Za-z0-9+/=]/g, "");
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

export async function buildServiceAccountJwt(email, privateKeyPem, nowSeconds) {
  const enc = new TextEncoder();
  const header = base64UrlEncode(enc.encode(JSON.stringify({ alg: "RS256", typ: "JWT" })));
  const payload = base64UrlEncode(enc.encode(JSON.stringify(buildJwtClaims(email, nowSeconds))));
  const signingInput = `${header}.${payload}`;
  const key = await crypto.subtle.importKey(
    "pkcs8",
    pemToArrayBuffer(privateKeyPem),
    { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = await crypto.subtle.sign(
    "RSASSA-PKCS1-v1_5",
    key,
    enc.encode(signingInput)
  );
  return `${signingInput}.${base64UrlEncode(new Uint8Array(signature))}`;
}

async function getGoogleAccessToken(env, fetchImpl) {
  const email = env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = env.GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY;
  if (!email || !privateKey) {
    throw new ToolError(
      "Faltan los secretos GOOGLE_SERVICE_ACCOUNT_EMAIL / GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY en el Worker."
    );
  }
  const now = Date.now();
  if (
    googleTokenCache &&
    googleTokenCache.email === email &&
    googleTokenCache.expiresAt > now + 60000
  ) {
    return googleTokenCache.accessToken;
  }
  const jwt = await buildServiceAccountJwt(email, privateKey, Math.floor(now / 1000));
  const response = await fetchImpl(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion: jwt,
    }).toString(),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !data.access_token) {
    throw new ToolError(
      `Google rechazó el intercambio de token (HTTP ${response.status}). Revisa la cuenta de servicio y sus accesos.`
    );
  }
  googleTokenCache = {
    accessToken: data.access_token,
    expiresAt: now + (data.expires_in ? data.expires_in * 1000 : 3600000),
    email,
  };
  return data.access_token;
}

async function googleFetch(env, deps, url, options = {}) {
  const fetchImpl = deps.fetchImpl || globalThis.fetch;
  const accessToken = deps.getAccessToken
    ? await deps.getAccessToken()
    : await getGoogleAccessToken(env, fetchImpl);
  const response = await fetchImpl(url, {
    ...options,
    headers: {
      authorization: `Bearer ${accessToken}`,
      "content-type": "application/json",
      ...(options.headers || {}),
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const detail =
      (data && data.error && (data.error.message || data.error.status)) || "sin detalle";
    throw new ToolError(`Error de Google API (HTTP ${response.status}): ${String(detail).slice(0, 300)}`);
  }
  return data;
}

// ---------- Search Console ----------

function siteUrlFor(project, env) {
  const configured = env[project.siteUrlEnv];
  if (typeof configured === "string" && configured.trim()) return configured.trim();
  return `sc-domain:${project.domain}`;
}

async function gscQuery(env, deps, project, body) {
  const siteUrl = encodeURIComponent(siteUrlFor(project, env));
  const data = await googleFetch(
    env,
    deps,
    `${GSC_API}/sites/${siteUrl}/searchAnalytics/query`,
    { method: "POST", body: JSON.stringify({ dataState: "all", ...body }) }
  );
  return data.rows || [];
}

function gscFilters({ country, device }) {
  const filters = [];
  if (country) filters.push({ dimension: "country", operator: "equals", expression: country });
  if (device) filters.push({ dimension: "device", operator: "equals", expression: device });
  return filters.length ? [{ groupType: "and", filters }] : undefined;
}

function mapGscRows(rows, dimensions) {
  return rows.map((row) => {
    const out = {};
    dimensions.forEach((dimension, i) => {
      out[dimension] = row.keys ? row.keys[i] : undefined;
    });
    out.clicks = row.clicks ?? 0;
    out.impressions = row.impressions ?? 0;
    out.ctr = round(row.ctr ?? 0);
    out.position = round(row.position ?? 0, 1);
    return out;
  });
}

async function seoOverview(env, deps, project, args) {
  const { days } = validateArgs(args, { days: daysRule(240) });
  const ranges = dateRanges(days);
  const [currentRows, previousRows] = await Promise.all([
    gscQuery(env, deps, project, { ...ranges.current, rowLimit: 1 }),
    gscQuery(env, deps, project, { ...ranges.previous, rowLimit: 1 }),
  ]);
  const summarize = (rows) => {
    const row = rows[0] || {};
    return {
      clicks: row.clicks ?? 0,
      impressions: row.impressions ?? 0,
      ctr: round(row.ctr ?? 0),
      position: round(row.position ?? 0, 1),
    };
  };
  const current = summarize(currentRows);
  const previous = summarize(previousRows);
  return {
    project: project.id,
    domain: project.domain,
    period: ranges.current,
    previousPeriod: ranges.previous,
    current,
    previous,
    changePct: {
      clicks: pctChange(current.clicks, previous.clicks),
      impressions: pctChange(current.impressions, previous.impressions),
      ctr: pctChange(current.ctr, previous.ctr),
      position: pctChange(current.position, previous.position),
    },
    note: "Posición: menor es mejor. Datos de Search Console con dataState=all.",
  };
}

async function searchConsoleQueries(env, deps, project, args) {
  const { days, limit, country, device } = validateArgs(args, {
    days: daysRule(480),
    limit: limitRule(),
    country: countryRule,
    device: deviceRule,
  });
  const range = dateRanges(days).current;
  const rows = await gscQuery(env, deps, project, {
    ...range,
    dimensions: ["query"],
    rowLimit: limit,
    dimensionFilterGroups: gscFilters({ country, device }),
  });
  return {
    project: project.id,
    period: range,
    filters: { country: country ?? null, device: device ?? null },
    rows: mapGscRows(rows, ["query"]),
  };
}

async function searchConsolePages(env, deps, project, args) {
  const { days, limit } = validateArgs(args, {
    days: daysRule(480),
    limit: limitRule(),
  });
  const range = dateRanges(days).current;
  const rows = await gscQuery(env, deps, project, {
    ...range,
    dimensions: ["page", "query"],
    rowLimit: MAX_LIMIT,
  });
  const byPage = new Map();
  for (const row of rows) {
    const [page, query] = row.keys || [];
    if (!page) continue;
    let entry = byPage.get(page);
    if (!entry) {
      entry = { page, clicks: 0, impressions: 0, positionWeighted: 0, topQueries: [] };
      byPage.set(page, entry);
    }
    entry.clicks += row.clicks ?? 0;
    entry.impressions += row.impressions ?? 0;
    entry.positionWeighted += (row.position ?? 0) * (row.impressions ?? 0);
    entry.topQueries.push({
      query,
      clicks: row.clicks ?? 0,
      impressions: row.impressions ?? 0,
      position: round(row.position ?? 0, 1),
    });
  }
  const pages = [...byPage.values()]
    .map((entry) => ({
      page: entry.page,
      clicks: entry.clicks,
      impressions: entry.impressions,
      ctr: entry.impressions ? round(entry.clicks / entry.impressions) : 0,
      position: entry.impressions
        ? round(entry.positionWeighted / entry.impressions, 1)
        : 0,
      topQueries: entry.topQueries
        .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
        .slice(0, 3),
    }))
    .sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions)
    .slice(0, limit);
  return {
    project: project.id,
    period: range,
    rows: pages,
    note: "Agregado desde filas página+consulta (máx. 1000 filas de origen); consultas anonimizadas pueden no aparecer.",
  };
}

async function searchConsoleBreakdown(env, deps, project, args) {
  const { days, limit, dimension } = validateArgs(args, {
    days: daysRule(480),
    limit: limitRule(),
    dimension: enumRule(["country", "device", "searchAppearance", "date"], {
      required: true,
    }),
  });
  const range = dateRanges(days).current;
  const rows = await gscQuery(env, deps, project, {
    ...range,
    dimensions: [dimension],
    rowLimit: limit,
  });
  return {
    project: project.id,
    period: range,
    dimension,
    rows: mapGscRows(rows, [dimension]),
  };
}

async function urlInspection(env, deps, project, args) {
  const { url } = validateArgs(args, {
    url: {
      required: true,
      parse(value) {
        if (typeof value !== "string" || value.length > 2048) {
          throw new ToolError("url debe ser un texto de máximo 2048 caracteres.");
        }
        let parsed;
        try {
          parsed = new URL(value);
        } catch {
          throw new ToolError("url no es una URL válida.");
        }
        const allowedHosts = [project.domain, `www.${project.domain}`];
        if (
          parsed.protocol !== "https:" ||
          !allowedHosts.includes(parsed.hostname) ||
          parsed.username ||
          parsed.password ||
          (parsed.port && parsed.port !== "443")
        ) {
          throw new ToolError(
            `Solo se inspeccionan URLs https de ${project.domain} (o www.${project.domain}).`
          );
        }
        return parsed.toString();
      },
    },
  });
  const data = await googleFetch(env, deps, URL_INSPECTION_API, {
    method: "POST",
    body: JSON.stringify({
      inspectionUrl: url,
      siteUrl: siteUrlFor(project, env),
      languageCode: "es",
    }),
  });
  const result = data.inspectionResult || {};
  const index = result.indexStatusResult || {};
  return {
    project: project.id,
    url,
    verdict: index.verdict ?? null,
    coverageState: index.coverageState ?? null,
    indexingState: index.indexingState ?? null,
    robotsTxtState: index.robotsTxtState ?? null,
    pageFetchState: index.pageFetchState ?? null,
    lastCrawlTime: index.lastCrawlTime ?? null,
    googleCanonical: index.googleCanonical ?? null,
    userCanonical: index.userCanonical ?? null,
    mobileUsabilityVerdict: result.mobileUsabilityResult?.verdict ?? null,
    richResultsVerdict: result.richResultsResult?.verdict ?? null,
    inspectionResultLink: result.inspectionResultLink ?? null,
  };
}

async function sitemapsStatus(env, deps, project, args) {
  validateArgs(args, {});
  const siteUrl = encodeURIComponent(siteUrlFor(project, env));
  const data = await googleFetch(env, deps, `${GSC_API}/sites/${siteUrl}/sitemaps`, {
    method: "GET",
  });
  const sitemaps = (data.sitemap || []).map((item) => ({
    path: item.path ?? null,
    lastSubmitted: item.lastSubmitted ?? null,
    lastDownloaded: item.lastDownloaded ?? null,
    isPending: item.isPending ?? null,
    isSitemapsIndex: item.isSitemapsIndex ?? null,
    warnings: item.warnings ?? null,
    errors: item.errors ?? null,
    contents: (item.contents || []).map((content) => ({
      type: content.type ?? null,
      submitted: content.submitted ?? null,
      indexed: content.indexed ?? null,
    })),
  }));
  return { project: project.id, siteUrl: siteUrlFor(project, env), sitemaps };
}

// ---------- GA4 ----------

async function ga4Report(env, deps, project, body) {
  const data = await googleFetch(
    env,
    deps,
    `${GA4_API}/properties/${project.ga4PropertyId}:runReport`,
    { method: "POST", body: JSON.stringify(body) }
  );
  const dimensionNames = (data.dimensionHeaders || []).map((h) => h.name);
  const metricNames = (data.metricHeaders || []).map((h) => h.name);
  return (data.rows || []).map((row) => {
    const out = {};
    dimensionNames.forEach((name, i) => {
      out[name] = row.dimensionValues?.[i]?.value ?? null;
    });
    metricNames.forEach((name, i) => {
      const raw = row.metricValues?.[i]?.value;
      const numeric = raw === undefined ? null : Number(raw);
      out[name] = Number.isFinite(numeric) ? round(numeric) : raw ?? null;
    });
    return out;
  });
}

function keyEventsFilter() {
  return {
    filter: {
      fieldName: "eventName",
      inListFilter: { values: KEY_EVENTS, caseSensitive: true },
    },
  };
}

async function ga4Overview(env, deps, project, args) {
  const { days } = validateArgs(args, { days: daysRule(365) });
  const ranges = dateRanges(days);
  const overviewBody = (range) => ({
    dateRanges: [range],
    metrics: [
      { name: "sessions" },
      { name: "totalUsers" },
      { name: "engagedSessions" },
      { name: "engagementRate" },
      { name: "screenPageViews" },
    ],
  });
  const eventsBody = (range) => ({
    dateRanges: [range],
    dimensions: [{ name: "eventName" }],
    metrics: [{ name: "eventCount" }],
    dimensionFilter: keyEventsFilter(),
  });
  const [currentRows, previousRows, currentEvents, previousEvents] = await Promise.all([
    ga4Report(env, deps, project, overviewBody(ranges.current)),
    ga4Report(env, deps, project, overviewBody(ranges.previous)),
    ga4Report(env, deps, project, eventsBody(ranges.current)),
    ga4Report(env, deps, project, eventsBody(ranges.previous)),
  ]);
  const summarize = (rows, eventRows) => {
    const base = rows[0] || {
      sessions: 0,
      totalUsers: 0,
      engagedSessions: 0,
      engagementRate: 0,
      screenPageViews: 0,
    };
    const keyEvents = Object.fromEntries(KEY_EVENTS.map((name) => [name, 0]));
    for (const row of eventRows) {
      if (row.eventName in keyEvents) keyEvents[row.eventName] = row.eventCount ?? 0;
    }
    return { ...base, keyEvents };
  };
  const current = summarize(currentRows, currentEvents);
  const previous = summarize(previousRows, previousEvents);
  return {
    project: project.id,
    ga4PropertyId: project.ga4PropertyId,
    period: ranges.current,
    previousPeriod: ranges.previous,
    current,
    previous,
    changePct: {
      sessions: pctChange(current.sessions, previous.sessions),
      totalUsers: pctChange(current.totalUsers, previous.totalUsers),
      engagedSessions: pctChange(current.engagedSessions, previous.engagedSessions),
    },
    note: "El día actual en GA4 es parcial.",
  };
}

async function ga4PagesEvents(env, deps, project, args) {
  const { days, limit } = validateArgs(args, {
    days: daysRule(365),
    limit: limitRule(),
  });
  const range = dateRanges(days).current;
  const [pageRows, eventRows] = await Promise.all([
    ga4Report(env, deps, project, {
      dateRanges: [range],
      dimensions: [{ name: "pagePath" }],
      metrics: [{ name: "screenPageViews" }, { name: "sessions" }, { name: "totalUsers" }],
      orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
      limit,
    }),
    ga4Report(env, deps, project, {
      dateRanges: [range],
      dimensions: [{ name: "pagePath" }, { name: "eventName" }],
      metrics: [{ name: "eventCount" }],
      dimensionFilter: keyEventsFilter(),
      limit: MAX_LIMIT,
    }),
  ]);
  const eventsByPage = new Map();
  for (const row of eventRows) {
    if (!eventsByPage.has(row.pagePath)) {
      eventsByPage.set(
        row.pagePath,
        Object.fromEntries(KEY_EVENTS.map((name) => [name, 0]))
      );
    }
    if (row.eventName in eventsByPage.get(row.pagePath)) {
      eventsByPage.get(row.pagePath)[row.eventName] = row.eventCount ?? 0;
    }
  }
  return {
    project: project.id,
    period: range,
    rows: pageRows.map((row) => ({
      ...row,
      keyEvents:
        eventsByPage.get(row.pagePath) ??
        Object.fromEntries(KEY_EVENTS.map((name) => [name, 0])),
    })),
  };
}

async function ga4Audience(env, deps, project, args) {
  const { days } = validateArgs(args, { days: daysRule(365) });
  const range = dateRanges(days).current;
  const breakdown = (dimension) =>
    ga4Report(env, deps, project, {
      dateRanges: [range],
      dimensions: [{ name: dimension }],
      metrics: [{ name: "sessions" }, { name: "totalUsers" }, { name: "engagedSessions" }],
      orderBys: [{ metric: { metricName: "sessions" }, desc: true }],
      limit: 25,
    });
  const [sourceMedium, country, language, deviceCategory] = await Promise.all([
    breakdown("sessionSourceMedium"),
    breakdown("country"),
    breakdown("language"),
    breakdown("deviceCategory"),
  ]);
  return {
    project: project.id,
    period: range,
    sourceMedium,
    country,
    language,
    deviceCategory,
  };
}

// ---------- Registro de herramientas MCP ----------

const daysSchema = (max) => ({
  type: "integer",
  minimum: 1,
  maximum: max,
  default: 28,
  description: `Días hacia atrás incluyendo hoy (máx. ${max}).`,
});
const limitSchema = {
  type: "integer",
  minimum: 1,
  maximum: MAX_LIMIT,
  default: 100,
  description: "Máximo de filas (tope 1000).",
};

const TOOLS = [
  {
    name: "seo_overview",
    description:
      "Resumen Search Console del proyecto fijado por el token: clics, impresiones, CTR y posición, con comparación contra el período anterior.",
    inputSchema: {
      type: "object",
      properties: { days: daysSchema(240) },
      additionalProperties: false,
    },
    handler: seoOverview,
  },
  {
    name: "search_console_queries",
    description:
      "Consultas de Search Console con clics, impresiones, CTR y posición. Filtros opcionales por país (ISO 3 letras) y dispositivo.",
    inputSchema: {
      type: "object",
      properties: {
        days: daysSchema(480),
        limit: limitSchema,
        country: { type: "string", pattern: "^[a-z]{3}$" },
        device: { type: "string", enum: ["DESKTOP", "MOBILE", "TABLET"] },
      },
      additionalProperties: false,
    },
    handler: searchConsoleQueries,
  },
  {
    name: "search_console_pages",
    description:
      "Páginas con rendimiento en Search Console y sus consultas principales asociadas.",
    inputSchema: {
      type: "object",
      properties: { days: daysSchema(480), limit: limitSchema },
      additionalProperties: false,
    },
    handler: searchConsolePages,
  },
  {
    name: "search_console_breakdown",
    description:
      "Desglose Search Console por país, dispositivo, apariencia en búsqueda o fecha.",
    inputSchema: {
      type: "object",
      properties: {
        days: daysSchema(480),
        limit: limitSchema,
        dimension: {
          type: "string",
          enum: ["country", "device", "searchAppearance", "date"],
        },
      },
      required: ["dimension"],
      additionalProperties: false,
    },
    handler: searchConsoleBreakdown,
  },
  {
    name: "url_inspection",
    description:
      "Estado de indexación de una URL https del dominio del proyecto. Cuota baja: 20/día por proyecto.",
    inputSchema: {
      type: "object",
      properties: { url: { type: "string", maxLength: 2048 } },
      required: ["url"],
      additionalProperties: false,
    },
    handler: urlInspection,
  },
  {
    name: "sitemaps_status",
    description: "Sitemaps enviados a Search Console, errores y última lectura.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    handler: sitemapsStatus,
  },
  {
    name: "ga4_overview",
    description:
      "Resumen GA4: sesiones, usuarios, sesiones con interacción, vistas y eventos clave (whatsapp_click, phone_click, quote_form_submit), con período anterior.",
    inputSchema: {
      type: "object",
      properties: { days: daysSchema(365) },
      additionalProperties: false,
    },
    handler: ga4Overview,
  },
  {
    name: "ga4_pages_events",
    description: "Páginas más vistas en GA4 con sus eventos clave por página.",
    inputSchema: {
      type: "object",
      properties: { days: daysSchema(365), limit: limitSchema },
      additionalProperties: false,
    },
    handler: ga4PagesEvents,
  },
  {
    name: "ga4_audience",
    description:
      "Audiencia GA4 por fuente/medio, país, idioma y dispositivo (para zonas turísticas e idiomas).",
    inputSchema: {
      type: "object",
      properties: { days: daysSchema(365) },
      additionalProperties: false,
    },
    handler: ga4Audience,
  },
];

const TOOL_BY_NAME = new Map(TOOLS.map((tool) => [tool.name, tool]));

function publicToolList() {
  return TOOLS.map(({ name, description, inputSchema }) => ({
    name,
    description,
    inputSchema,
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: true },
  }));
}

// ---------- Protocolo MCP / JSON-RPC ----------

async function callTool(env, deps, project, params) {
  if (!params || typeof params.name !== "string") {
    throw new RpcError(-32602, "tools/call requiere params.name.");
  }
  const tool = TOOL_BY_NAME.get(params.name);
  if (!tool) throw new RpcError(-32602, `Herramienta desconocida: ${params.name}`);
  const args = params.arguments ?? {};

  const cacheKey = `${project.id}:${tool.name}:${JSON.stringify(args)}`;
  const cached = responseCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) return toolTextResult(cached.value);

  checkRateLimit(project, tool.name);
  // Auditoría mínima: fecha, proyecto y herramienta; sin tokens ni argumentos.
  console.log(
    JSON.stringify({ ts: new Date().toISOString(), project: project.id, tool: tool.name })
  );
  try {
    const data = await tool.handler(env, deps, project, args);
    if (responseCache.size >= CACHE_MAX_ENTRIES) {
      const oldest = responseCache.keys().next().value;
      responseCache.delete(oldest);
    }
    responseCache.set(cacheKey, { expiresAt: Date.now() + CACHE_TTL_MS, value: data });
    return toolTextResult(data);
  } catch (error) {
    if (error instanceof ToolError) return toolErrorResult(error.message);
    throw error;
  }
}

async function handleRpcMessage(env, deps, project, message) {
  if (!message || typeof message !== "object" || Array.isArray(message)) {
    return rpcError(null, -32600, "Invalid Request");
  }
  const isNotification = message.id === undefined || message.id === null;
  if (typeof message.method !== "string") {
    return isNotification ? null : rpcError(message.id, -32600, "Invalid Request");
  }
  if (isNotification) return null; // notificaciones: sin respuesta

  try {
    switch (message.method) {
      case "initialize": {
        const requested = message.params?.protocolVersion;
        return rpcResult(message.id, {
          protocolVersion:
            typeof requested === "string" && requested ? requested : PROTOCOL_VERSION,
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO,
          instructions:
            "Datos de solo lectura de Search Console y GA4. El proyecto lo fija el token Bearer; no intentes cambiar de proyecto con parámetros.",
        });
      }
      case "ping":
        return rpcResult(message.id, {});
      case "tools/list":
        return rpcResult(message.id, { tools: publicToolList() });
      case "tools/call":
        return rpcResult(message.id, await callTool(env, deps, project, message.params));
      default:
        return rpcError(message.id, -32601, `Method not found: ${message.method}`);
    }
  } catch (error) {
    if (error instanceof RpcError) return rpcError(message.id, error.code, error.message);
    console.error("Error interno MCP:", error?.message || error);
    return rpcError(message.id, -32603, "Internal error");
  }
}

export async function handleRequest(request, env = {}, deps = {}) {
  const url = new URL(request.url);
  if (request.method === "GET" && url.pathname === "/health") {
    return jsonResponse({ ok: true, server: SERVER_INFO.name, version: SERVER_INFO.version });
  }
  if (request.method !== "POST") {
    return jsonResponse(rpcError(null, -32600, "Solo se acepta POST (MCP Streamable HTTP sin SSE)."), 405, {
      allow: "POST",
    });
  }

  const project = authenticate(request, env);
  if (!project) {
    return jsonResponse(rpcError(null, -32001, "Unauthorized: falta un Bearer token válido."), 401, {
      "www-authenticate": "Bearer",
    });
  }

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse(rpcError(null, -32700, "Parse error"), 400);
  }

  if (Array.isArray(payload)) {
    if (payload.length === 0) {
      return jsonResponse(rpcError(null, -32600, "Invalid Request: lote vacío"), 400);
    }
    const responses = [];
    for (const message of payload) {
      const response = await handleRpcMessage(env, deps, project, message);
      if (response) responses.push(response);
    }
    if (responses.length === 0) return new Response(null, { status: 202 });
    return jsonResponse(responses);
  }

  const response = await handleRpcMessage(env, deps, project, payload);
  if (!response) return new Response(null, { status: 202 });
  return jsonResponse(response);
}

export default {
  fetch(request, env) {
    return handleRequest(request, env);
  },
};
