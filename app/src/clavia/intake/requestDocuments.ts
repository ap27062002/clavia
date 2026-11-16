// A request's documents as the document pane reads them, and the pane's file actions (Download,
// Open in Word). Shared by the request page and by the request-document panel beside a chat
// (LB-512), so the two run the same code and never drift.
import { toast } from 'sonner'
import type { DocVersion, IntakeDocument } from '@/clavia/data/intake'
import { isRedlineVersion } from '@/clavia/intake/CompareDialog'
import { redlineRows, redlineWordFile, type RedlineRow } from '@/clavia/intake/redlineMarks'
import { useOneAtATime } from '@/clavia/shared/oneAtATime'
import {
  ENTITY,
  SHAREPOINT_NOT_SET_UP,
  editorFileBehind,
  failureMessage,
  lastOpenedAt,
  liveEditorFile,
  toIso,
  useOpenInWord,
  useOwnVersionDoc,
  useRefresh,
  useWordFile,
  type DocumentVersionRow,
  type RequestDocumentRow,
  type WordFileResult,
} from '@/data'
import { safeFileName, saveBlob, saveFromUrl } from '@/lib/saveFile'
import { openWaitingTab, type WaitingTab } from '@/lib/waitingTab'
import { versionName } from './versionName'
import { readClashes } from '@/data/liveSync'
import { versionDocOf, versionLocked } from './versionDoc'
import { wordSessionsOf } from './wordSessions'
import { madeFromItsDoc } from './versionDocx'

/** A version as the pane reads it, with the stored file's address when it has one. */
export type LiveVersion = DocVersion & { url?: string; position?: number; redline?: RedlineRow[]; certificate?: string }

/** The place in the list of `v`, from 0; the newest when `v` is not given or not found. */
const indexOf = (d: IntakeDocument, v?: DocVersion) => {
  const i = v ? d.versions.indexOf(v) : -1
  return i >= 0 ? i : d.versions.length - 1
}

/** Out for signature or signed, Word gets a view link (Legal Document | SharePoint `readOnly`): only
 *  for the version sent (PM ruling 5 of 2026-11-09, legal-document.r.the-signing-lock-covers-the-
 *  version-sent). With no version named, the newest's. */
export const wordLabel = (d: IntakeDocument, v?: LiveVersion) =>
  versionLocked(d, indexOf(d, v)) ? 'Open in Word (read only)' : 'Open in Word'
/** A comparison saved as a PDF, before comparisons were Word files (LB-194): no Word file behind it */
export const pdfComparison = (v: DocVersion) => isRedlineVersion(v) && !/\.docx$/i.test(v.file ?? '')
export const NO_WORD_FOR_REDLINE = 'Saved as a PDF before comparisons were Word files. Compare again to open it in Word.'
/** Open in Word is off on a signed document, any version: a change means a new document, never an
 *  edit of a signed one (legal-request.r.a-signed-document-stays-locked-for-good,
 *  legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one). LB-862. */
export const wordOffForSigned = (d: Pick<IntakeDocument, 'signing'>) => d.signing === 'signed'
export const SIGNED_NO_WORD = 'A signed document cannot be edited.'
/** The version on show is the signed copy, always the newest once the document is signed
 *  (envelopeCard.ts signedVersion): the panel shows SignedDocumentCard instead of trying to draw
 *  it as Word — it is a PDF (legal-document.r.a-signed-document-shows-a-card-not-a-preview, LB-862). */
export const showsSignedCard = (d: Pick<IntakeDocument, 'signing'>, latest: boolean) => d.signing === 'signed' && latest
/** Points the tab opened at the click to `url`; a new tab when it was blocked. */
const sendTab = (tab: WaitingTab, url: string) => {
  if (!tab.go(url)) window.open(url, '_blank', 'noopener,noreferrer')
}
export const titleOf = (d: IntakeDocument) => d.title.replace(/\.(docx?|pdf|txt|md)$/i, '')
/* the counterparty's name leads a document's title; the rows say what it is */
export const shortTitle = (d: IntakeDocument, cp?: string | null) =>
  cp ? titleOf(d).replace(new RegExp(`^${cp.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*—\\s*`), '') : titleOf(d)

/** Live document rows and their versions, in the shape the document pane reads. */
export function readDocuments(docs: RequestDocumentRow[], versions: DocumentVersionRow[]): IntakeDocument[] {
  return docs.map((d) => {
    const mine = versions
      .filter((v) => v.document === d.id)
      .sort((a, b) => (a.number ?? 0) - (b.number ?? 0))
    const asVersion = (v: DocumentVersionRow): LiveVersion => ({
      // a first version reads "<document name> v1", not the name every v1 is stored with (LB-437)
      name: versionName(d.title ?? d.document_key, v.number ?? 1, v.name),
      by: v.by_label ?? 'Clavia',
      when: toIso(v.created_at) || new Date(0).toISOString(),
      file: v.file_name,
      url: v.file_url,
      certificate: v.certificate_url,
      position: v.position,
      n: v.number,
      approved: v.approved,
      pending: v.approval_pending,
      revision: v.revision,
      hasText: v.has_text,
      // LB-561: the version's own editable doc, absent for one stored before every version was editable
      artifactId: v.artifact_id,
      edits: v.edits,
      note: v.note,
      // LB-561: who is still to be asked to restart its approval
      askRestart: v.ask_restart,
      // PM ruling 5: out for signature or signed, this version alone is read only
      locked: v.locked,
      // A saved comparison (LB-194): its paragraphs with the struck and new words marked, and
      // `cmp` set on every redline version, even one whose rows can't be read (Compare takes
      // one once it has text, LB-480; Send for Signature offers it like any other version)
      redline: redlineRows(v.redline),
      cmp: v.is_redline || undefined,
      // LB-837: its Word file is made from its doc, as Open in Word and Download make it
      docMarks: v.doc_marks || undefined,
      // The stored text, as paragraphs. It is tenant content, so it is rendered as TEXT
      // (see the document pane) and never as markup.
      blocks: (v.content ?? '')
        .split(/\n{2,}/)
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part) => ({ t: 'p' as const, v: part })),
    })
    return {
      id: d.id,
      title: d.title ?? d.document_key,
      source: d.source_template,
      locked: d.locked,
      signing: d.signing_state,
      artifactId: d.artifact_id,
      editor: liveEditorFile(d.editorFile)
        ? {
            since: lastOpenedAt(d.editorFile),
            version: d.editorFile.version,
            // who opened it since Word's text last came back
            by: [
              ...new Set(
                (d.editorFile.openedBy ?? []).flatMap((p) =>
                  p.name && (p.at ?? 0) > (d.editorFile?.reclaimedAt ?? 0) ? [p.name] : [],
                ),
              ),
            ],
            error: d.editorFile.syncError || undefined,
            behind: editorFileBehind(d.editorFile),
          }
        : undefined,
      wordClosedAt: d.editorFile?.reclaimedAt,
      wordRebuiltAt: d.editorFile?.rebuiltAt,
      wordClashes: readClashes(d.editorFile?.clashes),
      // LB-561: every version's Word session, for the row's lines and its Word sync paused band
      wordSessions: wordSessionsOf(d.editorFile, mine[mine.length - 1]?.number ?? mine.length),
      versions: mine.length ? mine.map(asVersion) : [],
    }
  })
}

/** The document files Download names, by the extension each is saved with. */
const KNOWN_EXTENSIONS = ['pdf', 'docx', 'doc', 'rtf', 'odt', 'txt'] as const
const MIME_EXTENSIONS: Record<string, string> = {
  'application/pdf': 'pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
  'application/msword': 'doc',
  'application/rtf': 'rtf',
  'text/rtf': 'rtf',
  'application/vnd.oasis.opendocument.text': 'odt',
  'text/plain': 'txt',
}
const known = (ext: string | undefined) => (ext && (KNOWN_EXTENSIONS as readonly string[]).includes(ext) ? ext : undefined)

/**
 * The extension a made file is saved with: its type's (`mimeType`, then `fileFormat`), else its
 * own name's when that is a document's ("MSA.v2" or "terms.inc" is a name, not a type), else Word's.
 */
export function extensionOf(file: WordFileResult['file']): string {
  const ext =
    known(MIME_EXTENSIONS[(file?.mimeType ?? '').split(';')[0].trim().toLowerCase()]) ??
    known((file?.fileFormat ?? '').trim().toLowerCase().replace(/^\./, '')) ??
    known(file?.name?.match(/\.([a-z0-9]+)$/i)?.[1]?.toLowerCase())
  return `.${ext ?? 'docx'}`
}

/**
 * The name Download saves a version under: the document's own name and the number on screen
 * ("MSA v2.docx"), with the extension of the file that came back — a signed copy is the stored
 * PDF (Word Comments `write` answers its `file`, LB-862), so it lands as "MSA v2.pdf", never as
 * a .docx that is a PDF inside.
 */
export const downloadName = (d: IntakeDocument, n: number, o: { comparison?: boolean; file?: WordFileResult['file'] } = {}) =>
  `${safeFileName(titleOf(d), o.comparison ? 'Comparison' : 'Document')} v${n}${extensionOf(o.file)}`

/** Why a signed copy's Download failed: it is the stored PDF, never a Word file made (LB-862). */
export const SIGNED_DOWNLOAD_FAILED = 'Could not download the signed PDF.'

/**
 * Download's body (also Open in Word's with no SharePoint): the version as a Word file made at the
 * click (Legal Document | Word Comments op write), saved under the document's own name.
 *
 * A comparison is its stored copy (the PDF, or the redline file itself, marks kept), except one
 * whose differences are tracked changes in its own doc (`docMarks`, LB-492 B1): that one is made from
 * its doc, as Open in Word and the pane make it, so all three give the same file (LB-837). When that
 * make fails it falls back to the stored comparison, saying so, as the pane does.
 */
export async function saveWordFile(
  d: IntakeDocument,
  v: LiveVersion,
  { writeWordFile, storedCopy }: { writeWordFile: ReturnType<typeof useWordFile>['writeWordFile']; storedCopy: (d: IntakeDocument, v: LiveVersion) => Promise<void> },
): Promise<void> {
  const index = d.versions.indexOf(v)
  const fromDoc = madeFromItsDoc({ doc: d, ver: v, latest: index === d.versions.length - 1 })
  if (isRedlineVersion(v) && !fromDoc) return await storedCopy(d, v)
  // the stored comparison, said as the fallback it is (LB-837)
  const storedComparison = async (why: string) => {
    toast.info(`The comparison couldn’t be made as Word shows it (${why.trim().replace(/\.+$/, '')}), so here is the comparison as saved.`)
    await storedCopy(d, v)
  }
  // the number on screen names the file; the stored position is what the automation reads
  const n = index + 1
  // a signed copy is not made, it is the stored PDF (LB-862): no "Making the Word file…" for it
  // the signed copy is the version the signed card shows, never any PDF: an unsigned PDF is still made
  const signed = showsSignedCard(d, index === d.versions.length - 1)
  const toastId = signed ? undefined : toast.loading(fromDoc ? 'Making the comparison’s Word file…' : 'Making the Word file…')
  const dismiss = () => void (toastId !== undefined && toast.dismiss(toastId))
  try {
    const result = await writeWordFile({ documentId: d.id, version: v.position ?? n })
    if (result.ok && result.url) {
      const name = downloadName(d, n, { comparison: fromDoc, file: result.file })
      if (await saveFromUrl(result.url, name)) toast.success(`“${name}” is downloading`, toastId === undefined ? undefined : { id: toastId })
      else dismiss()
      return
    }
    dismiss()
    if (result.ok && result.skipped) return fromDoc ? await storedComparison('there is nothing to make it from') : await storedCopy(d, v)
    if (fromDoc) return await storedComparison(result.error || 'it could not be made')
    toast.error(signed ? SIGNED_DOWNLOAD_FAILED : result.error || 'Could not make the Word file. Try again.')
  } catch (failure) {
    dismiss()
    if (fromDoc) return await storedComparison(failureMessage(failure, 'it could not be made'))
    toast.error(signed ? SIGNED_DOWNLOAD_FAILED : failureMessage(failure, 'Could not make the Word file. Try again.'))
  }
}

/**
 * The pane's Download and Open in Word, one Word file at a time
 * (dec.2026-10-29.one-call-at-a-time-per-control). `busy` is true while one runs.
 */
export function useDocumentFiles(
  /** makes the version its own doc when it has none (./ownVersionDoc `useVersionDocs().ensure`), so the page and Word make it once */
  ensureDoc?: (d: IntakeDocument, index: number) => Promise<string>,
  /** the request's key (RQ-1234): Word's tab waits on its page until the file answers (LB-863) */
  requestKey = '',
) {
  const refresh = useRefresh()
  const { writeWordFile } = useWordFile()
  const { openInWord } = useOpenInWord()
  const { ownVersionDoc } = useOwnVersionDoc()
  // a caller that keeps no state for it makes the version's doc here (`op: "ownDoc"`, idempotent)
  const makeDoc =
    ensureDoc ?? ((d: IntakeDocument, i: number) => ownVersionDoc({ documentId: d.id, version: (d.versions[i] as LiveVersion | undefined)?.position ?? i + 1 }))
  const gate = useOneAtATime()

  // the version as stored: its file when it has one (named by its own type), its text otherwise,
  // and nothing at all rather than an empty file
  const storedCopy = async (d: IntakeDocument, v: LiveVersion) => {
    // a comparison's stored name is the automation's ("<title> — v1 vs v3 <stamp>.docx"): it is saved
    // under the document's own name instead, so a typed name or a rename is what lands on disk
    const ext = (v.file ?? '').match(/\.[a-z0-9]+$/i)?.[0] ?? ''
    const n = d.versions.indexOf(v) + 1
    const base = isRedlineVersion(v)
      ? safeFileName(`${titleOf(d)}${d.versions.length > 1 ? ` v${n}` : ''}${ext}`, 'Comparison')
      : safeFileName(v.file ?? titleOf(d), 'Document')
    let name: string | null = base
    // a comparison with no stored file (or a stale link) is saved from its redline, as a file Word opens
    const redlineFile = () => saveBlob(redlineWordFile(titleOf(d), v.redline!), (name = `${safeFileName(titleOf(d), 'Comparison')}.doc`))
    if (v.url) name = await saveFromUrl(v.url, base)
    else if (v.redline?.length) redlineFile()
    else if (v.blocks?.length) saveBlob(new Blob([v.blocks.map((b) => b.v).join('\n\n')], { type: 'text/plain' }), (name = `${base}.txt`))
    else return void toast.info('This version has no file and no text, so there is nothing to download.')
    if (v.url && !name && v.redline?.length) redlineFile()
    if (name) toast.success(`“${name}” is downloading`)
  }

  /**
   * Download: the version as a Word file with the comments the person clicking may read
   * (Legal Document | Word Comments `op: "write"`), made for them at the click. A signed copy
   * answers its stored PDF's link and `file` (LB-862), saved as a .pdf; one with no stored source,
   * or a version with nothing to make a file from, answers `skipped` and is saved as stored. A
   * comparison is saved as stored unless it is made from its doc (`docMarks`, LB-837): `saveWordFile`.
   *
   * The file is fetched and saved under the document's own name: the link's own name carries
   * the platform's asset prefix, and saving needs no tab, so nothing is left blank or blocked
   * after the await.
   */
  const wordFile = async (d: IntakeDocument, v: LiveVersion) => {
    return await saveWordFile(d, v, { writeWordFile, storedCopy })
  }
  const download = (d: IntakeDocument, v: LiveVersion) => void gate.run(() => wordFile(d, v))

  /**
   * Open in Word (legal-document.open-in-editor): the version on show's own working SharePoint file
   * (LB-561), made from that version on its first open and the same file for everyone in legal after,
   * in Word for the web. The tab is opened at the click and pointed at the file once it answers, so
   * no popup blocker stops it. With no SharePoint in this workspace it gives the Word file instead,
   * through the same body Download runs, inside this one gate
   * (legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download); any other
   * refusal is shown as it comes. Every version opens as its own working file, the exact version
   * on show, comparisons included (PM ruling 3 of 2026-11-09): a version stored before every
   * version was editable is first given its own doc (`op: "ownDoc"`, PM ruling 2), and when that
   * cannot be made, the reason is shown and nothing opens.
   */
  const openWord = (d: IntakeDocument, v: LiveVersion) =>
    void gate.run(async () => {
      const index = indexOf(d, v)
      const place = index + 1
      const readOnly = versionLocked(d, index)
      // the tab is opened at the click, before any await, so no popup blocker stops it
      const tab = openWaitingTab('word', requestKey)
      if (!versionDocOf(d, index)) {
        const making = toast.loading(`Making v${place} editable…`)
        try {
          await makeDoc(d, index)
          toast.dismiss(making)
        } catch (failure) {
          tab.close()
          toast.dismiss(making)
          return void toast.error(`v${place} could not be made editable: ${failureMessage(failure, 'Try again.')}`)
        }
      }
      const toastId = toast.loading(readOnly ? 'Opening it in Word, read only…' : 'Opening it in Word…')
      try {
        const result = await openInWord({ documentId: d.id, version: v.n ?? place })
        toast.dismiss(toastId)
        if (result.ok && result.url) {
          sendTab(tab, result.url)
          // the row's "Editing in Word" line comes from the editorFile this call just wrote
          refresh(ENTITY.legalDocument)
          return
        }
        tab.close()
        if (result.code === SHAREPOINT_NOT_SET_UP) {
          toast.info(
            isRedlineVersion(v)
              ? 'SharePoint is not set up for this workspace, so here is the comparison instead.'
              : 'SharePoint is not set up for this workspace, so here is the Word file instead.',
          )
          return await wordFile(d, v)
        }
        toast.error(result.error || 'Could not open it in Word. Try again.')
      } catch (failure) {
        tab.close()
        toast.dismiss(toastId)
        toast.error(failureMessage(failure, 'Could not open it in Word. Try again.'))
      }
    })

  return { download, openWord, busy: gate.busy }
}
