export interface ExpItem {
  id: string;
  from: string;
  to: string | null;
}

const EXP: ExpItem[] = [
  {
    id: 'tbank',
    from: '2024-07-01',
    to: '2026-08-27',
  },
  {
    id: 'skillbox',
    from: '2023-02-01',
    to: '2024-06-01',
  },
  {
    id: 'skyeng',
    from: '2019-10-01',
    to: '2023-02-01',
  },
  {
    id: 'simbirsoft',
    from: '2019-08-01',
    to: '2019-09-01',
  },
  {
    id: 'haulmont',
    from: '2018-02-01',
    to: '2019-07-01',
  },
  {
    id: 'intrum',
    from: '2015-08-01',
    to: '2018-02-01',
  },
  {
    id: 'parusMedia',
    from: '2013-12-01',
    to: '2015-08-01',
  },
];

const PREVIEW_IDS = new Set(['tbank', 'skillbox', 'skyeng', 'intrum']);

export const PREVIEW_EXPERIENCE = EXP.filter((item) =>
  PREVIEW_IDS.has(item.id),
);
export const EXTRA_EXPERIENCE = EXP.filter(
  (item) => !PREVIEW_IDS.has(item.id),
);
