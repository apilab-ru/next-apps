import './intro.scss';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';

const links = [
  {
    name: 'github',
    label: 'GitHub',
    link: 'https://github.com/apilab-ru/',
  },
  {
    name: 'linkedin',
    label: 'LinkedIn',
    link: 'https://www.linkedin.com/in/apilab/',
  },
  {
    name: 'telegram',
    label: 'Telegram',
    link: 'https://t.me/apilab',
  },
];

export function Intro({ language }: { language: Language }) {
  const { t } = getTranslator(translations, language);
  const stats = translations.stats.map((stat, index) => ({
    key: index,
    value: stat.value[language],
    label: stat.label[language],
  }));

  return (
    <section className="intro" id="intro" data-scroll-section>
      <div className="intro__hero">
        <picture className="intro__background" aria-hidden="true">
          <source
            type="image/avif"
            srcSet="/img/hero-background-960.avif 960w, /img/hero-background-1440.avif 1440w, /img/hero-background-1774.avif 1774w"
            sizes="62vw"
          />
          <source
            type="image/webp"
            srcSet="/img/hero-background-960.webp 960w, /img/hero-background-1440.webp 1440w, /img/hero-background-1774.webp 1774w"
            sizes="62vw"
          />
          <img
            src="/img/hero-background.webp"
            alt=""
            width="1774"
            height="887"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>

        <picture className="intro__photo" aria-hidden="true">
          <source
            type="image/avif"
            srcSet="/img/hero-portrait-400.avif 400w, /img/hero-portrait-800.avif 800w, /img/hero-portrait-1024.avif 1024w"
            sizes="560px"
          />
          <source
            type="image/webp"
            srcSet="/img/hero-portrait-400.webp 400w, /img/hero-portrait-800.webp 800w, /img/hero-portrait-1024.webp 1024w"
            sizes="560px"
          />
          <img
            src="/img/hero-portrait.webp"
            alt=""
            width="560"
            height="560"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>

        <div className="intro__main">
          <div className="intro__text-container">
            <h3>{t('greeting')}</h3>
            <h1>
              {t('jobTitleLine1')}
              <br />
              {t('jobTitleLine2')}
            </h1>
            <p className="intro__desc">{t('description')}</p>
            <div className="intro__actions">
              <a className="button button--primary" href="#projects">
                {t('viewProjects')}
              </a>
              <a
                className="button"
                href="/Viktor_Zakharov_Full_Stack_Engineer_CV.pdf"
                target="_blank"
                rel="noreferrer"
              >
                {t('downloadCv')}
              </a>
            </div>
            <div className="intro__links">
              {links.map((item) => (
                <a
                  className="intro__link"
                  href={item.link}
                  key={item.name}
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.label}
                </a>
              ))}
              <span className="intro__timezone">{t('timezone')}</span>
            </div>
          </div>
        </div>

        <picture className="intro__mobile" aria-hidden="true">
          <source
            type="image/avif"
            srcSet="/img/hero-portrait-mobile-480.avif 480w, /img/hero-portrait-mobile-768.avif 768w, /img/hero-portrait-mobile-1250.avif 1250w"
            sizes="100vw"
          />
          <source
            type="image/webp"
            srcSet="/img/hero-portrait-mobile-480.webp 480w, /img/hero-portrait-mobile-768.webp 768w, /img/hero-portrait-mobile-1250.webp 1250w"
            sizes="100vw"
          />
          <img
            src="/img/hero-portrait-mobile.jpg"
            alt=""
            width="1250"
            height="938"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>

      <div className="intro__stats-wrap">
        <div className="intro__stats">
          {stats.map((stat) => (
            <div className="intro__stat" key={stat.key}>
              <div className="intro__stat-value">{stat.value}</div>
              <div className="intro__stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Intro;
