// The document a Playbook review or an Ask Clavia chat works on, wherever it lives (LB-544,
// part of LB-541). The review and Ask screens ask THIS for every read and write, never Word or
// the Doc API directly, so the same screens run in three places:
//
//   - the Word add-in's pane, on the open Word document (word/useWordHost.ts: Office.js, the
//     word.js tool bundle and the Word engine);
//   - the web app's request Documents tab, on the request's live document (the web host, made
//     through `Legal Document | Doc API`: LB-546 to LB-549);
//   - the Clavia sidebar in Google Docs, on the open Google Doc (gdocs/googleDocsHost.ts: the
//     Docs API through a DocsTransport and the Google engine, LB-1077).
//
// The write calls keep the Word engine's shape on purpose (a clause, the records of what was
// already written, and an outcome with a level, a code and the new records), so the review's
// own logic (which card says "Applied", what Undo reverses, the "Word didn't take it" states)
// reads the same answer from either host.

import type { AddPoint } from '@/review/logic/sectionNumbers'
import type { AcceptMode } from '@/word/engine/accept/types'
import type { ApplyMode, ClauseRecords, EngineClause, EngineOutcome } from '@/word/engine/types'
import type { UndoOutcome } from '@/word/engine/undo/messages'

export type { ApplyMode, ClauseRecords, EngineClause, EngineOutcome, UndoOutcome }

/** What a read or a navigation answered. */
export interface HostResult {
  ok: boolean
  error: string | null
  data: unknown
  /**
   * The document never answered, so `ok: false` means "not known" rather than "refused": a slow
   * host may still finish the edit, which is why silence must not roll a card back.
   */
  unanswered?: boolean
}

/** Where the document lives, as the review names it (url and title). */
export interface DocumentSource {
  url?: string
  title: string
  /** web host only: the `legal_document` id, its request and the version on show (LB-546) */
  documentId?: string
  requestId?: string
  /** web host only: the request's record id (`legal_request`), which the run is stored against */
  requestRowId?: string
  version?: number
}

export interface ApplyArgs {
  clause: EngineClause
  records: ClauseRecords
  mode: ApplyMode
  /** The comment for a '+comment' mode. */
  commentText?: string
}

export interface ClauseArgs {
  clause: EngineClause
  records: ClauseRecords
}

export interface DocumentHost {
  /** Which host this is, for the few words that name it ("Check it in Word"). */
  kind: 'word' | 'web' | 'google'
  /** True once the document can be read and written here. */
  available: boolean
  /**
   * Why the document cannot take an edit right now, in the page's own words, or null. The web
   * host's request document: the version on show out for signature or signed (PM ruling 5), or
   * not yet given its own editable doc. No older-version reason since every version is editable
   * (PM ruling 2 of 2026-11-09). Reading and running stay open; Apply, Undo and Accept are not drawn.
   * The Word host has none.
   */
  writeBlocked?: () => string | null
  /** Where the document lives. */
  source: () => DocumentSource
  /** The whole document as plain text: `data` is `{ text }`. */
  readText: () => Promise<HostResult>
  /** The document's pending revisions, for an analysis that weighs what the other side changed. */
  trackedChanges: () => Promise<HostResult>
  /**
   * Brings this text into view and marks it. `strict`: only a place holding most of the words
   * counts, for a clause chip whose clause may be gone since (B5.5).
   */
  goto: (text: string, options?: { strict?: boolean }) => Promise<HostResult>
  /** Calls back with the selected text each time the selection changes; returns the stop. */
  onSelection: (onChange: (text: string) => void) => () => void
  /** Writes a clause's chosen wording into the document (tracked, untracked, with a comment). */
  apply: (args: ApplyArgs) => Promise<EngineOutcome>
  /** Reverses what `apply` wrote for one clause; its code says whether the clause is back. */
  undo: (args: ClauseArgs) => Promise<UndoOutcome>
  /** Accepts (or rejects, by `mode`) the other side's changes in one clause. */
  accept: (args: ClauseArgs & { mode?: AcceptMode }) => Promise<EngineOutcome>
  /** Reverses `accept`. */
  undoAccept: (args: ClauseArgs) => Promise<EngineOutcome>
  /** Whether `undoAccept` has something to reverse for this clause. */
  hasUndoableAccept: (records: ClauseRecords, clauseId: string) => boolean
  /**
   * The section number the document shows for each clause, by its wording (LB-644); undefined
   * where none is found. Only Word has it: a request document's live doc carries no numbering
   * (f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes).
   */
  sectionNumbers?: (clauseTexts: (string | undefined)[]) => Promise<(string | undefined)[]>
  /**
   * Where a missing clause is added (LB-632): the paragraph it goes after, for the section the run
   * named or the end of the document. Only Word has it so far; a host without it offers no Add.
   */
  addPoint?: (place: { number?: string; title?: string }) => Promise<AddPoint | undefined>
  /**
   * Brings where a missing clause would be added into view and marks that paragraph (LB-895): the
   * clause has no words of its own in the document, so looking for its title marked the wrong text.
   */
  gotoAddPoint?: (place: { number?: string; title?: string }) => Promise<HostResult>
}
