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
  useRefresh,
  useWordFile,
  type DocumentVersionRow,
  type RequestDocumentRow,
} from '@/data'
import { isLatestVersion } from '@/data/intakeRecords'
import { safeFileName, saveBlob, saveFromUrl } from '@/lib/saveFile'
import { versionName } from './versionName'
import { readClashes } from '@/data/liveSync'

/** A version as the pane reads it, with the stored file's address when it has one. */
export type LiveVersion = DocVersion & { url?: string; position?: number; redline?: RedlineRow[]; certificate?: string }

/** Out for signature or signed, Word gets a view link (Legal Document | SharePoint `readOnly`). An
 *  older version is its own Word file, not the shared one, so it is never read only (LB-491). */
export const wordLabel = (d: IntakeDocument, v?: LiveVersion) =>
  d.locked && (!v || isLatestVersion(d.versions, v)) ? 'Open in Word (read only)' : 'Open in Word'
/** A comparison saved as a PDF, before comparisons were Word files (LB-194): no Word file behind it */
export const pdfComparison = (v: DocVersion) => isRedlineVersion(v) && !/\.docx$/i.test(v.file ?? '')
export const NO_WORD_FOR_REDLINE = 'Saved as a PDF before comparisons were Word files. Compare again to open it in Word.'
/** Points a tab opened at the click to `url`, cut off from this page; a new tab when it was blocked. */
const sendTab = (tab: Window | null, url: string) => {
  if (!tab) return void window.open(url, '_blank', 'noopener,noreferrer')
  tab.opener = null
  tab.location.href = url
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
      edits: v.edits,
      note: v.note,
      // A saved comparison (LB-194): its paragraphs with the struck and new words marked, and
      // `cmp` set on every redline version — even one whose rows can't be read — so Send for
      // signature never sends one (Compare takes one once it has text, LB-480)
      redline: redlineRows(v.redline),
      cmp: v.is_redline || undefined,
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
      versions: mine.length ? mine.map(asVersion) : [],
    }
  })
}

/**
 * The pane's Download and Open in Word, one Word file at a time
 * (dec.2026-10-29.one-call-at-a-time-per-control). `busy` is true while one runs.
 */
export function useDocumentFiles(onWordBehind?: (d: IntakeDocument) => void) {
  const refresh = useRefresh()
  const { writeWordFile } = useWordFile()
  const { openInWord } = useOpenInWord()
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
   * (Legal Document | Word Comments `op: "write"`), made for them at the click. A signed copy, or
   * a version with nothing to make a file from, answers `skipped` and is saved as stored.
   *
   * The file is fetched and saved under the document's own name: the link's own name carries
   * the platform's asset prefix, and saving needs no tab, so nothing is left blank or blocked
   * after the await.
   */
  const wordFile = async (d: IntakeDocument, v: LiveVersion) => {
    // a comparison's file is its stored copy (the PDF, or the redline itself), its marks kept. Its
    // live doc holds plain words only until the marks are tracked changes (LB-492), so it is not built from that
    if (isRedlineVersion(v)) return await storedCopy(d, v)
    // the number on screen names the file; the stored position is what the automation reads
    const n = d.versions.indexOf(v) + 1
    const name = `${safeFileName(titleOf(d), 'Document')} v${n}.docx`
    const toastId = toast.loading('Making the Word file…')
    try {
      const result = await writeWordFile({ documentId: d.id, version: v.position ?? n })
      if (result.ok && result.url) {
        if (await saveFromUrl(result.url, name)) toast.success(`“${name}” is downloading`, { id: toastId })
        else toast.dismiss(toastId)
        return
      }
      toast.dismiss(toastId)
      if (result.ok && result.skipped) return await storedCopy(d, v)
      toast.error(result.error || 'Could not make the Word file. Try again.')
    } catch (failure) {
      toast.dismiss(toastId)
      toast.error(failureMessage(failure, 'Could not make the Word file. Try again.'))
    }
  }
  const download = (d: IntakeDocument, v: LiveVersion) => void gate.run(() => wordFile(d, v))

  /**
   * Open in Word (legal-document.open-in-editor): the document's one SharePoint file, made on the
   * first open and the same file for everyone in legal after, in Word for the web. The tab is
   * opened at the click and pointed at the file once it answers, so no popup blocker stops it.
   * With no SharePoint in this workspace it gives the Word file instead, through the same body
   * Download runs, inside this one gate
   * (legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download); any other
   * refusal is shown as it comes. The shared file is the latest version: an older version on
   * screen is given as its own Word file, as Download gives it
   * (legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file, LB-491).
   */
  const openWord = (d: IntakeDocument, v: LiveVersion) =>
    void gate.run(async () => {
      if (!isLatestVersion(d.versions, v)) {
        toast.info(`v${d.versions.indexOf(v) + 1} is an older version, so here is its own Word file. Word for the web holds the latest version.`)
        return await wordFile(d, v)
      }
      const tab = window.open('', '_blank')
      const toastId = toast.loading(d.locked ? 'Opening it in Word, read only…' : 'Opening it in Word…')
      try {
        const result = await openInWord({ documentId: d.id })
        toast.dismiss(toastId)
        if (result.ok && result.url) {
          sendTab(tab, result.url)
          // joined a session whose file lacks the page's newest words: they reach Word after everyone closes it (LB-514)
          if (result.behind === true) onWordBehind?.(d)
          // the row's "Editing in Word" line comes from the editorFile this call just wrote
          refresh(ENTITY.legalDocument)
          return
        }
        tab?.close()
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
        tab?.close()
        toast.dismiss(toastId)
        toast.error(failureMessage(failure, 'Could not open it in Word. Try again.'))
      }
    })

  return { download, openWord, busy: gate.busy }
}
