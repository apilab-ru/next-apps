import Image from 'next/image';
import { formatDate } from '@/helpers/formatDate';
import { formatDuration } from '@/helpers/formatDuration';
import type { ExpItem } from './model';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';

interface ExperienceItemProps {
  item: ExpItem;
  language: Language;
}

export function ExperienceItem({ item, language }: ExperienceItemProps) {
  const { t, list } = getTranslator(translations, language);
  const itemPath = `items.${item.id}`;
  const descriptions = list(`${itemPath}.description`);
  const tooltipId = `experience-duration-${item.from}`;

  return (
    <article className="experience__item">
      <span className="experience__marker" aria-hidden="true" />
      <div className="experience__heading">
        <div>
          <h3 className="experience__company">
            <span className="experience__company-logo">
              <Image src={item.logo} alt="" width={22} height={22} />
            </span>
            {t(`${itemPath}.company`)}
          </h3>
          <p className="experience__position">
            {t(`${itemPath}.position`)}
          </p>
        </div>
        <span
          className="experience__period"
          tabIndex={0}
          aria-describedby={tooltipId}
        >
          <time dateTime={item.from}>{formatDate(item.from, language)}</time>
          {' — '}
          {item.to ? (
            <time dateTime={item.to}>{formatDate(item.to, language)}</time>
          ) : (
            t('section.present')
          )}
          <span
            className="experience__duration-tooltip"
            id={tooltipId}
            role="tooltip"
          >
            {formatDuration(item.from, item.to, language)}
          </span>
        </span>
      </div>
      <ul className="experience__description">
        {descriptions.map((description) => (
          <li key={description}>{description}</li>
        ))}
      </ul>
    </article>
  );
}

export default ExperienceItem;
