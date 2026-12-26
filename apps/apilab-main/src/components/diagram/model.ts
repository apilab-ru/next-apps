export type DiagramId =
  | 'bsab-import'
  | 'crm-billing'
  | 'filecab-sync'
  | 'filecab-catalog'
  | 'filecab-posters';

/** One of the three card columns. */
export type DiagramColumn = 1 | 2 | 3;

/** A gap between card columns: the gap after column 1 or after column 2. */
export type DiagramGap = 1 | 2;

/** A label above a group of cards. Texts: `sections.<id>`. */
export interface DiagramSection {
  kind: 'section';
  id: string;
  row: number;
}

/** A card. Texts: `cards.<id>.title`, `cards.<id>.text`. */
export interface DiagramCard {
  kind: 'card';
  id: string;
  row: number;
  col: DiagramColumn | 'full';
  /** Covers several rows and is centred in them. */
  rowSpan?: number;
  /** Fills all rows of `rowSpan` instead of being centred. */
  stretch?: boolean;
  /** One of several sources placed under each other. */
  stacked?: boolean;
  /** The one highlighted card of the diagram. */
  accent?: boolean;
  /** Narrow layout: draw an arrow from the previous card. */
  arrow?: boolean;
  /** Narrow layout: show `conditions.<id>` above the card. */
  condition?: boolean;
}

export type DiagramItem = DiagramSection | DiagramCard;

/** Horizontal arrow in the gap after `col`. */
export interface DiagramHorizontalConnector {
  type: 'right' | 'left';
  row: number;
  rowSpan?: number;
  col: DiagramGap;
  /** Key in `conditions`. */
  label?: string;
}

/** Vertical arrow down the middle of `col`. */
export interface DiagramDownConnector {
  type: 'down';
  row: number;
  rowSpan?: number;
  col: DiagramColumn;
  /** Starts behind a centred card that covers the first rows. */
  fromMiddle?: boolean;
  /** Key in `conditions`. */
  label?: string;
}

/** Several stacked cards in `rows` joined into one card after the gap. */
export interface DiagramMergeConnector {
  type: 'merge';
  rows: number[];
  col: DiagramGap;
}

/** One card above `row` split into several cards below it. */
export interface DiagramSplitConnector {
  type: 'split';
  row: number;
  from: DiagramColumn;
  /** Target card ids; each branch is labelled with the card's condition. */
  to: string[];
}

/** A line under the cards in `row`, going up into column `to`. */
export interface DiagramUnderConnector {
  type: 'under';
  row: number;
  from: DiagramColumn;
  to: DiagramColumn;
  /** Key in `conditions`. */
  label?: string;
}

export type DiagramConnector =
  | DiagramHorizontalConnector
  | DiagramDownConnector
  | DiagramMergeConnector
  | DiagramSplitConnector
  | DiagramUnderConnector;

export interface DiagramSpec {
  /** Sections and cards in reading order (narrow layout, screen readers). */
  items: DiagramItem[];
  /** Lines for the wide layout only. */
  connectors: DiagramConnector[];
  /** Wider gaps for labels on horizontal arrows. */
  wideGaps?: boolean;
}
