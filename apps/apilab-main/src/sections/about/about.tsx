import './about.scss';
import AboutStat from './about-stat/about-stat';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';

export function About({ language }: { language: Language }) {
  const { t } = getTranslator(translations, language);

  return (
    <section className="about" id="about" data-scroll-section>
      <h2 className="section-title">{t('sectionTitle')}</h2>
      <div className="about__container">
        <p className="about__text">
          {t('specialization')}{' '}
          <br />
          <br />
          {t('approach')}
        </p>

        <AboutStat language={language} />
      </div>
    </section>
  );
}

export default About;
