/**
 * Costa Rican Spanish. Formal usted, spoken and professional — not Castilian
 * bureaucracy and not marketing English calques.
 */
export const es = {
  meta: {
    siteShortDescription: 'Páginas web, tarjetas NFC y reservas en Costa Rica',
    siteDescription:
      'Hacemos y cuidamos la página web de su negocio. También tarjetas NFC, tarjetas de lealtad, reservas y videos. Muy pronto, tienda en línea con SINPE Móvil. Para negocios en Costa Rica.',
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
        summary: 'Quiénes somos y cómo trabajamos con usted.',
      },
      contacto: {
        label: 'Contacto',
        summary: 'Hablemos de su negocio.',
      },
    },
  },
  pages: {
    servicios: {
      title: 'Servicios: páginas web, NFC, lealtad, reservas, tienda y marketing',
      description:
        'Páginas web, tarjetas NFC, tarjetas de lealtad, reservas y marketing para negocios en Costa Rica. Muy pronto, tienda en línea con SINPE Móvil.',
      eyebrow: 'Servicios',
      heading: 'Lo que hacemos por su negocio.',
      lede: 'Elija uno o varios. Usted sabe desde el inicio qué recibe y cuánto cuesta.',
    },
    nosotros: {
      title: 'Sobre Cariblanco Labs',
      description:
        'Cariblanco Labs es un estudio digital con sede en Costa Rica, fundado por Erick Alpízar Prendas y Ernesto Pocasangre.',
      eyebrow: 'Nosotros',
      heading: 'Ayudamos a los negocios de Costa Rica a crecer en internet.',
      lede: 'Trabajamos con negocios de todo tipo, grandes y pequeños.',
      closeTitle: 'Conversemos sobre su negocio.',
    },
    contacto: {
      title: 'Contacto',
      description:
        'Cuéntenos de su negocio. Hablar con nosotros es gratis. Si le gusta la idea, le escribimos qué haremos, cuánto cuesta y cuándo estará listo.',
      eyebrow: 'Contacto',
      heading: 'Cuéntenos de su negocio.',
      lede: 'Hablar con nosotros es gratis. Si le gusta la idea, le escribimos qué haremos, cuánto cuesta y cuándo estará listo.',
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
    title: 'Su negocio, listo para la',
    titleEm: 'era de inteligencia artificial.',
    lede: 'Le ayudamos a que más gente conozca su negocio. Y le damos herramientas que le facilitan el trabajo de todos los días.',
    /** The extra root in the hero diagram: SEO and GEO, part of every website. Short: it shares the diagram with the service names. */
    rootGeo: 'Google e IA',
    startConversation: 'Conversemos',
    writeWhatsApp: 'Conversemos',
  },
  clients: {
    title: 'Confían en nosotros',
    pause: 'Pausar el movimiento de los logos',
  },
  grandSlam: {
    eyebrow: 'Su copiloto digital',
    title: 'Usted decide a dónde ir. Nosotros le ayudamos a llegar.',
    /** One sentence: `promiseEm` ends it, in the accent colour. */
    promise: 'Menos preocupaciones. Más tiempo para',
    promiseEm: 'sus clientes.',
    promiseSub: 'Sabemos lo que cuesta tener un negocio.',
    points: ['Hecho a la medida de su negocio', 'Un solo equipo para todo', 'Personas cerca de usted'],
    packageTitle: 'Empiece con su página web. Sume\u00a0lo\u00a0que\u00a0necesite.',
    /** The services come in two groups, one per promise. */
    groups: {
      known: 'Que más gente lo conozca',
      easier: 'Que su trabajo sea más fácil',
    },
    /** One short line each: their names come from `services.items`, their drawings from `ServiceSketch`. */
    modules: {
      sitio: 'Bonita, rápida y fácil de encontrar en Google (SEO) y en la IA (GEO).',
      nfc: 'Un toque con el celular y le dejan una reseña.',
      lealtad: 'Sus clientes juntan sellos y ganan premios.',
      reservas: 'Sus clientes reservan solos, a cualquier hora.',
      tienda: 'Venda y cobre con tarjeta o SINPE Móvil.',
      marketing: 'Videos cortos cada mes para sus redes.',
    },
    setupLabel: 'Puesta en marcha',
    setupTitle: 'Haga que su negocio destaque y trabaje mejor.',
    setupText: 'Más gente lo conoce y usted tiene menos tareas encima. Cada mes cuidamos y mejoramos lo que hacemos por usted.',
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
  homeFounders: {
    title: 'Conoce a los fundadores',
    intro: 'Crecimos en el campo, nos apasiona la tecnología y sabemos que la infraestructura digital del país tiene mucho por crecer.',
    /** One line each, same order as `site.founders`. */
    lines: [
      'Fue estudiante destacado del Tecnológico de Costa Rica.',
      'Estudiante destacado del Tec, con un año en la Universidad Técnica de Múnich.',
    ],
    more: 'Nuestra historia',
  },
  homeProcess: {
    label: 'Cómo trabajamos',
    title: 'Su negocio, paso a paso.',
    /** On the drawn screens, one per step. */
    mocks: ['Notas', 'Su plan', 'Vista previa', 'Cada mes'],
    steps: [
      {
        title: 'Conocemos su negocio',
        text: 'Qué hace y qué necesita.',
      },
      {
        title: 'Le damos un plan',
        text: 'Claro y por escrito.',
      },
      {
        title: 'Lo hacemos',
        text: 'Y se lo dejamos funcionando.',
      },
      {
        title: 'Lo cuidamos',
        text: 'Cada mes, para que siga bien.',
      },
    ],
  },
  cta: {
    eyebrow: 'Empecemos',
    title: 'Hablemos de su negocio.',
    text: 'Hablar es gratis. Cuéntenos qué necesita.',
    goContact: 'Ir a contacto',
    writeWhatsApp: 'Escríbanos por WhatsApp',
  },
  services: {
    talk: 'Conversemos',
    soon: 'Próximamente',
    helpsLabel: '¿Cómo le ayuda?',
    includesLabel: '¿Qué incluye?',
    separateLabel: 'Se paga aparte',
    faqLabel: 'Preguntas frecuentes',
    faqTitle: 'Lo que suelen preguntarnos.',
    faq: [
      {
        q: '¿Cómo me van a encontrar en Google y en la IA?',
        a: 'Ayudamos a que Google entienda su página (SEO) y a que la inteligencia artificial, como ChatGPT, encuentre su negocio (GEO). Las dos cosas vienen con su página.',
      },
      {
        q: '¿Cuánto cuesta?',
        a: 'Depende de lo que necesite. Primero hablamos. Luego le enviamos el precio por escrito, con todo lo que se paga aparte. Sin sorpresas.',
      },
      {
        q: '¿Cuánto tarda?',
        a: 'Depende de lo que necesite. Por ejemplo: una página web, un sistema de reservas y tarjetas de lealtad pueden estar listos en 2 a 3 semanas. Le damos las fechas por escrito.',
      },
      {
        q: '¿Puedo empezar con una parte?',
        a: 'Sí. Puede empezar con un solo servicio y sumar otros después.',
      },
      {
        q: '¿Qué necesito tener listo?',
        a: 'Solo cuéntenos de su negocio. Los textos y las fotos los vemos juntos.',
      },
    ],
    items: {
      sitio: {
        name: 'Páginas web',
        summary: 'Una página que explica lo que usted hace, y su negocio en Google Maps.',
        purpose: 'Más gente lo encuentra y le escribe.',
        includes: [
          'Se ve bien en celular y computadora',
          'Su negocio en Google Maps',
          'Un botón para escribirle por WhatsApp',
          'Ayuda para que lo encuentren en Google (SEO) y en la IA (GEO)',
        ],
        separate: [],
      },
      nfc: {
        name: 'Tarjetas NFC',
        summary: 'El cliente acerca el celular a la tarjeta y le deja una reseña en Google.',
        purpose: 'La gente va a los lugares con buenas reseñas. Con más reseñas, más gente lo nota.',
        includes: [
          'Abre directo sus reseñas de Google',
          'Sin instalar una aplicación',
          'Código QR, por si el celular no lee la tarjeta',
          'También puede abrir su menú o su WhatsApp',
        ],
        separate: [],
      },
      lealtad: {
        name: 'Tarjetas de lealtad',
        summary: 'Una tarjeta de sellos que su cliente lleva en el celular.',
        purpose: 'Sus clientes tienen una razón para volver.',
        includes: [
          'Con sus colores y su logo',
          'Para iPhone y Android',
          'Usted decide las reglas y los premios',
          'Un panel para ver cómo va todo',
        ],
        separate: [],
      },
      reservas: {
        name: 'Sistema de reservas',
        summary: 'Sus clientes escogen el día y la hora en internet.',
        purpose: 'Recibe reservas sin contestar el teléfono.',
        includes: [
          'Con sus horarios y servicios',
          'Un enlace para su página, WhatsApp y redes',
          'Un recordatorio para su cliente el día antes',
          'Un panel con las reservas de cada día',
        ],
        separate: [],
      },
      tienda: {
        name: 'Tienda en línea',
        summary: 'Sus productos en internet, listos para comprar (e-commerce).',
        purpose: 'Vende y cobra aunque esté cerrado.',
        includes: [
          'Fotos y precios de sus productos',
          'Pago con tarjeta o SINPE Móvil',
          'Cobro en colones o dólares',
          'Todos los pedidos en un solo lugar',
        ],
        separate: [
          'Lo que cobra el banco o la plataforma de pago por venta',
          'El plan de Shopify, si la tienda va ahí',
          'Fotos o videos nuevos, si hacen falta',
        ],
      },
      marketing: {
        name: 'Marketing',
        summary: 'Videos cortos cada mes para sus redes.',
        purpose: 'Más gente lo conoce y usted no pierde tiempo grabando.',
        includes: ['Videos cortos para sus redes', 'Su perfil de Google al día'],
        separate: [],
      },
    },
  },
  about: {
    founders:
      'Los dos crecimos en el campo y hemos vivido casi toda la vida en Costa Rica. Nos encanta la tecnología y queremos que ayude a más negocios del país.',
    /** Under each portrait. Same order as `site.founders`. */
    founderDetails: [
      [
        'Cofundador',
        'Más de 6 años de experiencia construyendo software',
        'Ingeniero en software, Tecnológico de Costa Rica',
      ],
      [
        'Cofundador',
        '5 años de experiencia en software',
        'Ingeniero en Mecatrónica, Tecnológico de Costa Rica',
        'Estudios en IA y automatización en Múnich, Alemania',
      ],
    ],
    /** Beside each partner's photo, below the founders. Same order as `partners` in `data/team.ts`. */
    partnerDetails: [
      [
        'Socio desarrollador',
        '5+ años de experiencia en empresas medianas y grandes',
        'Estudios en Ciencias de la Computación e Ingeniería de Software, Universidad de Costa Rica',
      ],
    ],
    purposeTitle: 'La tecnología debe hacerle la vida más fácil.',
    purpose: 'Por eso elegimos pocas herramientas, hechas para durar. Usamos inteligencia artificial solo donde de verdad ayuda.',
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
          text: 'La mejor para cada trabajo.',
        },
        {
          title: 'Trabaja en equipo',
          text: 'Estamos a su lado en cada paso.',
        },
      ],
    },
    principlesTitle: 'Lo que puede esperar.',
    principles: [
      {
        title: 'Todo por escrito',
        text: 'Usted sabe qué haremos y cuánto cuesta.',
      },
      {
        title: 'Usted ve cómo va',
        text: 'Le mostramos el trabajo mientras lo hacemos.',
      },
      {
        title: 'Cuidado mensual',
        text: 'Cuidamos y mejoramos su página, cada mes.',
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
      'Cómo atiende hoy: en el local, por WhatsApp o en su página.',
      'Qué quiere primero: que lo encuentren, que le reserven o vender más.',
      'Cómo cobra hoy: SINPE Móvil, tarjeta, transferencia o en el local.',
    ],
    openChat: 'Abrir conversación',
    writeWhatsApp: 'Escríbanos por WhatsApp',
    formTitle: 'Cuéntenos de su negocio',
    formIntro: 'Hola, me gustaría conversar sobre mi negocio.',
    formDescription: 'Le diremos qué le conviene.',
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
    improvePlaceholder: 'Cuéntenos en pocas palabras qué necesita.',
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
