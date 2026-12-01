import { PORTFOLIO_PREVIEW_COUNT, PORTFOLIO_PROJECTS } from './model';
import ProjectCard from './project-card/project-card';
import ProjectModalContent from './project-modal/project-modal-content';
import PortfolioGallery from './portfolio-gallery';
import './portfolio.scss';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';
import modalTranslations from './project-modal/translations.json';

export function Portfolio({ language }: { language: Language }) {
  const { t } = getTranslator(translations, language);
  const toCard = (project: (typeof PORTFOLIO_PROJECTS)[number]) => (
    <ProjectCard key={project.id} project={project} language={language} />
  );

  return (
    <section className="portfolio" id="projects" data-scroll-section>
      <h2 className="section-title">{t('section.title')}</h2>
      <PortfolioGallery
        preview={PORTFOLIO_PROJECTS.slice(0, PORTFOLIO_PREVIEW_COUNT).map(toCard)}
        extra={PORTFOLIO_PROJECTS.slice(PORTFOLIO_PREVIEW_COUNT).map(toCard)}
        projectDetails={Object.fromEntries(
          PORTFOLIO_PROJECTS.map((project) => [
            project.id,
            <ProjectModalContent
              key={project.id}
              project={project}
              language={language}
            />,
          ]),
        )}
        showAllLabel={t('section.showAll')}
        showLessLabel={t('section.showLess')}
        closeLabel={getTranslator(modalTranslations, language).t('closeLabel')}
      />
    </section>
  );
}

export default Portfolio;
