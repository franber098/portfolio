/* ==========================================================
   PLANTILLAS · lo que se repite en todas las páginas
   (menú, sección de contacto y pie). Se escriben una sola vez acá
   y se insertan donde haya:
     <header data-plantilla="menu"></header>
     <section data-plantilla="contacto"></section>
   Así se ven siempre iguales. Para cambiar un texto del menú
   o del pie, cambialo acá y se actualiza en todas las páginas.
   ========================================================== */
(function () {
  // raíz relativa: '' en index.html, '../' en proyectos/, '/' en 404.html
  const raiz = document.body.dataset.raiz || '';
  const enInicio = document.body.classList.contains('inicio');
  // en la landing los links son anclas; en las otras páginas vuelven a la landing
  const ir = (ancla) => (enInicio ? '' : raiz + 'index.html') + '#' + ancla;

  /* --- MENÚ --- */
  const menu = document.querySelector('[data-plantilla="menu"]');
  if (menu) {
    menu.className = 'barra';
    menu.id = 'barra';
    menu.innerHTML = `
      <a class="barra__nombre" href="${enInicio ? '#portada' : raiz + 'index.html'}" aria-label="Franco Bertoni, ir al inicio">Franco Bertoni</a>
      <nav class="barra__nav" aria-label="Secciones">
        <a href="${ir('propuesta')}">Propuesta</a>
        <a href="${ir('trabajos')}">Trabajos</a>
        <a href="${ir('servicios')}">Servicios</a>
        <a href="${ir('contacto')}">Contacto</a>
      </nav>
      <p class="barra__hora" aria-label="Hora en Buenos Aires"><span class="dato">BA</span> <time class="dato" id="hora">--:--</time></p>`;
  }

  /* --- CONTACTO + PIE --- */
  const contacto = document.querySelector('[data-plantilla="contacto"]');
  if (contacto) {
    contacto.className = 'contacto';
    contacto.id = 'contacto';
    contacto.setAttribute('aria-labelledby', 'contacto-titulo');
    contacto.innerHTML = `
      <div class="contacto__cielo" aria-hidden="true"></div>
      <h2 class="contacto__titulo" id="contacto-titulo">¿Hacemos tu página?</h2>
      <p class="contacto__bajada">Contame qué tenés en mente. Te respondo yo.</p>
      <div class="contacto__botones">
        <a class="boton boton--durazno" data-contacto="whatsapp" href="#" target="_blank" rel="noopener">Escribime por WhatsApp</a>
        <a class="boton boton--linea" data-contacto="mail" href="#">Mandame un mail</a>
      </div>
      <p class="contacto__pendiente" hidden></p>
      <div class="contacto__cara" data-cara="contacto" aria-hidden="true"></div>
      <footer class="pie">
        <p>© <span id="anio">2026</span> Franco Bertoni · Buenos Aires</p>
      </footer>`;
  }
})();
