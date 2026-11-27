import {
  type DocsRequest,
  type Location,
  type Range,
  requestKind,
  SUGGEST_REFUSED_REQUESTS,
  type TextStyle,
  type WriteControl,
} from '../docsApi';
import type { Place } from '../model/readModel';
import type { DocEdit } from './mapOps';

// Every request the engine sends, built here and nowhere else, as pure data. The transport sends
// them; the fake applies them; nothing here talks to Google.

/** The tab and segment every range of one clause carries. */
export interface Where {
  tabId: string;
  segmentId?: string;
}

const scoped = <TValue extends object>(value: TValue, where: Where): TValue & Partial<Where> => ({
  ...value,
  ...(where.tabId ? { tabId: where.tabId } : {}),
  ...(where.segmentId ? { segmentId: where.segmentId } : {}),
});

export const rangeAt = (where: Where, startIndex: number, endIndex: number): Range =>
  scoped({ startIndex, endIndex }, where);

const locationAt = (where: Where, index: number): Location => scoped({ index }, where);

/**
 * The edits as requests, the last in the document first. Each op inserts its new words at the
 * END of the words it strikes, then strikes them: as a suggestion, the old words read struck
 * through and the new ones follow, and the strike never moves the insert's index.
 */
export function editRequests(edits: DocEdit[], where: Where): DocsRequest[] {
  const requests: DocsRequest[] = [];
  for (const edit of edits) {
    if (edit.text) requests.push({ insertText: { location: locationAt(where, edit.insertAt), text: edit.text } });
    for (const [from, to] of [...edit.deletes].reverse()) {
      requests.push({ deleteContentRange: { range: rangeAt(where, from, to) } });
    }
  }
  return requests;
}

/** A comment anchored to the clause's words (InsertCommentRequest). */
export const commentRequest = (where: Where, startIndex: number, endIndex: number, content: string): DocsRequest => ({
  insertComment: { content, range: rangeAt(where, startIndex, endIndex) },
});

/**
 * Undo of this pane's own apply: its suggestions DELETED, not rejected. Google allows only their
 * author to delete one, which is the point: an id that is someone else's is refused, not taken
 * back. Whether delete leaves any trace a reject would not is not confirmed (the spike's check 2).
 */
export function undoOwnRequests(suggestionIds: string[], commentId: string | undefined): DocsRequest[] {
  return [
    ...suggestionIds.map((suggestionId): DocsRequest => ({ deleteSuggestion: { suggestionId } })),
    ...(commentId ? [{ deleteComment: { commentId } }] : []),
  ];
}

/** Accept or reject the other side's suggestions by id. */
export function settleRequests(suggestionIds: string[], mode: 'accept' | 'reject'): DocsRequest[] {
  return suggestionIds.map((suggestionId): DocsRequest =>
    mode === 'accept' ? { acceptSuggestion: { suggestionId } } : { rejectSuggestion: { suggestionId } },
  );
}

/** A stretch of saved words and the text style they had. */
export interface SavedRun {
  text: string;
  style: TextStyle;
}

/**
 * Puts saved words back over [start, end), then sets each run's text style back. The fields mask
 * names every field any run had, so a field one run had and the next did not is cleared on the
 * next, not inherited. Paragraph styles are not restored. As a suggestion, the words go in at the
 * END and the range is struck after, as an apply writes (old struck, then new); as an edit, the
 * range is cleared first and the words typed in at its start.
 */
export function restoreRequests(
  where: Where,
  range: { start: number; end: number },
  runs: SavedRun[],
  suggest = false,
): DocsRequest[] {
  const { start, end } = range;
  const text = runs.map((run) => run.text).join('');
  const fields = [...new Set(runs.flatMap((run) => Object.keys(run.style)))].sort();
  const strike: DocsRequest[] = end > start ? [{ deleteContentRange: { range: rangeAt(where, start, end) } }] : [];
  const at = suggest ? end : start;
  const insert: DocsRequest[] = text ? [{ insertText: { location: locationAt(where, at), text } }] : [];
  const requests = suggest ? [...insert, ...strike] : [...strike, ...insert];
  if (fields.length) {
    let offset = at;
    for (const run of runs) {
      if (run.text) {
        requests.push({
          updateTextStyle: { range: rangeAt(where, offset, offset + run.text.length), textStyle: run.style, fields: fields.join(',') },
        });
      }
      offset += run.text.length;
    }
  }
  return requests;
}

/** writeMode SUGGEST for a tracked write, nothing for a plain one; always the revision read. */
export function writeControl(suggest: boolean, revisionId: string): WriteControl {
  return {
    ...(suggest ? { writeMode: 'SUGGEST' as const } : {}),
    ...(revisionId ? { requiredRevisionId: revisionId } : {}),
  };
}

// Where a clause sits that the engine will not write a suggestion into. Google's page lists only
// requests it refuses in suggest mode (deleteHeader, deleteFooter, ...), not whether a suggestion
// on a header's or footer's WORDS is taken: until the spike says it is, the engine does not try.
// A table cell is not on the list: a suggestion on a cell's words changes no table column.
const NO_SUGGEST_PLACES = new Set<Place>(['header', 'footer']);

/**
 * Why a batch may not go in suggest mode, or undefined when it may. Refuses before anything is
 * sent; the engine never falls back to a plain edit (that is the PM's choice to make).
 */
export function suggestRefusal(requests: DocsRequest[], place: Place): string | undefined {
  if (NO_SUGGEST_PLACES.has(place)) return `a suggestion in a ${place} is not written`;
  const refused = requests.map(requestKind).find((kind) => SUGGEST_REFUSED_REQUESTS.has(kind));
  return refused ? `Google takes no ${refused} in suggest mode` : undefined;
}
