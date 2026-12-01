'use client';

import type { ReactNode } from 'react';
import { useExpandedState } from '@/hooks/use-expanded-state';

interface SkillsToggleProps {
  showMoreLabel: string;
  showCoreLabel: string;
  children: ReactNode;
}

export function SkillsToggle({
  showMoreLabel,
  showCoreLabel,
  children,
}: SkillsToggleProps) {
  const [isOpen, toggle] = useExpandedState('skills');

  return (
    <>
      <div
        className={`skills__second ${isOpen ? '--opened' : ''}`}
        id="other-skills"
        aria-hidden={!isOpen}
        inert={!isOpen}
      >
        <div className="skills__second-content">{children}</div>
      </div>

      <button
        className="button skills__control"
        type="button"
        aria-expanded={isOpen}
        aria-controls="other-skills"
        onClick={toggle}
      >
        {isOpen ? showCoreLabel : showMoreLabel}
      </button>
    </>
  );
}

export default SkillsToggle;
