/// <reference types="office-js" />

export type ActMode = 'accept' | 'reject';
export type AcceptMode = 'auto' | ActMode;
export type TrackMode = Word.Document['changeTrackingMode'];

export interface ParaText {
  display: string;
  current: string;
  original: string;
}

/** One document paragraph in its three views, with the words of each view. */
export interface ParaView extends ParaText {
  index: number;
  currentWords: string[];
  displayWords: string[];
  originalWords: string[];
}

/** A paragraph as Accept left it; block entries outside the clause carry display only. */
export interface ParaState {
  display: string;
  current: string | null;
  original: string | null;
  changes: string[] | null;
  comments?: string[] | null;
}

// Field names match the copies the page script saved, so a copy stored before the port still restores.
export interface SavedPara extends ParaText {
  i: number;
  ox: string;
  changes: string[];
  comments: string[] | null;
  list: string | null;
  after: ParaState | null;
}

export interface BlockCopy {
  first: number;
  last: number;
  ox: string;
  before: ParaText[];
  lastAfter?: number;
  after?: ParaState[];
}

export interface CopyContext {
  first: number;
  last: number;
  before: string | null;
  after: string | null;
}

export interface SavedTarget {
  type: string;
  author: string;
  date: string;
  text: string;
}

export interface SavedCopy {
  v: 1;
  kind: 'cp-accept';
  mode: ActMode;
  row: string;
  title: string;
  doc: string;
  at: number;
  version: string;
  me: string | null;
  restore: 'block' | 'content';
  paras: SavedPara[];
  block: BlockCopy | null;
  ctx: CopyContext | null;
  targets: SavedTarget[];
  span: { first: number; last: number };
  docParas: { before: number; after: number | null };
  result: { acted: number; left: number; problems: number } | null;
}

/** One pending tracked change in one clause paragraph, as plain data. */
export interface ChangeInfo {
  para: number;
  type: string;
  author: string;
  date: string;
  text: string;
  isIns: boolean;
  isDel: boolean;
  isFmt: boolean;
  /** offset of the change in the paragraph's displayed text */
  off: number;
  len: number;
  /** the change runs across a paragraph mark */
  cross: boolean;
  inSpan: boolean;
  key: string;
  mine: boolean;
  probe: boolean;
}

export interface ChangeEntry extends ChangeInfo {
  tc: Word.TrackedChange;
}

export interface ClauseWindow {
  start: number;
  end: number;
  whole: boolean;
}

export interface Region {
  first: number;
  last: number;
  anchor: number;
  hit: number;
  coverage: number;
}

export interface AcceptResult {
  status: string;
  code?: string;
  reason?: string;
  count?: number;
  total?: number;
  authors?: string[];
  ownKept?: number;
  outsideKept?: number;
  commentsGone?: number;
  changed?: boolean;
  undoLocalOnly?: boolean;
  paragraphIndex?: number;
}

export interface UndoResult {
  status: string;
  code: string;
  reason: string;
  count?: number;
  authors?: string[];
  issues?: string[];
  commentsChecked?: boolean;
  where?: string;
  rolledBack?: boolean;
}

/** Shared across one run so the outer error handler can put Track Changes back. */
export interface RunState {
  userTrack: TrackMode | null;
  touched: boolean;
  trace: string[];
}
