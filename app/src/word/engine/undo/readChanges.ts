/// <reference types="office-js" />
import type { ChangeInfo } from './collect';
import { changeTime } from './probes';
import { debugLog, errorText } from './trace';

export interface ClauseChanges {
  proxies: Word.TrackedChange[];
  changes: ChangeInfo[];
  hasDate: boolean;
  comments: Word.CommentCollection | null;
}

// [LB-632] each paragraph WITH its mark: a clause added after the document's last paragraph marks
// that paragraph's mark as inserted, and an Undo that left it out left an empty paragraph behind
function loadChanges(paragraphs: Word.Paragraph[], fields: string) {
  return paragraphs.map((para) => {
    const changes = para.getRange('Whole').getTrackedChanges();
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
  const changes = proxies.map((change) => ({
    type: String(change.type || ''),
    text: change.text,
    author: change.author,
    when: hasDate ? changeTime(change) : NaN,
  }));
  return { proxies, changes, hasDate, comments };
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
