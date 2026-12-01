import Image from 'next/image';
import { formatDate } from '@/helpers/formatDate';
import { getTranslator, type Language } from '@/i18n/i18n';
import type { PortfolioProject } from '../model';
import translations from './translations.json';
import projectTranslations from '../translations.json';

interface ProjectModalContentProps {
  project: PortfolioProject;
  language: Language;
}

function ExternalLinkIcon() {
  return (
    <svg className="project-modal__external-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M14 4h6v6M20 4 10 14M10 4H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5" />
    </svg>
  );
}

/** Modal body for one project, rendered on the server for each project. */
export function ProjectModalContent({
  project,
  language,
}: ProjectModalContentProps) {
  const { t } = getTranslator(translations, language);
  const { t: tProject, has: hasProjectKey } = getTranslator(
    projectTranslations,
    language,
  );
  const title = tProject(`projects.${project.id}.title`);

  return (
    <>
      <h2 className="project-modal__title">
        {title}
      </h2>
      <dl className="project-modal__meta">
        <div>
          <dt>{t('stackLabel')}</dt>
          <dd>{project.stack.join(', ')}</dd>
        </div>
        <div>
          <dt>{t('dateLabel')}</dt>
          <dd>
            <time dateTime={project.date}>
              {formatDate(project.date, language)}
            </time>
          </dd>
        </div>
      </dl>

      {(project.href || project.githubHref || project.swaggerHref) && (
        <div className="project-modal__links">
          {project.href && (
            <a
              className="project-modal__link project-modal__link--primary"
              href={project.href}
              target="_blank"
              rel="noreferrer"
            >
              <svg className="project-modal__link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" focusable="false">
                <circle cx="12" cy="12" r="9" />
                <ellipse cx="12" cy="12" rx="4" ry="9" />
                <path d="M3 12h18" />
              </svg>
              <span>{t('openProject')}</span>
              <ExternalLinkIcon />
            </a>
          )}
          {project.githubHref && (
            <a
              className="project-modal__link"
              href={project.githubHref}
              target="_blank"
              rel="noreferrer"
            >
              <span className="project-modal__link-icon icon-github" aria-hidden="true" />
              <span>{t('openGithub')}</span>
              <ExternalLinkIcon />
            </a>
          )}
          {project.swaggerHref && (
            <a
              className="project-modal__link project-modal__link--swagger"
              href={project.swaggerHref}
              target="_blank"
              rel="noreferrer"
            >
              <svg className="project-modal__link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
                <circle cx="12" cy="12" r="10" />
                <path d="M9 6H8a1 1 0 0 0-1 1v3l-2 2 2 2v3a1 1 0 0 0 1 1h1M15 6h1a1 1 0 0 1 1 1v3l2 2-2 2v3a1 1 0 0 1-1 1h-1" />
                <path d="M10 12h.01M12 12h.01M14 12h.01" strokeWidth="2.4" />
              </svg>
              <span>{t('openSwagger')}</span>
              <ExternalLinkIcon />
            </a>
          )}
        </div>
      )}

      <div className="project-modal__details">
        {project.details.map((detail, index) => {
          const detailKey = `projects.${project.id}.details.${index}.text`;
          const hasDetailText = hasProjectKey(detailKey);
          const detailText = tProject(detailKey);

          return (
            <section
            className="project-modal__detail"
            key={`${project.id}-${index}`}
          >
            {hasDetailText && <p>{detailText}</p>}
            {detail.image && (
              <Image
                className="project-modal__image"
                src={detail.image}
                alt={
                  hasDetailText
                    ? detailText
                    : t('screenshotAlt', { title })
                }
                width={1200}
                height={760}
                sizes="(max-width: 860px) calc(100vw - 48px), 760px"
                quality={94}
              />
            )}
          </section>
          );
        })}
      </div>
    </>
  );
}

export default ProjectModalContent;
