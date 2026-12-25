'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import './project-modal.scss';

interface ProjectModalProps {
  /** Server-rendered body of the selected project, or null when closed. */
  content: ReactNode | null;
  closeLabel: string;
  onClose: () => void;
}

export function ProjectModal({ content, closeLabel, onClose }: ProjectModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const wasOpenRef = useRef(false);
  const isOpen = content != null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !wasOpenRef.current) {
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      if (!dialog.open) dialog.showModal();
    } else if (!isOpen && wasOpenRef.current) {
      if (dialog.open) dialog.close();
      previousFocusRef.current?.focus();
      previousFocusRef.current = null;
    }

    wasOpenRef.current = isOpen;
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
    };
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="project-modal"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {isOpen && (
        <div className="project-modal__content">
          <button
            className="project-modal__close"
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            autoFocus
          >
            ×
          </button>
          {content}
        </div>
      )}
    </dialog>
  );
}

export default ProjectModal;
