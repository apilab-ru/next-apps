import './skills.scss';
import { SkillIcon } from './icons';
import SkillsToggle from './skills-toggle';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';

interface Skill {
  skill: string;
  icon: string;
}

const mainSkills: Skill[] = [
  { skill: 'TypeScript', icon: 'typescript' },
  { skill: 'JavaScript', icon: 'javascript' },
  { skill: 'Angular', icon: 'angular' },
  { skill: 'React', icon: 'react' },
  { skill: 'Next.js', icon: 'nextdotjs' },
  { skill: 'RxJS', icon: 'reactivex' },
];

const skillCategories: { key: string; skills: Skill[] }[] = [
  {
    key: 'frontend',
    skills: [
      { skill: 'HTML5', icon: 'html5' },
      { skill: 'CSS', icon: 'css' },
      { skill: 'NgRx', icon: 'ngrx' },
      { skill: 'MobX', icon: 'mobx' },
      { skill: 'TanStack Query', icon: 'tanstackquery' },
    ],
  },
  {
    key: 'architecture',
    skills: [
      { skill: 'Nx', icon: 'nx' },
      { skill: 'Vite', icon: 'vite' },
      { skill: 'Webpack', icon: 'webpack' },
      { skill: 'Microfrontends', icon: 'microfrontends' },
      { skill: 'SSR / SSG', icon: 'ssr-ssg' },
    ],
  },
  {
    key: 'testing',
    skills: [
      { skill: 'Jest', icon: 'jest' },
      { skill: 'Playwright', icon: 'playwright' },
      { skill: 'Cypress', icon: 'cypress' },
      { skill: 'Storybook', icon: 'storybook' },
    ],
  },
  {
    key: 'backend',
    skills: [
      { skill: 'Node.js', icon: 'nodejs' },
      { skill: 'NestJS', icon: 'nestjs' },
      { skill: 'PHP', icon: 'php' },
      { skill: 'Symfony', icon: 'symfony' },
      { skill: 'PostgreSQL', icon: 'postgresql' },
      { skill: 'Docker', icon: 'docker' },
      { skill: 'Git', icon: 'git' },
      { skill: 'GitLab CI/CD', icon: 'gitlab' },
      { skill: 'Sentry', icon: 'sentry' },
    ],
  },
  {
    key: 'realtime',
    skills: [
      { skill: 'WebSocket', icon: 'websocket' },
      { skill: 'WebRTC', icon: 'webrtc' },
      { skill: 'Long Polling', icon: 'long-polling' },
      { skill: 'Firebase', icon: 'firebase' },
    ],
  },
];

export function Skills({ language }: { language: Language }) {
  const { t } = getTranslator(translations, language);

  return (
    <section className="skills" id="skills" data-scroll-section>
      <h2 className="section-title">{t('sectionTitle')}</h2>

      <div className="skills__row">
        {mainSkills.map((item) => (
          <div className="skills__item" key={item.icon}>
            <SkillIcon
              className={'skills__icon --' + item.icon}
              name={item.icon}
            />
            <div className="skills__title">{item.skill}</div>
          </div>
        ))}
      </div>

      <SkillsToggle
        showMoreLabel={t('showMoreSkills')}
        showCoreLabel={t('showCoreSkills')}
      >
        <div className="skills__categories">
          {skillCategories.map((category) => (
            <div className="skills__category" key={category.key}>
              <h3
                className="skills__category-title"
                id={`skills-${category.key}`}
              >
                {t(`categories.${category.key}`)}
              </h3>
              <ul
                className="skills__list"
                aria-labelledby={`skills-${category.key}`}
              >
                {category.skills.map((item) => (
                  <li className="skills__list-item" key={item.icon}>
                    <SkillIcon
                      className={'skills__icon skills__icon--small --' + item.icon}
                      name={item.icon}
                    />
                    {item.skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SkillsToggle>
    </section>
  );
}

export default Skills;
