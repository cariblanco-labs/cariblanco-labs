import type { es } from './es';

/**
 * English for businesses and organizations in Costa Rica. Natural, not a calque.
 */
export const en = {
  meta: {
    siteShortDescription: 'Webpages, loyalty cards, reservations, e-commerce, and marketing in Costa Rica',
    siteDescription:
      'We build and look after your business’s website, with a Google profile, loyalty cards, reservations, a store that takes SINPE Móvil, and marketing. For businesses and organizations in Costa Rica. The build is quoted, and third-party costs are billed to you directly.',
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
      lede: 'Services that stand on their own or work together. For companies, businesses, and organizations; every job starts with a conversation and a written scope.',
    },
    nosotros: {
      title: 'About Cariblanco Labs',
      description:
        'Cariblanco Labs looks after websites for businesses in Costa Rica. The work is technical, and it stays in your name. We are not a marketing agency.',
      eyebrow: 'About',
      heading: "We look after your business's website.",
      lede: 'For businesses and organizations in Costa Rica. The site stays in your name.',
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
    title: 'We transform your business for a new era of',
    titleEm: 'artificial intelligence.',
    lede: 'A studio based in Costa Rica, with the mission of delivering modern digital infrastructure to businesses.',
    startConversation: "Let's talk",
    writeWhatsApp: "Let's talk",
  },
  grandSlam: {
    eyebrow: 'Business on autopilot',
    title: 'Get found, booked and chosen again.',
    text: 'We bring your digital presence and customer support into one simple system. We write, configure and connect everything; you only approve.',
    promiseLabel: 'The offer',
    promise: 'A modern digital presence, WhatsApp support with an intelligent assistant and an easier way to collect reviews.',
    outcomesLabel: 'What we solve',
    problems: [
      { problem: 'Customers cannot find you online', solution: 'Modern website + Google Business Profile' },
      { problem: 'Reviews arrive too slowly or not at all', solution: 'NFC tag that opens the Google review form' },
      { problem: 'WhatsApp messages arrive late or get lost', solution: 'WhatsApp Business + 24/7 assistant' },
      { problem: 'Customers do not come back', solution: 'Loyalty card in Apple or Google Wallet' },
      { problem: 'There is no social content', solution: 'Short marketing videos every month' },
      { problem: 'Customers cannot book or buy online', solution: 'Bookings, online store and digital payments' },
    ],
    packageLabel: 'How it adapts',
    packageTitle: 'One core system. Add the modules you need.',
    coreLabel: 'Core',
    core: ['Website', 'WhatsApp Business with an assistant', 'Review NFC tag'],
    modulesLabel: 'Modules',
    modules: [
      { name: 'Restaurants and cafés', text: 'Bookings, loyalty and videos.' },
      { name: 'Hotels', text: 'Bookings, reviews and videos.' },
      { name: 'Clinics', text: 'Appointments and WhatsApp reminders.' },
      { name: 'Gyms', text: 'Memberships and loyalty cards.' },
      { name: 'Shops', text: 'Online store, payments and loyalty.' },
    ],
    setupLabel: 'Launch',
    setupTitle: 'Ready in 14 days.',
    setupText: 'We use one clear structure: initial setup plus monthly care. Care covers the intelligent assistant, hosting and ongoing maintenance.',
  },
  positioning: {
    eyebrow: 'Where we start',
    statement: 'Many businesses serve people on WhatsApp, with a loose catalog and a website that is not current.',
    statementEm: 'We put that in order.',
    p1: 'Hours, contact, and replies tend to live in different places.',
    p2: 'Payment gets settled by hand: a SINPE Móvil transfer and a screenshot in the chat.',
    p3: 'We are not a marketing agency, and we do not run your social media or work with influencers.',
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
      'Reply to customers while you are busy or closed.',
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
    intro: 'We combine human judgment with AI tools to work quickly and closely with you.',
    steps: [
      {
        title: 'Get to know your business',
        text: 'A short call to understand your customers, your offer, and your competition.',
      },
      {
        title: 'Design with AI',
        text: 'We prepare brand and copy proposals in days, not weeks, then refine them with you.',
      },
      {
        title: 'Publish',
        text: 'Your landing page goes live with a domain, form, and WhatsApp connected.',
      },
      {
        title: 'Improve every month',
        text: 'We make changes, add sections, and update content for as long as you subscribe.',
      },
    ],
    closing: 'Tell us what you need; we will prepare the way forward.',
    cta: 'Tell us about your business',
  },
  cta: {
    eyebrow: "Let's begin",
    title: 'The next step is a conversation.',
    text: 'We talk about your operation. If we continue, the proposal is in writing.',
    goContact: 'Go to contact',
    otherContact: 'Other ways to reach us',
    writeWhatsApp: 'Write to us on WhatsApp',
  },
  services: {
    talk: 'Let’s talk about this service',
    includesLabel: 'Includes',
    separateLabel: 'Paid separately, in your name',
    faqLabel: 'Frequently asked questions',
    faqTitle: 'What people usually ask us.',
    faq: [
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
        a: 'Yes. Many clients start with the site and add the store or bookings later. Everything is built to connect.',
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
        summary: 'A clear site on mobile and your business on Google Maps, with hours and contact kept current.',
        purpose: 'So people find you and write to you.',
        support:
          'For companies, businesses, and organizations whose services and hours live in messages or on a loose profile. People who look you up on Google or the map do not reach a current page.',
        includes: [
          'Design and build for mobile and desktop',
          'A verified Google Business Profile: hours, photos, services, and location',
          'A button and form that reach your WhatsApp or email',
          'Local SEO and copy an AI tool can read',
        ],
        separate: ['The .cr or .com domain, registered in your name'],
      },
      lealtad: {
        name: 'Loyalty Cards',
        summary: 'A digital card with your brand, in Apple Wallet or Google Wallet, that your customer carries on their phone.',
        purpose: 'So your customers come back.',
        support:
          'For cafés, restaurants, gyms, and shops that stamp a paper card today, or have no way to reward the people who return.',
        includes: [
          'The card, designed with your brand',
          'Ready for Apple Wallet and Google Wallet',
          'A code or a link to save it on the phone',
          'The rules you set: stamps, visits, or points',
        ],
        separate: [],
      },
      reservas: {
        name: 'Reservation system',
        summary: 'Your customer books online, the appointment lands in your calendar, and the reminder goes out on its own the day before.',
        purpose: 'So people book without waiting for a reply.',
        support:
          'For clinics, restaurants, hotels, and service businesses that take bookings by message or phone today, and write them down by hand.',
        includes: [
          'Online booking with your hours and services',
          'A link to book from your site, WhatsApp, or social media',
          'Every booking in your calendar, such as Google Calendar',
          'An automatic reminder the day before',
        ],
        separate: ['Per-message WhatsApp charges, if reminders go out that way'],
      },
      tienda: {
        name: 'E-commerce',
        summary: 'To sell online and get paid by card or SINPE Móvil.',
        purpose: 'So people can pay you without going through the chat.',
        support:
          'For businesses that take SINPE Móvil today and confirm it with a screenshot, or that handle orders or stock by hand.',
        includes: [
          'An online store or catalog',
          'Card and SINPE Móvil payments, in colones or dollars',
          'Orders that reach you organized',
          'Technical SEO: speed and structured data',
        ],
        separate: [
          'The payment gateway’s commission on each sale',
          'The platform plan, if the store runs on Shopify',
          'New photos or video, if you have no material',
        ],
      },
      marketing: {
        name: 'Marketing',
        summary: 'Short videos every month and an easy way to ask for Google reviews.',
        purpose: 'So people see you and recommend you.',
        support:
          'For businesses that are short on social content, or that lose reviews because nobody follows up.',
        includes: [
          'Short marketing videos every month',
          'An NFC tag that opens the Google review form',
          'Google profile kept current: hours, photos, and services',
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
      'We prefer a few tools, well connected, made to last and for the people who use them every day.',
    /** Tag on each founder portrait until real photos are added. */
    portraitPending: 'Photo coming soon',
    cariblanco: {
      label: 'The name',
      title: 'Why a cariblanco?',
      text: "The cariblanco (white-faced capuchin) is from here: it moves branch to branch through Costa Rica's forests. Three things about it are how we work.",
      traits: [
        {
          title: 'Curious',
          text: 'We ask until we understand how your business works today, before proposing anything.',
        },
        {
          title: 'Uses tools',
          text: 'We pick the right tool for each job, and it stays in your name.',
        },
        {
          title: 'Moves in a troop',
          text: 'We work closely with you and your team, not as a remote job from a distance.',
        },
      ],
    },
    principlesLabel: 'Commitments',
    principlesTitle: 'This is the agreement.',
    principles: [
      {
        title: 'In your name',
        text: 'The domain, the accounts, the code, and the access stay in your name from day one.',
      },
      {
        title: 'Technical work',
        text: 'So people can find you, pay, and get an answer.',
      },
      {
        title: 'Costs in the open',
        text: 'What third parties charge (domain, payment fees, WhatsApp) is billed separately, in your name, with no markup.',
      },
      {
        title: 'Not marketing',
        text: 'We are not an agency, and we do not run your social networks or work with influencers.',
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
      'What you want solved first: being found, being able to sell, or answering after hours.',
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
