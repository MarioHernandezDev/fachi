(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  /* QR decorativo del reverso de la tarjeta (se pinta siempre) */
  const qr = $('.qr');
  if (qr) {
    let seed = 7;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const finder = (x, y) =>
      `<path d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5z" fill-rule="evenodd"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3"/>`;
    let out = finder(0, 0) + finder(18, 0) + finder(0, 18);
    for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) {
      const inFinder = (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16);
      if (!inFinder && rnd() > 0.52) out += `<rect x="${x}" y="${y}" width="1" height="1"/>`;
    }
    qr.innerHTML = out;
  }

  if (!window.gsap || !window.ScrollTrigger || reduce) {
    root.classList.remove('js');
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const finePointer = matchMedia('(pointer: fine)').matches;

  /* ---------- utilidades ---------- */
  const split = (el) => {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.textContent = '';
    const chars = [];
    text.split(' ').forEach((word, i, arr) => {
      const w = document.createElement('span');
      w.className = 'w';
      w.setAttribute('aria-hidden', 'true');
      [...word].forEach((c) => {
        const ch = document.createElement('span');
        ch.className = 'ch';
        ch.textContent = c;
        w.appendChild(ch);
        chars.push(ch);
      });
      el.appendChild(w);
      if (i < arr.length - 1) el.appendChild(document.createTextNode(' '));
    });
    return chars;
  };

  const splitWords = (el) => {
    const text = el.textContent.trim();
    el.setAttribute('aria-label', text);
    el.innerHTML = text
      .split(' ')
      .map((w) => `<span class="w" aria-hidden="true">${w}</span>`)
      .join(' ');
    return $$('.w', el);
  };

  const prepDraw = (svg) =>
    $$('path,rect,circle,line,polyline', svg).map((p) => {
      const len = p.getTotalLength ? Math.ceil(p.getTotalLength()) + 1 : 200;
      p.style.strokeDasharray = len;
      p.style.strokeDashoffset = len;
      return p;
    });

  const chars = new Map();
  $$('[data-split]').forEach((el) => chars.set(el, split(el)));

  /* ---------- barra: se esconde al bajar ---------- */
  const bar = $('.bar');
  ScrollTrigger.create({
    start: 40,
    end: 'max',
    onToggle: (s) => bar.classList.toggle('solid', s.isActive),
  });
  ScrollTrigger.create({
    start: 120,
    end: 'max',
    onUpdate: (s) => gsap.to(bar, { yPercent: s.direction > 0 ? -110 : 0, duration: 0.5, ease: 'power3.out', overwrite: true }),
  });

  /* ---------- LOGO: el rectángulo crece y el círculo cae encima ---------- */
  const logoIn = (svg, d = 1) => {
    const tl = gsap.timeline();
    tl.from($('.lg-r', svg), { scaleY: 0, transformOrigin: '50% 100%', duration: 0.9 * d, ease: 'expo.out' })
      .from($('.lg-c', svg), { y: -520, duration: 1.1 * d, ease: 'bounce.out' }, 0.15 * d);
    const sh = $('.lg-s', svg);
    if (sh) tl.from(sh, { opacity: 0, scale: 0.4, transformOrigin: '50% 50%', duration: 1 * d, ease: 'power2.out' }, 0.55 * d);
    return tl;
  };

  /* ---------- HERO ---------- */
  const heroLines = $$('.hero-title .line');
  const heroChars = heroLines.flatMap((l) => chars.get(l));

  /* imagen de la portada: en PC entra como triángulo desde la esquina; en móvil se asienta con un zoom suave */
  const isDesk = () => matchMedia('(min-width: 900px)').matches;
  const mediaIn = () => {
    const tl = gsap.timeline();
    if (isDesk()) {
      tl.fromTo('.hero-tri', { clipPath: 'polygon(100% 0%,100% 0%,100% 100%,100% 100%)' },
          { clipPath: 'polygon(32.5% 0%,100% 0%,100% 100%,5% 100%)', duration: 1.3, ease: 'expo.out' })
        .fromTo('.hero-img', { clipPath: 'polygon(100% 0%,100% 0%,100% 100%,100% 100%)' },
          { clipPath: 'polygon(36% 0%,100% 0%,100% 100%,9% 100%)', duration: 1.4, ease: 'expo.out' }, 0.12)
        .fromTo('.hero-img img', { scale: 1.3 }, { scale: 1.02, duration: 1.8, ease: 'expo.out' }, 0.12);
    } else {
      tl.from('.hero-img', { autoAlpha: 0, duration: 1, ease: 'power2.out' })
        .from('.hero-img img', { scale: 1.18, yPercent: 6, duration: 1.6, ease: 'expo.out' }, 0);
    }
    return tl;
  };

  const intro = () => {
    gsap.set(['.hero-title', '.hero-foot', '.hero-media'], { autoAlpha: 1 });
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from(heroChars, { yPercent: 118, rotation: 10, duration: 1.4, stagger: 0.028 })
      .add(mediaIn(), 0.1)
      .from('.hero-foot > *', { y: 30, autoAlpha: 0, duration: 1, stagger: 0.12 }, '-=1.1')
      .from(['.brand', '.bar > .btn'], { yPercent: -120, autoAlpha: 0, duration: 1, stagger: 0.08 }, '-=1')
      .fromTo('.bar-nav a', { autoAlpha: 0, y: -10 }, { autoAlpha: 1, y: 0, duration: 0.8, stagger: 0.05 }, '<0.1')
      .add(logoIn($('.brand-mark .logo'), 0.8), '-=0.9');
  };

  const fontsReady = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1500))]) : Promise.resolve();
  fontsReady.then(() => {
    intro();
    ScrollTrigger.refresh();
  });

  heroLines.forEach((l, i) =>
    gsap.to(l, {
      yPercent: -18 - i * 14,
      ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
    })
  );
  gsap.matchMedia()
    .add('(max-width: 899px)', () => {
      gsap.to('.hero-media', {
        yPercent: 14, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
    })
    .add('(min-width: 900px)', () => {
      const img = $('.hero-img img');
      /* al bajar, la foto se acerca un poco y el corte se endereza */
      gsap.fromTo(img, { scale: 1.02 }, {
        scale: 1.14, ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      gsap.fromTo('.hero-img', { clipPath: 'polygon(36% 0%,100% 0%,100% 100%,9% 100%)' }, {
        clipPath: 'polygon(24% 0%,100% 0%,100% 100%,15% 100%)', ease: 'none', immediateRender: false,
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      if (finePointer) {
        const ix = gsap.quickTo(img, 'x', { duration: 1.2, ease: 'power3' });
        const iy = gsap.quickTo(img, 'y', { duration: 1.2, ease: 'power3' });
        const onMove = (e) => {
          ix((e.clientX / innerWidth - 0.5) * -10);
          iy((e.clientY / innerHeight - 0.5) * -7);
        };
        $('.hero').addEventListener('pointermove', onMove);
        return () => $('.hero').removeEventListener('pointermove', onMove);
      }
    });

  /* ---------- IDEA: palabras que se encienden ---------- */
  const ideaWords = splitWords($('[data-words]'));
  gsap.fromTo(
    ideaWords,
    { opacity: 0.12 },
    {
      opacity: 1,
      stagger: 0.1,
      ease: 'none',
      scrollTrigger: { trigger: '.idea', start: 'top 70%', end: 'bottom 70%', scrub: true },
    }
  );

  /* ---------- IDEA: logo grande en escritorio ---------- */
  gsap.matchMedia().add('(min-width: 900px)', () => {
    const il = $('.idea-logo');
    const st = { trigger: '.idea', start: 'top 85%', end: 'center 45%', scrub: 0.6 };
    gsap.from($('.lg-r', il), { scaleY: 0, transformOrigin: '50% 100%', ease: 'power2.out', scrollTrigger: st });
    gsap.from($('.lg-c', il), { x: 160, y: -260, ease: 'power2.out', scrollTrigger: st });
  });

  /* ---------- CINTA con inercia del scroll ---------- */
  const track = $('.ribbon-track');
  const setX = gsap.quickSetter(track, 'x', 'px');
  let rx = 0, speed = 1, target = 1, dir = 1, live = false;
  ScrollTrigger.create({
    trigger: '.ribbon',
    start: 'top bottom',
    end: 'bottom top',
    onToggle: (s) => (live = s.isActive),
    onUpdate: (s) => {
      dir = s.direction;
      target = dir * (1 + Math.min(Math.abs(s.getVelocity()) / 250, 7));
    },
  });
  gsap.ticker.add((t, dt) => {
    if (!live) return;
    target += (dir - target) * 0.04;
    speed += (target - speed) * 0.1;
    const w = track.firstElementChild.offsetWidth;
    rx = gsap.utils.wrap(-w, 0, rx - speed * dt * 0.07);
    setX(rx);
  });

  /* ---------- PROGRAMAS Y DATOS: la tablet se va llenando ---------- */
  const datosTitle = $$('.datos .big [data-split]').flatMap((el) => chars.get(el));
  gsap.timeline({ scrollTrigger: { trigger: '.datos', start: 'top 80%', once: true } })
    .from(datosTitle, { yPercent: 40, opacity: 0, duration: 0.5, stagger: 0.01, ease: 'power3.out' })
    .from('.datos-lead', { y: 14, opacity: 0, duration: 0.5, ease: 'power3.out' }, 0.2);

  const tab = $('.tab');
  const prevDraw = prepDraw($('.prev-draw'));
  const realDraw = prepDraw($('.real'));
  const tabTl = gsap.timeline({ scrollTrigger: { trigger: tab, start: 'top 82%', once: true } });
  tabTl
    .from(tab, { y: 60, rotation: -3, opacity: 0, duration: 0.9, ease: 'expo.out' })
    .from('.tab-head > *', { y: 10, opacity: 0, duration: 0.4, stagger: 0.06, ease: 'power2.out' }, 0.25)
    .from('.row', { x: -14, opacity: 0, duration: 0.4, stagger: 0.07, ease: 'power2.out' }, 0.35)
    .from('.lvl i', { scaleX: 0, duration: 0.9, stagger: 0.07, ease: 'expo.out' }, 0.45)
    .from('.pedir', { scale: 0, duration: 0.5, ease: 'back.out(3)' }, 1)
    .from('.chart', { y: 16, opacity: 0, duration: 0.5, ease: 'power3.out' }, 0.6)
    .to(realDraw, { strokeDashoffset: 0, duration: 1, ease: 'power2.inOut' }, 0.8)
    .from('.chart .area', { opacity: 0, duration: 0.8 }, 1.2)
    .from('.chart .now', { scale: 0, transformOrigin: '50% 50%', duration: 0.5, ease: 'back.out(3)' }, 1.7)
    .to(prevDraw, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' }, 1.85)
    .from('.tip', { y: 14, opacity: 0, duration: 0.5, ease: 'power3.out' }, 2.3);
  $$('.qty[data-n]').forEach((q) => {
    const n = { v: 0 };
    const end = +q.dataset.n;
    tabTl.to(n, { v: end, duration: 1.1, ease: 'power2.out', onUpdate: () => (q.textContent = Math.round(n.v)) }, 0.45);
  });
  gsap.matchMedia().add('(min-width: 900px)', () => {
    gsap.fromTo(tab, { yPercent: 6 }, {
      yPercent: -6, ease: 'none', immediateRender: false,
      scrollTrigger: { trigger: '.datos', start: 'top bottom', end: 'bottom top', scrub: true },
    });
  });

  /* ---------- DEMO NFC (fijada) ---------- */
  const phone = $('.phone');
  const nfc = $('.nfc');
  const caps = $$('.cap span');
  gsap.set(nfc, { x: 0, xPercent: -50, transformPerspective: 900 });
  gsap.set(['.call', ...caps], { y: 0 });
  gsap.set(caps.slice(1), { yPercent: 130 });

  const demo = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: '.demo',
      start: 'top top',
      end: () => '+=' + innerHeight * 2.4,
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true,
    },
  });

  demo
    .fromTo(nfc,
      { y: () => innerHeight * 0.6, rotation: -22, rotationX: 60 },
      { y: () => -phone.offsetHeight * 0.06, rotation: -6, rotationX: 0, duration: 1.2, ease: 'power2.out' })
    .fromTo('.ripples i', { scale: 0.2, opacity: 1 }, { scale: 2.4, opacity: 0, duration: 0.7, stagger: 0.18, ease: 'power1.out' }, '-=0.15')
    .addLabel('web', '-=0.5')
    .to('.lock', { opacity: 0, scale: 1.08, duration: 0.4 }, 'web')
    .fromTo('.site', { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'power3.out' }, 'web')
    .to(caps[0], { yPercent: -130, duration: 0.4 }, 'web')
    .fromTo(caps[1], { yPercent: 130 }, { yPercent: 0, duration: 0.5, ease: 'power3.out' }, 'web+=0.15')
    .to(nfc, { y: () => innerHeight * 0.7, rotation: 14, rotationX: 40, duration: 0.9, ease: 'power2.in' }, 'web+=0.3')
    .to('.site-scroll', { yPercent: -26, duration: 1, ease: 'power1.inOut' }, '+=0.1')
    .to('.btn-call', { scale: 0.88, duration: 0.12 })
    .to('.btn-call', { scale: 1, duration: 0.12 })
    .addLabel('call')
    .fromTo('.call', { yPercent: 101 }, { yPercent: 0, duration: 0.6, ease: 'power3.out' }, 'call')
    .to(caps[1], { yPercent: -130, duration: 0.4 }, 'call')
    .fromTo(caps[2], { yPercent: 130 }, { yPercent: 0, duration: 0.5, ease: 'power3.out' }, 'call+=0.15')
    .to({}, { duration: 0.6 });

  /* ---------- SERVICIOS ---------- */
  $$('.services [data-stretch]').forEach((el) => gsap.from(el, {
    clipPath: 'inset(0% 100% 0% 0%)', x: -24, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: el, start: 'top 90%', once: true },
  }));

  $$('.svc').forEach((el) => {
    const draw = prepDraw($('.ico', el));
    const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 94%', once: true } });
    tl.fromTo(el, { '--s': 0 }, { '--s': 1, duration: 0.6, ease: 'power3.out' })
      .to(draw, { strokeDashoffset: 0, duration: 0.6, stagger: 0.04, ease: 'power2.out' }, 0)
      .from(chars.get($('h3', el)), { yPercent: 40, opacity: 0, duration: 0.45, stagger: 0.008, ease: 'power3.out' }, 0.05)
      .from($$('p', el), { y: 10, opacity: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out' }, 0.12);
  });

  const free = $('.free');
  const freeDraw = prepDraw($('.ico', free));
  gsap.timeline({ scrollTrigger: { trigger: free, start: 'top 92%', once: true } })
    .from(free, { scale: 0.94, y: 30, duration: 0.6, ease: 'power3.out' })
    .to(freeDraw, { strokeDashoffset: 0, duration: 0.6, stagger: 0.05, ease: 'power2.out' }, 0.1)
    .from(chars.get($('h3', free)), { yPercent: 40, opacity: 0, duration: 0.45, stagger: 0.01, ease: 'power3.out' }, 0.1)
    .from($('p', free), { y: 10, opacity: 0, duration: 0.45 }, 0.2);

  /* ---------- PACK ---------- */
  const packTitle = $$('.pack .big [data-split]').flatMap((el) => chars.get(el));
  gsap.from(packTitle, {
    yPercent: 40, opacity: 0, duration: 0.5, stagger: 0.01, ease: 'power3.out',
    scrollTrigger: { trigger: '.pack', start: 'top 85%', once: true },
  });

  gsap.fromTo('.card3d',
    { rotationY: -32, rotationX: 22, rotationZ: -8 },
    { rotationY: 200, rotationX: -10, rotationZ: 5, ease: 'none',
      scrollTrigger: { trigger: '.card3d-wrap', start: 'top 92%', end: 'bottom 8%', scrub: 0.9 } });

  if (finePointer) {
    const wrap = $('.card3d-wrap');
    const rx3 = gsap.quickTo(wrap, 'rotationX', { duration: 0.8, ease: 'power3' });
    const ry3 = gsap.quickTo(wrap, 'rotationY', { duration: 0.8, ease: 'power3' });
    gsap.set(wrap, { transformPerspective: 1100 });
    $('.pack').addEventListener('pointermove', (e) => {
      ry3((e.clientX / innerWidth - 0.5) * 22);
      rx3((e.clientY / innerHeight - 0.5) * -16);
    });
  }

  $$('.checks li').forEach((li) => {
    const d = prepDraw($('svg', li));
    gsap.timeline({ scrollTrigger: { trigger: li, start: 'top 94%', once: true } })
      .from(li, { x: -12, opacity: 0, duration: 0.45, ease: 'power2.out' })
      .to(d, { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' }, 0.1);
  });


  /* ---------- PROCESO: scroll horizontal ---------- */
  const ptrack = $('.process-track');
  const dist = () => ptrack.scrollWidth - innerWidth;
  const horiz = gsap.to(ptrack, {
    x: () => -dist(),
    ease: 'none',
    scrollTrigger: {
      trigger: '.process',
      start: 'top top',
      end: () => '+=' + dist(),
      pin: true,
      scrub: 0.6,
      invalidateOnRefresh: true,
    },
  });

  prepDraw($('.swipe'));
  gsap.to('.swipe path', {
    strokeDashoffset: 0, duration: 1.2, ease: 'power2.inOut',
    scrollTrigger: { trigger: '.process', start: 'top 60%' },
  });

  $$('.panel:not(.panel-intro)').forEach((panel) => {
    const st = { trigger: panel, containerAnimation: horiz, start: 'left 95%', end: 'left 25%', scrub: true };
    gsap.fromTo($('.verb', panel), { letterSpacing: '0.35em', xPercent: 18 }, { letterSpacing: '0.01em', xPercent: 0, ease: 'none', scrollTrigger: st });
    gsap.from($('p', panel), { opacity: 0, y: 20, ease: 'none', scrollTrigger: { ...st, start: 'left 90%', end: 'left 50%' } });
  });

  /* ---------- PREGUNTAS ---------- */
  gsap.from('.faq [data-stretch]', {
    clipPath: 'inset(0% 100% 0% 0%)', x: -24, duration: 0.7, ease: 'power3.out',
    scrollTrigger: { trigger: '.faq', start: 'top 85%', once: true },
  });
  $$('.faq details').forEach((d) => {
    gsap.from(d, {
      y: 18, opacity: 0, duration: 0.45, ease: 'power3.out',
      scrollTrigger: { trigger: d, start: 'top 94%', once: true },
    });
  });

  /* ---------- CTA ---------- */
  const ctaChars = $$('.cta-title .line').flatMap((l) => chars.get(l));
  gsap.timeline({ scrollTrigger: { trigger: '.cta', start: 'top 80%', once: true } })
    .from(ctaChars, { yPercent: 118, rotation: 10, duration: 0.9, stagger: 0.02, ease: 'expo.out' })
    .from('.cta-copy', { y: 16, opacity: 0, duration: 0.5, ease: 'power3.out' }, 0.3)
    .from('.cta .btn', { y: 16, opacity: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' }, 0.4);

  if (finePointer) {
    $$('[data-magnet]').forEach((b) => {
      const mx = gsap.quickTo(b, 'x', { duration: 0.6, ease: 'elastic.out(1,0.4)' });
      const my = gsap.quickTo(b, 'y', { duration: 0.6, ease: 'elastic.out(1,0.4)' });
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.18);
        my((e.clientY - r.top - r.height / 2) * 0.3);
      });
      b.addEventListener('pointerleave', () => { mx(0); my(0); });
    });
  }

  /* ---------- FOOTER ---------- */
  const footLogo = logoIn($('.logo-big'), 1.2).pause();
  const footMark = gsap.fromTo('.foot-mark',
    { letterSpacing: '0.3em', opacity: 0 },
    { letterSpacing: '0.01em', opacity: 1, duration: 1.6, ease: 'expo.out', paused: true });
  ScrollTrigger.create({
    trigger: '.foot',
    start: 'top 75%',
    onEnter: () => { footLogo.restart(); footMark.restart(); },
  });
})();
