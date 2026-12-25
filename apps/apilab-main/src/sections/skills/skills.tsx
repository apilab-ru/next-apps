import './skills.scss';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';

export function Skills({ language }: { language: Language }) {
  const { t } = getTranslator(translations, language);
  const groups = translations.groups.map((group, index) => ({
    key: index,
    title: group.title[language],
    primary: group.primary[language],
    secondary: group.secondary[language],
  }));

  return (
    <section className="skills" id="skills" data-scroll-section>
      <h2 className="section-title">{t('sectionTitle')}</h2>
      <div className="skills__grid">
        {groups.map((group) => (
          <div className="skills__group" key={group.key}>
            <h3 className="skills__group-title">{group.title}</h3>
            <p className="skills__group-primary">{group.primary}</p>
            <p className="skills__group-secondary">{group.secondary}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
