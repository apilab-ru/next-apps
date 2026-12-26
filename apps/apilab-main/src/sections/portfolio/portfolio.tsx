import Image from 'next/image';
import './portfolio.scss';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';
import modalTranslations from './project-modal/translations.json';
import PortfolioGallery from './portfolio-gallery';
import PortfolioTrigger from './portfolio-trigger';
import ProjectModalContent, {
  type ModalProjectSpec,
} from './project-modal/project-modal-content';

const MODAL_PROJECTS: ModalProjectSpec[] = [
  {
    id: 'filecab',
    href: 'https://filecab.apilab.ru',
    githubHref: 'https://github.com/apilab-ru/filecab',
    storeHref:
      'https://chromewebstore.google.com/detail/poiackckjbminlmppejhfkmjkfpfegkd',
    images: [
      '/img/projects/popup/filecab-1-extension.jpg',
      '/img/projects/popup/filecab-2-library.jpg',
    ],
    diagrams: ['filecab-sync', 'filecab-catalog', 'filecab-posters'],
  },
  {
    id: 'bsab',
    href: 'https://bsab.apilab.ru/',
    githubHref: 'https://github.com/apilab-ru/bsab',
    images: [
      '/img/projects/popup/bsab-1-filters.jpg',
      '/img/projects/popup/bsab-2-player.jpg',
    ],
    diagrams: ['bsab-import'],
  },
  {
    id: 'crm-lang',
    href: 'https://crm-lang.apilab.ru/',
    githubHref: 'https://github.com/apilab-ru/crm-lang-school',
    useDemoLabel: true,
    images: [
      '/img/projects/popup/crm-1-statistics.jpg',
      '/img/projects/popup/crm-2-schedule.jpg',
    ],
    diagrams: ['crm-billing'],
  },
];

export function Portfolio({ language }: { language: Language }) {
  const { t } = getTranslator(translations, language);
  const { t: tModal } = getTranslator(modalTranslations, language);

  const filecabStack = translations.featured.filecab.stack.map(
    (item, index) => ({
      key: index,
      label: item.label[language],
      value: item.value[language],
    }),
  );

  const secondaryProjects = [
    {
      id: 'bsab',
      title: t('featured.bsab.title'),
      description: t('featured.bsab.description'),
      stack: t('featured.bsab.stack'),
      image: '/img/projects/popup/bsab-1-filters.jpg',
      primaryLabel: t('section.openProject'),
      href: 'https://bsab.apilab.ru/',
      githubHref: 'https://github.com/apilab-ru/bsab',
    },
    {
      id: 'crm-lang',
      title: t('featured.crmLang.title'),
      description: t('featured.crmLang.description'),
      stack: t('featured.crmLang.stack'),
      image: '/img/projects/popup/crm-1-statistics.jpg',
      primaryLabel: t('section.openDemo'),
      href: 'https://crm-lang.apilab.ru/',
      githubHref: 'https://github.com/apilab-ru/crm-lang-school',
    },
  ];

  const projectDetails = Object.fromEntries(
    MODAL_PROJECTS.map((project) => [
      project.id,
      <ProjectModalContent
        key={project.id}
        project={project}
        language={language}
      />,
    ]),
  );

  return (
    <section className="portfolio" id="projects" data-scroll-section>
      <h2 className="section-title">{t('section.title')}</h2>

      <PortfolioGallery
        projectDetails={projectDetails}
        closeLabel={tModal('closeLabel')}
      >
        <article className="portfolio__featured">
          <div className="portfolio__featured-info">
            <h3 className="portfolio__featured-title">
              <PortfolioTrigger
                projectId="filecab"
                className="portfolio__card-trigger"
              >
                {t('featured.filecab.title')}
              </PortfolioTrigger>
            </h3>
            <p className="portfolio__card-desc">
              {t('featured.filecab.description')}
            </p>
            <dl className="portfolio__stack-list">
              {filecabStack.map((item) => (
                <div className="portfolio__stack-row" key={item.key}>
                  <dt className="portfolio__stack-term">{item.label}</dt>
                  <dd className="portfolio__stack-desc">{item.value}</dd>
                </div>
              ))}
            </dl>
            <div className="portfolio__featured-actions">
              <PortfolioTrigger
                projectId="filecab"
                className="button button--primary"
              >
                {t('section.details')}
              </PortfolioTrigger>
              <a
                className="button"
                href="https://filecab.apilab.ru"
                target="_blank"
                rel="noreferrer"
              >
                {t('section.openProject')}
              </a>
              <a
                className="portfolio__card-link"
                href="https://github.com/apilab-ru/filecab"
                target="_blank"
                rel="noreferrer"
              >
                {t('section.sourceCode')}
              </a>
            </div>
          </div>

          <picture className="portfolio__featured-media">
            <source
              media="(max-width: 640px)"
              srcSet="/img/projects/details/filecab/filecab-popup-mobile.jpg"
            />
            <img
              src="/img/projects/details/filecab/filecab-popup-desktop.jpg"
              alt={t('featured.filecab.imageAlt')}
              width={1120}
              height={800}
              loading="eager"
              decoding="async"
            />
          </picture>
        </article>

        <div className="portfolio__secondary-grid">
          {secondaryProjects.map((project) => (
            <article className="portfolio__card" key={project.id}>
              <div className="portfolio__card-media">
                <Image
                  src={project.image}
                  alt={project.title}
                  width={760}
                  height={428}
                  quality={92}
                  sizes="(max-width: 760px) 100vw, 560px"
                />
              </div>
              <div className="portfolio__card-body">
                <h3 className="portfolio__card-title">
                  <PortfolioTrigger
                    projectId={project.id}
                    className="portfolio__card-trigger"
                  >
                    {project.title}
                  </PortfolioTrigger>
                </h3>
                <p className="portfolio__card-desc">{project.description}</p>
                <p className="portfolio__card-stack">{project.stack}</p>
                <div className="portfolio__card-links">
                  <PortfolioTrigger
                    projectId={project.id}
                    className="button button--primary"
                  >
                    {t('section.details')}
                  </PortfolioTrigger>
                  <a
                    className="button"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.primaryLabel}
                  </a>
                  <a
                    className="portfolio__card-link"
                    href={project.githubHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t('section.sourceCode')}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </PortfolioGallery>
    </section>
  );
}

export default Portfolio;
