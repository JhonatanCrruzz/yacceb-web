/* YACCEB · datos de servicios y contacto (los usa la web y el generador tools/build.mjs) */
(function (root) {
  root.YACCEB = {
    // DOMINIO: déjalo vacío para publicar en https://jhonatancrruzz.github.io/yacceb-web/
    // Cuando el DNS de Hostinger apunte a GitHub, pon 'yacceb.es' y ejecuta:  node tools/build.mjs
    domain: '',
    pagesUrl: 'https://jhonatancrruzz.github.io/yacceb-web',
    phone: '+34671605600',
    phoneLabel: '671 605 600',
    phoneIntl: '+34 671 605 600',
    email: 'presupuestos@yacceb.es',
    // Formspree: crea un formulario en https://formspree.io y pega aquí su dirección (https://formspree.io/f/xxxxxxx).
    // Mientras ponga FORMSPREE_ID, el formulario envía la solicitud por WhatsApp.
    formEndpoint: 'https://formspree.io/f/FORMSPREE_ID',
    towns: ['Villena', 'Sax', 'Elda', 'Petrer', 'Novelda', 'Monforte del Cid', 'San Vicente del Raspeig', 'Alicante', 'Elche'],
    services: [
      { id: 'fontaneria', slug: 'fontaneria', name: 'Fontanería',
        desc: 'Instalaciones y reparaciones de agua en casa, locales y comunidades.',
        intro: 'Reparamos fugas, desatascamos, cambiamos tuberías y grifería e instalamos sistemas de agua caliente. Para viviendas, locales y comunidades de vecinos.',
        items: ['Instalaciones y reparaciones', 'Grifería y sanitarios', 'Desatascos y averías', 'Cambio de tuberías', 'Sistemas de agua caliente', 'Mantenimiento general'] },
      { id: 'electricidad', slug: 'electricidad', name: 'Electricidad',
        desc: 'Instalaciones eléctricas seguras y reparación de averías.',
        intro: 'Instalaciones eléctricas nuevas y reparaciones: cuadros eléctricos, enchufes, iluminación LED y averías o cortocircuitos.',
        items: ['Instalaciones y reparaciones', 'Cuadros eléctricos', 'Iluminación LED', 'Averías y cortocircuitos', 'Instalación de enchufes', 'Mantenimiento eléctrico'] },
      { id: 'climatizacion', slug: 'climatizacion-y-calefaccion', name: 'Climatización', longName: 'Climatización y calefacción',
        desc: 'Frío en verano, calor en invierno: instalación y mantenimiento.',
        intro: 'Instalación y mantenimiento de aire acondicionado, calderas y radiadores, suelo radiante y aerotermia. También reparamos averías.',
        items: ['Instalación y mantenimiento', 'Aire acondicionado', 'Calderas y radiadores', 'Suelo radiante', 'Aerotermia', 'Reparación de averías'] },
      { id: 'reformas', slug: 'reformas-y-albanileria', name: 'Reformas', longName: 'Reformas y albañilería',
        desc: 'Reformas integrales y albañilería, de un baño a una vivienda entera.',
        intro: 'Reformas integrales y por estancias: baños, cocinas, alicatados y solados, pladur y techos, revestimientos y fachadas.',
        items: ['Reformas integrales', 'Baños y cocinas', 'Alicatados y solados', 'Pladur y techos', 'Revestimientos', 'Fachada y exteriores'] },
      { id: 'jardineria', slug: 'jardineria', name: 'Jardinería',
        desc: 'Diseño y mantenimiento de jardines y exteriores.',
        intro: 'Mantenimiento y diseño de jardines: poda y desbroce, césped natural y artificial, riego automático y limpieza de exteriores.',
        items: ['Mantenimiento de jardines', 'Poda y desbroce', 'Césped natural y artificial', 'Riego automático', 'Diseño de jardines', 'Limpieza de exteriores'] },
      { id: 'pintura', slug: 'pintura-y-acabados', name: 'Pintura', longName: 'Pintura y acabados',
        desc: 'Pintura y acabados para viviendas y locales.',
        intro: 'Pintura interior y exterior para viviendas y locales: alisado de paredes, lacados y esmaltes, pintura decorativa y tratamiento de humedades.',
        items: ['Pintura interior y exterior', 'Viviendas y locales', 'Alisado de paredes', 'Lacados y esmaltes', 'Pintura decorativa', 'Tratamiento de humedades'] },
      { id: 'frio', slug: 'mantenimiento-de-frigorificos', name: 'Frigoríficos', longName: 'Mantenimiento de frigoríficos',
        desc: 'Mantenimiento correctivo de instalaciones frigoríficas.',
        intro: 'Mantenimiento correctivo de instalaciones frigoríficas: reparación de cámaras, frigoríficos y congeladores, detección de fugas, cambio de componentes y diagnóstico de averías.',
        items: ['Reparación de cámaras', 'Detección de fugas', 'Cambio de componentes', 'Reparación de frigoríficos', 'Reparación de congeladores', 'Diagnóstico de averías'] }
    ]
  };
  root.YACCEB.base = root.YACCEB.domain ? '/' : '/yacceb-web/';
})(typeof window !== 'undefined' ? window : globalThis);
