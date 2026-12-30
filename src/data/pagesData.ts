import {type CategoryKey, type Locale, type RouteId} from './routes';

export interface ServiceDetailCopy {
  routeId: RouteId;
  scopeKey: CategoryKey;
  eyebrow: string;
  title: string;
  lead: string;
  primaryCta: string;
  secondaryCta: string;
  problemsHeading: string;
  problems: {title: string; detail: string}[];
  benefitsHeading: string;
  benefits: string[];
  scopeHeading: string;
  scopeIntro: string;
  scopeItems: string[];
  idealForHeading: string;
  idealForBody: string;
  approachHeading: string;
  approachSteps: {index: string; title: string; detail: string}[];
  relatedHeading: string;
  relatedConceptId: string;
  relatedServicesHeading: string;
  relatedServiceKeys: CategoryKey[];
  faqHeading: string;
  ctaHeading: string;
  ctaBody: string;
}

export type FaqCategoryKey = 'all' | 'general' | 'services' | 'process' | 'seo' | 'projects';

export interface CategorizedFaq {
  category: Exclude<FaqCategoryKey, 'all'>;
  question: string;
  answer: string;
}

export interface MultipageContent {
  nav: {
    servicesTrigger: string;
    servicesOverviewLabel: string;
    servicesOverviewDesc: string;
    serviceItems: {
      scopeKey: CategoryKey;
      label: string;
      desc: string;
      routeId: RouteId;
    }[];
    projects: string;
    process: string;
    about: string;
    faq: string;
    contactCta: string;
    breadcrumbLabel: string;
    notFoundTitle: string;
    notFoundHeading: string;
    notFoundBody: string;
    notFoundHomeCta: string;
    notFoundServicesCta: string;
  };
  footer: {
    servicesHeading: string;
    companyHeading: string;
    allServicesLabel: string;
    contactLabel: string;
    faqLabel: string;
  };
  ctaBand: {
    eyebrow: string;
    heading: string;
    body: string;
    primaryCta: string;
    secondaryCta: string;
  };
  home: {
    servicesExploreLabel: string;
    servicesOverviewCta: string;
    projectsEyebrow: string;
    projectsHeading: string;
    projectsIntro: string;
    projectsAllCta: string;
    processCta: string;
    seoEyebrow: string;
    seoHeading: string;
    seoBody: string;
    seoCta: string;
    faqEyebrow: string;
    faqHeading: string;
    faqIntro: string;
    faqAllCta: string;
  };
  servicesHub: {
    eyebrow: string;
    title: string;
    lead: string;
    problemLabel: string;
    benefitsLabel: string;
    viewServiceCta: string;
    askServiceCta: string;
    combineHeading: string;
    combineIntro: string;
    combinations: {title: string; detail: string; routeIds: RouteId[]}[];
    ctaHeading: string;
    ctaBody: string;
  };
  serviceDetails: Partial<Record<CategoryKey, ServiceDetailCopy>>;
  projectsPage: {
    eyebrow: string;
    title: string;
    lead: string;
    transparencyHeading: string;
    transparencyBody: string;
    ctaHeading: string;
    ctaBody: string;
  };
  processPage: {
    eyebrow: string;
    title: string;
    lead: string;
    phasesHeading: string;
    clientInputLabel: string;
    deliverableLabel: string;
    phases: {
      index: string;
      title: string;
      summary: string;
      clientInput: string;
      deliverable: string;
    }[];
    principlesHeading: string;
    pricingHeading: string;
    pricingBody: string;
    pricingNote: string;
    faqLinkLabel: string;
    ctaHeading: string;
    ctaBody: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    lead: string;
    summaryHeading: string;
    summaryParagraphs: string[];
    identityHeading: string;
    identityFields: {label: string; value: string}[];
    capabilitiesHeading: string;
    capabilitiesIntro: string;
    principlesHeading: string;
    ctaHeading: string;
    ctaBody: string;
  };
  faqPage: {
    eyebrow: string;
    title: string;
    lead: string;
    filterLabel: string;
    categories: Record<FaqCategoryKey, string>;
    items: CategorizedFaq[];
    ctaHeading: string;
    ctaBody: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    lead: string;
    faqHelperText: string;
    faqHelperCta: string;
  };
}

export const MULTIPAGE_CONTENT: Record<Locale, MultipageContent> = {
  'es-ES': {
    nav: {
      servicesTrigger: 'Servicios',
      servicesOverviewLabel: 'Todos los servicios',
      servicesOverviewDesc: 'Comparativa general de nuestras ocho líneas de servicio.',
      serviceItems: [
        {
          scopeKey: 'websites',
          label: 'Webs profesionales',
          desc: 'Sitios claros, rápidos y enfocados a consultas.',
          routeId: 'serviceWebsites',
        },
        {
          scopeKey: 'applications',
          label: 'Soluciones digitales',
          desc: 'Aplicaciones web y herramientas a medida.',
          routeId: 'serviceApplications',
        },
        {
          scopeKey: 'maintenance',
          label: 'Mantenimiento web',
          desc: 'Correcciones, mejoras y evolución continua.',
          routeId: 'serviceMaintenance',
        },
        {
          scopeKey: 'seo',
          label: 'SEO y AEO',
          desc: 'Base técnica para buscadores y motores de IA.',
          routeId: 'serviceSeo',
        },
        {
          scopeKey: 'social',
          label: 'Redes sociales',
          desc: 'Contenido, Google Business Profile y reseñas.',
          routeId: 'serviceSocial',
        },
        {
          scopeKey: 'media',
          label: 'Fotografía y vídeo',
          desc: 'Producto, espacios, reels y activos visuales.',
          routeId: 'serviceMedia',
        },
        {
          scopeKey: 'merchandising',
          label: 'Merchandising',
          desc: 'Diseño de productos personalizados con marca.',
          routeId: 'serviceMerchandising',
        },
        {
          scopeKey: 'ai',
          label: 'IA y asistentes virtuales',
          desc: 'Chatbot web informativo con tu documentación.',
          routeId: 'serviceAi',
        },
      ],
      projects: 'Proyectos',
      process: 'Cómo trabajamos',
      about: 'Agencia',
      faq: 'Preguntas frecuentes',
      contactCta: 'Contacto',
      breadcrumbLabel: 'Ruta de navegación',
      notFoundTitle: 'Página no encontrada',
      notFoundHeading: 'No encontramos esa dirección.',
      notFoundBody:
        'Es posible que el enlace haya cambiado o esté mal escrito. Puedes volver al inicio o revisar nuestros servicios.',
      notFoundHomeCta: 'Ir al inicio',
      notFoundServicesCta: 'Ver servicios',
    },
    footer: {
      servicesHeading: 'Servicios',
      companyHeading: 'Empresa',
      allServicesLabel: 'Resumen de servicios',
      contactLabel: 'Contacto',
      faqLabel: 'Preguntas frecuentes',
    },
    ctaBand: {
      eyebrow: 'Siguiente paso',
      heading: '¿Tienes un proyecto o una mejora en mente?',
      body: 'Cuéntanos brevemente tu caso y te responderemos con un planteamiento claro, alcance realista y precios justos.',
      primaryCta: 'Solicitar propuesta clara',
      secondaryCta: 'Ver cómo trabajamos',
    },
    home: {
      servicesExploreLabel: 'Ver detalle',
      servicesOverviewCta: 'Explorar todos los servicios',
      projectsEyebrow: 'Conceptos de muestra',
      projectsHeading: 'Ejemplos claros de cómo estructuramos cada solución.',
      projectsIntro:
        'Las cuatro piezas mostradas son conceptos de muestra, no clientes reales ni resultados medidos. Sirven para enseñar nuestro enfoque técnico y de conversión.',
      projectsAllCta: 'Ver página de proyectos',
      processCta: 'Ver el proceso paso a paso',
      seoEyebrow: 'SEO y AEO',
      seoHeading: 'Visibilidad técnica para buscadores y sistemas de respuesta con IA.',
      seoBody:
        'Combinamos estructura semántica, metadatos bilingües, Schema.org y respuestas claras para que personas y máquinas entiendan tu oferta sin promesas vacías.',
      seoCta: 'Ver el servicio de SEO y AEO',
      faqEyebrow: 'Preguntas frecuentes',
      faqHeading: 'Dudas habituales antes de empezar.',
      faqIntro: 'Respuestas breves y honestas sobre alcance, precios y forma de trabajar.',
      faqAllCta: 'Ver todas las preguntas',
    },
    servicesHub: {
      eyebrow: 'Servicios',
      title: 'Ocho líneas de trabajo pensadas para resolver necesidades reales.',
      lead: 'Puedes empezar por una única necesidad concreta o combinar varias áreas bajo una misma interlocución, sin intermediarios ni paquetes forzados.',
      problemLabel: 'Problema habitual',
      benefitsLabel: 'Qué consigues',
      viewServiceCta: 'Ver página del servicio',
      askServiceCta: 'Consultar este servicio',
      combineHeading: 'Cómo suelen combinarse',
      combineIntro:
        'Cada proyecto se ajusta al momento real de tu negocio. Estas son combinaciones habituales según el punto de partida:',
      combinations: [
        {
          title: 'Lanzamiento o renovación completa',
          detail:
            'Una nueva web profesional acompañada desde el inicio por estructura técnica SEO y AEO bilingüe.',
          routeIds: ['serviceWebsites', 'serviceSeo'],
        },
        {
          title: 'Sitio existente con margen de mejora',
          detail:
            'Mantenimiento y corrección prioritaria junto con ajustes semánticos, metadatos y contenidos claros.',
          routeIds: ['serviceMaintenance', 'serviceSeo'],
        },
        {
          title: 'Web corporativa + herramienta interna',
          detail:
            'Presencia pública clara conectada con una aplicación web adaptada a los procesos diarios de tu equipo.',
          routeIds: ['serviceWebsites', 'serviceApplications'],
        },
      ],
      ctaHeading: '¿No sabes por qué servicio empezar?',
      ctaBody:
        'Explícanos qué te está frenando hoy y te diremos con franqueza qué tiene sentido abordar primero.',
    },
    serviceDetails: {
      websites: {
        routeId: 'serviceWebsites',
        scopeKey: 'websites',
        eyebrow: 'Servicio 01 · Webs profesionales',
        title: 'Webs profesionales para empresas que explican tu valor y facilitan el contacto.',
        lead: 'Diseñamos y desarrollamos sitios web claros, rápidos y accesibles, pensados primero para móvil y orientados a convertir visitas en consultas cualificadas.',
        primaryCta: 'Pedir propuesta web',
        secondaryCta: 'Ver proyectos de muestra',
        problemsHeading: 'Problemas que resolvemos',
        problems: [
          {
            title: 'Mensaje poco claro',
            detail:
              'Visitantes que entran y no entienden en segundos qué hace tu empresa ni por qué debería contactar.',
          },
          {
            title: 'Mala experiencia móvil',
            detail:
              'Textos pequeños, botones incómodos, desbordamientos o formularios lentos en el teléfono.',
          },
          {
            title: 'Imagen desactualizada o lenta',
            detail:
              'Sitios pesados con fallos visuales que restan confianza antes de iniciar la conversación.',
          },
        ],
        benefitsHeading: 'Beneficios prácticos',
        benefits: [
          'Propuesta comercial comprensible en los primeros segundos',
          'Diseño cuidado de móvil a escritorio sin desajustes',
          'HTML semántico y carga ágil para personas y buscadores',
          'Accesibilidad por teclado, buen contraste y formularios claros',
        ],
        scopeHeading: 'Qué suele incluir el alcance',
        scopeIntro:
          'Adaptamos cada proyecto al tamaño real de la empresa y al contenido disponible.',
        scopeItems: [
          'Arquitectura de páginas y navegación multipágina',
          'Redacción y orden de secciones orientada a consultas',
          'Diseño responsive completo y estados interactivos',
          'Metadatos SEO base, canonical y soporte bilingüe si aplica',
          'Formularios accesibles con validación y estados honestos',
          'Revisión de rendimiento, contraste y enlaces antes de publicar',
        ],
        idealForHeading: 'Pensado para',
        idealForBody:
          'Empresas de servicios, negocios independientes y equipos que necesitan una web seria, directa y fácil de entender sin complicaciones innecesarias.',
        approachHeading: 'Cómo lo ejecutamos',
        approachSteps: [
          {
            index: '01.',
            title: 'Estructura y prioridades',
            detail: 'Definimos qué páginas hacen falta, qué dudas resolver y cuál es la acción principal.',
          },
          {
            index: '02.',
            title: 'Diseño y jerarquía',
            detail: 'Organizamos tipografía, espaciado y recorridos móviles antes de pulir detalles.',
          },
          {
            index: '03.',
            title: 'Desarrollo limpio',
            detail: 'Construimos código mantenible, rápido y compatible con accesibilidad y SEO técnico.',
          },
          {
            index: '04.',
            title: 'Validación final',
            detail: 'Probamos enlaces, formularios, pantallas y metadatos antes de lanzar.',
          },
        ],
        relatedHeading: 'Concepto de referencia',
        relatedConceptId: 'business-website-concept',
        relatedServicesHeading: 'Servicios complementarios',
        relatedServiceKeys: ['seo', 'maintenance', 'applications'],
        faqHeading: 'Preguntas sobre webs profesionales',
        ctaHeading: '¿Necesitas renovar o crear tu web profesional?',
        ctaBody: 'Cuéntanos qué quieres mejorar y preparamos un alcance claro con precio justo.',
      },
      applications: {
        routeId: 'serviceApplications',
        scopeKey: 'applications',
        eyebrow: 'Servicio 02 · Soluciones digitales',
        title: 'Soluciones y aplicaciones digitales a medida para tu operativa real.',
        lead: 'Construimos aplicaciones web, portales y herramientas internas diseñadas exactamente alrededor de cómo trabaja tu equipo, sin añadir complejidad innecesaria.',
        primaryCta: 'Consultar app a medida',
        secondaryCta: 'Ver cómo trabajamos',
        problemsHeading: 'Problemas que resolvemos',
        problems: [
          {
            title: 'Trabajo manual repetitivo',
            detail:
              'Horas perdidas copiando información entre hojas sueltas, correos y documentos desconectados.',
          },
          {
            title: 'Software genérico rígido',
            detail:
              'Herramientas estándar que obligan a cambiar procesos que ya funcionan o cobran por funciones que no usas.',
          },
          {
            title: 'Falta de visibilidad interna',
            detail:
              'Dificultad para seguir estados, solicitudes o tareas en un único lugar claro y ordenado.',
          },
        ],
        benefitsHeading: 'Beneficios prácticos',
        benefits: [
          'Flujos pensados alrededor de las tareas reales de tu equipo',
          'Interfaz clara que reduce errores y tiempo de aprendizaje',
          'Arquitectura modular fácil de ampliar cuando haga falta',
          'Integraciones ajustadas a las necesidades confirmadas',
        ],
        scopeHeading: 'Qué suele incluir el alcance',
        scopeIntro:
          'Priorizamos primero la versión funcional que más valor aporta desde el primer día.',
        scopeItems: [
          'Análisis de flujos de usuario y reglas de negocio',
          'Definición de pantallas, permisos y estados de error',
          'Desarrollo frontend y conexión con APIs o bases de datos según alcance',
          'Validación de datos y controles accesibles por teclado',
          'Revisión con el equipo antes de puesta en marcha',
          'Documentación funcional básica para mantenimiento futuro',
        ],
        idealForHeading: 'Pensado para',
        idealForBody:
          'Equipos y empresas que necesitan un portal de clientes, un panel operativo o una herramienta web concreta que el software estándar no resuelve bien.',
        approachHeading: 'Cómo lo ejecutamos',
        approachSteps: [
          {
            index: '01.',
            title: 'Mapa del proceso',
            detail: 'Entendemos cómo se trabaja hoy y dónde se pierde tiempo o claridad.',
          },
          {
            index: '02.',
            title: 'Alcance viable',
            detail: 'Acordamos la primera versión útil con entregables claros y precio justo.',
          },
          {
            index: '03.',
            title: 'Construcción iterativa',
            detail: 'Desarrollamos y revisamos pantallas y flujos reales con comunicación directa.',
          },
          {
            index: '04.',
            title: 'Entrega documentada',
            detail: 'Validamos casos límite y dejamos notas claras para seguir evolucionando.',
          },
        ],
        relatedHeading: 'Concepto de referencia',
        relatedConceptId: 'custom-application-concept',
        relatedServicesHeading: 'Servicios complementarios',
        relatedServiceKeys: ['websites', 'maintenance', 'seo'],
        faqHeading: 'Preguntas sobre aplicaciones a medida',
        ctaHeading: '¿Tienes un proceso que merece una herramienta propia?',
        ctaBody: 'Explícanos cómo trabajas hoy y valoramos una solución práctica y realista.',
      },
      maintenance: {
        routeId: 'serviceMaintenance',
        scopeKey: 'maintenance',
        eyebrow: 'Servicio 03 · Mantenimiento web',
        title: 'Mantenimiento y mejora web para cuidar lo que ya tienes publicado.',
        lead: 'Revisamos, corregimos y evolucionamos tu sitio actual para mantenerlo estable, rápido, legible en móvil y al día, sin necesidad de rehacerlo desde cero.',
        primaryCta: 'Solicitar revisión web',
        secondaryCta: 'Ver proyectos de muestra',
        problemsHeading: 'Problemas que resolvemos',
        problems: [
          {
            title: 'Errores y desajustes acumulados',
            detail:
              'Enlaces rotos, secciones descuadradas en móvil o fallos en formularios que espantan contactos.',
          },
          {
            title: 'Contenido desactualizado',
            detail:
              'Páginas que ya no reflejan tus servicios actuales porque cada cambio se vuelve pesado o arriesgado.',
          },
          {
            title: 'Rendimiento y accesibilidad mejorables',
            detail:
              'Imágenes pesadas, bajo contraste o problemas de teclado que degradan la experiencia real.',
          },
        ],
        benefitsHeading: 'Beneficios prácticos',
        benefits: [
          'Correcciones priorizadas por impacto real en el negocio',
          'Aprovecha la inversión que ya hiciste en tu web actual',
          'Mejoras graduales de velocidad, contraste y usabilidad',
          'Cambios explicados de forma clara antes de aplicarlos',
        ],
        scopeHeading: 'Qué suele incluir el alcance',
        scopeIntro:
          'Acordamos tareas concretas puntuales o seguimiento periódico según la situación real.',
        scopeItems: [
          'Revisión inicial de fallos visuales, enlaces y formularios',
          'Actualizaciones de textos, páginas y recursos multimedia',
          'Optimización de imágenes, pesos y estabilidad visual',
          'Ajustes de contraste, foco de teclado y lectura móvil',
          'Verificación técnica tras cada modificación relevante',
          'Higiene básica de metadatos, canonical y redirecciones',
        ],
        idealForHeading: 'Pensado para',
        idealForBody:
          'Empresas con una web operativa que necesita correcciones fiables, pequeñas evoluciones y cuidado técnico sin asumir un rediseño total.',
        approachHeading: 'Cómo lo ejecutamos',
        approachSteps: [
          {
            index: '01.',
            title: 'Diagnóstico práctico',
            detail: 'Identificamos qué falla hoy y qué cambios aportan mayor beneficio primero.',
          },
          {
            index: '02.',
            title: 'Plan de tareas',
            detail: 'Separamos correcciones urgentes de mejoras evolutivas con presupuesto claro.',
          },
          {
            index: '03.',
            title: 'Aplicación cuidada',
            detail: 'Implementamos cambios sin romper el diseño ni las URLs existentes.',
          },
          {
            index: '04.',
            title: 'Comprobación',
            detail: 'Validamos compilación, visualización móvil y rutas afectadas antes de cerrar.',
          },
        ],
        relatedHeading: 'Concepto de referencia',
        relatedConceptId: 'maintenance-improvement-concept',
        relatedServicesHeading: 'Servicios complementarios',
        relatedServiceKeys: ['seo', 'websites', 'applications'],
        faqHeading: 'Preguntas sobre mantenimiento web',
        ctaHeading: '¿Tu web necesita correcciones o mejoras concretas?',
        ctaBody: 'Envíanos el resumen de los fallos o cambios pendientes y te damos un plan claro.',
      },
      seo: {
        routeId: 'serviceSeo',
        scopeKey: 'seo',
        eyebrow: 'Servicio 04 · SEO y AEO',
        title: 'Servicios de SEO y AEO para que te encuentren y te entiendan mejor.',
        lead: 'Preparamos la base técnica, semántica y de contenidos para buscadores tradicionales y sistemas de respuesta con IA. Sin promesas de rankings imposibles.',
        primaryCta: 'Consultar SEO y AEO',
        secondaryCta: 'Ver preguntas frecuentes',
        problemsHeading: 'Problemas que resolvemos',
        problems: [
          {
            title: 'Estructura difícil de rastrear',
            detail:
              'Títulos duplicados, ausencia de canonical o rutas bilingües mal relacionadas que confunden a los buscadores.',
          },
          {
            title: 'Servicios mal explicados',
            detail:
              'Textos vagos sin definiciones concretas que impiden a las personas y a la IA saber qué ofreces.',
          },
          {
            title: 'Falta de datos estructurados fiables',
            detail:
              'Ausencia de Schema.org o marcado desconectado del contenido realmente visible en cada página.',
          },
        ],
        benefitsHeading: 'Beneficios prácticos',
        benefits: [
          'Indexación ordenada con URLs, canonical y hreflang coherentes',
          'Jerarquía HTML limpia que favorece accesibilidad y comprensión',
          'Datos estructurados válidos y alineados con la realidad del sitio',
          'Preguntas y respuestas directas útiles para usuarios y motores de IA',
        ],
        scopeHeading: 'Qué suele incluir el alcance',
        scopeIntro:
          'Trabajamos exclusivamente con hechos confirmados y sin tácticas artificiales.',
        scopeItems: [
          'Auditoría de títulos, descripciones, encabezados y enlaces internos',
          'Configuración de canonical, hreflang, robots.txt y sitemap.xml',
          'Implementación de Schema.org (Organization, Service, BreadcrumbList, FAQPage)',
          'Definiciones claras y redacción orientada a dudas reales de clientes',
          'Optimización de atributos alt, dimensiones y peso de imágenes',
          'Preparación neutral para SEO local usando solo datos reales confirmados',
        ],
        idealForHeading: 'Pensado para',
        idealForBody:
          'Empresas que quieren mejorar su base orgánica y su legibilidad en buscadores y herramientas de IA de forma honesta, técnica y sostenible.',
        approachHeading: 'Cómo lo ejecutamos',
        approachSteps: [
          {
            index: '01.',
            title: 'Revisión técnica',
            detail: 'Auditamos indexación, metadatos, idiomas, velocidad y enlaces internos.',
          },
          {
            index: '02.',
            title: 'Arquitectura y claridad',
            detail: 'Ordenamos páginas, encabezados y respuestas directas por intención de consulta.',
          },
          {
            index: '03.',
            title: 'Datos estructurados',
            detail: 'Conectamos un grafo JSON-LD fiel al contenido visible de cada ruta.',
          },
          {
            index: '04.',
            title: 'Validación continua',
            detail: 'Verificamos consistencia entre HTML, sitemap, hreflang y textos.',
          },
        ],
        relatedHeading: 'Concepto de referencia',
        relatedConceptId: 'seo-aeo-architecture-concept',
        relatedServicesHeading: 'Servicios complementarios',
        relatedServiceKeys: ['websites', 'maintenance', 'applications'],
        faqHeading: 'Preguntas sobre SEO y AEO',
        ctaHeading: '¿Quieres ordenar la base SEO y AEO de tu web?',
        ctaBody: 'Cuéntanos qué idiomas y servicios necesitas posicionar con rigor técnico.',
      },
    },
    projectsPage: {
      eyebrow: 'Proyectos y conceptos',
      title: 'Cómo estructuramos cada tipo de solución digital.',
      lead: 'Explora los cuatro enfoques de muestra que ilustran nuestro criterio de arquitectura, diseño responsive, conversión y SEO técnico.',
      transparencyHeading: 'Transparencia sobre estos proyectos',
      transparencyBody:
        'Todas las piezas mostradas en esta página son conceptos de muestra claramente identificados. No representan clientes reales, encargos publicados ni métricas inventadas. Se sustituirán únicamente por trabajos reales autorizados.',
      ctaHeading: '¿Te encaja alguno de estos enfoques para tu negocio?',
      ctaBody: 'Cuéntanos qué necesitas resolver y definimos un planteamiento ajustado a tu caso.',
    },
    processPage: {
      eyebrow: 'Cómo trabajamos',
      title: 'Un proceso transparente en cuatro pasos, sin sorpresas.',
      lead: 'Trabajamos con trato directo, decisiones explicadas en lenguaje claro y alcance acordado antes de escribir una sola línea de código.',
      phasesHeading: 'Paso a paso',
      clientInputLabel: 'Qué necesitamos de ti',
      deliverableLabel: 'Qué te llevas',
      phases: [
        {
          index: '01.',
          title: 'Conversación y diagnóstico',
          summary:
            'Escuchamos qué problema quieres resolver, revisamos tu punto de partida y definimos objetivos realistas.',
          clientInput: 'Resumen de tu negocio, situación actual y dudas prioritarias.',
          deliverable: 'Diagnóstico claro con recomendaciones honestas sobre por dónde empezar.',
        },
        {
          index: '02.',
          title: 'Alcance y precio justo',
          summary:
            'Concretamos qué páginas, funciones o mejoras entran, qué queda fuera y cómo se organiza la colaboración.',
          clientInput: 'Confirmación de prioridades, contenidos disponibles y plazos deseados.',
          deliverable: 'Propuesta comprensible, entregables definidos y presupuesto sin letra pequeña.',
        },
        {
          index: '03.',
          title: 'Diseño y ejecución',
          summary:
            'Construimos o mejoramos la web, aplicación o base SEO y AEO con revisiones directas y sin burocracia.',
          clientInput: 'Comentarios puntuales en cada revisión y validación de textos reales.',
          deliverable: 'Versión funcional navegable en móvil, tablet y escritorio.',
        },
        {
          index: '04.',
          title: 'Validación y acompañamiento',
          summary:
            'Revisamos accesibilidad, rendimiento, enlaces y metadatos antes de cerrar, con opción de mantenimiento.',
          clientInput: 'Aprobación final y datos reales de dominio/contacto para publicar.',
          deliverable: 'Proyecto verificado, documentación básica y base lista para crecer.',
        },
      ],
      principlesHeading: 'Principios que guían el trabajo',
      pricingHeading: 'Precios justos y alcance claro',
      pricingBody:
        'No publicamos tarifas genéricas porque cada web, aplicación o mejora tiene un alcance distinto. Valoramos el trabajo real necesario y te explicamos claramente qué incluye cada partida antes de comprometerte.',
      pricingNote: 'Sin costes ocultos, sin extras forzados y sin promesas que no se pueden garantizar.',
      faqLinkLabel: 'Consultar preguntas frecuentes',
      ctaHeading: '¿Empezamos por revisar tu situación actual?',
      ctaBody: 'Envíanos un resumen breve y te responderemos con claridad sobre los siguientes pasos.',
    },
    aboutPage: {
      eyebrow: 'Sobre la agencia',
      title: 'Una agencia digital independiente enfocada en hacer bien lo esencial.',
      lead: '[Nombre de la Agencia] nace para ofrecer webs profesionales, aplicaciones a medida, mantenimiento y SEO/AEO con trato directo, claridad y precios justos.',
      summaryHeading: 'Cómo entendemos nuestro trabajo',
      summaryParagraphs: [
        'Creemos que una buena web o aplicación no necesita discursos complicados ni estructuras hinchadas. Necesita explicar con claridad qué hace tu negocio, funcionar rápido en cualquier pantalla y facilitar el contacto.',
        'Trabajamos directamente contigo en cada fase: explicamos ventajas, límites y prioridades en lenguaje llano para que tomes decisiones informadas en todo momento.',
        'Esta página mantiene marcadores entre corchetes para la información corporativa pendiente de confirmación, evitando inventar historia, premios, ubicaciones o clientes.',
      ],
      identityHeading: 'Ficha informativa (marcadores pendientes)',
      identityFields: [
        {label: 'Nombre comercial', value: '[Nombre de la Agencia]'},
        {label: 'Razón social', value: '[Razón Social]'},
        {label: 'Área de servicio', value: '[Área de servicio]'},
        {label: 'Dirección (opcional)', value: '[Dirección comercial — opcional]'},
        {label: 'Correo de contacto', value: '[correo@dominio.com]'},
        {label: 'Teléfono', value: '[Teléfono]'},
      ],
      capabilitiesHeading: 'Nuestras ocho líneas de servicio',
      capabilitiesIntro:
        'Cubrimos ocho áreas digitales y de marca coordinadas con transparencia sobre el alcance, exclusiones y especialistas externos:',
      principlesHeading: 'Lo que puedes esperar',
      ctaHeading: '¿Hablamos sobre tu empresa?',
      ctaBody: 'Sin presentaciones eternas ni compromisos: cuéntanos qué necesitas y lo valoramos.',
    },
    faqPage: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Respuestas claras antes de iniciar un proyecto.',
      lead: 'Agrupamos las dudas más habituales sobre servicios, proceso, precios, SEO/AEO y los conceptos de muestra.',
      filterLabel: 'Filtrar preguntas por tema',
      categories: {
        all: 'Todas',
        general: 'General',
        services: 'Servicios',
        process: 'Proceso y precios',
        seo: 'SEO y AEO',
        projects: 'Proyectos',
      },
      items: [
        {
          category: 'general',
          question: '¿Qué servicios ofrece [Nombre de la Agencia]?',
          answer:
            '[Nombre de la Agencia] ofrece ocho líneas de servicio: webs profesionales para empresas, soluciones digitales a medida, mantenimiento web, SEO y AEO, redes sociales y presencia digital, fotografía y vídeo (coordinado con especialistas externos cuando aplica), merchandising personalizado, e inteligencia artificial y asistentes virtuales (chatbot informativo web).',
        },
        {
          category: 'general',
          question: '¿Con qué tipo de empresas trabajáis?',
          answer:
            'Con negocios y equipos que buscan soluciones digitales claras, útiles y bien ejecutadas, con trato directo y sin intermediarios innecesarios.',
        },
        {
          category: 'services',
          question: '¿Solo hacéis webs corporativas o también aplicaciones a medida?',
          answer:
            'Desarrollamos tanto sitios web profesionales para empresas como aplicaciones y soluciones digitales a medida cuando el negocio necesita funcionalidades específicas, paneles de gestión o integraciones concretas.',
        },
        {
          category: 'services',
          question: '¿Qué incluye el servicio de mantenimiento y mejora web?',
          answer:
            'El mantenimiento cubre revisiones técnicas, actualizaciones, resolución de incidencias y mejoras progresivas de contenido, rendimiento, accesibilidad y experiencia de usuario, siempre ajustado al alcance acordado con cada cliente.',
        },
        {
          category: 'process',
          question: '¿Cómo planteáis los presupuestos y precios?',
          answer:
            'Trabajamos con precios justos y transparentes definidos según el alcance real de cada proyecto. Antes de empezar, aclaramos qué se incluye, qué se entrega y cómo se organiza la colaboración sin costes ocultos.',
        },
        {
          category: 'process',
          question: '¿Cómo es la comunicación durante un proyecto?',
          answer:
            'Directa y práctica. Explicamos cada paso, decisión y límite en lenguaje llano para que sepas en todo momento qué se está haciendo y qué sigue.',
        },
        {
          category: 'seo',
          question: '¿Qué diferencia hay entre SEO y AEO y se garantizan posiciones?',
          answer:
            'El SEO optimiza la estructura técnica, el rastreo y los contenidos para buscadores tradicionales. El AEO organiza la información con definiciones claras y datos estructurados para facilitar que los motores de respuesta con IA interpreten el sitio. Ningún proveedor serio puede garantizar posiciones concretas ni recomendaciones automáticas de IA.',
        },
        {
          category: 'projects',
          question: '¿Los proyectos mostrados en el portafolio son casos reales de clientes?',
          answer:
            'El portafolio combina cinco categorías de referencia —restaurantes, consultas, proyectos temáticos, aplicaciones y gimnasios— con material o autoría marcados como pendientes cuando faltan datos confirmados, junto con muestras conceptuales claramente identificadas como Concepto.',
        },
      ],
      ctaHeading: '¿Tienes una duda que no aparece aquí?',
      ctaBody: 'Escríbenos directamente y te respondemos con información clara sobre tu caso.',
    },
    contactPage: {
      eyebrow: 'Contacto',
      title: 'Hablemos de lo que necesita tu negocio.',
      lead: 'Comparte un breve resumen de tu web, aplicación, mantenimiento o mejora SEO y AEO. Te responderemos con honestidad y sin compromiso.',
      faqHelperText: '¿Prefieres resolver dudas rápidas primero?',
      faqHelperCta: 'Ir a preguntas frecuentes',
    },
  },

  en: {
    nav: {
      servicesTrigger: 'Services',
      servicesOverviewLabel: 'All Services',
      servicesOverviewDesc: 'Compare our eight digital and brand service areas.',
      serviceItems: [
        {
          scopeKey: 'websites',
          label: 'Business Websites',
          desc: 'Clear, fast websites built to earn enquiries.',
          routeId: 'serviceWebsites',
        },
        {
          scopeKey: 'applications',
          label: 'Custom Solutions',
          desc: 'Tailored web apps and internal tools.',
          routeId: 'serviceApplications',
        },
        {
          scopeKey: 'maintenance',
          label: 'Maintenance',
          desc: 'Fixes, updates, and steady improvements.',
          routeId: 'serviceMaintenance',
        },
        {
          scopeKey: 'seo',
          label: 'SEO & AEO',
          desc: 'Technical clarity for search and AI answers.',
          routeId: 'serviceSeo',
        },
        {
          scopeKey: 'social',
          label: 'Social Media',
          desc: 'Content, Google Business Profile & reviews.',
          routeId: 'serviceSocial',
        },
        {
          scopeKey: 'media',
          label: 'Photography & Video',
          desc: 'Food, product, reels & campaign assets.',
          routeId: 'serviceMedia',
        },
        {
          scopeKey: 'merchandising',
          label: 'Merchandising',
          desc: 'Custom branded products & corporate items.',
          routeId: 'serviceMerchandising',
        },
        {
          scopeKey: 'ai',
          label: 'AI & Virtual Assistants',
          desc: 'Website AI chatbot grounded in your docs.',
          routeId: 'serviceAi',
        },
      ],
      projects: 'Projects',
      process: 'How We Work',
      about: 'About',
      faq: 'FAQ',
      contactCta: 'Contact',
      breadcrumbLabel: 'Breadcrumb',
      notFoundTitle: 'Page not found',
      notFoundHeading: 'We could not find that page.',
      notFoundBody:
        'The link may have changed or been mistyped. Return to the homepage or browse our services.',
      notFoundHomeCta: 'Back to Home',
      notFoundServicesCta: 'View Services',
    },
    footer: {
      servicesHeading: 'Services',
      companyHeading: 'Company',
      allServicesLabel: 'Services overview',
      contactLabel: 'Contact',
      faqLabel: 'FAQ',
    },
    ctaBand: {
      eyebrow: 'Next step',
      heading: 'Have a project or improvement in mind?',
      body: 'Share a short summary of your situation and we will reply with a clear approach, realistic scope, and fair pricing.',
      primaryCta: 'Request a Clear Proposal',
      secondaryCta: 'See How We Work',
    },
    home: {
      servicesExploreLabel: 'View details',
      servicesOverviewCta: 'Explore all services',
      projectsEyebrow: 'Concept Samples',
      projectsHeading: 'Clear examples of how we structure each solution.',
      projectsIntro:
        'The four entries shown are clearly labeled placeholder concepts—not client case studies or measured outcomes. They demonstrate our technical and conversion approach.',
      projectsAllCta: 'Visit projects page',
      processCta: 'See the full process',
      seoEyebrow: 'SEO & AEO',
      seoHeading: 'Technical clarity for search engines and AI answer systems.',
      seoBody:
        'We combine semantic HTML, bilingual metadata, valid Schema.org graphs, and direct answers so people and machines understand your services accurately—with no empty promises.',
      seoCta: 'Explore SEO & AEO service',
      faqEyebrow: 'FAQ',
      faqHeading: 'Common questions before getting started.',
      faqIntro: 'Brief, honest answers on scope, fair pricing, and how we work.',
      faqAllCta: 'Browse all FAQs',
    },
    servicesHub: {
      eyebrow: 'Services',
      title: 'Eight focused service areas designed around practical business needs.',
      lead: 'Start with a single priority or combine several areas under one direct point of contact—no unnecessary layers or forced bundles.',
      problemLabel: 'Common problem',
      benefitsLabel: 'What you get',
      viewServiceCta: 'View service page',
      askServiceCta: 'Ask about this service',
      combineHeading: 'How services often combine',
      combineIntro:
        'Every engagement adapts to where your business is today. Here are common starting combinations:',
      combinations: [
        {
          title: 'Full launch or redesign',
          detail:
            'A new business website built alongside a clean bilingual SEO and AEO technical foundation.',
          routeIds: ['serviceWebsites', 'serviceSeo'],
        },
        {
          title: 'Existing site needing care & visibility',
          detail:
            'Targeted maintenance fixes paired with metadata, semantic markup, and clearer service copy.',
          routeIds: ['serviceMaintenance', 'serviceSeo'],
        },
        {
          title: 'Public website + operational tool',
          detail:
            'Clear public positioning paired with a tailored web application supporting your internal workflow.',
          routeIds: ['serviceWebsites', 'serviceApplications'],
        },
      ],
      ctaHeading: 'Unsure which service fits first?',
      ctaBody: 'Tell us what is getting in the way today and we will recommend a practical starting point.',
    },
    serviceDetails: {
      websites: {
        routeId: 'serviceWebsites',
        scopeKey: 'websites',
        eyebrow: 'Service 01 · Business Websites',
        title: 'Professional business websites that explain your value and drive enquiries.',
        lead: 'We build clear, fast, accessible websites designed mobile-first to earn trust quickly and turn visits into well-informed enquiries.',
        primaryCta: 'Ask about a website',
        secondaryCta: 'View concept samples',
        problemsHeading: 'Problems we solve',
        problems: [
          {
            title: 'Unclear value proposition',
            detail:
              'Visitors arrive and cannot quickly tell what your company offers or why they should reach out.',
          },
          {
            title: 'Frustrating mobile experience',
            detail:
              'Tiny type, cramped controls, horizontal scrolling, or awkward contact forms on smartphones.',
          },
          {
            title: 'Slow or dated presentation',
            detail:
              'Heavy pages and visual glitches that quietly erode credibility before a conversation starts.',
          },
        ],
        benefitsHeading: 'Practical benefits',
        benefits: [
          'Clear positioning understood within seconds',
          'Polished responsive behavior from phone to widescreen',
          'Lean semantic HTML built for speed and search clarity',
          'Keyboard accessibility, strong contrast, and straightforward forms',
        ],
        scopeHeading: 'Typical scope',
        scopeIntro: 'Right-sized to your business structure and available content.',
        scopeItems: [
          'Multipage architecture and clear navigation hierarchy',
          'Enquiry-focused section structure and concise copy flow',
          'Complete responsive design and interactive states',
          'Core SEO metadata, canonical tags, and bilingual setup when needed',
          'Accessible, validated contact forms with honest delivery states',
          'Performance, contrast, and link checks before launch',
        ],
        idealForHeading: 'Built for',
        idealForBody:
          'Service companies, independent businesses, and teams that need a credible, straightforward website without unnecessary complexity.',
        approachHeading: 'How we deliver it',
        approachSteps: [
          {
            index: '01.',
            title: 'Structure & priorities',
            detail: 'Define essential pages, buyer questions, and primary conversion actions.',
          },
          {
            index: '02.',
            title: 'Hierarchy & design',
            detail: 'Organize typography, spacing, and mobile flows with clear visual restraint.',
          },
          {
            index: '03.',
            title: 'Clean build',
            detail: 'Implement maintainable, fast code ready for accessibility and technical SEO.',
          },
          {
            index: '04.',
            title: 'Final verification',
            detail: 'Check links, forms, breakpoints, and metadata before publishing.',
          },
        ],
        relatedHeading: 'Concept reference',
        relatedConceptId: 'business-website-concept',
        relatedServicesHeading: 'Related services',
        relatedServiceKeys: ['seo', 'maintenance', 'applications'],
        faqHeading: 'Questions about business websites',
        ctaHeading: 'Planning a new or updated business website?',
        ctaBody: 'Share a short outline and we will reply with clear scope and fair pricing.',
      },
      applications: {
        routeId: 'serviceApplications',
        scopeKey: 'applications',
        eyebrow: 'Service 02 · Custom Solutions',
        title: 'Custom digital solutions and web apps shaped around real operations.',
        lead: 'We build tailored web applications, portals, and internal tools matched to how your team actually works—clean, practical, and maintainable.',
        primaryCta: 'Discuss a custom app',
        secondaryCta: 'See how we work',
        problemsHeading: 'Problems we solve',
        problems: [
          {
            title: 'Repetitive manual work',
            detail:
              'Hours spent copying data across disconnected spreadsheets, emails, and ad-hoc documents.',
          },
          {
            title: 'Rigid off-the-shelf software',
            detail:
              'Generic tools that force awkward workarounds or charge for features your team never touches.',
          },
          {
            title: 'Scattered operational visibility',
            detail:
              'No single clean place to track requests, statuses, or team workflows reliably.',
          },
        ],
        benefitsHeading: 'Practical benefits',
        benefits: [
          'Features aligned directly with your daily workflows',
          'Clean interface that lowers friction and errors',
          'Modular structure ready to grow when needed',
          'Integrations scoped strictly to confirmed requirements',
        ],
        scopeHeading: 'Typical scope',
        scopeIntro: 'We prioritize the smallest useful release that solves the real bottleneck first.',
        scopeItems: [
          'Workflow mapping and functional requirements review',
          'Screen design, state handling, and error recovery',
          'Frontend development plus API or database wiring per scope',
          'Input validation and keyboard-accessible controls',
          'Direct review cycles with your team during delivery',
          'Practical handover documentation for ongoing upkeep',
        ],
        idealForHeading: 'Built for',
        idealForBody:
          'Teams and businesses needing a client portal, internal dashboard, or tailored web tool where standard software falls short.',
        approachHeading: 'How we deliver it',
        approachSteps: [
          {
            index: '01.',
            title: 'Process mapping',
            detail: 'Understand how work happens today and where time or clarity is lost.',
          },
          {
            index: '02.',
            title: 'Focused scope',
            detail: 'Agree on a practical first version with fair pricing and clear deliverables.',
          },
          {
            index: '03.',
            title: 'Iterative build',
            detail: 'Deliver working screens and flows with direct feedback loops.',
          },
          {
            index: '04.',
            title: 'Documented handover',
            detail: 'Test edge cases and leave clear notes for future improvements.',
          },
        ],
        relatedHeading: 'Concept reference',
        relatedConceptId: 'custom-application-concept',
        relatedServicesHeading: 'Related services',
        relatedServiceKeys: ['websites', 'maintenance', 'seo'],
        faqHeading: 'Questions about custom applications',
        ctaHeading: 'Have a workflow that needs a tailored tool?',
        ctaBody: 'Tell us how your team works today and we will outline a realistic build.',
      },
      maintenance: {
        routeId: 'serviceMaintenance',
        scopeKey: 'maintenance',
        eyebrow: 'Service 03 · Maintenance & Improvements',
        title: 'Practical website maintenance and upgrades on top of your existing site.',
        lead: 'We fix bugs, sharpen mobile usability, update content, and improve speed and accessibility without forcing a costly rebuild from scratch.',
        primaryCta: 'Request a site review',
        secondaryCta: 'View concept samples',
        problemsHeading: 'Problems we solve',
        problems: [
          {
            title: 'Accumulated glitches',
            detail:
              'Broken links, mobile layout shifts, or fragile forms quietly costing you real enquiries.',
          },
          {
            title: 'Outdated pages and copy',
            detail:
              'Live pages no longer matching what you offer because edits feel slow or risky.',
          },
          {
            title: 'Performance and accessibility gaps',
            detail:
              'Heavy images, weak contrast, or poor keyboard support hurting everyday visitors.',
          },
        ],
        benefitsHeading: 'Practical benefits',
        benefits: [
          'Fixes prioritized by real business impact',
          'Extends the life of your current website investment',
          'Steady gains in speed, contrast, and mobile readability',
          'Plain-language explanation before changes ship',
        ],
        scopeHeading: 'Typical scope',
        scopeIntro: 'Choose targeted one-off improvements or periodic technical care.',
        scopeItems: [
          'Initial audit of visual glitches, links, and enquiry forms',
          'Content, section, and media updates',
          'Image optimization, payload cuts, and layout stability',
          'Contrast, keyboard focus, and mobile layout refinements',
          'Verification checks after every meaningful change',
          'Basic metadata, canonical, and redirect hygiene',
        ],
        idealForHeading: 'Built for',
        idealForBody:
          'Businesses with an active website needing dependable fixes, incremental improvements, and technical care without starting over.',
        approachHeading: 'How we deliver it',
        approachSteps: [
          {
            index: '01.',
            title: 'Practical review',
            detail: 'Pinpoint what is broken today and which fixes matter most first.',
          },
          {
            index: '02.',
            title: 'Clear task plan',
            detail: 'Separate urgent fixes from optional upgrades with transparent pricing.',
          },
          {
            index: '03.',
            title: 'Careful updates',
            detail: 'Apply improvements cleanly without disrupting working URLs or design.',
          },
          {
            index: '04.',
            title: 'Check & confirm',
            detail: 'Verify build output, mobile rendering, and affected links before wrap-up.',
          },
        ],
        relatedHeading: 'Concept reference',
        relatedConceptId: 'maintenance-improvement-concept',
        relatedServicesHeading: 'Related services',
        relatedServiceKeys: ['seo', 'websites', 'applications'],
        faqHeading: 'Questions about website maintenance',
        ctaHeading: 'Need targeted fixes or steady upkeep?',
        ctaBody: 'Send over a quick list of issues or updates and we will propose a clear plan.',
      },
      seo: {
        routeId: 'serviceSeo',
        scopeKey: 'seo',
        eyebrow: 'Service 04 · SEO & AEO',
        title: 'SEO and AEO services built on technical clarity—never hype.',
        lead: 'We organize technical structure, semantic HTML, valid Schema.org data, and answer-ready copy so search engines and AI systems understand your services accurately.',
        primaryCta: 'Ask about SEO & AEO',
        secondaryCta: 'Read full FAQ',
        problemsHeading: 'Problems we solve',
        problems: [
          {
            title: 'Unclear crawl signals',
            detail:
              'Duplicate titles, missing canonicals, or broken bilingual hreflang links confusing search engines.',
          },
          {
            title: 'Vague service copy',
            detail:
              'Generic slogans lacking direct definitions that leave both buyers and AI tools guessing.',
          },
          {
            title: 'Missing or mismatched schema',
            detail:
              'No Schema.org data, or structured data out of sync with what visitors actually read.',
          },
        ],
        benefitsHeading: 'Practical benefits',
        benefits: [
          'Clean indexing via unique metadata, canonicals, and reciprocal hreflang',
          'Logical semantic HTML improving accessibility and readability',
          'Valid Schema.org graphs mirrored to confirmed visible content',
          'Direct Q&A formatting helpful to both buyers and AI answer tools',
        ],
        scopeHeading: 'Typical scope',
        scopeIntro: 'Grounded strictly in confirmed facts with zero ranking guarantees.',
        scopeItems: [
          'Audit of titles, descriptions, headings, and internal links',
          'Canonical, hreflang, robots.txt, and bilingual sitemap.xml setup',
          'Schema.org JSON-LD (Organization, Service, BreadcrumbList, FAQPage)',
          'Plain definitions and direct answers to real customer questions',
          'Image alt text, intrinsic dimensions, and WebP loading hygiene',
          'Neutral local SEO readiness without inventing locations',
        ],
        idealForHeading: 'Built for',
        idealForBody:
          'Businesses wanting honest, durable technical foundations for both traditional search and AI-assisted answer systems.',
        approachHeading: 'How we deliver it',
        approachSteps: [
          {
            index: '01.',
            title: 'Technical audit',
            detail: 'Review crawlability, metadata, language signals, speed, and internal links.',
          },
          {
            index: '02.',
            title: 'Structure & clarity',
            detail: 'Align pages, headings, and direct answers around real customer intent.',
          },
          {
            index: '03.',
            title: 'Structured data',
            detail: 'Wire clean JSON-LD nodes strictly matched to visible page copy.',
          },
          {
            index: '04.',
            title: 'Consistency check',
            detail: 'Confirm HTML, sitemap, hreflang, and schema match across every route.',
          },
        ],
        relatedHeading: 'Concept reference',
        relatedConceptId: 'seo-aeo-architecture-concept',
        relatedServicesHeading: 'Related services',
        relatedServiceKeys: ['websites', 'maintenance', 'applications'],
        faqHeading: 'Questions about SEO & AEO',
        ctaHeading: 'Ready to strengthen your SEO & AEO foundation?',
        ctaBody: 'Tell us which languages and services need clean technical structure.',
      },
    },
    projectsPage: {
      eyebrow: 'Projects & Concepts',
      title: 'How we approach each type of digital solution.',
      lead: 'Explore four concept samples illustrating our architecture, responsive craft, conversion focus, and technical SEO approach.',
      transparencyHeading: 'Transparency notice',
      transparencyBody:
        'Every entry on this page is a clearly labeled placeholder concept—not a real client project, published launch, or measured outcome. These will be replaced strictly with approved real work.',
      ctaHeading: 'Looking for a similar approach for your business?',
      ctaBody: 'Tell us what you need to solve and we will outline a tailored plan.',
    },
    processPage: {
      eyebrow: 'How We Work',
      title: 'A transparent four-step process with no surprises.',
      lead: 'Direct communication, plain-language decisions, and defined scope agreed before any build work starts.',
      phasesHeading: 'Step by step',
      clientInputLabel: 'What we need from you',
      deliverableLabel: 'What you receive',
      phases: [
        {
          index: '01.',
          title: 'Discovery & review',
          summary:
            'Understand what problem you need solved, review your starting point, and set realistic goals.',
          clientInput: 'Short summary of your business, current setup, and top priorities.',
          deliverable: 'Clear review with honest advice on where to start.',
        },
        {
          index: '02.',
          title: 'Scope & fair pricing',
          summary:
            'Agree on what pages, features, or improvements are included, what is out of scope, and how we collaborate.',
          clientInput: 'Confirmation of priorities, available copy, and target timeline.',
          deliverable: 'Readable proposal, clear deliverables, and transparent pricing.',
        },
        {
          index: '03.',
          title: 'Design & execution',
          summary:
            'Build or improve your website, custom app, or SEO/AEO setup with direct, lightweight review cycles.',
          clientInput: 'Focused feedback at each checkpoint and sign-off on real copy.',
          deliverable: 'Working, responsive build across mobile, tablet, and desktop.',
        },
        {
          index: '04.',
          title: 'Validation & ongoing care',
          summary:
            'Verify accessibility, performance, links, and metadata prior to handover, with optional maintenance.',
          clientInput: 'Final sign-off plus live domain and contact details for launch.',
          deliverable: 'Checked project, handover notes, and a maintainable foundation.',
        },
      ],
      principlesHeading: 'Working principles',
      pricingHeading: 'Fair pricing and defined scope',
      pricingBody:
        'We do not publish generic price tags because every website, custom app, or upgrade carries a different scope. We estimate the actual work required and spell out every deliverable before you commit.',
      pricingNote: 'No hidden costs, no forced add-ons, and no promises that cannot be guaranteed.',
      faqLinkLabel: 'Browse frequently asked questions',
      ctaHeading: 'Ready to review your starting point?',
      ctaBody: 'Send a brief outline and we will reply with honest next steps.',
    },
    aboutPage: {
      eyebrow: 'About the Agency',
      title: 'An independent digital agency focused on getting the essentials right.',
      lead: '[Agency Name] delivers professional business websites, custom digital applications, maintenance, and SEO & AEO with direct contact, clarity, and fair pricing.',
      summaryHeading: 'How we view our work',
      summaryParagraphs: [
        'We believe strong digital work does not require hype or bloated processes. It needs to explain what your business offers clearly, perform reliably on every screen, and make getting in touch effortless.',
        'You work directly with us through every step—with trade-offs, options, and next steps shared in plain language.',
        'Unconfirmed company details stay clearly bracketed as placeholders so we never invent history, awards, locations, or client names.',
      ],
      identityHeading: 'Company details (placeholders pending)',
      identityFields: [
        {label: 'Trading name', value: '[Agency Name]'},
        {label: 'Legal entity', value: '[Legal Entity Name]'},
        {label: 'Service area', value: '[Service Area]'},
        {label: 'Address (optional)', value: '[Business Address — optional]'},
        {label: 'Email', value: '[email@domain.com]'},
        {label: 'Phone', value: '[Phone]'},
      ],
      capabilitiesHeading: 'Our eight service areas',
      capabilitiesIntro: 'Eight coordinated digital and brand disciplines with clear scope, exclusions, and transparent external-production disclosures:',
      principlesHeading: 'What you can expect',
      ctaHeading: 'Want to talk about your business?',
      ctaBody: 'No long sales decks or pressure—tell us what you need and we will give an honest view.',
    },
    faqPage: {
      eyebrow: 'FAQ',
      title: 'Clear answers before starting a project.',
      lead: 'Common questions grouped by topic covering services, process, fair pricing, SEO/AEO, and concept samples.',
      filterLabel: 'Filter questions by topic',
      categories: {
        all: 'All',
        general: 'General',
        services: 'Services',
        process: 'Process & Pricing',
        seo: 'SEO & AEO',
        projects: 'Projects',
      },
      items: [
        {
          category: 'general',
          question: 'What services does [Agency Name] offer?',
          answer:
            '[Agency Name] offers eight service areas: business websites, custom digital solutions and applications, website maintenance, SEO and AEO, social media and digital presence, photography and video (coordinated with external specialists when applicable), custom branded merchandising, and artificial intelligence & virtual assistants (website informational chatbot).',
        },
        {
          category: 'general',
          question: 'What kind of businesses do you work with?',
          answer:
            'Businesses and teams looking for clear, practical digital work delivered with direct communication and no unnecessary layers.',
        },
        {
          category: 'services',
          question: 'Do you build custom web applications as well as business websites?',
          answer:
            'Yes. We build both professional business websites and tailored web applications or digital solutions when a company needs specific functionality, management tools, or custom workflows.',
        },
        {
          category: 'services',
          question: 'What is included in website maintenance and improvements?',
          answer:
            'Maintenance covers technical checks, updates, issue fixes, and iterative improvements to content, performance, accessibility, and usability, scoped to what each website actually needs.',
        },
        {
          category: 'process',
          question: 'How do you approach pricing and quotes?',
          answer:
            'We aim for fair, transparent pricing based on the actual scope of each project. Before starting, we clearly outline what is included, what will be delivered, and how we will work together.',
        },
        {
          category: 'process',
          question: 'How do you communicate during a project?',
          answer:
            'Directly and clearly. We explain decisions, trade-offs, and next steps in plain language so you always know what is happening.',
        },
        {
          category: 'seo',
          question: 'What is the difference between SEO and AEO—and are rankings guaranteed?',
          answer:
            'SEO optimizes technical structure, crawling, and content for traditional search engines. AEO organizes information with clear definitions and structured data so AI answer systems can interpret it reliably. No credible provider can guarantee specific rankings or AI recommendations.',
        },
        {
          category: 'projects',
          question: 'Are the portfolio projects shown on this site client case studies?',
          answer:
            'The portfolio combines five reference categories — hospitality, practices, themed projects, applications, and gyms — with pending material or authorship clearly noted where unconfirmed, alongside editorial concept samples explicitly labelled Concept.',
        },
      ],
      ctaHeading: 'Still have a question?',
      ctaBody: 'Send us a short note and we will answer directly regarding your situation.',
    },
    contactPage: {
      eyebrow: 'Contact',
      title: 'Let us know what your business needs.',
      lead: 'Share a brief summary of your website, custom app, maintenance, or SEO & AEO enquiry. Honest feedback and clear next steps with no pressure.',
      faqHelperText: 'Prefer to check common questions first?',
      faqHelperCta: 'Visit the FAQ page',
    },
  },
};
