'use client';

import type { ReactNode } from 'react';
import { useOpenProject } from '../portfolio-gallery';

interface ProjectCardTriggerProps {
  projectId: string;
  label: string;
  children: ReactNode;
}

export function ProjectCardTrigger({
  projectId,
  label,
  children,
}: ProjectCardTriggerProps) {
  const openProject = useOpenProject();

  return (
    <article
      className="project-card"
      role="button"
      tabIndex={0}
      onClick={() => openProject(projectId)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openProject(projectId);
        }
      }}
      aria-label={label}
    >
      {children}
    </article>
  );
}

export default ProjectCardTrigger;
