/* ==========================================================================
   MISSION 14: DEPTH + SCROLL MOTION LAYER (custom GSAP ScrollTrigger)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const gsap = window.gsap;
  const ST = window.ScrollTrigger;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!gsap || !ST || reduce) return;
  gsap.registerPlugin(ST);
  const finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const wide = () => window.innerWidth >= 760;

  /* 1. Floating light orbs in every major section, drifting at different speeds on scroll */
  const palette = {
    dark: ['rgba(70,185,130,0.30)', 'rgba(222,111,73,0.20)', 'rgba(90,210,90,0.18)'],
    light: ['rgba(70,185,130,0.16)', 'rgba(222,111,73,0.10)', 'rgba(70,185,130,0.10)']
  };
  const sections = document.querySelectorAll('.hero, .section, .counter-strip');
  sections.forEach((sec, si) => {
    const isDark = sec.classList.contains('hero') || sec.classList.contains('section-dark') || sec.classList.contains('section-contact');
    const cols = isDark ? palette.dark : palette.light;
    sec.classList.add('depth-host');
    const defs = [
      { size: 520, left: '-8%', top: '-6%', c: cols[0], speed: -120 },
      { size: 420, left: '72%', top: '38%', c: cols[1], speed: 160 },
      { size: 340, left: '30%', top: '78%', c: cols[2], speed: -80 }
    ];
    defs.forEach((d, i) => {
      if (!wide() && i > 0) return;
      const o = document.createElement('span');
      o.className = 'depth-orb';
      o.setAttribute('aria-hidden', 'true');
      o.style.cssText = `width:${d.size}px;height:${d.size}px;left:${d.left};top:${d.top};background:radial-gradient(circle at 50% 50%, ${d.c} 0%, transparent 68%);`;
      sec.insertBefore(o, sec.firstChild);
      gsap.fromTo(o, { y: -d.speed / 2 }, {
        y: d.speed / 2, ease: 'none',
        scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.8 }
      });
      if (si === 0 && i < 2 && finePointer) o.dataset.mouse = String(i === 0 ? 0.04 : -0.06);
    });
  });

  /* 2. Hero: logo watermark rotates/scales with scroll, content lifts and fades, simulator floats slower */
  const hero = document.querySelector('.hero');
  if (hero) {
    const wm = document.createElement('img');
    wm.className = 'depth-logo';
    wm.src = '/assets/logo-automatiza-rd-verde-transparente.png?v=20261207-m14';
    wm.alt = '';
    wm.setAttribute('aria-hidden', 'true');
    hero.insertBefore(wm, hero.firstChild);
    gsap.fromTo(wm, { rotation: -4, scale: 0.92, y: 0 }, {
      rotation: 8, scale: 1.18, y: -90, ease: 'none',
      scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1 }
    });
    const hc = hero.querySelector('.hero-content');
    const hs = hero.querySelector('.hero-grid .sim-stage');
    if (hc) gsap.to(hc, { y: -70, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 30%', scrub: true } });
    if (hs) gsap.to(hs, { y: -36, scale: 0.97, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 30%', scrub: true } });
    const heroH1 = hero.querySelector('h1');
    if (heroH1) gsap.fromTo(heroH1, { y: 34, opacity: 0, filter: 'blur(8px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.1, ease: 'power3.out', delay: 0.15, clearProps: 'filter' });
  }

  /* 3. Mouse parallax for hero orbs */
  if (finePointer) {
    const movers = Array.from(document.querySelectorAll('.depth-orb[data-mouse]')).map((el) => ({
      f: parseFloat(el.dataset.mouse), qx: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3.out' })
    }));
    window.addEventListener('pointermove', (e) => {
      const nx = e.clientX - window.innerWidth / 2;
      movers.forEach((m) => m.qx(nx * m.f * 4));
    }, { passive: true });
  }

  /* 4. Section titles: word-by-word masked reveal */
  document.querySelectorAll('.section-header h2, .section h2.reveal-title').forEach((h) => {
    if (h.children.length || h.dataset.split) return;
    h.dataset.split = '1';
    const words = h.textContent.trim().split(/\s+/);
    h.textContent = '';
    const inners = words.map((w, i) => {
      const outer = document.createElement('span');
      outer.className = 'split-word';
      const inner = document.createElement('span');
      inner.className = 'split-inner';
      inner.textContent = w;
      outer.appendChild(inner);
      h.appendChild(outer);
      if (i < words.length - 1) h.appendChild(document.createTextNode(' '));
      return inner;
    });
    gsap.from(inners, {
      yPercent: 115, rotation: 3, duration: 0.85, ease: 'power4.out', stagger: 0.045,
      scrollTrigger: { trigger: h, start: 'top 88%', once: true }
    });
  });

  /* 5. Pointer-driven 3D tilt + light that follows the cursor on cards and simulators */
  if (finePointer) {
    const hosts = document.querySelectorAll('.sim-stage, .service-card, .sector-card, .membership-pillar, .diff-card, .guarantee-point, .case-card');
    hosts.forEach((el) => {
      el.classList.add('tilt-host');
      const glow = document.createElement('span');
      glow.className = 'glow-follow';
      glow.setAttribute('aria-hidden', 'true');
      el.insertBefore(glow, el.firstChild);
      const max = el.classList.contains('sim-stage') ? 3.2 : 6;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
        gsap.to(el, { rotationY: (px - 0.5) * max * 2, rotationX: -(py - 0.5) * max * 2, y: -4, transformPerspective: 1000, transformOrigin: 'center', duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
      });
      el.addEventListener('pointerleave', () => {
        gsap.to(el, { rotationX: 0, rotationY: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.6)', overwrite: 'auto' });
      });
    });
  }

  /* 6. Scroll-velocity skew on the big grids (fluid, scroll-reactive feel) */
  const grids = gsap.utils.toArray('.services-grid, .sim-grid, .sectors-grid');
  if (grids.length) {
    const skewTo = gsap.quickTo(grids, 'skewY', { duration: 0.6, ease: 'power3.out' });
    let idle;
    ST.create({
      onUpdate: (self) => {
        skewTo(gsap.utils.clamp(-1.6, 1.6, self.getVelocity() / -520));
        clearTimeout(idle);
        idle = setTimeout(() => skewTo(0), 90);
      }
    });
  }

  /* 7. Headline sweeps: counters and kickers slide in with a light sweep */
  gsap.utils.toArray('.section-kicker').forEach((k) => {
    gsap.fromTo(k, { x: -26, opacity: 0 }, { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: k, start: 'top 92%', once: true } });
  });
  gsap.utils.toArray('.counter-item').forEach((c, i) => {
    gsap.fromTo(c, { y: 40, scale: 0.9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.8, delay: i * 0.08, ease: 'back.out(1.5)', scrollTrigger: { trigger: c, start: 'top 94%', once: true } });
  });

  /* 8. Timeline steps: sequential rise with perspective */
  const steps = gsap.utils.toArray('.timeline-step');
  if (steps.length) {
    steps.forEach((s, i) => gsap.fromTo(s, { y: 60, rotationX: -12, transformPerspective: 900 }, {
      y: 0, rotationX: 0, duration: 0.9, ease: 'power3.out', delay: i * 0.05,
      scrollTrigger: { trigger: s, start: 'top 90%', once: true }
    }));
  }

  /* 9. Refresh triggers when layout changes (services toggle, finder results) */
  ['btn-toggle-services', 'finder-search'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(id === 'finder-search' ? 'input' : 'click', () => setTimeout(() => ST.refresh(), 120));
  });
  window.addEventListener('load', () => ST.refresh());
});
