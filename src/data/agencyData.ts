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

export type ProjectStageKey = 'new' | 'improve' | 'exploring';

export interface LocalizedBrand {
  name: string;
  domain: string;
  contactSummary: string;
  email: string;
  phone: string;
  serviceArea: string;
  addressOptional: string;
  legalEntity: string;
  socialLinks: {
    label: string;
    href: string;
  }[];
}

export interface ServiceItem {
  index: string;
  id: string;
  scopeKey: CategoryKey;
  title: string;
  problem: string;
  summary: string;
  deliverables: string[];
  ctaLabel: string;
  span: 'wide' | 'narrow';
}

export interface ConceptProject {
  id: string;
  title: string;
  categoryKey: CategoryKey;
  categoryLabel: string;
  year: string;
  statusLabel: string;
  idealFor: string;
  image: string;
  imageSrcSet: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
  fallbackTone: string;
  summary: string;
  brief: string;
  approach: string;
  deliverables: string[];
  technicalNotes: string[];
}

export interface ApproachPhase {
  index: string;
  title: string;
  description: string;
}

export interface ApproachPrinciple {
  title: string;
  detail: string;
}

export interface SeoPillar {
  id: string;
  label: string;
  heading: string;
  description: string;
  points: string[];
  codeLabel: string;
  codeSnippet: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LocalizedContent {
  meta: {
    htmlLang: Locale;
    ogLocale: string;
    ogLocaleAlternate: string;
    title: string;
    description: string;
    organizationDescription: string;
    offerCatalogName: string;
    knowsAbout: string[];
  };
  brand: LocalizedBrand;
  a11y: {
    skipToContent: string;
    primaryNav: string;
    mobileNav: string;
    openMenu: string;
    closeMenu: string;
    scrollToServices: string;
    languageSwitchLabel: string;
    switchToEs: string;
    switchToEn: string;
    heroAriaLabel: string;
    filterTablist: string;
    seoTablist: string;
    closeDrawer: string;
    closeDrawerBackdrop: string;
    closeLegalBackdrop: string;
    closeLegalDialog: string;
    copyEmailLabel: string;
    inquireAbout: (serviceTitle: string) => string;
    openProjectOverview: (projectTitle: string) => string;
  };
  nav: {
    links: {label: string; href: string}[];
    cta: string;
  };
  hero: {
    kickerRole: string;
    headline: string;
    supporting: string;
    primaryCta: string;
    secondaryCta: string;
    trustHighlights: string[];
    scrollCue: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    intro: string;
    problemLabel: string;
    benefitsLabel: string;
    items: ServiceItem[];
  };
  portfolio: {
    eyebrow: string;
    heading: string;
    intro: string;
    allWorkLabel: string;
    overviewAction: string;
    idealForLabel: string;
    categoryLabels: Record<CategoryKey, string>;
    projects: ConceptProject[];
    bridgeHeading: string;
    bridgeBody: string;
    bridgeCta: string;
  };
  drawer: {
    placeholderLabel: string;
    idealForHeading: string;
    briefHeading: string;
    approachHeading: string;
    deliverablesHeading: string;
    similarProjectCta: string;
  };
  approach: {
    eyebrow: string;
    heading: string;
    body: string;
    note: string;
    principles: ApproachPrinciple[];
    cadenceHeading: string;
    cadenceSubtitle: string;
    phases: ApproachPhase[];
    ctaLabel: string;
  };
  seoAeo: {
    eyebrow: string;
    heading: string;
    intro: string;
    definitionsHeading: string;
    definitions: {term: string; description: string}[];
    referenceLabel: string;
    pillars: SeoPillar[];
    faqHeading: string;
    faqIntro: string;
    faqItems: FaqItem[];
    faqCtaLabel: string;
  };
  contact: {
    eyebrow: string;
    heading: string;
    intro: string;
    detailsLabel: string;
    phoneLabel: string;
    serviceAreaLabel: string;
    addressLabel: string;
    copyAction: string;
    copiedAction: string;
    copyFailedAction: string;
    copyPendingHint: string;
    nextStepsHeading: string;
    nextSteps: {index: string; text: string}[];
    fields: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      orgLabel: string;
      orgPlaceholder: string;
      scopesLegend: string;
      stageLegend: string;
      stageLabels: Record<ProjectStageKey, string>;
      messageLabel: string;
      messagePlaceholder: string;
      requiredTag: string;
      optionalTag: string;
    };
    errors: {
      nameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      messageTooShort: string;
    };
    briefTemplateLabels: {
      name: string;
      email: string;
      org: string;
      services: string;
      stage: string;
      overview: string;
    };
    endpointUnsetNote: string;
    submitCta: string;
    submitLiveCta: string;
    submittingCta: string;
    states: {
      unconnectedTitle: string;
      unconnectedHeading: (name: string) => string;
      unconnectedBody: (email: string) => string;
      unconnectedHint: string;
      copyBriefCta: string;
      copiedBriefCta: string;
      editBriefCta: string;
      sentTitle: string;
      sentHeading: (name: string) => string;
      sentBody: string;
      sentAnotherCta: string;
      errorTitle: string;
      errorBody: string;
      retryCta: string;
    };
  };
  footer: {
    description: string;
    navHeading: string;
    navLinks: {label: string; href: string}[];
    socialHeading: string;
    copyright: (year: number, legalEntity: string) => string;
    privacyLabel: string;
    termsLabel: string;
  };
  legal: {
    eyebrow: string;
    closeCta: string;
    privacyTitle: string;
    privacyParagraphs: (legalEntity: string, domain: string, email: string) => string[];
    termsTitle: string;
    termsParagraphs: (legalEntity: string, domain: string) => string[];
  };
}

export const CATEGORY_KEYS: CategoryKey[] = [
  'websites',
  'applications',
  'maintenance',
  'seo',
  'social',
  'media',
  'merchandising',
  'ai',
];

export const STAGE_KEYS: ProjectStageKey[] = ['new', 'improve', 'exploring'];

export const PROJECT_MEDIA = {
  websites: {
    src: '/src/assets/images/project_web_platform_1798364848470_1200.webp',
    srcSet:
      '/src/assets/images/project_web_platform_1798364848470_640.webp 640w, /src/assets/images/project_web_platform_1798364848470_1200.webp 1200w',
    width: 1200,
    height: 896,
  },
  applications: {
    src: '/src/assets/images/project_product_system_1798364849594_1200.webp',
    srcSet:
      '/src/assets/images/project_product_system_1798364849594_640.webp 640w, /src/assets/images/project_product_system_1798364849594_1200.webp 1200w',
    width: 1200,
    height: 896,
  },
  maintenance: {
    src: '/src/assets/images/project_brand_identity_1798364848140_1200.webp',
    srcSet:
      '/src/assets/images/project_brand_identity_1798364848140_640.webp 640w, /src/assets/images/project_brand_identity_1798364848140_1200.webp 1200w',
    width: 1200,
    height: 896,
  },
  seo: {
    src: '/src/assets/images/project_search_architecture_1798364849116_1200.webp',
    srcSet:
      '/src/assets/images/project_search_architecture_1798364849116_640.webp 640w, /src/assets/images/project_search_architecture_1798364849116_1200.webp 1200w',
    width: 1200,
    height: 896,
  },
};

export const CONTENT_BY_LOCALE: Record<Locale, LocalizedContent> = {
  'es-ES': {
    meta: {
      htmlLang: 'es-ES',
      ogLocale: 'es_ES',
      ogLocaleAlternate: 'en_US',
      title: '[Nombre de la Agencia] — Webs, Apps, Mantenimiento y SEO',
      description:
        'Agencia digital independiente. Webs, apps a medida, mantenimiento, SEO/AEO, redes sociales, fotografía y vídeo, merchandising e IA y asistentes virtuales.',
      organizationDescription:
        'Agencia digital independiente con ocho líneas de servicio: webs profesionales, aplicaciones a medida, mantenimiento web, SEO y AEO, redes sociales, fotografía y vídeo, merchandising personalizado e inteligencia artificial y asistentes virtuales.',
      offerCatalogName: 'Servicios digitales y de marca',
      knowsAbout: [
        'Desarrollo de sitios web para empresas',
        'Soluciones y aplicaciones digitales a medida',
        'Mantenimiento y mejora continua de sitios web',
        'SEO técnico y de contenidos',
        'AEO (optimización para motores de respuesta)',
        'Redes sociales y presencia digital',
        'Fotografía, vídeo y contenido visual',
        'Merchandising y productos personalizados',
        'Chatbots informativos y asistentes virtuales para sitios web',
      ],
    },
    brand: {
      name: '[Nombre de la Agencia]',
      domain: '[dominio.com]',
      contactSummary: '[Datos de contacto]',
      email: '[correo@dominio.com]',
      phone: '[Teléfono]',
      serviceArea: '[Área de servicio]',
      addressOptional: '[Dirección comercial — opcional]',
      legalEntity: '[Razón Social]',
      socialLinks: [
        {label: '[LinkedIn]', href: '#contact'},
        {label: '[X / Twitter]', href: '#contact'},
        {label: '[Instagram]', href: '#contact'},
        {label: '[GitHub]', href: '#contact'},
      ],
    },
    a11y: {
      skipToContent: 'Ir al contenido principal',
      primaryNav: 'Navegación principal',
      mobileNav: 'Navegación móvil',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
      scrollToServices: 'Ir a la sección de servicios',
      languageSwitchLabel: 'Selector de idioma',
      switchToEs: 'Ver el sitio en español',
      switchToEn: 'Ver el sitio en inglés',
      heroAriaLabel: 'Presentación de la agencia',
      filterTablist: 'Filtrar conceptos de muestra por servicio',
      seoTablist: 'Pilares de SEO y AEO',
      closeDrawer: 'Cerrar panel de proyecto',
      closeDrawerBackdrop: 'Cerrar vista detallada del proyecto',
      closeLegalBackdrop: 'Cerrar aviso legal',
      closeLegalDialog: 'Cerrar ventana',
      copyEmailLabel: 'Copiar correo electrónico marcador',
      inquireAbout: (serviceTitle) => `Consultar sobre ${serviceTitle}`,
      openProjectOverview: (projectTitle) => `Abrir detalles de ${projectTitle}`,
    },
    nav: {
      links: [
        {label: 'Servicios', href: '#services'},
        {label: 'Proyectos', href: '#work'},
        {label: 'Enfoque', href: '#approach'},
        {label: 'SEO y AEO', href: '#search'},
      ],
      cta: 'Solicitar propuesta',
    },
    hero: {
      kickerRole: 'Agencia digital independiente',
      headline: 'Webs y aplicaciones que explican tu valor y facilitan el contacto.',
      supporting:
        '[Nombre de la Agencia] crea webs profesionales para empresas, desarrolla aplicaciones a medida, mantiene sitios existentes y mejora tu visibilidad SEO y AEO. Sin rodeos, con alcance claro y precios justos.',
      primaryCta: 'Solicitar propuesta clara',
      secondaryCta: 'Ver los 4 servicios',
      trustHighlights: ['Trato directo', 'Precios justos', 'Sin promesas vacías'],
      scrollCue: 'Ver servicios',
    },
    services: {
      eyebrow: 'Servicios',
      heading: 'Qué resolvemos y cómo ayudamos a tu empresa.',
      intro:
        'Cada área resuelve un problema concreto. Puedes empezar por un único frente o combinar varios bajo una dirección clara y sin intermediarios.',
      problemLabel: 'Problema habitual',
      benefitsLabel: 'Beneficios prácticos',
      items: [
        {
          index: '01.',
          id: 'websites',
          scopeKey: 'websites',
          title: 'Webs profesionales para empresas',
          problem:
            'Tu web actual se ve anticuada, cuesta leerla en el móvil o no deja claro qué haces ni cómo pedir presupuesto.',
          summary:
            'Construimos sitios claros, rápidos y accesibles pensados para generar confianza desde el primer segundo y facilitar consultas cualificadas.',
          deliverables: [
            'Propuesta y servicios explicados en segundos',
            'Experiencia cuidada primero en móvil',
            'Carga ágil con HTML semántico y limpio',
            'Llamadas a la acción y formularios claros',
          ],
          ctaLabel: 'Pedir propuesta web',
          span: 'wide',
        },
        {
          index: '02.',
          id: 'applications',
          scopeKey: 'applications',
          title: 'Soluciones y aplicaciones digitales a medida',
          problem:
            'Procesos manuales repetitivos o herramientas genéricas que no encajan con la forma real de trabajar de tu equipo.',
          summary:
            'Desarrollamos aplicaciones web, paneles y herramientas específicas alrededor de tus flujos reales, fáciles de usar y mantener.',
          deliverables: [
            'Funcionalidad adaptada a tu operativa',
            'Interfaz limpia que reduce fricción diaria',
            'Integraciones según necesidades concretas',
            'Documentación clara para tu equipo',
          ],
          ctaLabel: 'Consultar app a medida',
          span: 'narrow',
        },
        {
          index: '03.',
          id: 'maintenance',
          scopeKey: 'maintenance',
          title: 'Mantenimiento y mejora web',
          problem:
            'Errores sin resolver, contenido desactualizado o fallos en móvil que restan credibilidad sin necesidad de rehacer la web entera.',
          summary:
            'Revisamos, corregimos y mejoramos tu sitio de forma práctica para mantenerlo rápido, estable y actualizado.',
          deliverables: [
            'Corrección prioritaria de fallos y desajustes',
            'Actualizaciones de textos y nuevas secciones',
            'Mejoras de velocidad, contraste y accesibilidad',
            'Evolución progresiva sobre tu base actual',
          ],
          ctaLabel: 'Solicitar revisión web',
          span: 'narrow',
        },
        {
          index: '04.',
          id: 'seo',
          scopeKey: 'seo',
          title: 'Servicios de SEO y AEO',
          problem:
            'Tu empresa ofrece un buen servicio, pero cuesta encontrarla o se interpreta mal en buscadores y respuestas de IA.',
          summary:
            'Ordenamos la base técnica, los metadatos, el marcado estructurado y los textos para facilitar una visibilidad honesta y duradera, sin prometer posiciones imposibles.',
          deliverables: [
            'SEO técnico, canonical y hreflang bilingüe',
            'Jerarquía clara de encabezados y enlaces',
            'Datos estructurados Schema.org validables',
            'Contenidos directos y FAQs útiles para AEO',
          ],
          ctaLabel: 'Consultar SEO y AEO',
          span: 'wide',
        },
        {
          index: '05.',
          id: 'social',
          scopeKey: 'social',
          title: 'Redes sociales y presencia digital',
          problem:
            'Perfiles desactualizados, falta de constancia en redes o una ficha de Google descuidada dificultan que los clientes confíen y contacten.',
          summary:
            'Gestión de cuentas sociales, planificación de contenidos, optimización de Google Business Profile y gestión de reseñas. La publicidad pagada se define siempre como servicio aparte.',
          deliverables: [
            'Gestión y planificación para Instagram, Facebook y TikTok',
            'Configuración y optimización de Google Business Profile',
            'Seguimiento de reputación y respuesta a reseñas',
            'Google Ads y campañas solo bajo alcance independiente',
          ],
          ctaLabel: 'Consultar redes y presencia',
          span: 'narrow',
        },
        {
          index: '06.',
          id: 'media',
          scopeKey: 'media',
          title: 'Fotografía, vídeo y producción de contenido',
          problem:
            'Imágenes genéricas o de baja calidad restan credibilidad en tu web, carta digital y canales sociales.',
          summary:
            'Fotografía gastronómica, de producto, espacio y equipo, vídeos promocionales y reels para webs, cartas y campañas. Los rodajes físicos se coordinan con especialistas externos cuando aplica.',
          deliverables: [
            'Fotografía profesional de producto y gastronomía',
            'Fotografía de restaurante, negocio y equipo',
            'Vídeos promocionales y reels para redes sociales',
            'Activos visuales para webs, cartas y campañas',
          ],
          ctaLabel: 'Consultar foto y vídeo',
          span: 'narrow',
        },
        {
          index: '07.',
          id: 'merchandising',
          scopeKey: 'merchandising',
          title: 'Merchandising y productos personalizados',
          problem:
            'Artículos promocionales sin coherencia visual debilitan la presencia de marca en el día a día y en eventos.',
          summary:
            'Diseño de merchandising con marca, camisetas, tazas, bolsas y materiales corporativos. La producción física e impresión se realizan mediante proveedores externos especializados.',
          deliverables: [
            'Diseño de merchandising y regalos personalizados',
            'Camisetas, tazas, bolsas y artículos promocionales',
            'Materiales corporativos y publicitarios',
            'Producción física coordinada con proveedores externos',
          ],
          ctaLabel: 'Consultar merchandising',
          span: 'wide',
        },
        {
          index: '08.',
          id: 'ai',
          scopeKey: 'ai',
          title: 'Inteligencia Artificial y Asistentes Virtuales',
          problem:
            'Los visitantes repiten las mismas dudas sobre servicios, horarios o precios y no siempre reciben respuesta clara al instante.',
          summary:
            'Chatbot informativo de complejidad media integrado en tu web que responde con la documentación de tu negocio y deriva a WhatsApp o contacto. Sin reservas automáticas, CRM ni automatizaciones externas en esta oferta inicial.',
          deliverables: [
            'Chatbot con IA integrado en el sitio web del cliente',
            'Respuestas basadas en documentación del negocio',
            'Cobertura de servicios, productos, horarios, precios y FAQs',
            'Interfaz adaptada y derivación a WhatsApp o formulario',
          ],
          ctaLabel: 'Consultar asistente virtual',
          span: 'narrow',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Conceptos de muestra',
      heading: 'Cómo planteamos cada tipo de solución.',
      intro:
        'Importante: las cuatro piezas siguientes son conceptos de muestra, no casos reales de clientes ni resultados medidos. Ilustran nuestro criterio técnico y de conversión antes de incorporar proyectos autorizados.',
      allWorkLabel: 'Todo',
      overviewAction: 'Ver enfoque',
      idealForLabel: 'Pensado para:',
      categoryLabels: {
        websites: 'Webs para empresas',
        applications: 'Apps a medida',
        maintenance: 'Mantenimiento',
        seo: 'SEO y AEO',
        social: 'Redes y presencia',
        media: 'Fotografía y vídeo',
        merchandising: 'Merchandising',
        ai: 'IA y asistentes',
      },
      projects: [
        {
          id: 'business-website-concept',
          title: 'Sitio web corporativo orientado a contacto',
          categoryKey: 'websites',
          categoryLabel: 'Webs para empresas',
          year: '[Concepto de muestra]',
          statusLabel: 'Concepto de muestra',
          idealFor: 'Empresas que necesitan explicar su oferta con claridad y captar consultas.',
          image: PROJECT_MEDIA.websites.src,
          imageSrcSet: PROJECT_MEDIA.websites.srcSet,
          imageWidth: PROJECT_MEDIA.websites.width,
          imageHeight: PROJECT_MEDIA.websites.height,
          imageAlt:
            'Concepto de arquitectura web empresarial ilustrado con curvas de aluminio oscuro y paneles de vidrio acanalado con luz indirecta',
          fallbackTone: 'tone-websites',
          summary:
            'Estructura clara para que cualquier visitante entienda en segundos qué ofrece la empresa y dé el siguiente paso sin fricciones.',
          brief:
            '[Detalles del proyecto — pendiente]. Plantea cómo sustituir una web confusa o lenta por un recorrido directo hacia el formulario de contacto.',
          approach:
            'Prioriza propuesta de valor legible, jerarquía de encabezados limpia, diseño mobile-first, tiempos de carga contenidos y CTA consistentes.',
          deliverables: [
            'Arquitectura de secciones orientada a conversión',
            'Diseño adaptable de móvil a escritorio',
            'Implementación frontend y metadatos SEO',
            'Formulario accesible con validación clara',
          ],
          technicalNotes: [
            'Concepto de muestra: sustituye este texto, la fecha y el material visual por un proyecto real autorizado.',
            'No se atribuyen clientes, reseñas ni métricas ficticias.',
          ],
        },
        {
          id: 'custom-application-concept',
          title: 'Aplicación web para operativa interna o clientes',
          categoryKey: 'applications',
          categoryLabel: 'Apps a medida',
          year: '[Concepto de muestra]',
          statusLabel: 'Concepto de muestra',
          idealFor: 'Equipos que dependen de hojas sueltas o herramientas rígidas.',
          image: PROJECT_MEDIA.applications.src,
          imageSrcSet: PROJECT_MEDIA.applications.srcSet,
          imageWidth: PROJECT_MEDIA.applications.width,
          imageHeight: PROJECT_MEDIA.applications.height,
          imageAlt:
            'Concepto de aplicación digital a medida representado mediante bloques modulares de grafito y cristal óptico alineados en cuadrícula',
          fallbackTone: 'tone-applications',
          summary:
            'Planteamiento modular para convertir un flujo operativo concreto en una herramienta web sencilla, clara y fácil de mantener.',
          brief:
            '[Detalles del proyecto — pendiente]. Muestra el enfoque para desarrollar portales, paneles internos o utilidades específicas a medida.',
          approach:
            'Se definen primero las tareas frecuentes, una arquitectura de componentes reutilizables, validación segura y buena accesibilidad por teclado.',
          deliverables: [
            'Definición de pantallas y flujos operativos',
            'Componentes reutilizables y estados claros',
            'Integraciones según el alcance acordado',
            'Documentación funcional para mantenimiento',
          ],
          technicalNotes: [
            'Concepto de muestra: reemplázalo por el caso real de una solución desarrollada cuando exista autorización.',
            'Sin datos de rendimiento, clientes ni precios inventados.',
          ],
        },
        {
          id: 'maintenance-improvement-concept',
          title: 'Revisión, corrección y mejora de web existente',
          categoryKey: 'maintenance',
          categoryLabel: 'Mantenimiento',
          year: '[Concepto de muestra]',
          statusLabel: 'Concepto de muestra',
          idealFor: 'Negocios con una web publicada que necesita mejoras sin empezar de cero.',
          image: PROJECT_MEDIA.maintenance.src,
          imageSrcSet: PROJECT_MEDIA.maintenance.srcSet,
          imageWidth: PROJECT_MEDIA.maintenance.width,
          imageHeight: PROJECT_MEDIA.maintenance.height,
          imageAlt:
            'Concepto de mantenimiento y mejora web simbolizado por láminas estables de obsidiana mate y cristal ahumado con luz en el borde',
          fallbackTone: 'tone-maintenance',
          summary:
            'Plan práctico para corregir fallos, pulir el móvil y actualizar contenidos de manera ordenada y rentable.',
          brief:
            '[Detalles del proyecto — pendiente]. Ilustra cómo mejorar usabilidad, contraste, velocidad y estabilidad sin asumir una reconstrucción total.',
          approach:
            'Se ordenan las mejoras por impacto real: estabilidad técnica, legibilidad en móvil, accesibilidad, rendimiento y ajustes SEO básicos.',
          deliverables: [
            'Auditoría inicial de fallos y prioridades',
            'Correcciones técnicas y visuales dirigidas',
            'Actualizaciones de contenido y estructura',
            'Revisión periódica de rendimiento y enlaces',
          ],
          technicalNotes: [
            'Concepto de muestra: actualiza este bloque con mejoras reales documentadas cuando proceda.',
            'No promete plazos de respuesta ni SLA no acordados.',
          ],
        },
        {
          id: 'seo-aeo-architecture-concept',
          title: 'Base técnica SEO y AEO bilingüe',
          categoryKey: 'seo',
          categoryLabel: 'SEO y AEO',
          year: '[Concepto de muestra]',
          statusLabel: 'Concepto de muestra',
          idealFor: 'Empresas que buscan claridad técnica en buscadores y sistemas de IA.',
          image: PROJECT_MEDIA.seo.src,
          imageSrcSet: PROJECT_MEDIA.seo.srcSet,
          imageWidth: PROJECT_MEDIA.seo.width,
          imageHeight: PROJECT_MEDIA.seo.height,
          imageAlt:
            'Concepto de estructura SEO y AEO representado por prismas ópticos oscuros que dividen un haz de luz en bandas azul y violeta',
          fallbackTone: 'tone-seo',
          summary:
            'Arquitectura semántica, metadatos bilingües y Schema.org validable para ayudar a interpretar tus servicios sin exageraciones.',
          brief:
            '[Detalles del proyecto — pendiente]. Enseña cómo alinear títulos, descripciones, preguntas frecuentes y datos estructurados con el contenido visible.',
          approach:
            'Combina canonical y hreflang recíprocos, respuestas claras a dudas reales y un grafo JSON-LD fiel a la información confirmada.',
          deliverables: [
            'Metadatos SEO, canonical y hreflang',
            'Grafo Schema.org (Organization, Service, FAQPage)',
            'Estructura de encabezados y enlaces internos',
            'Redacción clara y preguntas frecuentes útiles',
          ],
          technicalNotes: [
            'Concepto de muestra: sustitúyelo por documentación real cuando corresponda.',
            'No promete posiciones específicas ni recomendaciones automáticas de IA.',
          ],
        },
      ],
      bridgeHeading: '¿Necesitas aplicar esto a tu negocio?',
      bridgeBody:
        'Cuéntanos brevemente tu caso y te responderemos con un planteamiento honesto, alcance claro y sin compromiso.',
      bridgeCta: 'Contarnos tu proyecto',
    },
    drawer: {
      placeholderLabel: 'Aviso de marcador: ',
      idealForHeading: 'Pensado para',
      briefHeading: 'Contexto del concepto',
      approachHeading: 'Cómo lo abordamos',
      deliverablesHeading: 'Entregables habituales',
      similarProjectCta: 'Hablar sobre un proyecto así',
    },
    approach: {
      eyebrow: 'Nosotros y enfoque',
      heading: 'Un enfoque directo, claro y práctico, con precios justos.',
      body: '[Nombre de la Agencia] es una agencia digital independiente centrada en construir y mejorar herramientas útiles para empresas reales. Evitamos rodeos, jerga innecesaria y estructuras hinchadas para ofrecer un trabajo comprensible y bien ejecutado.',
      note: 'Información pendiente: añade aquí el nombre definitivo, historia real y área de servicio cuando estén confirmados.',
      principles: [
        {
          title: 'Trato directo y claro',
          detail:
            'Explicamos opciones, límites y entregables en lenguaje llano para que sepas siempre qué se está haciendo y por qué.',
        },
        {
          title: 'Soluciones prácticas',
          detail:
            'Priorizamos lo que realmente mejora el funcionamiento de tu web o aplicación, evitando complejidad técnica innecesaria.',
        },
        {
          title: 'Precios justos y alcance definido',
          detail:
            'Cada propuesta se ajusta al trabajo real necesario, sin tarifas infladas ni promesas que no se pueden garantizar.',
        },
      ],
      cadenceHeading: 'Cómo trabajamos',
      cadenceSubtitle: 'Un proceso transparente en cuatro pasos, sin sorpresas',
      phases: [
        {
          index: '01.',
          title: 'Conversación y diagnóstico',
          description:
            'Escuchamos qué necesitas, revisamos el punto de partida y concretamos objetivos realistas.',
        },
        {
          index: '02.',
          title: 'Propuesta y alcance',
          description:
            'Definimos estructura, entregables y un presupuesto justo y comprensible antes de empezar.',
        },
        {
          index: '03.',
          title: 'Diseño y ejecución',
          description:
            'Construimos o mejoramos la web, aplicación o estructura SEO y AEO con revisiones directas.',
        },
        {
          index: '04.',
          title: 'Revisión y mantenimiento',
          description:
            'Validamos funcionamiento, accesibilidad, rendimiento y metadatos, con opción de mejora continua.',
        },
      ],
      ctaLabel: 'Empezar con una conversación clara',
    },
    seoAeo: {
      eyebrow: 'SEO y AEO',
      heading: 'Información clara para buscadores tradicionales y sistemas de respuesta con IA.',
      intro:
        'Un sitio web bien estructurado ayuda a las personas a entender tu negocio y facilita que buscadores e inteligencias artificiales interpreten correctamente tus servicios. No garantizamos posiciones ni menciones automáticas, pero sí una base técnica sólida y honesta.',
      definitionsHeading: 'Definiciones claras',
      definitions: [
        {
          term: 'SEO (Search Engine Optimization)',
          description:
            'Conjunto de mejoras técnicas, semánticas y de contenido para que los buscadores rastreen, indexen y entiendan correctamente una web.',
        },
        {
          term: 'AEO (Answer Engine Optimization)',
          description:
            'Estructuración directa de definiciones, preguntas frecuentes y datos legibles por máquinas para facilitar respuestas precisas en motores basados en IA.',
        },
      ],
      referenceLabel: 'Ejemplo técnico',
      pillars: [
        {
          id: 'technical',
          label: 'SEO técnico',
          heading: 'Rastreo limpio, canonical y hreflang bilingüe',
          description:
            'Cada idioma dispone de su propia URL, título, descripción y señales de relación mutua para evitar duplicidades y facilitar una indexación ordenada.',
          points: [
            'Etiquetas title y meta description únicas por idioma',
            'Relación canonical y hreflang entre español (es-ES) e inglés (en)',
            'Archivos robots.txt y sitemap.xml listos para sustituir el dominio',
          ],
          codeLabel: 'Metadatos e idiomas en <head>',
          codeSnippet: `<html lang="es-ES">
<link rel="canonical" href="https://[dominio.com]/" />
<link rel="alternate" hreflang="es-ES" href="https://[dominio.com]/" />
<link rel="alternate" hreflang="en" href="https://[dominio.com]/en/" />
<link rel="alternate" hreflang="x-default" href="https://[dominio.com]/" />`,
        },
        {
          id: 'semantic',
          label: 'Estructura semántica',
          heading: 'Jerarquía lógica de encabezados y enlaces descriptivos',
          description:
            'Usamos HTML semántico real para que lectores de pantalla, rastreadores y modelos de lenguaje distingan claramente cada sección y servicio.',
          points: [
            'Un único H1 principal seguido de H2, H3 y H4 en orden lógico',
            'Regiones explícitas header, nav, main, section, article y footer',
            'Listas de definición (dl) y enlaces con texto descriptivo',
          ],
          codeLabel: 'Jerarquía de secciones',
          codeSnippet: `<main id="main-content">
  <section aria-labelledby="services-heading">
    <h2 id="services-heading">Servicios</h2>
    <article><h3>Webs profesionales para empresas</h3></article>
  </section>
</main>`,
        },
        {
          id: 'aeo',
          label: 'Motores de respuesta',
          heading: 'Respuestas directas, veraces y sin exageraciones',
          description:
            'En lugar de eslóganes ambiguos, redactamos afirmaciones concretas sobre los servicios confirmados y marcamos con claridad la información pendiente.',
          points: [
            'Definiciones breves que responden preguntas reales del cliente',
            'Identidad coherente en textos visibles, metadatos y datos estructurados',
            'Cero datos inventados, sin promesas de posicionamiento garantizado',
          ],
          codeLabel: 'Patrón pregunta / respuesta clara',
          codeSnippet: `Pregunta:  "¿Qué servicios ofrece [Nombre de la Agencia]?"
Respuesta: "Webs profesionales para empresas, soluciones y aplicaciones
           digitales a medida, mantenimiento y mejora web, y servicios
           de SEO y AEO, con un enfoque directo y precios justos."`,
        },
        {
          id: 'schema',
          label: 'Datos estructurados',
          heading: 'Grafo Schema.org conectado en JSON-LD',
          description:
            'Sincronizamos las entidades WebSite, ProfessionalService, OfferCatalog, WebPage y FAQPage con el contenido real de cada idioma.',
          points: [
            'Servicios declarados dentro de hasOfferCatalog sin precios inventados',
            'Área de servicio neutral ([Área de servicio]) preparada para SEO local',
            'FAQPage idéntico a las preguntas visibles en la página',
          ],
          codeLabel: 'Fragmento Schema.org (JSON-LD)',
          codeSnippet: `{
  "@type": "ProfessionalService",
  "name": "[Nombre de la Agencia]",
  "url": "https://[dominio.com]/",
  "areaServed": "[Área de servicio]",
  "email": "[correo@dominio.com]"
}`,
        },
      ],
      faqHeading: 'Preguntas frecuentes',
      faqIntro:
        'Respuestas claras a dudas habituales sobre nuestros servicios y forma de trabajar, reflejadas también en el marcado estructurado FAQPage.',
      faqItems: [
        {
          question: '¿Qué servicios ofrece [Nombre de la Agencia]?',
          answer:
            '[Nombre de la Agencia] es una agencia digital independiente que ofrece cuatro líneas de trabajo: webs profesionales para empresas, soluciones y aplicaciones digitales a medida, mantenimiento y mejora web, y servicios de SEO y AEO.',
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
          question: '¿Qué diferencia hay entre SEO y AEO y se garantizan posiciones?',
          answer:
            'El SEO optimiza la estructura técnica, el rastreo y los contenidos para buscadores tradicionales. El AEO organiza la información con definiciones claras y datos estructurados para facilitar que los motores de respuesta con IA interpreten el sitio. Ningún proveedor serio puede garantizar posiciones concretas ni recomendaciones automáticas de IA.',
        },
        {
          question: '¿Cómo planteáis los presupuestos y precios?',
          answer:
            'Trabajamos con precios justos y transparentes definidos según el alcance real de cada proyecto. Antes de empezar, aclaramos qué se incluye, qué se entrega y cómo se organiza la colaboración sin costes ocultos.',
        },
        {
          question: '¿Los proyectos mostrados en el portafolio son casos reales de clientes?',
          answer:
            'No. Las piezas mostradas son conceptos de muestra claramente identificados que ilustran nuestra forma de estructurar, diseñar y construir soluciones antes de publicar trabajos reales autorizados.',
        },
      ],
      faqCtaLabel: '¿Tienes otra duda? Escríbenos directamente',
    },
    contact: {
      eyebrow: 'Contacto',
      heading: 'Cuéntanos qué necesitas y te planteamos un camino claro.',
      intro:
        'Comparte un resumen breve de tu proyecto, mejora o consulta. Sin compromiso ni discursos comerciales.',
      detailsLabel: '[Datos de contacto]',
      phoneLabel: 'Teléfono',
      serviceAreaLabel: 'Área de servicio',
      addressLabel: 'Dirección',
      copyAction: 'Copiar',
      copiedAction: 'Copiado',
      copyFailedAction: 'No se pudo copiar; selecciona el texto manualmente.',
      copyPendingHint: 'Marcador provisional hasta publicar el correo real.',
      nextStepsHeading: 'Qué ocurre después',
      nextSteps: [
        {index: '01.', text: 'Revisamos tu caso y las necesidades reales.'},
        {index: '02.', text: 'Te respondemos con dudas concretas o enfoque inicial.'},
        {index: '03.', text: 'Definimos alcance y presupuesto justo antes de empezar.'},
      ],
      fields: {
        nameLabel: 'Nombre',
        namePlaceholder: 'Tu nombre',
        emailLabel: 'Correo electrónico',
        emailPlaceholder: 'nombre@empresa.com',
        orgLabel: 'Empresa u organización',
        orgPlaceholder: 'Opcional',
        scopesLegend: 'Servicio de interés',
        stageLegend: 'Situación actual (opcional)',
        stageLabels: {
          new: 'Proyecto nuevo',
          improve: 'Mejorar lo existente',
          exploring: 'Aún valorándolo',
        },
        messageLabel: 'Resumen de lo que necesitas',
        messagePlaceholder:
          'Qué web, aplicación, mantenimiento o mejora SEO/AEO te planteas y qué problema quieres resolver.',
        requiredTag: '(obligatorio)',
        optionalTag: '(opcional)',
      },
      errors: {
        nameRequired: 'Por favor, indica tu nombre.',
        emailRequired: 'Por favor, introduce tu correo electrónico.',
        emailInvalid: 'Por favor, introduce una dirección de correo válida.',
        messageTooShort:
          'Por favor, añade una breve descripción (al menos 15 caracteres).',
      },
      briefTemplateLabels: {
        name: 'Nombre',
        email: 'Correo',
        org: 'Empresa',
        services: 'Servicios',
        stage: 'Situación',
        overview: 'Resumen',
      },
      endpointUnsetNote:
        'Envío en espera de conexión: añade VITE_CONTACT_ENDPOINT para activar el envío real. Mientras tanto, podrás copiar tu resumen validado.',
      submitCta: 'Preparar consulta',
      submitLiveCta: 'Enviar consulta',
      submittingCta: 'Enviando consulta…',
      states: {
        unconnectedTitle: 'Envío aún no conectado (no se ha enviado ningún correo)',
        unconnectedHeading: (name) => `${name}, tu resumen está listo pero falta conectar el backend.`,
        unconnectedBody: (email) =>
          `Hemos validado tus datos correctamente, pero esta versión todavía no tiene conectado un servidor de correo ni se ha transmitido nada a ${email}.`,
        unconnectedHint:
          'Puedes copiar el resumen estructurado para guardarlo o enviarlo en cuanto configures [Datos de contacto] y VITE_CONTACT_ENDPOINT.',
        copyBriefCta: 'Copiar resumen',
        copiedBriefCta: 'Resumen copiado',
        editBriefCta: 'Editar borrador',
        sentTitle: 'Consulta enviada',
        sentHeading: (name) => `Gracias, ${name}. Hemos recibido tu consulta.`,
        sentBody:
          'Hemos registrado tu mensaje correctamente a través del servidor configurado. Te responderemos al correo indicado.',
        sentAnotherCta: 'Enviar otra consulta',
        errorTitle: 'No se pudo enviar la consulta',
        errorBody:
          'Ha ocurrido un problema de red o del servidor al transmitir el mensaje. Tu texto sigue intacto para que puedas reintentarlo o copiarlo.',
        retryCta: 'Reintentar envío',
      },
    },
    footer: {
      description:
        'Agencia digital independiente: webs profesionales para empresas, aplicaciones a medida, mantenimiento y mejora web, y servicios de SEO y AEO.',
      navHeading: 'Navegación',
      navLinks: [
        {label: 'Servicios', href: '#services'},
        {label: 'Conceptos de muestra', href: '#work'},
        {label: 'Nosotros y enfoque', href: '#approach'},
        {label: 'SEO y AEO', href: '#search'},
        {label: 'Contacto', href: '#contact'},
      ],
      socialHeading: 'Perfiles (marcadores pendientes)',
      copyright: (year, legalEntity) =>
        `© ${year} ${legalEntity}. Todos los derechos reservados.`,
      privacyLabel: '[Política de privacidad]',
      termsLabel: '[Aviso legal y términos]',
    },
    legal: {
      eyebrow: 'Aviso legal provisional',
      closeCta: 'Cerrar',
      privacyTitle: '[Política de privacidad]',
      privacyParagraphs: (legalEntity, domain, email) => [
        `Este texto provisional reserva el espacio para la política de privacidad oficial de ${legalEntity}, responsable del dominio ${domain}.`,
        `Antes de publicar, completa los apartados legales sobre tratamiento de datos del formulario, base jurídica, conservación, derechos aplicables y contacto en ${email}.`,
      ],
      termsTitle: '[Aviso legal y términos]',
      termsParagraphs: (legalEntity, domain) => [
        `Este texto provisional reserva el espacio para el aviso legal y los términos de uso del sitio web ${domain}, titularidad de ${legalEntity}.`,
        'Antes de publicar, incorpora los datos registrales, condiciones de uso, propiedad intelectual y jurisdicción revisados por asesoría legal.',
      ],
    },
  },

  en: {
    meta: {
      htmlLang: 'en',
      ogLocale: 'en_US',
      ogLocaleAlternate: 'es_ES',
      title: '[Agency Name] — Websites, Custom Apps, Maintenance & SEO',
      description:
        'Independent digital agency building business websites, custom digital applications, website maintenance, and SEO & AEO with a clear, practical approach.',
      organizationDescription:
        'Independent digital agency specializing in professional websites for businesses, custom digital solutions and applications, website maintenance and improvements, and SEO and AEO services.',
      offerCatalogName: 'Digital Services',
      knowsAbout: [
        'Business website development',
        'Custom digital solutions and web applications',
        'Website maintenance and continuous improvement',
        'Technical and content SEO',
        'AEO (Answer Engine Optimization)',
      ],
    },
    brand: {
      name: '[Agency Name]',
      domain: '[domain.com]',
      contactSummary: '[Contact Details]',
      email: '[email@domain.com]',
      phone: '[Phone]',
      serviceArea: '[Service Area]',
      addressOptional: '[Business Address — optional]',
      legalEntity: '[Legal Entity Name]',
      socialLinks: [
        {label: '[LinkedIn]', href: '#contact'},
        {label: '[X / Twitter]', href: '#contact'},
        {label: '[Instagram]', href: '#contact'},
        {label: '[GitHub]', href: '#contact'},
      ],
    },
    a11y: {
      skipToContent: 'Skip to main content',
      primaryNav: 'Primary navigation',
      mobileNav: 'Mobile navigation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      scrollToServices: 'Jump to services section',
      languageSwitchLabel: 'Language switcher',
      switchToEs: 'Switch language to Spanish',
      switchToEn: 'Switch language to English',
      heroAriaLabel: 'Agency introduction',
      filterTablist: 'Filter placeholder concepts by service',
      seoTablist: 'SEO and AEO pillars',
      closeDrawer: 'Close project drawer',
      closeDrawerBackdrop: 'Close project overview',
      closeLegalBackdrop: 'Close legal notice',
      closeLegalDialog: 'Close dialog',
      copyEmailLabel: 'Copy placeholder email address',
      inquireAbout: (serviceTitle) => `Inquire about ${serviceTitle}`,
      openProjectOverview: (projectTitle) => `Open overview for ${projectTitle}`,
    },
    nav: {
      links: [
        {label: 'Services', href: '#services'},
        {label: 'Work', href: '#work'},
        {label: 'Approach', href: '#approach'},
        {label: 'SEO & AEO', href: '#search'},
      ],
      cta: 'Request Proposal',
    },
    hero: {
      kickerRole: 'Independent digital agency',
      headline: 'Websites and apps that explain your value and drive real enquiries.',
      supporting:
        '[Agency Name] builds professional websites for businesses, custom digital applications, ongoing website maintenance, and SEO and AEO services. Direct communication, clear scope, and fair pricing.',
      primaryCta: 'Request a Clear Proposal',
      secondaryCta: 'See the 4 Services',
      trustHighlights: ['Direct contact', 'Fair pricing', 'No empty promises'],
      scrollCue: 'Explore services',
    },
    services: {
      eyebrow: 'Services',
      heading: 'What we solve and how we help your business.',
      intro:
        'Each area addresses a concrete business problem. Start with one priority or combine several under a single direct point of contact.',
      problemLabel: 'Common problem',
      benefitsLabel: 'Practical benefits',
      items: [
        {
          index: '01.',
          id: 'websites',
          scopeKey: 'websites',
          title: 'Professional websites for businesses',
          summary:
            'Clear, fast, accessible websites built to establish trust within seconds and turn visits into well-informed enquiries.',
          problem:
            'Your current site feels dated, reads poorly on mobile, or leaves visitors unsure what you offer and how to get in touch.',
          deliverables: [
            'Clear offer and positioning right away',
            'Polished mobile-first reading experience',
            'Lean semantic HTML for fast loading',
            'Straightforward CTAs and validated forms',
          ],
          ctaLabel: 'Ask about a website',
          span: 'wide',
        },
        {
          index: '02.',
          id: 'applications',
          scopeKey: 'applications',
          title: 'Custom digital solutions and applications',
          summary:
            'Web apps, portals, and tailored tools built around how your team actually works—easy to use and straightforward to maintain.',
          problem:
            'Manual bottlenecks, scattered spreadsheets, or off-the-shelf software that does not match your real workflows.',
          deliverables: [
            'Features shaped around real operations',
            'Clean interface that cuts daily friction',
            'Integrations scoped to actual needs',
            'Practical handover documentation',
          ],
          ctaLabel: 'Discuss a custom app',
          span: 'narrow',
        },
        {
          index: '03.',
          id: 'maintenance',
          scopeKey: 'maintenance',
          title: 'Website maintenance and improvements',
          summary:
            'Practical technical care, updates, and iterative upgrades to keep your existing website fast, stable, and credible.',
          problem:
            'Unfixed bugs, outdated pages, or mobile glitches eroding trust when you do not want to rebuild from scratch.',
          deliverables: [
            'Priority bug and layout fixes',
            'Content updates and new sections',
            'Speed, contrast, and accessibility gains',
            'Steady progress on your current codebase',
          ],
          ctaLabel: 'Request a site review',
          span: 'narrow',
        },
        {
          index: '04.',
          id: 'seo',
          scopeKey: 'seo',
          title: 'SEO and AEO services',
          summary:
            'Technical hygiene, valid Schema.org data, and clear answer-ready copy so search engines and AI systems understand your services accurately—with zero fake guarantees.',
          problem:
            'You deliver strong work, yet your website is hard to find or poorly interpreted by search engines and AI answer tools.',
          deliverables: [
            'Technical SEO, canonicals, and bilingual hreflang',
            'Logical heading hierarchy and internal links',
            'Valid Schema.org JSON-LD structured data',
            'Plain, direct copy and practical AEO FAQs',
          ],
          ctaLabel: 'Ask about SEO & AEO',
          span: 'wide',
        },
        {
          index: '05.',
          id: 'social',
          scopeKey: 'social',
          title: 'Social Media & Digital Presence',
          summary:
            'Social account management, content planning, Google Business Profile optimization, and review management. Paid advertising campaigns are scoped separately.',
          problem:
            'Inconsistent social profiles, outdated business listings, or unmanaged reviews make it harder for customers to trust and reach your business.',
          deliverables: [
            'Account management & planning for Instagram, Facebook, and TikTok',
            'Google Business Profile setup, optimization, and updates',
            'Online reputation and review monitoring workflows',
            'Google Ads and paid campaigns only as separate services',
          ],
          ctaLabel: 'Ask about social media',
          span: 'narrow',
        },
        {
          index: '06.',
          id: 'media',
          scopeKey: 'media',
          title: 'Photography, Video & Content Production',
          summary:
            'Food, product, venue, and team photography, promotional videos, and reels for websites, menus, and campaigns. Physical shoots are coordinated with external specialists when applicable.',
          problem:
            'Generic or low-quality imagery weakens trust across your website, digital menus, and social channels.',
          deliverables: [
            'Food and product photography',
            'Restaurant, business space, and team photography',
            'Promotional video and social media reels',
            'Visual assets prepared for websites, menus, and campaigns',
          ],
          ctaLabel: 'Ask about photo & video',
          span: 'narrow',
        },
        {
          index: '07.',
          id: 'merchandising',
          scopeKey: 'merchandising',
          title: 'Merchandising & Custom Products',
          summary:
            'Custom branded merchandise design covering t-shirts, mugs, tote bags, and corporate materials. Physical manufacturing and printing are handled through external specialist suppliers.',
          problem:
            'Inconsistent or unbranded promotional items fail to reinforce your business identity in daily operations and events.',
          deliverables: [
            'Custom branded merchandise design',
            'T-shirts, mugs, bags, and promotional products',
            'Corporate and advertising materials',
            'External printing & production coordination per brief',
          ],
          ctaLabel: 'Ask about merchandising',
          span: 'wide',
        },
        {
          index: '08.',
          id: 'ai',
          scopeKey: 'ai',
          title: 'Artificial Intelligence & Virtual Assistants',
          summary:
            'Medium-complexity AI chatbot integrated into your website to answer visitor questions from your business documentation and direct enquiries to WhatsApp or contact forms. Excludes automated bookings, CRM, and external automation.',
          problem:
            'Visitors repeatedly ask the same questions about services, hours, or pricing and leave when answers are hard to find quickly.',
          deliverables: [
            'AI chatbot integrated into the client website',
            'Answers grounded in client-provided documentation',
            'Covers services, products, opening hours, pricing & FAQs',
            'Matched interface with WhatsApp / contact form handoff',
          ],
          ctaLabel: 'Ask about AI assistant',
          span: 'narrow',
        },
      ],
    },
    portfolio: {
      eyebrow: 'Concept Samples',
      heading: 'How we structure each type of solution.',
      intro:
        'Note: the four items below are clearly labeled placeholder concepts—not client case studies or measured outcomes. They demonstrate our technical and conversion approach prior to adding approved real work.',
      allWorkLabel: 'All Work',
      overviewAction: 'View approach',
      idealForLabel: 'Built for:',
      categoryLabels: {
        websites: 'Business Websites',
        applications: 'Custom Apps',
        maintenance: 'Maintenance',
        seo: 'SEO & AEO',
        social: 'Social Media',
        media: 'Photo & Video',
        merchandising: 'Merchandising',
        ai: 'AI & Assistants',
      },
      projects: [
        {
          id: 'business-website-concept',
          title: 'Enquiry-Focused Business Website',
          categoryKey: 'websites',
          categoryLabel: 'Business Websites',
          year: '[Placeholder concept]',
          statusLabel: 'Placeholder concept',
          idealFor: 'Businesses that need to explain their value clearly and earn qualified leads.',
          image: PROJECT_MEDIA.websites.src,
          imageSrcSet: PROJECT_MEDIA.websites.srcSet,
          imageWidth: PROJECT_MEDIA.websites.width,
          imageHeight: PROJECT_MEDIA.websites.height,
          imageAlt:
            'Concept visual for a business website architecture featuring curved dark anodized aluminum and ribbed smoked glass with warm indirect lighting',
          fallbackTone: 'tone-websites',
          summary:
            'Clear structure helping any visitor grasp what a business offers in seconds and move naturally toward an enquiry.',
          brief:
            '[Project details — pending]. Models how to replace a cluttered or slow site with a focused, mobile-first path to contact.',
          approach:
            'Prioritizes a clear value proposition, logical heading hierarchy, lean page weight, and calm, well-placed calls to action.',
          deliverables: [
            'Conversion-oriented section structure',
            'Responsive mobile-to-desktop design',
            'Frontend build and SEO metadata',
            'Accessible, validated enquiry flow',
          ],
          technicalNotes: [
            'Placeholder concept: replace this copy, date, and visual asset with an approved real project before launch.',
            'No client names, endorsements, or invented results are included.',
          ],
        },
        {
          id: 'custom-application-concept',
          title: 'Custom Web App for Operations or Clients',
          categoryKey: 'applications',
          categoryLabel: 'Custom Apps',
          year: '[Placeholder concept]',
          statusLabel: 'Placeholder concept',
          idealFor: 'Teams relying on scattered spreadsheets or rigid generic tools.',
          image: PROJECT_MEDIA.applications.src,
          imageSrcSet: PROJECT_MEDIA.applications.srcSet,
          imageWidth: PROJECT_MEDIA.applications.width,
          imageHeight: PROJECT_MEDIA.applications.height,
          imageAlt:
            'Concept visual for a custom web application showing modular milled graphite blocks and dark optical glass tiles in an ordered grid',
          fallbackTone: 'tone-applications',
          summary:
            'Modular blueprint turning a concrete business workflow into a clean, maintainable web tool.',
          brief:
            '[Project details — pending]. Illustrates our approach to client portals, internal dashboards, and tailored web software.',
          approach:
            'Maps daily tasks first, then builds reusable components, dependable validation, and accessible keyboard navigation.',
          deliverables: [
            'Screen structure and user workflows',
            'Reusable component architecture',
            'Integrations scoped to project needs',
            'Maintainable documentation notes',
          ],
          technicalNotes: [
            'Placeholder concept: replace with an approved custom software case study when available.',
            'Contains zero fabricated performance figures, clients, or prices.',
          ],
        },
        {
          id: 'maintenance-improvement-concept',
          title: 'Review, Fixes & Improvement for Existing Sites',
          categoryKey: 'maintenance',
          categoryLabel: 'Maintenance',
          year: '[Placeholder concept]',
          statusLabel: 'Placeholder concept',
          idealFor: 'Businesses with a live website that needs steady fixes without a full rebuild.',
          image: PROJECT_MEDIA.maintenance.src,
          imageSrcSet: PROJECT_MEDIA.maintenance.srcSet,
          imageWidth: PROJECT_MEDIA.maintenance.width,
          imageHeight: PROJECT_MEDIA.maintenance.height,
          imageAlt:
            'Concept visual for website maintenance and improvement showing stable matte obsidian slabs and smoked glass planes with subtle blue edge light',
          fallbackTone: 'tone-maintenance',
          summary:
            'Practical roadmap to fix glitches, sharpen mobile layout, and refresh content cleanly and cost-effectively.',
          brief:
            '[Project details — pending]. Shows how to raise usability, contrast, speed, and stability on top of an existing site.',
          approach:
            'Ranks improvements by practical impact: technical reliability, mobile readability, accessibility, speed, and SEO housekeeping.',
          deliverables: [
            'Initial issue and priority review',
            'Targeted technical and visual fixes',
            'Content and layout updates',
            'Ongoing speed and link checks',
          ],
          technicalNotes: [
            'Placeholder concept: update with real documented maintenance work when authorized.',
            'Does not promise unconfirmed response SLAs or fixed plans.',
          ],
        },
        {
          id: 'seo-aeo-architecture-concept',
          title: 'Bilingual Technical SEO & AEO Foundation',
          categoryKey: 'seo',
          categoryLabel: 'SEO & AEO',
          year: '[Placeholder concept]',
          statusLabel: 'Placeholder concept',
          idealFor: 'Businesses seeking honest technical clarity across search engines and AI tools.',
          image: PROJECT_MEDIA.seo.src,
          imageSrcSet: PROJECT_MEDIA.seo.srcSet,
          imageWidth: PROJECT_MEDIA.seo.width,
          imageHeight: PROJECT_MEDIA.seo.height,
          imageAlt:
            'Concept visual for SEO and AEO clarity featuring dark optical glass prisms splitting a warm light beam into soft cobalt blue and violet bands',
          fallbackTone: 'tone-seo',
          summary:
            'Semantic markup, bilingual metadata, and valid Schema.org data that help machines interpret your services clearly.',
          brief:
            '[Project details — pending]. Demonstrates how titles, descriptions, FAQs, and JSON-LD align with visible page copy.',
          approach:
            'Pairs reciprocal canonical and hreflang signals with direct answers to real questions and truthful structured data.',
          deliverables: [
            'SEO metadata, canonical, and hreflang',
            'Schema.org graph (Organization, Service, FAQPage)',
            'Heading hierarchy and internal links',
            'Clear direct copy and useful FAQs',
          ],
          technicalNotes: [
            'Placeholder concept: replace with real audit documentation when available.',
            'Makes no promises of specific rankings or guaranteed AI recommendations.',
          ],
        },
      ],
      bridgeHeading: 'Need a tailored approach for your business?',
      bridgeBody:
        'Share a short outline of your situation and we will reply with honest feedback, clear scope, and no pressure.',
      bridgeCta: 'Tell us about your project',
    },
    drawer: {
      placeholderLabel: 'Placeholder notice: ',
      idealForHeading: 'Built for',
      briefHeading: 'Concept context',
      approachHeading: 'How we approach it',
      deliverablesHeading: 'Typical deliverables',
      similarProjectCta: 'Discuss a similar need',
    },
    approach: {
      eyebrow: 'About & Approach',
      heading: 'A direct, clear, and practical approach at fair pricing.',
      body: '[Agency Name] is an independent digital agency focused on building and improving useful digital work for real businesses. We skip unnecessary jargon and bloated processes so every step stays understandable and well executed.',
      note: 'Pending details: add confirmed agency name, background, and service area before launch.',
      principles: [
        {
          title: 'Direct & clear communication',
          detail:
            'We explain options, trade-offs, and deliverables in plain language so you always know what is being built and why.',
        },
        {
          title: 'Practical execution',
          detail:
            'We focus on improvements that genuinely help your website or application perform better—avoiding unnecessary technical complexity.',
        },
        {
          title: 'Fair pricing & defined scope',
          detail:
            'Every proposal reflects the actual work required, with transparent deliverables and no exaggerated promises.',
        },
      ],
      cadenceHeading: 'How we work',
      cadenceSubtitle: 'A transparent four-step process with no surprises',
      phases: [
        {
          index: '01.',
          title: 'Discovery & review',
          description:
            'Understand what you need, review your current setup, and set realistic goals.',
        },
        {
          index: '02.',
          title: 'Clear scope & pricing',
          description:
            'Define structure, deliverables, and fair, transparent pricing before work starts.',
        },
        {
          index: '03.',
          title: 'Design & build',
          description:
            'Build or improve your website, custom app, or SEO/AEO setup with direct review cycles.',
        },
        {
          index: '04.',
          title: 'Validation & care',
          description:
            'Check usability, accessibility, speed, and metadata, with optional ongoing maintenance.',
        },
      ],
      ctaLabel: 'Start with a clear conversation',
    },
    seoAeo: {
      eyebrow: 'SEO & AEO',
      heading: 'Clear structure for both search engines and AI answer systems.',
      intro:
        'A well-structured website helps people understand your business and makes it easier for search engines and AI systems to interpret your services accurately. We never promise rankings or guaranteed AI recommendations—we build honest, durable technical foundations.',
      definitionsHeading: 'Plain definitions',
      definitions: [
        {
          term: 'SEO (Search Engine Optimization)',
          description:
            'Technical, semantic, and content practices that help search engines crawl, index, and understand a website accurately.',
        },
        {
          term: 'AEO (Answer Engine Optimization)',
          description:
            'Organizing direct definitions, practical FAQs, and machine-readable structured data so AI-assisted answer systems can interpret your offer reliably.',
        },
      ],
      referenceLabel: 'Technical reference',
      pillars: [
        {
          id: 'technical',
          label: 'Technical SEO',
          heading: 'Clean crawl paths, canonicals, and bilingual hreflang',
          description:
            'Each language has its own URL, unique title, description, and reciprocal hreflang links so search engines index both editions cleanly without duplication.',
          points: [
            'Unique title and meta description per language',
            'Reciprocal canonical and hreflang tags for es-ES and en',
            'Ready-to-update robots.txt and bilingual sitemap.xml',
          ],
          codeLabel: 'Document head & hreflang signals',
          codeSnippet: `<html lang="en">
<link rel="canonical" href="https://[domain.com]/en/" />
<link rel="alternate" hreflang="es-ES" href="https://[domain.com]/" />
<link rel="alternate" hreflang="en" href="https://[domain.com]/en/" />
<link rel="alternate" hreflang="x-default" href="https://[domain.com]/" />`,
        },
        {
          id: 'semantic',
          label: 'Semantic Structure',
          heading: 'Logical heading hierarchy and descriptive links',
          description:
            'Real HTML5 landmarks let screen readers, crawlers, and language models distinguish navigation, primary offerings, and supporting details reliably.',
          points: [
            'Single primary H1 followed by properly nested H2, H3, and H4',
            'Explicit header, nav, main, section, article, and footer regions',
            'Definition lists (dl) and descriptive internal link text',
          ],
          codeLabel: 'Landmark & heading hierarchy',
          codeSnippet: `<main id="main-content">
  <section aria-labelledby="services-heading">
    <h2 id="services-heading">Services</h2>
    <article><h3>Professional websites for businesses</h3></article>
  </section>
</main>`,
        },
        {
          id: 'aeo',
          label: 'Answer Engines',
          heading: 'Direct, factual answers with zero hype',
          description:
            'Instead of vague slogans, key sections state confirmed services plainly and clearly flag any missing business details in brackets.',
          points: [
            'Concise explanations answering real buyer questions',
            'Consistent entity naming across visible copy, metadata, and schema',
            'No invented credentials, clients, or guaranteed ranking claims',
          ],
          codeLabel: 'Question & direct answer pattern',
          codeSnippet: `Question: "What services does [Agency Name] offer?"
Answer:   "Professional websites for businesses, custom digital solutions
           and applications, website maintenance and improvements, and
           SEO and AEO services with a direct, practical approach."`,
        },
        {
          id: 'schema',
          label: 'Structured Data',
          heading: 'Connected Schema.org JSON-LD graph',
          description:
            'Links WebSite, ProfessionalService, OfferCatalog, WebPage, and FAQPage nodes directly to visible content for each language.',
          points: [
            'Confirmed services modeled inside hasOfferCatalog without fake prices',
            'Neutral [Service Area] placeholder prepared for future local SEO',
            'FAQPage mirrored 1:1 to visible on-page Q&A content',
          ],
          codeLabel: 'Schema.org JSON-LD excerpt',
          codeSnippet: `{
  "@type": "ProfessionalService",
  "name": "[Agency Name]",
  "url": "https://[domain.com]/en/",
  "areaServed": "[Service Area]",
  "email": "[email@domain.com]"
}`,
        },
      ],
      faqHeading: 'Frequently Asked Questions',
      faqIntro:
        'Straightforward answers about our services and working approach—mirrored directly in this page’s FAQPage structured data.',
      faqItems: [
        {
          question: 'What services does [Agency Name] offer?',
          answer:
            '[Agency Name] is an independent digital agency offering four core services: professional websites for businesses, custom digital solutions and applications, website maintenance and improvements, and SEO and AEO services.',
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
          question: 'What is the difference between SEO and AEO—and are rankings guaranteed?',
          answer:
            'SEO optimizes technical structure, crawling, and content for traditional search engines. AEO organizes information with clear definitions and structured data so AI answer systems can interpret it reliably. No credible provider can guarantee specific rankings or AI recommendations.',
        },
        {
          question: 'How do you approach pricing and quotes?',
          answer:
            'We aim for fair, transparent pricing based on the actual scope of each project. Before starting, we clearly outline what is included, what will be delivered, and how we will work together.',
        },
        {
          question: 'Are the portfolio projects shown on this site client case studies?',
          answer:
            'No. The featured entries are clearly labeled placeholder concepts illustrating how we structure, design, and build solutions before adding approved real client projects.',
        },
      ],
      faqCtaLabel: 'Have another question? Ask us directly',
    },
    contact: {
      eyebrow: 'Contact',
      heading: 'Tell us what you need and we will outline a clear path.',
      intro:
        'Share a short summary of your project, maintenance need, or question. No pressure and no sales scripts.',
      detailsLabel: '[Contact Details]',
      phoneLabel: 'Phone',
      serviceAreaLabel: 'Service Area',
      addressLabel: 'Address',
      copyAction: 'Copy',
      copiedAction: 'Copied',
      copyFailedAction: 'Could not copy automatically; please select the text manually.',
      copyPendingHint: 'Placeholder until the live business email is added.',
      nextStepsHeading: 'What happens next',
      nextSteps: [
        {index: '01.', text: 'We review your situation and practical goals.'},
        {index: '02.', text: 'We reply with clear questions or an initial approach.'},
        {index: '03.', text: 'We agree on scope and fair pricing before starting.'},
      ],
      fields: {
        nameLabel: 'Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email',
        emailPlaceholder: 'name@company.com',
        orgLabel: 'Company or organization',
        orgPlaceholder: 'Optional',
        scopesLegend: 'Service of interest',
        stageLegend: 'Current stage (optional)',
        stageLabels: {
          new: 'New project',
          improve: 'Improve existing',
          exploring: 'Just exploring',
        },
        messageLabel: 'Short overview of what you need',
        messagePlaceholder:
          'What website, custom app, maintenance, or SEO/AEO help you are looking for and the problem you want to solve.',
        requiredTag: '(required)',
        optionalTag: '(optional)',
      },
      errors: {
        nameRequired: 'Please enter your name.',
        emailRequired: 'Please enter your email address.',
        emailInvalid: 'Please enter a valid email address.',
        messageTooShort: 'Please include a short description (at least 15 characters).',
      },
      briefTemplateLabels: {
        name: 'Name',
        email: 'Email',
        org: 'Company',
        services: 'Services',
        stage: 'Stage',
        overview: 'Overview',
      },
      endpointUnsetNote:
        'Backend not connected yet: set VITE_CONTACT_ENDPOINT to enable live delivery. For now, you can validate and copy your prepared brief.',
      submitCta: 'Prepare Enquiry',
      submitLiveCta: 'Send Enquiry',
      submittingCta: 'Sending enquiry…',
      states: {
        unconnectedTitle: 'Delivery not connected yet (no email was sent)',
        unconnectedHeading: (name) => `${name}, your brief is ready—backend delivery is still pending.`,
        unconnectedBody: (email) =>
          `Your details passed validation, but no mail server is connected to this build yet, so nothing was transmitted to ${email}.`,
        unconnectedHint:
          'Copy the structured brief below so nothing is lost, and connect [Contact Details] plus VITE_CONTACT_ENDPOINT before launch.',
        copyBriefCta: 'Copy Brief',
        copiedBriefCta: 'Brief Copied',
        editBriefCta: 'Edit Draft',
        sentTitle: 'Enquiry sent',
        sentHeading: (name) => `Thank you, ${name}. We received your enquiry.`,
        sentBody:
          'Your message was submitted through the configured endpoint. We will reply to the email address provided.',
        sentAnotherCta: 'Send Another Enquiry',
        errorTitle: 'Could not send enquiry',
        errorBody:
          'A network or server error occurred while sending your message. Your text is still here so you can retry or copy it.',
        retryCta: 'Try Again',
      },
    },
    footer: {
      description:
        'Independent digital agency: professional websites for businesses, custom digital solutions and applications, website maintenance and improvements, and SEO & AEO services.',
      navHeading: 'Navigation',
      navLinks: [
        {label: 'Services', href: '#services'},
        {label: 'Concept Samples', href: '#work'},
        {label: 'About & Approach', href: '#approach'},
        {label: 'SEO & AEO', href: '#search'},
        {label: 'Contact', href: '#contact'},
      ],
      socialHeading: 'Profiles (pending placeholders)',
      copyright: (year, legalEntity) =>
        `© ${year} ${legalEntity}. All rights reserved.`,
      privacyLabel: '[Privacy Policy]',
      termsLabel: '[Terms of Service]',
    },
    legal: {
      eyebrow: 'Placeholder Legal Notice',
      closeCta: 'Close',
      privacyTitle: '[Privacy Policy]',
      privacyParagraphs: (legalEntity, domain, email) => [
        `This placeholder notice reserves space for the official privacy policy of ${legalEntity}, operating ${domain}.`,
        `Before launch, complete disclosures covering inquiry data handling, legal basis, retention, applicable rights, and contact details at ${email}.`,
      ],
      termsTitle: '[Terms of Service]',
      termsParagraphs: (legalEntity, domain) => [
        `This placeholder notice reserves space for the official terms of service governing ${domain}, operated by ${legalEntity}.`,
        'Before launch, add registered entity details, usage terms, intellectual property notices, and applicable jurisdiction reviewed by counsel.',
      ],
    },
  },
};
