// THE ONE SWITCH FOR EDITING A REQUEST'S DOCUMENT IN THE APP (request 2026-11-11 and 2026-11-13).
// The document is view only for now: "we are going to only viewing and will allow write later".
// The editor (LiveDocEditor: typing in place, Show changes with Accept and Reject, the Word clash
// bars, the read-only reason line, Show as uploaded / with edits) is kept, not removed, so it comes
// back unchanged when the PM decides (q.legal-document-view-only-docx-preview): "can we make it
// hidden for now so that when this requirement comes we dont have to do all this again".
//
// Off (the default): the request page and the chat's side panel show the version's Word file,
// drawn by docx-preview (VersionDocxView). On: they show the editor, as before the view-only change.
//
// A build-time setting, as the app's other switches are (VITE_SELECT_MODE, VITE_IS_PREVIEW): turning
// editing on is a PM decision and a deploy, so build with VITE_DOCUMENT_EDITING=1. Vite writes the
// value into the bundle, so with it off the editor's branches are dead code.
export const DOCUMENT_EDITING: boolean = import.meta.env.VITE_DOCUMENT_EDITING === '1'

/** Why the document takes no edit from the app while the switch is off. */
export const VIEW_ONLY_REASON = 'This document is view only here for now. Open it in Word to edit it.'

/**
 * The reason a document cannot take an edit from the app, or null when it can: the page's own
 * reason (editBlockedBy) with the switch on; with it off, always the view-only reason, so the
 * Playbook and Ask tabs offer no Apply, Accept or Undo and write nothing to the live doc.
 */
export function writeLock(blocked: string | null, editing: boolean = DOCUMENT_EDITING): string | null {
  return editing ? blocked : VIEW_ONLY_REASON
}
