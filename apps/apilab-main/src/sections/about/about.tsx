import './about.scss';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';

export function About({ language }: { language: Language }) {
  const { t } = getTranslator(translations, language);

  return (
    <section className="about" id="about" data-scroll-section>
      <div className="about__grid">
        <h2 className="section-title about__title">{t('sectionTitle')}</h2>
        <div className="about__content">
          <p className="about__text">{t('paragraph1')}</p>
          <p className="about__text">{t('paragraph2')}</p>
        </div>
      </div>
    </section>
  );
}

export default About;
