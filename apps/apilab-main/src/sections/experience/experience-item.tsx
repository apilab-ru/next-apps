import { formatDate } from '@/helpers/formatDate';
import type { ExpItem } from './model';
import { getTranslator, type Language } from '@/i18n/i18n';
import translations from './translations.json';

interface ExperienceItemProps {
  item: ExpItem;
  language: Language;
}

function renderFormattedText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, index) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

export function ExperienceItem({ item, language }: ExperienceItemProps) {
  const { t, list } = getTranslator(translations, language);
  const itemPath = `items.${item.id}`;
  const descriptions = list(`${itemPath}.description`);

  return (
    <article className="experience__item">
      <div className="experience__heading">
        <img
          src={item.icon}
          className="experience__icon"
          width={32}
          height={32}
          loading="lazy"
          alt=""
        />
        <div className="experience__heading-text">
          <h3 className="experience__company">{t(`${itemPath}.company`)}</h3>
          <p className="experience__position">{t(`${itemPath}.position`)}</p>
          <span className="experience__period">
            <time dateTime={item.from}>{formatDate(item.from, language)}</time>
            {t('section.rangeConnector')}
            {item.to ? (
              <time dateTime={item.to}>{formatDate(item.to, language)}</time>
            ) : (
              t('section.present')
            )}
          </span>
        </div>
      </div>
      <ul className="experience__description">
        {descriptions.map((description) => (
          <li key={description}>{renderFormattedText(description)}</li>
        ))}
      </ul>
    </article>
  );
}

export default ExperienceItem;
