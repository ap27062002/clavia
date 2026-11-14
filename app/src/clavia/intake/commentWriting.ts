// PHASE 1: THE SIDE PANE IS OFF AND THE DOCUMENT'S COMMENTS ARE READ ONLY (request 2026-11-14;
// Apoorva Ankit, LB-506). "The editor goes off for now as well as the right panel" and "the user
// should be able to see comments done if any in the doc / version ... the write / resolve / reopen
// we will take in phase 2". Q2: the right panel is the side pane beside the document (Comments,
// Playbook, Ask) and it goes off, all of it; comments stay in the request's Comments tab.
//
// Two build-time switches, as DOCUMENT_EDITING is (./documentEditing): turning either on is a PM
// decision and a deploy. Both are kept, not removed, so Phase 2 turns them back on unchanged.
//
// SIDE_PANE (VITE_SIDE_PANE=1): the pane beside the document with its Comments, Playbook and Ask
// Clavia tabs, and every way it opens (the document bar's Comment button, a document row's comment
// count, selecting words). Off (the default): none of them is drawn; a row's count opens the
// request's Comments tab instead.
//
// COMMENT_WRITING (VITE_COMMENT_WRITING=1): writing on a document's comments: a new comment (the
// draft card, + Comment, selecting words), a reply and its @mentions, resolve and reopen, edit,
// delete and reassign. Off (the default): threads are read only. Replies are still nested under
// their thread, mentions still drawn as names, the filters still work, and who sees which thread
// is unchanged.
import type { CommentRow } from '@/data'
import { mayChangeStatus, mayReply } from './commentWays'

export const SIDE_PANE: boolean = import.meta.env.VITE_SIDE_PANE === '1'
export const COMMENT_WRITING: boolean = import.meta.env.VITE_COMMENT_WRITING === '1'

/** What a person may do to a thread: the rules in ./commentWays, and nothing while writing is off. */
export function commentRights(
  c: Pick<CommentRow, 'who_user_id' | 'owner_user_id' | 'mentions'>,
  legal: boolean,
  me: string | null | undefined,
  writing: boolean = COMMENT_WRITING,
): { canReply: boolean; canChangeStatus: boolean } {
  if (!writing) return { canReply: false, canChangeStatus: false }
  return { canReply: mayReply(c, legal, me), canChangeStatus: mayChangeStatus(c, legal, me) }
}

/** Whether a new comment may be started here: legal only, and only while writing is on. */
export function mayStartComment(legal: boolean, writing: boolean = COMMENT_WRITING): boolean {
  return legal && writing
}

/** How often the request page reads its documents and comments again while it is in view. */
export const COMMENTS_POLL_MS = 60_000

/**
 * Whether the request page reads its comments again every minute: while a document is open in Word
 * (its edits and comments come back on their own, LB-493), or while the Comments tab is on screen,
 * so a status or reply made elsewhere (Word, another person) shows without a reload. Never while
 * the browser tab is hidden: it is read again the moment it comes back into view.
 */
export function pollsComments(s: { editingInWord: boolean; commentsTab: boolean; visible: boolean }): boolean {
  return s.visible && (s.editingInWord || s.commentsTab)
}

/**
 * What each minute's read takes. The Comments tab's counts and lists come from the comments alone,
 * so its read is the comments only; while a document is open in Word its text and sessions come
 * back too, so that read also takes the documents (LB-493).
 */
export function pollReads(s: { editingInWord: boolean }): ('documents' | 'comments')[] {
  return s.editingInWord ? ['documents', 'comments'] : ['comments']
}

/**
 * Where a document row's comment count takes the reader: the side pane beside the document while
 * it is on, else the request's Comments tab on that document, the one place comments show in Phase 1.
 */
export function rowCommentsOpen(sidePane: boolean = SIDE_PANE): 'pane' | 'tab' {
  return sidePane ? 'pane' : 'tab'
}

/**
 * Where the count takes the reader while the side pane is off: the request's Comments tab, on the
 * row's document AND the version the row counted (`shown`, 0-based), so the threads the tab lists
 * as this version's are the ones the number counted.
 */
export function rowCommentsTab(docId: string, shown: number): { doc: string; v: number; tab: 'comments' } {
  return { doc: docId, v: shown + 1, tab: 'comments' }
}

/**
 * Whether selecting words in the document offers Comment: it opens the side pane with a new
 * comment, so only while both the pane and writing are on.
 */
export function selectionStartsComment(sidePane: boolean = SIDE_PANE, writing: boolean = COMMENT_WRITING): boolean {
  return sidePane && writing
}
