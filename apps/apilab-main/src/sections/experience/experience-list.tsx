'use client';

import type { ReactNode } from 'react';
import { useExpandedState } from '@/hooks/use-expanded-state';

interface ExperienceListProps {
  preview: ReactNode;
  extra: ReactNode;
  showAllLabel: string;
  showLessLabel: string;
}

export function ExperienceList({
  preview,
  extra,
  showAllLabel,
  showLessLabel,
}: ExperienceListProps) {
  const [isExpanded, toggle] = useExpandedState('experience');

  return (
    <>
      <div className={`experience__list${isExpanded ? ' --expanded' : ''}`}>
        {preview}
        <div
          id="extra-experience"
          className={`experience__extra${isExpanded ? ' --expanded' : ''}`}
          aria-hidden={!isExpanded}
          inert={!isExpanded}
        >
          <div className="experience__extra-content">{extra}</div>
        </div>
      </div>
      <button
        className="button experience__control"
        type="button"
        aria-expanded={isExpanded}
        aria-controls="extra-experience"
        onClick={toggle}
      >
        {isExpanded ? showLessLabel : showAllLabel}
      </button>
    </>
  );
}

export default ExperienceList;
