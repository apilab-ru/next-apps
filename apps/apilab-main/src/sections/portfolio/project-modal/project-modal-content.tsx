import Image from 'next/image';
import { getTranslator, type Language } from '@/i18n/i18n';
import Diagram, { getDiagramTitle } from '@/components/diagram/diagram';
import type { DiagramId } from '@/components/diagram/model';
import translations from './translations.json';
import projectTranslations from '../translations.json';

export interface ModalProjectSpec {
  id: 'filecab' | 'bsab' | 'crm-lang';
  href: string;
  githubHref: string;
  storeHref?: string;
  useDemoLabel?: boolean;
  images: string[];
  /** The first one is always shown, the others are collapsed. */
  diagrams: DiagramId[];
}

interface ProjectModalContentProps {
  project: ModalProjectSpec;
  language: Language;
}

export function ProjectModalContent({
  project,
  language,
}: ProjectModalContentProps) {
  const { t } = getTranslator(translations, language);
  const { t: tProject } = getTranslator(projectTranslations, language);
  const modalNode = projectTranslations.modal[project.id];

  const title = tProject(`modal.${project.id}.title`);
  const stack = tProject(`modal.${project.id}.stack`);
  const description = tProject(`modal.${project.id}.description`);
  const builtItems = modalNode.built.map((item, index) => ({
    key: index,
    title: item.title[language],
    text: item.text[language],
  }));
  const captions = modalNode.captions.map((item) => item[language]);
  const [firstDiagram, ...moreDiagrams] = project.diagrams;

  return (
    <>
      <h2 className="project-modal__title">{title}</h2>

      <dl className="project-modal__meta">
        <dt>{t('stackLabel')}</dt>
        <dd>{stack}</dd>
      </dl>

      <div className="project-modal__links">
        <a
          className="project-modal__link project-modal__link--primary"
          href={project.href}
          target="_blank"
          rel="noreferrer"
        >
          {project.useDemoLabel ? t('openDemoNoPassword') : t('openProject')}
        </a>
        <a
          className="project-modal__link"
          href={project.githubHref}
          target="_blank"
          rel="noreferrer"
        >
          {t('openGithub')}
        </a>
        {project.storeHref && (
          <a
            className="project-modal__text-link"
            href={project.storeHref}
            target="_blank"
            rel="noreferrer"
          >
            {t('openChromeWebStore')}
          </a>
        )}
      </div>

      <p className="project-modal__description">{description}</p>

      {firstDiagram && (
        <div className="project-modal__diagrams">
          <Diagram id={firstDiagram} language={language} />
          {moreDiagrams.map((id) => (
            <details className="project-modal__diagram-more" key={id}>
              <summary className="project-modal__diagram-summary">
                {getDiagramTitle(id, language)}
              </summary>
              <div className="project-modal__diagram-body">
                <Diagram id={id} language={language} hideTitle />
              </div>
            </details>
          ))}
        </div>
      )}

      <div className="project-modal__built">
        <h3 className="project-modal__built-title">{t('howItsBuilt')}</h3>
        <ul className="project-modal__built-list">
          {builtItems.map((item) => (
            <li key={item.key}>
              <strong>{item.title}</strong> {item.text}
            </li>
          ))}
        </ul>
      </div>

      <div className="project-modal__screenshots">
        {project.images.map((image, index) => (
          <figure className="project-modal__figure" key={image}>
            <Image
              className="project-modal__image"
              src={image}
              alt={captions[index] || t('screenshotAlt', { title })}
              width={1200}
              height={760}
              sizes="(max-width: 860px) calc(100vw - 36px), 756px"
              quality={94}
            />
            {captions[index] && (
              <figcaption className="project-modal__caption">
                {captions[index]}
              </figcaption>
            )}
          </figure>
        ))}
      </div>
    </>
  );
}

export default ProjectModalContent;
