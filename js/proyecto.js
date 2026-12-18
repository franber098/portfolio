/* ==========================================================
   PROYECTO · arma la página de cada proyecto con los datos
   de js/proyectos.js (según data-proyecto del <body>)
   ========================================================== */
(function () {
  const B = window.BASE;
  const html = document.documentElement;
  const body = document.body;
  const R = B.raiz; // '../'
  const P = window.PROYECTOS || [];
  const i = P.findIndex(p => p.id === body.dataset.proyecto);
  const p = P[i];
  if (!p) { document.querySelector('.p-main').innerHTML = '<p class="p-error">No encontré este proyecto en js/proyectos.js.</p>'; return; }
  const sig = P[(i + 1) % P.length];
  const t = p.tema;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // tema de la marca
  const v = { fondo: t.fondo, texto: t.texto, acento: t.acento, acento2: t.acento2, suave: t.suave, 'f-nombre': t.fuenteNombre, 'f-marca': t.fuenteTexto, 'f-marca-dato': t.fuenteDato };
  Object.entries(v).forEach(([k, val]) => html.style.setProperty('--p-' + k, val));
  html.classList.toggle('p-oscuro', !!t.oscuro);
  html.dataset.marca = p.id;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t.fondo);

  /* --- navegación: los otros dos logos + Ver todos --- */
  const otros = P.filter(x => x.id !== p.id);
  document.querySelector('.p-nav__otros').innerHTML = otros.map(o =>
    `<a class="p-nav__logo" href="${o.id}.html" aria-label="Ir al proyecto ${esc(o.nombre)}"><img src="${R}${o.logo}" alt="" width="${o.logoAncho}" height="${o.logoAlto}"></a>`).join('');
  document.querySelector('.p-nav__todos').href = `${R}index.html#trabajos`;


  /* --- contenido --- */
  const f = p.ficha;
  const logoFicha = p.logoCompleto
    ? `<div class="p-ficha__logo p-ficha__logo--chapa"><img src="${R}${p.logoCompleto}" alt="${esc(p.logoCompletoAlt)}" width="1500" height="821" loading="lazy"></div>`
    : `<div class="p-ficha__logo"><img src="${R}${p.logo}" alt="${esc(p.logoAlt)}" width="${p.logoAncho}" height="${p.logoAlto}" loading="lazy"></div>`;
  const dominio = p.web.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const compu = p.capturas.compu.map((c, k) => `
      <figure class="p-shot p-shot--compu p-shot--${k}">
        <div class="p-navegador"><span class="p-navegador__puntos"><i></i><i></i><i></i></span><span class="p-navegador__url dato">${esc(dominio)}</span></div>
        <img src="${R}${c.src}" alt="${esc(c.alt)}" loading="lazy" decoding="async" width="1440" height="900">
      </figure>`).join('');
  const celu = p.capturas.celu.map((c, k) => `
      <figure class="p-shot p-shot--celu p-shot--celu-${k}">
        <img src="${R}${c.src}" alt="${esc(c.alt)}" loading="lazy" decoding="async" width="390" height="844">
      </figure>`).join('');

  document.querySelector('.p-main').innerHTML = `
    <section class="p-portada" aria-labelledby="p-nombre">
      <div class="p-portada__media">
        <video class="p-video" muted loop playsinline preload="metadata" poster="${R}${p.poster}" aria-label="Recorrido en video por la web de ${esc(p.nombre)}">
          <source src="${R}${p.video}" type="video/mp4">
        </video>
      </div>
      <div class="p-portada__texto">
        <h1 class="p-nombre" id="p-nombre">${esc(p.nombre)}</h1>
        <p class="p-bajada">${esc(p.bajada)}</p>
      </div>
    </section>

    <section class="p-ficha" aria-label="Ficha del proyecto">
      ${logoFicha}
      <dl class="p-ficha__datos">
        <div><dt class="dato">Cliente</dt><dd>${esc(f.cliente)}</dd></div>
        <div><dt class="dato">Rubro</dt><dd>${esc(f.rubro)}</dd></div>
        <div><dt class="dato">Año</dt><dd>${esc(f.anio)}</dd></div>
        <div><dt class="dato">Qué hice</dt><dd>${f.hice.map(esc).join('<br>')}</dd></div>
        <div><dt class="dato">Estado</dt><dd>${esc(f.estado)}</dd></div>
      </dl>
    </section>

    <section class="p-relato">
      <div class="p-relato__bloque">
        <h2 class="p-relato__titulo">El problema</h2>
        <p class="p-relato__texto" data-borrador>${esc(p.problema)}</p>
      </div>
      <div class="p-relato__bloque">
        <h2 class="p-relato__titulo">Lo que hice</h2>
        <p class="p-relato__texto" data-borrador>${esc(p.solucion)}</p>
        <p class="p-relato__texto">La podés recorrer acá: <a class="p-link" href="${esc(p.web)}" target="_blank" rel="noopener">entrar a la web de ${esc(p.nombre)}<span class="p-link__flecha" aria-hidden="true"> ↗</span></a>.</p>
      </div>
    </section>

    <section class="p-galeria" aria-label="Galería: la web en compu y en celular">
      <div class="p-galeria__compu">${compu}</div>
      <div class="p-galeria__celu">${celu}</div>
    </section>

    <section class="p-siguiente" style="--s-fondo:${sig.tema.fondo};--s-texto:${sig.tema.texto};--s-fuente:${sig.tema.fuenteNombre}">
      <a class="p-siguiente__link" href="${sig.id}.html">
        <span class="p-siguiente__rotulo dato">Siguiente proyecto</span>
        <span class="p-siguiente__nombre">${esc(sig.nombre)}</span>
        <span class="p-siguiente__bajada">${esc(sig.bajada)}</span>
      </a>
    </section>

    <footer class="p-pie">
      <a class="p-pie__contacto" href="${R}index.html#contacto">¿Hacemos tu página?</a>
      <p>© ${new Date().getFullYear()} Franco Bertoni · Buenos Aires</p>
    </footer>`;

  // video: si el usuario prefiere menos movimiento, no se reproduce solo
  const video = document.querySelector('.p-video');
  if (B.reducir) { video.pause(); video.controls = true; }
  else setTimeout(() => { video.preload = 'auto'; video.play().catch(() => {}); }, 850); // arranca cuando terminó la transición

  /* --- movimiento --- */
  let llegóConExpand = false;
  try { llegóConExpand = sessionStorage.getItem('expand') === p.id; sessionStorage.removeItem('expand'); } catch (e) {}
  if (!window.gsap || B.reducir) return;
  const $$ = s => [...document.querySelectorAll(s)];

  // entrada (si no vino con el expand, que ya es la entrada)
  const nombre = SplitText.create('.p-nombre', { type: 'words,chars', mask: 'chars' });
  const tl = gsap.timeline({ delay: llegóConExpand ? .35 : .1 });
  if (!llegóConExpand) tl.from('.p-portada__media', { clipPath: 'inset(12% 10% 12% 10% round 18px)', duration: 1.2, ease: 'expo.inOut' }, 0);
  tl.from(nombre.chars, { yPercent: 115, duration: .9, ease: 'expo.out', stagger: .022, onComplete: B.soltar(nombre) }, llegóConExpand ? 0 : .5)
    .from('.p-bajada', { y: 16, autoAlpha: 0, duration: .7, ease: 'power3.out' }, '<.2')
    .from('.p-barra', { y: -20, autoAlpha: 0, duration: .6, ease: 'power3.out' }, '<');

  // la portada se achica al bajar (el expand, al revés)
  gsap.to('.p-portada__media', {
    scale: .86, ease: 'none', force3D: true,
    scrollTrigger: { trigger: '.p-portada', start: 'top top', end: 'bottom top', scrub: true },
  });
  gsap.to('.p-portada__texto', { yPercent: -40, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.p-portada', start: '20% top', end: '70% top', scrub: true } });

  // ficha: cada dato entra en cascada
  gsap.from('.p-ficha__datos > div', { y: 24, autoAlpha: 0, duration: .7, ease: 'power3.out', stagger: .07, scrollTrigger: { trigger: '.p-ficha', start: 'top 80%' } });
  gsap.from('.p-ficha__logo', { scale: .9, autoAlpha: 0, duration: .9, ease: 'expo.out', scrollTrigger: { trigger: '.p-ficha', start: 'top 80%' } });

  // relato: títulos línea por línea
  $$('.p-relato__bloque').forEach(b => {
    const s = SplitText.create(b.querySelector('.p-relato__titulo'), { type: 'words', mask: 'words' });
    gsap.from(s.words, { yPercent: 110, duration: .9, ease: 'expo.out', stagger: .06, onComplete: B.soltar(s), scrollTrigger: { trigger: b, start: 'top 82%' } });
    gsap.from(b.querySelectorAll('.p-relato__texto'), { y: 20, autoAlpha: 0, duration: .8, ease: 'power3.out', stagger: .1, scrollTrigger: { trigger: b, start: 'top 78%' } });
  });

  // galería: compus y celus a distinta velocidad (parallax)
  $$('.p-shot--compu').forEach((el, k) => gsap.fromTo(el, { y: 60 + k * 20 }, { y: -40 - k * 30, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } }));
  $$('.p-shot--celu').forEach((el, k) => gsap.fromTo(el, { y: 160 + k * 60 }, { y: -160 - k * 40, ease: 'none', scrollTrigger: { trigger: '.p-galeria', start: 'top bottom', end: 'bottom top', scrub: true } }));

  // siguiente: el nombre entra letra por letra
  const sn = SplitText.create('.p-siguiente__nombre', { type: 'words,chars', mask: 'chars' });
  gsap.from(sn.chars, { yPercent: 115, duration: .9, ease: 'expo.out', stagger: .02, onComplete: B.soltar(sn), scrollTrigger: { trigger: '.p-siguiente', start: 'top 75%' } });

  if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh());
})();
