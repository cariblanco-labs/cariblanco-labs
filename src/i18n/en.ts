import type { es } from './es';

/**
 * English for businesses and organizations in Costa Rica. Natural, not a calque.
 */
export const en = {
  meta: {
    siteShortDescription: 'Websites, NFC cards, and bookings in Costa Rica',
    siteDescription:
      'We make and look after your business’s website. Also NFC cards, loyalty cards, bookings, and videos. Coming soon: an online store that takes SINPE Móvil. For businesses in Costa Rica.',
    ogImageAlt: 'Illustration of an online shop in a browser frame: an example of the craft, not a client site.',
    skipToContent: 'Skip to content',
    homeAria: '{name}, home',
    /** Fallback for a founder without a listed title. */
    founderJobTitle: 'Co-founder',
    /** Same order as `site.founders`. */
    founderJobTitles: ['Co-founder · Software engineer', 'Co-founder · Mechatronics engineer'],
    knowsAbout: [
      'Web development',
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
        summary: 'Who we are and how we work with you.',
      },
      contacto: {
        label: 'Contact',
        summary: 'Let’s talk about your business.',
      },
    },
  },
  pages: {
    servicios: {
      title: 'Services: websites, NFC, loyalty, bookings, store, and marketing',
      description:
        'Websites, NFC cards, loyalty cards, bookings, and marketing for businesses in Costa Rica. Coming soon: online stores with SINPE Móvil.',
      eyebrow: 'Services',
      heading: 'What we do for your business.',
      lede: 'Pick one or several. You know from the start what you get and what it costs.',
    },
    nosotros: {
      title: 'About Cariblanco Labs',
      description:
        'Cariblanco Labs is a digital studio based in Costa Rica, founded by Erick Alpízar Prendas and Ernesto Pocasangre.',
      eyebrow: 'About',
      heading: 'We help businesses in Costa Rica grow online.',
      lede: 'We work with businesses of every kind, big and small.',
      closeTitle: "Let's talk about your business.",
    },
    contacto: {
      title: 'Contact',
      description:
        'Tell us about your business. Talking to us is free. If you like the idea, we write down what we will do, what it costs, and when it will be ready.',
      eyebrow: 'Contact',
      heading: 'Tell us about your business.',
      lede: 'Talking to us is free. If you like the idea, we write down what we will do, what it costs, and when it will be ready.',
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
    title: 'Your business, ready for the',
    titleEm: 'age of artificial intelligence.',
    lede: 'We help more people discover your business. And we give you tools that make everyday work easier.',
    rootGeo: 'Google and AI',
    startConversation: "Let's talk",
    writeWhatsApp: "Let's talk",
  },
  clients: {
    title: 'Trusted by',
    pause: 'Pause the moving logos',
  },
  grandSlam: {
    eyebrow: 'Your digital co-pilot',
    title: 'You decide where to go. We help you get there.',
    /** One sentence: `promiseEm` ends it, in the accent colour. */
    promise: 'Fewer worries. More time for',
    promiseEm: 'your customers.',
    promiseSub: 'We know what it takes to run a business.',
    points: ['Made to fit your business', 'One team for everything', 'People close to you'],
    packageTitle: 'Start with your website. Add\u00a0what\u00a0you\u00a0need.',
    /** The services come in two groups, one per promise. */
    groups: {
      known: 'More people know you',
      easier: 'Your work gets easier',
    },
    /** One short line each: their names come from `services.items`, their drawings from `ServiceSketch`. */
    modules: {
      sitio: 'Beautiful, fast, and easy to find on Google (SEO) and with AI (GEO).',
      nfc: 'One tap with the phone and they leave a review.',
      lealtad: 'Your customers collect stamps and win rewards.',
      reservas: 'Your customers book on their own, at any hour.',
      tienda: 'Sell and get paid by card or SINPE Móvil.',
      marketing: 'Short videos every month for your social media.',
    },
    setupLabel: 'Launch',
    setupTitle: 'Make your business stand out and work better.',
    setupText: 'More people know you, and you have fewer tasks to deal with. Every month we look after and improve what we do for you.',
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
  homeFounders: {
    title: 'Meet the founders',
    intro: 'We grew up in the countryside, we are passionate about technology, and we know the country’s digital infrastructure has plenty of room to grow.',
    /** One line each, same order as `site.founders`. */
    lines: [
      'A standout student at the Tecnológico de Costa Rica.',
      'A standout student at the Tec, with a year at the Technical University of Munich.',
    ],
    more: 'Our story',
  },
  homeProcess: {
    label: 'How we work',
    title: 'Your business, step by step.',
    /** On the drawn screens, one per step. */
    mocks: ['Notes', 'Your plan', 'Preview', 'Every month'],
    steps: [
      {
        title: 'We get to know your business',
        text: 'What you do and what you need.',
      },
      {
        title: 'We give you a plan',
        text: 'Clear and in writing.',
      },
      {
        title: 'We make it',
        text: 'And leave it up and running.',
      },
      {
        title: 'We look after it',
        text: 'Every month, so it keeps working well.',
      },
    ],
  },
  cta: {
    eyebrow: "Let's begin",
    title: 'Let’s talk about your business.',
    text: 'Talking is free. Tell us what you need.',
    goContact: 'Go to contact',
    writeWhatsApp: 'Write to us on WhatsApp',
  },
  services: {
    talk: 'Let’s talk',
    soon: 'Coming soon',
    helpsLabel: 'How does it help you?',
    includesLabel: 'What’s included?',
    separateLabel: 'Paid separately',
    faqLabel: 'Frequently asked questions',
    faqTitle: 'What people usually ask us.',
    faq: [
      {
        q: 'How will people find me on Google and with AI?',
        a: 'We help Google understand your website (SEO) and artificial intelligence, like ChatGPT, find your business (GEO). Both come with your website.',
      },
      {
        q: 'How much does it cost?',
        a: 'It depends on what you need. First we talk. Then we send you the price in writing, with everything that is paid separately. No surprises.',
      },
      {
        q: 'How long does it take?',
        a: 'It depends on what you need. For example: a website, a booking system and loyalty cards can be ready in 2 to 3 weeks. We give you the dates in writing.',
      },
      {
        q: 'Can I start with one part?',
        a: 'Yes. You can start with one service and add others later.',
      },
      {
        q: 'What do I need to have ready?',
        a: 'Just tell us about your business. We work on the text and photos together.',
      },
    ],
    items: {
      sitio: {
        name: 'Websites',
        summary: 'A website that explains what you do, and your business on Google Maps.',
        purpose: 'More people find you and write to you.',
        includes: [
          'Looks good on phones and computers',
          'Your business on Google Maps',
          'A button to message you on WhatsApp',
          'Help being found on Google (SEO) and by AI (GEO)',
        ],
        separate: [],
      },
      nfc: {
        name: 'NFC cards',
        summary: 'Customers hold their phone near the card and leave you a Google review.',
        purpose: 'People go to places with good reviews. With more reviews, more people notice you.',
        includes: [
          'Opens your Google reviews directly',
          'No app to install',
          'A QR code, in case the phone cannot read the card',
          'It can also open your menu or your WhatsApp',
        ],
        separate: [],
      },
      lealtad: {
        name: 'Loyalty cards',
        summary: 'A stamp card your customers carry on their phone.',
        purpose: 'Your customers have a reason to come back.',
        includes: [
          'With your colors and your logo',
          'For iPhone and Android',
          'You choose the rules and the rewards',
          'A dashboard to see how it is all going',
        ],
        separate: [],
      },
      reservas: {
        name: 'Booking system',
        summary: 'Your customers pick the day and time online.',
        purpose: 'You get bookings without answering the phone.',
        includes: [
          'With your hours and services',
          'A link for your website, WhatsApp, and social media',
          'A reminder for your customer the day before',
          'A dashboard with the bookings for each day',
        ],
        separate: [],
      },
      tienda: {
        name: 'Online store',
        summary: 'Your products online, ready to buy (e-commerce).',
        purpose: 'You sell and get paid even when you are closed.',
        includes: [
          'Photos and prices of your products',
          'Payment by card or SINPE Móvil',
          'Get paid in colones or dollars',
          'All your orders in one place',
        ],
        separate: [
          'What the bank or payment platform charges per sale',
          'The Shopify plan, if the store runs there',
          'New photos or videos, if needed',
        ],
      },
      marketing: {
        name: 'Marketing',
        summary: 'Short videos every month for your social media.',
        purpose: 'More people know you, and you spend no time filming.',
        includes: ['Short videos for your social media', 'Your Google profile kept up to date'],
        separate: [],
      },
    },
  },
  about: {
    founders:
      'We both grew up in the countryside and have lived in Costa Rica most of our lives. We love technology and want it to help more businesses in the country.',
    founderDetails: [
      [
        'Co-founder',
        '6+ years of experience building software',
        'Software engineer, Tecnológico de Costa Rica',
      ],
      [
        'Co-founder',
        '5 years of experience in software',
        'Mechatronics engineer, Tecnológico de Costa Rica',
        'Studies in AI and automation in Munich, Germany',
      ],
    ],
    partnerDetails: [
      [
        'Developer partner',
        '5+ years of experience at medium and large companies',
        'Studied Computer Science and Software Engineering, Universidad de Costa Rica',
      ],
    ],
    purposeTitle: 'Technology should make your life easier.',
    purpose: 'That is why we choose a few tools, made to last. We use artificial intelligence only where it truly helps.',
    statements: [
      {
        title: 'Vision',
        text: 'A Costa Rica where businesses, from the countryside to the city, have simple, elegant and reliable digital tools within reach.',
      },
      {
        title: 'Mission',
        text: 'We are a digital studio that prepares and supports businesses to become visible, adapt and stand out in the new era of artificial intelligence.',
      },
    ],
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
          title: 'Works as a team',
          text: 'We are by your side at every step.',
        },
      ],
    },
    principlesTitle: 'What you can expect.',
    principles: [
      {
        title: 'Everything in writing',
        text: 'You know what we will do and what it costs.',
      },
      {
        title: 'You see how it is going',
        text: 'We show you the work while we do it.',
      },
      {
        title: 'Monthly care',
        text: 'We look after and improve your website, every month.',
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
      'How you serve people today: in person, on WhatsApp, or on your website.',
      'What you want first: being found, taking bookings, or selling more.',
      'How you take payment today: SINPE Móvil, card, bank transfer, or in person.',
    ],
    openChat: 'Open a conversation',
    writeWhatsApp: 'Write to us on WhatsApp',
    formTitle: 'Tell us about your business',
    formIntro: 'Hello, I would like to talk about my business.',
    formDescription: 'We will tell you what suits you best.',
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
    improvePlaceholder: 'Tell us in a few words what you need.',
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
