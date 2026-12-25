'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import ProjectModal from './project-modal/project-modal';

const PROJECT_QUERY_PARAM = 'project';
const PROJECT_MODAL_HISTORY_KEY = 'portfolioProjectModal';

const OpenProjectContext = createContext<(projectId: string) => void>(
  () => undefined,
);

export function useOpenProject() {
  return useContext(OpenProjectContext);
}

interface PortfolioGalleryProps {
  children: ReactNode;
  /** Server-rendered modal body for each project, keyed by project id. */
  projectDetails: Record<string, ReactNode>;
  closeLabel: string;
}

export function PortfolioGallery({
  children,
  projectDetails,
  closeLabel,
}: PortfolioGalleryProps) {
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null,
  );

  const getProjectIdFromUrl = useCallback(() => {
    const projectId = new URL(window.location.href).searchParams.get(
      PROJECT_QUERY_PARAM,
    );
    return projectId && projectId in projectDetails ? projectId : null;
  }, [projectDetails]);

  useEffect(() => {
    const syncProjectWithUrl = () => {
      setSelectedProjectId(getProjectIdFromUrl());
    };

    syncProjectWithUrl();
    window.addEventListener('popstate', syncProjectWithUrl);

    return () => {
      window.removeEventListener('popstate', syncProjectWithUrl);
    };
  }, [getProjectIdFromUrl]);

  const openProject = useCallback(
    (projectId: string) => {
      const url = new URL(window.location.href);
      url.searchParams.set(PROJECT_QUERY_PARAM, projectId);

      window.history.pushState(
        {
          ...(window.history.state ?? {}),
          [PROJECT_MODAL_HISTORY_KEY]: true,
        },
        '',
        url,
      );

      setSelectedProjectId(getProjectIdFromUrl());
    },
    [getProjectIdFromUrl],
  );

  const closeProject = () => {
    const url = new URL(window.location.href);

    if (!url.searchParams.has(PROJECT_QUERY_PARAM)) {
      setSelectedProjectId(null);
      return;
    }

    if (window.history.state?.[PROJECT_MODAL_HISTORY_KEY]) {
      window.history.back();
      return;
    }

    url.searchParams.delete(PROJECT_QUERY_PARAM);
    const nextHistoryState = { ...(window.history.state ?? {}) };
    delete nextHistoryState[PROJECT_MODAL_HISTORY_KEY];
    window.history.replaceState(nextHistoryState, '', url);

    setSelectedProjectId(getProjectIdFromUrl());
  };

  return (
    <OpenProjectContext.Provider value={openProject}>
      {children}
      <ProjectModal
        content={selectedProjectId ? projectDetails[selectedProjectId] : null}
        closeLabel={closeLabel}
        onClose={closeProject}
      />
    </OpenProjectContext.Provider>
  );
}

export default PortfolioGallery;
