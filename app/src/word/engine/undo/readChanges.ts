/// <reference types="office-js" />
import type { ChangeInfo } from './collect';
import { changeTime } from './probes';
import { debugLog, errorText } from './trace';

export interface ClauseChanges {
  proxies: Word.TrackedChange[];
  /** Which of the clause's paragraphs each change is listed on, by position in `paragraphs`. */
  paragraphOf: number[];
  changes: ChangeInfo[];
  hasDate: boolean;
  comments: Word.CommentCollection | null;
}

// Each paragraph's own list. Never `getRange('Whole').getTrackedChanges()`: Word on the web answers
// it with no changes at all, and every Undo there did nothing (LB-895, a regression from LB-632)
function loadChanges(paragraphs: Word.Paragraph[], fields: string) {
  return paragraphs.map((para) => {
    const changes = para.getTrackedChanges();
    changes.load(fields);
    return changes;
  });
}

/**
 * Every tracked change in the clause's paragraphs, with WHEN it was made. A Word build that cannot
 * give dates fails the load; the list is then read again without them and the text test decides.
 */
export async function readClauseChanges(
  context: Word.RequestContext,
  paragraphs: Word.Paragraph[],
  canReview: boolean,
): Promise<ClauseChanges> {
  let hasDate = true;
  let lists = loadChanges(paragraphs, 'items/type,items/text,items/author,items/date');
  try {
    await context.sync();
  } catch (error) {
    hasDate = false;
    debugLog('tracked-change dates unavailable:', errorText(error));
    lists = loadChanges(paragraphs, 'items/type,items/text,items/author');
  }
  const regionRange = paragraphs[0]
    .getRange('Start')
    .expandTo(paragraphs[paragraphs.length - 1].getRange('Content').getRange('End'));
  const comments = canReview ? loadComments(regionRange) : null;
  await context.sync();
  const proxies = lists.flatMap((list) => list.items);
  const paragraphOf = lists.flatMap((list, index) => list.items.map(() => index));
  const changes = proxies.map((change) => ({
    type: String(change.type || ''),
    text: change.text,
    author: change.author,
    when: hasDate ? changeTime(change) : NaN,
  }));
  return { proxies, paragraphOf, changes, hasDate, comments };
}

// [P5] authorName is loaded so a counterparty comment carrying the same text is never deleted
function loadComments(regionRange: Word.Range): Word.CommentCollection | null {
  try {
    const comments = regionRange.getComments();
    comments.load('items/content,items/authorName');
    return comments;
  } catch {
    return null;
  }
}
