// How the request page's document pane is drawn, with the DOCUMENT_EDITING switch off (view only,
// VersionDocxView) and on (main's editor). Each rule takes the switch as its last argument, so the
// page reads it in as few places as it can and both settings are tested.
import type { IntakeDocument } from '@/clavia/data/intake'
import { DOCUMENT_EDITING } from './documentEditing'
import type { LiveVersion } from './requestDocuments'
import { docxChoice, type DocxChoice } from './versionDocx'

/**
 * Off: which Word file the view-only pane shows (`docxChoice`), and whether it draws one at all
 * (otherwise the version's stored text). On: null, the editor draws the pane.
 */
export function viewPane(
  o: { doc: IntakeDocument | null; ver: LiveVersion | null; latest: boolean; withEdits: boolean },
  editing: boolean = DOCUMENT_EDITING,
): { choice: DocxChoice; drawsWord: boolean } | null {
  if (editing || !o.doc || !o.ver) return null
  const choice = docxChoice({ doc: o.doc, ver: o.ver, latest: o.latest, withEdits: o.withEdits })
  return { choice, drawsWord: choice.k !== 'none' }
}

type DocxState = 'loading' | 'drawn' | 'failed'

/**
 * WHEN THE WORD FILE CANNOT BE DRAWN, ITS WORDS ARE READ THEN (LB-580). On: main's Word preview
 * failed and the editor is not on show. Off: the viewer could not fetch or draw the Word file. Never
 * when the documents list already sent the version's words.
 */
export function wantsWords(
  s: { typesHere: boolean; readsLive: boolean; docxUrl?: string; docxState?: DocxState; drawsWord: boolean; viewFailed: boolean; hasBlocks: boolean },
  editing: boolean = DOCUMENT_EDITING,
): boolean {
  if (s.hasBlocks) return false
  return editing ? !!s.docxUrl && s.docxState === 'failed' && !s.typesHere && !s.readsLive : s.drawsWord && s.viewFailed
}

/**
 * Whether selecting words in the pane starts a comment on them. Never on "v<n> with edits" (a
 * comment is filed against the version as uploaded, LB-459). On: in the editor, the live doc read
 * only, a drawn Word preview, or stored text, as on main. Off: only on stored text the documents list
 * sent; a version drawn as its Word file sits in a sandboxed frame the page cannot read or select in
 * (q.legal-comment-view-only-anchored-comments), so a thread is started from the pane instead.
 */
export function anchorableFor(
  s: { snapEdits: boolean; typesHere: boolean; readsLive: boolean; showDocx: boolean; docxState?: DocxState; hasText: boolean; drawsWord: boolean; hasBlocks: boolean },
  editing: boolean = DOCUMENT_EDITING,
): boolean {
  if (s.snapEdits) return false
  if (!editing) return !s.drawsWord && s.hasBlocks
  return s.typesHere || s.readsLive || (s.showDocx ? s.docxState === 'drawn' : s.hasText)
}

/**
 * Whether opening a version makes it an editable doc of its own (LB-561, `op: "ownDoc"`): only with
 * the switch on, where the kept editor types into it. View only, opening a version makes nothing;
 * Open in Word still makes one on its click.
 */
export function makesOwnDocOnOpen(needsOwnDoc: boolean, editing: boolean = DOCUMENT_EDITING): boolean {
  return editing && needsOwnDoc
}

/**
 * What the Playbook or Ask Clavia tab says on an older version with no editable copy while the
 * document is view only: the tabs read a version's copy, and opening a version no longer makes one
 * (`makesOwnDocOnOpen`), so they point to the newest version. Null when the tab can read the version.
 */
export function olderVersionPaneLine(
  tab: 'playbook' | 'ask',
  o: { hasDoc: boolean; newest: boolean; newestLabel: string },
  editing: boolean = DOCUMENT_EDITING,
): string | null {
  if (editing || o.hasDoc || o.newest) return null
  return tab === 'playbook'
    ? `Playbooks review the newest version here. Switch to ${o.newestLabel} to run one.`
    : `Ask Clavia reads the newest version here. Switch to ${o.newestLabel} to ask about it.`
}
