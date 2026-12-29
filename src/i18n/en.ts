import type { es } from './es';

/**
 * English for businesses and organizations in Costa Rica. Natural, not a calque.
 */
export const en = {
  meta: {
    siteShortDescription: 'Webpages, loyalty cards, reservations, e-commerce, and marketing in Costa Rica',
    siteDescription:
      'We build and look after your business’s website, with a Google profile, loyalty cards, reservations, a store that takes SINPE Móvil, and marketing. For businesses and organizations in Costa Rica.',
    ogImageAlt: 'Illustration of an online shop in a browser frame: an example of the craft, not a client site.',
    skipToContent: 'Skip to content',
    homeAria: '{name}, home',
    /** Fallback for a founder without a listed title. */
    founderJobTitle: 'Co-founder',
    /** Same order as `site.founders`. */
    founderJobTitles: ['Co-founder · Software engineer', 'Co-founder · Mechatronics engineer'],
    knowsAbout: [
      'Web development',
      'WhatsApp Business integration',
      'E-commerce',
      'Local SEO',
      'Optimization for AI search',
    ],
    servicesCatalogName: 'Cariblanco Labs services',
    whatsappMessage:
      'Hello, Cariblanco Labs. I would like to talk about your services for my business.',
    emailSubject: 'Inquiry from the website',
  },
  footer: {
    write: 'Message us on WhatsApp',
    privacy: 'Privacy',
  },
  nav: {
    primaryLabel: 'Primary',
    menuLabel: 'Menu',
    menuOpen: 'Menu',
    menuClose: 'Close',
    footerLabel: 'Footer',
    breadcrumb: 'Breadcrumb',
    language: 'Language',
    languageEs: 'Español',
    languageEn: 'English',
    home: 'Home',
    letsTalk: "Let's talk",
    /** Header and menu button: goes to the contact page. */
    contactCta: 'Contact',
    newWindow: ' (opens in a new window)',
    items: {
      servicios: {
        label: 'Services',
      },
      nosotros: {
        label: 'About',
        summary: 'Why Cariblanco Labs exists, and how we work with you.',
      },
      contacto: {
        label: 'Contact',
        summary: 'A conversation about your operation.',
      },
    },
  },
  pages: {
    servicios: {
      title: 'Services: webpages, loyalty cards, reservations, e-commerce, and marketing',
      description:
        'Webpages with a Google profile, loyalty cards in Apple or Google Wallet, a reservation system with reminders, e-commerce that takes card and SINPE Móvil, and marketing with short videos and reviews. For companies and organizations in Costa Rica.',
      eyebrow: 'Services',
      heading: 'What we build, connect, and look after.',
      lede: 'On their own or together. Every job starts with a conversation and a written scope.',
    },
    nosotros: {
      title: 'About Cariblanco Labs',
      description:
        'Cariblanco Labs is a boutique, AI-native consultancy based in Costa Rica. A premium service for businesses and organizations.',
      eyebrow: 'About',
      heading: "We look after your business's website.",
      lede: 'A boutique, AI-native consultancy based in Costa Rica.',
      closeTitle: "Let's talk about your business.",
    },
    contacto: {
      title: 'Contact',
      description:
        'Tell us how your operation works. The conversation has no cost and no commitment. If we continue, you receive a written proposal: the scope, the timing, and what is billed separately.',
      eyebrow: 'Contact',
      heading: 'Tell us how your operation works today.',
      lede: 'The conversation has no cost and no commitment. If we continue, you receive a written proposal: the scope, the timing, and what is billed separately.',
    },
  },
  notFound: {
    title: 'Page not found',
    description: 'The page you are looking for does not exist or has moved.',
    eyebrow: 'Page not found',
    heading: 'This address does not exist or has moved.',
    text: 'Our cariblanco has already searched for it from branch to branch. You can go back home, or write to us if you followed a link that should still work.',
    home: 'Back to home',
    contact: 'Contact',
  },
  hero: {
    place: 'Costa Rica',
    /** One sentence in two parts: `titleEm` is the accent, on its own line. */
    title: 'We transform your business for a new era of',
    titleEm: 'artificial intelligence',
    lede: 'An AI-powered digital agency with personal, hands-on service.',
    rootGeo: 'AI SEO',
    startConversation: "Let's talk",
    writeWhatsApp: "Let's talk",
  },
  grandSlam: {
    eyebrow: 'Business on autopilot',
    title: 'Get found, booked and chosen again.',
    /** One sentence: `promiseEm` ends it, in the accent colour. */
    promise: 'Make your investment count and turn it into',
    promiseEm: 'new customers.',
    promiseSub: 'We know what it takes to run a business.',
    points: ['Complete solutions tailored to you', 'Everything in one place, no juggling providers', 'A team close to you'],
    packageTitle: 'One initial phase. Add\u00a0what\u00a0you\u00a0need.',
    /** The initial phase: the website, and the optimization that comes with it. */
    coreLabel: 'Initial phase',
    core: 'A premium, high-\u2060quality website',
    coreOptimizationLabel: 'Optimization included',
    coreOptimization: ['Google Business Profile', 'SEO', 'GEO (generative engine optimization)'],
    /** One short line each: their names come from `services.items`, their drawings from `ServiceSketch`. */
    modules: {
      lealtad: 'Stamps or points in Apple or Google Wallet.',
      reservas: 'Online booking and a reminder the day before.',
      tienda: 'A catalog, with card and SINPE Móvil payments.',
      marketing: 'Short videos every month for your social media.',
    },
    setupLabel: 'Launch',
    setupTitle: 'Initial phase, then monthly care.',
    setupText: 'The monthly plan covers hosting and maintenance.',
  },
  positioning: {
    eyebrow: 'Where we start',
    statement: 'Many businesses serve people on WhatsApp, with a loose catalog and a website that is not current.',
    statementEm: 'We put that in order.',
    p1: 'Hours, contact, and replies tend to live in different places.',
    p2: 'Payment gets settled by hand: a SINPE Móvil transfer and a screenshot in the chat.',
    audienceTitle: 'A few examples',
    audiences: [
      'Businesses and organizations',
      'Shops and stores',
      'Restaurants and cafés',
      'Clinics and practices',
      'Professional services',
      'Workshops and technical trades',
    ],
    outcomesLabel: 'Concrete outcomes',
    outcomes: [
      'Be findable: services, hours, and contact, clear on Google and on your site.',
      'Fewer missed appointments and less manual follow-up.',
      'Get paid online by card or SINPE Móvil, without chasing receipts.',
    ],
  },
  showcase: {
    label: 'On the phone',
    title: 'What your customer sees.',
    text: 'A clear, fast site on the phone: it shows up on Google, explains what you offer, and opens the conversation on WhatsApp.',
    example: 'Example',
    business: 'Clínica Valle Sereno',
    tagline: 'Cosmetic and general dentistry in Escazú.',
    open: 'Open · closes at 6 p.m.',
    servicesLabel: 'Services',
    services: ['Smile design', 'Dental implants', 'Clear aligners'],
    locationLabel: 'Location',
    location: 'Escazú, San José',
    directions: 'Directions',
    hoursLabel: 'Hours',
    hours: 'Monday to Friday, 8 a.m. to 6 p.m.',
    book: 'Book on WhatsApp',
    call: 'Call',
    callouts: [
      'Shows up on Google, with hours kept current',
      'Services, location, and hours, made clear',
      'One tap to message you on WhatsApp',
    ],
  },
  homeProcess: {
    label: 'How we work',
    title: 'From understanding your business to improving it each month.',
    intro: 'Human judgment, with AI tools.',
    steps: [
      {
        title: 'We get to know your business',
        text: 'We listen to how you work, who you serve and what you need.',
      },
      {
        title: 'We shape the proposal with you',
        text: 'Tailored to your business, with a clear scope in writing.',
      },
      {
        title: 'We design and implement',
        text: 'We care for every detail, until everything is up and running.',
      },
      {
        title: 'We maintain and improve monthly',
        text: 'We stay close to you, attentive to what your business needs.',
      },
    ],
  },
  cta: {
    eyebrow: "Let's begin",
    title: 'The next step is a conversation.',
    text: 'We talk about your operation. If we continue, the proposal is in writing.',
    goContact: 'Go to contact',
    writeWhatsApp: 'Write to us on WhatsApp',
  },
  services: {
    talk: 'Let’s talk',
    includesLabel: 'Includes',
    separateLabel: 'Paid separately, in your name',
    faqLabel: 'Frequently asked questions',
    faqTitle: 'What people usually ask us.',
    faq: [
      {
        q: 'What are SEO and GEO?',
        a: 'SEO makes your business show up on Google. GEO (Generative Engine Optimization) does the same with artificial intelligence: ChatGPT or Gemini know about you and have what they need to recommend you. Both come with your website.',
      },
      {
        q: 'How much does it cost?',
        a: 'It depends on the scope. After we talk, we send you a written proposal with the price, the timeline, and what is paid separately. No surprises later.',
      },
      {
        q: 'How long does it take?',
        a: 'That also depends on what is built and what it connects to. The proposal gives the dates in writing, and along the way you see real progress, not mock-ups.',
      },
      {
        q: 'Can I start with one part?',
        a: 'Yes. Many start with the site and add the store or bookings later. Everything is built to connect.',
      },
      {
        q: 'What do I need to have ready?',
        a: 'Nothing technical. Knowing how your business works is enough; we go through the text, photos, and access together.',
      },
      {
        q: 'What if I want to leave one day?',
        a: 'Everything is in your name from day one: domain, accounts, code, and access. You take it all with you, without asking anyone.',
      },
    ],
    items: {
      sitio: {
        name: 'Webpage',
        summary: 'A clear site on mobile and your business kept current on Google Maps.',
        purpose: 'So people find you and write to you.',
        support: 'For companies, businesses, and organizations.',
        includes: [
          'Design for mobile and desktop',
          'A verified Google Business Profile',
          'A button and form to your WhatsApp or email',
          'SEO and GEO: visible on Google and to AI',
        ],
        separate: ['The .cr or .com domain'],
      },
      lealtad: {
        name: 'Loyalty Cards',
        summary: 'A digital card with your brand, on your customer’s phone.',
        purpose: 'So your customers come back.',
        support: 'For cafés, restaurants, gyms, and shops.',
        includes: [
          'The card, designed with your brand',
          'Ready for Apple Wallet and Google Wallet',
          'A code or link to save it',
          'Your rules: stamps, visits, or points',
        ],
        separate: [],
      },
      reservas: {
        name: 'Reservation system',
        summary: 'Your customer books online and it lands in your calendar.',
        purpose: 'So people book without waiting for a reply.',
        support: 'For clinics, restaurants, hotels, and services.',
        includes: [
          'Online booking with your hours and services',
          'A link for your site, WhatsApp, and social media',
          'Connected to your calendar, such as Google Calendar',
          'An automatic reminder the day before',
        ],
        separate: ['WhatsApp’s per-message charges, if you use it'],
      },
      tienda: {
        name: 'E-commerce',
        summary: 'To sell online and get paid by card or SINPE Móvil.',
        purpose: 'So people can pay you without going through the chat.',
        support: 'For shops that take payments or orders by hand.',
        includes: [
          'An online store or catalog',
          'Payments in colones or dollars',
          'Organized orders',
          'Technical SEO and speed',
        ],
        separate: [
          'The gateway’s commission on each sale',
          'The Shopify plan, if the store runs there',
          'New photos or video, if needed',
        ],
      },
      marketing: {
        name: 'Marketing',
        summary: 'Short videos every month and an easy way to ask for Google reviews.',
        purpose: 'So people see you and recommend you.',
        support: 'For businesses with no time for social media or reviews.',
        includes: [
          'Short videos for your social media',
          'An NFC tag to ask for reviews',
          'A Google profile kept current',
        ],
        separate: [],
      },
    },
  },
  about: {
    statementTitle: 'Work done closely.',
    origin: 'Cariblanco Labs was founded by {name}, engineers who graduated from the Tecnológico de Costa Rica.',
    and: 'and',
    statement: 'We talk, we put the scope in writing, and you see real progress.',
    statementMore:
      'A few tools, well connected and made to last.',
    cariblanco: {
      label: 'The name',
      title: 'Why a cariblanco?',
      text: "The cariblanco, a white-faced capuchin, is from Costa Rica's forests. We work the way it does.",
      traits: [
        {
          title: 'Curious',
          text: 'We ask until we understand your business.',
        },
        {
          title: 'Uses tools',
          text: 'The right one for each job.',
        },
        {
          title: 'Moves in a troop',
          text: 'We work closely with you and your team.',
        },
      ],
    },
    principlesLabel: 'Commitments',
    principlesTitle: 'This is the agreement.',
    principles: [
      {
        title: 'Technical work',
        text: 'So people can find you, book, and pay.',
      },
      {
        title: 'Monthly care',
        text: 'Hosting and maintenance included, month after month.',
      },
      {
        title: 'Focused marketing',
        text: 'Short videos and Google reviews. No influencers.',
      },
    ],
  },
  contact: {
    methodsTitle: 'Ways to reach us',
    email: 'Email',
    hours: 'Hours',
    hoursValue: null as string | null,
    prepareTitle: 'What helps to have ready',
    prepareItems: [
      'How you serve people today: website, WhatsApp, appointments, or orders.',
      'What you want solved first: being found, taking bookings, or being able to sell.',
      'How you take payment today: SINPE Móvil, card, bank transfer, or in person.',
    ],
    openChat: 'Open a conversation',
    writeWhatsApp: 'Write to us on WhatsApp',
    formTitle: 'Tell us about your business',
    formIntro: 'Hello, I would like to talk about my business.',
    formDescription: 'We will reply with a clear recommendation.',
    nameLabel: 'Name',
    contactLabel: 'WhatsApp or email',
    businessTypeLabel: 'Type of business',
    businessTypePlaceholder: 'Choose an option',
    businessTypes: ['Restaurant', 'Clinic or practice', 'Independent professional', 'Shop', 'Other'],
    interestLabel: 'What are you interested in?',
    interestPlaceholder: 'Choose an option',
    /** Last option, after the services. */
    interestUnsure: 'Not sure yet',
    improveLabel: 'What would you like to improve?',
    improvePlaceholder: 'Briefly tell us what you want to solve.',
    hint: 'Submitting opens WhatsApp with your answers. This site does not store your data.',
    submit: 'Send on WhatsApp',
  },
  privacy: {
    title: 'Privacy policy',
    description:
      'What data Cariblanco Labs uses, what for, and how it is removed: this website and Monkey, the internal assistant that works with the company’s Google account.',
    eyebrow: 'Privacy',
    heading: 'Privacy policy',
    lede: 'What data we use, what for, and how you can remove access.',
    updated: 'Updated December 2026.',
    whoTitle: 'Who we are',
    who: 'Cariblanco Labs is a Costa Rica studio that builds and looks after websites for businesses and organizations. It is run by its two founders.',
    legalNameLabel: 'Legal name',
    siteTitle: 'This website',
    site: 'This website has no accounts and does not store contact-form data. When you submit the form, your answers are put into a message and opened in WhatsApp; this site does not receive or keep them. Your browser only keeps the language you chose so it can show you the same one next time.',
    monkeyTitle: 'Monkey, our internal assistant',
    monkey: [
      'Monkey is an assistant used only by the founders. It does not serve clients or the public.',
      'With our permission, Monkey signs in to the company’s own Google account through Google’s API, with access to Gmail, Calendar, Drive, Docs, Sheets and Contacts. It uses this to help us with the company’s email, calendar and files. It does not sign in to anyone else’s account.',
    ],
    useTitle: 'How we use this data',
    use: [
      'Only to help the founders with the company’s email, calendar and files.',
      'We do not sell it or share it with third parties.',
      'We do not use it to train artificial intelligence models.',
      'It is stored on our own server.',
      'To read and draft, Monkey sends the text each task needs to an AI model through OpenRouter, set to zero data retention: the provider does not keep that text or use it for training.',
    ],
    revokeTitle: 'How to remove access',
    revoke: 'Access can be removed at any time from the Google account, under Third-party connections:',
    googleTitle: 'Data from Google APIs',
    googleBefore: 'Use and transfer to any other app of information received from Google APIs will adhere to the ',
    googleLink: 'Google API Services User Data Policy',
    googleAfter: ', including the Limited Use requirements.',
    /** TODO(business): confirm the Ley 8968 wording, or leave null to hide. */
    lawNote: null as string | null,
    contactTitle: 'Contact',
    contact: 'For questions about this policy, or to ask us to delete any data, write to',
  },
} satisfies typeof es;
