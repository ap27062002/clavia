import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import { NO_SOURCES, localLine, type DetailsSection, type StatusAnswer } from '@/data/repositoryImport'

// the dialog's portal needs a document; drawn in place, its content is what is tested
vi.mock('@/clavia/shared/ClaviaDialog', () => ({
  default: ({ label, className, children }: { label: string; className: string; children: (close: () => void) => unknown }) =>
    createElement('div', { role: 'dialog', 'aria-label': label, className }, children(() => undefined) as never),
}))

const { UploadCornerCard, stepLine } = await import('./UploadCornerCard')
const { UploadDetailsDialog } = await import('./UploadDetailsDialog')
const { wantsStatus, readCountsAll } = await import('./RepositoryUploads')
const { isProcessing } = await import('./uploadsContext')
type UploadBatch = import('./uploadsContext').UploadBatch
type UploadsApi = import('./uploadsContext').UploadsApi

const noop = () => undefined
const api = (card: UploadBatch | null): UploadsApi => ({
  ready: true,
  card,
  sources: NO_SOURCES,
  choose: () => true,
  cancel: noop,
  close: noop,
  retry: noop,
  retryAll: noop,
  hide: noop,
  notice: null,
  closeNotice: noop,
  openStatus: noop,
})
const batch = (over: Partial<UploadBatch>): UploadBatch => ({
  key: 'up-1',
  source: 'device-upload',
  n: 5,
  skipped: 0,
  batch: 'b1',
  phase: 'checking',
  sending: false,
  local: [],
  pending: [],
  ...over,
})
const status = (over: Partial<StatusAnswer>): StatusAnswer => ({
  lines: [],
  total: 5,
  added: 0,
  notAdded: 0,
  retrying: 0,
  done: false,
  title: '',
  result: '',
  stepNo: 3,
  stepLabel: 'Checking signatures',
  progress: 40,
  canCancel: true,
  summary: [],
  detailsSubtitle: '',
  retryAll: false,
  ...over,
})
const card = (b: UploadBatch | null) => renderToStaticMarkup(createElement(UploadCornerCard, { api: api(b), onGone: noop }))
const text = (html: string) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()

const unreadable: DetailsSection = {
  reason: 'unreadable',
  label: 'Could not be read',
  heading: 'Could not be read · 2 documents failed',
  retry: true,
  left: 2,
  files: [
    { importId: 'i1', fileName: 'Scan.pdf', retryable: true, result: '' },
    { importId: 'i2', fileName: 'Twice.pdf', retryable: true, result: '' },
  ],
}
const unsigned: DetailsSection = {
  reason: 'not-signed',
  label: 'Not signed by all parties',
  heading: 'Not signed by all parties · 1 document failed',
  retry: false,
  left: 0,
  files: [{ importId: 'i3', fileName: 'Draft.docx', retryable: false, result: '' }],
}
const ended = status({
  done: true,
  title: 'Processing completed',
  added: 2,
  notAdded: 3,
  result: '2 of 5 files added · 3 failed',
  stepNo: 0,
  stepLabel: '',
  progress: 100,
  canCancel: false,
  summary: [unsigned, unreadable],
  detailsSubtitle: '3 of 5 files could not be added.',
  retryAll: true,
})

describe('the corner card while the batch processes (r.progress-is-one-card-per-batch)', () => {
  it('draws nothing with no upload', () => {
    expect(card(null)).toBe('')
  })
  it('the round × with its tooltip, the title, Cancel, the time left alone, the bar at the batch progress, the current step and Show progress (LB-906)', () => {
    const html = card(batch({ status: status({}) }))
    expect(html).toContain('class="rp-up"')
    expect(text(html)).toBe('Close. We&#x27;ll notify once completed Uploading 5 files Cancel About 2 min left Checking signatures Show progress')
    // the × is named Close, its tooltip says a notice will come, and the time-left line has no notify words
    expect(html).toMatch(/<button[^>]*class="rp-up-x"[^>]*aria-label="Close"[^>]*aria-describedby="rp-up-x-tip"/)
    expect(html).toContain('id="rp-up-x-tip" class="rp-up-tip" role="tooltip"')
    expect(html).toMatch(/<span class="rp-up-eta">About 2 min left<\/span>/)
    expect(html).not.toContain('Step 3 of 6')
    expect(html).toContain('aria-valuenow="40"')
    expect(html).toContain('width:40%')
    // no line per file and no start message (r.choosing-files-shows-the-card-at-once)
    expect(html).not.toContain('Scan.pdf')
  })
  it('before the first read it shows step 1, and a SharePoint pick reads "Importing N files from SharePoint"', () => {
    const b = batch({ phase: 'sending', batch: '', source: 'sharepoint', n: 3 })
    expect(stepLine(b)).toEqual({ label: 'Reading files', n: 1 })
    expect(text(card(b))).toBe('Close. We&#x27;ll notify once completed Importing 3 files from SharePoint Cancel Less than a minute left Reading files Show progress')
  })
  it('a card rebuilt after a reload takes its title from the source the status answer names (hp.rebuilt-card-title)', () => {
    // a rebuilt card has no chosen count of its own (n 0): the server's total names N
    const rebuilt = batch({ n: 0, source: 'device-upload', status: status({ total: 3, source: 'sharepoint' }) })
    expect(text(card(rebuilt))).toContain('Importing 3 files from SharePoint')
    expect(text(card(batch({ n: 0, status: status({ total: 2, source: 'google-drive' }) })))).toContain('Importing 2 files from Google Drive')
  })
  it('N is the files chosen: a status that holds only some of them while parts are still sent does not change the title', () => {
    const sending = batch({ n: 9, phase: 'sending', status: status({ total: 4 }) })
    expect(text(card(sending))).toContain('Uploading 9 files')
    expect(text(card(sending))).not.toContain('Uploading 4 files')
    expect(text(card(batch({ n: 9, status: status({ total: 9 }) })))).toContain('Uploading 9 files')
  })
  it('after the move to checking, a read asked for while parts were sent (total 5) keeps the chosen N', () => {
    expect(text(card(batch({ n: 9, phase: 'checking', status: status({ total: 5 }) })))).toContain('Uploading 9 files')
  })
  it('once a read asked for after every part was sent has landed, N follows the latest read: 9, or 8 after a delete (dec.2026-11-17)', () => {
    expect(text(card(batch({ n: 9, phase: 'checking', counted: true, status: status({ total: 9 }) })))).toContain('Uploading 9 files')
    expect(text(card(batch({ n: 9, phase: 'checking', counted: true, status: status({ total: 8 }) })))).toContain('Uploading 8 files')
  })
  it('only a read asked for after sending ended, for the same batch, counts the whole choice', () => {
    expect(readCountsAll(batch({ phase: 'sending' }), batch({ phase: 'checking' }))).toBe(false)
    expect(readCountsAll(batch({ phase: 'checking' }), batch({ phase: 'checking' }))).toBe(true)
    expect(readCountsAll(batch({ phase: 'checking' }), batch({ phase: 'sending' }))).toBe(false)
    expect(readCountsAll(batch({ phase: 'checking', batch: 'b1' }), batch({ phase: 'checking', batch: 'b2' }))).toBe(false)
  })
  it('hidden with its ×, it draws nothing, running or finished (r.hiding-the-card)', () => {
    expect(card(batch({ hidden: true, status: status({}) }))).toBe('')
    expect(card(batch({ hidden: true, phase: 'done', status: ended }))).toBe('')
  })
  it('the × is off while a Cancel is on its way', () => {
    expect(card(batch({ phase: 'cancelling', status: status({}) }))).toMatch(/<button[^>]*class="rp-up-x"[^>]*disabled=""/)
  })
  it('the time left counts the files still in process, about 15 seconds each', () => {
    const lines = [localLine('A.pdf', 'added'), localLine('B.pdf', 'in-process'), localLine('C.pdf', 'in-process')]
    expect(text(card(batch({ status: status({ lines }) })))).toContain('Less than a minute left')
  })
  it('Cancel is off while its press is on its way; Upload is off while a batch processes', () => {
    expect(card(batch({ phase: 'cancelling', status: status({}) }))).toMatch(/<button[^>]*disabled=""[^>]*>Cancel/)
    expect(isProcessing(batch({ phase: 'checking' }))).toBe(true)
    expect(isProcessing(batch({ phase: 'cancelling' }))).toBe(true)
    expect(isProcessing(batch({ phase: 'done' }))).toBe(false)
    expect(isProcessing(null)).toBe(false)
  })
  it('a failed read and skipped files show on the card; it keeps going', () => {
    const t = text(card(batch({ skipped: 2, readError: 'The upload could not be read.', status: status({}) })))
    expect(t).toContain('2 files were skipped because they were not PDF, DOC or DOCX.')
    expect(t).toContain('The upload could not be read.')
  })
})

describe('the finished card (r.the-finished-card)', () => {
  it('"Processing completed", the summary, a warning mark, View details and Close when a file failed', () => {
    const html = card(batch({ phase: 'done', status: ended }))
    expect(text(html)).toBe('! Processing completed 2 of 5 files added · 3 failed View details Close')
    expect(html).toContain('rp-up-ic is-warn')
    // the finished card has no round ×
    expect(html).not.toContain('rp-up-x')
  })
  it('a tick and no View details when every file was added', () => {
    const html = card(batch({ phase: 'done', status: status({ done: true, title: 'Processing completed', added: 5, result: 'All 5 files added', progress: 100 }) }))
    expect(text(html)).toBe('Processing completed All 5 files added Close')
    expect(html).toContain('rp-up-ic is-ok')
    expect(html).not.toContain('View details')
  })
  it('the summary follows the retries, as the server counts them (retry.r.the-summary-follows-the-retries)', () => {
    const later = { ...ended, added: 3, result: '3 of 5 files added · 2 failed' }
    expect(text(card(batch({ phase: 'done', status: later })))).toContain('3 of 5 files added · 2 failed')
  })
  it('no 7-year warning and no line per file (check.r.a-file-already-past-retention-is-added-with-a-warning removed)', () => {
    const t = text(card(batch({ phase: 'done', status: { ...ended, lines: [localLine('MSA.pdf', 'added')] } })))
    expect(t).not.toMatch(/7 years|erased|MSA\.pdf/)
  })
})

const details = (b: UploadBatch) => renderToStaticMarkup(createElement(UploadDetailsDialog, { b, api: api(b), onClosed: noop }))

describe('Upload details (r.the-failed-files-summary-words, legal-repository-import.retry)', () => {
  it('the title, the subtitle and one folded section per reason with no Retry on it, then Close, Retry and its signing tip (LB-906)', () => {
    const html = details(batch({ phase: 'done', status: ended }))
    expect(html).toContain('aria-label="Upload details"')
    expect(text(html)).toBe(
      'Upload details 3 of 5 files could not be added. Not signed by all parties · 1 document failed Could not be read · 2 documents failed Close Retry Documents with signing errors cannot be retried. Re-upload with all signs.',
    )
    expect(html).toContain('role="tooltip"')
    expect(html).toMatch(/aria-describedby="rp-ud-tip"[^>]*>Retry</)
    // folded: no file shows until its heading is clicked
    expect(html).not.toContain('Scan.pdf')
    expect(html.match(/aria-expanded="false"/g)).toHaveLength(2)
  })
  it('Retry is off when nothing is left to retry, as when every failure is a signature failure', () => {
    const html = details(batch({ phase: 'done', status: { ...ended, summary: [unsigned], retryAll: false } }))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Retry<\/button>/)
    expect(html.match(/>Retry</g)).toHaveLength(1)
  })
  it('Retry is off once every retryable file was pressed or retried', () => {
    const html = details(batch({ phase: 'done', status: ended, pending: ['Scan.pdf', 'Twice.pdf'] }))
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Retry<\/button>/)
  })
  it('no signing tip when no file failed for a missing signature', () => {
    const html = details(batch({ phase: 'done', status: { ...ended, summary: [unreadable] } }))
    expect(html).not.toContain('role="tooltip"')
    expect(html).not.toContain('aria-describedby')
  })
  it('while the batch runs (Show progress): the reasons first, then the label and the files in process with a spinner, and Retry off', () => {
    const lines = [localLine('A.pdf', 'added'), localLine('B.pdf', 'in-process')]
    const html = details(batch({ status: status({ lines, summary: [unreadable], retryAll: true }), local: [localLine('C.pdf', 'sending')] }))
    // the only reason opens with its files showing (pm:request-2026-11-24-repository-upload-qa-round-4.md)
    expect(text(html)).toMatch(/^Upload details 2 files upload in process · 2 failed Could not be read · 2 documents failed Scan\.pdf Twice\.pdf Uploading · 2 files B\.pdf C\.pdf Close Retry$/)
    expect(html).toContain('aria-label="Files in process"')
    expect(html.match(/aria-label="Uploading"/g)).toHaveLength(2)
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Retry<\/button>/)
  })
  it('with no reason above, the files in process show with no Uploading label', () => {
    const html = details(batch({ status: status({ lines: [localLine('B.pdf', 'in-process')] }) }))
    expect(text(html)).toBe('Upload details 1 file upload in process B.pdf Close Retry')
    expect(html).not.toContain('rp-ud-lbl')
  })
  it('more than five files in process: the first five, then "View all N files" with N every file in process; five or fewer: no link', () => {
    const lines = Array.from({ length: 7 }, (_, i) => localLine(`Slow ${i + 1}.pdf`, 'in-process'))
    const html = details(batch({ status: status({ lines }) }))
    expect(html.match(/aria-label="Uploading"/g)).toHaveLength(5)
    expect(text(html)).toContain('Slow 5.pdf View all 7 files Close')
    expect(html).not.toContain('Slow 6.pdf')
    expect(html).toMatch(/<button[^>]*aria-expanded="false"[^>]*>View all 7 files<\/button>/)
    const five = details(batch({ status: status({ lines: lines.slice(0, 5) }) }))
    expect(five.match(/aria-label="Uploading"/g)).toHaveLength(5)
    expect(five).not.toMatch(/View all|Show fewer/)
  })
  it('each reason heading is headed by its mark: the red Terminated disc with a white × for Not signed, an amber ! for Could not be read', () => {
    const html = details(batch({ phase: 'done', status: ended }))
    expect(html).toMatch(/class="rp-ud-mk" style="color:#B4472F"[^>]*><svg[^]*M5\.9 5\.9l4\.2 4\.2[^]*Not signed by all parties · 1 document failed/)
    expect(html).toMatch(/class="rp-ud-mk" style="color:#C28A1E"[^>]*><svg[^]*M8 4\.6v4\.2[^]*Could not be read · 2 documents failed/)
  })
  it('while the batch runs, the failures found so far, one section per reason, with no retry until it ends', () => {
    const lines = [
      localLine('B.pdf', 'in-process'),
      localLine('Draft.pdf', 'not-added', 'Not signed by all parties'),
      localLine('Scan.pdf', 'not-added', 'Could not be read'),
      { ...localLine('Old.pdf', 'not-added', 'Could not be read'), retried: true },
    ]
    const html = details(batch({ status: status({ lines }) }))
    expect(text(html)).toBe(
      'Upload details 1 file upload in process · 2 failed Not signed by all parties · 1 document failed Could not be read · 1 document failed Uploading · 1 file B.pdf Close Retry Documents with signing errors cannot be retried. Re-upload with all signs.',
    )
    expect(html).toMatch(/<button[^>]*disabled=""[^>]*>Retry<\/button>/)
    expect(html).not.toContain('Retry Scan.pdf')
  })
  it('the subtitle reads "Every file that failed has now been added." once none is left', () => {
    const all = { ...ended, added: 5, detailsSubtitle: 'Every file that failed has now been added.', retryAll: false }
    expect(text(details(batch({ phase: 'done', status: all })))).toContain('Every file that failed has now been added.')
  })
})

describe('polling (retry.r.the-summary-follows-the-retries)', () => {
  it('reads while the batch is sent or checked, and once done only while retried files are not yet answered', () => {
    expect(wantsStatus(batch({ phase: 'checking' }))).toBe(true)
    expect(wantsStatus(batch({ phase: 'sending', batch: '' }))).toBe(false)
    expect(wantsStatus(batch({ phase: 'done', status: ended }))).toBe(false)
    expect(wantsStatus(batch({ phase: 'done', status: { ...ended, retrying: 1 } }))).toBe(true)
    expect(wantsStatus(batch({ phase: 'done', status: ended, pending: ['Scan.pdf'] }))).toBe(true)
    expect(wantsStatus(batch({ phase: 'cancelling' }))).toBe(false)
  })
})
