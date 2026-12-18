/* ==========================================================
   TRABAJOS · cada marca transforma la sección
   - logos sin caja; al pasar el mouse, el mundo de la marca "asoma"
   - al elegir: el mundo se expande en círculo desde el logo (clip-path),
     los logos se reacomodan (Flip) y el nombre entra letra por letra
   - "Ver proyecto": expand del video hasta ser la página del proyecto
     (View Transitions, con alternativa a mano)
   - al volver de un proyecto, cae acá con esa marca elegida
   Uso: SITIO.trabajos.armar() · SITIO.trabajos.volver()
   ========================================================== */
(function () {
  const B = window.BASE, { $, $$ } = B;
  const html = document.documentElement;

  const T = { activo: null, extras: {}, sec: null };
  function armar() {
    const sec = (T.sec = $('#trabajos'));
    const mundos = $('.mundos', sec);
    const selector = $('.selector', sec);
    const P = window.PROYECTOS || [];

    // fuentes de las marcas: se cargan cuando te acercás
    ScrollTrigger.create({
      trigger: sec, start: 'top 250%', once: true,
      onEnter: () => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = window.FUENTES_MARCAS; document.head.appendChild(l); },
    });

    // armar mundos y logos
    P.forEach(p => {
      const m = document.createElement('div');
      m.className = `mundo mundo--${p.id}`; m.dataset.id = p.id;
      m.innerHTML = `<div class="mundo__fondo"></div>${decoradoMundo(p.id)}`;
      mundos.appendChild(m);

      const b = document.createElement('button');
      b.type = 'button'; b.className = 'selector__logo'; b.dataset.id = p.id;
      b.setAttribute('aria-pressed', 'false');
      b.innerHTML = `<img src="${p.logo}" width="${p.logoAncho}" height="${p.logoAlto}" alt="${p.nombre}" decoding="async">`;
      b.addEventListener('click', () => elegir(p.id, { origen: b }));
      // al pasar el mouse: el mismo efecto para todos (lo hace el CSS: el logo se agranda, los demás pasan a gris)
      selector.appendChild(b);
    });

    // video
    const video = $('.detalle__video video', sec);
    T.video = video;
    T.videoCtl = null;

    // "Ver proyecto" → expand
    $('.detalle__ver', sec).addEventListener('click', e => expandir(e));
    $('.detalle__video', sec).addEventListener('click', e => expandir(e));

    // detalles de cada mundo que responden al mouse
    armarExtras(sec);

    // teclado: flechas para pasar de marca
    selector.addEventListener('keydown', e => {
      if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      const bs = $$('.selector__logo', selector); const i = bs.indexOf(document.activeElement); if (i < 0) return;
      const j = (i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length;
      bs[j].focus(); bs[j].click();
    });
  }

  function centroEn(sec, el) {
    const r = sec.getBoundingClientRect(), o = el.getBoundingClientRect();
    return [((o.left + o.width / 2 - r.left) / r.width * 100).toFixed(2), ((o.top + o.height / 2 - r.top) / r.height * 100).toFixed(2)];
  }
  function asomar(id, b) {
    if (B.reducir || id === T.activo) return;
    const mundo = $(`.mundo--${id}`, T.sec);
    const [x, y] = centroEn(T.sec, b);
    T.asomando = { id, x, y };
    mundo.classList.add('asoma');
    gsap.fromTo(mundo, { clipPath: `circle(0% at ${x}% ${y}%)` }, { clipPath: `circle(${T.activo ? 5 : 8}% at ${x}% ${y}%)`, duration: .7, ease: 'expo.out', overwrite: true });
  }
  function esconder(id) {
    if (!T.asomando || T.asomando.id !== id || id === T.activo) return;
    const { x, y } = T.asomando; T.asomando = null;
    const mundo = $(`.mundo--${id}`, T.sec);
    gsap.to(mundo, { clipPath: `circle(0% at ${x}% ${y}%)`, duration: .45, ease: 'power3.in', overwrite: true, onComplete: () => mundo.classList.remove('asoma') });
  }

  function decoradoMundo(id) {
    if (id === 'recover') return `<div class="mundo__grano"></div><div class="mundo__spray mundo__spray--a"></div><div class="mundo__spray mundo__spray--b"></div><div class="mundo__spray mundo__spray--c"></div><canvas class="mundo__lienzo"></canvas>`;
    if (id === 'embrague') return `<div class="mundo__grilla"></div><div class="mundo__grano"></div>${discoSVG()}`;
    if (id === 'nakina') return `<svg class="mundo__anillos" viewBox="0 0 400 400" aria-hidden="true">${[30, 58, 84, 112, 136, 164, 190].map((r, i) => `<circle cx="200" cy="200" r="${r + (i % 2) * 3}"/>`).join('')}</svg><div class="mundo__luz"></div>`;
    return '';
  }
  function discoSVG() { // disco de embrague (decoración): masa, estrías, resortes y remaches
    const remaches = Array.from({ length: 16 }, (_, i) => { const a = i / 16 * Math.PI * 2; return `<circle cx="${200 + Math.cos(a) * 150}" cy="${200 + Math.sin(a) * 150}" r="5"/>`; }).join('');
    const resortes = Array.from({ length: 6 }, (_, i) => `<rect x="182" y="96" width="36" height="20" rx="5" transform="rotate(${i * 60} 200 200)"/>`).join('');
    const estrias = Array.from({ length: 20 }, (_, i) => `<line x1="200" y1="160" x2="200" y2="148" transform="rotate(${i * 18} 200 200)"/>`).join('');
    return `<svg class="mundo__disco" viewBox="0 0 400 400" aria-hidden="true"><circle class="d-forro" cx="200" cy="200" r="190"/><circle cx="200" cy="200" r="168"/><circle cx="200" cy="200" r="132"/><g class="d-remaches">${remaches}</g><g class="d-resortes">${resortes}</g><circle cx="200" cy="200" r="62"/><g class="d-estrias">${estrias}</g><circle class="d-centro" cx="200" cy="200" r="34"/></svg>`;
  }

  function aplicarTema(p) {
    const t = p.tema, s = T.sec.style;
    s.setProperty('--m-fondo', t.fondo); s.setProperty('--m-texto', t.texto); s.setProperty('--m-acento', t.acento);
    s.setProperty('--m-acento2', t.acento2); s.setProperty('--m-suave', t.suave);
    s.setProperty('--m-f-nombre', t.fuenteNombre); s.setProperty('--m-f-texto', t.fuenteTexto); s.setProperty('--m-f-dato', t.fuenteDato);
    T.sec.classList.toggle('oscuro', !!t.oscuro);
    html.style.setProperty('--barra-color', t.texto);
    html.style.setProperty('--m-texto', t.texto);
  }

  function elegir(id, { origen, inmediato } = {}) {
    if (T.activo === id) return;
    const sec = T.sec;
    const p = (window.PROYECTOS || []).find(x => x.id === id); if (!p) return;
    const anterior = T.activo;
    T.activo = id;

    // 1) los logos se reacomodan (Flip: anima del lugar viejo al nuevo)
    const logos = $$('.selector__logo', sec);
    const estado = Flip.getState(logos.concat($('.selector', sec)));
    sec.dataset.activo = id;
    logos.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
    if (!anterior && !inmediato && !B.reducir) Flip.from(estado, { duration: .9, ease: 'expo.inOut', scale: true });

    // 2) el mundo nuevo se expande en círculo desde el logo tocado
    const mundo = $(`.mundo--${id}`, sec);
    $$('.mundo', sec).forEach(m => m.classList.toggle('arriba', m === mundo));
    mundo.classList.remove('dormido');
    if (inmediato || B.reducir) {
      gsap.set(mundo, { clipPath: 'circle(150% at 50% 50%)' });
      $$('.mundo', sec).forEach(m => { if (m !== mundo) { gsap.set(m, { clipPath: 'circle(0% at 50% 50%)' }); m.classList.add('dormido'); } });
    } else {
      // si ya estaba asomando, crece desde ese mismo círculo
      const desde = T.asomando && T.asomando.id === id ? T.asomando : null;
      const [x, y] = desde ? [desde.x, desde.y] : centroEn(sec, origen || logos[0]);
      T.asomando = null;
      // el círculo lo anima el navegador directo (Web Animations): así se mueve en la placa de video y no traba la página
      gsap.killTweensOf(mundo);
      const inicio = desde ? getComputedStyle(mundo).clipPath : `circle(0% at ${x}% ${y}%)`;
      const final = `circle(150% at ${x}% ${y}%)`;
      mundo.getAnimations().forEach(an => an.cancel());
      const anim = mundo.animate([{ clipPath: inicio }, { clipPath: final }], {
        duration: 1100, easing: desde ? 'cubic-bezier(.16, 1, .3, 1)' : 'cubic-bezier(.87, 0, .13, 1)', fill: 'forwards',
      });
      anim.onfinish = () => {
        mundo.style.clipPath = final; anim.cancel();
        if (T.activo !== id) return;
        $$('.mundo', sec).forEach(m => { if (m !== mundo) { m.getAnimations().forEach(an => an.cancel()); gsap.set(m, { clipPath: 'circle(0% at 50% 50%)' }); m.classList.add('dormido'); } });
      };
    }
    $$('.mundo', sec).forEach(m => m.classList.remove('asoma'));
    aplicarTema(p);

    // 3) contenido: nombre letra por letra, el resto entra suave
    const nombre = $('.detalle__nombre', sec);
    const url = `proyectos/${p.id}.html`;
    const poner = () => {
      if (T.splitNombre) T.splitNombre.revert();
      nombre.textContent = p.nombre;
      $('.detalle__bajada', sec).textContent = p.bajada;
      $('.detalle__estado', sec).textContent = p.ficha.estado;
      const ver = $('.detalle__ver', sec); ver.href = url; ver.setAttribute('aria-label', `Ver proyecto: ${p.nombre}`);
      $('.detalle__video', sec).href = url;
      // video
      if (!T.videoCtl) T.videoCtl = B.videoPerezoso(T.video, p.video, p.poster);
      else { T.video.poster = p.poster; T.video.dataset.src = p.video; }
      T.video.pause();
      gsap.delayedCall(inmediato || B.reducir ? 0 : .9, () => { T.videoCtl.cargar(); if (!B.reducir) T.video.play().catch(() => {}); });
    };
    const cambiar = () => {
      poner();
      if (inmediato || B.reducir) return;
      T.splitNombre = SplitText.create(nombre, { type: 'words,chars', mask: 'chars' });
      gsap.timeline()
        .from(T.splitNombre.chars, { yPercent: 115, duration: .8, ease: 'expo.out', stagger: .025, onComplete: B.soltar(T.splitNombre) })
        .from(['.detalle__bajada', '.detalle__estado', '.detalle__ver'].map(s => $(s, sec)), { y: 18, autoAlpha: 0, duration: .6, ease: 'power3.out', stagger: .06 }, .1)
        .fromTo('.detalle__video', { autoAlpha: 0, scale: .96 }, { autoAlpha: 1, scale: 1, duration: .9, ease: 'expo.out' }, .05);
    };
    if (anterior && !inmediato && !B.reducir) {
      gsap.to(['.detalle__texto > *', '.detalle__video'].flatMap(s => $$(s, sec)), {
        y: -14, autoAlpha: 0, duration: .3, ease: 'power2.in', stagger: .02,
        onComplete: () => { gsap.set(['.detalle__texto > *', '.detalle__video'].flatMap(s => $$(s, sec)), { clearProps: 'all' }); cambiar(); },
      });
    } else cambiar();

    // 4) los detalles del mundo
    Object.entries(T.extras).forEach(([k, ex]) => (k === id ? ex.prender() : ex.apagar()));
    // 5) la sección pudo cambiar de alto: volver a medir el scroll de lo que sigue
    gsap.delayedCall(inmediato ? 0 : 1.2, () => ScrollTrigger.refresh());
  }

  /* --- expand: el video crece hasta ocupar la pantalla y es la página del proyecto --- */
  function expandir(e) {
    const p = (window.PROYECTOS || []).find(x => x.id === T.activo); if (!p) return;
    const url = `proyectos/${p.id}.html`;
    const caja = $('.detalle__video', T.sec);
    try { sessionStorage.setItem('expand', p.id); } catch (er) {}
    const vtNativo = 'CSSViewTransitionRule' in window && !B.reducir;
    if (vtNativo) { // el navegador hace el morph entre páginas (View Transitions)
      caja.style.viewTransitionName = 'proyecto-media';
      return; // que siga el link
    }
    e.preventDefault();
    if (B.reducir) { location.href = url; return; }
    // alternativa para navegadores sin View Transitions: lo hacemos a mano
    const r = caja.getBoundingClientRect();
    const capa = document.createElement('div');
    capa.className = 'expand-capa';
    capa.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;background:${p.tema.fondo} url(${p.poster}) center/cover no-repeat;`;
    document.body.appendChild(capa);
    gsap.to(capa, {
      left: 0, top: 0, width: innerWidth, height: innerHeight, borderRadius: 0, duration: .75, ease: 'expo.inOut',
      onComplete: () => { location.href = url; },
    });
  }

  /* --- volver desde un proyecto: caer directo en Trabajos con esa marca --- */
  function volver() {
    const id = new URLSearchParams(location.search).get('p') || (() => { try { return sessionStorage.getItem('expand'); } catch (e) { return null; } })();
    if (id) elegir(id, { inmediato: true });
    requestAnimationFrame(() => {
      B.irA('#trabajos', true);
      ScrollTrigger.refresh();
      requestAnimationFrame(() => B.irA('#trabajos', true));
    });
    $('#trabajos').setAttribute('tabindex', '-1');
    $('#trabajos').focus({ preventScroll: true });
  }

  /* --- detalles de cada mundo (responden al mouse) --- */
  function armarExtras(sec) {
    const nada = { prender() {}, apagar() {} };
    if (B.reducir) { T.extras = { recover: nada, embrague: nada, nakina: nada }; return; }

    // RECOVER: aerosol que sigue al mouse
    const lienzo = $('.mundo--recover .mundo__lienzo', sec);
    const ctx = lienzo.getContext('2d');
    let rafR = 0, prendidoR = false, punto = null, colorI = 0, quieto = 0;
    const tamLienzo = () => { const r = sec.getBoundingClientRect(); const d = 1; lienzo.width = r.width * d; lienzo.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    const pintarSpray = () => {
      ctx.globalCompositeOperation = 'destination-out'; ctx.fillStyle = 'rgba(0,0,0,.045)';
      ctx.fillRect(0, 0, lienzo.width, lienzo.height);
      ctx.globalCompositeOperation = 'source-over';
      if (punto) {
        const col = (colorI++ >> 5) % 2 ? '177,228,22' : '58,203,206';
        for (let i = 0; i < 22; i++) {
          const a = Math.random() * Math.PI * 2, rr = Math.abs(gauss()) * 16;
          ctx.fillStyle = `rgba(${col},${(.25 + Math.random() * .5).toFixed(2)})`;
          ctx.beginPath(); ctx.arc(punto.x + Math.cos(a) * rr, punto.y + Math.sin(a) * rr, Math.random() * 1.8 + .4, 0, 7); ctx.fill();
        }
        punto = null; quieto = 0;
      } else quieto++;
      if (prendidoR && quieto < 120) rafR = requestAnimationFrame(pintarSpray); else rafR = 0;
    };
    const gauss = () => (Math.random() + Math.random() + Math.random() - 1.5) * 1.6;
    sec.addEventListener('pointermove', e => {
      if (!prendidoR) return; const r = sec.getBoundingClientRect(); punto = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (!rafR) { quieto = 0; rafR = requestAnimationFrame(pintarSpray); }
    }, { passive: true });

    // EMBRAGUE: el disco gira con el movimiento del mouse
    const disco = $('.mundo--embrague .mundo__disco', sec);
    const girar = gsap.quickTo(disco, 'rotation', { duration: 1.4, ease: 'power3' });
    let angulo = 0, ultX = null, prendidoE = false;
    sec.addEventListener('pointermove', e => {
      if (!prendidoE) return;
      if (ultX !== null) { angulo += (e.clientX - ultX) * .35 + Math.abs(e.movementY || 0) * .1; girar(angulo); }
      ultX = e.clientX;
    }, { passive: true });

    // NAKINA: luz de fogón que sigue al mouse
    const luz = $('.mundo--nakina .mundo__luz', sec);
    const luzX = gsap.quickTo(luz, 'x', { duration: 1.2, ease: 'power3' }), luzY = gsap.quickTo(luz, 'y', { duration: 1.2, ease: 'power3' });
    let prendidoN = false;
    sec.addEventListener('pointermove', e => {
      if (!prendidoN) return; const r = sec.getBoundingClientRect(); luzX(e.clientX - r.left); luzY(e.clientY - r.top);
    }, { passive: true });

    // en celular, el disco gira con el scroll
    ScrollTrigger.create({ trigger: sec, start: 'top bottom', end: 'bottom top', onUpdate: s => { if (prendidoE && B.tactil) { angulo += s.getVelocity() / 60; girar(angulo); } } });

    T.extras = {
      recover: { prender() { prendidoR = true; tamLienzo(); cancelAnimationFrame(rafR); rafR = requestAnimationFrame(pintarSpray); }, apagar() { prendidoR = false; } },
      embrague: { prender() { prendidoE = true; ultX = null; }, apagar() { prendidoE = false; } },
      nakina: { prender() { prendidoN = true; const r = sec.getBoundingClientRect(); gsap.set(luz, { x: r.width * .7, y: r.height * .6 }); }, apagar() { prendidoN = false; } },
    };
    window.addEventListener('resize', () => { if (prendidoR) tamLienzo(); });
  }

  SITIO.trabajos = { armar, elegir, volver };
})();
