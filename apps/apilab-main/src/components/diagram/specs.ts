import type { DiagramId, DiagramSpec } from './model';

export const DIAGRAMS: Record<DiagramId, DiagramSpec> = {
  'bsab-import': {
    items: [
      { kind: 'section', id: 'collect', row: 1 },
      { kind: 'card', id: 'beatsaver', row: 2, col: 1, stacked: true },
      { kind: 'card', id: 'beatleader', row: 3, col: 1, stacked: true },
      { kind: 'card', id: 'discogs', row: 4, col: 1, stacked: true },
      { kind: 'card', id: 'importer', row: 2, col: 2, rowSpan: 3, arrow: true },
      {
        kind: 'card',
        id: 'database',
        row: 2,
        col: 3,
        rowSpan: 3,
        arrow: true,
        accent: true,
      },
      { kind: 'section', id: 'play', row: 5 },
      { kind: 'card', id: 'api', row: 6, col: 3 },
      { kind: 'card', id: 'website', row: 6, col: 2, arrow: true },
      { kind: 'card', id: 'companion', row: 6, col: 1, arrow: true },
    ],
    connectors: [
      { type: 'merge', rows: [2, 3, 4], col: 1 },
      { type: 'right', row: 2, rowSpan: 3, col: 2 },
      { type: 'down', row: 2, rowSpan: 4, col: 3, fromMiddle: true },
      { type: 'left', row: 6, col: 2 },
      { type: 'left', row: 6, col: 1 },
    ],
  },

  'crm-billing': {
    items: [
      { kind: 'card', id: 'teacher', row: 1, col: 1 },
      { kind: 'card', id: 'access', row: 1, col: 2, arrow: true },
      { kind: 'card', id: 'save', row: 1, col: 3, arrow: true },
      { kind: 'card', id: 'created', row: 3, col: 1, condition: true },
      {
        kind: 'card',
        id: 'repeated',
        row: 3,
        col: 2,
        condition: true,
        accent: true,
      },
      { kind: 'card', id: 'removed', row: 3, col: 3, condition: true },
      { kind: 'card', id: 'balance', row: 5, col: 'full', arrow: true },
    ],
    connectors: [
      { type: 'right', row: 1, col: 1 },
      { type: 'right', row: 1, col: 2 },
      {
        type: 'split',
        row: 2,
        from: 3,
        to: ['created', 'repeated', 'removed'],
      },
      // `repeated` changes nothing, so it has no arrow to the balance.
      { type: 'down', row: 4, col: 1 },
      { type: 'down', row: 4, col: 3 },
    ],
  },

  'filecab-sync': {
    items: [
      { kind: 'card', id: 'device', row: 1, col: 1 },
      { kind: 'card', id: 'sync', row: 1, col: 2, arrow: true },
      { kind: 'card', id: 'api', row: 1, col: 3, arrow: true },
      { kind: 'card', id: 'saved', row: 3, col: 1, condition: true },
      { kind: 'card', id: 'others', row: 5, col: 1, arrow: true },
      { kind: 'card', id: 'repeated', row: 3, col: 2, condition: true },
      {
        kind: 'card',
        id: 'conflict',
        row: 3,
        col: 3,
        condition: true,
        accent: true,
      },
      { kind: 'card', id: 'choice', row: 5, col: 3, arrow: true },
    ],
    connectors: [
      { type: 'right', row: 1, col: 1 },
      { type: 'right', row: 1, col: 2 },
      {
        type: 'split',
        row: 2,
        from: 3,
        to: ['saved', 'repeated', 'conflict'],
      },
      { type: 'down', row: 4, col: 1 },
      { type: 'down', row: 4, col: 3 },
    ],
  },

  'filecab-catalog': {
    items: [
      { kind: 'section', id: 'import', row: 1 },
      { kind: 'card', id: 'films', row: 2, col: 1, stacked: true },
      { kind: 'card', id: 'anime', row: 3, col: 1, stacked: true },
      { kind: 'card', id: 'job', row: 2, col: 2, rowSpan: 2, arrow: true },
      {
        kind: 'card',
        id: 'match',
        row: 2,
        col: 3,
        rowSpan: 2,
        arrow: true,
        accent: true,
      },
      { kind: 'section', id: 'enrichment', row: 4 },
      { kind: 'card', id: 'wikipedia', row: 5, col: 1 },
      { kind: 'card', id: 'enrich', row: 5, col: 2, arrow: true },
      { kind: 'card', id: 'catalog', row: 5, col: 3, condition: true },
      { kind: 'card', id: 'libraries', row: 7, col: 'full', arrow: true },
    ],
    connectors: [
      { type: 'merge', rows: [2, 3], col: 1 },
      { type: 'right', row: 2, rowSpan: 2, col: 2 },
      { type: 'down', row: 2, rowSpan: 3, col: 3, fromMiddle: true },
      { type: 'right', row: 5, col: 1 },
      { type: 'right', row: 5, col: 2 },
      { type: 'down', row: 6, col: 3 },
    ],
  },

  'filecab-posters': {
    wideGaps: true,
    items: [
      { kind: 'section', id: 'daily', row: 1 },
      { kind: 'card', id: 'worker', row: 2, col: 1 },
      { kind: 'card', id: 'second', row: 2, col: 2, arrow: true },
      { kind: 'card', id: 'store', row: 2, col: 3, arrow: true },
      { kind: 'section', id: 'open', row: 3 },
      { kind: 'card', id: 'test', row: 4, col: 1 },
      { kind: 'card', id: 'direct', row: 4, col: 2, condition: true },
      { kind: 'card', id: 'backup', row: 6, col: 1, condition: true },
      {
        kind: 'card',
        id: 'download',
        row: 6,
        col: 2,
        condition: true,
        accent: true,
      },
      {
        kind: 'card',
        id: 'poster',
        row: 4,
        col: 3,
        rowSpan: 3,
        stretch: true,
        arrow: true,
      },
    ],
    connectors: [
      { type: 'right', row: 2, col: 1 },
      { type: 'right', row: 2, col: 2 },
      { type: 'right', row: 4, col: 1, label: 'direct' },
      { type: 'right', row: 4, col: 2 },
      { type: 'down', row: 5, col: 1, label: 'backup' },
      { type: 'right', row: 6, col: 1, label: 'download' },
      { type: 'right', row: 6, col: 2 },
      { type: 'under', row: 7, from: 1, to: 3, label: 'works' },
    ],
  },
};

export const DIAGRAM_IDS = Object.keys(DIAGRAMS) as DiagramId[];
