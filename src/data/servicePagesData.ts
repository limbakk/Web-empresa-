import {type CategoryKey, type Locale, type RouteFaqEntry, type RouteId} from './routes';

export type FeatureIconKey =
  | 'smartphone'
  | 'code'
  | 'accessibility'
  | 'compass'
  | 'layers'
  | 'shield'
  | 'workflow'
  | 'database'
  | 'users'
  | 'fileText'
  | 'wrench'
  | 'server'
  | 'zap'
  | 'checkCircle'
  | 'search'
  | 'globe'
  | 'braces'
  | 'barChart'
  | 'share2'
  | 'calendar'
  | 'mapPin'
  | 'star'
  | 'megaphone'
  | 'camera'
  | 'video'
  | 'clapperboard'
  | 'image'
  | 'utensils'
  | 'shoppingBag'
  | 'palette'
  | 'package'
  | 'printer'
  | 'bot'
  | 'messageSquare'
  | 'bookOpen'
  | 'clock'
  | 'send';

export interface ServiceNeedSolution {
  title: string;
  need: string;
  solution: string;
}

export interface ServiceFeatureCard {
  icon: FeatureIconKey;
  title: string;
  description: string;
}

export interface ServiceCommercialContent {
  routeId: RouteId;
  eyebrow: string;
  title: string;
  lead: string;
  startingReference: string;
  primaryCta: string;
  visualSection: {
    eyebrow: string;
    heading: string;
    transparencyNote: string;
    projectIds: string[];
    viewAllLabel?: string;
    /** Optional discreet focus cards rendered alongside concept visual (used for Maintenance). */
    focusCards?: {title: string; detail: string}[];
  };
  /** Optional illustrative studio visual for services without portfolio captures yet. */
  editorialVisual?: {
    src: string;
    alt: string;
    label: string;
    heading: string;
    caption: string;
    disclosure?: string;
  };
  needsSection: {
    heading: string;
    needLabel: string;
    solutionLabel: string;
    items: ServiceNeedSolution[];
  };
  featuresSection: {
    heading: string;
    items: ServiceFeatureCard[];
    /** Concise single-line note for optional/scoped extensions instead of a separate heavy section. */
    noteLine?: string;
  };
  processSummary: {
    heading: string;
    steps: string[];
    linkLabel: string;
  };
  faqHeading: string;
  /** Compact extra commercial Q&As appended after ROUTE_SEO_MANIFEST FAQ entries. */
  extraFaqs: RouteFaqEntry[];
  relatedServicesHeading: string;
  relatedServiceKeys: CategoryKey[];
  cta: {
    heading: string;
    body: string;
  };
}

export const SERVICE_PAGES_DATA: Record<
  Locale,
  Record<CategoryKey, ServiceCommercialContent>
> = {
  'es-ES': {
    websites: {
      routeId: 'serviceWebsites',
      eyebrow: 'Servicio · Webs profesionales',
      title: 'Webs claras para explicar tu negocio y recibir consultas',
      lead: 'Sitios corporativos rápidos, accesibles y mobile-first, pensados para que tus clientes entiendan qué haces y contacten sin fricciones.',
      startingReference: 'Desde 250 € (tarifa provisional)',
      primaryCta: 'Solicitar presupuesto',
      visualSection: {
        eyebrow: 'Ejemplos y referencia visual',
        heading: 'Proyectos y sectores de referencia',
        transparencyNote:
          'Las fichas sin capturas confirmadas muestran marcadores honestos de material pendiente. Las muestras conceptuales se identifican como Concepto.',
        projectIds: [
          'bar-solis',
          'psychology-consultation-site',
          'urban-hero-training-center',
          'tarot-astrology-proverbs',
          'business-website-concept',
        ],
        viewAllLabel: 'Ver las 5 categorías del portafolio',
      },
      needsSection: {
        heading: 'Qué resolvemos según tu tipo de negocio',
        needLabel: 'Necesidad',
        solutionLabel: 'Solución',
        items: [
          {
            title: 'Empresas de servicios',
            need: 'Web anticuada, lenta o confusa que dificulta pedir presupuesto.',
            solution: 'Estructura clara de servicios, propuesta de valor y acceso directo al contacto.',
          },
          {
            title: 'Hostelería y negocios locales',
            need: 'Clientes en móvil buscando información básica y ubicación sin rodeos.',
            solution: 'Páginas rápidas y legibles con lo esencial bien organizado para pantallas pequeñas.',
          },
          {
            title: 'Consultas y profesionales',
            need: 'Transmitir rigor y cercanía sin saturar con textos técnicos.',
            solution: 'Recorrido sobrio que ordena especialidades, forma de trabajo y dudas frecuentes.',
          },
          {
            title: 'Centros con varias sedes',
            need: 'Mezclar horarios, servicios o contacto de distintos locales en una sola página.',
            solution: 'Landing principal conectada a páginas independientes por cada ubicación.',
          },
        ],
      },
      featuresSection: {
        heading: 'Qué incluye una web profesional',
        items: [
          {
            icon: 'smartphone',
            title: 'Diseño mobile-first',
            description: 'Lectura y navegación cómodas desde móviles compactos hasta monitores amplios.',
          },
          {
            icon: 'code',
            title: 'HTML semántico y SEO base',
            description: 'Encabezados ordenados, URLs limpias, metadatos iniciales y carga ligera.',
          },
          {
            icon: 'accessibility',
            title: 'Accesibilidad práctica',
            description: 'Contraste cuidado, navegación por teclado y formularios etiquetados.',
          },
          {
            icon: 'compass',
            title: 'Recorrido hacia el contacto',
            description: 'Llamadas a la acción claras desde cada sección, sin callejones sin salida.',
          },
          {
            icon: 'layers',
            title: 'Código modular mantenible',
            description: 'Base ordenada lista para ampliar páginas o sumar mantenimiento futuro.',
          },
          {
            icon: 'shield',
            title: 'Privacidad transparente',
            description: 'Sin rastreadores innecesarios por defecto; avisos legales accesibles.',
          },
        ],
        noteLine:
          'Opcionales bajo presupuesto aparte: versión bilingüe ES/EN, arquitectura multisede, conexión de formularios a correo/backend autorizado, ampliación SEO/AEO y mantenimiento.',
      },
      processSummary: {
        heading: 'Cómo trabajamos',
        steps: [
          'Diagnóstico de objetivos y contenido.',
          'Estructura y navegación claras.',
          'Diseño, desarrollo y revisión móvil.',
          'Publicación y cierre ordenado.',
        ],
        linkLabel: 'Ver proceso completo',
      },
      faqHeading: 'Preguntas frecuentes',
      extraFaqs: [
        {
          question: '¿Esencial (250 €) y Profesional (450 €) son precios cerrados?',
          answer:
            'No. Son tarifas históricas provisionales de partida. El presupuesto final se confirma por escrito según páginas, contenido e impuestos aplicables.',
        },
        {
          question: '¿Cuándo se recomienda Premium?',
          answer:
            'Para webs con varias sedes, idiomas, arquitectura extensa o requisitos particulares que exigen un presupuesto a medida.',
        },
      ],
      relatedServicesHeading: 'Otros servicios relacionados',
      relatedServiceKeys: ['applications', 'maintenance', 'seo'],
      cta: {
        heading: 'Cuéntanos qué necesita tu web',
        body: 'Indica tu sector, si tienes ya una web o varias sedes, y te plantearemos un enfoque claro sin compromiso.',
      },
    },
    applications: {
      routeId: 'serviceApplications',
      eyebrow: 'Servicio · Soluciones digitales a medida',
      title: 'Aplicaciones web y herramientas diseñadas para tu operativa',
      lead: 'Sustituye hojas dispersas y tareas repetitivas por aplicaciones, portales o flujos digitales adaptados a cómo trabaja tu equipo.',
      startingReference: 'Desde 650 € (tarifa provisional)',
      primaryCta: 'Consultar solución a medida',
      visualSection: {
        eyebrow: 'Ejemplos y referencia visual',
        heading: 'Aplicaciones y soluciones del catálogo',
        transparencyNote:
          'Los ejemplos sin capturas confirmadas muestran marcadores honestos de material pendiente. Las muestras conceptuales se identifican como Concepto.',
        projectIds: [
          'rosana-photo-album',
          'tarot-astrology-proverbs',
          'custom-application-concept',
        ],
        viewAllLabel: 'Explorar todo el portafolio',
      },
      needsSection: {
        heading: 'Qué problemas operativos resolvemos',
        needLabel: 'Problema habitual',
        solutionLabel: 'Solución',
        items: [
          {
            title: 'Procesos en hojas dispersas',
            need: 'Datos duplicados, versiones distintas y tiempo perdido consolidando información.',
            solution: 'Interfaz web unificada donde cada flujo tiene campos, estados y orden claros.',
          },
          {
            title: 'Tareas manuales repetitivas',
            need: 'Copiar datos, preparar listados o gestionar peticiones paso a paso sin apoyo.',
            solution: 'Formularios, vistas guiadas y automatizaciones acotadas según el flujo real.',
          },
          {
            title: 'Portales o visores privados',
            need: 'Necesitas entregar archivos, catálogos o seguimiento de forma más ordenada.',
            solution: 'Entorno web específico para consultar o organizar contenido desde cualquier dispositivo.',
          },
        ],
      },
      featuresSection: {
        heading: 'Capacidades principales',
        items: [
          {
            icon: 'workflow',
            title: 'Flujos de trabajo a medida',
            description: 'Pantallas y pasos diseñados en torno al proceso real, no al revés.',
          },
          {
            icon: 'database',
            title: 'Vistas de datos claras',
            description: 'Tablas, filtros y fichas ordenadas que facilitan buscar y decidir.',
          },
          {
            icon: 'users',
            title: 'Portales y utilidades web',
            description: 'Herramientas internas o de cliente adaptadas a escritorio y móvil.',
          },
          {
            icon: 'zap',
            title: 'Automatización posible',
            description: 'Reducción de pasos manuales cuando el flujo e integraciones estén acordados.',
          },
          {
            icon: 'layers',
            title: 'Desarrollo por fases',
            description: 'Primera base útil antes de ampliar módulos o complejidad innecesaria.',
          },
          {
            icon: 'fileText',
            title: 'Documentación práctica',
            description: 'Notas claras para facilitar el uso, traspaso y evolución futura.',
          },
        ],
        noteLine:
          'Infraestructura, bases de datos, usuarios/permisos, integraciones externas y licencias se analizan y presupuestan expresamente en cada propuesta.',
      },
      processSummary: {
        heading: 'Cómo trabajamos',
        steps: [
          'Revisión del proceso y cuellos de botella.',
          'Definición del alcance mínimo útil.',
          'Construcción y validación con uso real.',
          'Entrega, documentación y soporte opcional.',
        ],
        linkLabel: 'Ver proceso completo',
      },
      faqHeading: 'Preguntas frecuentes',
      extraFaqs: [
        {
          question: '¿Inicial (650 €) y Avanzado (1.500 €) incluyen integraciones o base de datos?',
          answer:
            'Son referencias históricas de partida. Los módulos, base de datos, costes externos e integraciones se definen y cotizan expresamente antes de iniciar.',
        },
      ],
      relatedServicesHeading: 'Otros servicios relacionados',
      relatedServiceKeys: ['websites', 'maintenance', 'seo'],
      cta: {
        heading: 'Define qué proceso quieres simplificar',
        body: 'Explícanos cómo lo hacéis hoy y dónde se pierde tiempo. Valoraremos si conviene una herramienta Inicial, Avanzada o A medida.',
      },
    },
    maintenance: {
      routeId: 'serviceMaintenance',
      eyebrow: 'Servicio · Mantenimiento y mejora web',
      title: 'Soporte técnico y mejoras continuas sin rehacer tu web',
      lead: 'Mantén tu sitio estable, actualizado y legible en móvil, eligiendo entre cuota mensual, solo alojamiento, solicitudes puntuales o desarrollo por horas.',
      startingReference: '50 €/mes mantenimiento · 20 €/mes hosting (provisional)',
      primaryCta: 'Consultar mantenimiento',
      visualSection: {
        eyebrow: 'Enfoque visual y modalidades',
        heading: 'Qué cuidamos en un sitio publicado',
        transparencyNote:
          'La vista mostrada es una muestra conceptual (Concepto). No publicamos comparativas antes/después ficticias ni resultados de clientes no confirmados.',
        projectIds: ['maintenance-improvement-concept'],
        focusCards: [
          {
            title: 'Mantenimiento (50 €/mes)',
            detail: 'Soporte y cambios continuos según condiciones acordadas por escrito.',
          },
          {
            title: 'Solo alojamiento (20 €/mes)',
            detail: 'Hosting para mantener el sitio online sin bolsa de cambios incluida.',
          },
          {
            title: 'Puntual (10 €) / Hora (15 €/h)',
            detail: 'Solicitudes concretas o mejoras evolutivas fuera de cuota mensual.',
          },
        ],
      },
      needsSection: {
        heading: 'Problemas frecuentes que resolvemos',
        needLabel: 'Situación',
        solutionLabel: 'Respuesta',
        items: [
          {
            title: 'Pequeños errores sin atender',
            need: 'Enlaces rotos, formularios que fallan o textos desactualizados dañan la confianza.',
            solution: 'Correcciones acotadas y actualizaciones periódicas sin esperar a rehacer todo el sitio.',
          },
          {
            title: 'Mala lectura en móvil',
            need: 'Bloques desalineados, botones pequeños o menús incómodos en pantallas actuales.',
            solution: 'Ajustes de diseño adaptable, espaciado y navegación táctil sobre la base existente.',
          },
          {
            title: 'Cambios esporádicos sin cuota fija',
            need: 'Tu web funciona bien y solo necesitas cambios concretos de vez en cuando.',
            solution: 'Tarifas de referencia por solicitud puntual o por hora aprobadas antes de ejecutar.',
          },
        ],
      },
      featuresSection: {
        heading: 'Áreas de cuidado técnico',
        items: [
          {
            icon: 'wrench',
            title: 'Incidencias y actualizaciones',
            description: 'Resolución de fallos visuales, enlaces rotos y cambios de contenido acordados.',
          },
          {
            icon: 'server',
            title: 'Alojamiento independiente',
            description: 'Opción separada de solo hosting cuando no necesitas cambios recurrentes.',
          },
          {
            icon: 'smartphone',
            title: 'Pulido móvil y accesibilidad',
            description: 'Mejoras de contraste, foco de teclado, lectura y controles táctiles.',
          },
          {
            icon: 'zap',
            title: 'Rendimiento de carga',
            description: 'Optimización de imágenes y limpieza de elementos que ralentizan la web.',
          },
          {
            icon: 'checkCircle',
            title: 'Cambios puntuales (10 €/u)',
            description: 'Peticiones pequeñas y concretas fuera de una cuota mensual.',
          },
          {
            icon: 'code',
            title: 'Desarrollo adicional (15 €/h)',
            description: 'Nuevas secciones o mejoras evolutivas con estimación previa aprobada.',
          },
        ],
        noteLine:
          'Límites de cambios incluidos, copias de seguridad, SSL, proveedor de hosting, dominio y tiempos de respuesta: [Pendiente de definir en contrato].',
      },
      processSummary: {
        heading: 'Cómo trabajamos',
        steps: [
          'Revisión rápida del estado actual.',
          'Elección de modalidad adecuada.',
          'Ejecución de mejoras priorizadas.',
          'Verificación visual y cierre.',
        ],
        linkLabel: 'Ver proceso completo',
      },
      faqHeading: 'Preguntas frecuentes',
      extraFaqs: [
        {
          question: '¿Qué diferencia hay entre Mantenimiento (50 €/mes) y Solo alojamiento (20 €/mes)?',
          answer:
            'Solo alojamiento mantiene la web publicada sin bolsa de cambios. Mantenimiento añade cambios y soporte continuo según el alcance acordado por escrito.',
        },
      ],
      relatedServicesHeading: 'Otros servicios relacionados',
      relatedServiceKeys: ['websites', 'seo', 'applications'],
      cta: {
        heading: '¿Tu web necesita mantenimiento o solo un ajuste?',
        body: 'Indícanos la dirección de tu web y qué modalidad valoras. Revisaremos el punto de partida antes de proponer ningún trabajo.',
      },
    },
    seo: {
      routeId: 'serviceSeo',
      eyebrow: 'Servicio · SEO y AEO',
      title: 'Estructura técnica y contenidos claros para buscadores e IA',
      lead: 'Preparamos tu web para ser rastreada, comprendida y citada con rigor en buscadores tradicionales y motores de respuesta, sin promesas irreales.',
      startingReference: 'Presupuesto a medida',
      primaryCta: 'Consultar alcance SEO y AEO',
      visualSection: {
        eyebrow: 'Demostración técnica y conceptual',
        heading: 'Cómo estructuramos SEO y AEO',
        transparencyNote:
          'Referencia técnica ilustrativa (Concepto). No se garantizan posiciones concretas ni menciones automáticas en sistemas de IA.',
        projectIds: ['seo-aeo-architecture-concept'],
      },
      needsSection: {
        heading: 'Qué corregimos en una web existente o nueva',
        needLabel: 'Problema habitual',
        solutionLabel: 'Enfoque',
        items: [
          {
            title: 'Base técnica desordenada',
            need: 'Encabezados inconsistentes, metadatos vacíos o páginas difíciles de rastrear.',
            solution: 'HTML semántico, canonical, sitemap limpio y jerarquía clara por idioma.',
          },
          {
            title: 'Mensajes vagos para motores de respuesta',
            need: 'Páginas con relleno comercial que no responden directamente qué ofrece el negocio.',
            solution: 'Definiciones directas, preguntas frecuentes útiles y contexto estructurado.',
          },
          {
            title: 'Webs bilingües mal enlazadas',
            need: 'Idiomas mezclados o sin relación explícita entre versiones equivalentes.',
            solution: 'URLs independientes, hreflang recíproco y datos Schema.org coherentes por idioma.',
          },
        ],
      },
      featuresSection: {
        heading: 'Pilares del servicio SEO y AEO',
        items: [
          {
            icon: 'search',
            title: 'SEO técnico y rastreo',
            description: 'Velocidad, etiquetas canonical, robots.txt, sitemap XML y URLs limpias.',
          },
          {
            icon: 'fileText',
            title: 'Contenido semántico claro',
            description: 'Títulos, resúmenes y respuestas directas alineadas con dudas reales.',
          },
          {
            icon: 'braces',
            title: 'Datos estructurados Schema.org',
            description: 'JSON-LD válido para organización, servicios, migas de pan y FAQs.',
          },
          {
            icon: 'globe',
            title: 'Arquitectura bilingüe',
            description: 'Equivalencias exactas entre español e inglés con hreflang recíproco.',
          },
          {
            icon: 'compass',
            title: 'Optimización para respuestas (AEO)',
            description: 'Información verificable y ordenada para facilitar su interpretación por IA.',
          },
          {
            icon: 'barChart',
            title: 'Medición realista',
            description: 'Seguimiento basado en métricas reales cuando el cliente activa herramientas.',
          },
        ],
        noteLine:
          'Sin garantías artificiales: el posicionamiento y las citas en IA dependen de múltiples factores externos; trabajamos la base técnica y editorial bajo control.',
      },
      processSummary: {
        heading: 'Cómo trabajamos',
        steps: [
          'Auditoría técnica y de contenidos.',
          'Priorización de arquitectura y Schema.org.',
          'Ajustes de estructura, textos y metadatos.',
          'Validación y criterios de medición.',
        ],
        linkLabel: 'Ver proceso completo',
      },
      faqHeading: 'Preguntas frecuentes',
      extraFaqs: [
        {
          question: '¿Cómo se presupuesta un trabajo de SEO y AEO?',
          answer:
            'No aplicamos una cuota fija universal: se estima a medida según el tamaño de la web, idiomas, estado técnico y alcance editorial acordado.',
        },
      ],
      relatedServicesHeading: 'Otros servicios relacionados',
      relatedServiceKeys: ['websites', 'maintenance', 'applications'],
      cta: {
        heading: 'Mejora la claridad técnica de tu web',
        body: 'Cuéntanos qué sitio tienes, en qué idiomas opera y qué objetivos buscas para definir una revisión SEO y AEO realista.',
      },
    },
    social: {
      routeId: 'serviceSocial',
      eyebrow: 'Servicio · Redes sociales y presencia digital',
      title: 'Presencia constante en redes, Google Business Profile y reseñas',
      lead: 'Organizamos la gestión de cuentas sociales, la planificación de contenidos, la optimización de tu ficha de Google y la atención a reseñas. La publicidad pagada se presupuesta siempre aparte.',
      startingReference: 'Presupuesto a medida · [Tarifa pendiente de definir]',
      primaryCta: 'Consultar alcance',
      visualSection: {
        eyebrow: 'Presentación visual',
        heading: 'Presencia digital coherente',
        transparencyNote: 'Imagen editorial ilustrativa.',
        projectIds: [],
      },
      editorialVisual: {
        src: '/src/assets/images/service_social_media_1798544212088.jpg',
        alt: 'Composición editorial oscura que representa presencia digital y comunicación estratégica en redes sociales',
        label: 'Referencia visual editorial',
        heading: 'Un frente digital coherente en cada punto de contacto',
        caption:
          'Antes de publicar, alineamos tono, mensajes y datos de contacto entre tu web, tus perfiles sociales y Google Business Profile para que el cliente encuentre información fiable.',
        disclosure:
          'Detalles comerciales pendientes: frecuencia mensual, número de publicaciones, plataformas exactas, horarios de atención y tarifas se definen en cada propuesta. Google Ads y campañas publicitarias se contratan por separado.',
      },
      needsSection: {
        heading: 'Qué problemas resuelve este servicio',
        needLabel: 'Problema habitual',
        solutionLabel: 'Cómo lo abordamos',
        items: [
          {
            title: 'Redes sin constancia ni dirección',
            need: 'Publicaciones esporádicas, improvisación o perfiles abandonados que restan credibilidad.',
            solution: 'Calendario editorial claro y gestión ordenada según los canales realmente útiles para tu negocio.',
          },
          {
            title: 'Ficha de Google desactualizada',
            need: 'Horarios incorrectos, servicios incompletos o fotos antiguas que frenan llamadas y visitas.',
            solution: 'Configuración, optimización y actualización periódica de Google Business Profile con datos verificables.',
          },
          {
            title: 'Reseñas sin seguimiento',
            need: 'Opiniones sin responder o falta de criterio ante comentarios críticos.',
            solution: 'Flujo práctico de monitoreo y respuesta respetuosa para cuidar la reputación online.',
          },
          {
            title: 'Confusión entre orgánico y publicidad',
            need: 'Servicios que mezclan cuotas de gestión con campañas pagadas poco claras.',
            solution: 'Google Ads y campañas en plataformas sociales se definen siempre como servicios independientes, con presupuesto separado.',
          },
        ],
      },
      featuresSection: {
        heading: 'Qué incluye el ámbito del servicio',
        items: [
          {
            icon: 'share2',
            title: 'Gestión de cuentas sociales',
            description: 'Publicación ordenada, adaptación de textos y mantenimiento básico de los perfiles acordados.',
          },
          {
            icon: 'calendar',
            title: 'Planificación de contenidos',
            description: 'Estructura editorial previa para alinear temas, fechas clave y objetivos del negocio.',
          },
          {
            icon: 'globe',
            title: 'Instagram, Facebook, TikTok y más',
            description: 'Cobertura centrada únicamente en las plataformas relevantes para tu público y sector.',
          },
          {
            icon: 'mapPin',
            title: 'Google Business Profile',
            description: 'Alta, optimización de categorías, descripciones, enlaces y actualizaciones clave de la ficha.',
          },
          {
            icon: 'star',
            title: 'Reputación y gestión de reseñas',
            description: 'Seguimiento de valoraciones y redacción de respuestas coherentes con la voz de tu empresa.',
          },
          {
            icon: 'megaphone',
            title: 'Publicidad pagada por separado',
            description: 'Google Ads u otras campañas de pago solo bajo alcance, inversión y presupuesto independientes.',
          },
        ],
        noteLine:
          'Sin promesas artificiales de seguidores, ventas ni alcance viral. Los entregables exactos, volumen mensual, herramientas y precios permanecen pendientes de definición por proyecto.',
      },
      processSummary: {
        heading: 'Cómo trabajamos',
        steps: [
          'Revisión de perfiles actuales y ficha de Google.',
          'Definición de plataformas, tono y alcance mensual.',
          'Planificación y publicación según calendario aprobado.',
          'Seguimiento de reseñas y ajustes según feedback real.',
        ],
        linkLabel: 'Ver proceso completo',
      },
      faqHeading: 'Preguntas frecuentes',
      extraFaqs: [],
      relatedServicesHeading: 'Otros servicios relacionados',
      relatedServiceKeys: ['media', 'websites', 'seo'],
      cta: {
        heading: 'Ordena tu presencia en redes y Google',
        body: 'Cuéntanos qué perfiles utilizas hoy y qué necesitas mejorar para preparar una propuesta sin extras innecesarios.',
      },
    },
    media: {
      routeId: 'serviceMedia',
      eyebrow: 'Servicio · Fotografía, vídeo y contenido',
      title: 'Fotografía y vídeo coherentes con tu web, tu carta y tus campañas',
      lead: 'Preparamos fotografía de producto y gastronomía, imagen de negocio y equipo, vídeos promocionales y reels pensados para elevar la calidad visual de tu marca en todos sus canales.',
      startingReference: 'Presupuesto a medida · [Tarifa pendiente de definir]',
      primaryCta: 'Consultar producción',
      visualSection: {
        eyebrow: 'Presentación visual',
        heading: 'Dirección visual para cada canal',
        transparencyNote: 'Imagen editorial ilustrativa.',
        projectIds: [],
      },
      editorialVisual: {
        src: '/src/assets/images/service_photo_video_1798544212949.jpg',
        alt: 'Composición editorial de una lente de cámara de cine mate negra bajo iluminación direccional cálida en estudio oscuro',
        label: 'Referencia visual editorial',
        heading: 'Activos visuales concebidos para funcionar en web y redes',
        caption:
          'El enfoque visual prioriza la coherencia entre fotografía fija, formatos verticales para reels y piezas optimizadas para carga rápida en sitios web y cartas digitales.',
        disclosure:
          'Nota de producción externa: cuando una sesión requiere fotografía profesional presencial, rodaje en localización, iluminación o equipo audiovisual especializado, se coordina con profesionales externos confirmados antes de aprobar el presupuesto.',
      },
      needsSection: {
        heading: 'Qué problemas resuelve este servicio',
        needLabel: 'Problema habitual',
        solutionLabel: 'Cómo lo abordamos',
        items: [
          {
            title: 'Fotos improvisadas que bajan la percepción',
            need: 'Imágenes de móvil oscuras o desiguales en la carta, la web o Google Maps.',
            solution: 'Fotografía de gastronomía y producto planificada para mostrar lo que ofreces con claridad y coherencia.',
          },
          {
            title: 'Falta de identidad visual del espacio y equipo',
            need: 'Un negocio atractivo en persona que parece genérico o vacío en internet.',
            solution: 'Sesiones de ambiente, instalaciones y equipo orientadas a transmitir confianza real.',
          },
          {
            title: 'Escasez de vídeo breve para redes',
            need: 'Necesidad de reels y contenido audiovisual dinámico sin saber qué grabar ni cómo montarlo.',
            solution: 'Guionización ligera, grabación coordinada y montaje adaptado a formatos verticales y web.',
          },
          {
            title: 'Materiales sueltos y sin adaptar',
            need: 'Archivos pesados o mal encuadrados que ralentizan la web o se recortan en redes.',
            solution: 'Entrega ordenada en formatos listos para web, cartas, perfiles sociales y campañas.',
          },
        ],
      },
      featuresSection: {
        heading: 'Qué incluye el ámbito del servicio',
        items: [
          {
            icon: 'utensils',
            title: 'Fotografía gastronómica y de producto',
            description: 'Platos, bebidas, producto físico o detalles clave pensados para cartas, catálogos y tiendas.',
          },
          {
            icon: 'camera',
            title: 'Restaurante, negocio y equipo',
            description: 'Retratos, interiores y ambiente real para web corporativa y Google Business Profile.',
          },
          {
            icon: 'video',
            title: 'Vídeos promocionales y comerciales',
            description: 'Piezas breves de presentación de marca, local, servicio o lanzamiento comercial.',
          },
          {
            icon: 'clapperboard',
            title: 'Reels y contenido audiovisual social',
            description: 'Clips verticales concebidos para Instagram, TikTok y formatos cortos de campaña.',
          },
          {
            icon: 'image',
            title: 'Activos para web, cartas y campañas',
            description: 'Exportaciones con encuadre y peso optimizados para cada soporte digital o promocional.',
          },
          {
            icon: 'users',
            title: 'Coordinación con especialistas externos',
            description: 'Cuando la producción física exige equipo o rodaje especializado, se acuerda con colaboradores externos.',
          },
        ],
        noteLine:
          'Alcance, duración de sesión, número final de fotografías o vídeos, derechos de uso, desplazamientos y tarifas están pendientes de definir mediante presupuesto personalizado.',
      },
      processSummary: {
        heading: 'Cómo trabajamos',
        steps: [
          'Definición de objetivos, lista de tomas y canales de destino.',
          'Confirmación de disponibilidad y especialistas externos si aplica.',
          'Coordinación de sesión y selección del material.',
          'Edición y entrega en los formatos acordados.',
        ],
        linkLabel: 'Ver proceso completo',
      },
      faqHeading: 'Preguntas frecuentes',
      extraFaqs: [],
      relatedServicesHeading: 'Otros servicios relacionados',
      relatedServiceKeys: ['social', 'websites', 'merchandising'],
      cta: {
        heading: 'Planifica el contenido visual de tu negocio',
        body: 'Indícanos el tipo de negocio, ubicación aproximada y qué uso darás a las fotos o vídeos para valorar el alcance.',
      },
    },
    merchandising: {
      routeId: 'serviceMerchandising',
      eyebrow: 'Servicio · Merchandising y productos personalizados',
      title: 'Diseño de productos personalizados y materiales corporativos con marca',
      lead: 'Creamos el diseño de merchandising promocional y artículos corporativos alineados con la identidad de tu negocio. La fabricación, impresión y entrega física se gestionan mediante proveedores externos especializados.',
      startingReference: 'Presupuesto a medida · [Tarifa pendiente de definir]',
      primaryCta: 'Consultar merchandising',
      visualSection: {
        eyebrow: 'Presentación visual',
        heading: 'Identidad aplicada al producto físico',
        transparencyNote: 'Imagen editorial ilustrativa.',
        projectIds: [],
      },
      editorialVisual: {
        src: '/src/assets/images/service_merchandising_1798544213529.jpg',
        alt: 'Composición editorial de taza negra mate, camiseta gris carbón doblada y bolsa tote oscura sobre piedra basáltica sin marcas ni texto',
        label: 'Referencia visual editorial',
        heading: 'Diseño cuidado para soportes cotidianos y promocionales',
        caption:
          'Preparamos artes finales y especificaciones gráficas pensadas para que camisetas, tazas, bolsas y materiales promocionales mantengan una estética coherente con tu marca.',
        disclosure:
          'Nota de fabricación externa: no fabricamos, bordamos ni imprimimos artículos físicos internamente. La producción, el stock, las cantidades mínimas, los plazos de entrega y los envíos dependen de talleres y proveedores externos confirmados en cada presupuesto.',
      },
      needsSection: {
        heading: 'Qué problemas resuelve este servicio',
        needLabel: 'Problema habitual',
        solutionLabel: 'Cómo lo abordamos',
        items: [
          {
            title: 'Productos promocionales sin coherencia',
            need: 'Camisetas, bolsas o tazas con logotipos mal adaptados o acabados inconsistentes.',
            solution: 'Diseño gráfico específico respetando proporciones, contrastes y estilo real de la marca.',
          },
          {
            title: 'Falta de preparación técnica para imprenta',
            need: 'Archivos que no cumplen los requisitos de serigrafía, bordado, sublimación u offset.',
            solution: 'Preparación de artes finales y coordinación de pruebas digitales según la técnica acordada.',
          },
          {
            title: 'Desgaste gestionando proveedores distintos',
            need: 'Dudas sobre qué artículo elegir, cantidades mínimas o cómo coordinar la producción.',
            solution: 'Apoyo en la selección de opciones y coordinación externa antes de lanzar cualquier pedido.',
          },
        ],
      },
      featuresSection: {
        heading: 'Qué incluye el ámbito del servicio',
        items: [
          {
            icon: 'package',
            title: 'Merchandising personalizado con marca',
            description: 'Desarrollo visual de colecciones o piezas puntuales para clientes, equipo o eventos.',
          },
          {
            icon: 'shoppingBag',
            title: 'Camisetas, tazas, bolsas y regalos',
            description: 'Adaptación gráfica sobre textiles, cerámica, tote bags y otros soportes promocionales.',
          },
          {
            icon: 'fileText',
            title: 'Materiales corporativos y publicitarios',
            description: 'Diseño de piezas de apoyo como papelería, etiquetas, empaquetado o soportes promocionales.',
          },
          {
            icon: 'palette',
            title: 'Diseño adaptado a cada negocio',
            description: 'Propuestas sobrias y legibles pensadas para encajar con la identidad real de tu empresa.',
          },
          {
            icon: 'printer',
            title: 'Producción física mediante terceros',
            description: 'Fabricación, estampación, bordado y envío realizados siempre por proveedores externos especializados.',
          },
          {
            icon: 'checkCircle',
            title: 'Presupuesto claro antes de producir',
            description: 'Cantidades mínimas, materiales, costes unitarios y plazos confirmados por escrito antes de encargar.',
          },
        ],
        noteLine:
          'No se publican precios cerrados, pedidos mínimos ni plazos fijos: cada proyecto depende del artículo, técnica de personalización, tirada y proveedor externo seleccionado.',
      },
      processSummary: {
        heading: 'Cómo trabajamos',
        steps: [
          'Definición de artículos, uso previsto y cantidades estimadas.',
          'Diseño gráfico y adaptación a cada soporte.',
          'Confirmación de presupuesto, proveedor externo y plazos.',
          'Seguimiento de producción y entrega según lo acordado.',
        ],
        linkLabel: 'Ver proceso completo',
      },
      faqHeading: 'Preguntas frecuentes',
      extraFaqs: [],
      relatedServicesHeading: 'Otros servicios relacionados',
      relatedServiceKeys: ['media', 'websites', 'social'],
      cta: {
        heading: 'Prepara merchandising coherente con tu marca',
        body: 'Cuéntanos qué tipo de productos te interesan y una cantidad aproximada para valorar el diseño y la producción externa.',
      },
    },
    ai: {
      routeId: 'serviceAi',
      eyebrow: 'Servicio · Inteligencia Artificial y Asistentes Virtuales',
      title: 'Asistente virtual con IA integrado en tu web para resolver dudas habituales',
      lead: 'Incorporamos un chatbot de IA de complejidad media en tu sitio web que responde a los visitantes utilizando únicamente la información y documentación que aporta tu negocio, con una interfaz adaptada a tu marca y derivación a WhatsApp o formulario de contacto cuando corresponde.',
      startingReference: 'Presupuesto a medida · [Tarifa pendiente de definir]',
      primaryCta: 'Consultar asistente virtual',
      visualSection: {
        eyebrow: 'Presentación visual',
        heading: 'Atención clara y coherente dentro de tu propia web',
        transparencyNote: 'Imagen editorial ilustrativa.',
        projectIds: [],
      },
      editorialVisual: {
        src: '/src/assets/images/service_ai_assistants_1798545323144.jpg',
        alt: 'Composición editorial de un prisma de cristal ahumado junto a láminas acanaladas de obsidiana sobre piedra basáltica oscura sin texto ni logotipos',
        label: 'Referencia visual editorial',
        heading: 'Un punto de consulta directo, entrenado con la información de tu empresa',
        caption:
          'El asistente se integra visualmente en tu sitio web y ofrece respuestas claras sobre tus servicios, productos, horarios, precios publicados y preguntas frecuentes a partir del material que nos proporcionas.',
        disclosure:
          'Alcance de esta oferta inicial: chatbot informativo integrado en web. No incluye reservas automáticas, integraciones con CRM, gestión de pedidos ni automatizaciones externas. Tarifas, límites de uso, proveedor tecnológico y condiciones comerciales están pendientes de definir en cada presupuesto.',
      },
      needsSection: {
        heading: 'Qué problemas resuelve este servicio',
        needLabel: 'Problema habitual',
        solutionLabel: 'Cómo lo abordamos',
        items: [
          {
            title: 'Preguntas repetitivas que interrumpen el día a día',
            need: 'Consultas frecuentes sobre horarios, ubicación, servicios o tarifas que obligan a responder lo mismo una y otra vez.',
            solution: 'Un asistente web que resuelve esas dudas al momento utilizando la información aprobada por tu negocio.',
          },
          {
            title: 'Visitantes que abandonan la web sin encontrar un dato concreto',
            need: 'Usuarios que no localizan una pregunta frecuente o un detalle de producto entre distintas páginas.',
            solution: 'Conversación directa e integrada que facilita la respuesta y guía al usuario hacia el contenido relevante.',
          },
          {
            title: 'Consultas comerciales que necesitan paso a atención humana',
            need: 'Dudas que requieren trato personalizado, presupuesto o confirmación directa por parte del equipo.',
            solution: 'Derivación clara hacia tu enlace de WhatsApp o el formulario de contacto del sitio cuando la consulta lo requiere.',
          },
        ],
      },
      featuresSection: {
        heading: 'Qué incluye esta oferta inicial',
        items: [
          {
            icon: 'bot',
            title: 'Chatbot de complejidad media integrado en tu web',
            description: 'Asistente informativo pensado para convivir de forma fluida dentro de tu sitio actual o de un nuevo desarrollo web.',
          },
          {
            icon: 'bookOpen',
            title: 'Basado en la información real de tu negocio',
            description: 'Responde a partir de los textos, documentos y datos específicos que nos facilita tu empresa.',
          },
          {
            icon: 'clock',
            title: 'Servicios, productos, horarios, precios y FAQ',
            description: 'Cobertura directa de la información pública habitual: oferta comercial, horarios, tarifas facilitadas y dudas frecuentes.',
          },
          {
            icon: 'palette',
            title: 'Interfaz personalizada con tu identidad',
            description: 'Diseño visual ajustado a la estética, tipografía y paleta de colores de tu sitio web.',
          },
          {
            icon: 'send',
            title: 'Derivación a WhatsApp o formulario de contacto',
            description: 'Cuando una consulta requiere atención personal o presupuesto, orienta al visitante hacia tus canales directos.',
          },
          {
            icon: 'shield',
            title: 'Alcance acotado y transparente',
            description: 'Excluye reservas automáticas, integraciones con CRM, gestión de pedidos y automatizaciones externas en esta etapa.',
          },
        ],
        noteLine:
          'Pendiente de presupuesto: precio, límites de uso, proveedor tecnológico, mantenimiento y garantías se confirman por escrito antes de iniciar cualquier proyecto. No incluye reservas automáticas, CRM, gestión de pedidos ni automatizaciones externas.',
      },
      processSummary: {
        heading: 'Cómo funciona',
        steps: [
          'Recopilación de la información y documentación aprobada por tu negocio (servicios, productos, horarios, precios y FAQ).',
          'Configuración del asistente de complejidad media y definición de reglas de derivación a WhatsApp o contacto.',
          'Personalización visual de la interfaz para que encaje con el diseño de tu sitio web.',
          'Pruebas funcionales sobre el contenido facilitado e integración en tu página web.',
        ],
        linkLabel: 'Ver proceso completo',
      },
      faqHeading: 'Preguntas frecuentes',
      extraFaqs: [
        {
          question: '¿Qué información necesita mi negocio para ponerlo en marcha?',
          answer:
            'El contenido que ya quieras compartir con tus visitantes: descripción de servicios o productos, horarios de atención, precios publicados y respuestas a las preguntas más frecuentes.',
        },
        {
          question: '¿Qué ocurre si un visitante pregunta algo que requiere trato personal?',
          answer:
            'El asistente puede dirigirlo directamente a tu WhatsApp o al formulario de contacto de la web para que tu equipo continúe la conversación.',
        },
      ],
      relatedServicesHeading: 'Otros servicios relacionados',
      relatedServiceKeys: ['websites', 'applications', 'maintenance'],
      cta: {
        heading: 'Valora un asistente virtual adaptado a tu web',
        body: 'Cuéntanos qué tipo de negocio tienes y qué preguntas suelen repetir tus visitantes para preparar una propuesta ajustada.',
      },
    },
  },
  en: {
    websites: {
      routeId: 'serviceWebsites',
      eyebrow: 'Service · Business websites',
      title: 'Clear websites built to explain your business and earn enquiries',
      lead: 'Fast, accessible, mobile-first corporate websites designed so visitors understand what you offer and reach out without friction.',
      startingReference: 'From €250 (provisional tariff)',
      primaryCta: 'Request a quotation',
      visualSection: {
        eyebrow: 'Examples & visual reference',
        heading: 'Portfolio examples and relevant sectors',
        transparencyNote:
          'Entries without confirmed captures display honest pending placeholders. Concept visuals are explicitly labelled Concept.',
        projectIds: [
          'bar-solis',
          'psychology-consultation-site',
          'urban-hero-training-center',
          'tarot-astrology-proverbs',
          'business-website-concept',
        ],
        viewAllLabel: 'Browse all 5 portfolio categories',
      },
      needsSection: {
        heading: 'What we solve by business type',
        needLabel: 'Need',
        solutionLabel: 'Solution',
        items: [
          {
            title: 'Service businesses',
            need: 'Dated, slow, or unclear site making it awkward to request a quote.',
            solution: 'Clear service structure, direct value proposition, and obvious enquiry paths.',
          },
          {
            title: 'Hospitality & local venues',
            need: 'Mobile visitors searching for essentials and contact details without clutter.',
            solution: 'Fast, legible pages focused on what people need on smaller screens.',
          },
          {
            title: 'Practices & professionals',
            need: 'Conveying rigour and approachability without overwhelming jargon.',
            solution: 'Calm layout organizing specialties, approach, and common questions.',
          },
          {
            title: 'Multi-location centres',
            need: 'Mixing schedules, services, or contacts from several venues on one page.',
            solution: 'Main landing page directing visitors to separate, dedicated location pages.',
          },
        ],
      },
      featuresSection: {
        heading: 'What a business website covers',
        items: [
          {
            icon: 'smartphone',
            title: 'Mobile-first layout',
            description: 'Comfortable reading and navigation from compact phones to wide monitors.',
          },
          {
            icon: 'code',
            title: 'Semantic HTML & base SEO',
            description: 'Ordered headings, clean URLs, core metadata, and lean loading performance.',
          },
          {
            icon: 'accessibility',
            title: 'Practical accessibility',
            description: 'Careful contrast, keyboard focus support, and properly labelled forms.',
          },
          {
            icon: 'compass',
            title: 'Enquiry-focused paths',
            description: 'Clear calls to action across key sections with zero dead ends.',
          },
          {
            icon: 'layers',
            title: 'Modular maintainable code',
            description: 'Clean foundation ready to add pages or attach future maintenance.',
          },
          {
            icon: 'shield',
            title: 'Transparent privacy',
            description: 'No unnecessary trackers by default; legal notices stay easy to find.',
          },
        ],
        noteLine:
          'Optional extras quoted separately: bilingual ES/EN routes, multi-location architecture, live form connection to an approved email/backend, extended SEO/AEO, and maintenance.',
      },
      processSummary: {
        heading: 'How we work',
        steps: [
          'Goals and content review.',
          'Clear page structure and flow.',
          'Design, build, and mobile checks.',
          'Launch and clean handover.',
        ],
        linkLabel: 'See full process',
      },
      faqHeading: 'Frequently asked questions',
      extraFaqs: [
        {
          question: 'Are Esencial (€250) and Profesional (€450) fixed final prices?',
          answer:
            'No. They are provisional historical starting references. Final pricing is confirmed in writing based on pages, copy, and applicable taxes.',
        },
        {
          question: 'When does Premium make more sense?',
          answer:
            'For multi-location sites, multiple languages, broader architectures, or tailored requirements needing a custom quotation.',
        },
      ],
      relatedServicesHeading: 'Related services',
      relatedServiceKeys: ['applications', 'maintenance', 'seo'],
      cta: {
        heading: 'Tell us what your website needs',
        body: 'Share your sector, whether you already have a site or multiple locations, and we will outline a clear approach.',
      },
    },
    applications: {
      routeId: 'serviceApplications',
      eyebrow: 'Service · Custom digital solutions',
      title: 'Web applications and tools tailored to how you operate',
      lead: 'Replace scattered spreadsheets and manual loops with web apps, portals, or focused digital workflows built around your team.',
      startingReference: 'From €650 (provisional tariff)',
      primaryCta: 'Discuss a custom solution',
      visualSection: {
        eyebrow: 'Examples & visual reference',
        heading: 'Applications and custom examples',
        transparencyNote:
          'Entries without confirmed captures display honest pending placeholders. Concept visuals are explicitly labelled Concept.',
        projectIds: [
          'rosana-photo-album',
          'tarot-astrology-proverbs',
          'custom-application-concept',
        ],
        viewAllLabel: 'Browse full portfolio',
      },
      needsSection: {
        heading: 'Operational friction we solve',
        needLabel: 'Common issue',
        solutionLabel: 'Solution',
        items: [
          {
            title: 'Scattered spreadsheets',
            need: 'Duplicate data, conflicting versions, and wasted time consolidating records.',
            solution: 'One focused web interface with clear fields, statuses, and order.',
          },
          {
            title: 'Repetitive manual tasks',
            need: 'Copying data, assembling lists, or tracking requests step by step manually.',
            solution: 'Guided forms, structured views, and scoped automations fitting the real flow.',
          },
          {
            title: 'Private portals or galleries',
            need: 'Sharing files, albums, or status views in a cleaner, more organized way.',
            solution: 'Purpose-built web environment usable across desktop and mobile.',
          },
        ],
      },
      featuresSection: {
        heading: 'Core capabilities',
        items: [
          {
            icon: 'workflow',
            title: 'Workflow-first screens',
            description: 'Interfaces designed around real operating steps rather than rigid templates.',
          },
          {
            icon: 'database',
            title: 'Structured data views',
            description: 'Clean tables, filters, and detail views that make finding info effortless.',
          },
          {
            icon: 'users',
            title: 'Portals & web utilities',
            description: 'Internal or client-facing tools responsive across desktop and mobile.',
          },
          {
            icon: 'zap',
            title: 'Automation possibilities',
            description: 'Trimming manual steps wherever agreed workflows and integrations permit.',
          },
          {
            icon: 'layers',
            title: 'Phased delivery',
            description: 'Build the essential version first before expanding into wider modules.',
          },
          {
            icon: 'fileText',
            title: 'Handover documentation',
            description: 'Plain-language notes supporting ongoing use, maintenance, and growth.',
          },
        ],
        noteLine:
          'Hosting infrastructure, databases, roles/permissions, third-party integrations, and licences are explicitly scoped and quoted in each proposal.',
      },
      processSummary: {
        heading: 'How we work',
        steps: [
          'Review workflow and bottlenecks.',
          'Define a lean, useful first scope.',
          'Build and validate in real use.',
          'Deliver docs and optional care.',
        ],
        linkLabel: 'See full process',
      },
      faqHeading: 'Frequently asked questions',
      extraFaqs: [
        {
          question: 'Do Inicial (€650) and Avanzado (€1,500) include databases or integrations?',
          answer:
            'They are historical starting references. Modules, databases, external costs, and integrations are scoped and quoted explicitly before starting.',
        },
      ],
      relatedServicesHeading: 'Related services',
      relatedServiceKeys: ['websites', 'maintenance', 'seo'],
      cta: {
        heading: 'Which workflow would you like to simplify?',
        body: 'Tell us how you handle it today and where time gets lost. We will advise whether Inicial, Avanzado, or A medida fits best.',
      },
    },
    maintenance: {
      routeId: 'serviceMaintenance',
      eyebrow: 'Service · Website maintenance & care',
      title: 'Practical care and improvements without rebuilding your site',
      lead: 'Keep your live website stable, updated, and readable on mobile — choose monthly maintenance, hosting only, individual requests, or hourly work.',
      startingReference: '€50/mo maintenance · €20/mo hosting (provisional)',
      primaryCta: 'Ask about maintenance',
      visualSection: {
        eyebrow: 'Visual focus & modalities',
        heading: 'What we look after on a live site',
        transparencyNote:
          'Visual shown is an editorial concept (Concept). We never publish invented before/after comparisons or unconfirmed client results.',
        projectIds: ['maintenance-improvement-concept'],
        focusCards: [
          {
            title: 'Maintenance (€50/mo)',
            detail: 'Ongoing care and changes under written agreed service conditions.',
          },
          {
            title: 'Hosting only (€20/mo)',
            detail: 'Keeps the site online without an included change allowance.',
          },
          {
            title: 'Request (€10) / Extra (€15/h)',
            detail: 'Isolated small updates or evolutionary work approved in advance.',
          },
        ],
      },
      needsSection: {
        heading: 'Common issues we fix',
        needLabel: 'Situation',
        solutionLabel: 'Response',
        items: [
          {
            title: 'Unresolved small bugs',
            need: 'Broken links, failing forms, or outdated details gradually erode trust.',
            solution: 'Targeted fixes and periodic updates without forcing a full rebuild.',
          },
          {
            title: 'Mobile layout friction',
            need: 'Misaligned blocks, tiny targets, or awkward menus on modern phones.',
            solution: 'Responsive spacing, readability, and touch-target polish on your live site.',
          },
          {
            title: 'Occasional updates only',
            need: 'Your site runs fine and only needs isolated edits now and then.',
            solution: 'Reference rates for individual requests or approved hourly work.',
          },
        ],
      },
      featuresSection: {
        heading: 'Technical care areas',
        items: [
          {
            icon: 'wrench',
            title: 'Bug fixes & updates',
            description: 'Fixing visual glitches, broken links, and agreed content updates.',
          },
          {
            icon: 'server',
            title: 'Standalone hosting',
            description: 'Dedicated hosting-only option when no recurring edits are needed.',
          },
          {
            icon: 'smartphone',
            title: 'Mobile & accessibility polish',
            description: 'Contrast, keyboard focus, readability, and touch-target improvements.',
          },
          {
            icon: 'zap',
            title: 'Loading speed care',
            description: 'Asset optimization and trimming unnecessary drag on live pages.',
          },
          {
            icon: 'checkCircle',
            title: 'Individual requests (€10 each)',
            description: 'Small, self-contained edits outside a monthly maintenance plan.',
          },
          {
            icon: 'code',
            title: 'Additional dev (€15/h)',
            description: 'New sections or broader tweaks with prior written approval.',
          },
        ],
        noteLine:
          'Included change limits, backups, SSL, hosting provider, domain rules, and response times: [Pending definition in contract].',
      },
      processSummary: {
        heading: 'How we work',
        steps: [
          'Quick check of current site state.',
          'Pick the right care modality.',
          'Execute prioritized improvements.',
          'Visual check and clean wrap-up.',
        ],
        linkLabel: 'See full process',
      },
      faqHeading: 'Frequently asked questions',
      extraFaqs: [
        {
          question: 'How does Maintenance (€50/mo) differ from Hosting only (€20/mo)?',
          answer:
            'Hosting only keeps the site online without a change allowance. Maintenance adds ongoing updates and care within the agreed written scope.',
        },
      ],
      relatedServicesHeading: 'Related services',
      relatedServiceKeys: ['websites', 'seo', 'applications'],
      cta: {
        heading: 'Need ongoing care or just a targeted fix?',
        body: 'Send your website URL and preferred modality. We will check your starting point before recommending any work.',
      },
    },
    seo: {
      routeId: 'serviceSeo',
      eyebrow: 'Service · SEO & AEO',
      title: 'Technical structure and clear copy for search and answer engines',
      lead: 'We prepare your website to be crawled, understood, and referenced cleanly across traditional search and AI answer systems — without empty promises.',
      startingReference: 'Custom quotation',
      primaryCta: 'Discuss SEO & AEO scope',
      visualSection: {
        eyebrow: 'Technical & concept reference',
        heading: 'How we structure SEO and AEO',
        transparencyNote:
          'Illustrative technical reference (Concept). No specific rankings or automated AI citations are guaranteed.',
        projectIds: ['seo-aeo-architecture-concept'],
      },
      needsSection: {
        heading: 'What we fix on new or existing websites',
        needLabel: 'Common issue',
        solutionLabel: 'Approach',
        items: [
          {
            title: 'Messy technical hygiene',
            need: 'Inconsistent headings, missing metadata, or crawl friction holding pages back.',
            solution: 'Semantic HTML, canonicals, clean sitemaps, and clear per-language hierarchy.',
          },
          {
            title: 'Vague copy for answer engines',
            need: 'Marketing filler that avoids answering plainly what the business offers.',
            solution: 'Direct definitions, practical FAQs, and structured context easy to parse.',
          },
          {
            title: 'Weak bilingual setup',
            need: 'Mixed languages or missing links between equivalent localized routes.',
            solution: 'Separate URLs, reciprocal hreflang, and matched Schema.org graphs.',
          },
        ],
      },
      featuresSection: {
        heading: 'SEO & AEO service pillars',
        items: [
          {
            icon: 'search',
            title: 'Technical SEO & crawling',
            description: 'Speed hygiene, canonical tags, robots.txt, XML sitemaps, and clean URLs.',
          },
          {
            icon: 'fileText',
            title: 'Semantic content clarity',
            description: 'Headings, summaries, and direct answers aligned with real customer queries.',
          },
          {
            icon: 'braces',
            title: 'Valid Schema.org JSON-LD',
            description: 'Structured markup for organization, services, breadcrumbs, and FAQs.',
          },
          {
            icon: 'globe',
            title: 'Bilingual structure',
            description: 'Paired Spanish and English routes with reciprocal hreflang metadata.',
          },
          {
            icon: 'compass',
            title: 'Answer engine readiness (AEO)',
            description: 'Verifiable, well-organized facts easier for AI systems to interpret.',
          },
          {
            icon: 'barChart',
            title: 'Realistic measurement',
            description: 'Grounded tracking tied to real metrics once client analytics are enabled.',
          },
        ],
        noteLine:
          'No artificial guarantees: search rankings and AI citations depend on external factors; we focus on clean, controllable technical and editorial foundations.',
      },
      processSummary: {
        heading: 'How we work',
        steps: [
          'Technical and content audit.',
          'Prioritize architecture and Schema.org.',
          'Apply structure, copy, and meta fixes.',
          'Validate markup and measurement setup.',
        ],
        linkLabel: 'See full process',
      },
      faqHeading: 'Frequently asked questions',
      extraFaqs: [
        {
          question: 'How is SEO & AEO work quoted?',
          answer:
            'There is no flat universal tariff: quotes depend on site size, languages, technical state, and agreed editorial scope.',
        },
      ],
      relatedServicesHeading: 'Related services',
      relatedServiceKeys: ['websites', 'maintenance', 'applications'],
      cta: {
        heading: 'Make your site clearer to search and answer engines',
        body: 'Share your website URL, languages, and goals so we can scope a realistic SEO and AEO review.',
      },
    },
    social: {
      routeId: 'serviceSocial',
      eyebrow: 'Service · Social Media & Digital Presence',
      title: 'Consistent social channels, Google Business Profile, and reviews',
      lead: 'We organize social media account management, content planning, Google Business Profile optimization, and online review management. Paid advertising campaigns are always scoped separately.',
      startingReference: 'Custom quote · [Pricing pending definition]',
      primaryCta: 'Ask about scope',
      visualSection: {
        eyebrow: 'Visual overview',
        heading: 'Coherent digital presence',
        transparencyNote: 'Illustrative editorial visual.',
        projectIds: [],
      },
      editorialVisual: {
        src: '/src/assets/images/service_social_media_1798544212088.jpg',
        alt: 'Dark architectural editorial still life representing digital presence and social communication strategy',
        label: 'Editorial visual reference',
        heading: 'A coherent digital presence across every touchpoint',
        caption:
          'Before posting, we align tone, core messaging, and contact details across your website, social profiles, and Google Business Profile so customers always find accurate information.',
        disclosure:
          'Pending commercial details: monthly cadence, deliverable volume, exact platforms, response windows, and fees are defined per quotation. Google Ads and paid social campaigns are scoped and billed separately.',
      },
      needsSection: {
        heading: 'Problems this service solves',
        needLabel: 'Common problem',
        solutionLabel: 'How we approach it',
        items: [
          {
            title: 'Inconsistent or inactive social accounts',
            need: 'Sporadic posts, last-minute ideas, or neglected profiles that undermine credibility.',
            solution: 'Clear editorial planning and steady publishing focused on platforms relevant to your audience.',
          },
          {
            title: 'Outdated Google Business Profile',
            need: 'Wrong opening hours, missing services, or stale information costing calls and visits.',
            solution: 'Structured profile setup, optimization, and timely updates with verified business facts.',
          },
          {
            title: 'Unmonitored customer reviews',
            need: 'Unanswered reviews or uncertainty around handling critical feedback.',
            solution: 'Practical review tracking and courteous, consistent response workflows.',
          },
          {
            title: 'Organic management mixed with paid ads',
            need: 'Opaque bundles that blur management fees and ad spend.',
            solution: 'Google Ads and paid campaigns are defined and quoted strictly as separate services.',
          },
        ],
      },
      featuresSection: {
        heading: 'What falls within this service scope',
        items: [
          {
            icon: 'share2',
            title: 'Social account management',
            description: 'Organized publishing, copy adaptation, and ongoing upkeep for agreed social channels.',
          },
          {
            icon: 'calendar',
            title: 'Content planning',
            description: 'Forward-looking editorial calendars tied to key dates, offers, and business priorities.',
          },
          {
            icon: 'globe',
            title: 'Instagram, Facebook, TikTok & more',
            description: 'Focused exclusively on the platforms that make sense for your sector and audience.',
          },
          {
            icon: 'mapPin',
            title: 'Google Business Profile',
            description: 'Setup, category refinement, descriptions, links, and routine business updates.',
          },
          {
            icon: 'star',
            title: 'Reputation & review management',
            description: 'Review monitoring and response drafting aligned with your brand voice.',
          },
          {
            icon: 'megaphone',
            title: 'Paid campaigns scoped separately',
            description: 'Google Ads and paid social campaigns only under independent scope, budget, and quote.',
          },
        ],
        noteLine:
          'No artificial promises of follower growth, viral reach, or guaranteed sales. Exact deliverables, cadence, tools, and pricing remain pending definition per brief.',
      },
      processSummary: {
        heading: 'How we work',
        steps: [
          'Review current profiles and Google Business listing.',
          'Confirm target platforms, voice, and monthly scope.',
          'Plan and publish against an approved calendar.',
          'Monitor reviews and adjust based on real feedback.',
        ],
        linkLabel: 'See full process',
      },
      faqHeading: 'Frequently asked questions',
      extraFaqs: [],
      relatedServicesHeading: 'Related services',
      relatedServiceKeys: ['media', 'websites', 'seo'],
      cta: {
        heading: 'Bring structure to your social presence',
        body: 'Share which platforms you use today and what needs attention so we can scope a focused plan.',
      },
    },
    media: {
      routeId: 'serviceMedia',
      eyebrow: 'Service · Photography, Video & Content',
      title: 'Photography and video built for your website, menus, and campaigns',
      lead: 'We organize food and product photography, venue and team imagery, promotional videos, and social reels tailored to strengthen how your business looks across every channel.',
      startingReference: 'Custom quote · [Pricing pending definition]',
      primaryCta: 'Ask about production',
      visualSection: {
        eyebrow: 'Visual overview',
        heading: 'Visual assets for every channel',
        transparencyNote: 'Illustrative editorial visual.',
        projectIds: [],
      },
      editorialVisual: {
        src: '/src/assets/images/service_photo_video_1798544212949.jpg',
        alt: 'Dark studio close-up of a matte black cinema camera lens under directional warm lighting',
        label: 'Editorial visual reference',
        heading: 'Visual assets shaped to perform on web and social channels',
        caption:
          'Direction keeps still photography, vertical reels, and campaign cuts consistent while exporting lightweight formats ready for fast websites and digital menus.',
        disclosure:
          'External production disclosure: when shoots require on-location photography, specialist lighting, or physical video crews, work is coordinated with external specialists confirmed before any quote is approved.',
      },
      needsSection: {
        heading: 'Problems this service solves',
        needLabel: 'Common problem',
        solutionLabel: 'How we approach it',
        items: [
          {
            title: 'Unfocused photos lowering perceived quality',
            need: 'Dim phone photos or mismatched images across menus, websites, and Google listings.',
            solution: 'Planned food and product photography highlighting what you offer clearly and consistently.',
          },
          {
            title: 'Spaces and teams underrepresented online',
            need: 'A welcoming venue in person that feels generic or empty on the web.',
            solution: 'Business interior and team photography designed to communicate genuine character.',
          },
          {
            title: 'Lack of short-form video for social channels',
            need: 'Need for reels and promotional clips without clear planning or editing workflow.',
            solution: 'Simple shot planning, coordinated capture, and editing tailored to vertical and web formats.',
          },
          {
            title: 'Unoptimized, awkwardly cropped files',
            need: 'Heavy exports slowing pages down or cutting off key details on mobile feeds.',
            solution: 'Organized deliverables sized and compressed for websites, menus, social, and campaigns.',
          },
        ],
      },
      featuresSection: {
        heading: 'What falls within this service scope',
        items: [
          {
            icon: 'utensils',
            title: 'Food & product photography',
            description: 'Dishes, beverages, physical products, and detail shots suited for menus, catalogs, and shops.',
          },
          {
            icon: 'camera',
            title: 'Restaurant, venue & team imagery',
            description: 'Portraits, interiors, and real atmosphere for corporate sites and Google Business Profile.',
          },
          {
            icon: 'video',
            title: 'Promotional & commercial video',
            description: 'Concise brand, venue, service, or launch pieces crafted for clarity and pacing.',
          },
          {
            icon: 'clapperboard',
            title: 'Reels & social audiovisual content',
            description: 'Short vertical edits formatted for Instagram, TikTok, and campaign placements.',
          },
          {
            icon: 'image',
            title: 'Assets for web, menus & campaigns',
            description: 'Clean exports cropped and optimized for every digital or promotional placement.',
          },
          {
            icon: 'users',
            title: 'External specialist coordination',
            description: 'On-location shoots and specialized production needs are handled with confirmed external partners.',
          },
        ],
        noteLine:
          'Session duration, final photo/video counts, usage licensing, travel costs, and exact pricing remain pending definition via custom quotation.',
      },
      processSummary: {
        heading: 'How we work',
        steps: [
          'Define goals, shot list, and target channels.',
          'Confirm schedule and external specialists where applicable.',
          'Coordinate capture and select the strongest material.',
          'Edit and deliver assets in agreed formats.',
        ],
        linkLabel: 'See full process',
      },
      faqHeading: 'Frequently asked questions',
      extraFaqs: [],
      relatedServicesHeading: 'Related services',
      relatedServiceKeys: ['social', 'websites', 'merchandising'],
      cta: {
        heading: 'Plan your next set of visual assets',
        body: 'Tell us about your business, approximate location, and where the photos or videos will be used to scope a realistic brief.',
      },
    },
    merchandising: {
      routeId: 'serviceMerchandising',
      eyebrow: 'Service · Merchandising & Custom Products',
      title: 'Custom branded merchandise and corporate promotional product design',
      lead: 'We design branded merchandise and promotional products aligned with your visual identity. Physical manufacturing, printing, and fulfillment are carried out by external specialist suppliers.',
      startingReference: 'Custom quote · [Pricing pending definition]',
      primaryCta: 'Ask about merchandising',
      visualSection: {
        eyebrow: 'Visual overview',
        heading: 'Brand identity on physical products',
        transparencyNote: 'Illustrative editorial visual.',
        projectIds: [],
      },
      editorialVisual: {
        src: '/src/assets/images/service_merchandising_1798544213529.jpg',
        alt: 'Minimalist studio composition of an unbranded matte black ceramic mug, folded charcoal cotton t-shirt, and obsidian canvas tote bag on dark basalt stone',
        label: 'Editorial visual reference',
        heading: 'Restrained design for everyday branded items',
        caption:
          'We prepare print-ready artwork and visual specifications so t-shirts, mugs, tote bags, and corporate materials stay cohesive with the rest of your brand.',
        disclosure:
          'External manufacturing disclosure: we do not manufacture, screen print, embroider, or fulfill physical products in-house. Production runs, minimum quantities, materials, lead times, and shipping depend on external suppliers confirmed in each quote.',
      },
      needsSection: {
        heading: 'Problems this service solves',
        needLabel: 'Common problem',
        solutionLabel: 'How we approach it',
        items: [
          {
            title: 'Inconsistent promotional merchandise',
            need: 'Apparel, bags, or mugs with poorly placed logos or mismatched finishes.',
            solution: 'Purpose-built graphic layouts respecting proportions, contrast, and your real visual style.',
          },
          {
            title: 'Artwork not prepared for physical printing',
            need: 'Files missing specifications for screen printing, embroidery, sublimation, or print runs.',
            solution: 'Production-ready artwork preparation and digital proof review matched to the chosen method.',
          },
          {
            title: 'Friction coordinating production partners',
            need: 'Unclear product choices, minimum quantities, or printing lead times.',
            solution: 'Guided item selection and external supplier coordination before placing any order.',
          },
        ],
      },
      featuresSection: {
        heading: 'What falls within this service scope',
        items: [
          {
            icon: 'package',
            title: 'Custom branded merchandise',
            description: 'Cohesive product design for customer giveaways, team apparel, or event kits.',
          },
          {
            icon: 'shoppingBag',
            title: 'T-shirts, mugs, bags & promo items',
            description: 'Graphic adaptation across apparel, ceramics, canvas totes, and promotional objects.',
          },
          {
            icon: 'fileText',
            title: 'Corporate & advertising materials',
            description: 'Supporting print pieces such as stationery, labels, packaging, or event handouts.',
          },
          {
            icon: 'palette',
            title: 'Tailored business product design',
            description: 'Clean, legible compositions built around how your business wants to be remembered.',
          },
          {
            icon: 'printer',
            title: 'External printing & manufacturing',
            description: 'Physical production, printing, embroidery, and shipping are handled by external specialist partners.',
          },
          {
            icon: 'checkCircle',
            title: 'Clear quote before production',
            description: 'Minimum quantities, materials, unit pricing, and lead times confirmed in writing prior to ordering.',
          },
        ],
        noteLine:
          'No fixed prices, minimum order quantities, or turnaround times are published here: each order depends on the product, printing method, volume, and external supplier selected.',
      },
      processSummary: {
        heading: 'How we work',
        steps: [
          'Define item types, intended use, and estimated quantities.',
          'Design artwork and adapt layouts per product surface.',
          'Confirm quote, external production partner, and timing.',
          'Coordinate production milestones and delivery as agreed.',
        ],
        linkLabel: 'See full process',
      },
      faqHeading: 'Frequently asked questions',
      extraFaqs: [],
      relatedServicesHeading: 'Related services',
      relatedServiceKeys: ['media', 'websites', 'social'],
      cta: {
        heading: 'Create cohesive branded products for your business',
        body: 'Share which items you are considering and an approximate quantity so we can scope design and external production.',
      },
    },
    ai: {
      routeId: 'serviceAi',
      eyebrow: 'Service · Artificial Intelligence & Virtual Assistants',
      title: 'An AI virtual assistant integrated into your website to answer everyday questions',
      lead: 'We integrate a medium-complexity AI chatbot directly into your website to answer visitor questions using only the business information and documentation you provide, styled to match your site and ready to direct enquiries to WhatsApp or your contact form.',
      startingReference: 'Custom quote · [Pricing pending definition]',
      primaryCta: 'Enquire about an assistant',
      visualSection: {
        eyebrow: 'Visual overview',
        heading: 'Clear, on-brand answers right inside your site',
        transparencyNote: 'Illustrative editorial visual.',
        projectIds: [],
      },
      editorialVisual: {
        src: '/src/assets/images/service_ai_assistants_1798545323144.jpg',
        alt: 'Minimalist studio composition of a smoked crystal prism beside fluted obsidian glass ribs on dark basalt stone with no text or logos',
        label: 'Editorial visual reference',
        heading: 'A focused enquiry layer grounded in your own documentation',
        caption:
          'Styled to fit naturally inside your website, the assistant handles questions on your services, products, opening hours, published pricing, and FAQs based on the materials your business supplies.',
        disclosure:
          'Initial offering scope: informational website chatbot only. Automated bookings, CRM integrations, order management, and external automation are not included. Pricing, usage limits, technology provider, and commercial terms remain pending definition in each quote.',
      },
      needsSection: {
        heading: 'Problems this service solves',
        needLabel: 'Common problem',
        solutionLabel: 'How we approach it',
        items: [
          {
            title: 'Repetitive questions interrupting your day',
            need: 'Frequent messages asking for opening hours, services, products, or pricing details you already publish.',
            solution: 'An embedded website assistant that answers routine enquiries using the approved information from your business.',
          },
          {
            title: 'Visitors leaving without finding a quick answer',
            need: 'People browsing on mobile who miss a specific FAQ or detail across multiple pages.',
            solution: 'Direct conversational lookup integrated on-site so visitors reach the answer they need without friction.',
          },
          {
            title: 'Enquiries that belong with a real person',
            need: 'Questions needing bespoke quotes, nuance, or direct confirmation from your team.',
            solution: 'Clear handoff links directing visitors straight to your WhatsApp or website contact form when appropriate.',
          },
        ],
      },
      featuresSection: {
        heading: 'What this initial offering covers',
        items: [
          {
            icon: 'bot',
            title: 'Medium-complexity website AI chatbot',
            description: 'An informational assistant designed to sit cleanly inside your existing site or a new website build.',
          },
          {
            icon: 'bookOpen',
            title: 'Grounded in your business documentation',
            description: 'Answers visitor questions using the specific text, documentation, and approved details you provide.',
          },
          {
            icon: 'clock',
            title: 'Services, products, hours, pricing & FAQs',
            description: 'Focused coverage of everyday public details including offerings, opening hours, published pricing, and common questions.',
          },
          {
            icon: 'palette',
            title: 'Customized interface matching your site',
            description: 'Visual styling tailored to align with your website typography, palette, and layout.',
          },
          {
            icon: 'send',
            title: 'Handoff to WhatsApp or contact forms',
            description: 'Guides visitors smoothly to WhatsApp or your contact form whenever personal follow-up is appropriate.',
          },
          {
            icon: 'shield',
            title: 'Clearly bounded initial scope',
            description: 'Excludes automated bookings, CRM integrations, order management, and external automation.',
          },
        ],
        noteLine:
          'Pending quotation: pricing, usage limits, technology provider, maintenance, and guarantees are defined in writing per proposal. Automated bookings, CRM integrations, order management, and external automation are excluded.',
      },
      processSummary: {
        heading: 'How it works',
        steps: [
          'Gather the approved business information and documentation (services, products, opening hours, pricing, and FAQs).',
          'Configure the medium-complexity chatbot and set clear routing rules to WhatsApp or your contact form.',
          'Customize the widget interface so it matches your website visual identity.',
          'Test responses against your supplied materials and integrate the assistant into your website.',
        ],
        linkLabel: 'See full process',
      },
      faqHeading: 'Frequently asked questions',
      extraFaqs: [
        {
          question: 'What materials do we need to provide?',
          answer:
            'The approved public information you want shared with visitors: descriptions of services or products, opening hours, published pricing, and answers to frequently asked questions.',
        },
        {
          question: 'What happens when a visitor needs personal assistance?',
          answer:
            'When appropriate, the assistant points the visitor directly to your WhatsApp link or website contact form so your team can take over.',
        },
      ],
      relatedServicesHeading: 'Related services',
      relatedServiceKeys: ['websites', 'applications', 'maintenance'],
      cta: {
        heading: 'Explore a virtual assistant tailored to your website',
        body: 'Tell us about your business and the questions visitors ask most often so we can prepare a realistic proposal.',
      },
    },
  },
};
