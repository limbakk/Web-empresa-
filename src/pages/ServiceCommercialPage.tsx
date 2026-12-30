import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  Bot,
  Braces,
  Calendar,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clapperboard,
  Clock,
  Code2,
  Compass,
  Database,
  FileText,
  Globe,
  Image as ImageIcon,
  Layers,
  MapPin,
  Megaphone,
  MessageSquare,
  Package,
  Palette,
  Printer,
  Search,
  Send,
  Server,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Star,
  Users,
  Utensils,
  Video,
  Workflow,
  Wrench,
  Zap,
} from 'lucide-react';
import {type ComponentType, useState} from 'react';
import {AppLink} from '../components/AppLink';
import {CtaBand} from '../components/CtaBand';
import {PageHeader} from '../components/PageHeader';
import {PricingPreviewSection} from '../components/PricingPreviewSection';
import {ProjectMediaFrame} from '../components/ProjectMediaFrame';
import {Reveal} from '../components/Reveal';
import {SeoAeoSection} from '../components/SeoAeoSection';
import {useLanguage} from '../context/LanguageContext';
import {
  findPortfolioProject,
  PORTFOLIO_UI_COPY,
  type PortfolioProject,
} from '../data/projectsData';
import {type CategoryKey, ROUTE_SEO_MANIFEST, SERVICE_ROUTE_BY_KEY} from '../data/routes';
import {
  type FeatureIconKey,
  SERVICE_PAGES_DATA,
} from '../data/servicePagesData';

interface ServiceCommercialPageProps {
  scopeKey: CategoryKey;
  onOpenProjectId: (projectId: string) => void;
}

const FEATURE_ICON_MAP: Record<FeatureIconKey, ComponentType<{className?: string; 'aria-hidden'?: boolean}>> = {
  smartphone: Smartphone,
  code: Code2,
  accessibility: Accessibility,
  compass: Compass,
  layers: Layers,
  shield: ShieldCheck,
  workflow: Workflow,
  database: Database,
  users: Users,
  fileText: FileText,
  wrench: Wrench,
  server: Server,
  zap: Zap,
  checkCircle: CheckCircle2,
  search: Search,
  globe: Globe,
  braces: Braces,
  barChart: BarChart3,
  share2: Share2,
  calendar: Calendar,
  mapPin: MapPin,
  star: Star,
  megaphone: Megaphone,
  camera: Camera,
  video: Video,
  clapperboard: Clapperboard,
  image: ImageIcon,
  utensils: Utensils,
  shoppingBag: ShoppingBag,
  palette: Palette,
  package: Package,
  printer: Printer,
  bot: Bot,
  messageSquare: MessageSquare,
  bookOpen: BookOpen,
  clock: Clock,
  send: Send,
};

function hasRealVisual(project: PortfolioProject): boolean {
  return !project.desktopPreview.isPlaceholder && Boolean(project.desktopPreview.src);
}

export function ServiceCommercialPage({
  scopeKey,
  onOpenProjectId,
}: ServiceCommercialPageProps) {
  const {locale, content, pages, getPath, getContactPath} = useLanguage();
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const page = SERVICE_PAGES_DATA[locale][scopeKey];
  const portfolioUi = PORTFOLIO_UI_COPY[locale];

  const referencedProjects = page.visualSection.projectIds
    .map((id) => findPortfolioProject(locale, id))
    .filter((p): p is PortfolioProject => Boolean(p));

  const realVisualProject = referencedProjects.find(hasRealVisual);
  const compactExampleLinks = referencedProjects.filter((p) => !hasRealVisual(p));

  // Strict 1:1 parity with FAQPage JSON-LD structured data (3 core service FAQs per page)
  const coreFaqs = (ROUTE_SEO_MANIFEST[page.routeId][locale].faqItems ?? []).slice(0, 3);

  return (
    <>
      {/* 1. Compact Commercial Hero — single primary CTA near top */}
      <PageHeader
        routeId={page.routeId}
        eyebrow={page.eyebrow}
        title={page.title}
        lead={page.lead}
      >
        <AppLink
          href={getContactPath(scopeKey)}
          className="living-btn group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-sm bg-cta-bg px-6 py-3 text-sm font-medium text-cta-text whitespace-nowrap hover:bg-cta-hover"
        >
          <span>{page.primaryCta}</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </AppLink>

        <span className="text-xs font-medium text-note tabular-nums">
          {page.startingReference}
        </span>
      </PageHeader>

      {/* 2. Key Benefits & Problems Solved — open hairline matrix */}
      <section className="border-t hairline bg-canvas-soft py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <Reveal>
            <h2 className="font-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-semibold tracking-[-0.022em] text-ink">
              {page.needsSection.heading}
            </h2>
          </Reveal>

          <div className="hidden md:grid md:grid-cols-12 md:gap-8 mt-5 pb-2.5 text-[11px] font-medium text-ink-quiet">
            <span className="md:col-span-4" aria-hidden="true" />
            <span className="md:col-span-4">{page.needsSection.needLabel}</span>
            <span className="md:col-span-4 text-accent">{page.needsSection.solutionLabel}</span>
          </div>

          <div className="mt-5 md:mt-0 border-t hairline">
            {page.needsSection.items.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 25}>
                <div className="grid grid-cols-1 gap-2.5 border-b hairline py-4 sm:py-5 md:grid-cols-12 md:gap-8 md:items-baseline">
                  <h3 className="md:col-span-4 font-display text-base font-semibold tracking-[-0.015em] text-ink">
                    {item.title}
                  </h3>
                  <p className="md:col-span-4 text-xs sm:text-sm leading-[1.58] text-ink-muted">
                    <span className="font-medium text-ink-quiet md:hidden">
                      {page.needsSection.needLabel}:{' '}
                    </span>
                    {item.need}
                  </p>
                  <p className="md:col-span-4 text-xs sm:text-sm leading-[1.58] text-ink-soft">
                    <span className="font-medium text-accent md:hidden">
                      {page.needsSection.solutionLabel}:{' '}
                    </span>
                    {item.solution}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Essential Deliverables + Optional Reference Visual / Inline Examples */}
      <section className="border-t hairline bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <Reveal>
            <h2 className="font-display text-[clamp(1.35rem,2.2vw,1.9rem)] font-semibold tracking-[-0.022em] text-ink">
              {page.featuresSection.heading}
            </h2>
          </Reveal>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.featuresSection.items.map((feat, idx) => {
              const Icon = FEATURE_ICON_MAP[feat.icon];
              return (
                <Reveal key={feat.title} delayMs={idx * 25} className="min-w-0">
                  <div className="living-surface flex h-full items-start gap-3 rounded-sm border hairline bg-surface/65 p-4 sm:p-5">
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden={true}
                    />
                    <div className="min-w-0">
                      <h3 className="font-display text-[15px] font-semibold leading-[1.3] text-ink">
                        {feat.title}
                      </h3>
                      <p className="mt-1 text-xs leading-[1.58] text-ink-muted">
                        {feat.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {page.featuresSection.noteLine && (
            <p className="mt-4 max-w-4xl text-xs leading-[1.6] text-ink-quiet">
              {page.featuresSection.noteLine}
            </p>
          )}

          {/* Bespoke illustrative editorial visual for expanded service areas */}
          {page.editorialVisual && (
            <Reveal className="mt-10 border-t hairline pt-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-10">
                <figure className="lg:col-span-5">
                  <div className="media-paper-frame overflow-hidden rounded-sm border">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] bg-surface">
                      <img
                        src={page.editorialVisual.src}
                        alt={page.editorialVisual.alt}
                        width={1200}
                        height={900}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-2 text-[11px] text-ink-quiet">
                    {page.editorialVisual.label}
                  </figcaption>
                </figure>

                <div className="lg:col-span-7 space-y-3">
                  <p className="text-xs font-medium tracking-[0.03em] text-accent">
                    {page.visualSection.eyebrow}
                  </p>
                  <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-ink">
                    {page.editorialVisual.heading}
                  </h3>
                  <p className="max-w-[60ch] text-sm leading-[1.64] text-ink-muted">
                    {page.editorialVisual.caption}
                  </p>
                  {page.editorialVisual.disclosure && (
                    <p className="max-w-[62ch] border-l border-note/40 pl-3.5 text-xs leading-[1.6] text-note/90">
                      {page.editorialVisual.disclosure}
                    </p>
                  )}
                </div>
              </div>
            </Reveal>
          )}

          {/* Genuine bundled sample visual + compact links to related incomplete entries (zero empty frames) */}
          {(realVisualProject || compactExampleLinks.length > 0) && (
            <div className="mt-10 border-t hairline pt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
              {realVisualProject && (
                <div className="lg:col-span-5">
                  <button
                    type="button"
                    onClick={() => onOpenProjectId(realVisualProject.id)}
                    aria-label={content.a11y.openProjectOverview(realVisualProject.title)}
                    className="living-surface group block w-full overflow-hidden rounded-sm border hairline bg-surface/80 p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                  >
                    <div
                      className={`relative aspect-[16/10] w-full overflow-hidden rounded-sm border hairline ${realVisualProject.fallbackTone}`}
                    >
                      <ProjectMediaFrame
                        media={realVisualProject.desktopPreview}
                        fallbackTitle={realVisualProject.title}
                        fallbackTone={realVisualProject.fallbackTone}
                        preserveFullFrame={false}
                        placeholderLabel={realVisualProject.categoryLabel}
                      />
                    </div>
                    <div className="mt-2.5 flex items-center justify-between gap-2 text-xs">
                      <span className="truncate font-medium text-ink">
                        {realVisualProject.title}
                      </span>
                      <span className="inline-flex items-center gap-1 text-ink-muted shrink-0 group-hover:text-accent">
                        <span>{realVisualProject.authorshipLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </div>
              )}

              <div className={realVisualProject ? 'lg:col-span-7' : 'lg:col-span-12'}>
                <div className="flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="font-display text-base font-semibold text-ink">
                    {page.visualSection.heading}
                  </h3>
                  <AppLink
                    href={getPath('projects')}
                    className="inline-flex items-center gap-1 text-xs font-medium text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    <span>{portfolioUi.viewAllProjectsCta}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </AppLink>
                </div>

                {compactExampleLinks.length > 0 && (
                  <div className="mt-3 divide-y divide-[var(--theme-hairline)] border-t border-b hairline">
                    {compactExampleLinks.map((project) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => onOpenProjectId(project.id)}
                        className="living-row group flex min-h-[46px] w-full items-center justify-between gap-3 py-2.5 text-left text-xs sm:text-sm hover:text-accent"
                      >
                        <span className="flex min-w-0 items-center gap-2.5">
                          <span className="truncate font-medium text-ink group-hover:text-accent">
                            {project.title}
                          </span>
                          <span className="hidden sm:inline text-xs text-ink-quiet truncate">
                            {project.categoryLabel}
                          </span>
                          {project.locations && project.locations.length > 0 && (
                            <span className="hidden sm:inline-flex items-center gap-1 text-[11px] text-ink-muted tabular-nums shrink-0">
                              <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
                              {project.locations.length}
                            </span>
                          )}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-ink-quiet transition-colors group-hover:text-accent"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Keep technical SEO/AEO examples inside optional collapsed disclosure only */}
          {scopeKey === 'seo' && (
            <details className="group mt-8 rounded-sm border hairline bg-canvas-soft">
              <summary className="flex min-h-[50px] cursor-pointer list-none items-center justify-between gap-4 px-5 py-3 text-sm font-medium text-ink-soft transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
                <span>
                  {locale === 'es-ES'
                    ? 'Ver ejemplos técnicos de referencia y código Schema.org (opcional)'
                    : 'View technical reference examples and Schema.org code (optional)'}
                </span>
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-open:rotate-180 group-open:text-accent"
                  aria-hidden="true"
                />
              </summary>
              <div className="border-t hairline">
                <SeoAeoSection showFaq={false} compact />
              </div>
            </details>
          )}
        </div>
      </section>

      {/* 4. Concise Provisional Pricing Summary (full tariffs live on Pricing page) */}
      <PricingPreviewSection variant="service" scopeKey={scopeKey} />

      {/* 5. Exactly 3 Core Service FAQs (1:1 match with FAQPage JSON-LD) */}
      <section className="border-t hairline bg-canvas-soft py-12 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="font-display text-xl sm:text-2xl font-semibold tracking-[-0.02em] text-ink">
                {page.faqHeading}
              </h2>
              <AppLink
                href={getPath('process')}
                className="inline-flex min-h-[34px] items-center gap-1.5 text-xs font-medium text-ink-soft underline decoration-ink/28 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                <span>{page.processSummary.linkLabel}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </AppLink>
            </div>

            <div className="mt-5 border-t hairline">
              {coreFaqs.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={item.question} className="border-b hairline">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`service-faq-${scopeKey}-${idx}`}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex min-h-[52px] w-full items-center justify-between gap-4 py-4 text-left"
                    >
                      <span className="font-display text-[15px] sm:text-base font-medium text-ink">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-accent' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`service-faq-${scopeKey}-${idx}`}
                        className="pb-4 pr-4 text-xs sm:text-sm leading-[1.64] text-ink-muted"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Lightweight related services navigation + Final Contact CTA */}
      <nav
        aria-label={page.relatedServicesHeading}
        className="border-t hairline bg-canvas py-8 sm:py-9"
      >
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-4 px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16 text-xs">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-medium text-ink-quiet">
              {page.relatedServicesHeading}:
            </span>
            {page.relatedServiceKeys.map((key) => {
              const svc = content.services.items.find((item) => item.scopeKey === key);
              if (!svc) return null;
              return (
                <AppLink
                  key={key}
                  href={getPath(SERVICE_ROUTE_BY_KEY[key])}
                  className="font-medium text-ink-soft transition-colors hover:text-accent"
                >
                  {svc.title}
                </AppLink>
              );
            })}
          </div>

          <AppLink
            href={getPath('services')}
            className="inline-flex min-h-[34px] items-center gap-1.5 font-medium text-ink-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{pages.footer.allServicesLabel}</span>
          </AppLink>
        </div>
      </nav>

      <CtaBand
        heading={page.cta.heading}
        body={page.cta.body}
        primaryCtaLabel={page.primaryCta}
        scope={scopeKey}
      />
    </>
  );
}
