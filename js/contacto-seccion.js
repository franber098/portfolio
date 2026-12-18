/* ==========================================================
   CONTACTO (la sección) · "¿Hacemos tu página?"
   - el título entra letra por letra y las letras se levantan con el cursor
   - el cielo: las mismas pecas de la cara, como estrellas (parallax con el mouse)
   - la cara asoma desde abajo con el scroll y guiña cuando vas a un botón
   - botones magnéticos (se acercan un poco al cursor)
   Los datos (WhatsApp, mail) NO van acá: están en js/contacto.js.
   Uso: SITIO.contacto(cara)   (cara puede ser null)
   ========================================================== */
(function () {
  const B = window.BASE, { $, $$ } = B;

  SITIO.contacto = function (caraContacto) {
    const titulo = $('.contacto__titulo');
    const sec = $('#contacto');
    // estrellas: las mismas pecas, desparramadas por el cielo
    const cielo = $('.contacto__cielo');
    if (caraContacto) {
      const pecas = caraContacto.pecas;
      const xs = pecas.map(p => p.cx), ys = pecas.map(p => p.cy);
      const [x0, x1, y0, y1] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
      cielo.innerHTML = pecas.map(p => `<i style="left:${((p.cx - x0) / (x1 - x0) * 100).toFixed(2)}%;top:${((p.cy - y0) / (y1 - y0) * 100).toFixed(2)}%;--r:${Math.max(1.2, p.r * .5).toFixed(1)}px"></i>`).join('');
    }
    if (B.reducir) return;
    const split = SplitText.create(titulo, { type: 'chars,words', mask: 'chars' });
    gsap.from(split.chars, { yPercent: 110, duration: 1, ease: 'expo.out', stagger: .025, onComplete: B.soltar(split), scrollTrigger: { trigger: titulo, start: 'top 80%' } });
    // las letras se levantan cuando pasa el cursor
    const qs = split.chars.map(c => gsap.quickTo(c, 'y', { duration: .5, ease: 'power3' }));
    let centros = [];
    const medir = () => { centros = split.chars.map(c => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2 + scrollY]; }); };
    ScrollTrigger.addEventListener('refresh', medir); medir();
    sec.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const y = e.clientY + scrollY;
      centros.forEach(([cx, cy], i) => {
        const d = Math.hypot(e.clientX - cx, (y - cy) * 1.6);
        qs[i](d < 200 ? -(1 - d / 200) * 22 : 0);
      });
    }, { passive: true });
    sec.addEventListener('pointerleave', () => qs.forEach(q => q(0)));
    // el cielo se mueve apenas con el mouse (parallax)
    const cx = gsap.quickTo(cielo, 'x', { duration: 1.5, ease: 'power3' }), cy = gsap.quickTo(cielo, 'y', { duration: 1.5, ease: 'power3' });
    sec.addEventListener('pointermove', e => { cx((e.clientX / innerWidth - .5) * -30); cy((e.clientY / innerHeight - .5) * -20); }, { passive: true });
    // la cara sube desde abajo con el scroll y guiña cuando vas a un botón
    // (y: 0 anula el translateY(40%) del CSS, que es solo para cuando no hay animación; si no, se suman y la cara queda fuera de la pantalla)
    gsap.fromTo('.contacto__cara', { y: 0, yPercent: 95 }, { y: 0, yPercent: 40, ease: 'none', scrollTrigger: { trigger: sec, start: 'top 70%', end: 'bottom bottom', scrub: true } });
    $$('.contacto__botones .boton').forEach((b, i) => {
      b.addEventListener('pointerenter', () => { if (!caraContacto) return; caraContacto.ojos.der.bloqueado = true; caraContacto.cerrar('der'); });
      b.addEventListener('pointerleave', () => { if (!caraContacto) return; caraContacto.ojos.der.bloqueado = false; caraContacto.abrir('der'); });
      // botones magnéticos
      const mx = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3' }), my = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3' });
      b.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = b.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * .25); my((e.clientY - r.top - r.height / 2) * .35); });
      b.addEventListener('pointerleave', () => { mx(0); my(0); });
    });
  };
})();
