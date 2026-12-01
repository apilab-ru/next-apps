import './skills.scss';
import { SkillIcon } from './icons';
import SkillsToggle from './skills-toggle';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';

const mainSkills = [
  { skill: 'TypeScript', class: 'typescript' },
  { skill: 'Angular', class: 'angular' },
  { skill: 'React', class: 'react' },
  { skill: 'Next.js', class: 'nextdotjs' },
  { skill: 'RxJS', class: 'reactivex' },
  { skill: 'NgRx', class: 'ngrx' },
];

const otherSkills = [
  { skill: 'JavaScript', class: 'javascript' },
  { skill: 'HTML5', class: 'html5' },
  { skill: 'CSS', class: 'css' },
  { skill: 'Node.js', class: 'nodejs' },
  { skill: 'Docker', class: 'docker' },
  { skill: 'Git', class: 'git' },
  { skill: 'ESLint', class: 'eslint' },
  { skill: 'Jest', class: 'jest' },
  { skill: 'Npm', class: 'npm' },
  { skill: 'Nx', class: 'nx' },
  { skill: 'Prettier', class: 'prettier' },
  { skill: 'Webpack', class: 'webpack' },
];

function SkillsRow({ skills }: { skills: typeof mainSkills }) {
  return (
    <div className="skills__row">
      {skills.map((item) => (
        <div className="skills__item" key={item.class}>
          <SkillIcon
            className={'skills__icon --' + item.class}
            name={item.class}
          />
          <div className="skills__title">{item.skill}</div>
        </div>
      ))}
    </div>
  );
}

export function Skills({ language }: { language: Language }) {
  const { t } = getTranslator(translations, language);

  return (
    <section className="skills" id="skills" data-scroll-section>
      <h2 className="section-title">{t('sectionTitle')}</h2>

      <SkillsRow skills={mainSkills} />

      <SkillsToggle
        showMoreLabel={t('showMoreSkills')}
        showCoreLabel={t('showCoreSkills')}
      >
        <SkillsRow skills={otherSkills} />
      </SkillsToggle>
    </section>
  );
}

export default Skills;
