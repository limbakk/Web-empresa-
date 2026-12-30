import {PROJECT_MEDIA} from './agencyData';
import {type CategoryKey, type Locale} from './routes';

/**
 * Modular Portfolio Registry — No CMS, backend, or external service required.
 *
 * PORTFOLIO STRUCTURE ("Nuestros proyectos" / "Our Projects"):
 * - 'hospitality'   -> A. Restaurantes y hostelería / Restaurants & Hospitality
 * - 'practices'     -> B. Consultas y profesionales / Practices & Professionals
 * - 'own-solutions' -> C. Proyectos propios y soluciones a medida / Own Projects & Custom Solutions
 * - 'applications'  -> D. Aplicaciones / Applications
 * - 'fitness'       -> E. Gimnasios y centros deportivos / Gyms & Sports Centres
 *
 * REFERENCE VISUAL CONCEPTS (stored separately in `REFERENCE_CONCEPT_PROJECTS`):
 * - Uses the 4 editorial concept WebP visuals bundled in `/src/assets/images/`.
 *
 * HOW TO ADD A FUTURE PROJECT OR REAL SCREENSHOT:
 * 1. Drop optimized WebP screenshots inside `/src/assets/images/`
 *    (recommended: 1200x800 or 1200x896 for desktop, 640x1200 portrait for mobile).
 * 2. Append a new entry with the same `id` to BOTH `'es-ES'` and `'en'` arrays in
 *    `PORTFOLIO_PROJECTS` below.
 * 3. Set `portfolioCategory` to one of the 4 category keys above and
 *    `serviceCategoryKey` to the matching agency service route key.
 * 4. Set `authorship` accurately:
 *    - `'independent'`:   built independently (confirm before attributing to the new agency).
 *    - `'collaborative'`: built in collaboration (never claim exclusive ownership).
 *    - `'concept'`:       internal/illustrative concept sample.
 *    - `'pending'`:       authorship or agency relationship awaiting confirmation.
 * 5. Replace placeholder media items (`isPlaceholder: true`) with real `src` / `srcSet`
 *    captures and set `isPlaceholder: false`.
 * 6. Add `liveUrl` and/or `demoUrl` ONLY when real public https:// URLs exist.
 */

export type PortfolioCategoryKey =
  | 'hospitality'
  | 'practices'
  | 'own-solutions'
  | 'applications'
  | 'fitness';

export type ProjectAuthorship =
  | 'independent'
  | 'collaborative'
  | 'concept'
  | 'pending';

export interface PortfolioMediaItem {
  id: string;
  /** Empty when real screenshot has not been supplied yet. */
  src: string;
  srcSet?: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** Hints which viewport preview mode this capture best represents. */
  device: 'desktop' | 'mobile' | 'both';
  /** True when no real screenshot exists yet and a truthful placeholder frame should render. */
  isPlaceholder?: boolean;
  /** Helpful replacement hint displayed inside placeholder frames. */
  placeholderSpec?: string;
}

export interface PortfolioProject {
  id: string;
  portfolioCategory: PortfolioCategoryKey | 'concept';
  /** Maps to the matching service page route for contextual navigation. */
  serviceCategoryKey: CategoryKey;
  categoryLabel: string;
  title: string;
  /** Honest authorship classification — never invent exclusive ownership. */
  authorship: ProjectAuthorship;
  authorshipLabel: string;
  authorshipNote: string;
  yearOrStatus: string;
  /** Mark true to include inside the homepage "Nuestros proyectos" carousel. */
  featured?: boolean;
  idealFor: string;
  summary: string;
  purpose: string;
  workPerformed: string;
  approach: string;
  servicesInvolved: string[];
  technologies: string[];
  deliverables: string[];
  gallery: PortfolioMediaItem[];
  desktopPreview: PortfolioMediaItem;
  mobilePreview: PortfolioMediaItem;
  /** Optional public website URL (rendered only when valid http/https). */
  liveUrl?: string;
  /** Optional interactive demo URL (rendered only when valid http/https). */
  demoUrl?: string;
  /** Optional structured breakdown for multi-location websites (hub + separate location pages). */
  locations?: ProjectLocationItem[];
  /** Explicit list of missing assets/facts awaiting real confirmation. */
  pendingChecklist: string[];
  fallbackTone: string;
  technicalNotes: string[];
}

export interface ProjectLocationItem {
  id: string;
  name: string;
  /** Route or URL identifying the landing page or individual location page. */
  pathOrUrl: string;
  role: 'hub' | 'location';
  roleLabel: string;
  summary: string;
  /** Explicitly distinct placeholders so locations never merge services, schedules, staff, or prices. */
  pendingDetails: string[];
}

export interface PortfolioCategoryMeta {
  key: PortfolioCategoryKey;
  code: string;
  label: string;
  description: string;
}

export interface PortfolioUiCopy {
  sectionTitle: string;
  sectionEyebrow: string;
  sectionIntro: string;
  allCategoriesLabel: string;
  conceptsSectionEyebrow: string;
  conceptsSectionHeading: string;
  conceptsSectionIntro: string;
  authorshipLabels: Record<ProjectAuthorship, string>;
  galleryHeading: string;
  desktopTab: string;
  mobileTab: string;
  placeholderDesktopBadge: string;
  placeholderMobileBadge: string;
  previewPlaceholderHint: string;
  purposeHeading: string;
  workPerformedHeading: string;
  approachHeading: string;
  servicesInvolvedHeading: string;
  technologiesHeading: string;
  deliverablesHeading: string;
  pendingHeading: string;
  liveLinkLabel: string;
  demoLinkLabel: string;
  noLinksNote: string;
  viewProjectLabel: string;
  viewAllProjectsCta: string;
  authorshipHeading: string;
  swipeHint: string;
  homeFeaturedHeading: string;
  homeFeaturedIntro: string;
}

export const PORTFOLIO_CATEGORY_KEYS: PortfolioCategoryKey[] = [
  'hospitality',
  'practices',
  'own-solutions',
  'applications',
  'fitness',
];

export const PORTFOLIO_CATEGORIES: Record<Locale, PortfolioCategoryMeta[]> = {
  'es-ES': [
    {
      key: 'hospitality',
      code: 'A',
      label: 'Restaurantes y hostelería',
      description: 'Sitios web para locales de hostelería, carta digital y contacto directo.',
    },
    {
      key: 'practices',
      code: 'B',
      label: 'Consultas y profesionales',
      description: 'Webs claras para consultas, servicios profesionales y atención cercana.',
    },
    {
      key: 'own-solutions',
      code: 'C',
      label: 'Proyectos propios y soluciones a medida',
      description: 'Iniciativas propias y plataformas digitales concebidas con lógica específica.',
    },
    {
      key: 'applications',
      code: 'D',
      label: 'Aplicaciones',
      description: 'Aplicaciones web y herramientas interactivas diseñadas a medida.',
    },
    {
      key: 'fitness',
      code: 'E',
      label: 'Gimnasios y centros deportivos',
      description:
        'Soluciones web para centros deportivos y negocios con varias sedes independientes.',
    },
  ],
  en: [
    {
      key: 'hospitality',
      code: 'A',
      label: 'Restaurants & Hospitality',
      description: 'Websites for hospitality venues, clear menus, and direct contact paths.',
    },
    {
      key: 'practices',
      code: 'B',
      label: 'Practices & Professionals',
      description: 'Clear websites for clinics, consultations, and independent professionals.',
    },
    {
      key: 'own-solutions',
      code: 'C',
      label: 'Own Projects & Custom Solutions',
      description: 'Original projects and tailored digital platforms with custom logic.',
    },
    {
      key: 'applications',
      code: 'D',
      label: 'Applications',
      description: 'Custom web applications and interactive digital tools.',
    },
    {
      key: 'fitness',
      code: 'E',
      label: 'Gyms & Sports Centres',
      description:
        'Web solutions for gyms, training centres, and multi-location sports businesses.',
    },
  ],
};

export const PORTFOLIO_UI_COPY: Record<Locale, PortfolioUiCopy> = {
  'es-ES': {
    sectionTitle: 'Nuestros proyectos',
    sectionEyebrow: 'Portafolio por categorías',
    sectionIntro:
      'Ejemplos organizados en cinco categorías de trabajo. Los datos, capturas, enlaces y detalles de autoría que aún no se han incorporado figuran claramente marcados como pendientes.',
    allCategoriesLabel: 'Todas las categorías',
    conceptsSectionEyebrow: 'Conceptos visuales de referencia',
    conceptsSectionHeading: 'Muestras conceptuales incluidas en la base actual',
    conceptsSectionIntro:
      'Estas cuatro piezas ilustran el enfoque visual y técnico de cada servicio mediante los recursos conceptuales ya presentes en el repositorio. No corresponden a clientes reales.',
    authorshipLabels: {
      independent: 'Proyecto independiente',
      collaborative: 'Proyecto colaborativo',
      concept: 'Concepto de muestra',
      pending: 'Autoría pendiente de confirmar',
    },
    galleryHeading: 'Galería de capturas y vistas',
    desktopTab: 'Escritorio',
    mobileTab: 'Móvil',
    placeholderDesktopBadge: 'Captura de escritorio pendiente',
    placeholderMobileBadge: 'Captura móvil pendiente',
    previewPlaceholderHint:
      'No hay capturas reales incorporadas en el repositorio para este proyecto todavía. Añade archivos WebP en /src/assets/images/ y actualiza src/data/projectsData.ts.',
    purposeHeading: 'Propósito del proyecto',
    workPerformedHeading: 'Trabajo realizado y alcance',
    approachHeading: 'Enfoque técnico',
    servicesInvolvedHeading: 'Servicios implicados',
    technologiesHeading: 'Tecnologías',
    deliverablesHeading: 'Entregables confirmados / previstos',
    pendingHeading: 'Información y archivos pendientes',
    liveLinkLabel: 'Ver sitio publicado',
    demoLinkLabel: 'Ver demo',
    noLinksNote: 'Enlace público / demo: [Pendiente de añadir].',
    viewProjectLabel: 'Ver ficha',
    viewAllProjectsCta: 'Explorar Nuestros proyectos',
    authorshipHeading: 'Autoría y relación con la agencia',
    swipeHint: 'Desliza horizontalmente para ver más',
    homeFeaturedHeading: 'Nuestros proyectos',
    homeFeaturedIntro:
      'Una muestra de las cinco categorías del portafolio. Las capturas y detalles no confirmados se mantienen marcados como pendientes.',
  },
  en: {
    sectionTitle: 'Our Projects',
    sectionEyebrow: 'Portfolio by category',
    sectionIntro:
      'Examples organized across five work categories. Any screenshot, URL, description, or authorship detail not yet provided stays explicitly marked as pending.',
    allCategoriesLabel: 'All categories',
    conceptsSectionEyebrow: 'Reference concept visuals',
    conceptsSectionHeading: 'Concept samples included in the current codebase',
    conceptsSectionIntro:
      'These four visual pieces illustrate how each service is structured using the conceptual assets already bundled in this repository. They do not represent real clients.',
    authorshipLabels: {
      independent: 'Independent work',
      collaborative: 'Collaborative work',
      concept: 'Concept sample',
      pending: 'Authorship pending confirmation',
    },
    galleryHeading: 'Screenshot gallery & views',
    desktopTab: 'Desktop',
    mobileTab: 'Mobile',
    placeholderDesktopBadge: 'Desktop screenshot pending',
    placeholderMobileBadge: 'Mobile screenshot pending',
    previewPlaceholderHint:
      'No real screenshots for this project are stored in the repository yet. Add WebP files under /src/assets/images/ and update src/data/projectsData.ts.',
    purposeHeading: 'Project purpose',
    workPerformedHeading: 'Work performed & scope',
    approachHeading: 'Technical approach',
    servicesInvolvedHeading: 'Services involved',
    technologiesHeading: 'Technologies',
    deliverablesHeading: 'Confirmed / planned deliverables',
    pendingHeading: 'Pending information & assets',
    liveLinkLabel: 'Visit live site',
    demoLinkLabel: 'View demo',
    noLinksNote: 'Live URL / demo: [Pending addition].',
    viewProjectLabel: 'View details',
    viewAllProjectsCta: 'Explore Our Projects',
    authorshipHeading: 'Authorship & agency attribution',
    swipeHint: 'Swipe horizontally to explore',
    homeFeaturedHeading: 'Our Projects',
    homeFeaturedIntro:
      'A snapshot across all five portfolio categories. Missing screenshots and unconfirmed details remain clearly marked as pending.',
  },
};

const MEDIA_FALLBACK_TONES: Record<CategoryKey, string> = {
  websites: 'tone-websites',
  applications: 'tone-applications',
  maintenance: 'tone-maintenance',
  seo: 'tone-seo',
  social: 'tone-websites',
  media: 'tone-applications',
  merchandising: 'tone-maintenance',
  ai: 'tone-seo',
};

/**
 * Primary Portfolio Entries — Four Categories ("Nuestros proyectos" / "Our Projects").
 * Honest inventory: no real screenshots, live URLs, tech stacks, or ownership terms
 * were present in the repository for these four projects, so every unconfirmed detail
 * is explicitly flagged as pending rather than fabricated.
 */
export const PORTFOLIO_PROJECTS: Record<Locale, PortfolioProject[]> = {
  'es-ES': [
    {
      id: 'bar-solis',
      portfolioCategory: 'hospitality',
      serviceCategoryKey: 'websites',
      categoryLabel: 'Restaurantes y hostelería',
      title: 'Bar Solís',
      authorship: 'pending',
      authorshipLabel: 'Autoría pendiente de confirmar',
      authorshipNote:
        '[Pendiente de confirmar si es trabajo independiente o colaborativo; no se atribuye en exclusiva a la nueva agencia hasta validarlo].',
      yearOrStatus: '[Año pendiente]',
      featured: true,
      idealFor: 'Restaurantes, bares y negocios de hostelería.',
      summary:
        'Ejemplo existente de sitio web para restaurante. [Descripción detallada pendiente de incorporar].',
      purpose:
        'Facilitar la consulta de información del restaurante desde móvil y escritorio. [Objetivos específicos del cliente — pendientes de confirmar].',
      workPerformed:
        '[Trabajo realizado pendiente de detallar: arquitectura, carta/menú, diseño adaptable, contacto o reservas según lo desarrollado realmente].',
      approach:
        '[Enfoque técnico y decisiones de diseño — pendientes de documentar a partir del proyecto real].',
      servicesInvolved: ['Web para restaurante', '[Otros servicios — pendientes]'],
      technologies: ['[Tecnologías utilizadas — pendientes de confirmar]'],
      deliverables: [
        '[Sitio web para restaurante — alcance exacto pendiente]',
        '[Capturas reales de escritorio y móvil — pendientes]',
      ],
      gallery: [
        {
          id: 'bar-solis-desktop-1',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Espacio reservado para captura de escritorio del sitio web Bar Solís',
          caption: 'Vista principal de escritorio de Bar Solís — [Captura real pendiente].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Escritorio',
        },
        {
          id: 'bar-solis-mobile-1',
          src: '',
          width: 640,
          height: 1138,
          alt: 'Espacio reservado para captura móvil del sitio web Bar Solís',
          caption: 'Vista móvil de Bar Solís — [Captura vertical real pendiente].',
          device: 'mobile',
          isPlaceholder: true,
          placeholderSpec: 'WebP 640×1138 · Móvil',
        },
      ],
      desktopPreview: {
        id: 'bar-solis-desktop-cover',
        src: '',
        width: 1200,
        height: 800,
        alt: 'Espacio reservado para vista de escritorio de Bar Solís',
        caption: 'Captura de escritorio de Bar Solís — [Pendiente de añadir].',
        device: 'desktop',
        isPlaceholder: true,
        placeholderSpec: 'WebP 1200×800 · Escritorio',
      },
      mobilePreview: {
        id: 'bar-solis-mobile-cover',
        src: '',
        width: 640,
        height: 1138,
        alt: 'Espacio reservado para vista móvil de Bar Solís',
        caption: 'Captura móvil de Bar Solís — [Pendiente de añadir].',
        device: 'mobile',
        isPlaceholder: true,
        placeholderSpec: 'WebP 640×1138 · Móvil',
      },
      pendingChecklist: [
        'Capturas reales de escritorio y móvil (sin imágenes en el repositorio actual).',
        'Enlace publicado o demo (liveUrl / demoUrl).',
        'Año de entrega, descripción real, tecnologías y servicios realizados.',
        'Confirmación de autoría (independiente o colaborativo) y permiso de publicación.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.websites,
      technicalNotes: [
        'Entrada reservada con datos explícitamente pendientes; no se usan capturas falsas ni métricas inventadas.',
        'No se atribuye propiedad exclusiva a la nueva agencia sin confirmación.',
      ],
    },
    {
      id: 'psychology-consultation-site',
      portfolioCategory: 'practices',
      serviceCategoryKey: 'websites',
      categoryLabel: 'Consultas y profesionales',
      title: 'Web de consulta / psicología [Nombre pendiente]',
      authorship: 'pending',
      authorshipLabel: 'Autoría pendiente de confirmar',
      authorshipNote:
        '[Pendiente de confirmar si es trabajo independiente o colaborativo; no se atribuye en exclusiva a la nueva agencia hasta validarlo].',
      yearOrStatus: '[Año pendiente]',
      featured: true,
      idealFor: 'Consultas de psicología, salud y profesionales independientes.',
      summary:
        'Sitio web desarrollado previamente para una consulta de psicología. [Nombre público, descripción y capturas pendientes].',
      purpose:
        'Ofrecer información clara sobre la consulta profesional y facilitar el primer contacto. [Detalles específicos — pendientes de confirmar].',
      workPerformed:
        '[Alcance exacto pendiente de documentar: estructura informativa, diseño, accesibilidad, contacto o cita previa según lo implementado].',
      approach:
        '[Enfoque técnico y decisiones de contenido — pendientes de añadir a partir del sitio real].',
      servicesInvolved: ['Web para consulta / profesional', '[Otros servicios — pendientes]'],
      technologies: ['[Tecnologías utilizadas — pendientes de confirmar]'],
      deliverables: [
        '[Web de consulta profesional — alcance exacto pendiente]',
        '[Capturas reales de escritorio y móvil — pendientes]',
      ],
      gallery: [
        {
          id: 'psych-desktop-1',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Espacio reservado para captura de escritorio del sitio web de consulta y psicología',
          caption: 'Vista principal de escritorio — [Captura real pendiente].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Escritorio',
        },
        {
          id: 'psych-mobile-1',
          src: '',
          width: 640,
          height: 1138,
          alt: 'Espacio reservado para captura móvil del sitio web de consulta y psicología',
          caption: 'Vista móvil de la consulta — [Captura vertical real pendiente].',
          device: 'mobile',
          isPlaceholder: true,
          placeholderSpec: 'WebP 640×1138 · Móvil',
        },
      ],
      desktopPreview: {
        id: 'psych-desktop-cover',
        src: '',
        width: 1200,
        height: 800,
        alt: 'Espacio reservado para vista de escritorio del sitio de consulta y psicología',
        caption: 'Captura de escritorio — [Pendiente de añadir].',
        device: 'desktop',
        isPlaceholder: true,
        placeholderSpec: 'WebP 1200×800 · Escritorio',
      },
      mobilePreview: {
        id: 'psych-mobile-cover',
        src: '',
        width: 640,
        height: 1138,
        alt: 'Espacio reservado para vista móvil del sitio de consulta y psicología',
        caption: 'Captura móvil — [Pendiente de añadir].',
        device: 'mobile',
        isPlaceholder: true,
        placeholderSpec: 'WebP 640×1138 · Móvil',
      },
      pendingChecklist: [
        'Nombre público autorizado de la consulta o profesional.',
        'Capturas reales de escritorio y móvil.',
        'URL publicada (si corresponde), tecnologías y alcance exacto.',
        'Confirmación de autoría (independiente o colaborativo) y consentimiento de muestra.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.maintenance,
      technicalNotes: [
        'No se incluye nombre, ciudad ni datos sensibles de la consulta sin autorización explícita.',
        'No se atribuye propiedad exclusiva a la nueva agencia sin confirmación.',
      ],
    },
    {
      id: 'tarot-astrology-proverbs',
      portfolioCategory: 'own-solutions',
      serviceCategoryKey: 'applications',
      categoryLabel: 'Proyectos propios y soluciones a medida',
      title: 'Web temática de tarot, astrología y refranes',
      authorship: 'pending',
      authorshipLabel: 'Autoría y estado pendientes',
      authorshipNote:
        '[Ejemplo de posible solución a medida que la agencia puede desarrollar. No se presenta como marca comercial ni proyecto propio confirmado de la agencia; autoría y estado pendientes de confirmar].',
      yearOrStatus: '[Estado pendiente]',
      featured: true,
      idealFor: 'Proyectos editoriales o temáticos que requieren una estructura digital a medida.',
      summary:
        'Ejemplo de posible solución a medida orientada a contenidos de tarot, astrología y refranes. No muestra marca ni nombre comercial.',
      purpose:
        'Ilustrar cómo podría plantearse una web temática propia con contenidos de tarot, astrología y refranes en un entorno digital a medida. [Alcance específico — pendiente].',
      workPerformed:
        '[Sin trabajo atribuido ni funcionalidades confirmadas hasta validar si se documentará un desarrollo real o un ejemplo conceptual].',
      approach:
        '[Arquitectura técnica, modelo de contenidos y lógica a medida — pendientes de definir].',
      servicesInvolved: ['Solución digital a medida', '[Otros servicios — pendientes]'],
      technologies: ['[Tecnologías — pendientes de confirmar]'],
      deliverables: [
        '[Web temática de tarot, astrología y refranes — alcance pendiente]',
        '[Capturas reales de escritorio y móvil — pendientes]',
      ],
      gallery: [
        {
          id: 'tarot-desktop-1',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Espacio reservado para captura de escritorio de la web temática de tarot, astrología y refranes',
          caption: 'Vista principal de escritorio — [Captura real pendiente].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Escritorio',
        },
        {
          id: 'tarot-mobile-1',
          src: '',
          width: 640,
          height: 1138,
          alt: 'Espacio reservado para captura móvil de la web temática de tarot, astrología y refranes',
          caption: 'Vista móvil — [Captura vertical real pendiente].',
          device: 'mobile',
          isPlaceholder: true,
          placeholderSpec: 'WebP 640×1138 · Móvil',
        },
      ],
      desktopPreview: {
        id: 'tarot-desktop-cover',
        src: '',
        width: 1200,
        height: 800,
        alt: 'Espacio reservado para vista de escritorio de la web temática de tarot, astrología y refranes',
        caption: 'Captura de escritorio — [Pendiente de añadir].',
        device: 'desktop',
        isPlaceholder: true,
        placeholderSpec: 'WebP 1200×800 · Escritorio',
      },
      mobilePreview: {
        id: 'tarot-mobile-cover',
        src: '',
        width: 640,
        height: 1138,
        alt: 'Espacio reservado para vista móvil de la web temática de tarot, astrología y refranes',
        caption: 'Captura móvil — [Pendiente de añadir].',
        device: 'mobile',
        isPlaceholder: true,
        placeholderSpec: 'WebP 640×1138 · Móvil',
      },
      pendingChecklist: [
        'Confirmar estado del proyecto y autoría (independiente, colaborativo o concepto) sin mostrar marca.',
        'Capturas reales de escritorio y móvil (sin imágenes en el repositorio actual).',
        'URL de demo o publicación, únicamente si procede y está autorizada.',
        'Descripción funcional confirmada, tecnologías y servicios implicados.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.seo,
      technicalNotes: [
        'Se muestra únicamente por tipo de proyecto, sin marca ni nombre comercial.',
        'Autoría y estado pendientes; no se atribuye como proyecto comercial confirmado de la agencia.',
      ],
    },
    {
      id: 'rosana-photo-album',
      portfolioCategory: 'applications',
      serviceCategoryKey: 'applications',
      categoryLabel: 'Aplicaciones',
      title: 'Álbum fotográfico Rosana',
      authorship: 'pending',
      authorshipLabel: 'Autoría pendiente de confirmar',
      authorshipNote:
        '[Pendiente de confirmar si es trabajo independiente o colaborativo; no se atribuye en exclusiva a la nueva agencia hasta validarlo].',
      yearOrStatus: '[Año pendiente]',
      featured: true,
      idealFor: 'Galerías privadas o públicas, álbumes interactivos y aplicaciones visuales.',
      summary:
        'Ejemplo de aplicación a medida para álbum fotográfico. [Descripción funcional, capturas y enlace pendientes].',
      purpose:
        'Organizar y presentar un álbum fotográfico dentro de una aplicación web dedicada. [Objetivos y detalles específicos — pendientes].',
      workPerformed:
        '[Alcance exacto pendiente de detallar: navegación de galería, carga/almacenamiento, privacidad o diseño móvil según lo implementado].',
      approach:
        '[Arquitectura técnica y decisiones de interfaz — pendientes de documentar].',
      servicesInvolved: ['Aplicación a medida', '[Otros servicios — pendientes]'],
      technologies: ['[Tecnologías utilizadas — pendientes de confirmar]'],
      deliverables: [
        '[Aplicación de álbum fotográfico — alcance exacto pendiente]',
        '[Capturas reales de escritorio y móvil — pendientes]',
      ],
      gallery: [
        {
          id: 'rosana-desktop-1',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Espacio reservado para captura de escritorio del álbum fotográfico Rosana',
          caption: 'Vista principal de escritorio de la aplicación — [Captura real pendiente].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Escritorio',
        },
        {
          id: 'rosana-mobile-1',
          src: '',
          width: 640,
          height: 1138,
          alt: 'Espacio reservado para captura móvil del álbum fotográfico Rosana',
          caption: 'Vista móvil del álbum — [Captura vertical real pendiente].',
          device: 'mobile',
          isPlaceholder: true,
          placeholderSpec: 'WebP 640×1138 · Móvil',
        },
      ],
      desktopPreview: {
        id: 'rosana-desktop-cover',
        src: '',
        width: 1200,
        height: 800,
        alt: 'Espacio reservado para vista de escritorio del álbum fotográfico Rosana',
        caption: 'Captura de escritorio — [Pendiente de añadir].',
        device: 'desktop',
        isPlaceholder: true,
        placeholderSpec: 'WebP 1200×800 · Escritorio',
      },
      mobilePreview: {
        id: 'rosana-mobile-cover',
        src: '',
        width: 640,
        height: 1138,
        alt: 'Espacio reservado para vista móvil del álbum fotográfico Rosana',
        caption: 'Captura móvil — [Pendiente de añadir].',
        device: 'mobile',
        isPlaceholder: true,
        placeholderSpec: 'WebP 640×1138 · Móvil',
      },
      pendingChecklist: [
        'Capturas reales autorizadas de escritorio y móvil (sin fotos personales inventadas).',
        'URL de demo o acceso público (si aplica).',
        'Descripción de funciones, tecnologías y trabajo realizado.',
        'Confirmación de autoría (independiente o colaborativo) y permiso de publicación.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.applications,
      technicalNotes: [
        'No se incorporan fotografías privadas ni capturas ficticias del álbum.',
        'No se atribuye propiedad exclusiva a la nueva agencia sin confirmación.',
      ],
    },
    {
      id: 'urban-hero-training-center',
      portfolioCategory: 'fitness',
      serviceCategoryKey: 'websites',
      categoryLabel: 'Gimnasios y centros deportivos',
      title: 'Urban Hero Training Center',
      authorship: 'pending',
      authorshipLabel: 'Autoría pendiente de confirmar',
      authorshipNote:
        '[Pendiente de confirmar si es trabajo independiente o colaborativo; no se atribuye en exclusiva a la nueva agencia hasta validarlo].',
      yearOrStatus: '[Año pendiente]',
      featured: true,
      idealFor:
        'Gimnasios, centros deportivos y negocios con múltiples sedes que requieren páginas diferenciadas.',
      summary:
        'Ejemplo de solución web multisede con una página principal centralizada que dirige a los visitantes hacia las páginas independientes de El Pino y Sevilla Este.',
      purpose:
        'Presentar el centro deportivo de forma global desde una landing principal y derivar a cada visitante a la sede que le corresponde sin mezclar información entre ubicaciones.',
      workPerformed:
        '[Alcance exacto pendiente de documentar: landing central, páginas independientes por sede (/urban-hero-el-pino/ y /urban-hero-sevilla-este/), navegación y adaptación móvil según lo desarrollado realmente].',
      approach:
        'Estructura multisede que mantiene contenidos independientes por ubicación para evitar mezclar servicios, horarios, equipo, tarifas o vías de contacto.',
      servicesInvolved: [
        'Web multisede para centro deportivo',
        '[Otros servicios — pendientes]',
      ],
      technologies: ['[Tecnologías utilizadas — pendientes de confirmar]'],
      deliverables: [
        'Landing principal: Urban Hero Training Center',
        'Página de sede independiente: /urban-hero-el-pino/',
        'Página de sede independiente: /urban-hero-sevilla-este/',
        '[Capturas reales de escritorio y móvil — pendientes]',
      ],
      locations: [
        {
          id: 'uh-hub',
          name: 'Urban Hero Training Center',
          pathOrUrl: '[URL raíz / landing principal — pendiente]',
          role: 'hub',
          roleLabel: 'Landing principal',
          summary:
            'Presentación general del negocio y acceso directo para elegir entre las sedes disponibles.',
          pendingDetails: [
            'URL pública definitiva y capturas de la landing principal: [Pendiente].',
          ],
        },
        {
          id: 'uh-el-pino',
          name: 'Urban Hero El Pino',
          pathOrUrl: '/urban-hero-el-pino/',
          role: 'location',
          roleLabel: 'Sede independiente',
          summary:
            'Página dedicada exclusivamente a la sede El Pino, separada del resto de ubicaciones.',
          pendingDetails: [
            'Servicios, horarios, equipo, tarifas y contacto de El Pino: [Pendientes de confirmar por separado].',
          ],
        },
        {
          id: 'uh-sevilla-este',
          name: 'Urban Hero Sevilla Este',
          pathOrUrl: '/urban-hero-sevilla-este/',
          role: 'location',
          roleLabel: 'Sede independiente',
          summary:
            'Página dedicada exclusivamente a la sede Sevilla Este, separada del resto de ubicaciones.',
          pendingDetails: [
            'Servicios, horarios, equipo, tarifas y contacto de Sevilla Este: [Pendientes de confirmar por separado].',
          ],
        },
      ],
      gallery: [
        {
          id: 'uh-hub-desktop',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Espacio reservado para captura de escritorio de la landing principal Urban Hero Training Center',
          caption: 'Landing principal Urban Hero Training Center — [Captura real pendiente].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Landing principal',
        },
        {
          id: 'uh-el-pino-desktop',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Espacio reservado para captura de escritorio de Urban Hero El Pino',
          caption: 'Sede Urban Hero El Pino (/urban-hero-el-pino/) — [Captura real pendiente].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Sede El Pino',
        },
        {
          id: 'uh-sevilla-este-desktop',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Espacio reservado para captura de escritorio de Urban Hero Sevilla Este',
          caption:
            'Sede Urban Hero Sevilla Este (/urban-hero-sevilla-este/) — [Captura real pendiente].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Sede Sevilla Este',
        },
        {
          id: 'uh-mobile-1',
          src: '',
          width: 640,
          height: 1138,
          alt: 'Espacio reservado para captura móvil de Urban Hero Training Center',
          caption: 'Vista móvil multisede — [Captura vertical real pendiente].',
          device: 'mobile',
          isPlaceholder: true,
          placeholderSpec: 'WebP 640×1138 · Móvil',
        },
      ],
      desktopPreview: {
        id: 'uh-desktop-cover',
        src: '',
        width: 1200,
        height: 800,
        alt: 'Espacio reservado para vista de escritorio de Urban Hero Training Center',
        caption: 'Landing principal y estructura multisede — [Captura real pendiente].',
        device: 'desktop',
        isPlaceholder: true,
        placeholderSpec: 'WebP 1200×800 · Landing + 2 sedes',
      },
      mobilePreview: {
        id: 'uh-mobile-cover',
        src: '',
        width: 640,
        height: 1138,
        alt: 'Espacio reservado para vista móvil de Urban Hero Training Center',
        caption: 'Captura móvil — [Pendiente de añadir].',
        device: 'mobile',
        isPlaceholder: true,
        placeholderSpec: 'WebP 640×1138 · Móvil',
      },
      pendingChecklist: [
        'Capturas reales de la landing principal y de las páginas /urban-hero-el-pino/ y /urban-hero-sevilla-este/.',
        'Dominio/URL pública verificada de cada página (sin inventar enlaces).',
        'Datos independientes por sede: servicios, horarios, equipo, tarifas y contacto.',
        'Tecnologías empleadas, año, alcance exacto y confirmación de autoría / permiso de publicación.',
      ],
      fallbackTone: 'tone-websites',
      technicalNotes: [
        'Proyecto único multisede: la información de El Pino y Sevilla Este se mantiene separada y pendiente.',
        'No se atribuye propiedad exclusiva a la nueva agencia sin confirmación.',
      ],
    },
  ],
  en: [
    {
      id: 'bar-solis',
      portfolioCategory: 'hospitality',
      serviceCategoryKey: 'websites',
      categoryLabel: 'Restaurants & Hospitality',
      title: 'Bar Solís',
      authorship: 'pending',
      authorshipLabel: 'Authorship pending confirmation',
      authorshipNote:
        '[Pending confirmation on whether this is independent or collaborative work; not exclusively attributed to the new agency until verified].',
      yearOrStatus: '[Year pending]',
      featured: true,
      idealFor: 'Restaurants, bars, and hospitality venues.',
      summary:
        'Existing restaurant website example. [Detailed description pending addition].',
      purpose:
        'Make restaurant information clear and easy to browse on mobile and desktop. [Specific client goals — pending confirmation].',
      workPerformed:
        '[Exact work performed pending documentation: structure, menu display, responsive design, contact or booking setup as actually delivered].',
      approach:
        '[Technical approach and design choices — pending documentation from the live project].',
      servicesInvolved: ['Restaurant website', '[Additional services — pending]'],
      technologies: ['[Technologies used — pending confirmation]'],
      deliverables: [
        '[Restaurant website — exact scope pending]',
        '[Real desktop and mobile screenshots — pending]',
      ],
      gallery: [
        {
          id: 'bar-solis-desktop-1',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Reserved placeholder for a desktop screenshot of the Bar Solís website',
          caption: 'Bar Solís desktop view — [Real screenshot pending].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Desktop',
        },
        {
          id: 'bar-solis-mobile-1',
          src: '',
          width: 640,
          height: 1138,
          alt: 'Reserved placeholder for a mobile screenshot of the Bar Solís website',
          caption: 'Bar Solís mobile view — [Real portrait screenshot pending].',
          device: 'mobile',
          isPlaceholder: true,
          placeholderSpec: 'WebP 640×1138 · Mobile',
        },
      ],
      desktopPreview: {
        id: 'bar-solis-desktop-cover',
        src: '',
        width: 1200,
        height: 800,
        alt: 'Reserved placeholder for Bar Solís desktop preview',
        caption: 'Bar Solís desktop screenshot — [Pending addition].',
        device: 'desktop',
        isPlaceholder: true,
        placeholderSpec: 'WebP 1200×800 · Desktop',
      },
      mobilePreview: {
        id: 'bar-solis-mobile-cover',
        src: '',
        width: 640,
        height: 1138,
        alt: 'Reserved placeholder for Bar Solís mobile preview',
        caption: 'Bar Solís mobile screenshot — [Pending addition].',
        device: 'mobile',
        isPlaceholder: true,
        placeholderSpec: 'WebP 640×1138 · Mobile',
      },
      pendingChecklist: [
        'Real desktop and mobile screenshots (none bundled in this repository yet).',
        'Published website or demo link (liveUrl / demoUrl).',
        'Year delivered, real summary, technologies, and work performed.',
        'Authorship confirmation (independent or collaborative) and publication permission.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.websites,
      technicalNotes: [
        'Reserved entry with explicitly marked pending data; zero fabricated screenshots or metrics.',
        'No exclusive ownership attributed to the new agency without confirmation.',
      ],
    },
    {
      id: 'psychology-consultation-site',
      portfolioCategory: 'practices',
      serviceCategoryKey: 'websites',
      categoryLabel: 'Practices & Professionals',
      title: 'Psychology / Consultation Website [Name pending]',
      authorship: 'pending',
      authorshipLabel: 'Authorship pending confirmation',
      authorshipNote:
        '[Pending confirmation on whether this is independent or collaborative work; not exclusively attributed to the new agency until verified].',
      yearOrStatus: '[Year pending]',
      featured: true,
      idealFor: 'Psychology practices, clinics, and independent professionals.',
      summary:
        'Previously developed website for a psychology/consultation practice. [Public name, summary, and screenshots pending].',
      purpose:
        'Present consultation services clearly and support calm, straightforward enquiries. [Specific goals — pending confirmation].',
      workPerformed:
        '[Exact scope pending documentation: information structure, visual layout, accessibility, contact or appointment flow as actually built].',
      approach:
        '[Technical approach and content choices — pending addition from the real site].',
      servicesInvolved: ['Professional practice website', '[Additional services — pending]'],
      technologies: ['[Technologies used — pending confirmation]'],
      deliverables: [
        '[Consultation practice website — exact scope pending]',
        '[Real desktop and mobile screenshots — pending]',
      ],
      gallery: [
        {
          id: 'psych-desktop-1',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Reserved placeholder for a desktop screenshot of the psychology and consultation website',
          caption: 'Desktop primary view — [Real screenshot pending].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Desktop',
        },
        {
          id: 'psych-mobile-1',
          src: '',
          width: 640,
          height: 1138,
          alt: 'Reserved placeholder for a mobile screenshot of the psychology and consultation website',
          caption: 'Mobile consultation view — [Real portrait screenshot pending].',
          device: 'mobile',
          isPlaceholder: true,
          placeholderSpec: 'WebP 640×1138 · Mobile',
        },
      ],
      desktopPreview: {
        id: 'psych-desktop-cover',
        src: '',
        width: 1200,
        height: 800,
        alt: 'Reserved placeholder for psychology and consultation desktop preview',
        caption: 'Desktop screenshot — [Pending addition].',
        device: 'desktop',
        isPlaceholder: true,
        placeholderSpec: 'WebP 1200×800 · Desktop',
      },
      mobilePreview: {
        id: 'psych-mobile-cover',
        src: '',
        width: 640,
        height: 1138,
        alt: 'Reserved placeholder for psychology and consultation mobile preview',
        caption: 'Mobile screenshot — [Pending addition].',
        device: 'mobile',
        isPlaceholder: true,
        placeholderSpec: 'WebP 640×1138 · Mobile',
      },
      pendingChecklist: [
        'Authorized public name of the practice or practitioner.',
        'Real desktop and mobile screenshots.',
        'Live URL (if applicable), technologies, and exact deliverables.',
        'Authorship confirmation (independent or collaborative) and display permission.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.maintenance,
      technicalNotes: [
        'No practice name, location, or sensitive details are published without authorization.',
        'No exclusive ownership attributed to the new agency without confirmation.',
      ],
    },
    {
      id: 'tarot-astrology-proverbs',
      portfolioCategory: 'own-solutions',
      serviceCategoryKey: 'applications',
      categoryLabel: 'Own Projects & Custom Solutions',
      title: 'Themed Website: Tarot, Astrology & Proverbs',
      authorship: 'pending',
      authorshipLabel: 'Authorship & status pending',
      authorshipNote:
        '[Example of a possible custom solution the agency can develop. Not presented as a named client brand or a confirmed agency-owned commercial project; authorship and status remain pending confirmation].',
      yearOrStatus: '[Status pending]',
      featured: true,
      idealFor: 'Editorial or themed projects requiring a tailored digital structure.',
      summary:
        'Example of a possible custom solution focused on tarot, astrology, and proverbs content. No brand or commercial name is displayed.',
      purpose:
        'Illustrate how a dedicated themed website bringing together tarot, astrology, and proverbs content could be structured as a custom build. [Specific scope — pending].',
      workPerformed:
        '[No work attributed or features confirmed until it is decided whether to document a real build or a conceptual example].',
      approach:
        '[Technical architecture, content structure, and custom logic — pending definition].',
      servicesInvolved: ['Custom digital solution', '[Additional services — pending]'],
      technologies: ['[Technologies — pending confirmation]'],
      deliverables: [
        '[Themed website: tarot, astrology & proverbs — scope pending]',
        '[Real desktop and mobile screenshots — pending]',
      ],
      gallery: [
        {
          id: 'tarot-desktop-1',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Reserved placeholder for a desktop screenshot of the themed tarot, astrology, and proverbs website',
          caption: 'Desktop primary view — [Real screenshot pending].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Desktop',
        },
        {
          id: 'tarot-mobile-1',
          src: '',
          width: 640,
          height: 1138,
          alt: 'Reserved placeholder for a mobile screenshot of the themed tarot, astrology, and proverbs website',
          caption: 'Mobile view — [Real portrait screenshot pending].',
          device: 'mobile',
          isPlaceholder: true,
          placeholderSpec: 'WebP 640×1138 · Mobile',
        },
      ],
      desktopPreview: {
        id: 'tarot-desktop-cover',
        src: '',
        width: 1200,
        height: 800,
        alt: 'Reserved placeholder for desktop preview of the themed tarot, astrology, and proverbs website',
        caption: 'Desktop screenshot — [Pending addition].',
        device: 'desktop',
        isPlaceholder: true,
        placeholderSpec: 'WebP 1200×800 · Desktop',
      },
      mobilePreview: {
        id: 'tarot-mobile-cover',
        src: '',
        width: 640,
        height: 1138,
        alt: 'Reserved placeholder for mobile preview of the themed tarot, astrology, and proverbs website',
        caption: 'Mobile screenshot — [Pending addition].',
        device: 'mobile',
        isPlaceholder: true,
        placeholderSpec: 'WebP 640×1138 · Mobile',
      },
      pendingChecklist: [
        'Confirm project status and authorship (independent, collaborative, or concept) without displaying a brand name.',
        'Real desktop and mobile screenshots (none bundled in this repository yet).',
        'Demo or public URL, only if applicable and authorized.',
        'Confirmed functional summary, technologies, and services involved.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.seo,
      technicalNotes: [
        'Displayed solely by project type, with no brand or commercial name.',
        'Authorship and status pending; not attributed as a confirmed agency-owned commercial project.',
      ],
    },
    {
      id: 'rosana-photo-album',
      portfolioCategory: 'applications',
      serviceCategoryKey: 'applications',
      categoryLabel: 'Applications',
      title: 'Rosana Photographic Album',
      authorship: 'pending',
      authorshipLabel: 'Authorship pending confirmation',
      authorshipNote:
        '[Pending confirmation on whether this is independent or collaborative work; not exclusively attributed to the new agency until verified].',
      yearOrStatus: '[Year pending]',
      featured: true,
      idealFor: 'Private or public galleries, interactive albums, and visual web applications.',
      summary:
        'Custom photographic album application example. [Functional description, screenshots, and link pending].',
      purpose:
        'Organize and present a photographic album inside a dedicated web application. [Specific goals and details — pending].',
      workPerformed:
        '[Exact scope pending documentation: gallery navigation, storage/upload, privacy, or mobile interaction as actually built].',
      approach:
        '[Technical architecture and interface decisions — pending documentation].',
      servicesInvolved: ['Custom web application', '[Additional services — pending]'],
      technologies: ['[Technologies used — pending confirmation]'],
      deliverables: [
        '[Photographic album application — exact scope pending]',
        '[Real desktop and mobile screenshots — pending]',
      ],
      gallery: [
        {
          id: 'rosana-desktop-1',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Reserved placeholder for a desktop screenshot of the Rosana photographic album application',
          caption: 'Desktop application view — [Real screenshot pending].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Desktop',
        },
        {
          id: 'rosana-mobile-1',
          src: '',
          width: 640,
          height: 1138,
          alt: 'Reserved placeholder for a mobile screenshot of the Rosana photographic album application',
          caption: 'Mobile album view — [Real portrait screenshot pending].',
          device: 'mobile',
          isPlaceholder: true,
          placeholderSpec: 'WebP 640×1138 · Mobile',
        },
      ],
      desktopPreview: {
        id: 'rosana-desktop-cover',
        src: '',
        width: 1200,
        height: 800,
        alt: 'Reserved placeholder for Rosana photographic album desktop preview',
        caption: 'Desktop screenshot — [Pending addition].',
        device: 'desktop',
        isPlaceholder: true,
        placeholderSpec: 'WebP 1200×800 · Desktop',
      },
      mobilePreview: {
        id: 'rosana-mobile-cover',
        src: '',
        width: 640,
        height: 1138,
        alt: 'Reserved placeholder for Rosana photographic album mobile preview',
        caption: 'Mobile screenshot — [Pending addition].',
        device: 'mobile',
        isPlaceholder: true,
        placeholderSpec: 'WebP 640×1138 · Mobile',
      },
      pendingChecklist: [
        'Authorized real desktop and mobile screenshots (no fabricated personal photos).',
        'Demo or public URL (if applicable).',
        'Summary of features, technologies, and work performed.',
        'Authorship confirmation (independent or collaborative) and display permission.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.applications,
      technicalNotes: [
        'No private photographs or fabricated album captures are included.',
        'No exclusive ownership attributed to the new agency without confirmation.',
      ],
    },
    {
      id: 'urban-hero-training-center',
      portfolioCategory: 'fitness',
      serviceCategoryKey: 'websites',
      categoryLabel: 'Gyms & Sports Centres',
      title: 'Urban Hero Training Center',
      authorship: 'pending',
      authorshipLabel: 'Authorship pending confirmation',
      authorshipNote:
        '[Pending confirmation on whether this is independent or collaborative work; not exclusively attributed to the new agency until verified].',
      yearOrStatus: '[Year pending]',
      featured: true,
      idealFor:
        'Gyms, sports centres, and multi-location businesses needing dedicated pages per venue.',
      summary:
        'Multi-location website example pairing a central landing page with dedicated location pages for El Pino and Sevilla Este.',
      purpose:
        'Introduce the overall business from one main landing page and direct each visitor to the right venue without mixing location details.',
      workPerformed:
        '[Exact scope pending documentation: central landing page, dedicated location pages (/urban-hero-el-pino/ and /urban-hero-sevilla-este/), navigation, and responsive layout as actually built].',
      approach:
        'Multi-location architecture keeping each venue’s services, schedules, staff, pricing, and contact details completely distinct.',
      servicesInvolved: [
        'Multi-location sports centre website',
        '[Additional services — pending]',
      ],
      technologies: ['[Technologies used — pending confirmation]'],
      deliverables: [
        'Main landing page: Urban Hero Training Center',
        'Dedicated location page: /urban-hero-el-pino/',
        'Dedicated location page: /urban-hero-sevilla-este/',
        '[Real desktop and mobile screenshots — pending]',
      ],
      locations: [
        {
          id: 'uh-hub',
          name: 'Urban Hero Training Center',
          pathOrUrl: '[Root URL / main landing page — pending]',
          role: 'hub',
          roleLabel: 'Main landing page',
          summary:
            'Introduces the overall business and routes visitors directly to each individual location.',
          pendingDetails: [
            'Confirmed public URL and main landing page screenshots: [Pending].',
          ],
        },
        {
          id: 'uh-el-pino',
          name: 'Urban Hero El Pino',
          pathOrUrl: '/urban-hero-el-pino/',
          role: 'location',
          roleLabel: 'Location page',
          summary:
            'Dedicated page solely for the El Pino location, kept separate from other venues.',
          pendingDetails: [
            'Services, schedules, staff, prices, and contact details for El Pino: [Pending separate confirmation].',
          ],
        },
        {
          id: 'uh-sevilla-este',
          name: 'Urban Hero Sevilla Este',
          pathOrUrl: '/urban-hero-sevilla-este/',
          role: 'location',
          roleLabel: 'Location page',
          summary:
            'Dedicated page solely for the Sevilla Este location, kept separate from other venues.',
          pendingDetails: [
            'Services, schedules, staff, prices, and contact details for Sevilla Este: [Pending separate confirmation].',
          ],
        },
      ],
      gallery: [
        {
          id: 'uh-hub-desktop',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Reserved placeholder for desktop screenshot of the Urban Hero Training Center main landing page',
          caption: 'Main landing page Urban Hero Training Center — [Real screenshot pending].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Main landing page',
        },
        {
          id: 'uh-el-pino-desktop',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Reserved placeholder for desktop screenshot of Urban Hero El Pino',
          caption: 'Urban Hero El Pino (/urban-hero-el-pino/) — [Real screenshot pending].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · El Pino location',
        },
        {
          id: 'uh-sevilla-este-desktop',
          src: '',
          width: 1200,
          height: 800,
          alt: 'Reserved placeholder for desktop screenshot of Urban Hero Sevilla Este',
          caption:
            'Urban Hero Sevilla Este (/urban-hero-sevilla-este/) — [Real screenshot pending].',
          device: 'desktop',
          isPlaceholder: true,
          placeholderSpec: 'WebP 1200×800 · Sevilla Este location',
        },
        {
          id: 'uh-mobile-1',
          src: '',
          width: 640,
          height: 1138,
          alt: 'Reserved placeholder for mobile screenshot of Urban Hero Training Center',
          caption: 'Multi-location mobile view — [Real portrait screenshot pending].',
          device: 'mobile',
          isPlaceholder: true,
          placeholderSpec: 'WebP 640×1138 · Mobile',
        },
      ],
      desktopPreview: {
        id: 'uh-desktop-cover',
        src: '',
        width: 1200,
        height: 800,
        alt: 'Reserved placeholder for desktop preview of Urban Hero Training Center',
        caption: 'Main landing page and multi-location structure — [Real screenshot pending].',
        device: 'desktop',
        isPlaceholder: true,
        placeholderSpec: 'WebP 1200×800 · Landing + 2 locations',
      },
      mobilePreview: {
        id: 'uh-mobile-cover',
        src: '',
        width: 640,
        height: 1138,
        alt: 'Reserved placeholder for mobile preview of Urban Hero Training Center',
        caption: 'Mobile screenshot — [Pending addition].',
        device: 'mobile',
        isPlaceholder: true,
        placeholderSpec: 'WebP 640×1138 · Mobile',
      },
      pendingChecklist: [
        'Real screenshots of the main landing page, /urban-hero-el-pino/, and /urban-hero-sevilla-este/.',
        'Verified public domain/URL for each page (no invented links).',
        'Separate venue data: services, schedules, staff, prices, and contact info.',
        'Technologies used, year, exact scope, and authorship / publication confirmation.',
      ],
      fallbackTone: 'tone-websites',
      technicalNotes: [
        'Single multi-location project: El Pino and Sevilla Este information stays separate and pending.',
        'No exclusive ownership attributed to the new agency without confirmation.',
      ],
    },
  ],
};

/**
 * Existing editorial concept visuals bundled inside `/src/assets/images/`.
 * Kept clearly separated from named projects so zero existing assets are lost
 * and service detail pages keep their matching visual reference.
 */
export const REFERENCE_CONCEPT_PROJECTS: Record<Locale, PortfolioProject[]> = {
  'es-ES': [
    {
      id: 'business-website-concept',
      portfolioCategory: 'concept',
      serviceCategoryKey: 'websites',
      categoryLabel: 'Webs para empresas',
      title: 'Sitio web corporativo orientado a contacto',
      authorship: 'concept',
      authorshipLabel: 'Concepto de muestra',
      authorshipNote: 'Pieza conceptual de referencia incluida en la base actual del sitio.',
      yearOrStatus: '[Concepto de muestra]',
      idealFor: 'Empresas que necesitan explicar su oferta con claridad y captar consultas.',
      summary:
        'Estructura clara para que cualquier visitante entienda en segundos qué ofrece la empresa y dé el siguiente paso sin fricciones.',
      purpose:
        'Sustituye webs lentas o difíciles de leer en móvil por un recorrido directo hacia el contacto.',
      workPerformed:
        'Modelo conceptual con arquitectura multipágina, jerarquía semántica, diseño adaptable y flujo de consulta accesible.',
      approach:
        'Prioriza propuesta de valor legible, jerarquía de encabezados limpia, diseño mobile-first y carga ligera.',
      servicesInvolved: ['Webs profesionales', 'SEO técnico base'],
      technologies: ['HTML semántico', 'TypeScript', 'React', 'Tailwind CSS'],
      deliverables: [
        'Arquitectura de secciones orientada a conversión',
        'Diseño adaptable de móvil a escritorio',
        'Implementación frontend y metadatos SEO',
        'Formulario accesible con validación clara',
      ],
      gallery: [
        {
          id: 'web-main',
          ...PROJECT_MEDIA.websites,
          alt: 'Concepto de arquitectura web empresarial ilustrado con curvas de aluminio oscuro y paneles de vidrio acanalado con luz indirecta',
          caption: 'Vista principal del concepto · arquitectura corporativa y jerarquía visual.',
          device: 'both',
        },
        {
          id: 'web-seo-detail',
          ...PROJECT_MEDIA.seo,
          alt: 'Ilustración de estructura semántica y datos estructurados de soporte para webs corporativas',
          caption: 'Estructura complementaria · metadatos, canonical y datos estructurados.',
          device: 'desktop',
        },
      ],
      desktopPreview: {
        id: 'web-desktop',
        ...PROJECT_MEDIA.websites,
        alt: 'Vista conceptual de escritorio para sitio web corporativo',
        caption: 'Visual conceptual existente en el repositorio.',
        device: 'desktop',
      },
      mobilePreview: {
        id: 'web-mobile',
        ...PROJECT_MEDIA.websites,
        alt: 'Encuadre móvil conceptual para sitio web corporativo',
        caption: 'Encuadre conceptual móvil (sin captura vertical real).',
        device: 'mobile',
      },
      pendingChecklist: [
        'Sustituir por capturas de un proyecto real autorizado cuando proceda.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.websites,
      technicalNotes: [
        'Concepto de muestra: no corresponde a un cliente real ni atribuye métricas.',
        'Visual existente en /src/assets/images/.',
      ],
    },
    {
      id: 'custom-application-concept',
      portfolioCategory: 'concept',
      serviceCategoryKey: 'applications',
      categoryLabel: 'Apps a medida',
      title: 'Aplicación web para operativa interna o clientes',
      authorship: 'concept',
      authorshipLabel: 'Concepto de muestra',
      authorshipNote: 'Pieza conceptual de referencia incluida en la base actual del sitio.',
      yearOrStatus: '[Concepto de muestra]',
      idealFor: 'Equipos que dependen de hojas sueltas o herramientas rígidas.',
      summary:
        'Planteamiento modular para convertir un flujo operativo concreto en una herramienta web sencilla y fácil de mantener.',
      purpose:
        'Reducir fricción frente a documentos dispersos o software genérico rígido.',
      workPerformed:
        'Modelo conceptual de pantallas modulares, estados claros y documentación funcional.',
      approach:
        'Define tareas frecuentes primero, componentes reutilizables y navegación accesible por teclado.',
      servicesInvolved: ['Soluciones digitales a medida', 'Diseño de interfaz operativa'],
      technologies: ['TypeScript', 'React', 'Componentes modulares', 'Validación tipada'],
      deliverables: [
        'Definición de pantallas y flujos operativos',
        'Componentes reutilizables y estados claros',
        'Integraciones según el alcance acordado',
        'Documentación funcional para mantenimiento',
      ],
      gallery: [
        {
          id: 'app-main',
          ...PROJECT_MEDIA.applications,
          alt: 'Concepto de aplicación digital a medida representado mediante bloques modulares de grafito y cristal óptico alineados en cuadrícula',
          caption: 'Vista principal del concepto · arquitectura modular de pantallas y componentes.',
          device: 'both',
        },
        {
          id: 'app-ops-detail',
          ...PROJECT_MEDIA.maintenance,
          alt: 'Láminas estables que representan fiabilidad y mantenimiento continuo en aplicaciones web',
          caption: 'Soporte complementario · estabilidad técnica y evolución por fases.',
          device: 'desktop',
        },
      ],
      desktopPreview: {
        id: 'app-desktop',
        ...PROJECT_MEDIA.applications,
        alt: 'Vista conceptual de escritorio para aplicación web a medida',
        caption: 'Visual conceptual existente en el repositorio.',
        device: 'desktop',
      },
      mobilePreview: {
        id: 'app-mobile',
        ...PROJECT_MEDIA.applications,
        alt: 'Encuadre móvil conceptual para aplicación web a medida',
        caption: 'Encuadre conceptual móvil (sin captura vertical real).',
        device: 'mobile',
      },
      pendingChecklist: [
        'Sustituir por un caso real autorizado cuando esté disponible.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.applications,
      technicalNotes: [
        'Concepto de muestra: sin datos de clientes ni rendimiento inventados.',
        'Visual existente en /src/assets/images/.',
      ],
    },
    {
      id: 'maintenance-improvement-concept',
      portfolioCategory: 'concept',
      serviceCategoryKey: 'maintenance',
      categoryLabel: 'Mantenimiento',
      title: 'Revisión, corrección y mejora de web existente',
      authorship: 'concept',
      authorshipLabel: 'Concepto de muestra',
      authorshipNote: 'Pieza conceptual de referencia incluida en la base actual del sitio.',
      yearOrStatus: '[Concepto de muestra]',
      idealFor: 'Negocios con una web publicada que necesita mejoras sin empezar de cero.',
      summary:
        'Plan práctico para corregir fallos, pulir el móvil y actualizar contenidos de manera ordenada.',
      purpose:
        'Recuperar estabilidad, contraste y legibilidad móvil sin asumir una reconstrucción total.',
      workPerformed:
        'Esquema conceptual de auditoría inicial, correcciones prioritarias y revisión técnica.',
      approach:
        'Prioriza mejoras por impacto real: estabilidad, accesibilidad, rendimiento y ajustes SEO básicos.',
      servicesInvolved: ['Mantenimiento y mejora web'],
      technologies: ['Revisión técnica frontend', 'Accesibilidad', 'Optimización de recursos'],
      deliverables: [
        'Auditoría inicial de fallos y prioridades',
        'Correcciones técnicas y visuales dirigidas',
        'Actualizaciones de contenido y estructura',
        'Revisión periódica de rendimiento y enlaces',
      ],
      gallery: [
        {
          id: 'maint-main',
          ...PROJECT_MEDIA.maintenance,
          alt: 'Concepto de mantenimiento y mejora web simbolizado por láminas estables de obsidiana mate y cristal ahumado con luz en el borde',
          caption: 'Vista principal del concepto · estabilidad, contraste y mejora progresiva.',
          device: 'both',
        },
        {
          id: 'maint-web-detail',
          ...PROJECT_MEDIA.websites,
          alt: 'Vista de arquitectura web limpia como objetivo tras correcciones de mantenimiento',
          caption: 'Resultado objetivo · legibilidad consistente en escritorio y móvil.',
          device: 'desktop',
        },
      ],
      desktopPreview: {
        id: 'maint-desktop',
        ...PROJECT_MEDIA.maintenance,
        alt: 'Vista conceptual de escritorio para plan de mantenimiento web',
        caption: 'Visual conceptual existente en el repositorio.',
        device: 'desktop',
      },
      mobilePreview: {
        id: 'maint-mobile',
        ...PROJECT_MEDIA.maintenance,
        alt: 'Encuadre móvil conceptual para plan de mantenimiento web',
        caption: 'Encuadre conceptual móvil (sin captura vertical real).',
        device: 'mobile',
      },
      pendingChecklist: [
        'Actualizar con casos reales documentados cuando corresponda.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.maintenance,
      technicalNotes: [
        'Concepto de muestra: no promete plazos de respuesta ni SLA no acordados.',
        'Visual existente en /src/assets/images/.',
      ],
    },
    {
      id: 'seo-aeo-architecture-concept',
      portfolioCategory: 'concept',
      serviceCategoryKey: 'seo',
      categoryLabel: 'SEO y AEO',
      title: 'Base técnica SEO y AEO bilingüe',
      authorship: 'concept',
      authorshipLabel: 'Concepto de muestra',
      authorshipNote: 'Pieza conceptual de referencia incluida en la base actual del sitio.',
      yearOrStatus: '[Concepto de muestra]',
      idealFor: 'Empresas que buscan claridad técnica en buscadores y sistemas de IA.',
      summary:
        'Arquitectura semántica, metadatos bilingües y Schema.org validable para ayudar a interpretar tus servicios.',
      purpose:
        'Ordenar encabezados, URLs bilingües y datos estructurados fieles al contenido visible.',
      workPerformed:
        'Esquema conceptual con URLs independientes ES/EN, canonical/hreflang recíprocos y JSON-LD honesto.',
      approach:
        'Combina higiene técnica con respuestas claras a dudas reales.',
      servicesInvolved: ['SEO y AEO', 'Arquitectura bilingüe'],
      technologies: ['Schema.org JSON-LD', 'HTML semántico', 'Sitemap XML', 'hreflang'],
      deliverables: [
        'Metadatos SEO, canonical y hreflang',
        'Grafo Schema.org (Organization, Service, FAQPage)',
        'Estructura de encabezados y enlaces internos',
        'Redacción clara y preguntas frecuentes útiles',
      ],
      gallery: [
        {
          id: 'seo-main',
          ...PROJECT_MEDIA.seo,
          alt: 'Concepto de estructura SEO y AEO representado por prismas ópticos oscuros que dividen un haz de luz en bandas azul y violeta',
          caption: 'Vista principal del concepto · estructura semántica y claridad para buscadores e IA.',
          device: 'both',
        },
        {
          id: 'seo-app-detail',
          ...PROJECT_MEDIA.applications,
          alt: 'Representación modular de esquemas de datos estructurados y enlaces internos',
          caption: 'Esquema complementario · módulos JSON-LD alineados con el contenido visible.',
          device: 'desktop',
        },
      ],
      desktopPreview: {
        id: 'seo-desktop',
        ...PROJECT_MEDIA.seo,
        alt: 'Vista conceptual de escritorio para arquitectura SEO y AEO',
        caption: 'Visual conceptual existente en el repositorio.',
        device: 'desktop',
      },
      mobilePreview: {
        id: 'seo-mobile',
        ...PROJECT_MEDIA.seo,
        alt: 'Encuadre móvil conceptual para arquitectura SEO y AEO',
        caption: 'Encuadre conceptual móvil (sin captura vertical real).',
        device: 'mobile',
      },
      pendingChecklist: [
        'Sustituir por auditoría real autorizada cuando proceda.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.seo,
      technicalNotes: [
        'Concepto de muestra: no promete posiciones específicas ni recomendaciones automáticas de IA.',
        'Visual existente en /src/assets/images/.',
      ],
    },
  ],
  en: [
    {
      id: 'business-website-concept',
      portfolioCategory: 'concept',
      serviceCategoryKey: 'websites',
      categoryLabel: 'Business Websites',
      title: 'Enquiry-Focused Business Website',
      authorship: 'concept',
      authorshipLabel: 'Concept sample',
      authorshipNote: 'Reference concept visual bundled inside the current repository.',
      yearOrStatus: '[Concept sample]',
      idealFor: 'Businesses that need to explain their value clearly and earn qualified leads.',
      summary:
        'Clear structure helping any visitor grasp what a business offers in seconds and move naturally toward an enquiry.',
      purpose:
        'Replaces slow or mobile-unfriendly websites with a focused path to contact.',
      workPerformed:
        'Conceptual model defining multipage structure, semantic hierarchy, responsive layout, and accessible contact flow.',
      approach:
        'Prioritizes legible value proposition, clean heading hierarchy, mobile-first layout, and lean assets.',
      servicesInvolved: ['Business Websites', 'Foundational Technical SEO'],
      technologies: ['Semantic HTML', 'TypeScript', 'React', 'Tailwind CSS'],
      deliverables: [
        'Conversion-oriented section structure',
        'Responsive mobile-to-desktop design',
        'Frontend build and SEO metadata',
        'Accessible, validated enquiry flow',
      ],
      gallery: [
        {
          id: 'web-main',
          ...PROJECT_MEDIA.websites,
          alt: 'Concept visual for a business website architecture featuring curved dark anodized aluminum and ribbed smoked glass with warm indirect lighting',
          caption: 'Primary concept view · corporate architecture and visual hierarchy.',
          device: 'both',
        },
        {
          id: 'web-seo-detail',
          ...PROJECT_MEDIA.seo,
          alt: 'Visual representing semantic structure and supporting structured data for business websites',
          caption: 'Supporting structure · metadata, canonicals, and structured data.',
          device: 'desktop',
        },
      ],
      desktopPreview: {
        id: 'web-desktop',
        ...PROJECT_MEDIA.websites,
        alt: 'Desktop concept visual for a business website',
        caption: 'Existing concept visual bundled in this repository.',
        device: 'desktop',
      },
      mobilePreview: {
        id: 'web-mobile',
        ...PROJECT_MEDIA.websites,
        alt: 'Mobile concept framing for a business website',
        caption: 'Concept mobile framing (no portrait capture yet).',
        device: 'mobile',
      },
      pendingChecklist: [
        'Replace with authorized real client captures when available.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.websites,
      technicalNotes: [
        'Concept sample: does not represent a real client or invented metrics.',
        'Existing visual inside /src/assets/images/.',
      ],
    },
    {
      id: 'custom-application-concept',
      portfolioCategory: 'concept',
      serviceCategoryKey: 'applications',
      categoryLabel: 'Custom Apps',
      title: 'Custom Web App for Operations or Clients',
      authorship: 'concept',
      authorshipLabel: 'Concept sample',
      authorshipNote: 'Reference concept visual bundled inside the current repository.',
      yearOrStatus: '[Concept sample]',
      idealFor: 'Teams relying on scattered spreadsheets or rigid generic tools.',
      summary:
        'Modular blueprint turning a concrete business workflow into a clean, maintainable web tool.',
      purpose:
        'Reduce friction from juggling scattered documents or rigid off-the-shelf software.',
      workPerformed:
        'Conceptual blueprint covering modular screens, clear state handling, and handover documentation.',
      approach:
        'Maps daily tasks first, then reusable components and accessible keyboard interaction.',
      servicesInvolved: ['Custom Digital Solutions', 'Operational UI Design'],
      technologies: ['TypeScript', 'React', 'Modular components', 'Typed validation'],
      deliverables: [
        'Screen structure and user workflows',
        'Reusable component architecture',
        'Integrations scoped to project needs',
        'Maintainable documentation notes',
      ],
      gallery: [
        {
          id: 'app-main',
          ...PROJECT_MEDIA.applications,
          alt: 'Concept visual for a custom web application showing modular milled graphite blocks and dark optical glass tiles in an ordered grid',
          caption: 'Primary concept view · modular screens and reusable components.',
          device: 'both',
        },
        {
          id: 'app-ops-detail',
          ...PROJECT_MEDIA.maintenance,
          alt: 'Stable layered surfaces symbolizing reliability and ongoing web app maintenance',
          caption: 'Supporting view · technical stability and phased iteration.',
          device: 'desktop',
        },
      ],
      desktopPreview: {
        id: 'app-desktop',
        ...PROJECT_MEDIA.applications,
        alt: 'Desktop concept visual for a custom web application',
        caption: 'Existing concept visual bundled in this repository.',
        device: 'desktop',
      },
      mobilePreview: {
        id: 'app-mobile',
        ...PROJECT_MEDIA.applications,
        alt: 'Mobile concept framing for a custom web application',
        caption: 'Concept mobile framing (no portrait capture yet).',
        device: 'mobile',
      },
      pendingChecklist: [
        'Replace with an approved custom software case study when available.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.applications,
      technicalNotes: [
        'Concept sample: contains zero fabricated clients or metrics.',
        'Existing visual inside /src/assets/images/.',
      ],
    },
    {
      id: 'maintenance-improvement-concept',
      portfolioCategory: 'concept',
      serviceCategoryKey: 'maintenance',
      categoryLabel: 'Maintenance',
      title: 'Review, Fixes & Improvement for Existing Sites',
      authorship: 'concept',
      authorshipLabel: 'Concept sample',
      authorshipNote: 'Reference concept visual bundled inside the current repository.',
      yearOrStatus: '[Concept sample]',
      idealFor: 'Businesses with a live website that needs steady fixes without a full rebuild.',
      summary:
        'Practical roadmap to fix glitches, sharpen mobile layout, and refresh content cleanly.',
      purpose:
        'Restore stability, contrast, and mobile readability without a full rebuild.',
      workPerformed:
        'Conceptual plan outlining an issue audit, prioritized fixes, and technical reviews.',
      approach:
        'Prioritizes impact: reliability, accessibility, speed, and basic SEO housekeeping.',
      servicesInvolved: ['Website Maintenance & Improvements'],
      technologies: ['Frontend technical audit', 'Accessibility checks', 'Asset tuning'],
      deliverables: [
        'Initial issue and priority review',
        'Targeted technical and visual fixes',
        'Content and layout updates',
        'Ongoing speed and link checks',
      ],
      gallery: [
        {
          id: 'maint-main',
          ...PROJECT_MEDIA.maintenance,
          alt: 'Concept visual for website maintenance and improvement showing stable matte obsidian slabs and smoked glass planes with subtle blue edge light',
          caption: 'Primary concept view · stability, contrast, and progressive improvement.',
          device: 'both',
        },
        {
          id: 'maint-web-detail',
          ...PROJECT_MEDIA.websites,
          alt: 'Clean web architecture visual representing the goal after maintenance polish',
          caption: 'Target outcome · consistent readability on desktop and mobile.',
          device: 'desktop',
        },
      ],
      desktopPreview: {
        id: 'maint-desktop',
        ...PROJECT_MEDIA.maintenance,
        alt: 'Desktop concept visual for website maintenance plan',
        caption: 'Existing concept visual bundled in this repository.',
        device: 'desktop',
      },
      mobilePreview: {
        id: 'maint-mobile',
        ...PROJECT_MEDIA.maintenance,
        alt: 'Mobile concept framing for website maintenance plan',
        caption: 'Concept mobile framing (no portrait capture yet).',
        device: 'mobile',
      },
      pendingChecklist: [
        'Update with authorized real maintenance documentation when available.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.maintenance,
      technicalNotes: [
        'Concept sample: does not promise unconfirmed response SLAs.',
        'Existing visual inside /src/assets/images/.',
      ],
    },
    {
      id: 'seo-aeo-architecture-concept',
      portfolioCategory: 'concept',
      serviceCategoryKey: 'seo',
      categoryLabel: 'SEO & AEO',
      title: 'Bilingual Technical SEO & AEO Foundation',
      authorship: 'concept',
      authorshipLabel: 'Concept sample',
      authorshipNote: 'Reference concept visual bundled inside the current repository.',
      yearOrStatus: '[Concept sample]',
      idealFor: 'Businesses seeking honest technical clarity across search engines and AI tools.',
      summary:
        'Semantic markup, bilingual metadata, and valid Schema.org data that help machines interpret your services clearly.',
      purpose:
        'Align heading hierarchies, bilingual URLs, and truthful JSON-LD with visible copy.',
      workPerformed:
        'Conceptual blueprint with separate ES/EN URLs, reciprocal canonical/hreflang, and valid Schema.org.',
      approach:
        'Pairs technical hygiene with clear direct answers to real user questions.',
      servicesInvolved: ['SEO & AEO Services', 'Bilingual Architecture'],
      technologies: ['Schema.org JSON-LD', 'Semantic HTML', 'XML Sitemap', 'hreflang'],
      deliverables: [
        'SEO metadata, canonical, and hreflang',
        'Schema.org graph (Organization, Service, FAQPage)',
        'Heading hierarchy and internal links',
        'Clear direct copy and useful FAQs',
      ],
      gallery: [
        {
          id: 'seo-main',
          ...PROJECT_MEDIA.seo,
          alt: 'Concept visual for SEO and AEO clarity featuring dark optical glass prisms splitting a warm light beam into soft cobalt blue and violet bands',
          caption: 'Primary concept view · semantic structure and clarity for search and AI.',
          device: 'both',
        },
        {
          id: 'seo-app-detail',
          ...PROJECT_MEDIA.applications,
          alt: 'Modular visual illustrating structured data graphs and internal linking',
          caption: 'Supporting view · JSON-LD graph aligned with visible page copy.',
          device: 'desktop',
        },
      ],
      desktopPreview: {
        id: 'seo-desktop',
        ...PROJECT_MEDIA.seo,
        alt: 'Desktop concept visual for SEO & AEO architecture',
        caption: 'Existing concept visual bundled in this repository.',
        device: 'desktop',
      },
      mobilePreview: {
        id: 'seo-mobile',
        ...PROJECT_MEDIA.seo,
        alt: 'Mobile concept framing for SEO & AEO architecture',
        caption: 'Concept mobile framing (no portrait capture yet).',
        device: 'mobile',
      },
      pendingChecklist: [
        'Replace with real audit documentation when authorized.',
      ],
      fallbackTone: MEDIA_FALLBACK_TONES.seo,
      technicalNotes: [
        'Concept sample: makes no promises of rankings or automated AI citations.',
        'Existing visual inside /src/assets/images/.',
      ],
    },
  ],
};

export function getPortfolioProjects(locale: Locale): PortfolioProject[] {
  return PORTFOLIO_PROJECTS[locale];
}

export function getReferenceConcepts(locale: Locale): PortfolioProject[] {
  return REFERENCE_CONCEPT_PROJECTS[locale];
}

export function getFeaturedProjects(locale: Locale): PortfolioProject[] {
  return PORTFOLIO_PROJECTS[locale].filter((project) => project.featured);
}

export function getProjectsByCategory(
  locale: Locale,
  category: PortfolioCategoryKey,
): PortfolioProject[] {
  return PORTFOLIO_PROJECTS[locale].filter(
    (project) => project.portfolioCategory === category,
  );
}

export function findPortfolioProject(
  locale: Locale,
  projectId: string | null,
): PortfolioProject | null {
  if (!projectId) return null;
  return (
    PORTFOLIO_PROJECTS[locale].find((project) => project.id === projectId) ??
    REFERENCE_CONCEPT_PROJECTS[locale].find((project) => project.id === projectId) ??
    null
  );
}
