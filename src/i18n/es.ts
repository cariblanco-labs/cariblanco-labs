/**
 * Costa Rican Spanish. Formal usted, spoken and professional — not Castilian
 * bureaucracy and not marketing English calques.
 */
export const es = {
  meta: {
    siteShortDescription: 'Páginas web, reservas y e-commerce en Costa Rica',
    siteDescription:
      'Construimos y cuidamos el sitio de su negocio, con perfil de Google, tarjetas de lealtad, reservas, tienda con SINPE Móvil y marketing. Para empresas y organizaciones en Costa Rica.',
    ogImageAlt:
      'Ilustración de una tienda en línea en un marco de navegador: ejemplo de oficio, no el sitio de un cliente.',
    skipToContent: 'Saltar al contenido',
    homeAria: '{name}, inicio',
    /** Fallback for a founder without a listed title. */
    founderJobTitle: 'Cofundador',
    /** Same order as `site.founders`. */
    founderJobTitles: ['Cofundador · Ingeniero en software', 'Cofundador · Ingeniero en mecatrónica'],
    knowsAbout: [
      'Desarrollo web',
      'Comercio electrónico',
      'SEO local',
      'Optimización para búsqueda con IA',
    ],
    servicesCatalogName: 'Servicios de Cariblanco Labs',
    whatsappMessage:
      'Hola, Cariblanco Labs. Me interesa conversar sobre sus servicios para mi negocio.',
    emailSubject: 'Consulta desde el sitio web',
  },
  footer: {
    write: 'Escribir por WhatsApp',
    privacy: 'Privacidad',
  },
  nav: {
    primaryLabel: 'Principal',
    menuLabel: 'Menú',
    menuOpen: 'Menú',
    menuClose: 'Cerrar',
    footerLabel: 'Pie de página',
    breadcrumb: 'Migas de pan',
    language: 'Idioma',
    languageEs: 'Español',
    languageEn: 'English',
    home: 'Inicio',
    letsTalk: 'Conversemos',
    /** Header and menu button: goes to the contact page. */
    contactCta: 'Contacto',
    newWindow: ' (abre en una ventana nueva)',
    items: {
      servicios: {
        label: 'Servicios',
      },
      nosotros: {
        label: 'Nosotros',
        summary: 'Por qué existe Cariblanco Labs y cómo trabaja con usted.',
      },
      contacto: {
        label: 'Contacto',
        summary: 'Una conversación sobre su operación.',
      },
    },
  },
  pages: {
    servicios: {
      title: 'Servicios: web, lealtad, reservas, e-commerce y marketing',
      description:
        'Páginas web con perfil de Google, tarjetas de lealtad, reservas con recordatorios, e-commerce con SINPE Móvil y marketing para negocios en Costa Rica.',
      eyebrow: 'Servicios',
      heading: 'Lo que construimos, conectamos y cuidamos.',
      lede: 'Solos o juntos, siempre con un alcance por escrito.',
    },
    nosotros: {
      title: 'Sobre Cariblanco Labs',
      description:
        'Cariblanco Labs es un estudio digital con sede en Costa Rica, fundado por Erick Alpízar Prendas y Ernesto Pocasangre.',
      eyebrow: 'Nosotros',
      heading: 'Fundamos un estudio para mejorar la infraestructura digital de los negocios en Costa Rica.',
      lede: 'Cariblanco Labs es un estudio digital para empresas y organizaciones de todo tipo.',
      closeTitle: 'Conversemos sobre su negocio.',
    },
    contacto: {
      title: 'Contacto',
      description:
        'Cuéntenos cómo funciona su operación. La conversación no tiene costo ni compromiso. Si seguimos, recibe una propuesta por escrito: el alcance, los tiempos y lo que se paga aparte.',
      eyebrow: 'Contacto',
      heading: 'Cuéntenos cómo funciona su operación hoy.',
      lede: 'La conversación no tiene costo ni compromiso. Si seguimos, recibe una propuesta por escrito: el alcance, los tiempos y lo que se paga aparte.',
    },
  },
  notFound: {
    title: 'Página no encontrada',
    description: 'La página que busca no existe o cambió de dirección.',
    eyebrow: 'Página no encontrada',
    heading: 'Esta dirección no existe o cambió de lugar.',
    text: 'Nuestro cariblanco ya la buscó de rama en rama. Puede volver al inicio o escribirnos si llegó aquí desde un enlace que debería funcionar.',
    home: 'Volver al inicio',
    contact: 'Contacto',
  },
  hero: {
    place: 'Costa Rica',
    /** One sentence in two parts: `titleEm` is the accent, on its own line. */
    title: 'Transformamos su negocio para una nueva era de',
    titleEm: 'inteligencia artificial',
    lede: 'Estudio digital impulsado por IA, con un servicio personalizado y cercano.',
    /** The extra root in the hero diagram: SEO and GEO, part of every website. Short: it shares the diagram with the service names. */
    rootGeo: 'SEO para IA',
    startConversation: 'Conversemos',
    writeWhatsApp: 'Conversemos',
  },
  clients: {
    title: 'Confían en nosotros',
    pause: 'Pausar el movimiento de los logos',
  },
  grandSlam: {
    eyebrow: 'Negocio en piloto automático',
    title: 'Que lo encuentren, le reserven y lo vuelvan a elegir.',
    /** One sentence: `promiseEm` ends it, in the accent colour. */
    promise: 'Haga que su inversión cuente y se convierta en',
    promiseEm: 'nuevos clientes.',
    promiseSub: 'Sabemos lo que cuesta tener un negocio.',
    points: ['Soluciones integrales a su medida', 'Todo en un solo lugar, sin varios proveedores', 'Un equipo cerca de usted'],
    packageTitle: 'Una fase inicial. Sume\u00a0lo\u00a0que\u00a0necesite.',
    /** The initial phase: the website, and the optimization that comes with it. */
    coreLabel: 'Fase inicial',
    core: 'Sitio web premium, de alta calidad',
    coreOptimizationLabel: 'Con optimización incluida',
    coreOptimization: ['Perfil de Google Business', 'SEO', 'GEO (optimización para motores generativos)'],
    /** One short line each: their names come from `services.items`, their drawings from `ServiceSketch`. */
    modules: {
      lealtad: 'Sellos o puntos en Apple o Google Wallet.',
      reservas: 'Agenda en línea y recordatorio el día antes.',
      tienda: 'Catálogo y cobro con tarjeta o SINPE Móvil.',
      marketing: 'Videos cortos cada mes para sus redes.',
    },
    setupLabel: 'Puesta en marcha',
    setupTitle: 'Fase inicial, luego cuidado mensual.',
    setupText: 'El plan mensual incluye el alojamiento y el mantenimiento.',
  },
  positioning: {
    eyebrow: 'El punto de partida',
    statement:
      'Muchos negocios atienden por WhatsApp, con un catálogo suelto y sin un sitio al día.',
    statementEm: 'Nosotros lo ordenamos.',
    p1: 'El horario, el contacto y la respuesta suelen vivir en lugares distintos.',
    p2: 'El cobro se resuelve a mano: un SINPE Móvil y una captura de pantalla en el chat.',
    audienceTitle: 'Algunos ejemplos',
    audiences: [
      'Empresas y organizaciones',
      'Comercios y tiendas',
      'Restaurantes y cafeterías',
      'Clínicas y consultorios',
      'Servicios profesionales',
      'Talleres y servicios técnicos',
    ],
    outcomesLabel: 'Resultados concretos',
    outcomes: [
      'Que lo encuentren: servicios, horario y contacto claros en Google y en su sitio.',
      'Menos citas perdidas y menos seguimiento manual.',
      'Cobre en línea con tarjeta o SINPE Móvil, sin perseguir comprobantes.',
    ],
  },
  showcase: {
    label: 'En el celular',
    title: 'Así lo ve su cliente.',
    text: 'Un sitio claro y rápido en el celular: aparece en Google, explica lo que usted ofrece y abre la conversación por WhatsApp.',
    example: 'Ejemplo',
    business: 'Clínica Valle Sereno',
    tagline: 'Odontología estética y general en Escazú.',
    open: 'Abierto · cierra a las 18:00',
    servicesLabel: 'Servicios',
    services: ['Diseño de sonrisa', 'Implantes dentales', 'Ortodoncia invisible'],
    locationLabel: 'Ubicación',
    location: 'Escazú, San José',
    directions: 'Cómo llegar',
    hoursLabel: 'Horario',
    hours: 'Lunes a viernes, 8:00 a 18:00',
    book: 'Agendar por WhatsApp',
    call: 'Llamar',
    callouts: [
      'Aparece en Google, con horario al día',
      'Servicios, ubicación y horario, claros',
      'Un toque para escribir por WhatsApp',
    ],
  },
  homeProcess: {
    label: 'Cómo trabajamos',
    title: 'Su negocio, paso a paso.',
    /** On the drawn screens, one per step. */
    mocks: ['Notas', 'Propuesta', 'Vista previa', 'Cada mes'],
    steps: [
      {
        title: 'Conocemos su negocio',
        text: 'Cómo trabaja y qué necesita.',
      },
      {
        title: 'Definimos la propuesta',
        text: 'Con usted, y por escrito.',
      },
      {
        title: 'Diseñamos e implementamos',
        text: 'Hasta dejar todo funcionando.',
      },
      {
        title: 'Mantenemos y mejoramos',
        text: 'Cada mes, cerca de usted.',
      },
    ],
  },
  cta: {
    eyebrow: 'Empecemos',
    title: 'El siguiente paso es una conversación.',
    text: 'Hablamos de su operación. Si seguimos, la propuesta va por escrito.',
    goContact: 'Ir a contacto',
    writeWhatsApp: 'Escríbanos por WhatsApp',
  },
  services: {
    talk: 'Conversemos',
    includesLabel: 'Incluye',
    separateLabel: 'Se paga aparte, a su nombre',
    faqLabel: 'Preguntas frecuentes',
    faqTitle: 'Lo que suelen preguntarnos.',
    faq: [
      {
        q: '¿Qué es SEO y GEO?',
        a: 'SEO ayuda a que su negocio aparezca en Google. GEO (Generative Engine Optimization) busca lo mismo con la inteligencia artificial: que ChatGPT o Gemini encuentren información clara sobre su negocio. Ambos vienen con su sitio. Nadie puede garantizar una posición ni una recomendación.',
      },
      {
        q: '¿Cuánto cuesta?',
        a: 'Depende del alcance. Después de la conversación le enviamos una propuesta por escrito con el precio, los tiempos y lo que se paga aparte. Sin sorpresas después.',
      },
      {
        q: '¿Cuánto tarda?',
        a: 'También depende de lo que se construya y de lo que se conecte. La propuesta trae las fechas por escrito, y en el camino usted ve avances reales, no maquetas.',
      },
      {
        q: '¿Puedo empezar con una parte?',
        a: 'Sí. Puede empezar con el sitio y sumar la tienda o las reservas después. Todo queda hecho para conectarse.',
      },
      {
        q: '¿Qué necesito tener listo?',
        a: 'Nada técnico. Basta con saber cómo funciona su negocio; los textos, las fotos y los accesos los vemos juntos.',
      },
      {
        q: '¿Y si un día quiero irme?',
        a: 'Todo queda a su nombre desde el primer día: dominio, cuentas, código y accesos. Se lleva todo, incluso a otro estudio o agencia, sin pedirle permiso a nadie.',
      },
    ],
    items: {
      sitio: {
        name: 'Páginas web',
        summary: 'Un sitio claro y su negocio al día en Google Maps.',
        purpose: 'Que lo encuentren y le escriban.',
        support: 'Para negocios y organizaciones.',
        includes: [
          'Diseño para celular y computadora',
          'Perfil de Google Business verificado',
          'Botón y formulario a su WhatsApp o correo',
          'SEO y GEO: preparado para Google y para la IA',
        ],
        separate: ['Dominio .cr o .com'],
      },
      lealtad: {
        name: 'Tarjetas de lealtad',
        summary: 'Una tarjeta digital en el celular de su cliente.',
        purpose: 'Que sus clientes vuelvan.',
        support: 'Para cafeterías, restaurantes, gimnasios y comercios.',
        includes: [
          'Diseño con su marca',
          'Para Apple Wallet y Google Wallet',
          'Código o enlace para guardarla',
          'Sus reglas: sellos, visitas o puntos',
        ],
        separate: [],
      },
      reservas: {
        name: 'Sistema de reservas',
        summary: 'Reservan en línea y la cita entra a su calendario.',
        purpose: 'Que le reserven sin esperar.',
        support: 'Para clínicas, restaurantes, hoteles y servicios.',
        includes: [
          'Agenda con sus horarios y servicios',
          'Enlace para su sitio, WhatsApp y redes',
          'Conexión con su calendario, como Google Calendar',
          'Recordatorio automático el día antes',
        ],
        separate: ['Cargos por mensaje de WhatsApp, si lo usa'],
      },
      tienda: {
        name: 'E-commerce',
        summary: 'Venta en línea, con tarjeta o SINPE Móvil.',
        purpose: 'Que le paguen sin pasar por el chat.',
        support: 'Para comercios que cobran o llevan pedidos a mano.',
        includes: [
          'Tienda en línea o catálogo',
          'Cobro en colones o dólares',
          'Pedidos ordenados',
          'SEO técnico y velocidad',
        ],
        separate: [
          'Comisión de la pasarela por venta',
          'Plan de Shopify, si la tienda va ahí',
          'Fotos o video nuevos, si hacen falta',
        ],
      },
      marketing: {
        name: 'Marketing',
        summary: 'Videos cortos cada mes y una forma fácil de pedir reseñas.',
        purpose: 'Que lo vean y lo recomienden.',
        support: 'Para negocios sin tiempo para redes ni reseñas.',
        includes: [
          'Videos cortos para sus redes',
          'Etiqueta NFC para pedir reseñas en Google',
          'Perfil de Google al día',
        ],
        separate: [],
      },
    },
  },
  about: {
    founders:
      'Los dos crecimos en el campo y hemos vivido casi toda la vida en Costa Rica. Fuimos estudiantes destacados del Tecnológico de Costa Rica, y Ernesto estudió además un año en la Universidad Técnica de Múnich (TUM), con énfasis en inteligencia artificial y aprendizaje automático. Nos apasiona la tecnología, y sabemos que la infraestructura digital del país tiene mucho por crecer.',
    purposeTitle: 'Lo digital debería facilitarle el trabajo.',
    purpose: 'Por eso preferimos pocas herramientas, bien conectadas y hechas para durar. La inteligencia artificial es una de ellas: la usamos donde de verdad ayuda.',
    /** Vision, then mission, in the founders' words: keep them as written. */
    statements: [
      {
        title: 'Visión',
        text: 'Una Costa Rica donde los negocios desde el campo a la ciudad, tengan a su alcance herramientas digitales sencillas, elegantes y confiables.',
      },
      {
        title: 'Misión',
        text: 'Somos un estudio digital que prepara y acompaña a negocios para hacerse visibles, adaptarse y que destaquen en la nueva era de la inteligencia artificial.',
      },
    ],
    cariblanco: {
      label: 'El nombre',
      title: '¿Por qué cariblanco?',
      text: 'Es de aquí, de los bosques de Costa Rica, y trabajamos como él.',
      traits: [
        {
          title: 'Curioso',
          text: 'Preguntamos hasta entender su negocio.',
        },
        {
          title: 'Usa herramientas',
          text: 'La justa para cada trabajo.',
        },
        {
          title: 'Anda en tropa',
          text: 'Trabajamos de cerca con usted y su equipo.',
        },
      ],
    },
    principlesTitle: 'Lo que puede esperar.',
    principles: [
      {
        title: 'Alcance por escrito',
        text: 'Primero conversamos. Si seguimos, la propuesta va por escrito.',
      },
      {
        title: 'Avances reales',
        text: 'Usted ve el trabajo mientras avanza.',
      },
      {
        title: 'Cuidado mensual',
        text: 'Mantenemos y mejoramos lo que construimos, cada mes.',
      },
    ],
  },
  contact: {
    methodsTitle: 'Formas de contacto',
    email: 'Correo',
    hours: 'Horario',
    hoursValue: null as string | null,
    prepareTitle: 'Qué conviene contar',
    prepareItems: [
      'Cómo atiende hoy: sitio, WhatsApp, citas o pedidos.',
      'Qué quiere resolver primero: que lo encuentren, que le reserven o que pueda vender.',
      'Cómo cobra hoy: SINPE Móvil, tarjeta, transferencia o en el local.',
    ],
    openChat: 'Abrir conversación',
    writeWhatsApp: 'Escríbanos por WhatsApp',
    formTitle: 'Cuéntenos de su negocio',
    formIntro: 'Hola, me gustaría conversar sobre mi negocio.',
    formDescription: 'Le responderemos con una recomendación concreta.',
    nameLabel: 'Nombre',
    contactLabel: 'WhatsApp o correo electrónico',
    businessTypeLabel: 'Tipo de negocio',
    businessTypePlaceholder: 'Seleccione una opción',
    businessTypes: ['Restaurante', 'Clínica o consultorio', 'Profesional independiente', 'Comercio', 'Otro'],
    interestLabel: '¿Qué le interesa?',
    interestPlaceholder: 'Seleccione una opción',
    /** Last option, after the services. */
    interestUnsure: 'No estoy seguro',
    improveLabel: '¿Qué le gustaría mejorar?',
    improvePlaceholder: 'Cuéntenos brevemente qué necesita resolver.',
    hint: 'Al enviar se abrirá WhatsApp con sus respuestas. Este sitio no guarda sus datos.',
    submit: 'Enviar por WhatsApp',
  },
  privacy: {
    title: 'Política de privacidad',
    description:
      'Qué datos usa Cariblanco Labs, para qué y cómo se borran: este sitio y Monkey, el asistente interno que trabaja con la cuenta de Google de la empresa.',
    eyebrow: 'Privacidad',
    heading: 'Política de privacidad',
    lede: 'Qué datos usamos, para qué y cómo puede quitar el acceso.',
    updated: 'Actualizada en diciembre de 2026.',
    whoTitle: 'Quiénes somos',
    who: 'Cariblanco Labs es un estudio de Costa Rica que construye y cuida sitios web para negocios y organizaciones. Lo dirigen sus dos fundadores.',
    legalNameLabel: 'Razón social',
    siteTitle: 'Este sitio',
    site: 'Este sitio no tiene cuentas ni guarda los datos del formulario de contacto. Si lo envía, sus respuestas se convierten en un mensaje y se abren en WhatsApp; el sitio no las recibe ni las guarda. El navegador solo guarda el idioma que eligió, para mostrarle el mismo la próxima vez.',
    monkeyTitle: 'Monkey, nuestro asistente interno',
    monkey: [
      'Monkey es un asistente que usamos solo los fundadores. No atiende a clientes ni al público.',
      'Con nuestro permiso, Monkey inicia sesión en la cuenta de Google de la propia empresa por medio de la API de Google, con acceso a Gmail, Calendar, Drive, Docs, Sheets y Contactos. Lo usa para ayudarnos con el correo, la agenda y los archivos de la empresa. No inicia sesión en cuentas de nadie más.',
    ],
    useTitle: 'Cómo usamos esos datos',
    use: [
      'Solo para ayudar a los fundadores con el correo, la agenda y los archivos de la empresa.',
      'No los vendemos ni los compartimos con terceros.',
      'No los usamos para entrenar modelos de inteligencia artificial.',
      'Se guardan en nuestro propio servidor.',
      'Para leer y redactar, Monkey envía el texto necesario de cada tarea a un modelo de inteligencia artificial por medio de OpenRouter, configurado sin retención de datos: el proveedor no guarda ese texto ni lo usa para entrenar.',
    ],
    revokeTitle: 'Cómo quitar el acceso',
    revoke: 'El acceso se puede quitar en cualquier momento desde la cuenta de Google, en Conexiones con terceros:',
    googleTitle: 'Datos de las API de Google',
    googleBefore: 'El uso y la transferencia a cualquier otra aplicación de la información recibida de las API de Google se rige por la ',
    googleLink: 'Política de datos de usuario de los servicios de las API de Google',
    googleAfter: ', incluidos los requisitos de uso limitado.',
    /** TODO(business): confirm the Ley 8968 (Protección de la Persona frente al Tratamiento de sus Datos Personales) wording, or leave null to hide. */
    lawNote: null as string | null,
    contactTitle: 'Contacto',
    contact: 'Para preguntas sobre esta política o para pedir que borremos un dato, escríbanos a',
  },
};
