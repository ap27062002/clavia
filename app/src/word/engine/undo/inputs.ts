import { diffSide } from '../text/diffHtml';
import { isNullish, squash } from '../text/normalize';
import type { ClauseRecord, EngineClause } from '../types';
import type { UndoTexts } from './types';
import { cleanSpacesUndo, cleanValue, squashKey } from './undoText';

const DEFAULT_COMMENT = 'Revised to reflect our position on this clause.';

/**
 * ORIGINAL is the diff's original side (the clause as the document read before the apply), else
 * the analysis's clauseText. PROPOSED is the reader's edit when there is one, else the diff's
 * updated side when the diff changes anything, else the proposal - so the undo matches whichever
 * wording was applied.
 */
export function resolveUndoTexts(clause: EngineClause): UndoTexts {
  const diffHtml = clause.diffHtml || '';
  const fromDiffOriginal = cleanSpacesUndo(diffSide(diffHtml, 'original')).trim();
  const fromDiffUpdated = cleanSpacesUndo(diffSide(diffHtml, 'updated')).trim();
  const diffHasChange = Boolean(diffHtml) && squash(fromDiffOriginal) !== squash(fromDiffUpdated);
  const originalText = fromDiffOriginal || cleanSpacesUndo(clause.clauseText || '').trim();
  const rawUpdated = pickRawUpdated(clause, diffHasChange, fromDiffUpdated);
  const updatedText = isNullish(rawUpdated) ? '' : cleanSpacesUndo(rawUpdated).trim();
  return {
    originalText,
    updatedText,
    origSq: squashKey(originalText),
    propSq: squashKey(updatedText),
  };
}

function pickRawUpdated(clause: EngineClause, diffHasChange: boolean, fromDiffUpdated: string) {
  if (clause.editedText !== undefined) return clause.editedText;
  if (diffHasChange) return fromDiffUpdated;
  return clause.proposedText || fromDiffUpdated;
}

/**
 * [P5] The comment texts "Apply with comment" may have added: the one built like the apply builds
 * it (rationale or default), and the exact text the apply recorded - the reader's own typed comment.
 */
export function commentKeys(clause: EngineClause, record: ClauseRecord | undefined): string[] {
  const builtText = (cleanValue(clause.rationale) || DEFAULT_COMMENT).slice(0, 2000);
  // a comment added later on the applied card is the card's too (QA, 16 Nov)
  const later = Array.isArray(record?.commentTexts) ? record.commentTexts.map((text) => cleanValue(text)) : [];
  return [cleanValue(builtText), cleanValue(record?.commentText), ...later].filter(Boolean);
}
