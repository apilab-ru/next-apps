'use client';

import { useEffect } from 'react';
import type { Language } from './i18n';

/** Keeps `<html lang>` in sync, since both locales share one root layout. */
export function DocumentLanguage({ language }: { language: Language }) {
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return null;
}

export default DocumentLanguage;
