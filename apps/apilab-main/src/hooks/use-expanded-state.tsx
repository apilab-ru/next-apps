'use client';

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from 'react';

export type ExpandableSection = 'skills' | 'experience' | 'projects';

type ExpandedState = Partial<Record<ExpandableSection, boolean>>;

const ExpandedStateContext = createContext<{
  state: ExpandedState;
  setState: Dispatch<SetStateAction<ExpandedState>>;
} | null>(null);

/**
 * Lives in the root layout, which `/` and `/en` share and which stays mounted
 * during client-side navigation, so expanded sections survive a language switch.
 */
export function ExpandedStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ExpandedState>({});

  return (
    <ExpandedStateContext.Provider value={{ state, setState }}>
      {children}
    </ExpandedStateContext.Provider>
  );
}

export function useExpandedState(
  section: ExpandableSection,
): [boolean, () => void] {
  const context = useContext(ExpandedStateContext);
  // Fallback keeps components usable without the provider (e.g. in tests).
  const [localValue, setLocalValue] = useState(false);

  const isExpanded = context ? Boolean(context.state[section]) : localValue;
  const setState = context?.setState;

  const toggle = useCallback(() => {
    if (setState) {
      setState((state) => ({ ...state, [section]: !state[section] }));
    } else {
      setLocalValue((value) => !value);
    }
  }, [section, setState]);

  return [isExpanded, toggle];
}
