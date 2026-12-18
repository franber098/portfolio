/* ==========================================================
   PROPUESTA · quién soy y cómo trabajo
   - el título entra palabra por palabra
   - el manifiesto se "enciende" palabra por palabra mientras lo leés (scrub)
   - las tres diferencias suben a distinta velocidad (parallax)
   - la línea del proceso avanza con el scroll y prende cada paso
   Uso: SITIO.propuesta()
   ========================================================== */
(function () {
  const B = window.BASE, { $$ } = B;

  SITIO.propuesta = function () {
    if (B.reducir) return;
    const mm = gsap.matchMedia();

    const t = SplitText.create('.propuesta__titulo', { type: 'words', mask: 'words' });
    gsap.from(t.words, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: .08, onComplete: B.soltar(t), scrollTrigger: { trigger: '.propuesta__titulo', start: 'top 85%' } });

    // scrub: la animación avanza y retrocede junto con el scroll
    const m = SplitText.create('.propuesta__manifiesto', { type: 'words' });
    gsap.fromTo(m.words, { opacity: .16 }, {
      opacity: 1, ease: 'none', stagger: .1,
      scrollTrigger: { trigger: '.propuesta__manifiesto', start: 'top 78%', end: 'bottom 42%', scrub: true },
    });

    mm.add('(min-width: 761px)', () => {
      $$('.diferencia').forEach((d, i) => {
        gsap.fromTo(d, { y: [90, 30, 150][i] }, {
          y: [-30, 0, -70][i], ease: 'none',
          scrollTrigger: { trigger: '.propuesta__diferencias', start: 'top bottom', end: 'bottom top', scrub: true },
        });
      });
    });

    // en compu la línea es horizontal; en celular, vertical
    const pasos = $$('.paso');
    mm.add({ grande: '(min-width: 761px)', chico: '(max-width: 760px)' }, ctx => {
      const eje = ctx.conditions.grande ? 'scaleX' : 'scaleY';
      gsap.fromTo('.proceso__linea span', { [eje]: 0 }, {
        [eje]: 1, ease: 'none',
        scrollTrigger: {
          trigger: '.proceso__pasos', start: 'top 75%', end: ctx.conditions.grande ? 'bottom 55%' : 'bottom 60%', scrub: true,
          onUpdate: s => pasos.forEach((p, i) => p.classList.toggle('llegado', s.progress >= i / pasos.length + .02)),
        },
      });
    });
  };
})();
