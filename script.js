document.addEventListener('DOMContentLoaded', () => {
  const reducedMotionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let reducedMotion = Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  const hasGsap = typeof window.gsap !== 'undefined';
  const header = document.querySelector('.site-header');
  const progress = document.getElementById('scroll-progress');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 24);
    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = max > 0 ? `${Math.min(100, (y / max) * 100)}%` : '0%';
    }
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (menuToggle && mobileDrawer) {
    const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    const getDrawerFocusables = () => Array.from(mobileDrawer.querySelectorAll(focusableSelector));
    const setMenu = (open, restoreFocus = false) => {
      mobileDrawer.classList.toggle('open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
      const mainEl = document.querySelector('main');
      const footerEl = document.querySelector('.site-footer');
      const ctaBar = document.querySelector('.mobile-cta-bar');
      if (mainEl) mainEl.inert = open;
      if (footerEl) footerEl.inert = open;
      if (ctaBar) ctaBar.inert = open || !ctaBar.classList.contains('is-visible');
      if (open) {
        const firstLink = getDrawerFocusables()[0];
        if (firstLink) firstLink.focus();
      } else if (restoreFocus) {
        menuToggle.focus();
      }
    };
    menuToggle.addEventListener('click', () => {
      const next = !mobileDrawer.classList.contains('open');
      setMenu(next, !next);
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', (e) => {
      if (!mobileDrawer.classList.contains('open')) return;
      if (e.key === 'Escape') {
        setMenu(false, true);
        return;
      }
      if (e.key === 'Tab') {
        const focusables = [menuToggle, ...getDrawerFocusables()];
        if (!focusables.length) return;
        const idx = focusables.indexOf(document.activeElement);
        e.preventDefault();
        if (e.shiftKey) {
          focusables[idx <= 0 ? focusables.length - 1 : idx - 1].focus();
        } else {
          focusables[idx === -1 || idx >= focusables.length - 1 ? 0 : idx + 1].focus();
        }
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 960 && mobileDrawer.classList.contains('open')) setMenu(false);
    });
  }

  // --- Medición de clics a WhatsApp por página -------------------------------
  // 1) Cada enlace a wa.me lleva «Página: …» en el mensaje, de modo que la bandeja de
  //    WhatsApp Business ya muestra desde qué página escribió cada persona.
  // 2) Cada clic emite el evento «whatsapp_click» (dataLayer y gtag si existen).
  // 3) GA4: pegar el ID de medición (G-XXXXXXXXXX) en GA4_MEASUREMENT_ID para activar
  //    el envío; vacío = no se carga ningún script de analítica.
  const GA4_MEASUREMENT_ID = '';
  const pagePath = window.location.pathname;
  const pageKey = pagePath === '/' ? 'inicio' : pagePath.replace(/^\/|\/$/g, '');
  window.dataLayer = window.dataLayer || [];
  if (/^G-[A-Z0-9]{6,}$/.test(GA4_MEASUREMENT_ID)) {
    const ga = document.createElement('script');
    ga.async = true;
    ga.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
    document.head.appendChild(ga);
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA4_MEASUREMENT_ID, { anonymize_ip: true });
  }
  const trackWhatsapp = (placement, label, extra) => {
    const params = { page_path: pagePath, page_key: pageKey, placement, link_text: (label || '').trim().slice(0, 80) };
    if (extra && extra.simulator_id) params.simulator_id = extra.simulator_id;
    if (extra && extra.solution_key) params.solution_key = extra.solution_key;
    window.dataLayer.push(Object.assign({ event: 'whatsapp_click' }, params));
    if (typeof window.gtag === 'function') window.gtag('event', 'whatsapp_click', params);
  };
  // Eventos clave de GA4 (GTM-MQDN7PNG / G-ZKNRVEYC3S): quote_form_submit y phone_click.
  // Cada acción emite UN solo evento: los formularios emiten quote_form_submit (no whatsapp_click)
  // y whatsapp_click queda solo para los enlaces wa.me.
  const trackEvent = (name, extra) => {
    const params = Object.assign({ page_path: pagePath }, extra || {});
    window.dataLayer.push(Object.assign({ event: name }, params));
    if (typeof window.gtag === 'function') window.gtag('event', name, params);
  };
  const placementOf = (el) => {
    if (el.closest('.mobile-drawer')) return 'menu_movil';
    if (el.closest('.mobile-cta-bar')) return 'barra_movil';
    if (el.closest('.site-header')) return 'cabecera';
    if (el.closest('.site-footer')) return 'pie';
    if (el.closest('.hero, .page-hero')) return 'hero';
    const sec = el.closest('section[id]');
    return sec ? sec.id : 'otro';
  };
  const withPageAttribution = (message) => {
    const base = (message || '').trim();
    if (!base) return `Hola Automatiza RD. Página: ${pageKey}`;
    return /Página:/.test(base) ? base : `${base} Página: ${pageKey}`;
  };
  const buildWaUrl = (message) => `https://wa.me/18498028229?text=${encodeURIComponent(withPageAttribution(message))}`;
  document.querySelectorAll('a[href*="wa.me/18498028229"]').forEach((a) => {
    try {
      const u = new URL(a.href);
      const base = u.searchParams.get('text') || '';
      if (!/Página:/.test(base)) { a.href = `${u.origin}${u.pathname}?text=${encodeURIComponent(withPageAttribution(base))}`; }
    } catch (e) { /* enlace sin URL válida: se deja igual */ }
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href*="wa.me/"]');
    if (a) {
      const extra = {};
      if (a.dataset.sim) extra.simulator_id = a.dataset.sim;
      if (a.dataset.solution) extra.solution_key = a.dataset.solution;
      trackWhatsapp(placementOf(a), a.textContent, extra);
    }
    const tel = e.target.closest && e.target.closest('a[href^="tel:" i]');
    if (tel) trackEvent('phone_click', { page_key: pageKey, placement: placementOf(tel) });
  }, true);

  // --- Barra fija de contacto en móvil -------------------------------------
  // WhatsApp + Llamar siempre a un toque en pantallas pequeñas. Los clics usan la
  // medición de arriba: whatsapp_click (placement «barra_movil») y phone_click.
  if (!document.querySelector('.mobile-cta-bar')) {
    const waText = encodeURIComponent(`Hola Automatiza RD, quiero agendar mi diagnóstico gratis de 15 minutos. Página: ${pageKey}`);
    const bar = document.createElement('div');
    bar.className = 'mobile-cta-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Contacto rápido');
    const makeSvgIcon = (d) => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('aria-hidden', 'true');
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('fill', 'currentColor');
      path.setAttribute('d', d);
      svg.appendChild(path);
      return svg;
    };
    const waLink = document.createElement('a');
    waLink.className = 'mcb-wa';
    waLink.href = `https://wa.me/18498028229?text=${waText}`;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.appendChild(makeSvgIcon('M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c0-.1-.3-.2-.5-.3Z'));
    waLink.appendChild(document.createTextNode('Escríbenos por WhatsApp'));
    const telLink = document.createElement('a');
    telLink.className = 'mcb-tel';
    telLink.href = 'tel:+18498028229';
    telLink.setAttribute('aria-label', 'Llamar al (849) 802-8229');
    telLink.appendChild(makeSvgIcon('M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.2 11.4 11.4 0 0 0 3.6.6 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .6 3.6 1 1 0 0 1-.3 1Z'));
    telLink.appendChild(document.createTextNode('Llamar'));
    bar.append(waLink, telLink);
    document.body.appendChild(bar);
    document.body.classList.add('has-mobile-cta');
    const footer = document.querySelector('.site-footer');
    let footerVisible = false;
    const syncBar = () => {
      const visible = window.scrollY > window.innerHeight * 0.6 && !footerVisible;
      bar.classList.toggle('is-visible', visible);
      bar.inert = !visible || Boolean(mobileDrawer && mobileDrawer.classList.contains('open'));
    };
    if (footer && 'IntersectionObserver' in window) {
      new IntersectionObserver((entries) => { footerVisible = entries[0].isIntersecting; syncBar(); }).observe(footer);
    }
    window.addEventListener('scroll', syncBar, { passive: true });
    syncBar();
  }

  // Tablas comparativas: en móvil cada fila se muestra como tarjeta con su etiqueta.
  document.querySelectorAll('.comparison-table').forEach((table) => {
    const heads = Array.from(table.querySelectorAll('thead th')).map((th) => th.textContent.trim());
    table.querySelectorAll('tbody tr').forEach((tr) => {
      Array.from(tr.children).forEach((td, i) => { if (heads[i] && !td.hasAttribute('data-label')) td.setAttribute('data-label', heads[i]); });
    });
  });

  const faqItems = document.querySelectorAll('.faq-item');
  const syncFaqItem = (item, open) => {
    item.setAttribute('data-open', String(open));
    const trigger = item.querySelector('.faq-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', String(open));
    const panel = item.querySelector('.faq-panel');
    if (panel) panel.inert = !open;
  };
  faqItems.forEach((item) => {
    syncFaqItem(item, item.getAttribute('data-open') === 'true');
    const trigger = item.querySelector('.faq-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const isOpen = item.getAttribute('data-open') === 'true';
      faqItems.forEach((other) => syncFaqItem(other, false));
      if (!isOpen) syncFaqItem(item, true);
    });
  });

  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formParams = { form_type: 'diagnostico', page_key: pageKey, placement: placementOf(contactForm) };
      const simId = document.getElementById('ops-console')?.dataset.selected;
      if (simId) formParams.simulator_id = simId;
      trackEvent('quote_form_submit', formParams);
      const g = (id) => (document.getElementById(id)?.value || '').trim();
      const pageTitle = (document.body.dataset.pageTitle || '').trim();
      const lines = ['Hola Automatiza RD, quiero agendar mi diagnóstico gratis de 15 minutos para evaluar los servicios que nos pueden ofrecer.', pageTitle ? `Página consultada: ${pageTitle}` : '', `Nombre: ${g('f-nombre')}`, `Empresa: ${g('f-empresa')}`, `WhatsApp: ${g('f-whatsapp')}`, `Proceso a automatizar: ${g('f-proceso')}`].filter(Boolean);
      window.open(`https://wa.me/18498028229?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
    });
  }

  const revealEls = document.querySelectorAll('.reveal');
  const animateCounter = (el) => {
    if (el.dataset.counted) return;
    el.dataset.counted = 'true';
    const target = parseInt(el.dataset.count || '0', 10), prefix = el.dataset.prefix || '', suffix = el.dataset.suffix || '', start = performance.now();
    const step = (now) => {
      // rAF puede entregar un «now» anterior a «start»: sin el Math.max el contador mostraba números negativos.
      const t = Math.min(1, Math.max(0, (now - start) / 850));
      el.textContent = `${prefix}${Math.round(target * (1 - Math.pow(1 - t, 3)))}${suffix}`;
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (hasGsap && !reducedMotion && typeof window.ScrollTrigger !== 'undefined') {
    window.gsap.registerPlugin(window.ScrollTrigger);
    revealEls.forEach((el) => {
      window.ScrollTrigger.create({ trigger: el, start: 'top 95%', once: true, onEnter: () => { el.classList.add('is-visible'); window.gsap.fromTo(el, { y: 14 }, { y: 0, duration: 0.45, ease: 'power2.out', clearProps: 'transform' }); } });
    });
    document.querySelectorAll('[data-count]').forEach((el) => window.ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => animateCounter(el) }));
  } else if ('IntersectionObserver' in window) {
    const revObs = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revObs.unobserve(entry.target); } }); }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealEls.forEach((el) => revObs.observe(el));
    const cntObs = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) { animateCounter(entry.target); cntObs.unobserve(entry.target); } }); }, { threshold: 0.3 });
    document.querySelectorAll('[data-count]').forEach((el) => cntObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    document.querySelectorAll('[data-count]').forEach(animateCounter);
  }

  const finderSolutions = {
    whatsapp: { label: 'WhatsApp Business + IA', title: 'Agente de IA para WhatsApp y pedidos a despacho', desc: 'Automatizamos respuestas 24/7, captura de pedidos por WhatsApp directo a tu pantalla de despacho, calificación de clientes y derivación al equipo humano.', simHref: '#inicio', simLabel: 'Ver simulador WhatsApp', pageHref: '/chatbot-whatsapp-empresas-rd/', pageLabel: 'Ver guía Chatbot WhatsApp' },
    inventario: { label: 'Control de inventario con IA', title: 'Inventario actualizado con alertas y fechas de alta demanda', desc: 'Control continuo de entradas y salidas, alertas cuando baja el stock y recomendación de cuándo comprar según las fechas específicas de alta demanda.', simHref: '#sim-inventario', simLabel: 'Ver simulador Inventario', pageHref: '/control-inventario-ia-rd/', pageLabel: 'Ver página Control de Inventario' },
    cobranzas: { label: 'Cobranzas y facturación', title: 'Cobros y recordatorios automáticos por WhatsApp', desc: 'Envío ordenado de facturas, recordatorios amables por WhatsApp antes y después del vencimiento, pausa automática al pagar o responder y escalamiento humano.', simHref: '#sim-cobranzas', simLabel: 'Ver simulador Cobranzas', pageHref: '/cobros-recordatorios-whatsapp/', pageLabel: 'Ver página Cobros WhatsApp' },
    citas: { label: 'Control de citas (cualquier sector)', title: 'Agenda y recordatorios por WhatsApp con confirmación', desc: 'Reserva de citas 24/7 por WhatsApp, recordatorios 48h/24h/2h con Confirmar o Reprogramar y lista de espera para clínicas, dentistas o cualquier sector económico.', simHref: '#sim-clinica', simLabel: 'Ver simulador Citas', pageHref: '/citas-clinicas-dentistas-whatsapp/', pageLabel: 'Ver página Citas Clínicas' },
    crm: { label: 'CRM a medida para pymes', title: 'CRM adaptado a tu negocio y conectado a WhatsApp', desc: 'Cada lead de WhatsApp, web o anuncios se registra, se asigna al vendedor y dispara recordatorios de seguimiento comercial.', simHref: '#sim-crm', simLabel: 'Ver simulador CRM', pageHref: '/crm-whatsapp-pymes-rd/', pageLabel: 'Ver página CRM WhatsApp' },
    llamadas: { label: 'Call center con IA y voz', title: 'Agentes de voz que contestan llamadas', desc: 'Atención telefónica para responder consultas, tomar pedidos o agendar citas y transferir a un asesor humano solo lo necesario.', simHref: '#sim-voz', simLabel: 'Ver simulador Llamadas', pageHref: '/agentes-de-voz-call-center-ia-rd/', pageLabel: 'Ver página Agentes de Voz' },
    marketplace: { label: 'Tienda online y pasarela', title: 'Marketplace propio con pasarela de pago integrada', desc: 'Tu catálogo en línea recibiendo pedidos 24/7, cobrando con tarjeta y confirmando pedidos directo a inventario y despacho.', simHref: '#sim-marketplace', simLabel: 'Ver simulador Marketplace', pageHref: '/automatizacion-tiendas-online-rd/', pageLabel: 'Ver solución Tiendas online' },
    dealer: { label: 'Dealers y venta de vehículos', title: 'CRM para dealers, depuración y expediente de financiamiento', desc: 'Captamos y depuramos interesados (compra, venta o parte de pago), preparamos el expediente para la entidad de financiamiento que elijas, agendamos test drive y llevamos inventario vivo.', simHref: '#sim-dealer', simLabel: 'Ver simulador Dealer', pageHref: '/captador-clientes-dealers-vehiculos-rd/', pageLabel: 'Ver página Captador para Dealers' },
    restaurante: { label: 'Restaurantes y entregas', title: 'Agente de voz y pedidos por WhatsApp para restaurantes', desc: 'Atiende llamadas y mensajes de pedidos al instante, pasa la orden a cocina/despacho y permite pago en línea o en efectivo contra entrega.', simHref: '#metricas', simLabel: 'Ver caso real Restaurante', pageHref: '/automatizacion-restaurantes-pedidos-whatsapp/', pageLabel: 'Ver página Restaurantes' },
    distribuidora: { label: 'Distribuidoras', title: 'Pedidos, cartera y despachos conectados para distribuidoras', desc: 'Conecta pedidos por WhatsApp, pantalla de despacho, alertas de stock mínimo y recordatorios de cobro sobre las herramientas que ya usa tu equipo. Sin casos instalados publicados todavía en este sector.', simHref: '#sim-whatsapp-despacho', simLabel: 'Ver simulador Despacho', pageHref: '/automatizacion-distribuidoras-rd/', pageLabel: 'Ver solución Distribuidoras' },
    inmobiliaria: { label: 'Inmobiliarias', title: 'CRM y seguimiento ordenado de prospectos para inmobiliarias', desc: 'Capta consultas por WhatsApp o formularios, califica presupuesto y zona, asigna cada prospecto al asesor, agenda visitas y da seguimiento. Sin casos instalados publicados todavía en este sector.', simHref: '#sim-crm', simLabel: 'Ver simulador CRM', pageHref: '/automatizacion-inmobiliarias-rd/', pageLabel: 'Ver solución Inmobiliarias' },
    taller: { label: 'Talleres y oficios', title: 'Solicitudes con foto y dirección, presupuestos y recordatorios', desc: 'Para mecánicos, electricistas, fontaneros y otros oficios: recoge la solicitud completa por WhatsApp, envía el presupuesto aprobado y recuerda mantenimientos. Sin casos instalados publicados todavía en este sector.', simHref: '#sim-chatbot-whatsapp', simLabel: 'Ver simulador Chatbot', pageHref: '/automatizacion-talleres-oficios-rd/', pageLabel: 'Ver solución Talleres y oficios' },
    seo: { label: 'SEO + Posicionamiento en IA', title: 'Posicionamiento en Google y para inteligencias artificiales', desc: 'Estructuramos tu web para subir en Google y para que cuando alguien pregunte a una IA por tu servicio, encuentre y recomiende tu empresa.', simHref: '#sim-seo', simLabel: 'Ver simulador SEO', pageHref: '/automatizacion-de-procesos-rd/', pageLabel: 'Ver hub de servicios' },
    ialocal: { label: 'Nuestro laboratorio · IA local', title: 'Inteligencia artificial local sin pagar ChatGPT, OpenAI ni Claude', desc: 'Procesamos tus automatizaciones e IA dentro de nuestro laboratorio propio, manteniendo tus datos privados y bajo tu control sin APIs externas.', simHref: '#ia-local', simLabel: 'Ver simulador IA Local', pageHref: '/ia-para-negocios-locales/', pageLabel: 'Ver página IA Local', keywords: 'ia local laboratorio data center privacidad sin pagar chatgpt openai claude anthropic nube servidor' },
    neuromarketing: { label: 'Neuromarketing en punto de venta', title: 'Estudio de comportamiento del cliente en tienda (cámaras y pasillos)', desc: 'Monitoreo de pasillos con cámaras privadas para analizar en qué zonas pasan más tiempo los clientes, qué recorridos hacen y cuánto duran frente a cada exhibición de productos en supermercados y comercios de alto tráfico.', simHref: '#sim-neuromarketing', simLabel: 'Ver mapa de calor demo', pageHref: '/automatizacion-supermercados-retail-rd/', pageLabel: 'Ver solución Supermercados y retail', keywords: 'supermercado supermercados camaras neuromarketing comportamiento del cliente pasillos estudio de mercado exhibicion retail tienda mapa de calor zonas trafico' }
  };
  const solutionKeywords = {
    whatsapp: 'whatsapp chat mensajes pedidos despacho bot chatbot atencion cliente responder',
    inventario: 'inventario stock productos almacen compras reposicion reabastecimiento alta demanda entradas salidas',
    cobranzas: 'cobranzas cobros facturas facturacion pagos vencidas recordatorios cuentas por cobrar contabilidad',
    citas: 'citas agenda calendario clinica clinicas dentista dentistas medico consultorio recordatorios peluqueria barbero',
    crm: 'crm leads prospectos clientes seguimiento ventas embudo integracion sistemas excel correo',
    llamadas: 'llamadas telefono voz call center recepcion contestar agente de voz',
    marketplace: 'marketplace tienda online ecommerce pasarela de pago carrito ventas internet tarjeta',
    dealer: 'dealer dealers vehiculos carros autos concesionario financiamiento entidad expediente test drive parte de pago',
    restaurante: 'restaurante restaurantes comida delivery pedidos llamadas cocina efectivo contra entrega hoteleria',
    distribuidora: 'distribuidora distribuidoras mayorista pedidos despacho cartera cobros facturas inventario almacen stock vendedores rutas',
    inmobiliaria: 'inmobiliaria inmobiliarias corredor corredores bienes raices propiedades apartamentos casas solares alquiler venta visitas prospectos leads crm',
    taller: 'taller talleres oficio oficios mecanico mecanicos electricista electricistas fontanero plomero tecnico mantenimiento presupuesto foto direccion reparacion',
    seo: 'seo google posicionamiento buscadores web visibilidad trafico organico inteligencias artificiales'
  };
  Object.keys(solutionKeywords).forEach((k) => { if (finderSolutions[k]) finderSolutions[k].keywords = solutionKeywords[k]; });
  const finderPrompts = ['¿Quieres automatizar tus cobranzas por WhatsApp?', '¿Perdiste una llamada de un cliente en hora pico?', '¿Necesitas pasar pedidos de WhatsApp directo a despacho?', '¿Quieres alertas cuando baja el inventario?', '¿Buscas un CRM a medida para tus vendedores?'];
  const promptTextEl = document.getElementById('finder-prompt-text');
  const marqueeTrack = document.getElementById('finder-marquee-track');
  const motionToggle = document.getElementById('finder-motion-toggle');
  let promptIdx = 0;
  let promptTimer = null;
  let marqueeTween = null;
  let finderMotionPaused = reducedMotion;

  const startPromptRotation = () => {
    if (!promptTextEl || promptTimer) return;
    promptTimer = setInterval(() => {
      promptIdx = (promptIdx + 1) % finderPrompts.length;
      if (hasGsap && !reducedMotion) {
        window.gsap.to(promptTextEl, { opacity: 0, y: -6, duration: 0.24, onComplete: () => { promptTextEl.textContent = finderPrompts[promptIdx]; window.gsap.fromTo(promptTextEl, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' }); } });
      } else { promptTextEl.textContent = finderPrompts[promptIdx]; }
    }, 3400);
  };
  const stopPromptRotation = () => {
    if (promptTimer) {
      clearInterval(promptTimer);
      promptTimer = null;
    }
    if (hasGsap && promptTextEl) {
      window.gsap.killTweensOf(promptTextEl);
      window.gsap.set(promptTextEl, { opacity: 1, y: 0 });
    }
  };
  const startMarquee = () => {
    if (!marqueeTrack || !hasGsap) return;
    if (!marqueeTween) {
      marqueeTween = window.gsap.to(marqueeTrack, { xPercent: -50, repeat: -1, duration: 28, ease: 'none' });
    } else {
      marqueeTween.resume();
    }
  };
  const stopMarquee = () => {
    if (marqueeTween) marqueeTween.pause();
  };
  const setFinderMotionPaused = (paused) => {
    finderMotionPaused = Boolean(paused);
    if (finderMotionPaused) {
      stopPromptRotation();
      stopMarquee();
    } else {
      startPromptRotation();
      startMarquee();
    }
    if (motionToggle) {
      motionToggle.setAttribute('aria-pressed', String(finderMotionPaused));
      motionToggle.textContent = finderMotionPaused ? 'Reanudar animaciones' : 'Pausar animaciones';
    }
  };

  setFinderMotionPaused(reducedMotion);
  if (motionToggle) {
    motionToggle.addEventListener('click', () => setFinderMotionPaused(!finderMotionPaused));
  }
  const onReducedMotionChange = (e) => {
    reducedMotion = e.matches;
    if (reducedMotion) setFinderMotionPaused(true);
  };
  if (reducedMotionQuery) {
    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', onReducedMotionChange);
    } else if (typeof reducedMotionQuery.addListener === 'function') {
      reducedMotionQuery.addListener(onReducedMotionChange);
    }
  }

  const finderChips = document.querySelectorAll('.finder-chip');
  const finderStatus = document.getElementById('finder-status');
  function selectFinderSolution(key, { announce = false } = {}) {
    const sol = finderSolutions[key];
    if (!sol) return;
    finderChips.forEach((chip) => { const a = chip.dataset.solution === key; chip.classList.toggle('active', a); chip.setAttribute('aria-pressed', String(a)); });
    const box = document.getElementById('finder-result');
    if (box && hasGsap && !reducedMotion) window.gsap.fromTo(box, { opacity: 0.35, y: 8 }, { opacity: 1, y: 0, duration: 0.32, ease: 'power2.out' });
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('finder-res-kicker', `SOLUCIÓN RECOMENDADA · ${sol.label.toUpperCase()}`);
    set('finder-res-title', sol.title);
    set('finder-res-desc', sol.desc);
    const simLink = document.getElementById('finder-res-sim');
    if (simLink) { simLink.href = sol.simHref; simLink.textContent = sol.simLabel; }
    const pageLink = document.getElementById('finder-res-page');
    if (pageLink) { pageLink.href = sol.pageHref || '/automatizacion-de-procesos-rd/'; pageLink.textContent = sol.pageLabel || 'Ver guía de servicios'; }
    const waMsg = `Hola Automatiza RD, me interesa automatizar: ${sol.title}. Quiero agendar el diagnóstico gratis de 15 minutos.`;
    const waBtn = document.getElementById('finder-res-wa');
    if (waBtn) {
      waBtn.href = buildWaUrl(waMsg);
      waBtn.dataset.solution = key;
      waBtn.setAttribute('aria-label', `Quiero este por WhatsApp: ${sol.title}`);
    }
    const mailSub = `Diagnóstico gratis 15 min — ${sol.label} (Automatiza RD)`;
    const mailBody = `Hola Automatiza RD,\n\nMe interesa automatizar: ${sol.title}.\nQuiero agendar el diagnóstico gratis de 15 minutos para evaluar cómo aplicarlo en mi empresa.\n\nNombre:\nEmpresa:\nWhatsApp:`;
    const mailBtn = document.getElementById('finder-res-mail');
    if (mailBtn) mailBtn.href = `mailto:automatizardrd@gmail.com?subject=${encodeURIComponent(mailSub)}&body=${encodeURIComponent(mailBody)}`;
    if (announce && finderStatus) finderStatus.textContent = `Solución seleccionada: ${sol.title}.`;
  }
  finderChips.forEach((chip) => chip.addEventListener('click', () => {
    if (finderSearch) { finderSearch.value = ''; finderClear?.classList.remove('show'); finderChips.forEach((c) => c.classList.remove('is-hidden')); if (finderMatchCount) { finderMatchCount.classList.remove('show'); finderMatchCount.textContent = ''; } }
    selectFinderSolution(chip.dataset.solution, { announce: true });
  }));
  if (finderChips.length) selectFinderSolution('whatsapp');

  const finderSearch = document.getElementById('finder-search');
  const finderClear = document.getElementById('finder-search-clear');
  const finderMatchCount = document.getElementById('finder-match-count');
  const norm = (s) => (s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  function showNoMatchState(rawQuery) {
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('finder-res-kicker', 'EVALUACIÓN PERSONALIZADA');
    set('finder-res-title', 'No encontramos ese servicio exacto en la lista');
    set('finder-res-desc', `No encontramos ese servicio exacto para «${rawQuery}», escríbenos por WhatsApp o correo y lo evaluamos para ti.`);
    const simLink = document.getElementById('finder-res-sim'); if (simLink) { simLink.href = '#contacto'; simLink.textContent = 'Ir al formulario de contacto'; }
    const pageLink = document.getElementById('finder-res-page'); if (pageLink) { pageLink.href = '/automatizacion-de-procesos-rd/'; pageLink.textContent = 'Explorar guía por situación'; }
    if (finderStatus) finderStatus.textContent = `0 coincidencias exactas para «${rawQuery}». Mostrando opciones para evaluación personalizada.`;
    const waBtn = document.getElementById('finder-res-wa');
    if (waBtn) {
      waBtn.href = buildWaUrl(`Hola Automatiza RD, busqué «${rawQuery}» en su página y quiero que evaluemos si pueden automatizarlo o desarrollarlo para mi empresa.`);
      waBtn.dataset.solution = 'no_match';
      waBtn.setAttribute('aria-label', `Quiero este por WhatsApp: evaluación personalizada para ${rawQuery}`);
    }
    const mailBtn = document.getElementById('finder-res-mail'); if (mailBtn) mailBtn.href = `mailto:automatizardrd@gmail.com?subject=${encodeURIComponent(`Consulta personalizada: ${rawQuery} — Automatiza RD`)}&body=${encodeURIComponent(`Hola Automatiza RD,\n\nBusqué «${rawQuery}» en su sitio web y me gustaría que evaluemos cómo pueden ayudarnos.\n\nNombre:\nEmpresa:\nWhatsApp:`)}`;
  }
  function filterFinderByText(raw) {
    const q = norm(raw).trim();
    finderClear?.classList.toggle('show', q.length > 0);
    if (!q) { finderChips.forEach((c) => c.classList.remove('is-hidden')); if (finderMatchCount) { finderMatchCount.classList.remove('show'); finderMatchCount.textContent = ''; } selectFinderSolution('whatsapp'); return; }
    const tokens = q.split(/\s+/).filter(Boolean), matchedKeys = [];
    finderChips.forEach((chip) => {
      const key = chip.dataset.solution, sol = finderSolutions[key];
      if (!sol) { chip.classList.add('is-hidden'); return; }
      const hay = norm(`${chip.textContent} ${sol.label} ${sol.title} ${sol.desc} ${sol.keywords || ''}`);
      const ok = tokens.every((tok) => hay.includes(tok));
      chip.classList.toggle('is-hidden', !ok);
      if (ok) matchedKeys.push(key);
    });
    if (finderMatchCount) { finderMatchCount.classList.add('show'); finderMatchCount.textContent = matchedKeys.length ? `${matchedKeys.length} ${matchedKeys.length === 1 ? 'solución encontrada' : 'soluciones encontradas'} para «${raw.trim()}»` : `0 coincidencias exactas para «${raw.trim()}». Escríbenos para evaluarlo o limpia la búsqueda.`; }
    if (matchedKeys.length > 0) selectFinderSolution(matchedKeys[0]);
    else { finderChips.forEach((c) => { c.classList.remove('active'); c.setAttribute('aria-pressed', 'false'); }); showNoMatchState(raw.trim()); }
  }
  finderSearch?.addEventListener('input', (e) => filterFinderByText(e.target.value));
  finderSearch?.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && finderSearch.value) {
      e.preventDefault();
      finderSearch.value = '';
      filterFinderByText('');
      if (finderStatus) finderStatus.textContent = 'Búsqueda limpiada. Mostrando todas las soluciones.';
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = document.getElementById('finder-res-page') || document.getElementById('finder-res-wa');
      target?.focus();
    }
  });
  finderClear?.addEventListener('click', () => { if (finderSearch) { finderSearch.value = ''; finderSearch.focus(); } filterFinderByText(''); if (finderStatus) finderStatus.textContent = 'Búsqueda limpiada. Mostrando todas las soluciones.'; });
  finderChips.forEach((chip) => {
    chip.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft' && e.key !== 'Home' && e.key !== 'End') return;
      const visible = Array.from(finderChips).filter((c) => !c.classList.contains('is-hidden'));
      const i = visible.indexOf(chip);
      if (i === -1 || !visible.length) return;
      e.preventDefault();
      const next = e.key === 'Home' ? 0 : e.key === 'End' ? visible.length - 1 : (i + (e.key === 'ArrowRight' ? 1 : -1) + visible.length) % visible.length;
      visible[next].focus();
    });
  });

  const servicesGrid = document.getElementById('services-grid');
  const toggleServicesBtn = document.getElementById('btn-toggle-services');
  const servicesStatus = document.getElementById('services-status');
  if (servicesGrid && toggleServicesBtn) {
    const totalServices = servicesGrid.querySelectorAll('.service-card').length;
    const extraServices = servicesGrid.querySelectorAll('.service-extra').length;
    const featuredServices = totalServices - extraServices;
    toggleServicesBtn.addEventListener('click', () => {
      const expanded = servicesGrid.classList.toggle('show-all');
      toggleServicesBtn.setAttribute('aria-expanded', String(expanded));
      toggleServicesBtn.textContent = expanded ? 'Mostrar solo los servicios destacados' : `Ver todos los servicios (${totalServices})`;
      if (servicesStatus) {
        servicesStatus.textContent = expanded
          ? `Mostrando todos los servicios (${totalServices} en total, ${extraServices} adicionales visibles arriba).`
          : `Mostrando solo los ${featuredServices} servicios destacados.`;
      }
    });
  }

  // En móvil, la rejilla de sectores muestra 6 tarjetas hasta pulsar el botón (sin JS se ven todas).
  const sectorsGrid = document.getElementById('sectors-grid');
  const toggleSectorsBtn = document.getElementById('btn-toggle-sectors');
  if (sectorsGrid && toggleSectorsBtn) {
    sectorsGrid.classList.add('is-collapsible');
    toggleSectorsBtn.addEventListener('click', () => {
      const expanded = sectorsGrid.classList.toggle('show-all');
      toggleSectorsBtn.setAttribute('aria-expanded', String(expanded));
      toggleSectorsBtn.textContent = expanded ? 'Mostrar menos sectores' : 'Ver los 16 sectores';
      if (typeof window.ScrollTrigger !== 'undefined') window.ScrollTrigger.refresh();
    });
  }

  const heatZonesData = {
    entrada: { name: 'Entrada y bienvenida', time: '0 min 35 s (demo)', level: 'Atención media', note: 'Zona de transición rápida donde el cliente orienta su recorrido inicial.' },
    pasillo: { name: 'Pasillo central', time: '2 min 40 s (demo)', level: 'Atención alta', note: 'Alto flujo de paso y paradas frecuentes frente a cabeceras de góndola.' },
    exhibicion: { name: 'Área de exhibición de productos', time: '3 min 15 s (demo)', level: 'Atención muy alta', note: 'Zona clave donde el monitoreo permite medir qué exhibiciones detienen al comprador.' },
    carnes: { name: 'Área de carnes', time: '2 min 10 s (demo)', level: 'Atención alta', note: 'Permanencia sostenida mientras el cliente compara cortes y espera despacho.' },
    lacteos: { name: 'Lácteos y refrigerados', time: '1 min 55 s (demo)', level: 'Atención media-alta', note: 'Recorrido habitual de compra recurrente con paradas breves.' },
    caja: { name: 'Zona de caja y salida', time: '2 min 25 s (demo)', level: 'Atención media', note: 'Útil para evaluar tiempos de espera en fila y exhibición de impulso.' }
  };
  const heatButtons = document.querySelectorAll('.heat-zone');
  function selectHeatZone(key) {
    const z = heatZonesData[key]; if (!z) return;
    heatButtons.forEach((b) => { const a = b.dataset.zone === key; b.classList.toggle('active', a); b.setAttribute('aria-pressed', String(a)); });
    const out = document.getElementById('sim-heat-readout'), bdg = document.getElementById('sim-heat-badge');
    if (out) {
      const sName = document.createElement('strong'); sName.textContent = z.name;
      const sTime = document.createElement('strong'); sTime.textContent = z.time;
      out.replaceChildren(sName, document.createTextNode(' · Tiempo promedio: '), sTime, document.createTextNode(` · ${z.level}`), document.createElement('br'), document.createTextNode(z.note));
    }
    if (bdg) { bdg.textContent = z.level; bdg.classList.add('ok'); }
  }
  heatButtons.forEach((b) => b.addEventListener('click', () => selectHeatZone(b.dataset.zone)));
  document.getElementById('btn-reset-heat')?.addEventListener('click', () => selectHeatZone('exhibicion'));
  if (heatButtons.length) selectHeatZone('exhibicion');

  function setStepState(el, state, activeClass, doneClass) {
    if (!el) return;
    el.classList.remove(activeClass, doneClass);
    if (state === 'active') {
      el.classList.add(activeClass);
      el.setAttribute('aria-current', 'step');
    } else {
      el.removeAttribute('aria-current');
      if (state === 'done') el.classList.add(doneClass);
    }
    const marker = el.querySelector('.step-marker');
    if (marker) marker.textContent = state === 'done' ? '✓' : state === 'active' ? '▶' : '○';
    const sr = el.querySelector('.step-state-sr');
    if (sr) sr.textContent = state === 'done' ? ' (completado)' : state === 'active' ? ' (paso actual)' : ' (pendiente)';
  }

  const waScenarios = [
    { clientMsg: 'Buenas, envíenme 4 cajas de agua y 2 sacos de arroz para el local de Los Jardines.', agentMsg: 'Pedido capturado: 4 cajas de agua + 2 sacos de arroz. Confirmado y enviado a despacho.', orderId: 'PED-408', items: ['4x Caja de agua (24u)', '2x Saco de arroz 50 lb'], zone: 'Los Jardines, Santiago', total: 'Total calculado automáticamente' },
    { clientMsg: 'Hola, necesito 6 galones de pintura blanca mate y 3 rodillos para entrega hoy.', agentMsg: 'Listo: 6 galones pintura mate + 3 rodillos. Ticket generado en despacho.', orderId: 'PED-409', items: ['6x Pintura blanca mate (gal)', '3x Rodillo profesional 9"'], zone: 'Villa Olga, Santiago', total: 'Total calculado automáticamente' }
  ];
  let waIdx = 0, waTimers = [];
  function runWaDispatchSim() {
    waTimers.forEach(clearTimeout); waTimers = [];
    const sc = waScenarios[waIdx % waScenarios.length]; waIdx++;
    const bC = document.getElementById('sim-wa-client'), bA = document.getElementById('sim-wa-agent'), tk = document.getElementById('sim-dispatch-ticket');
    const idEl = document.getElementById('sim-dispatch-id'), itEl = document.getElementById('sim-dispatch-items'), zEl = document.getElementById('sim-dispatch-zone'), tEl = document.getElementById('sim-dispatch-total'), sb = document.getElementById('sim-dispatch-badge');
    const steps = document.querySelectorAll('#sim-dispatch-steps .d-step');
    if (!bC || !bA || !tk) return;
    bC.classList.remove('show'); bA.classList.remove('show'); tk.classList.remove('show', 'ready'); steps.forEach((s) => setStepState(s, 'pending', 'active', 'done'));
    if (sb) { sb.textContent = 'Esperando mensaje'; sb.classList.remove('ok'); }
    waTimers.push(setTimeout(() => { bC.textContent = sc.clientMsg; bC.classList.add('show'); setStepState(steps[0], 'active', 'active', 'done'); if (sb) sb.textContent = 'Agente leyendo...'; }, 220));
    waTimers.push(setTimeout(() => { bA.textContent = sc.agentMsg; bA.classList.add('show'); if (idEl) idEl.textContent = sc.orderId; if (itEl) itEl.replaceChildren(...sc.items.map((i) => { const row = document.createElement('div'); row.className = 'dispatch-row'; const sp = document.createElement('span'); sp.textContent = i; const st = document.createElement('strong'); st.textContent = 'OK'; row.append(sp, st); return row; })); if (zEl) zEl.textContent = sc.zone; if (tEl) tEl.textContent = sc.total; tk.classList.add('show'); setStepState(steps[0], 'done', 'active', 'done'); setStepState(steps[1], 'active', 'active', 'done'); setStepState(steps[2], 'pending', 'active', 'done'); if (sb) sb.textContent = 'En preparación'; }, 1050));
    waTimers.push(setTimeout(() => { tk.classList.add('ready'); setStepState(steps[0], 'done', 'active', 'done'); setStepState(steps[1], 'done', 'active', 'done'); setStepState(steps[2], 'done', 'active', 'done'); if (sb) { sb.textContent = 'Listo para entregar'; sb.classList.add('ok'); } }, 2150));
  }
  document.getElementById('btn-sim-wa')?.addEventListener('click', runWaDispatchSim);
  runWaDispatchSim();

  let invLow = false;
  function toggleInventorySim() {
    invLow = !invLow;
    const fill = document.getElementById('sim-inv-fill'), qty = document.getElementById('sim-inv-qty'), aR = document.getElementById('sim-inv-alert'), oR = document.getElementById('sim-inv-order'), bdg = document.getElementById('sim-inv-badge'), btn = document.getElementById('btn-sim-inv');
    if (!fill) return;
    fill.style.width = invLow ? '18%' : '78%'; fill.classList.toggle('low', invLow);
    if (qty) qty.textContent = invLow ? '9 uds (mínimo: 20)' : '78 uds (mínimo: 20)';
    aR?.classList.toggle('highlight', invLow); oR?.classList.toggle('success', invLow);
    if (bdg) { bdg.textContent = invLow ? 'Reabastecimiento listo' : 'Stock saludable'; bdg.classList.toggle('ok', !invLow); }
    if (btn) btn.textContent = invLow ? 'Restablecer stock' : 'Simular baja de stock';
  }
  document.getElementById('btn-sim-inv')?.addEventListener('click', toggleInventorySim);
  setTimeout(toggleInventorySim, 1400);

  let cobStep = 0;
  function renderCobranzas() {
    const r1 = document.getElementById('sim-cob-1'), r2 = document.getElementById('sim-cob-2'), p1 = document.getElementById('sim-cob-p1'), p2 = document.getElementById('sim-cob-p2'), bdg = document.getElementById('sim-cob-badge');
    if (!r1 || !r2) return;
    r1.classList.remove('highlight', 'paid'); r2.classList.remove('highlight', 'paid');
    if (cobStep === 0) { p1.className = 'sim-pill alert'; p1.textContent = 'Vencida'; p2.className = 'sim-pill warn'; p2.textContent = 'Vence mañana'; bdg.textContent = 'Pendiente de cobro'; bdg.classList.remove('ok'); }
    else if (cobStep === 1) { r1.classList.add('highlight'); r2.classList.add('highlight'); p1.className = 'sim-pill warn'; p1.textContent = 'Aviso WhatsApp enviado'; p2.className = 'sim-pill warn'; p2.textContent = 'Recordatorio enviado'; bdg.textContent = 'Recordatorios activos'; bdg.classList.remove('ok'); }
    else { r1.classList.add('paid'); r2.classList.add('paid'); p1.className = 'sim-pill ok'; p1.textContent = 'Pago recibido'; p2.className = 'sim-pill ok'; p2.textContent = 'Confirmado'; bdg.textContent = 'Cobros conciliados'; bdg.classList.add('ok'); }
  }
  document.getElementById('btn-sim-cob')?.addEventListener('click', () => { cobStep = (cobStep + 1) % 3; renderCobranzas(); });
  document.getElementById('btn-reset-cob')?.addEventListener('click', () => { cobStep = 0; renderCobranzas(); });
  setTimeout(() => { cobStep = 1; renderCobranzas(); }, 1800);

  let crmStage = 0;
  function renderCrm() {
    const rows = [1, 2, 3].map((n) => document.getElementById(`sim-crm-${n}`)), bdg = document.getElementById('sim-crm-badge');
    rows.forEach((r, i) => { if (!r) return; r.classList.remove('highlight', 'success'); if (i < crmStage) r.classList.add('success'); if (i === crmStage) r.classList.add('highlight'); });
    if (bdg) { bdg.textContent = ['Lead capturado', 'Calificado + asignado', 'Seguimiento activo'][crmStage]; bdg.classList.toggle('ok', crmStage === 2); }
  }
  document.getElementById('btn-sim-crm')?.addEventListener('click', () => { crmStage = (crmStage + 1) % 3; renderCrm(); });
  document.getElementById('btn-reset-crm')?.addEventListener('click', () => { crmStage = 0; renderCrm(); });
  setTimeout(() => { crmStage = 1; renderCrm(); }, 1600);

  let voiceState = 0;
  function renderVoice() {
    const wave = document.getElementById('sim-voice-wave'), line = document.getElementById('sim-voice-line'), route = document.getElementById('sim-voice-route'), bdg = document.getElementById('sim-voice-badge');
    if (!wave || !line || !route) return;
    const setVoiceRoute = (label, pillText, pillClass) => {
      const sLabel = document.createElement('span'); sLabel.textContent = label;
      const sPill = document.createElement('span'); sPill.className = `sim-pill ${pillClass}`; sPill.textContent = pillText;
      route.replaceChildren(sLabel, sPill);
    };
    if (voiceState === 0) { wave.classList.add('active'); line.textContent = 'Cliente llama consultando disponibilidad y horario...'; setVoiceRoute('Agente de voz IA', 'Atendiendo en vivo', 'warn'); bdg.textContent = 'Llamada en curso'; bdg.classList.remove('ok'); }
    else if (voiceState === 1) { wave.classList.add('active'); line.textContent = 'Consulta frecuente resuelta y cita agendada sin ocupar un operador.'; setVoiceRoute('Resultado', 'Resuelto por IA', 'ok'); bdg.textContent = 'Atención automática'; bdg.classList.add('ok'); }
    else { wave.classList.remove('active'); line.textContent = 'Caso complejo detectado: transferencia inmediata con resumen al asesor.'; setVoiceRoute('Escalado inteligente', 'Pasado a humano', 'ok'); bdg.textContent = 'Solo lo necesario'; bdg.classList.add('ok'); }
  }
  document.getElementById('btn-sim-voice')?.addEventListener('click', () => { voiceState = (voiceState + 1) % 3; renderVoice(); });
  document.getElementById('btn-reset-voice')?.addEventListener('click', () => { voiceState = 0; renderVoice(); });

  let mktStep = 0;
  function renderMarket() {
    const b1 = document.getElementById('sim-mkt-1'), b2 = document.getElementById('sim-mkt-2'), b3 = document.getElementById('sim-mkt-3'), note = document.getElementById('sim-mkt-note'), bdg = document.getElementById('sim-mkt-badge');
    [b1, b2, b3].forEach((b) => b?.classList.remove('active', 'done'));
    if (mktStep === 0) { b1?.classList.add('active'); if (note) note.textContent = 'Cliente agrega productos en tu tienda en línea propia.'; if (bdg) { bdg.textContent = 'En carrito'; bdg.classList.remove('ok'); } }
    else if (mktStep === 1) { b1?.classList.add('done'); b2?.classList.add('active'); if (note) note.textContent = 'Cobro seguro procesado con tarjeta a través de pasarela de pago.'; if (bdg) { bdg.textContent = 'Validando pago'; bdg.classList.remove('ok'); } }
    else { b1?.classList.add('done'); b2?.classList.add('done'); b3?.classList.add('done'); if (note) note.textContent = 'Pedido confirmado, factura emitida y notificación enviada al cliente.'; if (bdg) { bdg.textContent = 'Pedido confirmado'; bdg.classList.add('ok'); } }
  }
  document.getElementById('btn-sim-mkt')?.addEventListener('click', () => { mktStep = (mktStep + 1) % 3; renderMarket(); });
  document.getElementById('btn-reset-mkt')?.addEventListener('click', () => { mktStep = 0; renderMarket(); });
  setTimeout(() => { mktStep = 1; renderMarket(); }, 1900);

  let seoImproved = false;
  function toggleSeoSim() {
    seoImproved = !seoImproved;
    const list = document.getElementById('sim-seo-list'), bdg = document.getElementById('sim-seo-badge'), btn = document.getElementById('btn-sim-seo');
    if (!list) return;
    const mkSerpRow = (rank, text, yours, pill) => {
      const row = document.createElement('div');
      row.className = yours ? 'serp-row yours' : 'serp-row';
      const r = document.createElement('span'); r.className = 'serp-rank'; r.textContent = rank;
      const t = document.createElement('span'); t.textContent = text;
      row.append(r, t);
      if (pill) {
        const sp = document.createElement('span'); sp.className = 'sim-pill ok'; sp.style.marginLeft = 'auto'; sp.textContent = pill;
        row.appendChild(sp);
      }
      return row;
    };
    list.replaceChildren(...(seoImproved
      ? [
          mkSerpRow('—', 'Tu empresa — Con SEO técnico estructurado', true, 'Ejemplo'),
          mkSerpRow('#2', 'Competidor regional A', false, null),
          mkSerpRow('#3', 'Directorio genérico', false, null),
        ]
      : [
          mkSerpRow('#1', 'Competidor regional A', false, null),
          mkSerpRow('#2', 'Directorio genérico', false, null),
          mkSerpRow('#8', 'Tu empresa — Sin SEO estructurado', true, null),
        ]));
    if (bdg) { bdg.textContent = seoImproved ? 'Demostración: con SEO' : 'Demostración: sin SEO'; bdg.classList.toggle('ok', seoImproved); }
    if (btn) btn.textContent = seoImproved ? 'Ver estado inicial' : 'Simular avance SEO';
  }
  document.getElementById('btn-sim-seo')?.addEventListener('click', toggleSeoSim);
  setTimeout(toggleSeoSim, 2100);

  const localQueries = [
    { input: 'Consulta: «Resumen de facturas pendientes y clientes por contactar hoy»', output: 'Respuesta local: lista generada desde tu base interna. Datos procesados dentro del laboratorio propio sin envío a OpenAI ni Claude.' },
    { input: 'Consulta: «Clasificar mensajes de WhatsApp recibidos fuera de horario»', output: 'Respuesta local: consultas separadas por urgencia y enviadas al CRM local. Cero datos compartidos con servicios externos.' },
    { input: 'Consulta: «Verificar productos cercanos a stock mínimo esta semana»', output: 'Respuesta local: reporte de reposición generado localmente dentro del laboratorio privado de Automatiza RD.' }
  ];
  let localQueryIdx = 0, localTimer = null;
  function resetLocalAiSim() {
    clearTimeout(localTimer);
    const r1 = document.getElementById('sim-loc-1'), r2 = document.getElementById('sim-loc-2'), p1 = document.getElementById('sim-loc-p1'), p2 = document.getElementById('sim-loc-p2'), out = document.getElementById('sim-loc-output'), bdg = document.getElementById('sim-loc-badge');
    r1?.classList.remove('highlight', 'success'); r2?.classList.remove('highlight', 'success');
    if (p1) { p1.className = 'sim-pill warn'; p1.textContent = 'En espera'; }
    if (p2) { p2.className = 'sim-pill warn'; p2.textContent = 'Listo'; }
    if (out) { out.classList.remove('done'); out.textContent = 'Pulsa «Probar consulta local» para simular una consulta empresarial procesada 100% dentro del laboratorio.'; }
    if (bdg) { bdg.textContent = 'En espera de consulta'; bdg.classList.remove('ok'); }
  }
  function runLocalAiSim() {
    clearTimeout(localTimer);
    const q = localQueries[localQueryIdx % localQueries.length]; localQueryIdx++;
    const r1 = document.getElementById('sim-loc-1'), r2 = document.getElementById('sim-loc-2'), p1 = document.getElementById('sim-loc-p1'), p2 = document.getElementById('sim-loc-p2'), out = document.getElementById('sim-loc-output'), bdg = document.getElementById('sim-loc-badge');
    if (!r1 || !r2 || !out) return;
    r1.classList.remove('success'); r1.classList.add('highlight'); r2.classList.remove('success'); r2.classList.add('highlight');
    if (p1) { p1.className = 'sim-pill warn'; p1.textContent = 'Recibiendo local...'; }
    if (p2) { p2.className = 'sim-pill warn'; p2.textContent = 'Procesando IA local...'; }
    out.classList.remove('done'); out.textContent = q.input;
    if (bdg) { bdg.textContent = 'Procesando en laboratorio...'; bdg.classList.remove('ok'); }
    localTimer = setTimeout(() => {
      r1.classList.remove('highlight'); r1.classList.add('success'); r2.classList.remove('highlight'); r2.classList.add('success');
      if (p1) { p1.className = 'sim-pill ok'; p1.textContent = 'Entrada cifrada'; }
      if (p2) { p2.className = 'sim-pill ok'; p2.textContent = 'Respondido local'; }
      out.classList.add('done'); out.textContent = q.output;
      if (bdg) { bdg.textContent = 'Procesado 100% local'; bdg.classList.add('ok'); }
      if (hasGsap && !reducedMotion) window.gsap.fromTo(out, { opacity: 0.4, y: 4 }, { opacity: 1, y: 0, duration: 0.28 });
    }, 360);
  }
  document.getElementById('btn-sim-local')?.addEventListener('click', runLocalAiSim);
  document.getElementById('btn-reset-local')?.addEventListener('click', resetLocalAiSim);

  const waBotOptions = [
    { title: '1. Bot de botones', desc: 'Menú guiado con opciones fijas para responder horarios, ubicación, catálogo básico y derivar rápido a un asesor.', ideal: 'Ideal si recibes siempre las mismas preguntas puntuales y quieres ordenarlas.', previewClient: 'Hola, quiero saber horarios y dirección.', previewBot: 'Elige una opción: [1] Horarios  [2] Ubicación  [3] Hablar con asesor', badge: 'Menú guiado', waText: 'Hola Automatiza RD, me conviene evaluar un Bot de botones para WhatsApp.' },
    { title: '2. Chatbot de WhatsApp con IA', desc: 'Entiende preguntas abiertas en lenguaje natural, responde con la información oficial de tu empresa y califica al prospecto.', ideal: 'Ideal si los clientes preguntan distinto cada vez y quieres responder 24/7 sin sonar rígido.', previewClient: '¿Tienen servicio para Santiago y cómo funciona la membresía?', previewBot: 'Sí, atendemos Santiago y todo RD con instalación gratis y membresía mensual. ¿Qué proceso quieres automatizar?', badge: 'IA conversacional', waText: 'Hola Automatiza RD, me conviene evaluar un Chatbot de WhatsApp con IA.' },
    { title: '3. Conectado a tu sistema', desc: 'Lee y actualiza en vivo tu calendario, CRM, inventario, pedidos a despacho o enlaces de pago sin copiar datos a mano.', ideal: 'Ideal si necesitas agendar citas, consultar existencias, registrar leads o cobrar directo desde el chat.', previewClient: 'Necesito agendar diagnóstico y confirmar disponibilidad.', previewBot: 'Cita registrada en calendario, contacto creado en CRM y resumen enviado al equipo.', badge: 'Integración total', waText: 'Hola Automatiza RD, me conviene un Chatbot de WhatsApp conectado a mi sistema (CRM, calendario, inventario o pagos).' },
    { title: '4. Agente oficial de Meta', desc: 'Opera sobre la API oficial de WhatsApp Business para alto volumen, múltiples asesores, plantillas aprobadas y estabilidad empresarial.', ideal: 'Ideal si tu negocio maneja alto flujo diario y necesita cumplimiento oficial con Meta.', previewClient: 'Estado de mi factura y confirmación de despacho.', previewBot: 'Plantilla oficial verificada: tu pedido #408 está listo para entrega hoy.', badge: 'API oficial Meta', waText: 'Hola Automatiza RD, me conviene un Agente oficial de Meta para WhatsApp Business.' }
  ];
  const compTabs = document.querySelectorAll('.comp-tab');
  function selectWaBotOption(idx) {
    const opt = waBotOptions[idx]; if (!opt) return;
    compTabs.forEach((t, i) => { t.classList.toggle('active', i === idx); t.setAttribute('aria-selected', String(i === idx)); });
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
    set('comp-title', opt.title); set('comp-desc', opt.desc); set('comp-ideal', opt.ideal); set('comp-badge', opt.badge);
    const cta = document.getElementById('comp-wa-cta'); if (cta) cta.href = buildWaUrl(opt.waText);
    const pC = document.getElementById('comp-prev-client'), pB = document.getElementById('comp-prev-bot');
    if (pC && pB) { pC.classList.remove('show'); pB.classList.remove('show'); setTimeout(() => { pC.textContent = opt.previewClient; pC.classList.add('show'); }, 90); setTimeout(() => { pB.textContent = opt.previewBot; pB.classList.add('show'); }, 320); }
  }
  compTabs.forEach((tab, idx) => tab.addEventListener('click', () => selectWaBotOption(idx)));
  if (compTabs.length) selectWaBotOption(1);

  let dealerStep = 0;
  function renderDealer() {
    const rows = [1, 2, 3, 4, 5].map((n) => document.getElementById(`sim-dlr-${n}`)), bdg = document.getElementById('sim-dlr-badge');
    rows.forEach((r, i) => { setStepState(r, i < dealerStep ? 'done' : i === dealerStep ? 'active' : 'pending', 'highlight', 'success'); });
    if (bdg) { bdg.textContent = ['Consulta por WhatsApp', 'Lead calificado', 'Depurado en CRM', 'Expediente listo', 'Test drive agendado'][dealerStep]; bdg.classList.toggle('ok', dealerStep === 4); }
  }
  document.getElementById('btn-sim-dealer')?.addEventListener('click', () => { dealerStep = (dealerStep + 1) % 5; renderDealer(); });
  document.getElementById('btn-reset-dealer')?.addEventListener('click', () => { dealerStep = 0; renderDealer(); });
  setTimeout(() => { dealerStep = 1; renderDealer(); }, 1700);

  let clinicStep = 0;
  function renderClinic() {
    const rows = [1, 2, 3, 4].map((n) => document.getElementById(`sim-cln-${n}`)), bdg = document.getElementById('sim-cln-badge');
    rows.forEach((r, i) => { setStepState(r, i < clinicStep ? 'done' : i === clinicStep ? 'active' : 'pending', 'highlight', 'success'); });
    if (bdg) { bdg.textContent = ['Cita reservada 24/7', 'Recordatorio 24h enviado', 'Asistencia confirmada', 'Reseña Google solicitada'][clinicStep]; bdg.classList.toggle('ok', clinicStep >= 2); }
  }
  document.getElementById('btn-sim-clinic')?.addEventListener('click', () => { clinicStep = (clinicStep + 1) % 4; renderClinic(); });
  document.getElementById('btn-reset-clinic')?.addEventListener('click', () => { clinicStep = 0; renderClinic(); });
  setTimeout(() => { clinicStep = 1; renderClinic(); }, 2000);

  const guideForm = document.getElementById('guide-form');
  if (guideForm) {
    guideForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formParams = { form_type: 'guia', page_key: pageKey, placement: placementOf(guideForm) };
      const simId = document.getElementById('ops-console')?.dataset.selected;
      if (simId) formParams.simulator_id = simId;
      trackEvent('quote_form_submit', formParams);
      const contacto = (document.getElementById('g-contacto')?.value || '').trim();
      const empresa = (document.getElementById('g-empresa')?.value || '').trim();
      const msg = ['Hola Automatiza RD, quiero recibir la guía gratuita sobre automatización para mi negocio.', `Correo o WhatsApp: ${contacto}`, empresa ? `Empresa: ${empresa}` : ''].filter(Boolean).join('\n');
      window.open(`https://wa.me/18498028229?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }
});
