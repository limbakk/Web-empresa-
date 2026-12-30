import {type CategoryKey, type Locale} from './routes';

/**
 * Editable reference pricing configuration.
 *
 * IMPORTANT:
 * - All figures below are HISTORICAL REFERENCE PRICES, NOT confirmed final tariffs.
 * - Update amounts, status labels, and pending policy notes in this single file
 *   once final commercial conditions, VAT treatment, and service limits are approved.
 * - Do not add invented delivery timelines, revision limits, page caps, or SLAs.
 */

export type PriceKind = 'starting_at' | 'custom_quote' | 'recurring' | 'unit' | 'hourly';

export interface PricingTier {
  id: string;
  name: string;
  kind: PriceKind;
  /** Numeric reference amount in EUR (omit for custom quotations). */
  amountEur?: number;
  priceDisplay: string;
  priceNote: string;
  idealFor: string;
  scopeSummary: string;
  differenceNote: string;
  pendingDetails: string[];
  ctaLabel: string;
}

export interface OngoingRateItem {
  id: string;
  label: string;
  kind: Exclude<PriceKind, 'starting_at' | 'custom_quote'>;
  amountEur: number;
  priceDisplay: string;
  unitLabel: string;
  description: string;
  pendingCondition: string;
}

export interface PendingPolicyItem {
  topic: string;
  status: string;
  detail: string;
}

export interface PricingLocaleContent {
  navLabel: string;
  eyebrow: string;
  title: string;
  lead: string;
  provisionalBannerTitle: string;
  provisionalBannerBody: string;
  referenceTagStarting: string;
  referenceTagCustom: string;
  referenceTagRecurring: string;
  referenceTagUnit: string;
  referenceTagHourly: string;
  idealForLabel: string;
  scopeLabel: string;
  differenceLabel: string;
  pendingLabel: string;
  homePreview: {
    eyebrow: string;
    heading: string;
    intro: string;
    provisionalNote: string;
    viewAllCta: string;
    cards: {
      scopeKey: CategoryKey;
      title: string;
      primaryLine: string;
      secondaryLines: string[];
      ctaLabel: string;
    }[];
  };
  servicePreview: {
    heading: string;
    note: string;
    viewFullPricingCta: string;
  };
  sections: {
    websites: {
      index: string;
      heading: string;
      intro: string;
      tiers: PricingTier[];
    };
    applications: {
      index: string;
      heading: string;
      intro: string;
      tiers: PricingTier[];
    };
    maintenance: {
      index: string;
      heading: string;
      intro: string;
      rates: OngoingRateItem[];
    };
    seo: {
      index: string;
      heading: string;
      priceDisplay: string;
      body: string;
      note: string;
      ctaLabel: string;
    };
  };
  comparisonNote: {
    heading: string;
    startingTitle: string;
    startingBody: string;
    customTitle: string;
    customBody: string;
  };
  pendingPolicies: {
    heading: string;
    intro: string;
    items: PendingPolicyItem[];
  };
  legalNotice: {
    heading: string;
    body: string;
    termsLinkLabel: string;
    contactLinkLabel: string;
  };
  ctaHeading: string;
  ctaBody: string;
}

export const PRICING_DATA_IS_PROVISIONAL = true;

export const PRICING_CONTENT: Record<Locale, PricingLocaleContent> = {
  'es-ES': {
    navLabel: 'Precios',
    eyebrow: 'Tarifas orientativas · Borrador provisional',
    title: 'Precios de referencia claros antes de definir el alcance',
    lead: 'Estas cifras proceden de tarifas históricas de referencia para orientar el presupuesto inicial. No constituyen precios finales confirmados ni oferta vinculante hasta validar el alcance, los impuestos y las condiciones contractuales de cada proyecto.',
    provisionalBannerTitle: 'Tarifas históricas provisionales — pendientes de aprobación final',
    provisionalBannerBody:
      'Los importes mostrados sirven únicamente como guía orientativa para la nueva agencia independiente. El tratamiento de IVA, el coste de dominio, las condiciones de alojamiento, los límites incluidos, los plazos de entrega y las exclusiones figuran marcados como [Pendiente de definir] hasta que se aprueben las tarifas definitivas.',
    referenceTagStarting: 'Precio de partida orientativo',
    referenceTagCustom: 'Presupuesto a medida',
    referenceTagRecurring: 'Cuota mensual de referencia',
    referenceTagUnit: 'Tarifa unitaria de referencia',
    referenceTagHourly: 'Tarifa por hora de referencia',
    idealForLabel: 'Pensado para',
    scopeLabel: 'Enfoque del paquete',
    differenceLabel: 'Diferencia clave',
    pendingLabel: 'Condiciones pendientes',
    homePreview: {
      eyebrow: 'Precios orientativos',
      heading: 'Referencias de partida, sin costes ocultos',
      intro:
        'Importes históricos de referencia para situar cada servicio. Todo presupuesto final se confirma por escrito según el alcance real.',
      provisionalNote:
        'Tarifas provisionales sujetas a revisión. IVA, dominio, condiciones de alojamiento y límites exactos: [Pendiente de definir].',
      viewAllCta: 'Ver comparativa completa de precios',
      cards: [
        {
          scopeKey: 'websites',
          title: 'Webs profesionales',
          primaryLine: 'Desde 250 €',
          secondaryLines: [
            'Esencial: desde 250 €',
            'Profesional: desde 450 €',
            'Premium: presupuesto a medida',
          ],
          ctaLabel: 'Ver detalle de webs',
        },
        {
          scopeKey: 'applications',
          title: 'Apps y soluciones digitales',
          primaryLine: 'Desde 650 €',
          secondaryLines: [
            'Inicial: desde 650 €',
            'Avanzado: desde 1.500 €',
            'A medida: presupuesto a medida',
          ],
          ctaLabel: 'Ver detalle de apps',
        },
        {
          scopeKey: 'maintenance',
          title: 'Mantenimiento y alojamiento',
          primaryLine: '50 €/mes',
          secondaryLines: [
            'Mantenimiento: 50 €/mes (cambios según acuerdo)',
            'Solo alojamiento: 20 €/mes',
            'Solicitudes puntuales: 10 €/u · Desarrollo adicional: 15 €/h',
          ],
          ctaLabel: 'Ver mantenimiento',
        },
      ],
    },
    servicePreview: {
      heading: 'Referencias orientativas para este servicio',
      note: 'Importes históricos provisionales. El precio definitivo se confirma por escrito tras revisar el alcance real. IVA y exclusiones: [Pendiente de definir].',
      viewFullPricingCta: 'Ver todas las tarifas y condiciones pendientes',
    },
    sections: {
      websites: {
        index: '01',
        heading: 'Webs profesionales para empresas',
        intro:
          'Tres niveles para diferenciar una presencia corporativa inicial, una web profesional más desarrollada y un proyecto con requisitos particulares mediante presupuesto cerrado a medida.',
        tiers: [
          {
            id: 'web-esencial',
            name: 'Esencial',
            kind: 'starting_at',
            amountEur: 250,
            priceDisplay: 'Desde 250 €',
            priceNote: 'Referencia histórica provisional · [IVA pendiente de confirmar]',
            idealFor:
              'Negocios o profesionales que necesitan una primera presencia web clara, rápida y directa.',
            scopeSummary:
              'Punto de partida para publicar la información fundamental del negocio y facilitar el contacto con una estructura limpia.',
            differenceNote:
              'Opción de entrada frente a Profesional; pensada para necesidades acotadas antes de añadir mayor profundidad de páginas o funciones.',
            pendingDetails: [
              'Número exacto de secciones o páginas incluidas: [Pendiente de definir]',
              'Rondas de revisión y plazo de entrega: [Pendiente de definir]',
              'Dominio, alojamiento y alta de correo: [Pendiente de definir]',
            ],
            ctaLabel: 'Consultar opción Esencial',
          },
          {
            id: 'web-profesional',
            name: 'Profesional',
            kind: 'starting_at',
            amountEur: 450,
            priceDisplay: 'Desde 450 €',
            priceNote: 'Referencia histórica provisional · [IVA pendiente de confirmar]',
            idealFor:
              'Empresas consolidadas que requieren una estructura más completa para explicar varios servicios y generar consultas cualificadas.',
            scopeSummary:
              'Planteamiento corporativo ampliado sobre la base de Esencial, orientado a presentar mejor la oferta y el recorrido hacia el contacto.',
            differenceNote:
              'Escala sobre Esencial cuando el negocio necesita mayor desarrollo de contenidos, arquitectura de secciones o personalización visual.',
            pendingDetails: [
              'Alcance cerrado de páginas, idiomas y copy: [Pendiente de definir]',
              'Rondas de revisión y plazo de entrega: [Pendiente de definir]',
              'Dominio, alojamiento y exclusiones: [Pendiente de definir]',
            ],
            ctaLabel: 'Consultar opción Profesional',
          },
          {
            id: 'web-premium',
            name: 'Premium',
            kind: 'custom_quote',
            priceDisplay: 'Presupuesto a medida',
            priceNote: 'Sin tarifa fija · Se cotiza según requisitos confirmados',
            idealFor:
              'Proyectos con arquitectura extensa, integraciones específicas, requisitos avanzados de marca o necesidades técnicas particulares.',
            scopeSummary:
              'Definición individualizada tras analizar objetivos, funcionalidades, idiomas y recursos necesarios para el sitio.',
            differenceNote:
              'A diferencia de Esencial y Profesional (precios de partida orientativos), Premium parte siempre de un presupuesto detallado tras reunión de diagnóstico.',
            pendingDetails: [
              'Especificación funcional y técnica: [Pendiente de definir en propuesta]',
              'Calendario de entregas e hitos de pago: [Pendiente de definir]',
              'Condiciones de propiedad intelectual y soporte: [Pendiente de definir]',
            ],
            ctaLabel: 'Solicitar presupuesto Premium',
          },
        ],
      },
      applications: {
        index: '02',
        heading: 'Aplicaciones y soluciones digitales a medida',
        intro:
          'Referencia escalonada según la complejidad operativa: desde una primera herramienta enfocada hasta aplicaciones con mayor lógica interna o desarrollos completamente a medida.',
        tiers: [
          {
            id: 'app-inicial',
            name: 'Inicial',
            kind: 'starting_at',
            amountEur: 650,
            priceDisplay: 'Desde 650 €',
            priceNote: 'Referencia histórica provisional · [IVA pendiente de confirmar]',
            idealFor:
              'Equipos que desean digitalizar un proceso puntual con una primera versión acotada y manejable.',
            scopeSummary:
              'Enfoque de arranque para validar una utilidad web concreta antes de invertir en ampliaciones complejas.',
            differenceNote:
              'Primer escalón frente a Avanzado; apropiado cuando el flujo principal es claro y de alcance contenido.',
            pendingDetails: [
              'Módulos, usuarios e integraciones incluidos: [Pendiente de definir]',
              'Infraestructura, base de datos y costes externos: [Pendiente de definir]',
              'Plazo de entrega y revisiones: [Pendiente de definir]',
            ],
            ctaLabel: 'Consultar opción Inicial',
          },
          {
            id: 'app-avanzado',
            name: 'Avanzado',
            kind: 'starting_at',
            amountEur: 1500,
            priceDisplay: 'Desde 1.500 €',
            priceNote: 'Referencia histórica provisional · [IVA pendiente de confirmar]',
            idealFor:
              'Empresas que necesitan una aplicación web con varios flujos operativos, gestión interna o mayor integración entre áreas.',
            scopeSummary:
              'Nivel superior para soluciones que superan el alcance de una utilidad inicial y exigen mayor diseño de arquitectura y validación.',
            differenceNote:
              'Diferencia frente a Inicial: contempla proyectos de mayor amplitud funcional que se presupuestan siempre detallando módulos y fases.',
            pendingDetails: [
              'Detalle de roles, permisos y flujos incluidos: [Pendiente de definir]',
              'Integraciones con terceros y licencias: [Pendiente de definir]',
              'Despliegue, formación y plazo: [Pendiente de definir]',
            ],
            ctaLabel: 'Consultar opción Avanzado',
          },
          {
            id: 'app-medida',
            name: 'A medida',
            kind: 'custom_quote',
            priceDisplay: 'Presupuesto a medida',
            priceNote: 'Sin tarifa fija · Estimación tras análisis técnico',
            idealFor:
              'Organizaciones con lógica de negocio propia, integraciones críticas o requisitos técnicos fuera de paquetes estándar.',
            scopeSummary:
              'Arquitectura, alcance, fases y entregables definidos desde cero a partir de las necesidades reales del proyecto.',
            differenceNote:
              'Mientras Inicial y Avanzado ofrecen referencias de partida, A medida se calcula íntegramente según complejidad, integraciones y riesgos técnicos.',
            pendingDetails: [
              'Documento de alcance y arquitectura: [Pendiente de definir en propuesta]',
              'Fases, hitos de pago y criterios de aceptación: [Pendiente de definir]',
              'Mantenimiento posterior y alojamiento: [Pendiente de definir]',
            ],
            ctaLabel: 'Solicitar estudio a medida',
          },
        ],
      },
      maintenance: {
        index: '03',
        heading: 'Mantenimiento, alojamiento y soporte puntual',
        intro:
          'Referencias históricas para sostener sitios publicados y resolver cambios concretos. Los límites de tareas, tiempos de respuesta y condiciones de servicio deben formalizarse en contrato antes del inicio.',
        rates: [
          {
            id: 'rate-maintenance',
            label: 'Mantenimiento web de referencia',
            kind: 'recurring',
            amountEur: 50,
            priceDisplay: '50 €',
            unitLabel: '/ mes',
            description:
              'Incluye cambios según las condiciones de servicio acordadas por escrito con cada cliente.',
            pendingCondition:
              'Límite de cambios incluidos, copias de seguridad, actualizaciones y tiempos de respuesta: [Pendiente de definir].',
          },
          {
            id: 'rate-hosting',
            label: 'Solo alojamiento (hosting)',
            kind: 'recurring',
            amountEur: 20,
            priceDisplay: '20 €',
            unitLabel: '/ mes',
            description:
              'Referencia para clientes que únicamente necesitan mantener el sitio alojado, sin bolsa de cambios incluida.',
            pendingCondition:
              'Proveedor de infraestructura, límites de tráfico/almacenamiento, SSL y dominio: [Pendiente de definir].',
          },
          {
            id: 'rate-single-request',
            label: 'Solicitudes puntuales',
            kind: 'unit',
            amountEur: 10,
            priceDisplay: '10 €',
            unitLabel: '/ solicitud',
            description:
              'Referencia histórica para peticiones concretas y acotadas fuera de una cuota de mantenimiento.',
            pendingCondition:
              'Definición exacta de qué cambios entran como solicitud puntual frente a horas de desarrollo: [Pendiente de definir].',
          },
          {
            id: 'rate-extra-dev',
            label: 'Desarrollo adicional',
            kind: 'hourly',
            amountEur: 15,
            priceDisplay: '15 €',
            unitLabel: '/ hora',
            description:
              'Referencia por hora para trabajos adicionales, mejoras evolutivas o ajustes fuera del alcance cerrado.',
            pendingCondition:
              'Forma de estimación previa, mínimo facturable y aprobación antes de ejecutar horas: [Pendiente de definir].',
          },
        ],
      },
      seo: {
        index: '04',
        heading: 'Servicios de SEO y AEO',
        priceDisplay: 'Presupuesto a medida',
        body: 'No se ha establecido una tarifa histórica fija para auditorías, optimización técnica SEO ni arquitectura AEO. El presupuesto se define según el tamaño del sitio, idiomas y alcance acordado.',
        note: 'Recordatorio honesto: no se garantizan posiciones concretas en buscadores ni recomendaciones automáticas de sistemas de IA.',
        ctaLabel: 'Consultar alcance SEO y AEO',
      },
    },
    comparisonNote: {
      heading: 'Cómo leer estas referencias',
      startingTitle: 'Precios de partida orientativos (“Desde …”)',
      startingBody:
        'Indican el punto de partida histórico del paquete más sencillo dentro de esa categoría. No representan un precio cerrado universal: cualquier función, idioma, integración o requisito adicional se presupuesta antes de empezar.',
      customTitle: 'Presupuestos a medida',
      customBody:
        'Aplican cuando el alcance depende de decisiones técnicas, integraciones, volumen de contenido o flujos operativos propios. En esos casos no publicamos una cifra artificial: primero revisamos tu necesidad y después enviamos una propuesta detallada.',
    },
    pendingPolicies: {
      heading: 'Políticas comerciales pendientes de definir',
      intro:
        'Para evitar suposiciones erróneas o compromisos no aprobados, esta tabla enumera explícitamente los puntos que requieren confirmación antes de publicar tarifas definitivas:',
      items: [
        {
          topic: 'Tratamiento de impuestos (IVA)',
          status: '[Pendiente de definir]',
          detail:
            'Confirmar si las tarifas mostradas serán base imponible (+ IVA aplicable según España/UE) o importe final con impuestos.',
        },
        {
          topic: 'Coste y titularidad del dominio',
          status: '[Pendiente de definir]',
          detail:
            'Aclarar si el dominio se contrata aparte a nombre del cliente y cómo se gestionan las renovaciones anuales.',
        },
        {
          topic: 'Condiciones de alojamiento (hosting)',
          status: '[Pendiente de definir]',
          detail:
            'Especificar proveedor, ubicación de servidores, certificados, copias de seguridad, correo electrónico y límites técnicos.',
        },
        {
          topic: 'Alcance incluido y límites por paquete',
          status: '[Pendiente de definir]',
          detail:
            'Fijar número de páginas, funcionalidades exactas, redacción de contenidos, recursos gráficos y número de cambios en mantenimiento.',
        },
        {
          topic: 'Plazos de entrega y rondas de revisión',
          status: '[Pendiente de definir]',
          detail:
            'Definir estimaciones realistas sujetas a la entrega de materiales por parte del cliente y criterios para cambios adicionales.',
        },
        {
          topic: 'Exclusiones, pagos y cancelaciones',
          status: '[Pendiente de definir]',
          detail:
            'Documentar licencias de terceros, servicios externos no incluidos, calendario de pagos, permanencias si las hubiera y cancelaciones.',
        },
      ],
    },
    legalNotice: {
      heading: 'Navegar es libre; contratar siempre exige aceptación explícita',
      body: 'No es necesario aceptar condiciones contractuales para consultar esta web ni sus precios de referencia. Cuando en el futuro exista aceptación de presupuesto o contratación en línea, el cliente dispondrá de una casilla desmarcada por defecto para aceptar expresamente las condiciones aplicables antes de contratar.',
      termsLinkLabel: 'Ver borrador de condiciones de contratación',
      contactLinkLabel: 'Solicitar una valoración orientativa',
    },
    ctaHeading: '¿Quieres una estimación ajustada a tu caso?',
    ctaBody:
      'Cuéntanos qué necesitas construir o mejorar. Revisaremos tu punto de partida y te enviaremos un alcance claro sin compromiso ni cifras inventadas.',
  },
  en: {
    navLabel: 'Pricing',
    eyebrow: 'Reference tariffs · Provisional draft',
    title: 'Clear reference pricing before defining your exact scope',
    lead: 'These figures come from historical reference tariffs to help frame an initial budget. They are not confirmed final tariffs or a binding offer until scope, taxes, and contractual terms are reviewed and approved.',
    provisionalBannerTitle: 'Provisional historical reference prices — pending final approval',
    provisionalBannerBody:
      'The amounts below serve only as an initial guide for the new independent agency. VAT treatment, domain fees, hosting terms, included limits, delivery timelines, and exclusions remain explicitly marked as [Pending definition] until final tariffs are approved.',
    referenceTagStarting: 'Starting reference price',
    referenceTagCustom: 'Custom quotation',
    referenceTagRecurring: 'Monthly reference fee',
    referenceTagUnit: 'Unit reference rate',
    referenceTagHourly: 'Hourly reference rate',
    idealForLabel: 'Ideal for',
    scopeLabel: 'Package focus',
    differenceLabel: 'Key difference',
    pendingLabel: 'Pending conditions',
    homePreview: {
      eyebrow: 'Reference pricing',
      heading: 'Starting references with clear scope',
      intro:
        'Historical reference figures to frame each service. Every final quote is confirmed in writing based on real project scope.',
      provisionalNote:
        'Provisional tariffs pending review. VAT, domain fees, hosting terms, and exact limits: [Pending definition].',
      viewAllCta: 'View full pricing comparison',
      cards: [
        {
          scopeKey: 'websites',
          title: 'Business websites',
          primaryLine: 'From €250',
          secondaryLines: [
            'Esencial: from €250',
            'Profesional: from €450',
            'Premium: custom quotation',
          ],
          ctaLabel: 'Explore website tiers',
        },
        {
          scopeKey: 'applications',
          title: 'Apps & digital solutions',
          primaryLine: 'From €650',
          secondaryLines: [
            'Inicial: from €650',
            'Avanzado: from €1,500',
            'A medida: custom quotation',
          ],
          ctaLabel: 'Explore app tiers',
        },
        {
          scopeKey: 'maintenance',
          title: 'Maintenance & hosting',
          primaryLine: '€50/month',
          secondaryLines: [
            'Maintenance: €50/month (changes per agreed terms)',
            'Hosting only: €20/month',
            'Individual requests: €10 each · Extra dev: €15/hour',
          ],
          ctaLabel: 'Explore maintenance',
        },
      ],
    },
    servicePreview: {
      heading: 'Reference pricing for this service',
      note: 'Provisional historical figures. Final pricing is confirmed in writing after reviewing your actual scope. VAT and exclusions: [Pending definition].',
      viewFullPricingCta: 'View all reference tariffs and pending policies',
    },
    sections: {
      websites: {
        index: '01',
        heading: 'Professional websites for businesses',
        intro:
          'Three tiers distinguishing a lean starting presence, a fuller business website, and tailored projects quoted individually.',
        tiers: [
          {
            id: 'web-esencial',
            name: 'Esencial',
            kind: 'starting_at',
            amountEur: 250,
            priceDisplay: 'From €250',
            priceNote: 'Provisional historical reference · [VAT pending confirmation]',
            idealFor:
              'Businesses or sole professionals needing a clear, fast, straightforward first website.',
            scopeSummary:
              'Entry tier for publishing core business information and offering a clean path to contact.',
            differenceNote:
              'Starting option compared to Profesional; meant for focused scope before adding broader content or features.',
            pendingDetails: [
              'Exact number of pages or sections included: [Pending definition]',
              'Revision rounds and delivery schedule: [Pending definition]',
              'Domain, hosting, and email setup: [Pending definition]',
            ],
            ctaLabel: 'Enquire about Esencial',
          },
          {
            id: 'web-profesional',
            name: 'Profesional',
            kind: 'starting_at',
            amountEur: 450,
            priceDisplay: 'From €450',
            priceNote: 'Provisional historical reference · [VAT pending confirmation]',
            idealFor:
              'Established businesses that need a more developed structure to explain multiple services and earn qualified enquiries.',
            scopeSummary:
              'Expanded corporate website building on Esencial to present your offering clearly and guide visitors toward contact.',
            differenceNote:
              'Steps up from Esencial when a business needs fuller content hierarchy, deeper sections, or broader visual tailoring.',
            pendingDetails: [
              'Final page count, languages, and copywriting scope: [Pending definition]',
              'Revision rounds and delivery schedule: [Pending definition]',
              'Domain, hosting, and exclusions: [Pending definition]',
            ],
            ctaLabel: 'Enquire about Profesional',
          },
          {
            id: 'web-premium',
            name: 'Premium',
            kind: 'custom_quote',
            priceDisplay: 'Custom quotation',
            priceNote: 'No fixed tariff · Quoted after confirmed requirements',
            idealFor:
              'Projects requiring larger architecture, custom integrations, advanced brand work, or specific technical requirements.',
            scopeSummary:
              'Individually scoped after reviewing goals, features, languages, and technical needs.',
            differenceNote:
              'Unlike Esencial and Profesional (starting reference figures), Premium always begins with a detailed quote following discovery.',
            pendingDetails: [
              'Functional and technical specification: [Pending proposal]',
              'Delivery schedule and payment milestones: [Pending definition]',
              'Ownership and post-launch support terms: [Pending definition]',
            ],
            ctaLabel: 'Request a Premium quote',
          },
        ],
      },
      applications: {
        index: '02',
        heading: 'Applications and custom digital solutions',
        intro:
          'A tiered reference based on operational complexity: from a focused first tool to broader internal applications and fully custom builds.',
        tiers: [
          {
            id: 'app-inicial',
            name: 'Inicial',
            kind: 'starting_at',
            amountEur: 650,
            priceDisplay: 'From €650',
            priceNote: 'Provisional historical reference · [VAT pending confirmation]',
            idealFor:
              'Teams wanting to digitize a specific process with a focused, manageable first version.',
            scopeSummary:
              'Entry-point build to validate a concrete web tool before committing to wider complexity.',
            differenceNote:
              'First tier compared to Avanzado; suited to clear, tightly scoped workflows.',
            pendingDetails: [
              'Included modules, users, and integrations: [Pending definition]',
              'Infrastructure, database, and third-party costs: [Pending definition]',
              'Delivery timeline and revisions: [Pending definition]',
            ],
            ctaLabel: 'Enquire about Inicial',
          },
          {
            id: 'app-avanzado',
            name: 'Avanzado',
            kind: 'starting_at',
            amountEur: 1500,
            priceDisplay: 'From €1,500',
            priceNote: 'Provisional historical reference · [VAT pending confirmation]',
            idealFor:
              'Businesses needing a web application with multiple operational flows, internal management, or broader integration.',
            scopeSummary:
              'Higher tier for solutions beyond an initial utility that demand deeper architecture and validation.',
            differenceNote:
              'Differs from Inicial by covering wider functional scope, always quoted with an itemized list of modules and phases.',
            pendingDetails: [
              'Roles, permissions, and workflows included: [Pending definition]',
              'Third-party integrations and licences: [Pending definition]',
              'Deployment, handover, and timeline: [Pending definition]',
            ],
            ctaLabel: 'Enquire about Avanzado',
          },
          {
            id: 'app-medida',
            name: 'A medida',
            kind: 'custom_quote',
            priceDisplay: 'Custom quotation',
            priceNote: 'No fixed tariff · Estimated after technical review',
            idealFor:
              'Organizations with bespoke business logic, critical integrations, or technical requirements outside standard packages.',
            scopeSummary:
              'Architecture, scope, phases, and deliverables defined from the ground up around real project needs.',
            differenceNote:
              'While Inicial and Avanzado offer starting references, A medida is calculated wholly around complexity, integrations, and technical risk.',
            pendingDetails: [
              'Scope and architecture document: [Pending proposal]',
              'Phases, payment milestones, and acceptance criteria: [Pending definition]',
              'Ongoing maintenance and hosting terms: [Pending definition]',
            ],
            ctaLabel: 'Request a custom assessment',
          },
        ],
      },
      maintenance: {
        index: '03',
        heading: 'Maintenance, hosting, and individual support',
        intro:
          'Historical reference figures for keeping live sites maintained and handling specific changes. Task limits, response times, and service conditions must be confirmed in writing before starting.',
        rates: [
          {
            id: 'rate-maintenance',
            label: 'Reference maintenance plan',
            kind: 'recurring',
            amountEur: 50,
            priceDisplay: '€50',
            unitLabel: '/ month',
            description:
              'Includes changes according to the service conditions agreed in writing with each client.',
            pendingCondition:
              'Included change allowance, backups, updates, and response times: [Pending definition].',
          },
          {
            id: 'rate-hosting',
            label: 'Hosting only',
            kind: 'recurring',
            amountEur: 20,
            priceDisplay: '€20',
            unitLabel: '/ month',
            description:
              'Reference for clients who only need website hosting without an included change allowance.',
            pendingCondition:
              'Hosting provider, traffic/storage limits, SSL, and domain renewal rules: [Pending definition].',
          },
          {
            id: 'rate-single-request',
            label: 'Individual requests',
            kind: 'unit',
            amountEur: 10,
            priceDisplay: '€10',
            unitLabel: '/ request',
            description:
              'Historical reference rate for isolated, small requests outside a recurring maintenance plan.',
            pendingCondition:
              'Exact definition distinguishing an individual request from hourly development: [Pending definition].',
          },
          {
            id: 'rate-extra-dev',
            label: 'Additional development',
            kind: 'hourly',
            amountEur: 15,
            priceDisplay: '€15',
            unitLabel: '/ hour',
            description:
              'Reference hourly rate for extra features, evolutionary improvements, or work outside agreed scope.',
            pendingCondition:
              'Pre-approval workflow, minimum billable unit, and scheduling rules: [Pending definition].',
          },
        ],
      },
      seo: {
        index: '04',
        heading: 'SEO and AEO services',
        priceDisplay: 'Custom quotation',
        body: 'No historical fixed tariff has been set for SEO audits, technical optimization, or AEO architecture. Quotes depend on site size, languages, and agreed scope.',
        note: 'Honest note: no specific search engine rankings or automated AI citations are guaranteed.',
        ctaLabel: 'Discuss SEO & AEO scope',
      },
    },
    comparisonNote: {
      heading: 'How to read these references',
      startingTitle: 'Starting reference prices (“From …”)',
      startingBody:
        'Indicate the historical entry point for the leanest setup in that category. They are not universal flat fees: any additional feature, language, integration, or custom requirement is quoted before work begins.',
      customTitle: 'Custom quotations',
      customBody:
        'Used when real cost depends on technical architecture, integrations, content volume, or bespoke workflows. Instead of publishing an artificial number, we review your needs first and prepare a clear itemized quote.',
    },
    pendingPolicies: {
      heading: 'Commercial policies pending definition',
      intro:
        'To avoid unfounded assumptions or unapproved commitments, the table below lists every policy that must be confirmed before final tariffs are published:',
      items: [
        {
          topic: 'VAT treatment',
          status: '[Pending definition]',
          detail:
            'Confirm whether displayed prices exclude applicable Spanish/EU VAT or represent tax-inclusive totals.',
        },
        {
          topic: 'Domain costs and ownership',
          status: '[Pending definition]',
          detail:
            'Clarify whether domains are purchased directly under the client account and how annual renewals are handled.',
        },
        {
          topic: 'Hosting conditions',
          status: '[Pending definition]',
          detail:
            'Specify provider, server region, SSL, backup cadence, email handling, and technical capacity limits.',
        },
        {
          topic: 'Included features and limits',
          status: '[Pending definition]',
          detail:
            'Set exact page limits, copywriting/asset responsibility, and maintenance change boundaries per tier.',
        },
        {
          topic: 'Delivery timelines and revisions',
          status: '[Pending definition]',
          detail:
            'Establish realistic estimates contingent on client assets and how extra revision rounds are handled.',
        },
        {
          topic: 'Exclusions, payments, and cancellations',
          status: '[Pending definition]',
          detail:
            'Document third-party licences, excluded services, payment schedule, minimum terms (if any), and cancellation rules.',
        },
      ],
    },
    legalNotice: {
      heading: 'Browsing is open; contracting always requires explicit acceptance',
      body: 'You never have to accept contractual terms to browse this website or review reference pricing. When online quotation acceptance or contracting workflows are introduced later, an unchecked-by-default explicit acceptance control will be presented prior to contracting.',
      termsLinkLabel: 'Read draft Terms of Service',
      contactLinkLabel: 'Request an indicative quote',
    },
    ctaHeading: 'Want an estimate tailored to your scope?',
    ctaBody:
      'Tell us briefly what you need to build or improve. We will review your starting point and reply with a clear scope and zero invented figures.',
  },
};
