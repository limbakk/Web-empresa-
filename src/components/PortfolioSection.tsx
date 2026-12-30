import {ArrowUpRight, MapPin} from 'lucide-react';
import {type KeyboardEvent, useMemo, useRef, useState} from 'react';
import {useLanguage} from '../context/LanguageContext';
import {
  getPortfolioProjects,
  getReferenceConcepts,
  PORTFOLIO_CATEGORIES,
  type PortfolioCategoryKey,
  PORTFOLIO_UI_COPY,
  type PortfolioProject,
} from '../data/projectsData';
import {AppLink} from './AppLink';
import {HorizontalCarousel} from './HorizontalCarousel';
import {ProjectMediaFrame} from './ProjectMediaFrame';
import {Reveal} from './Reveal';

interface PortfolioSectionProps {
  onOpenProjectId: (projectId: string) => void;
  showHeader?: boolean;
  showBridge?: boolean;
  showConceptsSection?: boolean;
}

function getAuthorshipColor(authorship: PortfolioProject['authorship']): string {
  switch (authorship) {
    case 'independent':
    case 'collaborative':
      return 'text-accent';
    case 'concept':
    case 'pending':
    default:
      return 'text-note';
  }
}

function hasRealVisual(project: PortfolioProject): boolean {
  return !project.desktopPreview.isPlaceholder && Boolean(project.desktopPreview.src);
}

/** Framed visual card strictly for entries with genuine bundled imagery. */
function VisualProjectCard({
  project,
  onOpenProjectId,
}: {
  project: PortfolioProject;
  onOpenProjectId: (projectId: string) => void;
}) {
  const {locale, content} = useLanguage();
  const ui = PORTFOLIO_UI_COPY[locale];
  const isConcept = project.portfolioCategory === 'concept';
  const cover = project.desktopPreview;

  return (
    <article className="living-surface group flex h-full min-w-0 flex-col rounded-sm border hairline bg-surface/80 p-4 sm:p-5">
      <button
        type="button"
        onClick={() => onOpenProjectId(project.id)}
        aria-label={content.a11y.openProjectOverview(project.title)}
        className="flex h-full min-w-0 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
      >
        <div
          className={`relative aspect-[16/10] w-full overflow-hidden rounded-sm border hairline ${project.fallbackTone} transition-colors duration-300 group-hover:border-ink/22`}
        >
          <ProjectMediaFrame
            media={cover}
            fallbackTitle={project.title}
            fallbackTone={project.fallbackTone}
            preserveFullFrame={!isConcept}
            placeholderLabel={project.categoryLabel}
          />
        </div>

        <div className="mt-3.5 flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-xs text-ink-quiet">
            <span>{project.categoryLabel}</span>
            {isConcept && (
              <>
                <span aria-hidden="true" className="mx-1.5">·</span>
                <span className={getAuthorshipColor(project.authorship)}>
                  {project.authorshipLabel}
                </span>
              </>
            )}
          </p>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted whitespace-nowrap shrink-0 transition-colors duration-200 group-hover:text-accent">
            <span>{ui.viewProjectLabel}</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>

        <h3 className="mt-2 font-display text-lg sm:text-xl font-semibold leading-[1.24] tracking-[-0.02em] text-ink">
          {project.title}
        </h3>

        <p className="mt-1.5 text-xs sm:text-sm leading-[1.58] text-ink-muted line-clamp-2">
          {project.summary}
        </p>
      </button>
    </article>
  );
}

/** Compact typographic row for incomplete portfolio entries without real screenshots. */
function CompactProjectRow({
  project,
  onOpenProjectId,
}: {
  project: PortfolioProject;
  onOpenProjectId: (projectId: string) => void;
}) {
  const {locale, content} = useLanguage();
  const ui = PORTFOLIO_UI_COPY[locale];

  const locationLabel = (() => {
    if (!project.locations || project.locations.length === 0) return null;
    const hubCount = project.locations.filter((l) => l.role === 'hub').length;
    const locCount = project.locations.filter((l) => l.role === 'location').length;
    return locale === 'es-ES'
      ? `${hubCount} landing + ${locCount} ${locCount === 1 ? 'sede' : 'sedes'}`
      : `${hubCount} landing + ${locCount} ${locCount === 1 ? 'location' : 'locations'}`;
  })();

  return (
    <button
      type="button"
      onClick={() => onOpenProjectId(project.id)}
      aria-label={content.a11y.openProjectOverview(project.title)}
      className="living-row group grid w-full grid-cols-1 gap-3 border-b hairline py-5 sm:py-6 md:grid-cols-12 md:items-baseline md:gap-6 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent"
    >
      <div className="md:col-span-4 min-w-0">
        <h4 className="font-display text-base sm:text-lg font-semibold leading-[1.28] tracking-[-0.018em] text-ink transition-colors group-hover:text-accent">
          {project.title}
        </h4>
        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-ink-quiet">
          <span>{project.servicesInvolved.slice(0, 2).join(' · ')}</span>
          {locationLabel && (
            <>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-ink-soft tabular-nums">
                <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
                <span>{locationLabel}</span>
              </span>
            </>
          )}
        </p>
      </div>

      <p className="md:col-span-6 text-xs sm:text-sm leading-[1.6] text-ink-muted">
        {project.summary}
      </p>

      <div className="md:col-span-2 flex items-center md:justify-end gap-1.5 text-xs font-medium text-ink-soft whitespace-nowrap transition-colors group-hover:text-accent">
        <span>{ui.viewProjectLabel}</span>
        <ArrowUpRight
          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </div>
    </button>
  );
}

export function PortfolioSection({
  onOpenProjectId,
  showHeader = true,
  showBridge = true,
  showConceptsSection = true,
}: PortfolioSectionProps) {
  const {locale, content, getPath} = useLanguage();
  const [activeFilter, setActiveFilter] = useState<'all' | PortfolioCategoryKey>('all');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const ui = PORTFOLIO_UI_COPY[locale];
  const categories = PORTFOLIO_CATEGORIES[locale];
  const projects = useMemo(() => getPortfolioProjects(locale), [locale]);
  const referenceConcepts = useMemo(() => getReferenceConcepts(locale), [locale]);

  const filterItems: Array<{key: 'all' | PortfolioCategoryKey; label: string}> = [
    {key: 'all', label: ui.allCategoriesLabel},
    ...categories.map((cat) => ({
      key: cat.key,
      label: `${cat.code}. ${cat.label}`,
    })),
  ];

  const handleFilterKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % filterItems.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + filterItems.length) % filterItems.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = filterItems.length - 1;
    } else {
      return;
    }
    event.preventDefault();
    setActiveFilter(filterItems[nextIndex].key);
    tabRefs.current[nextIndex]?.focus();
  };

  const visibleCategories =
    activeFilter === 'all'
      ? categories
      : categories.filter((cat) => cat.key === activeFilter);

  return (
    <section
      id="work"
      aria-labelledby={showHeader ? 'work-heading' : undefined}
      aria-label={showHeader ? undefined : ui.sectionTitle}
      className={`relative bg-canvas-soft ${
        showHeader
          ? 'py-16 sm:py-20 md:py-28 border-t hairline'
          : 'py-12 sm:py-16 md:py-20'
      }`}
    >
      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 md:px-10 lg:px-12 xl:px-16">
        <Reveal>
          <div className="flex flex-col gap-6 pb-8 sm:pb-10">
            {showHeader && (
              <div className="max-w-2xl">
                <p className="text-xs font-medium tracking-[0.02em] text-ink-muted">
                  {ui.sectionEyebrow}
                </p>
                <h2
                  id="work-heading"
                  className="mt-3 font-display text-[clamp(1.85rem,3.4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.028em] text-ink"
                >
                  {ui.sectionTitle}
                </h2>
                <p className="mt-3.5 max-w-[58ch] text-sm md:text-[15px] leading-[1.65] text-ink-muted">
                  {ui.sectionIntro}
                </p>
              </div>
            )}

            {/* Category filter strip (swipeable on mobile) */}
            <div className="max-w-full">
              <div
                role="tablist"
                aria-label={content.a11y.filterTablist}
                className="no-scrollbar flex flex-nowrap md:flex-wrap items-center gap-1 overflow-x-auto rounded-sm border hairline bg-surface p-1"
              >
                {filterItems.map((filter, idx) => {
                  const isActive = activeFilter === filter.key;
                  return (
                    <button
                      key={filter.key}
                      ref={(el) => {
                        tabRefs.current[idx] = el;
                      }}
                      id={`portfolio-tab-${filter.key}`}
                      role="tab"
                      type="button"
                      tabIndex={isActive ? 0 : -1}
                      aria-selected={isActive}
                      aria-controls="portfolio-projects-panel"
                      onClick={() => setActiveFilter(filter.key)}
                      onKeyDown={(event) => handleFilterKeyDown(event, idx)}
                      className={`inline-flex min-h-[40px] md:min-h-[34px] items-center rounded-[2px] px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                        isActive
                          ? 'bg-cta-bg text-cta-text'
                          : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {filter.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Genuine bundled visual samples shown first when viewing all categories */}
        {showConceptsSection && activeFilter === 'all' && (
          <div className="mb-14 sm:mb-16 border-t hairline pt-10 sm:pt-12">
            <HorizontalCarousel
              ariaLabel={ui.conceptsSectionHeading}
              preset="wide"
              headerLeft={
                <div className="max-w-2xl">
                  <p className="text-xs font-medium tracking-[0.02em] text-note">
                    {ui.conceptsSectionEyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-2xl sm:text-[1.85rem] font-semibold tracking-[-0.024em] text-ink">
                    {ui.conceptsSectionHeading}
                  </h2>
                  <p className="mt-2 text-sm leading-[1.62] text-ink-muted">
                    {ui.conceptsSectionIntro}
                  </p>
                </div>
              }
            >
              {referenceConcepts.map((concept) => (
                <VisualProjectCard
                  key={concept.id}
                  project={concept}
                  onOpenProjectId={onOpenProjectId}
                />
              ))}
            </HorizontalCarousel>
          </div>
        )}

        {/* Categories A–E: genuine visual cards when imagery exists, compact rows otherwise */}
        <div
          id="portfolio-projects-panel"
          role="tabpanel"
          aria-labelledby={`portfolio-tab-${activeFilter}`}
          className="space-y-10 sm:space-y-12"
        >
          {visibleCategories.map((category) => {
            const categoryProjects = projects.filter(
              (project) => project.portfolioCategory === category.key,
            );
            const visualProjects = categoryProjects.filter(hasRealVisual);
            const textProjects = categoryProjects.filter((p) => !hasRealVisual(p));

            return (
              <div
                key={category.key}
                id={`category-${category.key}`}
                className="scroll-mt-24 border-t hairline pt-8 sm:pt-10"
              >
                <div className="max-w-2xl">
                  <p className="font-mono text-xs text-accent tabular-nums">
                    {category.code}.
                  </p>
                  <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold tracking-[-0.022em] text-ink">
                    {category.label}
                  </h3>
                  <p className="mt-1 text-sm leading-[1.6] text-ink-muted">
                    {category.description}
                  </p>
                </div>

                {visualProjects.length > 0 && (
                  <div className="mt-6">
                    <HorizontalCarousel
                      ariaLabel={`${category.code}. ${category.label}`}
                      preset="wide"
                      resetKey={activeFilter}
                    >
                      {visualProjects.map((project) => (
                        <VisualProjectCard
                          key={project.id}
                          project={project}
                          onOpenProjectId={onOpenProjectId}
                        />
                      ))}
                    </HorizontalCarousel>
                  </div>
                )}

                {textProjects.length > 0 && (
                  <div className="mt-5 border-t hairline">
                    {textProjects.map((project) => (
                      <CompactProjectRow
                        key={project.id}
                        project={project}
                        onOpenProjectId={onOpenProjectId}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Quiet mid-page conversion bridge */}
        {showBridge && (
          <Reveal delayMs={100}>
            <div className="mt-16 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between border-t hairline pt-10 md:pt-12">
              <div className="max-w-xl">
                <h3 className="font-display text-xl md:text-2xl font-semibold tracking-[-0.02em] text-ink">
                  {content.portfolio.bridgeHeading}
                </h3>
                <p className="mt-2 text-sm md:text-[15px] leading-[1.65] text-ink-muted">
                  {content.portfolio.bridgeBody}
                </p>
              </div>
              <AppLink
                href={getPath('contact')}
                className="living-btn group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-sm bg-cta-bg px-6 py-3 text-sm font-medium text-cta-text whitespace-nowrap shrink-0 hover:bg-cta-hover self-start sm:self-auto"
              >
                <span>{content.portfolio.bridgeCta}</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </AppLink>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
