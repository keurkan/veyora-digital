export type Locale = 'en' | 'fr' | 'es';

export type InquiryNeedId =
  | 'website'
  | 'booking'
  | 'catalog'
  | 'platform'
  | 'optimization'
  | 'custom';

export type InquiryCategoryId =
  | 'hospitality'
  | 'restaurant'
  | 'beauty'
  | 'healthcare'
  | 'realestate'
  | 'automotive'
  | 'education'
  | 'other';

export type InquiryBudgetId =
  | 'under-3k'
  | '3k-6k'
  | '6k-10k'
  | '10k-20k'
  | 'above-20k'
  | 'unsure';

export interface ServiceItemCopy {
  id: string;
  number: string;
  title: string;
  description: string;
  includesLabel: string;
  features: string[];
  ctaLabel: string;
  linkedNeed: InquiryNeedId;
  specimenTag: string;
}

export interface IndustryItemCopy {
  number: string;
  title: string;
  need: string;
  image: string;
  linkedCategory: InquiryCategoryId;
}

export interface ProjectCaseStudyCopy {
  id: 'bombay' | 'kasir' | 'concepts';
  number: string;
  title: string;
  category: string;
  typeBadge: string;
  isClientWork: boolean;
  statusLabel: string;
  statusValue: string;
  liveUrl?: string;
  description: string;
  contextTitle: string;
  contextBody: string;
  directionTitle: string;
  directionBody: string;
  deliverablesTitle: string;
  deliverables: string[];
  honestyNote: string;
  viewCaseStudyLabel: string;
  visitLiveLabel?: string;
  inquireSimilarLabel: string;
}

export interface TranslationSchema {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    home: string;
    services: string;
    work: string;
    about: string;
    contact: string;
    startProject: string;
    openMenuAria: string;
    closeMenuAria: string;
    languageLabel: string;
    mobileTagline: string;
  };
  hero: {
    eyebrow: string;
    headlinePre: string;
    headlineGold: string;
    headlineMid: string;
    headlineEnd: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    scrollIndicator: string;
    locationIndicator: string;
    coreMessage: string;
  };
  intro: {
    eyebrow: string;
    headline: string;
    lead: string;
    supporting: string;
    pillars: Array<{
      number: string;
      title: string;
      text: string;
    }>;
  };
  services: {
    eyebrow: string;
    headline: string;
    intro: string;
    items: ServiceItemCopy[];
  };
  industries: {
    eyebrow: string;
    headline: string;
    intro: string;
    items: IndustryItemCopy[];
  };
  work: {
    eyebrow: string;
    headline: string;
    intro: string;
    filterAll: string;
    filterClient: string;
    filterConcepts: string;
    transparencyNote: string;
    closeModalLabel: string;
    projects: ProjectCaseStudyCopy[];
  };
  approach: {
    eyebrow: string;
    headline: string;
    intro: string;
    steps: Array<{
      number: string;
      title: string;
      description: string;
      focusTag: string;
    }>;
  };
  whyVeyora: {
    eyebrow: string;
    headline: string;
    statement: string;
    items: Array<{
      number: string;
      title: string;
      description: string;
    }>;
  };
  founder: {
    eyebrow: string;
    headline: string;
    name: string;
    role: string;
    paragraphs: string[];
    placeholderCaption: string;
    locationValue: string;
  };
  expectations: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    note: string;
    items: Array<{
      number: string;
      title: string;
      detail: string;
    }>;
  };
  contact: {
    eyebrow: string;
    headline: string;
    supporting: string;
    directTitle: string;
    whatsappCta: string;
    whatsappSub: string;
    whatsappPrefill: string;
    emailLabel: string;
    locationLabel: string;
    locationValue: string;
    responseNote: string;
    stepLabel: string;
    ofLabel: string;
    steps: {
      step1Title: string;
      step2Title: string;
      step3Title: string;
      step4Title: string;
      step5Title: string;
    };
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      businessLabel: string;
      businessPlaceholder: string;
      emailLabel: string;
      emailHint: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phoneHint: string;
      phonePlaceholder: string;
      categoryLegend: string;
      needsLegend: string;
      needsHint: string;
      budgetLegend: string;
      messageLabel: string;
      messageHint: string;
      messagePlaceholder: string;
      privacyLabelPre: string;
      privacyLinkText: string;
      privacyLabelPost: string;
    };
    categories: Record<InquiryCategoryId, string>;
    needs: Record<InquiryNeedId, string>;
    budgets: Record<InquiryBudgetId, string>;
    buttons: {
      next: string;
      back: string;
      submit: string;
      submitting: string;
      newInquiry: string;
      sendViaWhatsappFallback: string;
      sendViaEmailFallback: string;
    };
    errors: {
      name: string;
      businessName: string;
      email: string;
      phone: string;
      category: string;
      needs: string;
      budget: string;
      message: string;
      privacyConsent: string;
      submissionFailedTitle: string;
      submissionFailedBody: string;
      rateLimitedBody: string;
    };
    success: {
      badge: string;
      title: string;
      body: string;
      referenceLabel: string;
      directWhatsappFollowup: string;
    };
  };
  finalCta: {
    eyebrow: string;
    headline: string;
    supporting: string;
    button: string;
  };
  footer: {
    tagline: string;
    navHeading: string;
    servicesHeading: string;
    contactHeading: string;
    socialHeading: string;
    legalHeading: string;
    location: string;
    whatsappDirect: string;
    socialSoon: string;
    socialUnconfiguredHint: string;
    servicesList: Array<{ label: string; need: InquiryNeedId }>;
    privacyPolicy: string;
    termsConditions: string;
    backToTop: string;
    copyright: string;
  };
  whatsappFloat: {
    ariaLabel: string;
    tooltip: string;
    prefillMessage: string;
  };
  legal: {
    backToStudio: string;
    lastUpdatedLabel: string;
    lastUpdatedDate: string;
    privacy: {
      title: string;
      intro: string;
      sections: Array<{ heading: string; body: string }>;
    };
    terms: {
      title: string;
      intro: string;
      sections: Array<{ heading: string; body: string }>;
    };
  };
}

export const TRANSLATIONS: Record<Locale, TranslationSchema> = {
  en: {
    meta: {
      title: 'VEYORA DIGITAL — Independent Digital Studio · Morocco / Worldwide',
      description:
        'VEYORA DIGITAL transforms business ideas into powerful digital experiences. Premium website development, booking experiences, digital strategy, and custom solutions.',
    },
    nav: {
      home: 'Home',
      services: 'Services',
      work: 'Work',
      about: 'About',
      contact: 'Contact',
      startProject: 'START A PROJECT',
      openMenuAria: 'Open navigation menu',
      closeMenuAria: 'Close navigation menu',
      languageLabel: 'Select language',
      mobileTagline: 'Independent digital studio · Morocco / Worldwide',
    },
    hero: {
      eyebrow: 'INDEPENDENT DIGITAL STUDIO · MOROCCO / WORLDWIDE',
      headlinePre: 'WE CREATE ',
      headlineGold: 'DIGITAL',
      headlineMid: ' EXPERIENCES THAT MOVE BUSINESSES ',
      headlineEnd: 'FORWARD.',
      subheadline:
        'We design and develop premium digital experiences that help ambitious businesses strengthen their presence, connect with customers and grow with confidence.',
      primaryCta: 'START A PROJECT',
      secondaryCta: 'EXPLORE OUR WORK',
      scrollIndicator: 'SCROLL TO DISCOVER',
      locationIndicator: 'BASED IN MOROCCO · AVAILABLE WORLDWIDE',
      coreMessage: 'VEYORA DIGITAL transforms business ideas into powerful digital experiences.',
    },
    intro: {
      eyebrow: '01 · THE STUDIO STATEMENT',
      headline: 'YOUR BUSINESS DESERVES MORE THAN AN ONLINE PRESENCE.',
      lead: 'It deserves a digital experience that communicates its value, earns trust and makes every interaction count.',
      supporting:
        'VEYORA DIGITAL combines clear digital strategy, refined art direction and modern engineering to build purposeful platforms around real operational and commercial needs — never generic templates.',
      pillars: [
        {
          number: '01',
          title: 'Strategic Clarity',
          text: 'Structuring every page, offer and customer touchpoint around how real buyers decide and act.',
        },
        {
          number: '02',
          title: 'Art-Directed Craft',
          text: 'Editorial typography, measured composition and distinctive visual restraint tailored to your brand.',
        },
        {
          number: '03',
          title: 'Functional Precision',
          text: 'Fast, multilingual, mobile-first execution integrated cleanly with bookings, catalogs and WhatsApp workflows.',
        },
      ],
    },
    services: {
      eyebrow: 'WHAT WE DO',
      headline: "BUILT AROUND YOUR BUSINESS. DESIGNED FOR WHAT'S NEXT.",
      intro:
        'Four focused disciplines engineered to elevate brand perception, simplify customer journeys and turn digital touchpoints into measurable business value.',
      items: [
        {
          id: 'service-web',
          number: '01',
          title: 'WEBSITE DESIGN & DEVELOPMENT',
          description:
            'Digital identities brought to life through modern, responsive and carefully designed websites.',
          includesLabel: 'CAPABILITIES & DELIVERABLES',
          features: [
            'Corporate websites',
            'Business websites',
            'Hospitality websites',
            'Restaurant websites',
            'Landing pages',
            'Multilingual experiences',
            'SEO-ready architecture',
          ],
          ctaLabel: 'INQUIRE ABOUT WEBSITE DEVELOPMENT',
          linkedNeed: 'website',
          specimenTag: 'ARCHITECTURE · EDITORIAL UI · MULTILINGUAL',
        },
        {
          id: 'service-booking',
          number: '02',
          title: 'BOOKING & RESERVATION EXPERIENCES',
          description:
            'Make it easier for customers to discover your services, request availability and book with confidence.',
          includesLabel: 'CAPABILITIES & DELIVERABLES',
          features: [
            'Appointment booking',
            'Hotel and riad reservation experiences',
            'Restaurant reservation requests',
            'Service selection',
            'WhatsApp booking integrations',
            'Booking request workflows',
          ],
          ctaLabel: 'EXPLORE A BOOKING EXPERIENCE',
          linkedNeed: 'booking',
          specimenTag: 'RESERVATION FLOW · AVAILABILITY · WHATSAPP',
        },
        {
          id: 'service-digital',
          number: '03',
          title: 'DIGITAL BUSINESS EXPERIENCES',
          description:
            'Connect your services, products and customers through thoughtful digital interactions.',
          includesLabel: 'CAPABILITIES & DELIVERABLES',
          features: [
            'Interactive digital menus',
            'QR code experiences',
            'Digital catalogs',
            'Service presentations',
            'Product showcases',
            'Customer enquiry experiences',
          ],
          ctaLabel: 'DISCUSS INTERACTIVE EXPERIENCES',
          linkedNeed: 'catalog',
          specimenTag: 'INTERACTIVE MENUS · QR · DIGITAL CATALOGS',
        },
        {
          id: 'service-custom',
          number: '04',
          title: 'CUSTOM DIGITAL SOLUTIONS',
          description:
            'Purpose-built digital tools designed to solve specific business challenges.',
          includesLabel: 'CAPABILITIES & DELIVERABLES',
          features: [
            'Custom platforms',
            'Interactive interfaces',
            'Business workflows',
            'Tailored customer journeys',
            'Digital optimization',
            'Ongoing improvements',
          ],
          ctaLabel: 'SCOPE A CUSTOM SOLUTION',
          linkedNeed: 'custom',
          specimenTag: 'BESPOKE PLATFORMS · WORKFLOWS · EVOLUTION',
        },
      ],
    },
    industries: {
      eyebrow: 'SECTORS & VERTICALS',
      headline: 'WE UNDERSTAND DIFFERENT BUSINESSES HAVE DIFFERENT NEEDS.',
      intro:
        'Every industry has its own operational rhythm and customer decision journey. We shape each digital platform around the exact friction point your business needs to solve.',
      items: [
        {
          number: '01',
          title: 'Hospitality & Tourism',
          need: 'Hotels, riads and travel curators need effortless room discovery and direct reservation journeys.',
          image: '/images/ind-hospitality.jpg',
          linkedCategory: 'hospitality',
        },
        {
          number: '02',
          title: 'Restaurants & Food',
          need: 'Restaurants and cafés need atmospheric storytelling, tactile digital menus and instant table booking access.',
          image: '/images/ind-restaurant.jpg',
          linkedCategory: 'restaurant',
        },
        {
          number: '03',
          title: 'Beauty & Wellness',
          need: 'Salons, spas and modern barbershops need clear treatment presentation and simplified appointment requests.',
          image: '/images/ind-beauty.jpg',
          linkedCategory: 'beauty',
        },
        {
          number: '04',
          title: 'Healthcare',
          need: 'Private clinics and practitioners need reassuring service clarity and structured appointment enquiries.',
          image: '/images/ind-healthcare.jpg',
          linkedCategory: 'healthcare',
        },
        {
          number: '05',
          title: 'Real Estate',
          need: 'Agencies and developers need organized property discovery with qualified buyer inquiry flows.',
          image: '/images/ind-realestate.jpg',
          linkedCategory: 'realestate',
        },
        {
          number: '06',
          title: 'Automotive & Mobility',
          need: 'Car rental fleets and mobility providers need transparent vehicle catalogs and rapid availability requests.',
          image: '/images/ind-automotive.jpg',
          linkedCategory: 'automotive',
        },
        {
          number: '07',
          title: 'Education & Training',
          need: 'Academies and training institutes need structured program showcases and seamless enrollment pathways.',
          image: '/images/ind-education.jpg',
          linkedCategory: 'education',
        },
        {
          number: '08',
          title: 'Professional Services',
          need: 'Advisory firms and studios need authoritative positioning that builds immediate credibility with decision-makers.',
          image: '/images/ind-professional.jpg',
          linkedCategory: 'other',
        },
      ],
    },
    work: {
      eyebrow: 'PORTFOLIO',
      headline: 'SELECTED WORK & DIGITAL EXPERIENCES.',
      intro:
        'A curated presentation of live client work and studio-initiated digital concepts — presented transparently with real scope, purposeful craft and desktop + mobile execution.',
      filterAll: 'All Work (03)',
      filterClient: 'Live Client Work (01)',
      filterConcepts: 'Studio Concepts (02)',
      transparencyNote:
        'Client projects and studio design concepts are explicitly labeled so you always see an honest picture of our work.',
      closeModalLabel: 'Close project overview',
      projects: [
        {
          id: 'bombay',
          number: '01',
          title: 'BOMBAY MARRAKECH',
          category: 'Restaurant Digital Experience',
          typeBadge: 'CLIENT PROJECT · LIVE',
          isClientWork: true,
          statusLabel: 'Status',
          statusValue: 'Live Production Website',
          liveUrl: 'https://bombay-marrakech-table-stories.lovable.app',
          description:
            "A digital restaurant experience designed to bring together the restaurant's identity, atmosphere, menu and customer journey.",
          contextTitle: 'Project Context',
          contextBody:
            'Located on Rue Ibn Zaidoun in Guéliz, Marrakech, Bombay Marrakech needed a refined digital flagship capable of conveying its authentic Indian culinary heritage, tandoor atmosphere, and extensive menu on both desktop and mobile.',
          directionTitle: 'Digital Direction',
          directionBody:
            'We paired a warm spiced burgundy and ivory palette with editorial food photography, structured interactive menu filtering across 16+ culinary categories in MAD, chef storytelling, and a friction-free table reservation flow connected directly to phone and WhatsApp.',
          deliverablesTitle: 'Key Capabilities Delivered',
          deliverables: [
            'Brand-aligned responsive restaurant architecture (Desktop & Mobile)',
            'Interactive multi-category digital menu with dish photography & MAD pricing',
            'Culinary heritage & chef story narrative sections',
            'Table reservation request workflow integrated with WhatsApp & direct call',
            'Location, opening hours & guest review integration for Guéliz, Marrakech',
          ],
          honestyNote:
            'Verified live client production deployment. Explore the live digital experience directly via the link below.',
          viewCaseStudyLabel: 'VIEW CASE STUDY',
          visitLiveLabel: 'VISIT LIVE SITE',
          inquireSimilarLabel: 'START A SIMILAR RESTAURANT PROJECT',
        },
        {
          id: 'kasir',
          number: '02',
          title: 'KASIR BARBER',
          category: 'Barbershop Digital Experience',
          typeBadge: 'STUDIO CONCEPT',
          isClientWork: false,
          statusLabel: 'Status',
          statusValue: 'Design & Product Concept (Not a live client deployment)',
          description:
            'A digital experience concept for a modern barbershop, designed to showcase services and simplify appointment requests through WhatsApp.',
          contextTitle: 'Concept Objective',
          contextBody:
            'Modern grooming studios often lose bookings inside unstructured social DMs. Kasir Barber explores how an independent barbershop can project architectural masculinity while turning mobile visitors into structured appointment requests in under 30 seconds.',
          directionTitle: 'Interface & Journey Exploration',
          directionBody:
            'Built around deep forest slate, brushed brass typography, transparent service durations and pricing, and a pre-structured WhatsApp booking composer that lets clients select their ritual and preferred time window effortlessly.',
          deliverablesTitle: 'Explored Experience Modules',
          deliverables: [
            'Editorial grooming service menu with clear durations and transparent tiers',
            'Mobile-first one-hand service selector designed for rapid repeat booking',
            'Structured WhatsApp appointment request payload generator',
            'Studio atmosphere, barber craft showcase and hours overview',
          ],
          honestyNote:
            'Studio-authored design and UX concept created by VEYORA DIGITAL to demonstrate our approach to beauty, grooming, and appointment-led businesses.',
          viewCaseStudyLabel: 'EXPLORE CONCEPT DETAILS',
          inquireSimilarLabel: 'BUILD A BOOKING EXPERIENCE LIKE THIS',
        },
        {
          id: 'concepts',
          number: '03',
          title: 'VEYORA DIGITAL — EXPERIMENTAL CONCEPTS',
          category: 'Creative Digital Exploration',
          typeBadge: 'STUDIO EXPLORATION',
          isClientWork: false,
          statusLabel: 'Status',
          statusValue: 'Ongoing Studio R&D Explorations',
          description:
            'A selection of digital interface concepts and experiments exploring modern business experiences.',
          contextTitle: 'Why We Explore',
          contextBody:
            'Alongside client commissions, VEYORA DIGITAL continuously prototypes interaction patterns for high-touch industries — testing cleaner reservation flows, tactile QR menus, and calm property discovery interfaces.',
          directionTitle: 'Featured Interface Studies',
          directionBody:
            'Includes three modular interface studies: a boutique Riad Stay Request flow, an interactive QR Tasting Menu & Catalog module, and an Architectural Property Discovery card system.',
          deliverablesTitle: 'Prototyped Interaction Patterns',
          deliverables: [
            'Boutique Riad & Hotel direct stay enquiry interface',
            'QR-ready interactive tasting menu & bilingual product catalog',
            'Private real estate & villa collection filtering architecture',
            'Micro-interaction, typography and mobile ergonomics studies',
          ],
          honestyNote:
            'Internal studio R&D prototypes and creative explorations authored by VEYORA DIGITAL.',
          viewCaseStudyLabel: 'INSPECT STUDIO EXPLORATIONS',
          inquireSimilarLabel: 'COMMISSION A BESPOKE INTERFACE',
        },
      ],
    },
    approach: {
      eyebrow: 'HOW WE WORK',
      headline: 'GOOD DIGITAL WORK STARTS WITH UNDERSTANDING.',
      intro:
        'A structured, transparent four-stage methodology designed to keep decisions clear, momentum steady and execution aligned with your business goals.',
      steps: [
        {
          number: '01',
          title: 'DISCOVER',
          description:
            'We understand your business, your audience and the challenges you want to solve.',
          focusTag: 'CONTEXT · AUDIENCE · OBJECTIVES',
        },
        {
          number: '02',
          title: 'DEFINE',
          description:
            'We identify the right digital direction, structure and project scope.',
          focusTag: 'ARCHITECTURE · SCOPE · DIRECTION',
        },
        {
          number: '03',
          title: 'DESIGN & DEVELOP',
          description:
            'We transform the strategy into a carefully designed and functional digital experience.',
          focusTag: 'ART DIRECTION · ENGINEERING · QA',
        },
        {
          number: '04',
          title: 'LAUNCH & EVOLVE',
          description:
            'We launch your project and help you improve it as your business grows.',
          focusTag: 'DEPLOYMENT · SUPPORT · REFINEMENT',
        },
      ],
    },
    whyVeyora: {
      eyebrow: 'WHY VEYORA',
      headline: 'THOUGHTFUL DESIGN. PURPOSEFUL TECHNOLOGY.',
      statement:
        'We do not sell mass-produced templates. Every project is approached as a commercial asset crafted to elevate how customers perceive and interact with your business.',
      items: [
        {
          number: '01',
          title: 'BUSINESS-DRIVEN THINKING',
          description: 'We start with the business objective, not just the visual design.',
        },
        {
          number: '02',
          title: 'PURPOSEFUL DESIGN',
          description: 'Every element has a reason to exist.',
        },
        {
          number: '03',
          title: 'TAILORED SOLUTIONS',
          description: 'We adapt the digital experience to the actual needs of the business.',
        },
        {
          number: '04',
          title: 'DIRECT COLLABORATION',
          description:
            'Clear communication and a close working relationship throughout the project.',
        },
      ],
    },
    founder: {
      eyebrow: 'ABOUT THE STUDIO & FOUNDER',
      headline: 'AN AMBITION TO BUILD SOMETHING MEANINGFUL.',
      name: 'Mohamed Saad',
      role: 'Founder — VEYORA DIGITAL',
      paragraphs: [
        'VEYORA DIGITAL was founded by Mohamed Saad with a clear ambition: to help businesses make better use of digital technology.',
        'Driven by an interest in business, design and technology, the studio brings together strategic thinking and modern digital development to create experiences that are useful, elegant and built around real business needs.',
        'The vision is simple: deliver work that businesses are proud to present and customers enjoy using.',
      ],
      placeholderCaption: 'VEYORA DIGITAL STUDIO · ARCHITECTURAL MONOLITH STUDY',
      locationValue: 'Based in Morocco · Working Internationally',
    },
    expectations: {
      eyebrow: 'CLIENT EXPERIENCE',
      headline: 'TRUST IS BUILT THROUGH THE WORK.',
      subheadline: 'WHAT YOU CAN EXPECT',
      note: 'Rather than publishing unverified quotes, we commit to five concrete working standards on every commission — and reserve this space for verified client perspectives as partnerships conclude.',
      items: [
        {
          number: '01',
          title: 'Clear project communication',
          detail: 'Direct updates, structured milestones and responsive dialogue from day one.',
        },
        {
          number: '02',
          title: 'Tailored recommendations',
          detail: 'Honest guidance focused on what genuinely serves your business stage and customers.',
        },
        {
          number: '03',
          title: 'Transparent scope and deliverables',
          detail: 'Every feature, timeline and responsibility clearly defined before development begins.',
        },
        {
          number: '04',
          title: 'Careful design and development',
          detail: 'Meticulous typography, responsive mobile craft, accessibility and clean performance.',
        },
        {
          number: '05',
          title: 'Support after launch',
          detail: 'Reliable handover, maintenance options and continuous digital evolution as you grow.',
        },
      ],
    },
    contact: {
      eyebrow: 'PROJECT INQUIRY',
      headline: "LET'S BUILD SOMETHING THAT MATTERS.",
      supporting:
        "Tell us about your business and what you would like to achieve. We'll explore the right digital direction together.",
      directTitle: 'PREFER A DIRECT CONVERSATION?',
      whatsappCta: 'MESSAGE ON WHATSAPP',
      whatsappSub: 'Fastest way to start an initial conversation directly with the studio.',
      whatsappPrefill:
        'Hello VEYORA DIGITAL, I would like to discuss a digital project for my business.',
      emailLabel: 'STUDIO EMAIL',
      locationLabel: 'BASE & REACH',
      locationValue: 'Morocco · Worldwide',
      responseNote: 'Every inquiry is reviewed directly by Mohamed Saad with a thoughtful response.',
      stepLabel: 'Step',
      ofLabel: 'of',
      steps: {
        step1Title: 'Your Details',
        step2Title: 'Business Category',
        step3Title: 'Project Scope',
        step4Title: 'Estimated Budget',
        step5Title: 'Project Brief',
      },
      fields: {
        nameLabel: 'Your name',
        namePlaceholder: 'e.g. Karim Bennani',
        businessLabel: 'Your business name',
        businessPlaceholder: 'e.g. Maison Atlas Hospitality',
        emailLabel: 'Your email',
        emailHint: 'Format: name@company.com',
        emailPlaceholder: 'name@company.com',
        phoneLabel: 'Your phone / WhatsApp',
        phoneHint: 'Include country code if outside Morocco (e.g. +212 6... or +34 6...)',
        phonePlaceholder: '+212 6 00 00 00 00',
        categoryLegend: 'Which category best describes your business?',
        needsLegend: 'What do you need?',
        needsHint: 'Select one or more capabilities relevant to your project.',
        budgetLegend: 'Estimated project budget',
        messageLabel: 'Tell us about your project',
        messageHint: 'Share your business context, goals, timeline or existing website if any.',
        messagePlaceholder:
          'Describe what your business does, what you want to create or improve, and your ideal timeline...',
        privacyLabelPre: 'I consent to VEYORA DIGITAL processing my details to respond to this inquiry in accordance with the ',
        privacyLinkText: 'Privacy Policy',
        privacyLabelPost: '.',
      },
      categories: {
        hospitality: 'Hospitality',
        restaurant: 'Restaurant',
        beauty: 'Beauty & Wellness',
        healthcare: 'Healthcare',
        realestate: 'Real Estate',
        automotive: 'Automotive',
        education: 'Education',
        other: 'Other',
      },
      needs: {
        website: 'Website',
        booking: 'Booking system',
        catalog: 'Digital catalog',
        platform: 'Business platform',
        optimization: 'Digital optimization',
        custom: 'Something custom',
      },
      budgets: {
        'under-3k': 'Under 3,000 MAD',
        '3k-6k': '3,000–6,000 MAD',
        '6k-10k': '6,000–10,000 MAD',
        '10k-20k': '10,000–20,000 MAD',
        'above-20k': 'Above 20,000 MAD',
        unsure: 'Not sure yet',
      },
      buttons: {
        next: 'CONTINUE',
        back: 'BACK',
        submit: 'SEND PROJECT INQUIRY',
        submitting: 'TRANSMITTING INQUIRY...',
        newInquiry: 'SUBMIT ANOTHER INQUIRY',
        sendViaWhatsappFallback: 'SEND THIS BRIEF VIA WHATSAPP',
        sendViaEmailFallback: 'SEND THIS BRIEF VIA EMAIL',
      },
      errors: {
        name: 'Please enter your name (at least 2 characters).',
        businessName: 'Please enter your business or organization name.',
        email: 'Please enter a valid email address (e.g. name@company.com).',
        phone: 'Please enter a valid phone or WhatsApp number.',
        category: 'Please select a business category to continue.',
        needs: 'Please select at least one area we can help you with.',
        budget: 'Please select an estimated budget range (or "Not sure yet").',
        message: 'Please share a brief overview of your project (at least 15 characters).',
        privacyConsent: 'Please confirm privacy consent before sending your inquiry.',
        submissionFailedTitle: 'We could not transmit your inquiry automatically.',
        submissionFailedBody:
          'Your answers are still preserved below. Please retry in a moment, or send your completed brief directly via WhatsApp or Email in one click.',
        rateLimitedBody:
          'Too many submissions were received from this connection. Please wait a few minutes or message us directly on WhatsApp.',
      },
      success: {
        badge: 'INQUIRY RECORDED & RECEIVED',
        title: 'Thank you. Your project inquiry has been saved.',
        body: 'We have recorded your brief and will review your project requirements carefully to follow up with clear next steps.',
        referenceLabel: 'Inquiry Reference',
        directWhatsappFollowup: 'CONTINUE ON WHATSAPP WITH YOUR REFERENCE',
      },
    },
    finalCta: {
      eyebrow: 'NEXT CHAPTER',
      headline: 'YOUR NEXT DIGITAL MOVE STARTS HERE.',
      supporting: "Let's turn your next idea into a digital experience worth remembering.",
      button: 'START A CONVERSATION',
    },
    footer: {
      tagline: 'Independent digital studio. Built around ambition.',
      navHeading: 'Navigation',
      servicesHeading: 'Services',
      contactHeading: 'Contact',
      socialHeading: 'Social',
      legalHeading: 'Legal',
      location: 'Morocco · Worldwide',
      whatsappDirect: 'WhatsApp Direct',
      socialSoon: 'Launching soon',
      socialUnconfiguredHint: 'Official profile link will be published upon launch — contact us directly via WhatsApp or Email.',
      servicesList: [
        { label: 'Website Development', need: 'website' },
        { label: 'Booking Experiences', need: 'booking' },
        { label: 'Digital Business Solutions', need: 'catalog' },
        { label: 'Custom Platforms', need: 'platform' },
      ],
      privacyPolicy: 'Privacy Policy',
      termsConditions: 'Terms & Conditions',
      backToTop: 'Back to top ↑',
      copyright: '© 2026 VEYORA DIGITAL. All rights reserved.',
    },
    whatsappFloat: {
      ariaLabel: 'Chat with VEYORA DIGITAL on WhatsApp',
      tooltip: 'Discuss a project on WhatsApp',
      prefillMessage:
        "Hello VEYORA DIGITAL, I'm interested in discussing a project with you.",
    },
    legal: {
      backToStudio: '← Back to Studio',
      lastUpdatedLabel: 'Last updated',
      lastUpdatedDate: '2026',
      privacy: {
        title: 'PRIVACY POLICY',
        intro:
          'VEYORA DIGITAL respects your privacy and handles all business inquiries with confidentiality and discretion.',
        sections: [
          {
            heading: '01. Information We Collect',
            body: 'When you submit a project inquiry through our website, we collect only the details you explicitly provide: your name, business name, email address, phone/WhatsApp number, business sector, requested services, indicative budget range, and project description.',
          },
          {
            heading: '02. How We Use Your Information',
            body: 'We use your submitted details solely to evaluate your project requirements, communicate with you regarding potential collaboration, and prepare tailored digital proposals. We never sell, rent, or trade your personal or business details.',
          },
          {
            heading: '03. Data Storage & Confidentiality',
            body: 'Project briefs submitted through our inquiry system are stored securely with restricted studio access. You may also contact us directly via WhatsApp or email at any time.',
          },
          {
            heading: '04. Your Rights & Contact',
            body: 'You may request access to, correction of, or deletion of any inquiry information you have shared with VEYORA DIGITAL at any time by emailing our studio directly.',
          },
        ],
      },
      terms: {
        title: 'TERMS & CONDITIONS',
        intro:
          'These terms govern the use of the official VEYORA DIGITAL website and initial project inquiries.',
        sections: [
          {
            heading: '01. Studio Identity & Purpose',
            body: 'This website presents the capabilities, selected client work, and studio design explorations of VEYORA DIGITAL, an independent digital studio founded by Mohamed Saad and operating from Morocco for clients worldwide.',
          },
          {
            heading: '02. Intellectual Property',
            body: 'All visual compositions, brand marks, interface concepts, copywriting, and source code presented on this site (excluding third-party client trademarks such as Bombay Marrakech) remain the intellectual property of VEYORA DIGITAL.',
          },
          {
            heading: '03. Portfolio Transparency',
            body: 'Live client commissions and internal studio concepts are explicitly labeled as such. Submitting a project inquiry through this website does not constitute a binding commercial contract until a formal project agreement and scope of work are mutually signed.',
          },
          {
            heading: '04. External Links',
            body: 'Links to live client websites or external messaging platforms (such as WhatsApp) are provided for convenience and verification of live work.',
          },
        ],
      },
    },
  },

  fr: {
    meta: {
      title: 'VEYORA DIGITAL — Studio Digital Indépendant · Maroc / International',
      description:
        'VEYORA DIGITAL transforme les idées business en expériences digitales puissantes. Création de sites web premium, systèmes de réservation, stratégie digitale et solutions sur mesure.',
    },
    nav: {
      home: 'Accueil',
      services: 'Services',
      work: 'Réalisations',
      about: 'À propos',
      contact: 'Contact',
      startProject: 'DÉMARRER UN PROJET',
      openMenuAria: 'Ouvrir le menu de navigation',
      closeMenuAria: 'Fermer le menu de navigation',
      languageLabel: 'Choisir la langue',
      mobileTagline: 'Studio digital indépendant · Maroc / International',
    },
    hero: {
      eyebrow: 'STUDIO DIGITAL INDÉPENDANT · MAROC / INTERNATIONAL',
      headlinePre: 'NOUS CRÉONS DES EXPÉRIENCES ',
      headlineGold: 'DIGITALES',
      headlineMid: ' QUI FONT AVANCER LES ',
      headlineEnd: 'ENTREPRISES.',
      subheadline:
        'Nous concevons et développons des expériences digitales premium qui aident les entreprises ambitieuses à renforcer leur image, connecter avec leurs clients et croître avec assurance.',
      primaryCta: 'DÉMARRER UN PROJET',
      secondaryCta: 'DÉCOUVRIR NOS PROJETS',
      scrollIndicator: 'DÉFILER POUR DÉCOUVRIR',
      locationIndicator: 'BASÉ AU MAROC · DISPONIBLE À L’INTERNATIONAL',
      coreMessage:
        'VEYORA DIGITAL transforme les idées d’entreprise en expériences digitales puissantes.',
    },
    intro: {
      eyebrow: '01 · VISION DU STUDIO',
      headline: 'VOTRE ENTREPRISE MÉRITE BIEN PLUS QU’UNE SIMPLE PRÉSENCE EN LIGNE.',
      lead: 'Elle mérite une expérience digitale qui exprime sa vraie valeur, inspire confiance et valorise chaque interaction.',
      supporting:
        'VEYORA DIGITAL allie stratégie digitale, direction artistique soignée et développement moderne pour bâtir des solutions utiles autour de vos enjeux réels — loin des modèles génériques.',
      pillars: [
        {
          number: '01',
          title: 'Clarté Stratégique',
          text: 'Structurer chaque page, offre et point de contact autour de la décision réelle de vos clients.',
        },
        {
          number: '02',
          title: 'Direction Artistique',
          text: 'Typographie éditoriale, compositions équilibrées et identité visuelle singulière fidèle à votre marque.',
        },
        {
          number: '03',
          title: 'Exécution Fonctionnelle',
          text: 'Performance mobile-first, architecture multilingue et intégration fluide des réservations, catalogues et WhatsApp.',
        },
      ],
    },
    services: {
      eyebrow: 'CE QUE NOUS FAISONS',
      headline: 'CONÇU AUTOUR DE VOTRE ACTIVITÉ. PENSÉ POUR LA SUITE.',
      intro:
        'Quatre pôles d’expertise complémentaires pour élever la perception de votre marque, fluidifier le parcours client et créer une valeur commerciale durable.',
      items: [
        {
          id: 'service-web',
          number: '01',
          title: 'CONCEPTION & DÉVELOPPEMENT DE SITES WEB',
          description:
            'Des identités digitales mises en valeur à travers des sites modernes, responsives et soigneusement conçus.',
          includesLabel: 'EXPERTISES & LIVRABLES',
          features: [
            'Sites corporate et institutionnels',
            'Sites vitrines pour entreprises',
            'Sites pour hôtels, riads et hospitalité',
            'Sites pour restaurants et cafés',
            'Landing pages à haute clarté',
            'Expériences multilingues',
            'Architecture optimisée pour le SEO',
          ],
          ctaLabel: 'DISCUTER D’UN SITE WEB',
          linkedNeed: 'website',
          specimenTag: 'ARCHITECTURE · UI ÉDITORIALE · MULTILINGUE',
        },
        {
          id: 'service-booking',
          number: '02',
          title: 'EXPÉRIENCES DE RÉSERVATION & PRISE DE RENDEZ-VOUS',
          description:
            'Facilitez la découverte de vos prestations, les demandes de disponibilité et la réservation en toute confiance.',
          includesLabel: 'EXPERTISES & LIVRABLES',
          features: [
            'Prise de rendez-vous en ligne',
            'Parcours de réservation pour hôtels et riads',
            'Demandes de réservation pour restaurants',
            'Sélection intuitive des prestations',
            'Intégrations de réservation via WhatsApp',
            'Flux structurés de gestion des demandes',
          ],
          ctaLabel: 'CRÉER UN PARCOURS DE RÉSERVATION',
          linkedNeed: 'booking',
          specimenTag: 'PARCOURS DE RÉSERVATION · DISPONIBILITÉS · WHATSAPP',
        },
        {
          id: 'service-digital',
          number: '03',
          title: 'EXPÉRIENCES DIGITALES MÉTIER',
          description:
            'Reliez vos services, vos produits et vos clients grâce à des interactions digitales fluides et réfléchies.',
          includesLabel: 'EXPERTISES & LIVRABLES',
          features: [
            'Menus digitaux interactifs',
            'Expériences par QR code sur table ou en espace',
            'Catalogues digitaux structurés',
            'Présentations interactives de services',
            'Vitrines de produits et collections',
            'Parcours qualifiés de demande client',
          ],
          ctaLabel: 'EXPLORER UNE EXPÉRIENCE INTERACTIVE',
          linkedNeed: 'catalog',
          specimenTag: 'MENUS INTERACTIFS · QR CODE · CATALOGUES',
        },
        {
          id: 'service-custom',
          number: '04',
          title: 'SOLUTIONS DIGITALES SUR MESURE',
          description:
            'Des outils digitaux conçus spécifiquement pour répondre à des enjeux opérationnels précis.',
          includesLabel: 'EXPERTISES & LIVRABLES',
          features: [
            'Plateformes web sur mesure',
            'Interfaces interactives dédiées',
            'Flux métier et automatisations ciblées',
            'Parcours clients personnalisés',
            'Optimisation digitale et performance',
            'Accompagnement et évolutions continues',
          ],
          ctaLabel: 'CADRER UNE SOLUTION SUR MESURE',
          linkedNeed: 'custom',
          specimenTag: 'PLATEFORMES DÉDIÉES · WORKFLOWS · ÉVOLUTION',
        },
      ],
    },
    industries: {
      eyebrow: 'SECTEURS ACCOMPAGNÉS',
      headline: 'NOUS COMPRENONS QUE CHAQUE SECTEUR A SES PROPRES EXIGENCES.',
      intro:
        'Chaque métier possède son rythme opérationnel et ses attentes clients. Nous concevons chaque projet autour du besoin digital concret de votre secteur.',
      items: [
        {
          number: '01',
          title: 'Hôtellerie & Tourisme',
          need: 'Les hôtels, riads et agences ont besoin de parcours de découverte et de réservation directe plus fluides.',
          image: '/images/ind-hospitality.jpg',
          linkedCategory: 'hospitality',
        },
        {
          number: '02',
          title: 'Restaurants & Gastronomie',
          need: 'Les restaurants et cafés ont besoin d’une mise en scène soignée de leur carte et d’un accès simple à la réservation.',
          image: '/images/ind-restaurant.jpg',
          linkedCategory: 'restaurant',
        },
        {
          number: '03',
          title: 'Beauté & Bien-être',
          need: 'Les salons, spas et barbershops ont besoin de présenter leurs soins clairement et de simplifier la prise de rendez-vous.',
          image: '/images/ind-beauty.jpg',
          linkedCategory: 'beauty',
        },
        {
          number: '04',
          title: 'Santé & Cliniques',
          need: 'Les cliniques et cabinets ont besoin d’informations claires et de demandes de consultation rassurantes.',
          image: '/images/ind-healthcare.jpg',
          linkedCategory: 'healthcare',
        },
        {
          number: '05',
          title: 'Immobilier',
          need: 'Les agences et promoteurs ont besoin d’une découverte structurée de leurs biens et de prises de contact qualifiées.',
          image: '/images/ind-realestate.jpg',
          linkedCategory: 'realestate',
        },
        {
          number: '06',
          title: 'Automobile & Mobilité',
          need: 'Les sociétés de location et de mobilité ont besoin de catalogues véhicules lisibles et de demandes rapides.',
          image: '/images/ind-automotive.jpg',
          linkedCategory: 'automotive',
        },
        {
          number: '07',
          title: 'Éducation & Formation',
          need: 'Les écoles et instituts ont besoin d’une présentation claire de leurs programmes et de parcours d’inscription intuitifs.',
          image: '/images/ind-education.jpg',
          linkedCategory: 'education',
        },
        {
          number: '08',
          title: 'Services Professionnels',
          need: 'Les cabinets et entreprises de services ont besoin d’une image crédible qui inspire immédiatement confiance.',
          image: '/images/ind-professional.jpg',
          linkedCategory: 'other',
        },
      ],
    },
    work: {
      eyebrow: 'PORTFOLIO',
      headline: 'SÉLECTION DE PROJETS & EXPÉRIENCES DIGITALES.',
      intro:
        'Une présentation rigoureuse distinguant clairement nos réalisations clients en ligne et nos explorations conceptuelles de studio — avec aperçus desktop et mobile.',
      filterAll: 'Tous les projets (03)',
      filterClient: 'Projet Client Live (01)',
      filterConcepts: 'Concepts Studio (02)',
      transparencyNote:
        'Les projets clients livrés et les concepts exploratoires du studio sont identifiés en toute transparence.',
      closeModalLabel: 'Fermer la fiche projet',
      projects: [
        {
          id: 'bombay',
          number: '01',
          title: 'BOMBAY MARRAKECH',
          category: 'Expérience Digitale Restaurant',
          typeBadge: 'PROJET CLIENT · EN LIGNE',
          isClientWork: true,
          statusLabel: 'Statut',
          statusValue: 'Site en production (Live)',
          liveUrl: 'https://bombay-marrakech-table-stories.lovable.app',
          description:
            'Une expérience digitale conçue pour réunir l’identité du restaurant, son atmosphère, sa carte et le parcours de réservation client.',
          contextTitle: 'Contexte du Projet',
          contextBody:
            'Situé rue Ibn Zaidoun à Guéliz (Marrakech), Bombay Marrakech souhaitait une vitrine digitale à la hauteur de son savoir-faire culinaire indien, capable de guider aussi bien une clientèle locale qu’internationale sur mobile et ordinateur.',
          directionTitle: 'Direction Digitale',
          directionBody:
            'Une palette bordeaux épicé et ivoire chaleureux associée à une photographie culinaire soignée, un menu interactif filtrable sur plus de 16 catégories en MAD, l’histoire du chef et une demande de réservation reliée directement à WhatsApp et au téléphone.',
          deliverablesTitle: 'Livrables & Fonctionnalités Clés',
          deliverables: [
            'Architecture responsive sur mesure (Desktop & Mobile)',
            'Menu digital interactif par catégories avec photos et tarifs en MAD',
            'Mise en récit de l’histoire culinaire et du chef',
            'Parcours de réservation de table connecté à WhatsApp et appel direct',
            'Intégration de l’adresse à Guéliz, horaires et avis clients',
          ],
          honestyNote:
            'Projet client réel déployé en production. Vous pouvez visiter le site en direct via le lien ci-dessous.',
          viewCaseStudyLabel: 'VOIR L’ÉTUDE DE CAS',
          visitLiveLabel: 'VISITER LE SITE LIVE',
          inquireSimilarLabel: 'LANCER UN PROJET RESTAURANT SIMILAIRE',
        },
        {
          id: 'kasir',
          number: '02',
          title: 'KASIR BARBER',
          category: 'Expérience Digitale Barbershop',
          typeBadge: 'CONCEPT STUDIO',
          isClientWork: false,
          statusLabel: 'Statut',
          statusValue: 'Concept design & produit (non affilié à un site live)',
          description:
            'Un concept d’expérience digitale pour un barbershop contemporain, pensé pour valoriser les prestations et simplifier les demandes de rendez-vous via WhatsApp.',
          contextTitle: 'Objectif du Concept',
          contextBody:
            'De nombreux salons perdent des demandes dans des messages privés non structurés. Kasir Barber explore comment un barbershop moderne peut affirmer son identité tout en transformant une visite mobile en demande de créneau claire en moins de 30 secondes.',
          directionTitle: 'Exploration Interface & Parcours',
          directionBody:
            'Palette vert forêt profond et laiton brossé, présentation transparente des durées et tarifs, et compositeur de demande WhatsApp pré-structuré selon le soin et le créneau souhaités.',
          deliverablesTitle: 'Modules Explorés',
          deliverables: [
            'Carte des soins et coupes avec durées et tarifs lisibles',
            'Sélecteur mobile ergonomique pensé pour une utilisation à une main',
            'Génération automatique d’une demande de rendez-vous structurée sur WhatsApp',
            'Présentation de l’univers du salon, du savoir-faire et des horaires',
          ],
          honestyNote:
            'Concept UX/UI réalisé par VEYORA DIGITAL pour illustrer notre approche des métiers de la beauté, du grooming et du rendez-vous.',
          viewCaseStudyLabel: 'EXPLORER LE CONCEPT',
          inquireSimilarLabel: 'CRÉER UNE EXPÉRIENCE DE RENDEZ-VOUS',
        },
        {
          id: 'concepts',
          number: '03',
          title: 'VEYORA DIGITAL — CONCEPTS EXPÉRIMENTAUX',
          category: 'Exploration Digitale Créative',
          typeBadge: 'EXPLORATION STUDIO',
          isClientWork: false,
          statusLabel: 'Statut',
          statusValue: 'Programme continu d’explorations R&D du studio',
          description:
            'Une sélection de concepts d’interfaces et d’expérimentations explorant les expériences digitales modernes pour les entreprises.',
          contextTitle: 'Notre Démarche d’Exploration',
          contextBody:
            'En parallèle des projets clients, VEYORA DIGITAL conçoit des prototypes d’interfaces pour tester de nouveaux parcours : demande de séjour pour riad, menu dégustation QR et découverte immobilière haut de gamme.',
          directionTitle: 'Études d’Interfaces Présentées',
          directionBody:
            'Trois modules interactifs illustrant notre exigence typographique et ergonomique : module de réservation hôtelière, catalogue digital tactile et système de fiches immobilières.',
          deliverablesTitle: 'Systèmes & Interactions Prototypés',
          deliverables: [
            'Module de demande de séjour direct pour riad et hôtel boutique',
            'Menu dégustation interactif & catalogue bilingue accessible par QR',
            'Interface de découverte de villas et biens immobiliers sélectionnés',
            'Recherches sur la typographie, le mouvement maîtrisé et l’ergonomie mobile',
          ],
          honestyNote:
            'Prototypes internes et recherches visuelles conçus par le studio VEYORA DIGITAL.',
          viewCaseStudyLabel: 'DÉCOUVRIR LES EXPLORATIONS',
          inquireSimilarLabel: 'IMAGINER UNE INTERFACE SUR MESURE',
        },
      ],
    },
    approach: {
      eyebrow: 'NOTRE MÉTHODE',
      headline: 'UN BON PROJET DIGITAL COMMENCE PAR L’ÉCOUTE.',
      intro:
        'Une méthodologie claire en quatre étapes pour aligner chaque décision créative et technique sur la réalité de votre entreprise.',
      steps: [
        {
          number: '01',
          title: 'DÉCOUVRIR',
          description:
            'Nous comprenons votre activité, votre clientèle et les enjeux concrets que vous souhaitez résoudre.',
          focusTag: 'CONTEXTE · AUDIENCE · OBJECTIFS',
        },
        {
          number: '02',
          title: 'DÉFINIR',
          description:
            'Nous identifions la bonne direction digitale, l’architecture et le périmètre précis du projet.',
          focusTag: 'ARCHITECTURE · PÉRIMÈTRE · DIRECTION',
        },
        {
          number: '03',
          title: 'CONCEVOIR & DÉVELOPPER',
          description:
            'Nous transformons la stratégie en une expérience digitale soignée, fluide et pleinement fonctionnelle.',
          focusTag: 'DIRECTION ARTISTIQUE · CODE · QUALITÉ',
        },
        {
          number: '04',
          title: 'LANCER & FAIRE ÉVOLUER',
          description:
            'Nous mettons votre projet en ligne et vous accompagnons pour le faire évoluer avec votre croissance.',
          focusTag: 'MISE EN LIGNE · SUIVI · OPTIMISATION',
        },
      ],
    },
    whyVeyora: {
      eyebrow: 'POURQUOI VEYORA',
      headline: 'UN DESIGN RÉFLÉCHI. UNE TECHNOLOGIE UTILE.',
      statement:
        'Nous ne vendons pas de sites standardisés à la chaîne. Chaque réalisation est pensée comme un levier durable de crédibilité, de clarté et de conversion.',
      items: [
        {
          number: '01',
          title: 'APPROCHE ORIENTÉE BUSINESS',
          description:
            'Nous partons toujours de votre objectif commercial et opérationnel, pas uniquement de l’esthétique.',
        },
        {
          number: '02',
          title: 'DESIGN INTENTIONNEL',
          description: 'Chaque élément visuel et interactif a une raison d’exister.',
        },
        {
          number: '03',
          title: 'SOLUTIONS SUR MESURE',
          description:
            'Nous adaptons l’expérience digitale aux besoins réels de votre activité et de vos clients.',
        },
        {
          number: '04',
          title: 'COLLABORATION DIRECTE',
          description:
            'Une communication claire et une relation de travail directe à chaque étape du projet.',
        },
      ],
    },
    founder: {
      eyebrow: 'À PROPOS DU FONDATEUR',
      headline: 'L’AMBITION DE CONSTRUIRE QUELQUE CHOSE D’UTILE ET DURABLE.',
      name: 'Mohamed Saad',
      role: 'Fondateur — VEYORA DIGITAL',
      paragraphs: [
        'VEYORA DIGITAL a été fondé par Mohamed Saad avec une ambition claire : aider les entreprises à tirer un meilleur parti du digital.',
        'Animé par un intérêt profond pour l’entreprise, le design et la technologie, le studio réunit réflexion stratégique et développement moderne afin de créer des expériences utiles, élégantes et construites autour de besoins réels.',
        'La vision est simple : livrer un travail que les dirigeants sont fiers de présenter et que leurs clients apprécient utiliser.',
      ],
      placeholderCaption: 'STUDIO VEYORA DIGITAL · ÉTUDE ARCHITECTURALE',
      locationValue: 'Basé au Maroc · Projets à l’international',
    },
    expectations: {
      eyebrow: 'EXPÉRIENCE CLIENT',
      headline: 'LA CONFIANCE SE CONSTRUIT PAR LE TRAVAIL.',
      subheadline: 'CE QUE VOUS POUVEZ ATTENDRE',
      note: 'Plutôt que d’afficher des témoignages fictifs, nous nous engageons sur cinq standards concrets pour chaque collaboration — cet espace accueillera uniquement des retours clients vérifiés.',
      items: [
        {
          number: '01',
          title: 'Une communication claire tout au long du projet',
          detail: 'Points d’avancement réguliers, échanges directs et visibilité constante.',
        },
        {
          number: '02',
          title: 'Des recommandations adaptées',
          detail: 'Des conseils honnêtes centrés sur ce qui apporte réellement de la valeur à votre activité.',
        },
        {
          number: '03',
          title: 'Un périmètre et des livrables transparents',
          detail: 'Chaque fonctionnalité, étape et livrable est défini avec précision dès le départ.',
        },
        {
          number: '04',
          title: 'Un soin exigeant en design et développement',
          detail: 'Hiérarchie typographique, fluidité mobile, accessibilité et rapidité d’affichage.',
        },
        {
          number: '05',
          title: 'Un accompagnement après la mise en ligne',
          detail: 'Prise en main sereine, maintenance et améliorations continues selon vos besoins.',
        },
      ],
    },
    contact: {
      eyebrow: 'DEMANDE DE PROJET',
      headline: 'CONSTRUISONS UN PROJET QUI COMPTE.',
      supporting:
        'Parlez-nous de votre entreprise et de vos objectifs. Nous explorerons ensemble la direction digitale la plus pertinente.',
      directTitle: 'VOUS PRÉFÉREZ UN ÉCHANGE DIRECT ?',
      whatsappCta: 'ÉCRIRE SUR WHATSAPP',
      whatsappSub: 'Le moyen le plus rapide pour initier une discussion directe avec le studio.',
      whatsappPrefill:
        'Bonjour VEYORA DIGITAL, je souhaite discuter d’un projet digital pour mon entreprise.',
      emailLabel: 'EMAIL DU STUDIO',
      locationLabel: 'ANCRAGE & PORTÉE',
      locationValue: 'Maroc · International',
      responseNote: 'Chaque demande est étudiée directement par Mohamed Saad avec un retour attentif.',
      stepLabel: 'Étape',
      ofLabel: 'sur',
      steps: {
        step1Title: 'Vos Coordonnées',
        step2Title: 'Secteur d’Activité',
        step3Title: 'Votre Besoin',
        step4Title: 'Budget Estimé',
        step5Title: 'Votre Projet',
      },
      fields: {
        nameLabel: 'Votre nom',
        namePlaceholder: 'ex. Karim Bennani',
        businessLabel: 'Nom de votre entreprise',
        businessPlaceholder: 'ex. Maison Atlas Hospitality',
        emailLabel: 'Votre email',
        emailHint: 'Format : nom@entreprise.com',
        emailPlaceholder: 'nom@entreprise.com',
        phoneLabel: 'Votre téléphone / WhatsApp',
        phoneHint: 'Ajoutez l’indicatif pays si nécessaire (ex. +212 6... ou +33 6...)',
        phonePlaceholder: '+212 6 00 00 00 00',
        categoryLegend: 'Quelle catégorie décrit le mieux votre activité ?',
        needsLegend: 'De quoi avez-vous besoin ?',
        needsHint: 'Vous pouvez sélectionner un ou plusieurs besoins.',
        budgetLegend: 'Budget estimé pour le projet',
        messageLabel: 'Parlez-nous de votre projet',
        messageHint: 'Précisez votre activité, vos objectifs, vos délais ou votre site actuel.',
        messagePlaceholder:
          'Décrivez votre activité, ce que vous souhaitez créer ou améliorer, ainsi que votre calendrier souhaité...',
        privacyLabelPre:
          'J’accepte que VEYORA DIGITAL traite mes informations afin de répondre à ma demande conformément à la ',
        privacyLinkText: 'Politique de Confidentialité',
        privacyLabelPost: '.',
      },
      categories: {
        hospitality: 'Hôtellerie & Tourisme',
        restaurant: 'Restaurant & Café',
        beauty: 'Beauté & Bien-être',
        healthcare: 'Santé & Clinique',
        realestate: 'Immobilier',
        automotive: 'Automobile & Mobilité',
        education: 'Éducation & Formation',
        other: 'Autre secteur',
      },
      needs: {
        website: 'Site web',
        booking: 'Système de réservation',
        catalog: 'Catalogue ou menu digital',
        platform: 'Plateforme métier',
        optimization: 'Optimisation digitale',
        custom: 'Solution sur mesure',
      },
      budgets: {
        'under-3k': 'Moins de 3 000 MAD',
        '3k-6k': '3 000 – 6 000 MAD',
        '6k-10k': '6 000 – 10 000 MAD',
        '10k-20k': '10 000 – 20 000 MAD',
        'above-20k': 'Plus de 20 000 MAD',
        unsure: 'Pas encore défini',
      },
      buttons: {
        next: 'CONTINUER',
        back: 'RETOUR',
        submit: 'ENVOYER LA DEMANDE DE PROJET',
        submitting: 'ENVOI EN COURS...',
        newInquiry: 'ENVOYER UNE NOUVELLE DEMANDE',
        sendViaWhatsappFallback: 'ENVOYER CE BRIEF SUR WHATSAPP',
        sendViaEmailFallback: 'ENVOYER CE BRIEF PAR EMAIL',
      },
      errors: {
        name: 'Veuillez indiquer votre nom (au moins 2 caractères).',
        businessName: 'Veuillez indiquer le nom de votre entreprise.',
        email: 'Veuillez saisir une adresse email valide (ex. nom@entreprise.com).',
        phone: 'Veuillez saisir un numéro de téléphone ou WhatsApp valide.',
        category: 'Veuillez sélectionner une catégorie d’activité pour continuer.',
        needs: 'Veuillez sélectionner au moins un besoin pour votre projet.',
        budget: 'Veuillez choisir une fourchette budgétaire (ou « Pas encore défini »).',
        message: 'Veuillez décrire brièvement votre projet (au moins 15 caractères).',
        privacyConsent: 'Veuillez accepter la politique de confidentialité avant l’envoi.',
        submissionFailedTitle: 'La transmission automatique de votre demande a échoué.',
        submissionFailedBody:
          'Vos informations sont conservées ci-dessous. Vous pouvez réessayer ou transmettre directement votre brief complet via WhatsApp ou Email en un clic.',
        rateLimitedBody:
          'Trop de tentatives ont été reçues récemment. Veuillez patienter quelques minutes ou nous contacter directement sur WhatsApp.',
      },
      success: {
        badge: 'DEMANDE ENREGISTRÉE',
        title: 'Merci. Votre demande de projet a bien été enregistrée.',
        body: 'Nous avons bien reçu votre brief et l’étudierons avec attention afin de revenir vers vous avec les prochaines étapes.',
        referenceLabel: 'Référence de demande',
        directWhatsappFollowup: 'POURSUIVRE SUR WHATSAPP AVEC VOTRE RÉFÉRENCE',
      },
    },
    finalCta: {
      eyebrow: 'PROCHAINE ÉTAPE',
      headline: 'VOTRE PROCHAINE ÉTAPE DIGITALE COMMENCE ICI.',
      supporting:
        'Transformons votre prochaine idée en une expérience digitale mémorable et performante.',
      button: 'DÉMARRER UNE CONVERSATION',
    },
    footer: {
      tagline: 'Studio digital indépendant. Construit autour de l’ambition.',
      navHeading: 'Navigation',
      servicesHeading: 'Services',
      contactHeading: 'Contact',
      socialHeading: 'Réseaux',
      legalHeading: 'Légal',
      location: 'Maroc · International',
      whatsappDirect: 'WhatsApp Direct',
      socialSoon: 'Bientôt disponible',
      socialUnconfiguredHint:
        'Le lien officiel sera publié dès son ouverture — contactez-nous directement via WhatsApp ou Email.',
      servicesList: [
        { label: 'Développement de Sites Web', need: 'website' },
        { label: 'Expériences de Réservation', need: 'booking' },
        { label: 'Solutions Digitales Métier', need: 'catalog' },
        { label: 'Plateformes Sur Mesure', need: 'platform' },
      ],
      privacyPolicy: 'Politique de Confidentialité',
      termsConditions: 'Conditions Générales',
      backToTop: 'Haut de page ↑',
      copyright: '© 2026 VEYORA DIGITAL. Tous droits réservés.',
    },
    whatsappFloat: {
      ariaLabel: 'Discuter avec VEYORA DIGITAL sur WhatsApp',
      tooltip: 'Discuter d’un projet sur WhatsApp',
      prefillMessage:
        'Bonjour VEYORA DIGITAL, je souhaite échanger avec vous au sujet d’un projet.',
    },
    legal: {
      backToStudio: '← Retour au site',
      lastUpdatedLabel: 'Dernière mise à jour',
      lastUpdatedDate: '2026',
      privacy: {
        title: 'POLITIQUE DE CONFIDENTIALITÉ',
        intro:
          'VEYORA DIGITAL accorde une importance primordiale à la confidentialité des échanges professionnels et des données confiées via ce site.',
        sections: [
          {
            heading: '01. Données Collectées',
            body: 'Lorsque vous remplissez notre formulaire de demande de projet, nous collectons uniquement les informations que vous renseignez volontairement : nom, nom de l’entreprise, adresse email, numéro de téléphone / WhatsApp, secteur d’activité, besoins exprimés, budget indicatif et description du projet.',
          },
          {
            heading: '02. Finalité du Traitement',
            body: 'Ces informations sont utilisées exclusivement pour analyser votre besoin, vous recontacter et élaborer une proposition digitale adaptée. Aucune donnée n’est vendue, cédée ou partagée à des fins commerciales tierces.',
          },
          {
            heading: '03. Conservation & Sécurité',
            body: 'Les demandes transmises sont conservées de manière sécurisée avec un accès strictement limité au studio VEYORA DIGITAL.',
          },
          {
            heading: '04. Vos Droits',
            body: 'Vous pouvez à tout moment demander l’accès, la rectification ou la suppression des informations transmises en nous écrivant directement par email.',
          },
        ],
      },
      terms: {
        title: 'CONDITIONS GÉNÉRALES D’UTILISATION',
        intro:
          'Les présentes conditions régissent l’accès au site officiel de VEYORA DIGITAL ainsi que les prises de contact initiales.',
        sections: [
          {
            heading: '01. Présentation du Studio',
            body: 'Ce site présente le positionnement, les réalisations clients et les concepts exploratoires de VEYORA DIGITAL, studio digital indépendant fondé par Mohamed Saad, basé au Maroc et intervenant à l’international.',
          },
          {
            heading: '02. Propriété Intellectuelle',
            body: 'L’ensemble des éléments graphiques, logotypes, compositions, concepts d’interfaces, textes et codes sources présents sur ce site (hors marques appartenant aux clients présentés comme Bombay Marrakech) demeure la propriété intellectuelle exclusive de VEYORA DIGITAL.',
          },
          {
            heading: '03. Transparence du Portfolio',
            body: 'Les réalisations clients en production et les concepts exploratoires du studio sont explicitement distingués. L’envoi d’une demande de projet via le formulaire ne constitue un engagement contractuel qu’après signature mutuelle d’un devis ou contrat de prestation détaillé.',
          },
          {
            heading: '04. Liens Externes',
            body: 'Les liens vers des projets clients en ligne ou vers des services de messagerie externe (tels que WhatsApp) sont proposés pour faciliter la consultation et la prise de contact directe.',
          },
        ],
      },
    },
  },

  es: {
    meta: {
      title: 'VEYORA DIGITAL — Estudio Digital Independiente · Marruecos / Internacional',
      description:
        'VEYORA DIGITAL transforma ideas de negocio en experiencias digitales potentes. Desarrollo web premium, sistemas de reservas, estrategia digital y soluciones a medida.',
    },
    nav: {
      home: 'Inicio',
      services: 'Servicios',
      work: 'Proyectos',
      about: 'Estudio',
      contact: 'Contacto',
      startProject: 'INICIAR UN PROYECTO',
      openMenuAria: 'Abrir menú de navegación',
      closeMenuAria: 'Cerrar menú de navegación',
      languageLabel: 'Seleccionar idioma',
      mobileTagline: 'Estudio digital independiente · Marruecos / Internacional',
    },
    hero: {
      eyebrow: 'ESTUDIO DIGITAL INDEPENDIENTE · MARRUECOS / INTERNACIONAL',
      headlinePre: 'CREAMOS EXPERIENCIAS ',
      headlineGold: 'DIGITALES',
      headlineMid: ' QUE IMPULSAN LOS NEGOCIOS HACIA ',
      headlineEnd: 'ADELANTE.',
      subheadline:
        'Diseñamos y desarrollamos experiencias digitales premium que ayudan a empresas ambiciosas a fortalecer su presencia, conectar con sus clientes y crecer con confianza.',
      primaryCta: 'INICIAR UN PROYECTO',
      secondaryCta: 'EXPLORAR PROYECTOS',
      scrollIndicator: 'DESLIZAR PARA DESCUBRIR',
      locationIndicator: 'CON BASE EN MARRUECOS · DISPONIBLE INTERNACIONALMENTE',
      coreMessage:
        'VEYORA DIGITAL transforma ideas de negocio en experiencias digitales potentes.',
    },
    intro: {
      eyebrow: '01 · MANIFIESTO DEL ESTUDIO',
      headline: 'SU EMPRESA MERECE MUCHO MÁS QUE UNA SIMPLE PRESENCIA ONLINE.',
      lead: 'Merece una experiencia digital que comunique su verdadero valor, genere confianza y haga que cada interacción cuente.',
      supporting:
        'VEYORA DIGITAL combina estrategia digital clara, dirección de arte cuidada e ingeniería moderna para construir soluciones pensadas en torno a necesidades comerciales reales — nunca plantillas genéricas.',
      pillars: [
        {
          number: '01',
          title: 'Claridad Estratégica',
          text: 'Estructuramos cada página, oferta y punto de contacto en torno a cómo deciden y actúan sus clientes reales.',
        },
        {
          number: '02',
          title: 'Dirección de Arte',
          text: 'Tipografía editorial, composición equilibrada y una identidad visual sobria adaptada a su marca.',
        },
        {
          number: '03',
          title: 'Precisión Funcional',
          text: 'Ejecución rápida, multilingüe y mobile-first integrada con reservas, catálogos interactivos y flujos de WhatsApp.',
        },
      ],
    },
    services: {
      eyebrow: 'LO QUE HACEMOS',
      headline: 'CONSTRUIDO EN TORNO A SU NEGOCIO. DISEÑADO PARA LO QUE VIENE.',
      intro:
        'Cuatro áreas de especialización diseñadas para elevar la percepción de su marca, simplificar la experiencia del cliente y convertir el canal digital en valor real.',
      items: [
        {
          id: 'service-web',
          number: '01',
          title: 'DISEÑO Y DESARROLLO DE SITIOS WEB',
          description:
            'Identidades digitales llevadas a la realidad mediante sitios web modernos, adaptables y cuidadosamente diseñados.',
          includesLabel: 'CAPACIDADES Y ENTREGABLES',
          features: [
            'Sitios web corporativos',
            'Sitios web para empresas y negocios',
            'Sitios web para hoteles y riads',
            'Sitios web para restaurantes y cafeterías',
            'Landing pages de alta claridad',
            'Experiencias multilingües',
            'Arquitectura preparada para SEO',
          ],
          ctaLabel: 'CONSULTAR DESARROLLO WEB',
          linkedNeed: 'website',
          specimenTag: 'ARQUITECTURA · UI EDITORIAL · MULTILINGÜE',
        },
        {
          id: 'service-booking',
          number: '02',
          title: 'EXPERIENCIAS DE RESERVA Y CITAS ONLINE',
          description:
            'Facilite que sus clientes descubran sus servicios, consulten disponibilidad y reserven con total confianza.',
          includesLabel: 'CAPACIDADES Y ENTREGABLES',
          features: [
            'Reserva de citas online',
            'Experiencias de reserva para hoteles y riads',
            'Solicitudes de reserva para restaurantes',
            'Selección intuitiva de servicios',
            'Integraciones de reserva por WhatsApp',
            'Flujos estructurados de solicitud de reserva',
          ],
          ctaLabel: 'EXPLORAR SISTEMA DE RESERVAS',
          linkedNeed: 'booking',
          specimenTag: 'FLUJO DE RESERVAS · DISPONIBILIDAD · WHATSAPP',
        },
        {
          id: 'service-digital',
          number: '03',
          title: 'EXPERIENCIAS DIGITALES DE NEGOCIO',
          description:
            'Conecte sus servicios, productos y clientes mediante interacciones digitales fluidas y bien pensadas.',
          includesLabel: 'CAPACIDADES Y ENTREGABLES',
          features: [
            'Menús digitales interactivos',
            'Experiencias mediante código QR',
            'Catálogos digitales estructurados',
            'Presentaciones interactivas de servicios',
            'Escaparates digitales de productos',
            'Experiencias cualificadas de consulta comercial',
          ],
          ctaLabel: 'HABLAR SOBRE EXPERIENCIAS INTERACTIVAS',
          linkedNeed: 'catalog',
          specimenTag: 'MENÚS INTERACTIVOS · QR · CATÁLOGOS',
        },
        {
          id: 'service-custom',
          number: '04',
          title: 'SOLUCIONES DIGITALES A MEDIDA',
          description:
            'Herramientas digitales creadas específicamente para resolver retos concretos de su operativa.',
          includesLabel: 'CAPACIDADES Y ENTREGABLES',
          features: [
            'Plataformas personalizadas',
            'Interfaces interactivas dedicadas',
            'Flujos de trabajo empresariales',
            'Recorridos de cliente a medida',
            'Optimización y rendimiento digital',
            'Mejoras y evolución continua',
          ],
          ctaLabel: 'DEFINIR UNA SOLUCIÓN A MEDIDA',
          linkedNeed: 'custom',
          specimenTag: 'PLATAFORMAS A MEDIDA · FLUJOS · EVOLUCIÓN',
        },
      ],
    },
    industries: {
      eyebrow: 'SECTORES QUE ATENDEMOS',
      headline: 'ENTENDEMOS QUE CADA NEGOCIO TIENE NECESIDADES DIFERENTES.',
      intro:
        'Cada sector opera con su propio ritmo y proceso de decisión. Diseñamos cada plataforma en torno a la necesidad digital concreta de su actividad.',
      items: [
        {
          number: '01',
          title: 'Hotelería y Turismo',
          need: 'Los hoteles, riads y agencias necesitan recorridos de reserva directa claros y sin fricciones.',
          image: '/images/ind-hospitality.jpg',
          linkedCategory: 'hospitality',
        },
        {
          number: '02',
          title: 'Restaurantes y Gastronomía',
          need: 'Los restaurantes necesitan una presentación cuidada de su carta y acceso inmediato a reservas de mesa.',
          image: '/images/ind-restaurant.jpg',
          linkedCategory: 'restaurant',
        },
        {
          number: '03',
          title: 'Belleza y Bienestar',
          need: 'Los salones, spas y barberías necesitan mostrar sus tratamientos y simplificar la solicitud de citas.',
          image: '/images/ind-beauty.jpg',
          linkedCategory: 'beauty',
        },
        {
          number: '04',
          title: 'Salud y Clínicas',
          need: 'Las clínicas privadas necesitan información clara de sus especialidades y solicitudes de cita ordenadas.',
          image: '/images/ind-healthcare.jpg',
          linkedCategory: 'healthcare',
        },
        {
          number: '05',
          title: 'Sector Inmobiliario',
          need: 'Las agencias y promotoras necesitan un descubrimiento organizado de propiedades y contactos cualificados.',
          image: '/images/ind-realestate.jpg',
          linkedCategory: 'realestate',
        },
        {
          number: '06',
          title: 'Automoción y Movilidad',
          need: 'Las empresas de alquiler de vehículos necesitan catálogos claros y consultas rápidas de disponibilidad.',
          image: '/images/ind-automotive.jpg',
          linkedCategory: 'automotive',
        },
        {
          number: '07',
          title: 'Educación y Formación',
          need: 'Las academias y centros formativos necesitan presentar sus programas con rutas de inscripción sencillas.',
          image: '/images/ind-education.jpg',
          linkedCategory: 'education',
        },
        {
          number: '08',
          title: 'Servicios Profesionales',
          need: 'Las firmas y consultoras necesitan un posicionamiento sólido que transmita confianza inmediata.',
          image: '/images/ind-professional.jpg',
          linkedCategory: 'other',
        },
      ],
    },
    work: {
      eyebrow: 'PORTAFOLIO',
      headline: 'TRABAJOS SELECCIONADOS Y EXPERIENCIAS DIGITALES.',
      intro:
        'Una selección curada que distingue con total transparencia proyectos reales de clientes en producción y conceptos exploratorios del estudio — en escritorio y móvil.',
      filterAll: 'Todos (03)',
      filterClient: 'Proyecto Cliente Live (01)',
      filterConcepts: 'Conceptos de Estudio (02)',
      transparencyNote:
        'Distinguimos explícitamente los proyectos reales de clientes de las exploraciones conceptuales del estudio.',
      closeModalLabel: 'Cerrar vista del proyecto',
      projects: [
        {
          id: 'bombay',
          number: '01',
          title: 'BOMBAY MARRAKECH',
          category: 'Experiencia Digital para Restaurante',
          typeBadge: 'PROYECTO CLIENTE · EN VIVO',
          isClientWork: true,
          statusLabel: 'Estado',
          statusValue: 'Sitio Web en Producción (Live)',
          liveUrl: 'https://bombay-marrakech-table-stories.lovable.app',
          description:
            'Una experiencia digital gastronómica diseñada para unir la identidad del restaurante, su atmósfera, su carta y el recorrido de reserva del cliente.',
          contextTitle: 'Contexto del Proyecto',
          contextBody:
            'Ubicado en Rue Ibn Zaidoun en Guéliz (Marrakech), Bombay Marrakech necesitaba una presencia digital refinada capaz de transmitir su herencia culinaria india, la calidez del tandoor y su extensa carta tanto en móvil como en ordenador.',
          directionTitle: 'Dirección Digital',
          directionBody:
            'Combinamos una paleta burdeos especiado y marfil cálido con fotografía gastronómica editorial, filtrado interactivo en más de 16 categorías con precios en MAD, historia del chef y un flujo de reserva conectado directamente con WhatsApp y teléfono.',
          deliverablesTitle: 'Capacidades Entregadas',
          deliverables: [
            'Arquitectura web responsive alineada con la marca (Desktop y Móvil)',
            'Carta digital interactiva por categorías con fotografía y precios en MAD',
            'Secciones narrativas de tradición culinaria e historia del chef',
            'Solicitud de reserva de mesa integrada con WhatsApp y llamada directa',
            'Integración de ubicación en Guéliz, horarios y reseñas de comensales',
          ],
          honestyNote:
            'Proyecto real de cliente desplegado en producción. Puede visitar el sitio en vivo mediante el enlace inferior.',
          viewCaseStudyLabel: 'VER CASO DE ESTUDIO',
          visitLiveLabel: 'VISITAR SITIO EN VIVO',
          inquireSimilarLabel: 'INICIAR UN PROYECTO SIMILAR',
        },
        {
          id: 'kasir',
          number: '02',
          title: 'KASIR BARBER',
          category: 'Experiencia Digital para Barbería',
          typeBadge: 'CONCEPTO DE ESTUDIO',
          isClientWork: false,
          statusLabel: 'Estado',
          statusValue: 'Concepto de diseño y producto (no es un sitio cliente activo)',
          description:
            'Un concepto de experiencia digital para una barbería moderna, diseñado para presentar sus servicios y simplificar la solicitud de citas por WhatsApp.',
          contextTitle: 'Objetivo del Concepto',
          contextBody:
            'Muchos estudios de cuidado masculino pierden reservas entre mensajes directos sin estructura. Kasir Barber explora cómo proyectar una estética sobria y convertir visitas móviles en solicitudes de cita claras en menos de 30 segundos.',
          directionTitle: 'Exploración de Interfaz y Recorrido',
          directionBody:
            'Construido sobre tonos verde bosque oscuro y detalles en latón cepillado, duraciones y tarifas claras, y un generador estructurado de solicitud de cita por WhatsApp.',
          deliverablesTitle: 'Módulos Explorados',
          deliverables: [
            'Carta editorial de servicios de barbería con duraciones transparentes',
            'Selector móvil ergonómico pensado para reservar con una sola mano',
            'Compositor automático de mensaje de cita estructurado para WhatsApp',
            'Presentación del espacio, oficio y horarios de atención',
          ],
          honestyNote:
            'Concepto UX/UI creado por VEYORA DIGITAL para demostrar nuestro enfoque en negocios de belleza, bienestar y citas.',
          viewCaseStudyLabel: 'EXPLORAR EL CONCEPTO',
          inquireSimilarLabel: 'CREAR UNA EXPERIENCIA DE CITAS ASÍ',
        },
        {
          id: 'concepts',
          number: '03',
          title: 'VEYORA DIGITAL — CONCEPTOS EXPERIMENTALES',
          category: 'Exploración Digital Creativa',
          typeBadge: 'EXPLORACIÓN DE ESTUDIO',
          isClientWork: false,
          statusLabel: 'Estado',
          statusValue: 'Exploraciones continuas de I+D del estudio',
          description:
            'Una selección de conceptos de interfaz y experimentos que exploran experiencias digitales modernas para negocios.',
          contextTitle: 'Por Qué Exploramos',
          contextBody:
            'Junto a los encargos de clientes, VEYORA DIGITAL prototipa continuamente patrones de interacción para sectores exigentes: solicitudes de estancia para riads, menús degustación QR y descubrimiento inmobiliario.',
          directionTitle: 'Estudios de Interfaz Incluidos',
          directionBody:
            'Incluye tres módulos modulares: flujo de consulta de estancia para Riad boutique, módulo de menú degustación y catálogo QR, y tarjetas arquitectónicas de propiedades exclusivas.',
          deliverablesTitle: 'Patrones de Interacción Prototipados',
          deliverables: [
            'Interfaz directa de consulta de estancia para riad y hotel boutique',
            'Menú degustación interactivo y catálogo multilingüe vía QR',
            'Arquitectura de filtrado para colección privada de villas e inmuebles',
            'Estudios de micro-interacción, jerarquía tipográfica y ergonomía móvil',
          ],
          honestyNote:
            'Prototipos internos e investigaciones visuales desarrollados por VEYORA DIGITAL.',
          viewCaseStudyLabel: 'VER EXPLORACIONES DEL ESTUDIO',
          inquireSimilarLabel: 'ENCARGAR UNA INTERFAZ A MEDIDA',
        },
      ],
    },
    approach: {
      eyebrow: 'NUESTRO ENFOQUE',
      headline: 'UN BUEN TRABAJO DIGITAL COMIENZA POR COMPRENDER.',
      intro:
        'Un proceso claro en cuatro etapas diseñado para mantener decisiones ordenadas, comunicación fluida y resultados alineados con sus objetivos.',
      steps: [
        {
          number: '01',
          title: 'DESCUBRIR',
          description:
            'Comprendemos su negocio, su público y los retos concretos que desea resolver.',
          focusTag: 'CONTEXTO · AUDIENCIA · OBJETIVOS',
        },
        {
          number: '02',
          title: 'DEFINIR',
          description:
            'Identificamos la dirección digital adecuada, la estructura y el alcance exacto del proyecto.',
          focusTag: 'ARQUITECTURA · ALCANCE · DIRECCIÓN',
        },
        {
          number: '03',
          title: 'DISEÑAR Y DESARROLLAR',
          description:
            'Transformamos la estrategia en una experiencia digital cuidada, rápida y plenamente funcional.',
          focusTag: 'DIRECCIÓN DE ARTE · CÓDIGO · QA',
        },
        {
          number: '04',
          title: 'LANZAR Y EVOLUCIONAR',
          description:
            'Publicamos su proyecto y le acompañamos para mejorarlo a medida que su negocio crece.',
          focusTag: 'DESPLIEGUE · SOPORTE · MEJORA',
        },
      ],
    },
    whyVeyora: {
      eyebrow: 'POR QUÉ VEYORA',
      headline: 'DISEÑO CON CRITERIO. TECNOLOGÍA CON PROPÓSITO.',
      statement:
        'No vendemos plantillas masivas. Abordamos cada proyecto como un activo comercial diseñado para elevar cómo los clientes perciben e interactúan con su empresa.',
      items: [
        {
          number: '01',
          title: 'VISIÓN ORIENTADA AL NEGOCIO',
          description: 'Partimos del objetivo comercial real, no únicamente de la estética visual.',
        },
        {
          number: '02',
          title: 'DISEÑO INTENCIONAL',
          description: 'Cada elemento visual e interactivo tiene una razón clara para existir.',
        },
        {
          number: '03',
          title: 'SOLUCIONES A MEDIDA',
          description: 'Adaptamos la experiencia digital a las necesidades reales de cada empresa.',
        },
        {
          number: '04',
          title: 'COLABORACIÓN DIRECTA',
          description:
            'Comunicación clara y relación de trabajo cercana durante todo el proyecto.',
        },
      ],
    },
    founder: {
      eyebrow: 'SOBRE EL FUNDADOR',
      headline: 'LA AMBICIÓN DE CONSTRUIR ALGO CON SENTIDO.',
      name: 'Mohamed Saad',
      role: 'Fundador — VEYORA DIGITAL',
      paragraphs: [
        'VEYORA DIGITAL fue fundado por Mohamed Saad con una ambición clara: ayudar a las empresas a aprovechar mejor la tecnología digital.',
        'Impulsado por el interés en los negocios, el diseño y la tecnología, el estudio une pensamiento estratégico y desarrollo digital moderno para crear experiencias útiles, elegantes y construidas en torno a necesidades empresariales reales.',
        'La visión es sencilla: entregar un trabajo que las empresas se sientan orgullosas de presentar y que sus clientes disfruten utilizando.',
      ],
      placeholderCaption: 'ESTUDIO VEYORA DIGITAL · COMPOSICIÓN ARQUITECTÓNICA',
      locationValue: 'Con base en Marruecos · Proyectos internacionales',
    },
    expectations: {
      eyebrow: 'EXPERIENCIA DE CLIENTE',
      headline: 'LA CONFIANZA SE CONSTRUYE A TRAVÉS DEL TRABAJO.',
      subheadline: 'QUÉ PUEDE ESPERAR',
      note: 'En lugar de publicar testimonios inventados, nos comprometemos con cinco estándares concretos en cada proyecto — reservando este espacio para reseñas verificadas de clientes.',
      items: [
        {
          number: '01',
          title: 'Comunicación clara en todo el proyecto',
          detail: 'Actualizaciones directas, hitos estructurados y diálogo ágil desde el primer día.',
        },
        {
          number: '02',
          title: 'Recomendaciones a medida',
          detail: 'Asesoramiento honesto centrado en lo que realmente aporta valor a su negocio.',
        },
        {
          number: '03',
          title: 'Alcance y entregables transparentes',
          detail: 'Cada funcionalidad, plazo y entregable definido con claridad antes de empezar.',
        },
        {
          number: '04',
          title: 'Diseño y desarrollo cuidados al detalle',
          detail: 'Tipografía precisa, excelente experiencia móvil, accesibilidad y velocidad.',
        },
        {
          number: '05',
          title: 'Acompañamiento tras el lanzamiento',
          detail: 'Entrega ordenada, mantenimiento opcional y evolución continua junto a su empresa.',
        },
      ],
    },
    contact: {
      eyebrow: 'CONSULTA DE PROYECTO',
      headline: 'CONSTRUYAMOS ALGO QUE REALMENTE IMPORTE.',
      supporting:
        'Cuéntenos sobre su negocio y lo que desea lograr. Exploraremos juntos la dirección digital adecuada.',
      directTitle: '¿PREFIERE UNA CONVERSACIÓN DIRECTA?',
      whatsappCta: 'ESCRIBIR POR WHATSAPP',
      whatsappSub: 'La vía más rápida para iniciar una conversación directa con el estudio.',
      whatsappPrefill:
        'Hola VEYORA DIGITAL, me gustaría hablar sobre un proyecto digital para mi empresa.',
      emailLabel: 'EMAIL DEL ESTUDIO',
      locationLabel: 'BASE Y ALCANCE',
      locationValue: 'Marruecos · Internacional',
      responseNote:
        'Cada solicitud es revisada directamente por Mohamed Saad con una respuesta personalizada.',
      stepLabel: 'Paso',
      ofLabel: 'de',
      steps: {
        step1Title: 'Sus Datos',
        step2Title: 'Categoría de Negocio',
        step3Title: 'Qué Necesita',
        step4Title: 'Presupuesto Estimado',
        step5Title: 'Sobre Su Proyecto',
      },
      fields: {
        nameLabel: 'Su nombre',
        namePlaceholder: 'ej. Karim Bennani',
        businessLabel: 'Nombre de su empresa',
        businessPlaceholder: 'ej. Maison Atlas Hospitality',
        emailLabel: 'Su correo electrónico',
        emailHint: 'Formato: nombre@empresa.com',
        emailPlaceholder: 'nombre@empresa.com',
        phoneLabel: 'Su teléfono / WhatsApp',
        phoneHint: 'Incluya prefijo internacional si corresponde (ej. +34 6... o +212 6...)',
        phonePlaceholder: '+34 600 000 000',
        categoryLegend: '¿Qué categoría describe mejor su negocio?',
        needsLegend: '¿Qué necesita para su proyecto?',
        needsHint: 'Puede seleccionar una o varias opciones.',
        budgetLegend: 'Presupuesto estimado del proyecto',
        messageLabel: 'Cuéntenos sobre su proyecto',
        messageHint: 'Comparta contexto, objetivos, plazos o enlace a su web actual si dispone de una.',
        messagePlaceholder:
          'Describa a qué se dedica su negocio, qué desea crear o mejorar y su calendario ideal...',
        privacyLabelPre:
          'Acepto que VEYORA DIGITAL trate mis datos para responder a esta solicitud conforme a la ',
        privacyLinkText: 'Política de Privacidad',
        privacyLabelPost: '.',
      },
      categories: {
        hospitality: 'Hotelería y Turismo',
        restaurant: 'Restaurante y Cafetería',
        beauty: 'Belleza y Bienestar',
        healthcare: 'Salud y Clínica',
        realestate: 'Inmobiliaria',
        automotive: 'Automoción',
        education: 'Educación y Formación',
        other: 'Otro sector',
      },
      needs: {
        website: 'Sitio web',
        booking: 'Sistema de reservas',
        catalog: 'Catálogo o menú digital',
        platform: 'Plataforma de negocio',
        optimization: 'Optimización digital',
        custom: 'Solución personalizada',
      },
      budgets: {
        'under-3k': 'Menos de 3.000 MAD',
        '3k-6k': '3.000 – 6.000 MAD',
        '6k-10k': '6.000 – 10.000 MAD',
        '10k-20k': '10.000 – 20.000 MAD',
        'above-20k': 'Más de 20.000 MAD',
        unsure: 'Aún no lo tengo claro',
      },
      buttons: {
        next: 'CONTINUAR',
        back: 'ATRÁS',
        submit: 'ENVIAR SOLICITUD DE PROYECTO',
        submitting: 'ENVIANDO SOLICITUD...',
        newInquiry: 'ENVIAR OTRA CONSULTA',
        sendViaWhatsappFallback: 'ENVIAR ESTE BRIEF POR WHATSAPP',
        sendViaEmailFallback: 'ENVIAR ESTE BRIEF POR EMAIL',
      },
      errors: {
        name: 'Por favor, introduzca su nombre (mínimo 2 caracteres).',
        businessName: 'Por favor, indique el nombre de su empresa.',
        email: 'Por favor, introduzca un correo electrónico válido (ej. nombre@empresa.com).',
        phone: 'Por favor, introduzca un número de teléfono o WhatsApp válido.',
        category: 'Seleccione una categoría de negocio para continuar.',
        needs: 'Seleccione al menos un área en la que podamos ayudarle.',
        budget: 'Seleccione un rango de presupuesto estimado (o « Aún no lo tengo claro »).',
        message: 'Comparta una breve descripción de su proyecto (mínimo 15 caracteres).',
        privacyConsent: 'Confirme el consentimiento de privacidad antes de enviar la solicitud.',
        submissionFailedTitle: 'No pudimos transmitir su solicitud automáticamente.',
        submissionFailedBody:
          'Sus respuestas se han conservado. Puede reintentarlo en unos segundos o enviar su brief completo directamente por WhatsApp o Email con un solo clic.',
        rateLimitedBody:
          'Se han recibido demasiadas solicitudes recientes. Espere unos minutos o escríbanos directamente por WhatsApp.',
      },
      success: {
        badge: 'SOLICITUD REGISTRADA Y RECIBIDA',
        title: 'Gracias. Su solicitud de proyecto ha quedado registrada.',
        body: 'Hemos guardado los detalles de su proyecto y los revisaremos con atención para responderle con los siguientes pasos.',
        referenceLabel: 'Referencia de solicitud',
        directWhatsappFollowup: 'CONTINUAR EN WHATSAPP CON SU REFERENCIA',
      },
    },
    finalCta: {
      eyebrow: 'SIGUIENTE PASO',
      headline: 'SU PRÓXIMO MOVIMIENTO DIGITAL COMIENZA AQUÍ.',
      supporting: 'Convirtamos su próxima idea en una experiencia digital digna de recordar.',
      button: 'INICIAR UNA CONVERSACIÓN',
    },
    footer: {
      tagline: 'Estudio digital independiente. Construido en torno a la ambición.',
      navHeading: 'Navegación',
      servicesHeading: 'Servicios',
      contactHeading: 'Contacto',
      socialHeading: 'Social',
      legalHeading: 'Legal',
      location: 'Marruecos · Internacional',
      whatsappDirect: 'WhatsApp Directo',
      socialSoon: 'Próximamente',
      socialUnconfiguredHint:
        'El perfil oficial se publicará próximamente — contáctenos directamente por WhatsApp o Email.',
      servicesList: [
        { label: 'Desarrollo de Sitios Web', need: 'website' },
        { label: 'Experiencias de Reserva', need: 'booking' },
        { label: 'Soluciones Digitales de Negocio', need: 'catalog' },
        { label: 'Plataformas a Medida', need: 'platform' },
      ],
      privacyPolicy: 'Política de Privacidad',
      termsConditions: 'Términos y Condiciones',
      backToTop: 'Volver arriba ↑',
      copyright: '© 2026 VEYORA DIGITAL. Todos los derechos reservados.',
    },
    whatsappFloat: {
      ariaLabel: 'Hablar con VEYORA DIGITAL por WhatsApp',
      tooltip: 'Hablar de un proyecto por WhatsApp',
      prefillMessage:
        'Hola VEYORA DIGITAL, estoy interesado en hablar sobre un proyecto con ustedes.',
    },
    legal: {
      backToStudio: '← Volver al Estudio',
      lastUpdatedLabel: 'Última actualización',
      lastUpdatedDate: '2026',
      privacy: {
        title: 'POLÍTICA DE PRIVACIDAD',
        intro:
          'VEYORA DIGITAL respeta su privacidad y trata todas las consultas profesionales con estricta confidencialidad.',
        sections: [
          {
            heading: '01. Información que Recopilamos',
            body: 'Cuando envía una solicitud de proyecto a través de nuestro sitio web, recopilamos únicamente los datos que usted nos facilita expresamente: nombre, nombre de empresa, correo electrónico, teléfono/WhatsApp, categoría empresarial, servicios requeridos, rango orientativo de presupuesto y descripción del proyecto.',
          },
          {
            heading: '02. Uso de la Información',
            body: 'Utilizamos los datos enviados exclusivamente para analizar sus necesidades, responder a su consulta y preparar propuestas digitales a medida. Nunca vendemos ni cedemos sus datos a terceros.',
          },
          {
            heading: '03. Almacenamiento y Confidencialidad',
            body: 'Las solicitudes registradas se almacenan de forma segura con acceso restringido al estudio VEYORA DIGITAL.',
          },
          {
            heading: '04. Sus Derechos y Contacto',
            body: 'Puede solicitar en cualquier momento el acceso, rectificación o eliminación de la información enviada escribiendo directamente a nuestro correo electrónico.',
          },
        ],
      },
      terms: {
        title: 'TÉRMINOS Y CONDICIONES',
        intro:
          'Estos términos regulan el uso del sitio web oficial de VEYORA DIGITAL y las consultas iniciales de proyecto.',
        sections: [
          {
            heading: '01. Identidad del Estudio',
            body: 'Este sitio web presenta los servicios, proyectos reales seleccionados y conceptos exploratorios de VEYORA DIGITAL, estudio digital independiente fundado por Mohamed Saad con base en Marruecos y alcance internacional.',
          },
          {
            heading: '02. Propiedad Intelectual',
            body: 'Todas las composiciones visuales, marcas, conceptos de interfaz, textos y código fuente de este sitio (excluyendo marcas de clientes terceros como Bombay Marrakech) son propiedad intelectual de VEYORA DIGITAL.',
          },
          {
            heading: '03. Transparencia del Portafolio',
            body: 'Los trabajos reales para clientes y los conceptos internos del estudio se identifican explícitamente. El envío de una consulta mediante el formulario no constituye un contrato comercial vinculante hasta la firma mutua de una propuesta formal.',
          },
          {
            heading: '04. Enlaces Externos',
            body: 'Los enlaces a sitios web de clientes en producción o plataformas externas como WhatsApp se facilitan para verificación directa y comodidad de contacto.',
          },
        ],
      },
    },
  },
};
