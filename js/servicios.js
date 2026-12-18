/* ==========================================================
   SERVICIOS · armás tu pedido
   - cada servicio es un botón que se prende y se apaga (aria-pressed)
   - abajo se escribe el mensaje y el botón de WhatsApp lo lleva armado
   - las filas entran desde los costados, alternadas (parallax horizontal)
   Uso: SITIO.servicios()
   ========================================================== */
(function () {
  const B = window.BASE, { $, $$ } = B;

  SITIO.servicios = function () {
    const botones = $$('.servicio');
    const items = $('.pedido__items');
    const enviar = $('.pedido__enviar');
    const lista = (arr) => arr.length <= 1 ? arr.join('') : arr.slice(0, -1).join(', ') + ' y ' + arr[arr.length - 1];
    const actualizar = () => {
      const elegidos = botones.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.pedido);
      items.textContent = elegidos.length ? lista(elegidos) + '.' : '…';
      $('.pedido').classList.toggle('con-items', elegidos.length > 0);
      const msg = elegidos.length ? `Hola Franco, necesito ${lista(elegidos)}.` : (window.CONTACTO || {}).mensajeWhatsapp;
      const href = B.linkWhatsapp(msg);
      if (href) { enviar.href = href; enviar.target = '_blank'; enviar.rel = 'noopener'; }
      else { enviar.href = '#contacto'; enviar.removeAttribute('target'); }
    };
    botones.forEach(b => b.addEventListener('click', () => {
      b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true'));
      actualizar();
      if (!B.reducir) gsap.fromTo(items, { y: 6, opacity: .4 }, { y: 0, opacity: 1, duration: .4, ease: 'power3.out' });
    }));
    actualizar();
    if (B.reducir) return;
    // las filas entran desde los costados, alternadas, con el scroll
    $$('.servicios__lista li').forEach((li, i) => {
      gsap.fromTo(li, { xPercent: i % 2 ? 3.5 : -3.5 }, {
        xPercent: 0, ease: 'none',
        scrollTrigger: { trigger: li, start: 'top bottom', end: 'top 55%', scrub: .5 },
      });
    });
    const tt = SplitText.create('.servicios__titulo', { type: 'chars', mask: 'chars' });
    gsap.from(tt.chars, { yPercent: 110, stagger: .03, duration: .9, ease: 'expo.out', onComplete: B.soltar(tt), scrollTrigger: { trigger: '.servicios__titulo', start: 'top 85%' } });
  };
})();
