import {Info} from 'lucide-react';
import {CtaBand} from '../components/CtaBand';
import {PageHeader} from '../components/PageHeader';
import {PortfolioSection} from '../components/PortfolioSection';
import {useLanguage} from '../context/LanguageContext';
import {PORTFOLIO_UI_COPY} from '../data/projectsData';

interface ProjectsPageProps {
  onOpenProjectId: (projectId: string) => void;
}

export function ProjectsPage({onOpenProjectId}: ProjectsPageProps) {
  const {locale, pages} = useLanguage();
  const ui = PORTFOLIO_UI_COPY[locale];

  return (
    <>
      <PageHeader
        routeId="projects"
        eyebrow={ui.sectionEyebrow}
        title={ui.sectionTitle}
        lead={ui.sectionIntro}
      >
        <p className="flex max-w-2xl items-start gap-2 text-xs leading-[1.6] text-ink-muted">
          <Info className="mt-0.5 h-3.5 w-3.5 text-accent shrink-0" aria-hidden="true" />
          <span>{pages.projectsPage.transparencyBody}</span>
        </p>
      </PageHeader>

      <PortfolioSection
        onOpenProjectId={onOpenProjectId}
        showHeader={false}
        showBridge={false}
        showConceptsSection
      />

      <CtaBand
        heading={pages.projectsPage.ctaHeading}
        body={pages.projectsPage.ctaBody}
      />
    </>
  );
}
