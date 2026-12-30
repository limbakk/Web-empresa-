export type Locale = 'es-ES' | 'en';

export type CategoryKey =
  | 'websites'
  | 'applications'
  | 'maintenance'
  | 'seo'
  | 'social'
  | 'media'
  | 'merchandising'
  | 'ai';

export type RouteId =
  | 'home'
  | 'services'
  | 'serviceWebsites'
  | 'serviceApplications'
  | 'serviceMaintenance'
  | 'serviceSeo'
  | 'serviceSocial'
  | 'serviceMedia'
  | 'serviceMerchandising'
  | 'serviceAi'
  | 'pricing'
  | 'projects'
  | 'process'
  | 'about'
  | 'faq'
  | 'contact'
  | 'legalNotice'
  | 'privacyPolicy'
  | 'cookiePolicy'
  | 'termsOfService';

export type LegalRouteId =
  | 'legalNotice'
  | 'privacyPolicy'
  | 'cookiePolicy'
  | 'termsOfService';

export const LEGAL_ROUTE_IDS: LegalRouteId[] = [
  'legalNotice',
  'privacyPolicy',
  'cookiePolicy',
  'termsOfService',
];

export const ROUTE_IDS: RouteId[] = [
  'home',
  'services',
  'serviceWebsites',
  'serviceApplications',
  'serviceMaintenance',
  'serviceSeo',
  'serviceSocial',
  'serviceMedia',
  'serviceMerchandising',
  'serviceAi',
  'pricing',
  'projects',
  'process',
  'about',
  'faq',
  'contact',
  ...LEGAL_ROUTE_IDS,
];

export const SERVICE_ROUTE_BY_KEY: Record<CategoryKey, RouteId> = {
  websites: 'serviceWebsites',
  applications: 'serviceApplications',
  maintenance: 'serviceMaintenance',
  seo: 'serviceSeo',
  social: 'serviceSocial',
  media: 'serviceMedia',
  merchandising: 'serviceMerchandising',
  ai: 'serviceAi',
};

export const SERVICE_KEY_BY_ROUTE: Partial<Record<RouteId, CategoryKey>> = {
  serviceWebsites: 'websites',
  serviceApplications: 'applications',
  serviceMaintenance: 'maintenance',
  serviceSeo: 'seo',
  serviceSocial: 'social',
  serviceMedia: 'media',
  serviceMerchandising: 'merchandising',
  serviceAi: 'ai',
};

export const ROUTE_PATHS: Record<RouteId, Record<Locale, string>> = {
  home: {'es-ES': '/', en: '/en/'},
  services: {'es-ES': '/servicios/', en: '/en/services/'},
  serviceWebsites: {
    'es-ES': '/servicios/web-profesionales/',
    en: '/en/services/business-websites/',
  },
  serviceApplications: {
    'es-ES': '/servicios/soluciones-digitales/',
    en: '/en/services/custom-solutions/',
  },
  serviceMaintenance: {
    'es-ES': '/servicios/mantenimiento/',
    en: '/en/services/maintenance/',
  },
  serviceSeo: {
    'es-ES': '/servicios/seo-aeo/',
    en: '/en/services/seo-aeo/',
  },
  serviceSocial: {
    'es-ES': '/servicios/redes-sociales-presencia-digital/',
    en: '/en/services/social-media-digital-presence/',
  },
  serviceMedia: {
    'es-ES': '/servicios/fotografia-video-contenido/',
    en: '/en/services/photography-video-content/',
  },
  serviceMerchandising: {
    'es-ES': '/servicios/merchandising-productos-personalizados/',
    en: '/en/services/merchandising-custom-products/',
  },
  serviceAi: {
    'es-ES': '/servicios/inteligencia-artificial-asistentes-virtuales/',
    en: '/en/services/artificial-intelligence-virtual-assistants/',
  },
  pricing: {'es-ES': '/precios/', en: '/en/pricing/'},
  projects: {'es-ES': '/proyectos/', en: '/en/projects/'},
  process: {'es-ES': '/como-trabajamos/', en: '/en/how-we-work/'},
  about: {'es-ES': '/agencia/', en: '/en/about/'},
  faq: {'es-ES': '/preguntas-frecuentes/', en: '/en/faq/'},
  contact: {'es-ES': '/contacto/', en: '/en/contact/'},
  legalNotice: {'es-ES': '/aviso-legal/', en: '/en/legal-notice/'},
  privacyPolicy: {'es-ES': '/politica-de-privacidad/', en: '/en/privacy-policy/'},
  cookiePolicy: {'es-ES': '/politica-de-cookies/', en: '/en/cookie-policy/'},
  termsOfService: {
    'es-ES': '/condiciones-de-contratacion/',
    en: '/en/terms-of-service/',
  },
};

export const SERVICE_QUERY_PARAM: Record<Locale, string> = {
  'es-ES': 'servicio',
  en: 'service',
};

export const NOT_FOUND_PATHS: Record<Locale, string> = {
  'es-ES': '/404.html',
  en: '/en/404.html',
};

export const NOT_FOUND_META: Record<Locale, {title: string; description: string}> = {
  'es-ES': {
    title: 'Página no encontrada (404) — [Nombre de la Agencia]',
    description:
      'La dirección solicitada no existe o ha cambiado. Vuelve al inicio o explora nuestros ocho servicios.',
  },
  en: {
    title: 'Page Not Found (404) — [Agency Name]',
    description:
      'The requested page could not be found. Return home or browse our eight service areas.',
  },
};

export const CANONICAL_DOMAIN_PLACEHOLDER = 'https://[dominio.com]';

export function normalizePathname(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0] || '/';
  if (clean === '/') return '/';
  const collapsed = clean.replace(/\/{2,}/g, '/');
  return collapsed.endsWith('/') ? collapsed : `${collapsed}/`;
}

export function getRoutePath(routeId: RouteId, locale: Locale): string {
  return ROUTE_PATHS[routeId][locale];
}

export function getContactUrl(locale: Locale, scope?: CategoryKey): string {
  const base = ROUTE_PATHS.contact[locale];
  if (!scope) return base;
  return `${base}?${SERVICE_QUERY_PARAM[locale]}=${encodeURIComponent(scope)}`;
}

export function resolveRouteFromPath(rawPathname: string): {
  routeId: RouteId | 'notFound';
  locale: Locale;
} {
  const rawClean = rawPathname.split('?')[0].split('#')[0] || '/';
  if (rawClean === '/en/404.html' || rawClean === '/en/404' || rawClean === '/en/404/') {
    return {routeId: 'notFound', locale: 'en'};
  }
  if (rawClean === '/404.html' || rawClean === '/404' || rawClean === '/404/') {
    return {routeId: 'notFound', locale: 'es-ES'};
  }

  const pathname = normalizePathname(rawPathname);
  const pathLocale: Locale = pathname === '/en/' || pathname.startsWith('/en/') ? 'en' : 'es-ES';

  for (const routeId of ROUTE_IDS) {
    if (ROUTE_PATHS[routeId][pathLocale] === pathname) {
      return {routeId, locale: pathLocale};
    }
  }

  return {routeId: 'notFound', locale: pathLocale};
}

export interface RouteBreadcrumbItem {
  label: string;
  routeId: RouteId;
}

export interface RouteFaqEntry {
  question: string;
  answer: string;
}

export interface RouteSeoEntry {
  title: string;
  description: string;
  pageType: 'WebPage' | 'CollectionPage' | 'AboutPage' | 'ContactPage';
  breadcrumbs: RouteBreadcrumbItem[];
  /** When true, emits `noindex, follow` and excludes the route from sitemap.xml until approved. */
  noIndexDraft?: boolean;
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  faqItems?: RouteFaqEntry[];
}

export const GLOBAL_BRAND_META: Record<
  Locale,
  {
    name: string;
    orgDescription: string;
    offerCatalogName: string;
    email: string;
    phone: string;
    areaServed: string;
    ogLocale: string;
    ogLocaleAlternate: string;
    knowsAbout: string[];
    services: {name: string; description: string; routeId: RouteId}[];
  }
> = {
  'es-ES': {
    name: '[Nombre de la Agencia]',
    orgDescription:
      'Agencia digital independiente especializada en webs profesionales, soluciones digitales a medida, mantenimiento web, SEO y AEO, redes sociales, fotografía y vídeo, merchandising personalizado e inteligencia artificial con asistentes virtuales.',
    offerCatalogName: 'Servicios digitales y de marca',
    email: '[correo@dominio.com]',
    phone: '[Teléfono]',
    areaServed: '[Área de servicio]',
    ogLocale: 'es_ES',
    ogLocaleAlternate: 'en_US',
    knowsAbout: [
      'Desarrollo de sitios web para empresas',
      'Soluciones y aplicaciones digitales a medida',
      'Mantenimiento y mejora continua de sitios web',
      'SEO técnico y de contenidos',
      'AEO (optimización para motores de respuesta)',
      'Gestión de redes sociales y presencia digital',
      'Google Business Profile y reputación online',
      'Fotografía, vídeo y contenido visual para empresas',
      'Diseño de merchandising y productos personalizados',
      'Chatbots informativos y asistentes virtuales para sitios web',
    ],
    services: [
      {
        name: 'Webs profesionales para empresas',
        description:
          'Diseño y desarrollo de sitios web corporativos claros, rápidos, accesibles y adaptados a cualquier dispositivo.',
        routeId: 'serviceWebsites',
      },
      {
        name: 'Soluciones y aplicaciones digitales a medida',
        description:
          'Aplicaciones web, portales y herramientas internas diseñadas en torno a los procesos reales de cada negocio.',
        routeId: 'serviceApplications',
      },
      {
        name: 'Mantenimiento y mejora web',
        description:
          'Soporte técnico continuo, actualizaciones, corrección de incidencias y mejoras de rendimiento y accesibilidad.',
        routeId: 'serviceMaintenance',
      },
      {
        name: 'Servicios de SEO y AEO',
        description:
          'Optimización técnica, estructura semántica, datos estructurados y contenidos claros para buscadores y motores de respuesta.',
        routeId: 'serviceSeo',
      },
      {
        name: 'Redes sociales y presencia digital',
        description:
          'Planificación y gestión de cuentas sociales, optimización de Google Business Profile y seguimiento de reseñas, con campañas publicitarias definidas aparte.',
        routeId: 'serviceSocial',
      },
      {
        name: 'Fotografía, vídeo y producción de contenido',
        description:
          'Coordinación y producción de fotografía gastronómica, de producto, de espacios y equipo, vídeo promocional y reels para webs, cartas y redes.',
        routeId: 'serviceMedia',
      },
      {
        name: 'Merchandising y productos personalizados',
        description:
          'Diseño de artículos personalizados, camisetas, tazas, bolsas y materiales corporativos con producción física coordinada con proveedores externos.',
        routeId: 'serviceMerchandising',
      },
      {
        name: 'Inteligencia Artificial y Asistentes Virtuales',
        description:
          'Asistente virtual / chatbot de complejidad media integrado en la web para responder preguntas frecuentes a partir de la documentación del negocio y derivar a WhatsApp o contacto.',
        routeId: 'serviceAi',
      },
    ],
  },
  en: {
    name: '[Agency Name]',
    orgDescription:
      'Independent digital agency specializing in business websites, custom digital applications, website maintenance, SEO and AEO, social media, photography and video, custom merchandising, and artificial intelligence & virtual assistants.',
    offerCatalogName: 'Digital & Brand Services',
    email: '[email@domain.com]',
    phone: '[Phone]',
    areaServed: '[Service Area]',
    ogLocale: 'en_US',
    ogLocaleAlternate: 'es_ES',
    knowsAbout: [
      'Business website development',
      'Custom digital solutions and web applications',
      'Website maintenance and continuous improvement',
      'Technical and content SEO',
      'AEO (Answer Engine Optimization)',
      'Social media management and digital presence',
      'Google Business Profile and online reputation',
      'Food, product, and commercial photography and video',
      'Custom branded merchandise and corporate products',
      'Website AI chatbots and virtual assistants',
    ],
    services: [
      {
        name: 'Professional websites for businesses',
        description:
          'Clear, fast, accessible business websites designed to communicate value quickly and earn qualified enquiries.',
        routeId: 'serviceWebsites',
      },
      {
        name: 'Custom digital solutions and applications',
        description:
          'Web applications, portals, and tailored tools built around how your team actually operates.',
        routeId: 'serviceApplications',
      },
      {
        name: 'Website maintenance and improvements',
        description:
          'Practical technical care, updates, bug fixes, and steady speed, contrast, and accessibility improvements.',
        routeId: 'serviceMaintenance',
      },
      {
        name: 'SEO and AEO services',
        description:
          'Technical hygiene, valid Schema.org data, and clear answer-ready copy for search engines and AI answer systems.',
        routeId: 'serviceSeo',
      },
      {
        name: 'Social Media & Digital Presence',
        description:
          'Social account management, content planning, Google Business Profile optimization, and review management, with paid advertising scoped separately.',
        routeId: 'serviceSocial',
      },
      {
        name: 'Photography, Video & Content Production',
        description:
          'Food, product, venue, and team photography, promotional video, and reels for websites, menus, and campaigns, coordinated with external specialists when required.',
        routeId: 'serviceMedia',
      },
      {
        name: 'Merchandising & Custom Products',
        description:
          'Custom branded merchandise design including apparel, mugs, tote bags, and corporate promotional materials produced via external printing partners.',
        routeId: 'serviceMerchandising',
      },
      {
        name: 'Artificial Intelligence & Virtual Assistants',
        description:
          'Medium-complexity website AI chatbot answering visitor questions from client-provided business documentation and directing enquiries to WhatsApp or contact forms.',
        routeId: 'serviceAi',
      },
    ],
  },
};

export const ROUTE_SEO_MANIFEST: Record<RouteId, Record<Locale, RouteSeoEntry>> = {
  home: {
    'es-ES': {
      title: '[Nombre de la Agencia] — Webs, Apps, Mantenimiento y SEO',
      description:
        'Agencia digital independiente. Webs profesionales para empresas, aplicaciones a medida, mantenimiento web y servicios de SEO y AEO con trato directo.',
      pageType: 'WebPage',
      breadcrumbs: [],
    },
    en: {
      title: '[Agency Name] — Websites, Custom Apps, Maintenance & SEO',
      description:
        'Independent digital agency building business websites, custom digital applications, website maintenance, and SEO & AEO with a clear, practical approach.',
      pageType: 'WebPage',
      breadcrumbs: [],
    },
  },
  services: {
    'es-ES': {
      title: 'Servicios digitales y de marca — [Nombre de la Agencia]',
      description:
        'Ocho líneas de servicio: webs profesionales, apps a medida, mantenimiento, SEO/AEO, redes sociales, fotografía y vídeo, merchandising e IA y asistentes virtuales.',
      pageType: 'CollectionPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Servicios', routeId: 'services'},
      ],
    },
    en: {
      title: 'Digital & Brand Services — [Agency Name]',
      description:
        'Explore our eight service areas: business websites, custom apps, maintenance, SEO & AEO, social media, photography & video, merchandising, and AI & virtual assistants.',
      pageType: 'CollectionPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Services', routeId: 'services'},
      ],
    },
  },
  serviceWebsites: {
    'es-ES': {
      title: 'Webs profesionales para empresas — [Nombre de la Agencia]',
      description:
        'Diseño y desarrollo de webs corporativas rápidas, accesibles y orientadas a generar consultas cualificadas desde móvil y escritorio.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Servicios', routeId: 'services'},
        {label: 'Webs profesionales', routeId: 'serviceWebsites'},
      ],
      serviceSchema: {
        name: 'Webs profesionales para empresas',
        description:
          'Diseño y desarrollo de sitios web corporativos claros, rápidos, accesibles y adaptados a cualquier dispositivo.',
        serviceType: 'Web Design & Development',
      },
      faqItems: [
        {
          question: '¿La web funcionará bien en móvil y escritorio?',
          answer:
            'Sí. Diseñamos con enfoque mobile-first para que la lectura, la navegación y los formularios resulten cómodos desde pantallas pequeñas hasta monitores amplios.',
        },
        {
          question: '¿La web incluye una base técnica de SEO?',
          answer:
            'Sí. Cada sitio se entrega con HTML semántico, encabezados ordenados, metadatos base, URLs limpias y buen rendimiento de carga.',
        },
        {
          question: '¿Podéis rehacer una web antigua sin perder claridad?',
          answer:
            'Sí. Revisamos qué contenido funciona, simplificamos la estructura y planteamos una nueva web centrada en explicar tus servicios y facilitar el contacto.',
        },
      ],
    },
    en: {
      title: 'Business Websites — [Agency Name]',
      description:
        'Fast, accessible, mobile-first business websites structured to explain your value clearly and turn visits into qualified enquiries.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Services', routeId: 'services'},
        {label: 'Business Websites', routeId: 'serviceWebsites'},
      ],
      serviceSchema: {
        name: 'Professional websites for businesses',
        description:
          'Clear, fast, accessible business websites designed to communicate value quickly and earn qualified enquiries.',
        serviceType: 'Web Design & Development',
      },
      faqItems: [
        {
          question: 'Will the website work smoothly on mobile and desktop?',
          answer:
            'Yes. We design mobile-first so navigation, readability, and enquiry forms stay comfortable from compact phones to wide desktop screens.',
        },
        {
          question: 'Is foundational technical SEO included?',
          answer:
            'Yes. Every website ships with semantic HTML, logical heading hierarchy, clean URLs, core metadata, and lean loading performance.',
        },
        {
          question: 'Can you replace an outdated website cleanly?',
          answer:
            'Yes. We audit what is worth keeping, remove clutter, and rebuild around clear positioning and direct enquiry paths.',
        },
      ],
    },
  },
  serviceApplications: {
    'es-ES': {
      title: 'Soluciones y apps a medida — [Nombre de la Agencia]',
      description:
        'Desarrollo de aplicaciones web, portales internos y herramientas digitales adaptadas a los procesos reales de tu empresa.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Servicios', routeId: 'services'},
        {label: 'Soluciones digitales', routeId: 'serviceApplications'},
      ],
      serviceSchema: {
        name: 'Soluciones y aplicaciones digitales a medida',
        description:
          'Aplicaciones web, portales y herramientas internas diseñadas en torno a los procesos reales de cada negocio.',
        serviceType: 'Custom Software Development',
      },
      faqItems: [
        {
          question: '¿Cuándo conviene una aplicación a medida frente a una herramienta estándar?',
          answer:
            'Cuando los procesos reales de tu equipo dependen de hojas sueltas o programas rígidos que generan errores, duplicidades o tiempo perdido.',
        },
        {
          question: '¿Se puede empezar con un alcance reducido?',
          answer:
            'Sí. Recomendamos construir primero la base funcional más útil y validar el flujo real antes de añadir extras innecesarios.',
        },
        {
          question: '¿Incluís documentación para mantenerla después?',
          answer:
            'Sí. Entregamos una estructura ordenada y documentación práctica para facilitar el mantenimiento y futuras mejoras.',
        },
      ],
    },
    en: {
      title: 'Custom Digital Solutions & Apps — [Agency Name]',
      description:
        'Tailored web applications, client portals, and internal tools built around how your business actually operates.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Services', routeId: 'services'},
        {label: 'Custom Solutions', routeId: 'serviceApplications'},
      ],
      serviceSchema: {
        name: 'Custom digital solutions and applications',
        description:
          'Web applications, portals, and tailored tools built around how your team actually operates.',
        serviceType: 'Custom Software Development',
      },
      faqItems: [
        {
          question: 'When does a custom web app make more sense than off-the-shelf software?',
          answer:
            'When your team spends unnecessary time patching together spreadsheets or rigid tools that do not fit your actual workflows.',
        },
        {
          question: 'Can we start with a focused first version?',
          answer:
            'Yes. Scoping the essential workflow first keeps costs fair and lets your team validate the tool before adding complexity.',
        },
        {
          question: 'Do you provide handover documentation?',
          answer:
            'Yes. We deliver maintainable structure and plain-language notes so your solution stays easy to support over time.',
        },
      ],
    },
  },
  serviceMaintenance: {
    'es-ES': {
      title: 'Mantenimiento y mejora web — [Nombre de la Agencia]',
      description:
        'Corrección de incidencias, actualizaciones, mejoras móviles, velocidad y accesibilidad sobre tu sitio web existente.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Servicios', routeId: 'services'},
        {label: 'Mantenimiento web', routeId: 'serviceMaintenance'},
      ],
      serviceSchema: {
        name: 'Mantenimiento y mejora web',
        description:
          'Soporte técnico continuo, actualizaciones, corrección de incidencias y mejoras de rendimiento y accesibilidad.',
        serviceType: 'Website Maintenance & Support',
      },
      faqItems: [
        {
          question: '¿Es necesario rehacer toda la web para mejorarla?',
          answer:
            'No siempre. Muchas webs ganan estabilidad, legibilidad móvil y credibilidad con correcciones puntuales y mejoras progresivas.',
        },
        {
          question: '¿Qué tipo de tareas cubre el mantenimiento?',
          answer:
            'Revisiones técnicas, resolución de errores, actualizaciones de contenido, mejoras de contraste, accesibilidad y optimización de velocidad según lo acordado.',
        },
        {
          question: '¿Imponéis cuotas fijas o permanencias?',
          answer:
            'Definimos la modalidad de colaboración según lo que tu web necesite realmente, con alcance claro antes de iniciar cualquier trabajo.',
        },
      ],
    },
    en: {
      title: 'Website Maintenance & Improvements — [Agency Name]',
      description:
        'Targeted bug fixes, updates, mobile polish, speed improvements, and accessibility care on top of your existing website.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Services', routeId: 'services'},
        {label: 'Maintenance', routeId: 'serviceMaintenance'},
      ],
      serviceSchema: {
        name: 'Website maintenance and improvements',
        description:
          'Practical technical care, updates, bug fixes, and steady speed, contrast, and accessibility improvements.',
        serviceType: 'Website Maintenance & Support',
      },
      faqItems: [
        {
          question: 'Do we need a full rebuild to fix our website?',
          answer:
            'Not always. Many live sites regain stability, mobile clarity, and trust through targeted fixes and steady improvements.',
        },
        {
          question: 'What tasks are typically covered?',
          answer:
            'Technical checks, bug fixes, content updates, layout polish, contrast/accessibility improvements, and performance tuning scoped to your site.',
        },
        {
          question: 'Are fixed retainers or long lock-ins required?',
          answer:
            'We match the working arrangement to your actual needs and define the exact scope before starting any work.',
        },
      ],
    },
  },
  serviceSeo: {
    'es-ES': {
      title: 'Servicios de SEO y AEO — [Nombre de la Agencia]',
      description:
        'SEO técnico, estructura semántica, datos estructurados Schema.org y contenidos claros para buscadores y sistemas de respuesta con IA.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Servicios', routeId: 'services'},
        {label: 'SEO y AEO', routeId: 'serviceSeo'},
      ],
      serviceSchema: {
        name: 'Servicios de SEO y AEO',
        description:
          'Optimización técnica, estructura semántica, datos estructurados y contenidos claros para buscadores y motores de respuesta.',
        serviceType: 'Search Engine & Answer Engine Optimization',
      },
      faqItems: [
        {
          question: '¿Qué diferencia hay entre SEO y AEO?',
          answer:
            'El SEO optimiza la estructura técnica, el rastreo y los contenidos para buscadores tradicionales. El AEO organiza definiciones claras, preguntas frecuentes y datos estructurados para facilitar la interpretación en sistemas de respuesta con IA.',
        },
        {
          question: '¿Garantizáis primeras posiciones o aparecer en respuestas de IA?',
          answer:
            'No. Ningún proveedor honesto puede garantizar posiciones concretas ni recomendaciones automáticas de IA; trabajamos una base técnica y de contenido sólida y verificable.',
        },
        {
          question: '¿Trabajáis SEO y AEO en sitios bilingües?',
          answer:
            'Sí. Configuramos URLs independientes por idioma, canonical, hreflang recíproco, sitemap bilingüe y datos estructurados coherentes en cada idioma.',
        },
      ],
    },
    en: {
      title: 'SEO & AEO Services — [Agency Name]',
      description:
        'Technical SEO, semantic HTML, valid Schema.org data, and clear answer-ready copy for search engines and AI answer systems.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Services', routeId: 'services'},
        {label: 'SEO & AEO', routeId: 'serviceSeo'},
      ],
      serviceSchema: {
        name: 'SEO and AEO services',
        description:
          'Technical hygiene, valid Schema.org data, and clear answer-ready copy for search engines and AI answer systems.',
        serviceType: 'Search Engine & Answer Engine Optimization',
      },
      faqItems: [
        {
          question: 'What is the difference between SEO and AEO?',
          answer:
            'SEO improves technical structure, crawling, and content for traditional search engines. AEO organizes direct definitions, FAQs, and structured data so AI answer systems can interpret your services reliably.',
        },
        {
          question: 'Do you guarantee search rankings or AI recommendations?',
          answer:
            'No. No credible provider can guarantee rankings or automated AI citations. We focus on honest, durable technical and content foundations.',
        },
        {
          question: 'Can you optimize bilingual websites?',
          answer:
            'Yes. We set up independent URLs per language, reciprocal hreflang, canonical tags, bilingual sitemaps, and matched Schema.org graphs.',
        },
      ],
    },
  },
  serviceSocial: {
    'es-ES': {
      title: 'Redes sociales y presencia digital — [Nombre de la Agencia]',
      description:
        'Gestión de redes sociales, planificación de contenidos, optimización de Google Business Profile y gestión de reseñas. Publicidad pagada definida aparte.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Servicios', routeId: 'services'},
        {label: 'Redes sociales', routeId: 'serviceSocial'},
      ],
      serviceSchema: {
        name: 'Redes sociales y presencia digital',
        description:
          'Planificación y gestión de perfiles sociales, optimización de Google Business Profile y seguimiento de reputación y reseñas online.',
        serviceType: 'Social Media & Digital Presence Management',
      },
      faqItems: [
        {
          question: '¿Las campañas de Google Ads o publicidad están incluidas automáticamente?',
          answer:
            'No. Google Ads y otras campañas publicitarias en plataformas sociales se definen, presupuestan y contratan siempre como servicios independientes, sin incluir inversión publicitaria ni cuotas ocultas.',
        },
        {
          question: '¿Qué plataformas sociales se pueden cubrir?',
          answer:
            'Según el tipo de negocio y audiencia, el plan puede abarcar Instagram, Facebook, TikTok u otros canales relevantes acordados previamente en la propuesta.',
        },
        {
          question: '¿Qué incluye la optimización de Google Business Profile y reseñas?',
          answer:
            'Puesta a punto y actualización de la ficha, coherencia de datos básicos y apoyo en la respuesta y seguimiento de reseñas; el alcance mensual y tarifas exactas quedan pendientes de definición por proyecto.',
        },
      ],
    },
    en: {
      title: 'Social Media & Digital Presence — [Agency Name]',
      description:
        'Social media account management, content planning, Google Business Profile optimization, and online reputation and review management. Paid ads scoped separately.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Services', routeId: 'services'},
        {label: 'Social Media', routeId: 'serviceSocial'},
      ],
      serviceSchema: {
        name: 'Social Media & Digital Presence',
        description:
          'Social account management, content planning, Google Business Profile setup and updates, and online review management.',
        serviceType: 'Social Media & Digital Presence Management',
      },
      faqItems: [
        {
          question: 'Are Google Ads or paid social campaigns bundled automatically?',
          answer:
            'No. Google Ads and other paid advertising campaigns are strictly defined, quoted, and managed as separate services, excluding ad spend.',
        },
        {
          question: 'Which social platforms can be covered?',
          answer:
            'Depending on your audience and business goals, coverage may include Instagram, Facebook, TikTok, or other relevant platforms confirmed in the project scope.',
        },
        {
          question: 'What does Google Business Profile and review management include?',
          answer:
            'Profile setup, accurate business updates, and structured review monitoring and response workflows. Exact cadence, deliverables, and fees remain pending quote per engagement.',
        },
      ],
    },
  },
  serviceMedia: {
    'es-ES': {
      title: 'Fotografía, vídeo y producción de contenido — [Nombre de la Agencia]',
      description:
        'Fotografía gastronómica, de producto, de negocio y equipo, vídeos promocionales, reels y activos visuales para webs, cartas y campañas.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Servicios', routeId: 'services'},
        {label: 'Fotografía y vídeo', routeId: 'serviceMedia'},
      ],
      serviceSchema: {
        name: 'Fotografía, vídeo y producción de contenido',
        description:
          'Fotografía de producto y hostelería, imagen de empresa y equipo, vídeos promocionales, reels y piezas visuales coordinadas para web y redes.',
        serviceType: 'Photography & Video Production Coordination',
      },
      faqItems: [
        {
          question: '¿La fotografía y el vídeo se realizan siempre de forma interna?',
          answer:
            'No necesariamente. Cuando un encargo requiere rodaje en localización, equipo especializado o personal de producción física, se coordina con especialistas externos confirmados antes de presupuestar.',
        },
        {
          question: '¿Para qué canales se preparan los archivos entregados?',
          answer:
            'Según lo acordado en cada proyecto, los activos pueden prepararse para sitios web, cartas digitales o impresas, perfiles sociales, reels y campañas comerciales.',
        },
        {
          question: '¿Hay paquetes cerrados o tarifas fijas publicadas?',
          answer:
            'No todavía. Duración de sesión, número de piezas, edición, licencias de uso y tarifas exactas quedan pendientes de definir según las necesidades concretas de cada encargo.',
        },
      ],
    },
    en: {
      title: 'Photography, Video & Content Production — [Agency Name]',
      description:
        'Food, product, venue, and team photography, promotional videos, reels, and visual assets for websites, menus, and marketing campaigns.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Services', routeId: 'services'},
        {label: 'Photography & Video', routeId: 'serviceMedia'},
      ],
      serviceSchema: {
        name: 'Photography, Video & Content Production',
        description:
          'Food and product photography, venue and team imagery, promotional videos, reels, and visual assets for web, menus, and social channels.',
        serviceType: 'Photography & Video Production Coordination',
      },
      faqItems: [
        {
          question: 'Are photography and video shoots performed exclusively in-house?',
          answer:
            'No. Where on-location shoots, specialist lighting, or physical production crews are needed, execution is coordinated with external specialists confirmed before any quote is approved.',
        },
        {
          question: 'Where can the resulting visual assets be used?',
          answer:
            'Assets are prepared according to project scope for websites, digital or printed menus, social profiles, reels, and marketing campaigns.',
        },
        {
          question: 'Are fixed production packages or prices published?',
          answer:
            'Not yet. Session duration, deliverables, editing scope, usage rights, and exact pricing remain pending definition based on each project brief.',
        },
      ],
    },
  },
  serviceMerchandising: {
    'es-ES': {
      title: 'Merchandising y productos personalizados — [Nombre de la Agencia]',
      description:
        'Diseño de merchandising con marca, camisetas, tazas, bolsas, artículos promocionales y materiales corporativos con producción externa coordinada.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Servicios', routeId: 'services'},
        {label: 'Merchandising', routeId: 'serviceMerchandising'},
      ],
      serviceSchema: {
        name: 'Merchandising y productos personalizados',
        description:
          'Diseño de productos promocionales personalizados como camisetas, tazas, bolsas y materiales corporativos, coordinando fabricación externa.',
        serviceType: 'Custom Branded Merchandise Design',
      },
      faqItems: [
        {
          question: '¿Fabricáis o imprimís los productos físicos internamente?',
          answer:
            'No. La fabricación física, estampación, bordado, empaquetado y envío se realizan mediante proveedores y talleres externos especializados, coordinados una vez aprobado el diseño.',
        },
        {
          question: '¿Qué tipo de artículos se pueden diseñar?',
          answer:
            'Entre las opciones habituales se encuentran camisetas, tazas, bolsas de tela, artículos promocionales y materiales corporativos o publicitarios según disponibilidad de proveedor.',
        },
        {
          question: '¿Cuáles son los pedidos mínimos, plazos y precios?',
          answer:
            'Las cantidades mínimas, técnicas de marcaje, plazos de entrega, costes de producción y envío quedan pendientes de presupuesto en cada proyecto según producto y proveedor.',
        },
      ],
    },
    en: {
      title: 'Merchandising & Custom Products — [Agency Name]',
      description:
        'Custom branded merchandise design including t-shirts, mugs, tote bags, promotional items, and corporate materials with external production coordination.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Services', routeId: 'services'},
        {label: 'Merchandising', routeId: 'serviceMerchandising'},
      ],
      serviceSchema: {
        name: 'Merchandising & Custom Products',
        description:
          'Custom branded merchandise design covering apparel, mugs, bags, promotional items, and corporate materials with external manufacturing partners.',
        serviceType: 'Custom Branded Merchandise Design',
      },
      faqItems: [
        {
          question: 'Do you manufacture or print physical merchandise in-house?',
          answer:
            'No. Physical manufacturing, screen printing, embroidery, packaging, and fulfillment are carried out by external specialist suppliers once designs are approved.',
        },
        {
          question: 'What types of custom products can be designed?',
          answer:
            'Typical items include t-shirts, mugs, tote bags, promotional giveaways, and corporate or advertising materials, subject to supplier availability.',
        },
        {
          question: 'What are minimum order quantities, lead times, and prices?',
          answer:
            'Minimum quantities, printing methods, materials, turnaround times, shipping, and exact costs are all pending quotation per project and supplier.',
        },
      ],
    },
  },
  serviceAi: {
    'es-ES': {
      title: 'Inteligencia Artificial y Asistentes Virtuales — [Nombre de la Agencia]',
      description:
        'Chatbot informativo con IA de complejidad media integrado en tu web: responde sobre servicios, productos, horarios, precios y FAQs con tu documentación y deriva a WhatsApp o contacto.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Servicios', routeId: 'services'},
        {label: 'IA y asistentes virtuales', routeId: 'serviceAi'},
      ],
      serviceSchema: {
        name: 'Inteligencia Artificial y Asistentes Virtuales',
        description:
          'Chatbot informativo de complejidad media integrado en el sitio web del cliente, entrenado con su documentación específica y con derivación a WhatsApp o formulario de contacto.',
        serviceType: 'Website AI Chatbot & Virtual Assistant Setup',
      },
      faqItems: [
        {
          question: '¿Qué incluye la oferta inicial de chatbot con IA?',
          answer:
            'Un asistente virtual de complejidad media integrado en tu web, con interfaz adaptada al diseño del sitio, capaz de responder dudas sobre servicios, productos, horarios, precios y preguntas frecuentes a partir de la información y documentación que facilite el cliente, y de dirigir consultas a WhatsApp o al formulario de contacto.',
        },
        {
          question: '¿Incluye reservas automáticas, CRM o gestión de pedidos?',
          answer:
            'No. Esta oferta inicial está acotada a atención informativa y orientación al visitante. No incluye reservas automáticas, integraciones con CRM, gestión de pedidos ni automatizaciones externas.',
        },
        {
          question: '¿Cuál es el precio, el proveedor o el límite de uso?',
          answer:
            'No hay tarifas fijas, límites de uso, proveedor tecnológico ni garantías publicadas: todos esos detalles y condiciones comerciales quedan pendientes de presupuesto y definición según el proyecto.',
        },
      ],
    },
    en: {
      title: 'Artificial Intelligence & Virtual Assistants — [Agency Name]',
      description:
        'Medium-complexity website AI chatbot integrated into your site: answers visitor questions from your business documentation on services, products, hours, pricing, and FAQs, with handoff to WhatsApp or contact forms.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Services', routeId: 'services'},
        {label: 'AI & Virtual Assistants', routeId: 'serviceAi'},
      ],
      serviceSchema: {
        name: 'Artificial Intelligence & Virtual Assistants',
        description:
          'Medium-complexity AI chatbot integrated into the client website to answer questions from client-provided documentation and direct visitors to WhatsApp or contact forms.',
        serviceType: 'Website AI Chatbot & Virtual Assistant Setup',
      },
      faqItems: [
        {
          question: 'What is included in the initial AI chatbot offering?',
          answer:
            'A medium-complexity virtual assistant embedded in your website with an interface styled to match your site, answering questions about services, products, opening hours, pricing, and FAQs from documentation you provide, and guiding visitors to WhatsApp or contact forms when appropriate.',
        },
        {
          question: 'Does this include automated bookings, CRM integrations, or order management?',
          answer:
            'No. This initial offering is focused strictly on informational Q&A and visitor routing. It excludes automated bookings, CRM integrations, order management, and external workflow automation.',
        },
        {
          question: 'Are pricing, AI providers, or usage limits defined?',
          answer:
            'Not yet. Exact fees, usage limits, underlying model or platform provider, guarantees, and commercial terms are all pending quotation and scoped per project.',
        },
      ],
    },
  },
  pricing: {
    'es-ES': {
      title: 'Precios de referencia — [Nombre de la Agencia]',
      description:
        'Tarifas orientativas provisionales para webs profesionales, aplicaciones a medida, mantenimiento y alojamiento, pendientes de aprobación final e impuestos.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Precios', routeId: 'pricing'},
      ],
    },
    en: {
      title: 'Reference Pricing — [Agency Name]',
      description:
        'Provisional historical reference tariffs for business websites, custom applications, maintenance, and hosting, pending final approval and tax treatment.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Pricing', routeId: 'pricing'},
      ],
    },
  },
  projects: {
    'es-ES': {
      title: 'Nuestros proyectos — [Nombre de la Agencia]',
      description:
        'Portafolio organizado en cinco categorías: restaurantes y hostelería, consultas y profesionales, soluciones a medida, aplicaciones y gimnasios y centros deportivos.',
      pageType: 'CollectionPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Proyectos', routeId: 'projects'},
      ],
    },
    en: {
      title: 'Our Projects — [Agency Name]',
      description:
        'Portfolio organized into five categories: restaurants and hospitality, practices and professionals, custom solutions, applications, and gyms and sports centres.',
      pageType: 'CollectionPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Projects', routeId: 'projects'},
      ],
    },
  },
  process: {
    'es-ES': {
      title: 'Cómo trabajamos — [Nombre de la Agencia]',
      description:
        'Proceso directo en cuatro fases: diagnóstico, alcance y precio justo, ejecución y validación con opción de mejora continua.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Cómo trabajamos', routeId: 'process'},
      ],
    },
    en: {
      title: 'How We Work — [Agency Name]',
      description:
        'A transparent four-step process: discovery and review, clear scope and fair pricing, focused execution, and validation with ongoing care.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'How We Work', routeId: 'process'},
      ],
    },
  },
  about: {
    'es-ES': {
      title: 'Sobre la agencia — [Nombre de la Agencia]',
      description:
        'Agencia digital independiente con trato directo, soluciones prácticas y precios justos en webs, aplicaciones, mantenimiento y SEO/AEO.',
      pageType: 'AboutPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Agencia', routeId: 'about'},
      ],
    },
    en: {
      title: 'About the Agency — [Agency Name]',
      description:
        'Independent digital agency built around direct communication, practical execution, and fair pricing across web, apps, care, and SEO/AEO.',
      pageType: 'AboutPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'About', routeId: 'about'},
      ],
    },
  },
  faq: {
    'es-ES': {
      title: 'Preguntas frecuentes — [Nombre de la Agencia]',
      description:
        'Respuestas claras sobre nuestros ocho servicios, proceso de trabajo, precios justos, SEO y AEO y proyectos de muestra.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Preguntas frecuentes', routeId: 'faq'},
      ],
      faqItems: [
        {
          question: '¿Qué servicios ofrece [Nombre de la Agencia]?',
          answer:
            '[Nombre de la Agencia] ofrece ocho líneas de servicio: webs profesionales para empresas, soluciones digitales a medida, mantenimiento web, SEO y AEO, redes sociales y presencia digital, fotografía y vídeo (coordinado con especialistas externos cuando aplica), merchandising personalizado, e inteligencia artificial y asistentes virtuales (chatbot informativo web).',
        },
        {
          question: '¿Con qué tipo de empresas trabajáis?',
          answer:
            'Con negocios y equipos que buscan soluciones digitales claras, útiles y bien ejecutadas, con trato directo y sin intermediarios innecesarios.',
        },
        {
          question: '¿Solo hacéis webs corporativas o también aplicaciones a medida?',
          answer:
            'Desarrollamos tanto sitios web profesionales para empresas como aplicaciones y soluciones digitales a medida cuando el negocio necesita funcionalidades específicas, paneles de gestión o integraciones concretas.',
        },
        {
          question: '¿Qué incluye el servicio de mantenimiento y mejora web?',
          answer:
            'El mantenimiento cubre revisiones técnicas, actualizaciones, resolución de incidencias y mejoras progresivas de contenido, rendimiento, accesibilidad y experiencia de usuario, siempre ajustado al alcance acordado con cada cliente.',
        },
        {
          question: '¿Cómo planteáis los presupuestos y precios?',
          answer:
            'Trabajamos con precios justos y transparentes definidos según el alcance real de cada proyecto. Antes de empezar, aclaramos qué se incluye, qué se entrega y cómo se organiza la colaboración sin costes ocultos.',
        },
        {
          question: '¿Cómo es la comunicación durante un proyecto?',
          answer:
            'Directa y práctica. Explicamos cada paso, decisión y límite en lenguaje llano para que sepas en todo momento qué se está haciendo y qué sigue.',
        },
        {
          question: '¿Qué diferencia hay entre SEO y AEO y se garantizan posiciones?',
          answer:
            'El SEO optimiza la estructura técnica, el rastreo y los contenidos para buscadores tradicionales. El AEO organiza la información con definiciones claras y datos estructurados para facilitar que los motores de respuesta con IA interpreten el sitio. Ningún proveedor serio puede garantizar posiciones concretas ni recomendaciones automáticas de IA.',
        },
        {
          question: '¿Los proyectos mostrados en el portafolio son casos reales de clientes?',
          answer:
            'El portafolio combina cinco categorías de referencia —restaurantes, consultas, proyectos temáticos, aplicaciones y gimnasios— con material o autoría marcados como pendientes cuando faltan datos confirmados, junto con muestras conceptuales claramente identificadas como Concepto.',
        },
      ],
    },
    en: {
      title: 'Frequently Asked Questions — [Agency Name]',
      description:
        'Straightforward answers about our eight service areas, working process, fair pricing, SEO and AEO, and labeled concept projects.',
      pageType: 'WebPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'FAQ', routeId: 'faq'},
      ],
      faqItems: [
        {
          question: 'What services does [Agency Name] offer?',
          answer:
            '[Agency Name] offers eight service areas: business websites, custom digital solutions and applications, website maintenance, SEO and AEO, social media and digital presence, photography and video (coordinated with external specialists when applicable), custom branded merchandising, and artificial intelligence & virtual assistants (website informational chatbot).',
        },
        {
          question: 'What kind of businesses do you work with?',
          answer:
            'Businesses and teams looking for clear, practical digital work delivered with direct communication and no unnecessary layers.',
        },
        {
          question: 'Do you build custom web applications as well as business websites?',
          answer:
            'Yes. We build both professional business websites and tailored web applications or digital solutions when a company needs specific functionality, management tools, or custom workflows.',
        },
        {
          question: 'What is included in website maintenance and improvements?',
          answer:
            'Maintenance covers technical checks, updates, issue fixes, and iterative improvements to content, performance, accessibility, and usability, scoped to what each website actually needs.',
        },
        {
          question: 'How do you approach pricing and quotes?',
          answer:
            'We aim for fair, transparent pricing based on the actual scope of each project. Before starting, we clearly outline what is included, what will be delivered, and how we will work together.',
        },
        {
          question: 'How do you communicate during a project?',
          answer:
            'Directly and clearly. We explain decisions, trade-offs, and next steps in plain language so you always know what is happening.',
        },
        {
          question: 'What is the difference between SEO and AEO—and are rankings guaranteed?',
          answer:
            'SEO optimizes technical structure, crawling, and content for traditional search engines. AEO organizes information with clear definitions and structured data so AI answer systems can interpret it reliably. No credible provider can guarantee specific rankings or AI recommendations.',
        },
        {
          question: 'Are the portfolio projects shown on this site client case studies?',
          answer:
            'The portfolio combines five reference categories — hospitality, practices, themed projects, applications, and gyms — with pending material or authorship clearly noted where unconfirmed, alongside editorial concept samples explicitly labelled Concept.',
        },
      ],
    },
  },
  contact: {
    'es-ES': {
      title: 'Contacto — [Nombre de la Agencia]',
      description:
        'Cuéntanos qué web, aplicación, mantenimiento o mejora SEO y AEO necesitas. Respuesta directa y alcance claro sin compromiso.',
      pageType: 'ContactPage',
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Contacto', routeId: 'contact'},
      ],
    },
    en: {
      title: 'Contact — [Agency Name]',
      description:
        'Tell us what website, custom app, maintenance, or SEO & AEO help you need. Direct communication and clear scope with no pressure.',
      pageType: 'ContactPage',
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Contact', routeId: 'contact'},
      ],
    },
  },
  legalNotice: {
    'es-ES': {
      title: 'Aviso legal (borrador) — [Nombre de la Agencia]',
      description:
        'Borrador provisional del aviso legal conforme a la LSSI-CE con marcadores pendientes de completar y revisar antes de publicar.',
      pageType: 'WebPage',
      noIndexDraft: true,
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Aviso legal', routeId: 'legalNotice'},
      ],
    },
    en: {
      title: 'Legal Notice (Draft) — [Agency Name]',
      description:
        'Provisional draft legal notice prepared for Spanish/EU LSSI-CE review with explicit placeholders pending final business details.',
      pageType: 'WebPage',
      noIndexDraft: true,
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Legal Notice', routeId: 'legalNotice'},
      ],
    },
  },
  privacyPolicy: {
    'es-ES': {
      title: 'Política de privacidad (borrador) — [Nombre de la Agencia]',
      description:
        'Borrador provisional de la política de privacidad adaptada al RGPD y LOPDGDD con campos pendientes de completar antes del lanzamiento.',
      pageType: 'WebPage',
      noIndexDraft: true,
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Política de privacidad', routeId: 'privacyPolicy'},
      ],
    },
    en: {
      title: 'Privacy Policy (Draft) — [Agency Name]',
      description:
        'Provisional draft privacy policy structured for GDPR and Spanish LOPDGDD review with explicit placeholders for missing controller details.',
      pageType: 'WebPage',
      noIndexDraft: true,
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Privacy Policy', routeId: 'privacyPolicy'},
      ],
    },
  },
  cookiePolicy: {
    'es-ES': {
      title: 'Política de cookies (borrador) — [Nombre de la Agencia]',
      description:
        'Auditoría técnica actual de cookies, almacenamiento local y recursos externos del sitio. Borrador provisional sujeto a revisión legal.',
      pageType: 'WebPage',
      noIndexDraft: true,
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Política de cookies', routeId: 'cookiePolicy'},
      ],
    },
    en: {
      title: 'Cookie Policy (Draft) — [Agency Name]',
      description:
        'Honest technical audit of cookies, browser storage, and external services on this website. Provisional draft awaiting legal review.',
      pageType: 'WebPage',
      noIndexDraft: true,
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Cookie Policy', routeId: 'cookiePolicy'},
      ],
    },
  },
  termsOfService: {
    'es-ES': {
      title: 'Condiciones de contratación (borrador) — [Nombre de la Agencia]',
      description:
        'Borrador provisional sobre alcance, presupuestos, pagos, entregas, revisiones, mantenimiento y responsabilidades pendientes de definir.',
      pageType: 'WebPage',
      noIndexDraft: true,
      breadcrumbs: [
        {label: 'Inicio', routeId: 'home'},
        {label: 'Condiciones de contratación', routeId: 'termsOfService'},
      ],
    },
    en: {
      title: 'Terms of Service (Draft) — [Agency Name]',
      description:
        'Provisional draft terms covering scope, quotes, payment, delivery, revisions, maintenance, and responsibilities with open placeholders.',
      pageType: 'WebPage',
      noIndexDraft: true,
      breadcrumbs: [
        {label: 'Home', routeId: 'home'},
        {label: 'Terms of Service', routeId: 'termsOfService'},
      ],
    },
  },
};

function isConfirmedSchemaValue(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length > 0 && !/^\[.*\]$/.test(trimmed);
}

export function buildStructuredData(routeId: RouteId, locale: Locale, origin: string) {
  const brand = GLOBAL_BRAND_META[locale];
  const entry = ROUTE_SEO_MANIFEST[routeId][locale];
  const esHomeUrl = `${origin}${ROUTE_PATHS.home['es-ES']}`;
  const currentUrl = `${origin}${ROUTE_PATHS[routeId][locale]}`;
  const orgId = `${esHomeUrl}#organization`;
  const websiteId = `${esHomeUrl}#website`;
  const webpageId = `${currentUrl}#webpage`;

  const hasConfirmedEmail = isConfirmedSchemaValue(brand.email);
  const hasConfirmedPhone = isConfirmedSchemaValue(brand.phone);
  const hasConfirmedArea = isConfirmedSchemaValue(brand.areaServed);

  const orgNode: Record<string, unknown> = {
    '@type': 'ProfessionalService',
    '@id': orgId,
    name: brand.name,
    url: esHomeUrl,
    description: brand.orgDescription,
    knowsAbout: brand.knowsAbout,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: brand.offerCatalogName,
      itemListElement: brand.services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.name,
          description: service.description,
          url: `${origin}${ROUTE_PATHS[service.routeId][locale]}`,
        },
      })),
    },
  };

  if (hasConfirmedArea) orgNode.areaServed = brand.areaServed;
  if (hasConfirmedEmail) orgNode.email = brand.email;
  if (hasConfirmedPhone) orgNode.telephone = brand.phone;
  if (hasConfirmedEmail || hasConfirmedPhone || hasConfirmedArea) {
    orgNode.contactPoint = {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: ['es-ES', 'en'],
      ...(hasConfirmedEmail ? {email: brand.email} : {}),
      ...(hasConfirmedPhone ? {telephone: brand.phone} : {}),
      ...(hasConfirmedArea ? {areaServed: brand.areaServed} : {}),
    };
  }

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebSite',
      '@id': websiteId,
      url: esHomeUrl,
      name: brand.name,
      inLanguage: locale,
      publisher: {'@id': orgId},
    },
    orgNode,
    {
      '@type': entry.pageType,
      '@id': webpageId,
      url: currentUrl,
      name: entry.title,
      description: entry.description,
      inLanguage: locale,
      isPartOf: {'@id': websiteId},
      about: {'@id': orgId},
      ...(entry.breadcrumbs.length > 0
        ? {breadcrumb: {'@id': `${currentUrl}#breadcrumb`}}
        : {}),
    },
  ];

  if (entry.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${currentUrl}#breadcrumb`,
      itemListElement: entry.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.label,
        item: `${origin}${ROUTE_PATHS[crumb.routeId][locale]}`,
      })),
    });
  }

  if (entry.serviceSchema) {
    graph.push({
      '@type': 'Service',
      '@id': `${currentUrl}#service`,
      name: entry.serviceSchema.name,
      description: entry.serviceSchema.description,
      serviceType: entry.serviceSchema.serviceType,
      provider: {'@id': orgId},
      ...(hasConfirmedArea ? {areaServed: brand.areaServed} : {}),
      url: currentUrl,
    });
  }

  if (entry.faqItems && entry.faqItems.length > 0) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${currentUrl}#faq`,
      inLanguage: locale,
      mainEntity: entry.faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function buildSitemapXml(baseUrl = CANONICAL_DOMAIN_PLACEHOLDER): string {
  // Draft legal pages marked `noIndexDraft: true` are excluded until approved and set to `false`.
  const indexableRouteIds = ROUTE_IDS.filter(
    (routeId) => !ROUTE_SEO_MANIFEST[routeId]['es-ES'].noIndexDraft,
  );
  const entries = indexableRouteIds.flatMap((routeId) => {
    const esUrl = `${baseUrl}${ROUTE_PATHS[routeId]['es-ES']}`;
    const enUrl = `${baseUrl}${ROUTE_PATHS[routeId].en}`;
    return [esUrl, enUrl].map(
      (loc) => `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="es-ES" href="${esUrl}" />
    <xhtml:link rel="alternate" hreflang="en" href="${enUrl}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${esUrl}" />
  </url>`,
    );
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- Replace [dominio.com] with the live production domain before launch. -->
<!-- Draft legal routes with noIndexDraft=true are omitted until reviewed and approved. -->
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:xhtml="http://www.w3.org/1999/xhtml"
>
${entries.join('\n')}
</urlset>
`;
}
