/* Mission 14 (2026-12-11): comportamiento de la consola de simuladores (#simuladores).
   El contenido de los 12 simuladores vive en el HTML; este archivo solo selecciona, ejecuta y enlaza. */
(function () {
  'use strict';
  var root = document.getElementById('ops-console');
  if (!root) return;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = Array.prototype.slice.call(root.querySelectorAll('.ops-item'));
  var panels = Array.prototype.slice.call(root.querySelectorAll('.ops-panel'));
  var impacts = Array.prototype.slice.call(root.querySelectorAll('.ops-impact-item'));
  var cta = document.getElementById('ops-cta');
  var ctaForm = document.getElementById('ops-cta-form');
  var ctaSim = document.getElementById('ops-cta-sim');
  var current = null;
  var timers = [];
  var pagePath = window.location.pathname;
  var pageKey = pagePath === '/' ? 'inicio' : pagePath.replace(/^\/|\/$/g, '');

  function trackSimEvent(name, simId) {
    if (!simId) return;
    var params = { page_path: pagePath, page_key: pageKey, simulator_id: simId };
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, page_path: pagePath, page_key: pageKey, simulator_id: simId });
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  }

  // Enlaces antiguos del sitio (#sim-...) -> simulador de la consola
  var LEGACY = {
    'sim-whatsapp-despacho': 'whatsapp-despacho',
    'sim-chatbot-whatsapp': 'chatbot-whatsapp',
    'sim-inventario': 'inventario',
    'sim-cobranzas': 'cobranzas',
    'sim-crm': 'crm-pymes',
    'sim-voz': 'call-center-voz',
    'sim-marketplace': 'marketplace',
    'sim-seo': 'seo-ia',
    'sim-neuromarketing': 'mapa-calor'
  };

  function clearTimers() { timers.forEach(clearTimeout); timers = []; }

  function panelFor(key) { return root.querySelector('.ops-panel[data-sim="' + key + '"]'); }

  function resetPanel(panel) {
    if (!panel) return;
    var flow = panel.querySelector('.ops-flow');
    if (flow) flow.classList.remove('is-running');
    panel.querySelectorAll('.ops-node').forEach(function (n) { n.classList.remove('is-live', 'is-done'); });
    panel.querySelectorAll('.ops-log-line').forEach(function (l) { l.classList.remove('is-done', 'is-current'); });
    panel.querySelectorAll('.ops-metric').forEach(function (m) { m.classList.remove('is-on'); });
    var btn = panel.querySelector('.ops-run');
    var st = panel.querySelector('.ops-run-status');
    if (btn) { btn.disabled = false; btn.textContent = 'Ejecutar simulación'; }
    if (st) { st.textContent = 'Listo para ejecutar'; st.classList.remove('is-done'); }
  }

  function waLink(name) {
    var msg = 'Hola Automatiza RD, quiero este simulador: ' + name + '. Quiero agendar mi diagnóstico gratis de 15 minutos. Página: inicio';
    return 'https://wa.me/18498028229?text=' + encodeURIComponent(msg);
  }

  function select(key, opts) {
    opts = opts || {};
    var panel = panelFor(key);
    if (!panel) return false;
    if (current) resetPanel(panelFor(current));
    clearTimers();
    current = key;
    var name = panel.getAttribute('data-name');

    items.forEach(function (b) {
      var on = b.getAttribute('data-sim') === key;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
      b.setAttribute('tabindex', on ? '0' : '-1');
    });
    panels.forEach(function (p) {
      var on = p.getAttribute('data-sim') === key;
      p.classList.toggle('is-active', on);
      if (on) p.removeAttribute('hidden'); else p.setAttribute('hidden', '');
    });
    impacts.forEach(function (p) {
      var on = p.getAttribute('data-sim') === key;
      p.classList.toggle('is-active', on);
      if (on) p.removeAttribute('hidden'); else p.setAttribute('hidden', '');
    });

    // CTA principal (WhatsApp) y secundario (formulario): preseleccionan el simulador elegido
    if (cta) {
      cta.setAttribute('href', waLink(name));
      cta.setAttribute('data-sim', key);
      cta.setAttribute('aria-label', 'Quiero este: ' + name);
    }
    if (ctaForm) {
      ctaForm.setAttribute('data-sim', key);
      ctaForm.setAttribute('aria-label', 'Prefiero llenar el formulario para ' + name);
    }
    if (ctaSim) ctaSim.textContent = name;
    root.setAttribute('data-selected', key);
    if (!opts.silent) trackSimEvent('simulator_select', key);

    if (opts.scroll) {
      var top = root.getBoundingClientRect().top + window.pageYOffset - 90;
      window.scrollTo({ top: top, behavior: reduce ? 'auto' : 'smooth' });
    }
    return true;
  }

  function run(panel) {
    if (!panel) return;
    trackSimEvent('simulator_run', panel.getAttribute('data-sim'));
    resetPanel(panel);
    var btn = panel.querySelector('.ops-run');
    var st = panel.querySelector('.ops-run-status');
    var flow = panel.querySelector('.ops-flow');
    var nodes = Array.prototype.slice.call(panel.querySelectorAll('.ops-node'));
    var lines = Array.prototype.slice.call(panel.querySelectorAll('.ops-log-line'));
    var metrics = Array.prototype.slice.call(panel.querySelectorAll('.ops-metric'));
    var step = reduce ? 0 : 650;

    function finish() {
      nodes.forEach(function (n) { n.classList.remove('is-live'); n.classList.add('is-done'); });
      lines.forEach(function (l) { l.classList.remove('is-current'); l.classList.add('is-done'); });
      metrics.forEach(function (m) { m.classList.add('is-on'); });
      if (flow) flow.classList.remove('is-running');
      if (btn) { btn.disabled = false; btn.textContent = 'Ejecutar de nuevo'; }
      if (st) { st.textContent = 'Simulación completada'; st.classList.add('is-done'); }
    }

    if (reduce) { finish(); return; }

    if (btn) { btn.disabled = true; btn.textContent = 'Ejecutando...'; }
    if (st) st.textContent = 'Ejecutando simulación...';
    if (flow) flow.classList.add('is-running');

    var total = lines.length;
    lines.forEach(function (line, i) {
      timers.push(setTimeout(function () {
        lines.forEach(function (l, j) {
          l.classList.toggle('is-current', j === i);
          if (j < i) { l.classList.remove('is-current'); l.classList.add('is-done'); }
        });
        // avanza el flujo Entrada -> Agente -> Resultado en proporcion al registro
        var nodeIx = Math.min(nodes.length - 1, Math.floor((i / total) * nodes.length));
        nodes.forEach(function (n, k) {
          n.classList.toggle('is-live', k === nodeIx);
          n.classList.toggle('is-done', k < nodeIx);
        });
        if (st) st.textContent = 'Paso ' + (i + 1) + ' de ' + total;
      }, 250 + i * step));
    });
    timers.push(setTimeout(finish, 250 + total * step + 200));
  }

  items.forEach(function (b) {
    b.addEventListener('click', function () { select(b.getAttribute('data-sim')); });
  });
  root.querySelectorAll('.ops-run').forEach(function (btn) {
    btn.addEventListener('click', function () { run(btn.closest('.ops-panel')); });
  });

  // Catalogo accesible con teclado (WAI-ARIA Tabs Pattern)
  var catalog = root.querySelector('.ops-catalog');
  if (catalog) {
    var mobileQuery = window.matchMedia && window.matchMedia('(max-width: 820px)');
    function syncOrientation(mq) {
      catalog.setAttribute('aria-orientation', mq && mq.matches ? 'horizontal' : 'vertical');
    }
    if (mobileQuery) {
      syncOrientation(mobileQuery);
      if (mobileQuery.addEventListener) {
        mobileQuery.addEventListener('change', syncOrientation);
      } else if (mobileQuery.addListener) {
        mobileQuery.addListener(syncOrientation);
      }
    }

    catalog.addEventListener('keydown', function (e) {
      var ix = items.indexOf(document.activeElement);
      if (ix < 0) return;
      var nextIx = -1;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        nextIx = (ix + 1) % items.length;
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        nextIx = (ix - 1 + items.length) % items.length;
      } else if (e.key === 'Home') {
        nextIx = 0;
      } else if (e.key === 'End') {
        nextIx = items.length - 1;
      } else {
        return;
      }
      e.preventDefault();
      var next = items[nextIx];
      next.focus();
      select(next.getAttribute('data-sim'));
    });
  }

  // CTA: deja el simulador elegido en #f-proceso tanto al abrir WhatsApp como al ir al formulario
  function fillProcessField() {
    var ta = document.getElementById('f-proceso');
    if (ta && current) {
      var name = panelFor(current).getAttribute('data-name');
      ta.value = 'Simulador elegido: ' + name;
    }
  }
  if (cta) {
    cta.addEventListener('click', fillProcessField);
  }
  if (ctaForm) {
    ctaForm.addEventListener('click', function (e) {
      fillProcessField();
      var contacto = document.getElementById('contacto');
      if (contacto) {
        e.preventDefault();
        contacto.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#contacto');
        }
      }
    });
  }

  // Enlaces internos antiguos (#sim-inventario, etc.) y hash directo
  function fromHash(scroll) {
    var id = (location.hash || '').replace('#', '');
    if (id && LEGACY[id]) select(LEGACY[id], { scroll: scroll });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#sim-"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (LEGACY[id]) { e.preventDefault(); select(LEGACY[id], { scroll: true }); }
  });
  window.addEventListener('hashchange', function () { fromHash(true); });

  select(root.getAttribute('data-default') || items[0].getAttribute('data-sim'), { silent: true });
  fromHash(false);
  // Al llegar desde otra página (/#sim-crm) no existe un elemento con ese id: hay que llevar la vista a la consola.
  if (LEGACY[(location.hash || '').replace('#', '')]) {
    window.addEventListener('load', function () { root.scrollIntoView({ behavior: 'auto', block: 'start' }); });
  }
})();