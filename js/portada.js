/* ==========================================================
   PORTADA · la frase entra línea por línea y, al bajar,
   la cara se queda y pasa a ser el fondo de la Propuesta.
   Uso: SITIO.portada.entrada(sinIntro) y SITIO.portada.aFondo()
   ========================================================== */
(function () {
  const B = window.BASE, { $ } = B;

  SITIO.portada = {
    // reveal de texto: SplitText corta la frase en líneas y cada una sube desde abajo
    entrada(sinIntro) {
      if (B.reducir) return;
      const split = SplitText.create('.portada__frase', { type: 'lines', mask: 'lines', linesClass: 'linea' });
      const tl = gsap.timeline({ delay: sinIntro ? .15 : .05 });
      tl.from(split.lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .09, onComplete: B.soltar(split) })
        // lo que acompaña a la frase (firma y pista en la portada; botones en la 404)
        .from(B.$$('.portada__firma, .perdida__codigo, .perdida__botones'), { autoAlpha: 0, y: 12, duration: .8, ease: 'power3.out', stagger: .1 }, .35)
        .from(B.$$('.portada__pista'), { autoAlpha: 0, duration: .8 }, .8);
      if (sinIntro) tl.from('.portada__cara', { autoAlpha: 0, scale: .96, duration: 1.2, ease: 'expo.out' }, 0);
    },

    // parallax: la cara (fija) crece, se corre y se aclara mientras el fondo pasa a cobalto
    aFondo() {
      const wrap = $('.portada__cara-wrap');
      // ojo: GSAP solo corre esto si alguna condición se cumple; por eso está "chico" aunque no se use abajo
      gsap.matchMedia().add({ grande: '(min-width: 761px)', chico: '(max-width: 760px)', reducir: '(prefers-reduced-motion: reduce)' }, ctx => {
        const { grande, reducir } = ctx.conditions;
        gsap.timeline({ scrollTrigger: { trigger: '#propuesta', start: 'top bottom', end: 'top 15%', scrub: reducir ? false : .6 } })
          .to('.fondo-propuesta', { opacity: 1, ease: 'none' }, 0)
          .to(wrap, grande
            ? { xPercent: -26, yPercent: -6, scale: 1.25, opacity: .16, ease: 'none' }
            : { yPercent: 8, scale: 1.2, opacity: .14, ease: 'none' }, 0)
          .to('.portada__texto', { yPercent: -30, opacity: 0, ease: 'none' }, 0);
        // a mitad de camino, la cara pasa de cobalto a crema (versión negativa)
        ScrollTrigger.create({
          trigger: '#propuesta', start: 'top 60%',
          onEnter: () => wrap.classList.add('negativa'),
          onLeaveBack: () => wrap.classList.remove('negativa'),
        });
        // cuando Trabajos tapa todo, la cara descansa (no se pinta)
        ScrollTrigger.create({
          trigger: '#trabajos', start: 'top top',
          onEnter: () => gsap.set(wrap, { visibility: 'hidden' }),
          onLeaveBack: () => gsap.set(wrap, { visibility: 'visible' }),
        });
      });
    },
  };
})();
