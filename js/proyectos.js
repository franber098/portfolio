/* ==========================================================
   PROYECTOS · todos los datos de tus trabajos.
   Para sumar un trabajo nuevo:
   1. Copiá un bloque { ... } completo y pegalo al final de la lista.
   2. Cambiá los datos (id sin espacios ni tildes: se usa en la dirección).
   3. Copiá proyectos/recover.html como proyectos/<id>.html y cambiá
      data-proyecto="recover" por data-proyecto="<id>" (y el <title>).
   4. Poné el video en video/<id>.mp4 y las capturas en img/proyectos/.
   Los textos marcados BORRADOR son para que los ajustes vos.
   ========================================================== */
window.PROYECTOS = [
  {
    id: 'recover',
    nombre: 'Recover East',
    logo: 'img/logos/recover.webp',
    logoAncho: 600, logoAlto: 219,
    logoAlt: 'Logo de Recover: la palabra RECOVER en letras celestes con aerosol lima, dentro de un óvalo',
    // Lo que se ve en la sección Trabajos al elegir la marca
    bajada: 'Tienda online de ropa vintage de Concordia, Entre Ríos. Hip hop de los 90, graffiti y surf.',
    ficha: {
      cliente: 'Recover East',
      rubro: 'Ropa vintage · tienda online',
      anio: '2026', // ← confirmar
      hice: ['Diseño web', 'Desarrollo'],
      estado: 'Cliente real · online',
    },
    web: 'https://recovereast.netlify.app',
    // BORRADOR ↓
    problema: 'Recover vende piezas únicas: cada prenda existe una sola vez, con su talle y su estado. Necesitaba una tienda que se viera como la marca (hip hop de los 90, graffiti, surf) y que al mismo tiempo fuera clara para comprar desde el celular.',
    solucion: 'Partiendo de la identidad de la marca, diseñé y desarrollé la tienda: una intro animada, un video de portada con estética VHS, el catálogo por categorías con talle y estado de cada prenda, y un carrito.',
    // ↑ BORRADOR
    video: 'video/recover.mp4',
    poster: 'video/recover-poster.webp',
    capturas: {
      compu: [
        { src: 'img/proyectos/recover-4.webp', alt: 'Portada de Recover con el video estilo VHS' },
      ],
      celu: [
        { src: 'img/proyectos/recover-mob.webp', alt: 'Recover en el celular' },
      ],
    },
    tema: {
      fondo: '#F2ECDF', texto: '#191715', acento: '#3ACBCE', acento2: '#B1E416', suave: '#5d5850',
      fuenteNombre: "'Chicle', 'Righteous', cursive",
      fuenteTexto: "'Rubik', system-ui, sans-serif",
      fuenteDato: "'Righteous', system-ui, sans-serif",
      oscuro: false,
    },
  },
  {
    id: 'embrague',
    nombre: 'Embrague Concordia',
    logo: 'img/logos/embrague-isotipo.svg', // isotipo para el selector
    logoAncho: 120, logoAlto: 120,
    logoAlt: 'Isotipo de Embrague Concordia: una letra e dentro de un círculo rojo con flechas',
    logoCompleto: 'img/logos/embrague-logo.svg', // va siempre sobre fondo claro
    logoCompletoAlt: 'Logo de Embrague Concordia, Eficiencia y garantía',
    bajada: 'Empresa familiar de embragues de Concordia, Entre Ríos, desde 1971.',
    ficha: {
      cliente: 'Embrague Concordia',
      rubro: 'Embragues · repuestos y reparación',
      anio: '2026', // ← confirmar
      hice: ['Rediseño de su web de Wix', 'Diseño', 'Desarrollo'],
      estado: 'Proyecto conceptual · marca real',
    },
    web: 'https://franber098.github.io/embrague-concordia-web/',
    // BORRADOR ↓
    problema: 'Embrague Concordia tiene más de cincuenta años de oficio, pero su web de Wix no lo contaba: no se entendía qué venden, con qué marcas trabajan ni cómo consultar rápido.',
    solucion: 'Propuse un rediseño completo, diseñado y desarrollado a medida: una línea de tiempo con la historia de la familia, un catálogo con buscador y filtro por marca, y un disco de embrague que acompaña el scroll.',
    // ↑ BORRADOR
    video: 'video/embrague.mp4',
    poster: 'video/embrague-poster.webp',
    capturas: {
      compu: [
        { src: 'img/proyectos/embrague-4.webp', alt: 'Portada de Embrague Concordia: Especialistas en embragues desde 1971' },
      ],
      celu: [
        { src: 'img/proyectos/embrague-mob2.webp', alt: 'Portada de Embrague Concordia en el celular' },
      ],
    },
    tema: {
      fondo: '#1B1B1B', texto: '#EDE8E0', acento: '#E1251B', acento2: '#EDE8E0', suave: '#a19c94',
      fuenteNombre: "'Anton', Impact, sans-serif",
      fuenteTexto: "'Archivo', system-ui, sans-serif",
      fuenteDato: "'Barlow Condensed', 'Arial Narrow', sans-serif",
      oscuro: true,
    },
  },
  {
    id: 'nakina',
    nombre: 'Nakina Taller',
    logo: 'img/logos/nakina.webp',
    logoAncho: 380, logoAlto: 131,
    logoAlt: 'Logo de Nakina: la palabra NAKINA en blanco sobre un rectángulo negro',
    bajada: 'Taller de carpintería de autor en Villa Urquiza, CABA. Un refugio donde habita la paciencia y el tallado de la madera.',
    ficha: {
      cliente: 'Nakina Taller',
      rubro: 'Carpintería de autor · clases',
      anio: '2026', // ← confirmar
      hice: ['Diseño', 'Desarrollo'],
      estado: 'Proyecto conceptual · marca real',
    },
    web: 'https://franber098.github.io/nakinataller/',
    // BORRADOR ↓
    problema: 'Nakina no es una mueblería: es un lugar para aprender a trabajar la madera sin apuro. La web tenía que transmitir esa calma y, a la vez, llevar a la gente a anotarse.',
    solucion: 'Diseñé y desarrollé un sitio que se recorre despacio: una galería del Refugio que cuenta cada rincón al pasar el cursor, el proceso de una pieza contado con el scroll, fogones animados cuadro por cuadro y la inscripción directa por WhatsApp.',
    // ↑ BORRADOR
    video: 'video/nakina.mp4',
    poster: 'video/nakina-poster.webp',
    capturas: {
      compu: [
        { src: 'img/proyectos/nakina-4.webp', alt: 'Portada de Nakina: Un refugio donde habita la paciencia' },
      ],
      celu: [
        { src: 'img/proyectos/nakina-mob2.webp', alt: 'Portada de Nakina en el celular' },
      ],
    },
    tema: {
      fondo: '#2C2E1E', texto: '#F4F7DA', acento: '#C9A37A', acento2: '#6E5A72', suave: '#b9bb9f',
      fuenteNombre: "'Cormorant Garamond', Georgia, serif",
      fuenteTexto: "'EB Garamond', Georgia, serif",
      fuenteDato: "'Cinzel', Georgia, serif",
      oscuro: true,
    },
  },
  {
    id: 'wishlist',
    nombre: 'Wishlist navideña',
    logo: 'img/logos/wishlist.webp',
    logoAncho: 600, logoAlto: 165,
    logoAlt: 'Logo de la Wishlist navideña: la palabra Wishlist en letra caligráfica roja',
    bajada: 'Una lista de regalos compartida para el amigo invisible de mi familia: 24 personas, cada una con su lista, y un duende que te guía.',
    ficha: {
      cliente: 'Proyecto propio · mi familia',
      rubro: 'Web navideña · lista de regalos',
      anio: '2026',
      hice: ['Diseño web', 'Desarrollo', 'Personaje ilustrado'],
      estado: 'Online · la usan 24 personas',
    },
    web: 'https://franber098.github.io/wishlist-navidena/',
    // BORRADOR ↓
    problema: 'Cada Navidad hacemos amigo invisible en la familia y siempre pasaba lo mismo: nadie sabía qué regalarle a quién y las ideas se perdían en el grupo de WhatsApp. Además, en la familia hay de todas las edades, de 15 a más de 60 años, así que tenía que ser muy fácil de usar.',
    solucion: 'Diseñé y desarrollé una wishlist compartida: cada uno toca su nombre, carga sus regalos en tres pasos (nombre, foto y link a la tienda) y ve las listas de los demás, presentadas como cajitas de regalo con el nombre en una cartita. Para que nadie se pierda, creé un personaje: un duende navideño ilustrado que camina por la página y explica cada paso con su propia voz. Las listas se guardan en una base de datos (Supabase) y cada uno puede editar lo suyo.',
    // ↑ BORRADOR
    video: 'video/wishlist.mp4',
    poster: 'video/wishlist-poster.webp',
    capturas: {
      compu: [
        { src: 'img/proyectos/wishlist-1.webp', alt: 'Portada de la Wishlist navideña con una bola roja colgando' },
      ],
      celu: [
        { src: 'img/proyectos/wishlist-mob.webp', alt: 'Portada de la Wishlist navideña en el celular' },
      ],
    },
    tema: {
      fondo: '#1F3A2B', texto: '#F6EEDC', acento: '#C8102E', acento2: '#C9A04E', suave: '#b9c2b0',
      fuenteNombre: "'Pinyon Script', cursive",
      fuenteTexto: "'Montserrat', system-ui, sans-serif",
      fuenteDato: "'Montserrat', system-ui, sans-serif",
      oscuro: true,
    },
  },
];

// Fuentes de las marcas (se cargan solo cuando te acercás a Trabajos)
window.FUENTES_MARCAS = 'https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;600&family=Barlow+Condensed:wght@600;700&family=Chicle&family=Cinzel:wght@500&family=Cormorant+Garamond:ital,wght@0,500;1,500&family=EB+Garamond:ital@0;1&family=Righteous&family=Rubik:wght@400;500&family=Pinyon+Script&family=Montserrat:wght@500;700;800&display=swap';
