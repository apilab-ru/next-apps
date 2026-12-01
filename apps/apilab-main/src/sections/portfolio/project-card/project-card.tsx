import Image from 'next/image';
import type { PortfolioProject } from '../model';
import './project-card.scss';
import ProjectCardTrigger from './project-card-trigger';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';
import projectTranslations from '../translations.json';

interface ProjectCardProps {
  project: PortfolioProject;
  language: Language;
}

export function ProjectCard({ project, language }: ProjectCardProps) {
  const { t } = getTranslator(translations, language);
  const { t: tProject } = getTranslator(projectTranslations, language);
  const projectPath = `projects.${project.id}`;
  const title = tProject(`${projectPath}.title`);

  return (
    <ProjectCardTrigger
      projectId={project.id}
      label={t('detailsLabel', { title })}
    >
      <div className="project-card__image">
        <Image
          src={project.image}
          alt={t('imageAlt', { title })}
          width={560}
          height={300}
          sizes="(max-width: 560px) calc(100vw - 48px), (max-width: 840px) 50vw, 33vw"
          quality={92}
        />
      </div>
      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__description">
          {tProject(`${projectPath}.description`)}
        </p>
        <ul className="project-card__stack" aria-label={t('technologiesLabel')}>
          {project.stack.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </div>
    </ProjectCardTrigger>
  );
}

export default ProjectCard;
