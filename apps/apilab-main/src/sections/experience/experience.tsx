import './experience.scss';
import { EXTRA_EXPERIENCE, PREVIEW_EXPERIENCE } from './model';
import ExperienceItem from './experience-item';
import ExperienceList from './experience-list';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';

export function Experience({ language }: { language: Language }) {
  const { t } = getTranslator(translations, language);

  return (
    <section className="experience" id="experience" data-scroll-section>
      <h2 className="section-title">{t('section.title')}</h2>
      <ExperienceList
        showAllLabel={t('section.showAll')}
        showLessLabel={t('section.showLess')}
        preview={PREVIEW_EXPERIENCE.map((item) => (
          <ExperienceItem item={item} language={language} key={item.id} />
        ))}
        extra={EXTRA_EXPERIENCE.map((item) => (
          <ExperienceItem item={item} language={language} key={item.id} />
        ))}
      />
    </section>
  );
}

export default Experience;
