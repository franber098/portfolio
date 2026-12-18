/* ==========================================================
   INICIO · el "director" de index.html
   No anima nada por sí mismo: carga la cara, decide si va la intro
   y le da el pie a cada sección, en orden.
   Cada sección vive en su archivo:
     intro.js · portada.js · propuesta.js · trabajos.js
     servicios.js · contacto-seccion.js · menu.js
   ========================================================== */
(function () {
  const B = window.BASE, { $ } = B;
  const html = document.documentElement;
  const vuelta = html.classList.contains('vuelta'); // llegó con #trabajos (volviendo de un proyecto)

  // sin GSAP (por ejemplo, si el CDN no carga) el sitio se ve igual, quieto
  if (!window.gsap) { html.classList.remove('con-intro'); html.classList.add('sin-gsap'); return; }

  let caraPortada = null, caraContacto = null;

  Cara.cargar().then(() => {
    caraPortada = Cara.montar($('[data-cara="portada"]'), { id: 'portada' });
    caraContacto = Cara.montar($('[data-cara="contacto"]'), { id: 'contacto', decorativa: true, inclinar: false });
    if (html.classList.contains('con-intro')) {
      const caraIntro = Cara.montar($('[data-cara="intro"]'), { id: 'intro', interactiva: false, decorativa: true });
      SITIO.intro(caraIntro, empezar);
    } else empezar(true);
  }).catch(() => empezar(true)); // si la cara no carga, queda la imagen de respaldo y seguimos

  let empezado = false;
  function empezar(sinIntro) {
    if (empezado) return; empezado = true;
    SITIO.cerrarIntro(!sinIntro);
    caraPortada && caraPortada.iniciar();
    caraContacto && caraContacto.iniciar();

    // todo lo que depende del scroll, sección por sección
    SITIO.menu();
    SITIO.portada.aFondo();
    SITIO.propuesta();
    SITIO.trabajos.armar();
    SITIO.servicios();
    SITIO.contacto(caraContacto);
    ScrollTrigger.refresh();

    if (vuelta) SITIO.trabajos.volver();
    else SITIO.portada.entrada(sinIntro);
  }
})();
