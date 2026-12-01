'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDebouncedValue } from '@/hooks/use-debounced-value';
import { LANGUAGE_PATHS, type Language } from '@/i18n/i18n';

export interface MenuItem {
  label: string;
  path: string;
  sections: string[];
}

interface MenuViewProps {
  language: Language;
  navigationLabel: string;
  items: MenuItem[];
}

function isActiveSection(sections: string[], active: string): boolean {
  return sections.includes(active);
}

export function MenuView({ language, navigationLabel, items }: MenuViewProps) {
  const router = useRouter();
  const [currentSection, setCurrentSection] = useState('intro');
  const [activeSection, debounceActiveSection] = useDebouncedValue(
    currentSection,
    200,
  );

  useEffect(() => {
    const updateCurrentSection = () => {
      setCurrentSection(window.location.hash.slice(1) || 'intro');
    };

    updateCurrentSection();
    window.addEventListener('hashchange', updateCurrentSection);

    return () => {
      window.removeEventListener('hashchange', updateCurrentSection);
    };
  }, []);

  useEffect(() => {
    // Warm up the other locale so switching is instant.
    router.prefetch(LANGUAGE_PATHS[language === 'ru' ? 'en' : 'ru']);
  }, [language, router]);

  const switchLanguage = (nextLanguage: Language) => {
    if (nextLanguage === language) return;

    // Client-side navigation to the other prerendered locale page,
    // keeping the query (open project) and hash (current section).
    router.push(
      `${LANGUAGE_PATHS[nextLanguage]}${window.location.search}${window.location.hash}`,
      { scroll: false },
    );
  };

  return (
    <nav className="menu" aria-label={navigationLabel}>
      <div className="menu__title">
        <img src="/img/logo-main.png" className="menu__logo" alt="logo" />
        APILAB
      </div>
      <div className="menu__links">
        {items.map((item) => (
          <a
            className={`menu__link${isActiveSection(item.sections, activeSection) ? ' --active' : ''}`}
            href={'#' + item.path}
            key={item.path}
            onClick={() => {
              if (item.path !== currentSection) debounceActiveSection();
            }}
            aria-current={
              isActiveSection(item.sections, activeSection)
                ? 'location'
                : undefined
            }
          >
            {item.label}
          </a>
        ))}
      </div>
      <div className="menu__language" role="group" aria-label="Language">
        <button
          className={`menu__language-option${language === 'ru' ? ' --active' : ''}`}
          type="button"
          onClick={() => switchLanguage('ru')}
          aria-pressed={language === 'ru'}
          aria-label="Русский"
        >
          <span aria-hidden="true">🇷🇺</span> Ru
        </button>
        <button
          className={`menu__language-option${language === 'en' ? ' --active' : ''}`}
          type="button"
          onClick={() => switchLanguage('en')}
          aria-pressed={language === 'en'}
          aria-label="English"
        >
          <span aria-hidden="true">🇬🇧</span> En
        </button>
      </div>
    </nav>
  );
}

export default MenuView;
