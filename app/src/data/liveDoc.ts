// Editing a request's document in place (LB-76): the live doc the platform keeps behind
// `legal_document.artifactId`, read and written through `Legal Document | Doc API`.
//
// What the service answers, measured on orbit UAT on 2026-11-03 (runs 6ae9cd03…, 6ae9cd0b…,
// 6ae9cd17…):
//
//   GET  /api/doc/<id>/outline → { revision, blocks: [{ id, type, level?, text, hash, tabId }] }
//        `type` is paragraph | heading (with `level`) | table | …; `text` is the plain words.
//   GET  /api/doc/<id>         → { revision, doc: { tabs: [{ blocks: [{ id, content }] }] } },
//        `content` being the block's markdown (read by `liveDocMd.ts`).
//   POST /api/doc/<id>/ops     → { revision, results: [one per op], notices }
//        a written op answers `{ ok: true, newIds, replaced }`;
//        a stale one answers `{ refused: 'guard_mismatch', current: <the block as it is now> }`
//        — and the HTTP status is 200 either way, so a refusal is read off `results`.
//
// A replace or a delete must carry a guard (`ifRev` and the block's `ifHash`) or the service
// refuses it outright (`missing_guard`, run 6ae9fac203a43801108f9259), so every edit names the
// block's hash as it was read. Several ops go in one call (run 6ae9fad2cdb10a125284b94e).
// That guard is what turns two people typing in the same paragraph into a conflict the screen
// can show, instead of one of them silently losing their words.

export interface LiveBlock {
  id: string
  type: string
  level?: number
  text: string
  hash: string
}

export interface LiveDoc {
  revision: number
  blocks: LiveBlock[]
}

const asRecord = (v: unknown): Record<string, unknown> =>
  v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : {}

/** The outline's answer as blocks, or null when it is not one (no revision, no block list). */
export function readOutline(body: unknown): LiveDoc | null {
  const b = asRecord(body)
  if (typeof b.revision !== 'number' || !Array.isArray(b.blocks)) return null
  const blocks = b.blocks.flatMap((raw): LiveBlock[] => {
    const x = asRecord(raw)
    if (typeof x.id !== 'string' || !x.id) return []
    return [
      {
        id: x.id,
        type: typeof x.type === 'string' ? x.type : 'paragraph',
        level: typeof x.level === 'number' ? x.level : undefined,
        text: typeof x.text === 'string' ? x.text : '',
        hash: typeof x.hash === 'string' ? x.hash : '',
      },
    ]
  })
  return { revision: b.revision, blocks }
}

/** A refusal that means someone else changed the block first. */
export const isConflict = (reason: string) => /guard|mismatch|stale|conflict|revision/i.test(reason)

export interface EditGate {
  /** the Legal or Admin app role */
  legal: boolean
  /** the editable doc of the version on show (`versionDocOf` in clavia/intake/versionDoc); the row's own doc for a caller that names none */
  artifactId?: string
  /**
   * the version on show is out for signature or signed (`versionLocked` in clavia/intake/versionDoc):
   * only the version sent is locked (legal-document.r.the-signing-lock-covers-the-version-sent)
   */
  locked?: boolean
}

/**
 * Why the version on show cannot be typed into, in words for the reader — or null when it
 * can. The order is the order a person would want to hear it: who they are first, then what
 * is true of the version. A Word session is not a reason: the page and Word edit at once
 * (legal-document.edit-in-place.r.word-and-the-page-edit-at-once, LB-507).
 *
 * Every version is typed into, the newest and every older one, the versions stored before
 * every version was editable included (PM ruling 2 of 2026-11-09): there is no older-version
 * line. A version with no doc of its own gets one before its first edit (`Legal Document | Add`
 * `op: "ownDoc"`, clavia/intake/ownVersionDoc), so the no-doc line below is only what a caller
 * that cannot make one says.
 */
export function editBlockedBy(g: EditGate): string | null {
  if (!g.legal) return 'Only the legal team edits this document.'
  // no reason for a comparison: it is edited like any document (legal-document.add.r.a-comparison-takes-new-versions)
  if (g.locked) return 'Out for signature or signed, so it is read only.'
  if (!g.artifactId) return 'This document was added before editing was ready. Upload it again as a new version to edit it here.'
  return null
}

/** What `snapshotDocOf` reads off a document: its row's doc, and each version's own. */
interface VersionDocs {
  artifactId?: string
  versions: readonly { artifactId?: string }[]
}

/**
 * The doc a "v<n> with edits" snapshot (LB-459) is read from: the one live doc every version
 * stored before shared. Once a version came on top of them, the last of them keeps that doc as
 * its own, so it is the first version that names one; before that, the row's.
 */
export function snapshotDocOf(d: VersionDocs): string | undefined {
  return d.versions.find((v) => v.artifactId)?.artifactId ?? d.artifactId
}
