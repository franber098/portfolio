/* ==========================================================
   404 · la página que aparece cuando un link no existe.
   La misma cara de la portada (los ojos siguen al cursor,
   "buscando" la página) y la frase entra línea por línea.
   ========================================================== */
(function () {
  const B = window.BASE, { $ } = B;
  if (!window.gsap || !window.Cara) return;
  Cara.cargar().then(() => {
    const cara = Cara.montar($('[data-cara="404"]'), { id: '404' });
    cara.iniciar();
    SITIO.portada.entrada(true);
  }).catch(() => {});
})();
