'use client';

import type { ReactNode } from 'react';
import { useOpenProject } from './portfolio-gallery';

interface PortfolioTriggerProps {
  projectId: string;
  className: string;
  children: ReactNode;
}

export function PortfolioTrigger({
  projectId,
  className,
  children,
}: PortfolioTriggerProps) {
  const openProject = useOpenProject();

  return (
    <button
      className={className}
      type="button"
      onClick={() => openProject(projectId)}
    >
      {children}
    </button>
  );
}

export default PortfolioTrigger;
