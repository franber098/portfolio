/* ==========================================================
   MENÚ · comportamiento de la barra de arriba (en todas las páginas)
   - cambia de color según la sección que está debajo
   - marca la sección actual (aria-current)
   - se esconde al bajar y vuelve al subir
   Uso: SITIO.menu()
   ========================================================== */
(function () {
  const B = window.BASE, { $, $$ } = B;
  const html = document.documentElement;

  // color de la barra según la sección (id → color)
  const COLORES = {
    portada: 'var(--tinta)', propuesta: 'var(--crema)', trabajos: 'var(--m-texto, var(--crema))',
    servicios: 'var(--tinta)', contacto: 'var(--crema)',
  };

  SITIO.menu = function () {
    const barra = $('#barra'); if (!barra || !window.ScrollTrigger) return;
    const links = $$('.barra__nav a');
    $$('main > section, body > section').forEach(sec => {
      ScrollTrigger.create({
        trigger: sec, start: 'top 40', end: 'bottom 40',
        onToggle: s => {
          if (!s.isActive) return;
          // en las páginas de proyecto, el color sale de la marca
          const c = COLORES[sec.id] || sec.dataset.barra || 'var(--p-texto, var(--tinta))';
          html.style.setProperty('--barra-color', c);
          links.forEach(a => a.setAttribute('aria-current', a.hash === '#' + sec.id && a.pathname === location.pathname ? 'true' : 'false'));
        },
      });
    });
    let ultimo = 0;
    ScrollTrigger.create({
      start: 0, end: 'max',
      onUpdate: s => {
        const y = s.scroll();
        barra.classList.toggle('barra--oculta', y > 300 && y > ultimo);
        ultimo = y;
      },
    });
  };
})();
