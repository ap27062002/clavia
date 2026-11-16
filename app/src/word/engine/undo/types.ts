export type UndoStatus =
  | 'reverted'
  | 'nothing'
  | 'comment-only'
  | 'untracked'
  | 'not-found'
  | 'unsafe'
  | 'error'
  | 'changed-since';

/** What the Word part of the undo found and did, before it becomes an outcome. */
export interface UndoResult {
  status: UndoStatus;
  reason?: string;
  rejected?: number;
  removed?: number;
  review?: boolean;
  acceptedGone?: number;
}

/** The two wordings the undo matches redlines against, resolved once from the clause. */
export interface UndoTexts {
  originalText: string;
  updatedText: string;
  origSq: string;
  propSq: string;
}

/** One document paragraph as the locator scores it: display text and "Current" (reviewed) text. */
export interface ParaKeys {
  index: number;
  current: string;
  keysD: string[];
  keysC: string[];
}
