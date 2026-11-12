import { splitDiff } from '../../text/diffHtml';
import { cleanSpaces, isNullish, squash } from '../../text/normalize';
import type { ApplyMode, EngineClause } from '../../types';

export interface ClauseInputs {
  /** The clause as the document reads it: used only to FIND it. */
  originalText: string;
  /** What the clause must become; '' with an edit means "delete the clause". */
  updatedText: string;
  hasEdit: boolean;
  /** The proposal before cleaning, to tell "no proposal" from an attorney's empty edit. */
  rawUpdated: string | undefined;
  source: 'edit' | 'diff' | 'proposal';
}

export function resolveInputs(clause: EngineClause): ClauseInputs {
  const diff = splitDiff(clause.diffHtml, squash);
  const originalText = diff.original || cleanSpaces(clause.clauseText ?? '').trim();
  const hasEdit = clause.editedText !== undefined;
  let rawUpdated: string | undefined = clause.editedText;
  if (!hasEdit) {
    // [PAIRING] a redline with no coloured spans has identical sides; the proposal is the wording
    rawUpdated = diff.hasChange ? diff.updated : clause.proposedText || diff.updated;
  }
  let source: ClauseInputs['source'] = 'proposal';
  if (hasEdit) source = 'edit';
  else if (diff.hasChange) source = 'diff';
  return {
    originalText,
    updatedText: isNullish(rawUpdated) ? '' : cleanSpaces(rawUpdated).trim(),
    hasEdit,
    rawUpdated,
    source,
  };
}

export const DEFAULT_COMMENT = 'Revised to reflect our position on this clause.';

export interface ModeFlags {
  track: boolean;
  wantComment: boolean;
  commentText: string;
  /**
   * Only the comment: the clause was applied already and is found by the wording put in, so
   * nothing is edited or accepted (LB-607). Set by applyClause, never by a mode string.
   */
  commentOnly?: boolean;
}

export function cleanComment(value: string | undefined): string {
  if (value === undefined || /^(null|undefined|none)$/i.test(value.trim())) return '';
  return value.replace(/\s+/g, ' ').trim();
}

/** Untracked modes write directly and put the user's Track Changes setting back afterwards. */
export function resolveMode(
  mode: ApplyMode,
  commentText: string | undefined,
  rationale?: string,
): ModeFlags {
  return {
    track: !/untrack|without|no.?track|direct/.test(mode),
    wantComment: /comment/.test(mode),
    commentText: (cleanComment(commentText) || cleanComment(rationale) || DEFAULT_COMMENT).slice(
      0,
      2000,
    ),
  };
}
