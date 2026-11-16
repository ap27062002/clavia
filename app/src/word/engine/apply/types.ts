import type { ApplyCode } from './outcome/messages';

export type ApplyStatus =
  | 'verified'
  | 'applied'
  | 'verification-failed'
  | 'skipped'
  | 'preflight-failed'
  | 'unsafe'
  | 'error';

/** true added, 'exists' already on the clause, 'blocked' Word refused (NotAllowed), false failed. */
export type CommentOutcome = true | 'exists' | 'blocked' | false;

export interface ApplyResult {
  status: ApplyStatus;
  reason?: string;
  /** An explicit message code; wins over the one derived from status and reason. */
  code?: ApplyCode;
  /** The failure happened after the edit was committed, so it is never "read-only". */
  afterWrite?: boolean;
  paragraphIndex?: number;
  srcHash?: string;
  tracked?: boolean;
  /** The clause's paragraphs as the read-back found them, as keys: Undo refuses once they differ (B1.11). */
  afterKeys?: string[];
}

/** One document paragraph as the locator reads it: displayed text (struck words fused in) and clean text. */
export interface DocParagraph {
  index: number;
  display: string;
  current: string;
  keysD: string[];
  keysC: string[];
}

/** Replace before[from..to) with text; from === to is an insertion. */
export interface Op {
  from: number;
  to: number;
  text: string;
}

export interface Candidate {
  index: number;
  cov: number;
  fit: number;
  hits: number;
  plen: number;
  /** Set on a multi-paragraph window candidate: the paragraph the window ends at. */
  winEnd?: number;
}

export interface LineInfo {
  n: number;
  line: string;
  keys: string[];
  cands: Candidate[];
  all: Candidate[];
}
