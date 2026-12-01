import './menu.scss';
import { getTranslator, type Language } from '@/i18n/i18n';
import MenuView from './menu-view';
import translations from './translations.json';

const items = [
  { labelKey: 'about', path: 'intro', sections: ['intro', 'about'] },
  { labelKey: 'skills', path: 'skills', sections: ['skills'] },
  { labelKey: 'experience', path: 'experience', sections: ['experience'] },
  { labelKey: 'projects', path: 'projects', sections: ['projects'] },
];

export function Menu({ language }: { language: Language }) {
  const { t } = getTranslator(translations, language);

  return (
    <MenuView
      language={language}
      navigationLabel={t('navigationLabel')}
      items={items.map(({ labelKey, ...item }) => ({
        ...item,
        label: t(labelKey),
      }))}
    />
  );
}

export default Menu;
