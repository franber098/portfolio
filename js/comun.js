/* ==========================================================
   COMÚN · cosas que usan todas las páginas
   - tipografías (y el panel para probarlas con ?tipo=)
   - hora de Buenos Aires
   - scroll suave (Lenis) conectado con ScrollTrigger
   - botones de contacto (leen window.CONTACTO)
   - video que se carga recién cuando se va a ver
   Va después de js/plantillas.js (que arma menú, contacto y pie).
   ========================================================== */
(function () {
  const TIPO_POR_DEFECTO = '1'; // 1 = Bricolage + JetBrains Mono · 2 = Fraunces + Space Mono · 3 = Syne + IBM Plex Mono
  const FUENTES_TIPO = {
    '2': 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,300..800,0..100,0..1;1,9..144,400,50,1&family=Space+Mono&display=swap',
    '3': 'https://fonts.googleapis.com/css2?family=Syne:wght@400..800&family=IBM+Plex+Mono:wght@400;500&display=swap',
  };

  const html = document.documentElement;
  const B = (window.BASE = {});
  window.SITIO = window.SITIO || {}; // acá se registra cada módulo (intro, trabajos, etc.)
  B.$ = (s, c = document) => c.querySelector(s);
  B.$$ = (s, c = document) => [...c.querySelectorAll(s)];
  B.reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  B.tactil = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  B.raiz = document.body.dataset.raiz || ''; // '../' en las páginas de proyecto

  /* --- Tipografías --- */
  const params = new URLSearchParams(location.search);
  let tipo = params.get('tipo');
  try { if (tipo) localStorage.setItem('tipo', tipo); else tipo = localStorage.getItem('tipo'); } catch (e) {}
  tipo = ['1', '2', '3'].includes(tipo) ? tipo : TIPO_POR_DEFECTO;
  html.dataset.tipo = tipo;
  if (FUENTES_TIPO[tipo]) {
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = FUENTES_TIPO[tipo]; document.head.appendChild(l);
  }
  if (params.has('tipo')) { // panel para comparar sobre la portada real
    const p = document.createElement('div'); p.className = 'probar-tipos';
    p.innerHTML = '<span>Tipografía</span>' + ['1', '2', '3'].map(n => `<button type="button" aria-pressed="${n === tipo}">${n}</button>`).join('');
    p.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const u = new URL(location.href); u.searchParams.set('tipo', b.textContent); location.href = u.toString();
    });
    document.body.appendChild(p);
  }

  /* --- Hora de Buenos Aires (detalle chico de la barra) --- */
  const hora = document.getElementById('hora');
  if (hora) {
    const f = new Intl.DateTimeFormat('es-AR', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'America/Argentina/Buenos_Aires' });
    const tic = () => { const t = f.format(new Date()); hora.textContent = t; hora.dateTime = t; };
    tic(); setInterval(tic, 15000);
  }
  const anio = document.getElementById('anio'); if (anio) anio.textContent = new Date().getFullYear();

  /* --- GSAP + scroll suave --- */
  if (window.gsap) {
    gsap.registerPlugin(...[window.ScrollTrigger, window.SplitText, window.Flip].filter(Boolean));
    /* SplitText recorta cada letra/palabra/línea con una "máscara" (overflow: clip) para que suba desde abajo.
       Cuando la animación termina, la máscara ya no hace falta: la soltamos para que ninguna letra quede cortada
       (colas de la g y la p, curvas de la s, letras cursivas que se salen de su caja). */
    B.soltar = split => () => {
      if (!split) return;
      const raices = split.elements || [];
      (split.masks && split.masks.length ? split.masks : raices.flatMap(r => [...r.querySelectorAll('*')]).filter(e => e.style.overflow === 'clip'))
        .forEach(m => { m.style.overflow = 'visible'; });
    };
    if (B.reducir) gsap.globalTimeline.timeScale(20); // por si queda alguna animación: que termine al instante
  }
  if (window.Lenis && window.gsap && window.ScrollTrigger && !B.reducir) {
    const lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 0.95, anchors: { offset: 0 } });
    B.lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  B.irA = (destino, inmediato) => {
    if (B.lenis) B.lenis.scrollTo(destino, { immediate: !!inmediato, force: true, duration: 1.4 });
    else {
      const el = typeof destino === 'string' ? document.querySelector(destino) : destino;
      if (el) el.scrollIntoView({ behavior: inmediato || B.reducir ? 'auto' : 'smooth' });
    }
  };

  // cuando terminan de cargar las tipografías, se vuelven a medir las animaciones de scroll
  if (document.fonts && window.ScrollTrigger) document.fonts.ready.then(() => ScrollTrigger.refresh());

  /* --- Contacto: todos los botones leen window.CONTACTO --- */
  const C = window.CONTACTO || {};
  B.linkWhatsapp = (msg) => C.whatsapp ? `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(msg || C.mensajeWhatsapp || '')}` : null;
  B.linkMail = () => C.mail ? `mailto:${C.mail}?subject=${encodeURIComponent(C.asuntoMail || '')}` : null;
  const faltan = [];
  document.querySelectorAll('[data-contacto]').forEach(a => {
    const tipo = a.dataset.contacto;
    const href = tipo === 'whatsapp' ? B.linkWhatsapp() : B.linkMail();
    if (href) a.href = href;
    else { a.href = '#contacto'; a.removeAttribute('target'); a.dataset.pendiente = tipo; faltan.push(tipo === 'whatsapp' ? 'el WhatsApp' : 'el mail'); }
  });
  const aviso = document.querySelector('.contacto__pendiente');
  if (aviso && faltan.length) {
    aviso.hidden = false;
    aviso.textContent = `Pendiente: completar ${[...new Set(faltan)].join(' y ')} en js/contacto.js`;
  }
  const redes = document.querySelector('[data-redes]');
  if (redes) {
    redes.innerHTML = [['Instagram', C.instagram], ['GitHub', C.github], ['LinkedIn', C.linkedin]]
      .filter(r => r[1]).map(r => `<a href="${r[1]}" target="_blank" rel="noopener">${r[0]}</a>`).join('');
  }

  /* --- Video que se carga recién cuando se va a ver --- */
  B.videoPerezoso = (video, src, poster) => {
    if (poster) video.poster = poster;
    video.dataset.src = src;
    const cargar = () => { // siempre el video que esté pedido en data-src
      const s = video.dataset.src;
      if (!s || video.dataset.cargado === s) return;
      video.src = s; video.dataset.cargado = s;
    };
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { cargar(); if (!B.reducir) video.play().catch(() => {}); }
      else video.pause();
    }), { rootMargin: '200px' });
    io.observe(video);
    return { cargar, io };
  };
})();
