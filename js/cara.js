/* ==========================================================
   CARA · la ilustración de Franco, viva.
   Carga img/cara.svg (la ilustración vectorizada, sin redibujar)
   y le da comportamiento:
   - las pupilas siguen al cursor (o al dedo)
   - cursor sobre un ojo → guiño; sobre el párpado → tiembla
   - las pecas brillan y se corren al pasar
   - clic en las pecas → constelación
   - parpadea sola (nunca se queda con los ojos cerrados)
   - se inclina apenas hacia el cursor
   ========================================================== */
(function () {
  const B = window.BASE || {};
  let textoSVG = null;
  let contador = 0;

  // Zonas en coordenadas del dibujo (1254 × 1254)
  const ZONA = {
    izq: { x0: 426, x1: 582, y0: 501, y1: 552, parpado: [455, 503] },
    der: { x0: 684, x1: 838, y0: 499, y1: 552, parpado: [452, 501] },
    pecas: { x0: 395, x1: 805, y0: 512, y1: 700 },
  };

  function cargar() {
    if (textoSVG) return Promise.resolve(textoSVG);
    if (window.CARA_SVG) return Promise.resolve((textoSVG = window.CARA_SVG));
    return fetch((B.raiz || '') + 'img/cara.svg').then(r => {
      if (!r.ok) throw new Error('No se pudo cargar la cara');
      return r.text();
    }).then(t => (textoSVG = t));
  }

  function montar(contenedor, opciones = {}) {
    const op = Object.assign({ interactiva: true, decorativa: false }, opciones);
    const sufijo = '-' + (op.id || ++contador);
    // ids únicos por si hay más de una cara en la página
    const t = textoSVG
      .replace(/id="(mascara-dibujo|clip-izq|clip-der)"/g, (m, id) => `id="${id}${sufijo}"`)
      .replace(/url\(#(clip-izq|clip-der|mascara-dibujo)\)/g, (m, id) => `url(#${id}${sufijo})`);
    contenedor.insertAdjacentHTML('beforeend', t);
    contenedor.classList.add('cara-lista');
    const svg = contenedor.querySelector('svg.cara');
    if (op.decorativa) { svg.setAttribute('aria-hidden', 'true'); svg.removeAttribute('role'); }

    const ojos = {};
    svg.querySelectorAll('.ojo').forEach(g => {
      const nom = g.dataset.ojo;
      ojos[nom] = { g, pupila: g.querySelector('.pupila'), cerrado: false, bloqueado: false };
    });
    const pecas = [...svg.querySelectorAll('.pecas circle')].map(el => ({
      el, cx: +el.getAttribute('cx'), cy: +el.getAttribute('cy'), r: +el.getAttribute('r'), activa: false,
    }));

    // cada peca escala desde su propio centro
    if (window.gsap) gsap.set(pecas.map(p => p.el), { transformOrigin: '50% 50%' });
    const cara = { svg, ojos, pecas, contenedor, sufijo, dormida: false, activa: true };

    /* --- estados de los ojos --- */
    const pintar = nom => ojos[nom].g.classList.toggle('cerrado', ojos[nom].cerrado);
    cara.cerrar = (nom) => { (nom ? [nom] : ['izq', 'der']).forEach(n => { ojos[n].cerrado = true; pintar(n); }); };
    cara.abrir = (nom) => { (nom ? [nom] : ['izq', 'der']).forEach(n => { if (!ojos[n].bloqueado) { ojos[n].cerrado = false; pintar(n); } }); };
    cara.parpadear = (dur = 0.11) => {
      if (cara.dormida) return;
      const abiertos = ['izq', 'der'].filter(n => !ojos[n].cerrado);
      abiertos.forEach(n => { ojos[n].cerrado = true; pintar(n); });
      gsap.delayedCall(dur, () => abiertos.forEach(n => { if (!ojos[n].bloqueado && !cara.dormida) { ojos[n].cerrado = false; pintar(n); } }));
    };
    cara.temblar = (nom) => { // el párpado tiembla: dos parpadeos rápidos
      if (ojos[nom].temblando || cara.dormida) return;
      ojos[nom].temblando = true;
      const tl = gsap.timeline({ onComplete: () => { ojos[nom].temblando = false; } });
      [0, .07, .16, .23].forEach((d, i) => tl.call(() => { ojos[nom].cerrado = i % 2 === 0; pintar(nom); }, null, d));
      tl.call(() => { if (!ojos[nom].bloqueado) { ojos[nom].cerrado = false; pintar(nom); } }, null, .3);
    };

    if (!op.interactiva) return cara;

    /* --- pupilas que siguen --- */
    const mover = {};
    Object.entries(ojos).forEach(([n, o]) => {
      mover[n] = { x: gsap.quickTo(o.pupila, 'x', { duration: .35, ease: 'power3' }), y: gsap.quickTo(o.pupila, 'y', { duration: .35, ease: 'power3' }) };
      o.cx = +o.g.dataset.cx; o.cy = +o.g.dataset.cy;
    });
    const pecaQ = pecas.map(p => ({
      x: gsap.quickTo(p.el, 'x', { duration: .5, ease: 'elastic.out(1, .5)' }),
      y: gsap.quickTo(p.el, 'y', { duration: .5, ease: 'elastic.out(1, .5)' }),
      s: gsap.quickTo(p.el, 'scale', { duration: .4, ease: 'power3' }),
    }));
    // vuelve todas las pecas a su lugar (por si el cursor o el dedo se fue sin pasar de nuevo)
    let relojPecas = null;
    const soltarPecas = () => {
      pecas.forEach((q, i) => {
        if (q.activa) { q.activa = false; q.el.classList.remove('brilla'); }
        pecaQ[i].x(0); pecaQ[i].y(0); pecaQ[i].s(1);
      });
    };
    const inclinar = !B.reducir && op.inclinar !== false ? {
      rx: gsap.quickTo(svg, 'rotationX', { duration: 1, ease: 'power3' }),
      ry: gsap.quickTo(svg, 'rotationY', { duration: 1, ease: 'power3' }),
    } : null;
    if (inclinar) gsap.set(svg, { transformPerspective: 1400, transformOrigin: '50% 45%' });

    const pt = svg.createSVGPoint();
    const aDibujo = (x, y) => {
      const m = svg.getScreenCTM(); if (!m) return null;
      pt.x = x; pt.y = y; return pt.matrixTransform(m.inverse());
    };
    const dentro = (p, z) => p.x >= z.x0 && p.x <= z.x1 && p.y >= z.y0 && p.y <= z.y1;

    let ultimoMov = performance.now();
    let sobreOjo = { izq: false, der: false };

    function alMover(e) {
      if (!cara.activa) return;
      ultimoMov = performance.now();
      if (cara.dormida) despertar();
      const p = aDibujo(e.clientX, e.clientY); if (!p) { soltarPecas(); return; }

      // pupilas
      Object.entries(ojos).forEach(([n, o]) => {
        const dx = p.x - o.cx, dy = p.y - o.cy, d = Math.hypot(dx, dy) || 1;
        const k = Math.min(1, d / 420) * 5.2;
        mover[n].x(dx / d * k); mover[n].y(dy / d * k * .8);
      });

      // guiño si estás sobre el ojo; temblor si estás sobre el párpado
      ['izq', 'der'].forEach(n => {
        const z = ZONA[n];
        const enOjo = dentro(p, z);
        if (enOjo && !sobreOjo[n]) { ojos[n].bloqueado = true; cara.cerrar(n); }
        if (!enOjo && sobreOjo[n]) { ojos[n].bloqueado = false; cara.abrir(n); }
        sobreOjo[n] = enOjo;
        const enParpado = p.x >= z.x0 && p.x <= z.x1 && p.y >= z.parpado[0] && p.y < z.parpado[1];
        if (enParpado && !enOjo) cara.temblar(n);
      });

      // pecas
      const R = 58;
      if (p.x > ZONA.pecas.x0 - R && p.x < ZONA.pecas.x1 + R && p.y > ZONA.pecas.y0 - R && p.y < ZONA.pecas.y1 + R || pecas.some(q => q.activa)) {
        pecas.forEach((q, i) => {
          const dx = q.cx - p.x, dy = q.cy - p.y, d = Math.hypot(dx, dy);
          if (d < R) {
            const f = 1 - d / R;
            pecaQ[i].x(dx / (d || 1) * f * 7); pecaQ[i].y(dy / (d || 1) * f * 7); pecaQ[i].s(1 + f * 0.9);
            if (!q.activa) { q.activa = true; q.el.classList.add('brilla'); }
            if (relojPecas) relojPecas.kill(); relojPecas = gsap.delayedCall(1.2, soltarPecas);
          } else if (q.activa) {
            q.activa = false; q.el.classList.remove('brilla');
            pecaQ[i].x(0); pecaQ[i].y(0); pecaQ[i].s(1);
          }
        });
      }

      // inclinación
      if (inclinar && e.pointerType !== 'touch') {
        const r = contenedor.getBoundingClientRect();
        const nx = (e.clientX - (r.left + r.width / 2)) / window.innerWidth;
        const ny = (e.clientY - (r.top + r.height / 2)) / window.innerHeight;
        inclinar.ry(gsap.utils.clamp(-7, 7, nx * 14)); inclinar.rx(gsap.utils.clamp(-5, 5, -ny * 10));
      }
    }

    function alTocar(e) {
      if (!cara.activa) return;
      const p = aDibujo(e.clientX, e.clientY); if (!p) return;
      const r = svg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      if (cara.dormida) { despertar(); return; }
      // en celular: tocar un ojo = guiño
      for (const n of ['izq', 'der']) {
        const z = ZONA[n];
        if (p.x >= z.x0 - 20 && p.x <= z.x1 + 20 && p.y >= z.parpado[0] - 10 && p.y <= z.y1 + 20) {
          if (e.pointerType !== 'mouse') {
            ojos[n].bloqueado = true; cara.cerrar(n);
            gsap.delayedCall(.45, () => { ojos[n].bloqueado = false; cara.abrir(n); });
          }
          return;
        }
      }
      if (dentro(p, { x0: ZONA.pecas.x0 - 20, x1: ZONA.pecas.x1 + 20, y0: ZONA.pecas.y0 - 20, y1: ZONA.pecas.y1 + 20 })) constelacion(p);
    }

    /* --- constelación: une las pecas cercanas al clic con líneas --- */
    let ultimaConst = 0;
    function constelacion(p) {
      const ahora = performance.now(); if (ahora - ultimaConst < 900) return; ultimaConst = ahora;
      const grandes = pecas.filter(q => q.r >= 3).map(q => ({ q, d: Math.hypot(q.cx - p.x, q.cy - p.y) }))
        .sort((a, b) => a.d - b.d).slice(0, 11).map(o => o.q);
      if (grandes.length < 3) return;
      // camino: siempre a la peca más cercana que falta (como uniendo estrellas)
      const camino = [grandes[0]]; const resto = grandes.slice(1);
      while (resto.length) {
        const u = camino[camino.length - 1];
        resto.sort((a, b) => Math.hypot(a.cx - u.cx, a.cy - u.cy) - Math.hypot(b.cx - u.cx, b.cy - u.cy));
        camino.push(resto.shift());
      }
      const ns = 'http://www.w3.org/2000/svg';
      const g = document.createElementNS(ns, 'g'); g.setAttribute('class', 'constelacion');
      const lineas = [];
      for (let i = 1; i < camino.length; i++) {
        const a = camino[i - 1], b = camino[i];
        const l = document.createElementNS(ns, 'line');
        l.setAttribute('x1', a.cx); l.setAttribute('y1', a.cy); l.setAttribute('x2', b.cx); l.setAttribute('y2', b.cy);
        const largo = Math.hypot(b.cx - a.cx, b.cy - a.cy);
        l.style.strokeDasharray = largo; l.style.strokeDashoffset = largo;
        g.appendChild(l); lineas.push(l);
      }
      // (sin líneas: las pecas solo saltan, sin rayitas que las unan)
      camino.forEach((q, k) => {
        const i = pecas.indexOf(q);
        gsap.delayedCall(k * .05, () => pecaQ[i].s(1.8));
        gsap.delayedCall(.9 + k * .05, () => { if (!q.activa) pecaQ[i].s(1); });
      });
      camino.forEach(q => { q.el.classList.add('brilla'); gsap.delayedCall(1.6, () => { if (!q.activa) q.el.classList.remove('brilla'); }); });
    }

    /* --- parpadeo solo + siesta --- */
    function programarParpadeo() {
      cara._parpadeo = gsap.delayedCall(gsap.utils.random(2.8, 6), () => {
        if (cara.activa && !sobreOjo.izq && !sobreOjo.der) {
          cara.parpadear();
          if (Math.random() < .2) gsap.delayedCall(.25, () => cara.parpadear()); // a veces, doble
        }
        programarParpadeo();
      });
    }
    function dormir() {
      if (cara.dormida) return; cara.dormida = true;
      cara.cerrar();
      contenedor.classList.add('dormida');
      Object.values(mover).forEach(m => { m.x(0); m.y(2); });
    }
    function despertar() {
      cara.dormida = false; contenedor.classList.remove('dormida');
      cara.abrir(); gsap.delayedCall(.15, () => cara.parpadear(.09));
    }

    cara.iniciar = () => {
      if (cara._iniciada) return; cara._iniciada = true;
      window.addEventListener('pointermove', alMover, { passive: true });
      // al soltar el dedo, salir de la ventana o cambiar de pestaña: las pecas vuelven
      ['pointerup', 'pointercancel'].forEach(ev => window.addEventListener(ev, () => { if (relojPecas) relojPecas.kill(); relojPecas = gsap.delayedCall(.6, soltarPecas); }, { passive: true }));
      document.documentElement.addEventListener('pointerleave', soltarPecas);
      window.addEventListener('blur', soltarPecas);
      // si el cursor se va de la ventana estando sobre un ojo, el ojo se vuelve a abrir
      document.documentElement.addEventListener('pointerleave', () => {
        ['izq', 'der'].forEach(n => { if (sobreOjo[n]) { sobreOjo[n] = false; ojos[n].bloqueado = false; cara.abrir(n); } });
      });
      window.addEventListener('pointerdown', alTocar, { passive: true });
      if (!B.reducir) programarParpadeo();
      // si la cara no se ve, descansa
      new IntersectionObserver(es => { cara.activa = es[0].isIntersecting; }).observe(contenedor);
    };
    cara.sobreOjo = sobreOjo;
    return cara;
  }

  window.Cara = { cargar, montar, ZONA };
})();
