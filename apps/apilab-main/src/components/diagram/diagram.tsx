import type { CSSProperties } from 'react';
import { getTranslator, type Language } from '@/i18n/i18n';
import type {
  DiagramCard,
  DiagramColumn,
  DiagramConnector,
  DiagramId,
  DiagramItem,
  DiagramSpec,
} from './model';
import { DIAGRAMS } from './specs';
import translations from './translations.json';
import './diagram.scss';

type Arm = 'n' | 's' | 'e' | 'w';

/** One cell-sized piece of a connector, drawn as lines from its centre. */
interface Segment {
  key: string;
  row: number;
  rowSpan?: number;
  /** Grid column line: card columns are 1, 3, 5; gaps are 2 and 4. */
  column: number;
  arms: Arm[];
  arrow?: Arm;
  label?: string;
  variant: 'horizontal' | 'down' | 'merge' | 'split' | 'under';
  fromMiddle?: boolean;
}

interface DiagramProps {
  id: DiagramId;
  language: Language;
  /** The title is shown elsewhere, for example in a `<summary>`. */
  hideTitle?: boolean;
}

const cardColumn = (col: DiagramColumn) => col * 2 - 1;
const gapColumn = (col: number) => col * 2;

const gridRow = (row: number, rowSpan = 1) =>
  rowSpan > 1 ? `${row} / span ${rowSpan}` : `${row}`;

const isCard = (item: DiagramItem): item is DiagramCard => item.kind === 'card';

export function getDiagramTitle(id: DiagramId, language: Language) {
  return getTranslator(translations, language).t(`${id}.title`);
}

function rowTemplate(spec: DiagramSpec) {
  const lastRow = Math.max(
    ...spec.items.map((item) =>
      isCard(item) ? item.row + (item.rowSpan ?? 1) - 1 : item.row,
    ),
    ...spec.connectors.map((connector) =>
      'rows' in connector
        ? Math.max(...connector.rows)
        : connector.row +
          ('rowSpan' in connector ? (connector.rowSpan ?? 1) : 1) -
          1,
    ),
  );

  const contentRows = new Set(
    spec.items
      .filter((item) => !isCard(item) || (item.rowSpan ?? 1) === 1)
      .map((item) => item.row),
  );
  const splitRows = new Set(
    spec.connectors.flatMap((connector) =>
      connector.type === 'split' ? [connector.row] : [],
    ),
  );

  return Array.from({ length: lastRow }, (_, index) => {
    const row = index + 1;
    if (contentRows.has(row)) return 'auto';
    if (splitRows.has(row)) return 'minmax(96px, auto)';
    return 'minmax(48px, auto)';
  }).join(' ');
}

function toSegments(
  connector: DiagramConnector,
  index: number,
  cards: DiagramCard[],
  label: (key: string) => string,
): Segment[] {
  const key = `${connector.type}-${index}`;

  switch (connector.type) {
    case 'right':
    case 'left':
      return [
        {
          key,
          row: connector.row,
          rowSpan: connector.rowSpan,
          column: gapColumn(connector.col),
          arms: ['w', 'e'],
          arrow: connector.type === 'right' ? 'e' : 'w',
          label: connector.label && label(connector.label),
          variant: 'horizontal',
        },
      ];

    case 'down': {
      const span = connector.rowSpan ?? 1;
      const source = connector.fromMiddle
        ? cards.find(
            (card) =>
              card.row === connector.row &&
              card.col === connector.col &&
              (card.rowSpan ?? 1) < span,
          )
        : undefined;

      if (source) {
        // Starts at the middle of the centred card, which covers its first
        // rows, and continues through the rest of the rows to the target.
        const sourceSpan = source.rowSpan ?? 1;
        return [
          {
            key: `${key}-source`,
            row: connector.row,
            rowSpan: sourceSpan,
            column: cardColumn(connector.col),
            arms: ['s'],
            variant: 'down',
            fromMiddle: true,
          },
          {
            key,
            row: connector.row + sourceSpan,
            rowSpan: span - sourceSpan,
            column: cardColumn(connector.col),
            arms: ['n', 's'],
            arrow: 's',
            label: connector.label && label(connector.label),
            variant: 'down',
          },
        ];
      }

      return [
        {
          key,
          row: connector.row,
          rowSpan: connector.rowSpan,
          column: cardColumn(connector.col),
          arms: ['n', 's'],
          arrow: 's',
          label: connector.label && label(connector.label),
          variant: 'down',
          fromMiddle: connector.fromMiddle,
        },
      ];
    }

    case 'merge': {
      const rows = [...connector.rows].sort((a, b) => a - b);
      const first = rows[0];
      const last = rows[rows.length - 1];
      const sources = rows.map<Segment>((row) => ({
        key: `${key}-${row}`,
        row,
        column: gapColumn(connector.col),
        arms: [
          'w',
          ...(row > first ? (['n'] as const) : []),
          ...(row < last ? (['s'] as const) : []),
        ],
        variant: 'merge',
      }));
      return [
        ...sources,
        {
          key: `${key}-target`,
          row: first,
          rowSpan: last - first + 1,
          column: gapColumn(connector.col),
          arms: ['e'],
          arrow: 'e',
          variant: 'merge',
        },
      ];
    }

    case 'split': {
      const targets = connector.to.map((id) => {
        const card = cards.find((item) => item.id === id);
        if (!card || card.col === 'full') {
          throw new Error(`Split target "${id}" must be a card in a column`);
        }
        return { col: card.col, label: label(id) };
      });
      const columns = [connector.from, ...targets.map((target) => target.col)];
      const start = cardColumn(Math.min(...columns) as DiagramColumn);
      const end = cardColumn(Math.max(...columns) as DiagramColumn);

      return Array.from({ length: end - start + 1 }, (_, offset) => {
        const column = start + offset;
        const target = targets.find(
          (item) => cardColumn(item.col) === column,
        );
        const arms: Arm[] = [];
        if (column > start) arms.push('w');
        if (column < end) arms.push('e');
        if (column === cardColumn(connector.from)) arms.push('n');
        if (target) arms.push('s');
        return {
          key: `${key}-${column}`,
          row: connector.row,
          column,
          arms,
          arrow: target ? 's' : undefined,
          label: target?.label,
          variant: 'split',
        };
      });
    }

    case 'under': {
      const from = cardColumn(connector.from);
      const to = cardColumn(connector.to);
      const start = Math.min(from, to);
      const end = Math.max(from, to);
      const step = from < to ? 1 : -1;
      // The label goes on the first card column between the two ends,
      // or on the gap next to `from` when the columns are neighbours.
      const labelColumn =
        end - start > 2 ? from + 2 * step : from + step;

      return Array.from({ length: end - start + 1 }, (_, offset) => {
        const column = start + offset;
        const arms: Arm[] = [];
        if (column > start) arms.push('w');
        if (column < end) arms.push('e');
        if (column === from || column === to) arms.push('n');
        return {
          key: `${key}-${column}`,
          row: connector.row,
          column,
          arms,
          arrow: column === to ? 'n' : undefined,
          label:
            column === labelColumn && connector.label
              ? label(connector.label)
              : undefined,
          variant: 'under',
        };
      });
    }
  }
}

export function Diagram({ id, language, hideTitle = false }: DiagramProps) {
  const spec = DIAGRAMS[id];
  const { t } = getTranslator(translations, language);
  const title = t(`${id}.title`);
  const condition = (key: string) => t(`${id}.conditions.${key}`);
  const cards = spec.items.filter(isCard);

  const segments = spec.connectors.flatMap((connector, index) =>
    toSegments(connector, index, cards, condition),
  );

  const gridStyle = {
    '--diagram-rows': rowTemplate(spec),
  } as CSSProperties;

  return (
    <figure
      className={`diagram${spec.wideGaps ? ' diagram--wide-gaps' : ''}`}
      aria-label={hideTitle ? title : undefined}
    >
      {!hideTitle && (
        <figcaption className="diagram__title">{title}</figcaption>
      )}

      <div className="diagram__grid" style={gridStyle}>
        {spec.items.map((item) => {
          if (!isCard(item)) {
            return (
              <p
                key={`section-${item.id}`}
                className="diagram__section"
                style={{ gridRow: gridRow(item.row) }}
              >
                {t(`${id}.sections.${item.id}`)}
              </p>
            );
          }

          const className = [
            'diagram__node',
            item.rowSpan && item.rowSpan > 1 && !item.stretch
              ? 'diagram__node--centred'
              : '',
            item.stacked ? 'diagram__node--stacked' : '',
            item.arrow ? 'diagram__node--arrow' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <div
              key={`card-${item.id}`}
              className={className}
              style={{
                gridRow: gridRow(item.row, item.rowSpan),
                gridColumn:
                  item.col === 'full' ? '1 / -1' : cardColumn(item.col),
              }}
            >
              {item.condition && (
                <p className="diagram__condition">{condition(item.id)}</p>
              )}
              <div
                className={`diagram__card${
                  item.accent ? ' diagram__card--accent' : ''
                }`}
              >
                <p className="diagram__card-title">
                  {t(`${id}.cards.${item.id}.title`)}
                </p>
                <p className="diagram__card-text">
                  {t(`${id}.cards.${item.id}.text`)}
                </p>
              </div>
            </div>
          );
        })}

        {segments.map((segment) => (
          <div
            key={segment.key}
            aria-hidden="true"
            className={[
              'diagram__line',
              `diagram__line--${segment.variant}`,
              segment.fromMiddle ? 'diagram__line--from-middle' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            style={{
              gridRow: gridRow(segment.row, segment.rowSpan),
              gridColumn: segment.column,
            }}
          >
            {segment.arms.map((arm) => (
              <span
                key={arm}
                className={`diagram__arm diagram__arm--${arm}${
                  segment.arrow === arm ? ' diagram__arm--arrow' : ''
                }`}
              />
            ))}
            {segment.label && (
              <span className="diagram__label">{segment.label}</span>
            )}
          </div>
        ))}
      </div>
    </figure>
  );
}

export default Diagram;
