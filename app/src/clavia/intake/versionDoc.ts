// Which editable doc the version on show is (LB-561, every version editable): the side pane's
// Playbook, Ask Clavia, Apply and Undo, and Open in Word all work on the version on show
// (dec.2026-11-10.the-side-pane-works-on-the-version-on-show), each through that version's own doc.
//
// - A version added once every version is editable keeps its own doc's handle (`versions[].artifactId`).
// - The newest version is also the row's `artifactId`: that is how the last version stored before the
//   feature keeps its live doc while it is still the newest (and, once a newer one comes, `Legal
//   Document | Add` keeps that live doc as its own handle).
// - Every other version stored before has no doc of its own yet. Since the PM's ruling 2 of
//   2026-11-09 (PR #496) it is editable too: it gets its own doc before its first edit or open for
//   editing (`Legal Document | Add` `op: "ownDoc"`, ./ownVersionDoc), and is then typed into like any
//   other. There is no older-version line.
//
// Which version is locked is the version's own (PM ruling 5, legal-document.r.the-signing-lock-
// covers-the-version-sent): `versionLocked`.

import { editBlockedBy } from '@/data/liveDoc'

interface VersionLike {
  n?: number
  artifactId?: string
  /** out for signature or signed, this version alone (PM ruling 5); absent, the document's `locked` stands */
  locked?: boolean
}

interface DocLike {
  id: string
  artifactId?: string
  locked?: boolean
  /** where the document stands with the signers: out | signed | declined | voided | expired */
  signing?: string
  versions: readonly VersionLike[]
}

/** The editable doc of the version at `index`, or undefined when it has none. */
export function versionDocOf(doc: Pick<DocLike, 'artifactId' | 'versions'>, index: number): string | undefined {
  const v = doc.versions[index]
  if (!v) return undefined
  if (v.artifactId) return v.artifactId
  return index === doc.versions.length - 1 ? doc.artifactId || undefined : undefined
}

/**
 * Whether the version at `index` is read only for signing: the version's own reading (out for
 * signature or signed, or under a document-level lock that names it, `versionLockedOf`), so
 * sending v3 leaves v1 and v2 editable. A version read with no reading of its own (a document
 * built by hand, an older reader) falls back to the document's one flag and signing state.
 *
 * Once the document is signed every version is read only, the drafts under it too: a signed
 * document is never edited, a change is a new document (legal-request.r.a-signed-document-stays-
 * locked-for-good, legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one,
 * LB-862). So no editor types into a draft of it and no editable copy is made for one.
 */
export function versionLocked(doc: Pick<DocLike, 'locked' | 'versions'> & { signing?: string }, index: number): boolean {
  if (doc.signing === 'signed') return true
  const own = doc.versions[index]?.locked
  return typeof own === 'boolean' ? own : doc.locked === true || doc.signing === 'out' || doc.signing === 'signed'
}

/** The document with `artifactId` as the version at `index`'s own doc (one just made by `op: "ownDoc"`), else as it is. */
export function withVersionDoc<D extends Pick<DocLike, 'versions'>>(doc: D, index: number, artifactId: string | undefined): D {
  const v = doc.versions[index]
  if (!v || !artifactId || v.artifactId === artifactId) return doc
  return { ...doc, versions: doc.versions.map((x, i) => (i === index ? { ...x, artifactId } : x)) }
}

/** The version on show, as the side pane works on it. */
export interface PaneVersion {
  /** where it sits in the list, from 0 */
  index: number
  /** its stored number: what a run, a comment and an Open in Word name it by */
  n: number
  /** its own editable doc, or undefined (a version stored before every version was editable, not yet given one) */
  artifactId?: string
  /** it is the document's newest version */
  newest: boolean
}

/** The version at `at` (clamped to the list), as the pane works on it. */
export function paneVersion(doc: Pick<DocLike, 'artifactId' | 'versions'>, at: number): PaneVersion {
  const last = Math.max(0, doc.versions.length - 1)
  const index = Math.min(Math.max(0, at), last)
  const v = doc.versions[index]
  return {
    index,
    n: v?.n ?? index + 1,
    artifactId: versionDocOf(doc, index),
    newest: index === last,
  }
}

/**
 * Why the pane cannot write into the version on show, or null when it can: the page's own reasons
 * (data/liveDoc `editBlockedBy`). Every version takes writes, older ones too (PM ruling 2); only the
 * version sent for signature is locked (PM ruling 5).
 */
export function paneWriteBlocked(doc: Pick<DocLike, 'locked' | 'versions' | 'signing'>, on: PaneVersion): string | null {
  return editBlockedBy({ legal: true, artifactId: on.artifactId, locked: versionLocked(doc, on.index) })
}

/**
 * Where the Playbook tab keeps a version's run while the page is open: the newest under the
 * document's own key (LB-541's, so a run stays on show when a newer version lands,
 * legal-document.run-playbook.r.a-new-version-after-a-run), an older one under its own number
 * (legal-document.run-playbook.r.switching-the-version-on-show).
 */
export function paneSessionKey(documentId: string, on: Pick<PaneVersion, 'n' | 'newest'>): string {
  return on.newest ? `request-doc:${documentId}` : `request-doc:${documentId}:v${on.n}`
}
