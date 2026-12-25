import './footer.scss';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';

export function Footer({ language }: { language: Language }) {
  const { t } = getTranslator(translations, language);

  return (
    <footer className="footer">
      <section className="footer__cta" id="contact" data-scroll-section>
        <div className="footer__cta-text">
          <h2 className="footer__cta-title">{t('title')}</h2>
          <p className="footer__cta-subtitle">
            {t('subtitle')}{' '}
            <span className="footer__cta-timezone">{t('timezoneSuffix')}</span>
          </p>
        </div>
        <div className="footer__cta-actions">
          <a
            className="footer__cta-btn footer__cta-btn--solid"
            href={`mailto:${t('email')}`}
          >
            {t('email')}
          </a>
          <a
            className="footer__cta-btn footer__cta-btn--outline"
            href="https://t.me/apilab"
            target="_blank"
            rel="noreferrer"
          >
            {t('telegram')}
          </a>
        </div>
      </section>
      <div className="footer__bottom">
        <p className="footer__copyright">© 2026 Viktor Zakharov</p>
      </div>
    </footer>
  );
}

export default Footer;
