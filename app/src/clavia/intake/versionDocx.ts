// WHICH WORD FILE THE DOCUMENT PANE SHOWS for a version (view only, docx-preview).
//
// The pane shows a .docx, never text taken out of one. A version's words can live in two places: its
// stored file (what was uploaded, or the comparison Compare saved), and the live doc behind the
// document (`artifactId`), which takes Word's synced edits, Clavia's applied edits and anything typed
// before this change. Opening a version NEVER makes a file: it shows the stored file, and when the
// live doc has words that file lacks, it says so, with a button that makes a Word file with them
// (`Legal Document | Word Comments` op write, the file Download gives) for the person who clicks.
//
//   - a saved comparison: its stored .docx, the redline in it as w:ins/w:del (the file Download
//     gives); an old comparison with no .docx has no Word file and is drawn from its marks
//   - an older version as uploaded: its stored file
//   - "v<n> with edits": the stored file, saying the edits made in it are not shown; Show with edits
//     makes the Word file from the snapshot kept when the next version came (LB-459)
//   - the newest version: its stored file. While the live doc is still at the revision the version
//     was stored at, that is all; once it has moved on (or cannot be read), a line says the file is
//     as uploaded, and Show with latest edits makes the Word file from the live doc
//   - no stored .docx and no live doc: nothing to draw as Word; the pane shows the stored text
import { useCallback, useEffect, useState } from 'react'
import type { IntakeDocument } from '@/clavia/data/intake'
import { isRedlineVersion } from '@/clavia/intake/CompareDialog'
import type { LiveVersion } from '@/clavia/intake/requestDocuments'
import { onWrite } from '@/documentHost/web/written'
import { failureMessage, readOutline, useDocApi, useWordFile } from '@/data'

export const isDocxFile = (v: Pick<LiveVersion, 'file' | 'url'>) => !!v.url && /\.docx$/i.test(v.file ?? '')

export type DocxChoice =
  /** the stored file, as it is: nothing newer exists */
  | { k: 'file'; url: string }
  /** the newest version: its stored file (if any), checked against the live doc's revision */
  | { k: 'live'; url: string | undefined; revision: number | undefined; position: number }
  /** a version's words as kept when the next version came: its stored file (if any) lacks them */
  | { k: 'snapshot'; url: string | undefined; position: number }
  /** no Word file to draw */
  | { k: 'none' }

/**
 * The live doc a version's words are checked against: since LB-561 a version may have its own
 * editable doc (`versions[n].artifactId`), which Word's sync edits; the newest falls back to the
 * document's (`artifactId`), as the newest version stored before LB-561 does. An older version
 * stored before then has none, and shows its stored file.
 */
export function liveDocOf({ doc, ver, latest }: { doc: Pick<IntakeDocument, 'artifactId'>; ver: Pick<LiveVersion, 'artifactId'>; latest: boolean }): string | undefined {
  return ver.artifactId || (latest ? doc.artifactId || undefined : undefined)
}

export function docxChoice({
  doc,
  ver,
  latest,
  withEdits,
}: {
  doc: Pick<IntakeDocument, 'artifactId'>
  ver: LiveVersion
  latest: boolean
  /** "v<n> with edits" is on show (LB-459) */
  withEdits: boolean
}): DocxChoice {
  const position = ver.position ?? ver.n ?? 1
  const file = isDocxFile(ver) ? ver.url : undefined
  if (isRedlineVersion(ver)) return file ? { k: 'file', url: file } : { k: 'none' }
  if (withEdits && doc.artifactId) return { k: 'snapshot', url: file, position }
  // a version with a doc of its own (LB-561), older ones too: checked against that doc
  if (!latest && ver.artifactId) return { k: 'live', url: file, revision: ver.revision, position }
  if (!latest) {
    if (file) return { k: 'file', url: file }
    return doc.artifactId && ver.hasText ? { k: 'snapshot', url: undefined, position } : { k: 'none' }
  }
  if (!doc.artifactId) return file ? { k: 'file', url: file } : { k: 'none' }
  return { k: 'live', url: file, revision: ver.revision, position }
}

/**
 * Whether the stored file lacks words the app has: `unknown` when the live doc's revision (or the
 * version's) cannot be read. `liveRevision` is the live doc's revision now.
 */
export function isBehind(choice: DocxChoice, liveRevision: number | null): boolean | 'unknown' {
  if (choice.k === 'file' || choice.k === 'none') return false
  if (choice.k === 'snapshot' || !choice.url) return true
  if (liveRevision === null || choice.revision === undefined) return 'unknown'
  return liveRevision !== choice.revision
}

/** The line above a stored file that lacks words, and its button; null when it lacks none. */
export function behindLine(choice: DocxChoice, behind: boolean | 'unknown', label: string): { line: string; action: string } | null {
  if (!behind) return null
  if (choice.k === 'snapshot') {
    return choice.url
      ? { line: `This shows ${label} as uploaded. The edits made in it before the next version aren’t shown.`, action: 'Show with edits' }
      : { line: `${label} has no Word file of its own. Its words are kept in the app.`, action: 'Show with edits' }
  }
  if (choice.k !== 'live') return null
  if (!choice.url) return { line: `${label} has no Word file of its own. Its words are kept in the app.`, action: 'Show with latest edits' }
  return {
    line: `This shows the file as uploaded. Edits made since ${label} was uploaded ${behind === 'unknown' ? 'may not be' : 'aren’t'} shown.`,
    action: 'Show with latest edits',
  }
}

/** The key a made file is kept under: the person (it carries only the threads they may read), the document, the version and the words. */
export function madeKey(k: { userId: string | undefined; documentId: string; position: number; revision: number | 'snap' | null }): string | null {
  if (!k.userId || k.revision === null) return null
  return `${k.userId}:${k.documentId}:${k.position}:${k.revision}`
}

/**
 * Whether a made file lacks edits the live doc has since: only when the revision it was made from
 * and the live doc's are both known and differ. A file made while the revision could not be read,
 * or from a snapshot (which never moves), is not called behind.
 */
export function madeIsBehind(madeRevision: number | 'snap' | null, liveRevision: number | null): boolean {
  return typeof madeRevision === 'number' && liveRevision !== null && madeRevision !== liveRevision
}

/** A failed make, said by what is on show: the stored file, a Word file made earlier, or nothing. The reason is a sentence of its own. */
export function failedLine(why: string, shown: 'stored' | 'made' | 'none'): string {
  const t = why.trim().replace(/\.+$/, '')
  const reason = t ? ` ${t[0].toUpperCase()}${t.slice(1)}.` : ''
  if (shown === 'made') return `The newest edits are not shown.${reason} This is the Word file made earlier.`
  if (shown === 'none') return `The edits could not be shown.${reason} There is no Word file to show.`
  return `The edits are not shown.${reason} This is the file as uploaded.`
}

/** What the pane draws under its line: the Word file, the version's stored text (read only) when it has none, or a wait. */
export function paneBody(view: Pick<VersionDocx, 'url' | 'checking'>): 'file' | 'text' | 'checking' {
  if (view.url) return 'file'
  return view.checking ? 'checking' : 'text'
}

/** Made files, by `madeKey`: one click per person and per words in this tab. A failure is never kept. */
const made = new Map<string, string>()

const NOT_MADE = 'the Word file could not be made'

export interface VersionDocx {
  /** the file to draw now, or none */
  url?: string
  from: 'file' | 'export'
  /** what the file on show lacks, and the button that makes one with it; null when it lacks nothing */
  behind: { line: string; action: string } | null
  /** makes the Word file with the edits (on a click only) */
  build: () => void
  building: boolean
  /** the make failed: the edits are NOT on show, said by what is on show (`failedLine`) */
  buildError?: string
  /** the live doc's revision is being read */
  checking: boolean
}

/**
 * The file the pane draws for `choice`, and what it lacks. The live doc's revision is read when the
 * version opens, when the documents are read again (`again`: Word's sync, a new version) and when
 * this page writes to the live doc (`onWrite`: with DOCUMENT_EDITING on, the editor or a Clavia Apply;
 * with it off the app writes nothing, and Word's sync and Clavia's chat edits arrive with the next
 * documents read, `again`), so the line above the file follows.
 * Nothing is made until `build` is called.
 */
export function useVersionDocx(
  choice: DocxChoice,
  { documentId, artifactId, userId, label, again }: { documentId: string; artifactId: string | undefined; userId: string | undefined; label: string; again: unknown },
): VersionDocx {
  const { callDoc } = useDocApi()
  const { writeWordFile } = useWordFile()
  const key = JSON.stringify(choice)
  const [rev, setRev] = useState<{ key: string; revision: number | null } | null>(null)
  const [wrote, setWrote] = useState(0)
  const [built, setBuilt] = useState<{ key: string; url: string; revision: number | 'snap' | null } | null>(null)
  const [building, setBuilding] = useState(false)
  const [buildError, setBuildError] = useState<{ key: string; why: string } | null>(null)

  // this page wrote to the live doc (with DOCUMENT_EDITING on: a Clavia Apply, an undo): read its revision again
  useEffect(() => (artifactId ? onWrite(artifactId, () => setWrote((n) => n + 1)) : undefined), [artifactId])

  useEffect(() => {
    if (choice.k !== 'live' || !artifactId) return
    let current = true
    void (async () => {
      let revision: number | null = null
      try {
        revision = readOutline(await callDoc({ method: 'GET', path: `/api/doc/${artifactId}/outline` }))?.revision ?? null
      } catch {
        // not read: the line says the edits "may not be" shown
      }
      if (current) setRev({ key, revision })
    })()
    return () => {
      current = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, artifactId, again, wrote])

  const liveRevision = rev?.key === key ? rev.revision : null
  const checking = choice.k === 'live' && !!artifactId && rev?.key !== key
  const wordsNow: number | 'snap' | null = choice.k === 'snapshot' ? 'snap' : liveRevision

  const build = useCallback(() => {
    if (building || (choice.k !== 'live' && choice.k !== 'snapshot')) return
    const k = madeKey({ userId, documentId, position: choice.position, revision: wordsNow })
    const kept = k ? made.get(k) : undefined
    if (kept) return setBuilt({ key, url: kept, revision: wordsNow })
    setBuilding(true)
    setBuildError(null)
    void writeWordFile({ documentId, version: choice.position })
      .then(
        (r) => {
          if (r.ok && r.url) {
            if (k) made.set(k, r.url)
            setBuilt({ key, url: r.url, revision: wordsNow })
          } else setBuildError({ key, why: r.ok && r.skipped ? 'there is nothing to make it from' : r.error || NOT_MADE })
        },
        (failure: unknown) => setBuildError({ key, why: failureMessage(failure, NOT_MADE) }),
      )
      .finally(() => setBuilding(false))
  }, [building, choice, documentId, key, userId, wordsNow, writeWordFile])

  const mine = built?.key === key ? built : null
  const stored = choice.k === 'file' ? choice.url : choice.k === 'live' || choice.k === 'snapshot' ? choice.url : undefined
  const failed = buildError?.key === key ? buildError.why : undefined

  if (mine) {
    // the made file is current until the live doc moves past the words it was made from
    const moved = choice.k === 'live' && madeIsBehind(mine.revision, liveRevision)
    return {
      url: mine.url,
      from: 'export',
      behind: moved ? { line: 'This shows the Word file made earlier. Newer edits were made since.', action: 'Show with latest edits' } : null,
      build,
      building,
      buildError: failed && failedLine(failed, 'made'),
      checking,
    }
  }
  return {
    url: stored,
    from: 'file',
    behind: checking ? null : behindLine(choice, isBehind(choice, liveRevision), label),
    build,
    building,
    buildError: failed && failedLine(failed, stored ? 'stored' : 'none'),
    checking,
  }
}
