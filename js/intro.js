/* ==========================================================
   INTRO · pecas → ojos → cara → zoom al ojo (máximo 3 s)
   - Se saltea con clic, tecla, rueda o toque.
   - No se repite en la misma visita (index.html decide si mostrarla,
     con el script chiquito del <head>).
   Uso: SITIO.intro(cara, alTerminar)
   ========================================================== */
(function () {
  const B = window.BASE, { $ } = B;

  SITIO.intro = function (cara, alTerminar) {
    const svg = cara.svg;
    B.lenis && B.lenis.stop(); // mientras dura la intro no se scrollea

    const trazo = svg.querySelector('.cara__trazo');
    const guia = [...svg.querySelectorAll('.guia path')];
    const pecas = cara.pecas.map(p => p.el);
    const ojos = [...svg.querySelectorAll('.ojo')];

    // Dibujo de línea (line drawing): una máscara recorre cada contorno del dibujo.
    // stroke-dasharray / dashoffset = "cuánto de la línea se ve": de 0 a completo.
    trazo.setAttribute('mask', `url(#mascara-dibujo${cara.sufijo})`);
    guia.forEach(p => { const l = p.getTotalLength(); p.style.strokeDasharray = l; p.style.strokeDashoffset = l; });
    const maxR = Math.max(...guia.map(p => +p.dataset.r)); // data-r = distancia a los ojos

    gsap.set(pecas, { opacity: 0, scale: 0 });
    gsap.set(ojos, { opacity: 0 });
    cara.cerrar();

    const tl = gsap.timeline();
    window.__intro = tl; // para revisar la intro cuadro por cuadro desde la consola

    // 1) las pecas se prenden una por una, como estrellas
    tl.to(pecas, { opacity: 1, scale: 1, duration: .28, ease: 'back.out(4)', stagger: { each: .0055, from: 'random' } }, .1);

    // 2) ojos: cerrados → guiño (se abre uno) → abiertos
    tl.to(ojos, { opacity: 1, duration: .2 }, .78)
      .call(() => cara.abrir('der'), null, 1.12)
      .call(() => cara.abrir('izq'), null, 1.38);

    // 3) se dibuja el resto de la cara, desde los ojos hacia afuera
    guia.forEach(p => tl.to(p, { strokeDashoffset: 0, duration: .62, ease: 'power2.inOut' }, .9 + (+p.dataset.r / maxR) * .62));
    tl.call(() => trazo.removeAttribute('mask'), null, 2.2);

    // 4) zoom a la pupila. La pupila es del color de la página (crema),
    //    así que al acercarnos "abre" el sitio: entrás a través del ojo.
    tl.add(() => {
      const pup = svg.querySelector('.ojo--der .pupila').getBoundingClientRect();
      const caja = $('.intro__cara').getBoundingClientRect();
      const cx = pup.left + pup.width / 2, cy = pup.top + pup.height / 2;
      const circulo = $('.intro__pupila');
      const diam = Math.max(pup.width, pup.height);
      gsap.set(circulo, { left: cx - diam / 2, top: cy - diam / 2, width: diam, height: diam, opacity: 1 });
      const cubrir = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy)) * 2 / diam * 1.05;
      gsap.to('.intro__cara', { scale: 16, transformOrigin: `${cx - caja.left}px ${cy - caja.top}px`, duration: .7, ease: 'power3.in' });
      gsap.fromTo(circulo, { scale: 1 }, { scale: cubrir, duration: .62, ease: 'power3.in', delay: .18 });
    }, 2.15);
    tl.to({}, { duration: .85 }); // total: 3 s

    // saltar
    const eventos = ['pointerdown', 'keydown', 'wheel', 'touchstart'];
    const quitar = () => eventos.forEach(ev => window.removeEventListener(ev, saltar));
    const saltar = () => { quitar(); tl.progress(1); };
    eventos.forEach(ev => window.addEventListener(ev, saltar, { passive: true }));
    tl.eventCallback('onComplete', () => { quitar(); alTerminar(false); });
  };

  // saca la capa de la intro (con un fundido si se vio)
  SITIO.cerrarIntro = function (seVio) {
    try { sessionStorage.setItem('intro-vista', '1'); } catch (e) {}
    const capa = $('#intro');
    if (capa && seVio) gsap.to(capa, { autoAlpha: 0, duration: .35, onComplete: () => capa.remove() });
    else if (capa) capa.remove();
    document.documentElement.classList.remove('con-intro');
    B.lenis && B.lenis.start();
  };
})();
