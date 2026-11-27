import { describe, expect, it, vi } from 'vitest'
import type { UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'
import {
  CANCELLED,
  CHECK_STEPS,
  DONE_TITLE,
  HIDDEN_READ_FAILS_MS,
  HIDE_TIP,
  IN_PROCESS_SHOWN,
  NOTICE_LINK,
  NOTICE_WORDS,
  REPOSITORY_IMPORT,
  STATUS_POLL_MS,
  STATUS_READ_LIMIT_MS,
  SEND_FAILED,
  SEND_PART,
  addFilesParams,
  afterStatus,
  cardTitle,
  detailsSubtitle,
  failedCount,
  fileView,
  filesFor,
  filesInProcess,
  finishedOf,
  freshCopies,
  inProcessSubtitle,
  isAcceptedFile,
  keepForward,
  isListQuery,
  localLine,
  mergeLines,
  nothingToUpload,
  parseAddFiles,
  parseCancel,
  parseOk,
  parseRetry,
  parseStatus,
  partLines,
  partsOf,
  resultLine,
  retryAllNames,
  retryParams,
  sectionHeading,
  sectionRetryNames,
  sendInParts,
  skippedNote,
  splitAccepted,
  stateOf,
  statesChanged,
  secondsLeft,
  timeLeft,
  timeLeftOf,
  toImportFile,
  uploadingLabel,
  viewAllLabel,
  withTimeLimit,
  type AddFilesAnswer,
  type DetailsSection,
  type ImportLine,
  type ImportParsed,
  type PartSent,
  type StatusAnswer,
} from './repositoryImport'
import { REPOSITORY_LIST, callRequest } from './repository'

const line = (fileName: string, state: ImportLine['state'], extra: Partial<ImportLine> = {}): ImportLine => ({
  ...localLine(fileName, state),
  ...extra,
})

describe('the Import binding', () => {
  it('is Legal Repository | Import, and its call carries op, files, source and batch', () => {
    expect(REPOSITORY_IMPORT?.automationId).toBe('6af6f0e9f3a78544d06d173a')
    const req = callRequest(REPOSITORY_IMPORT!, { op: 'status', batch: 'b1' }) as { inputs: { parameters: Record<string, unknown> } }
    expect(req.inputs.parameters.op).toBe('status')
    expect(req.inputs.parameters.batch).toBe('b1')
    // the stored templates are replaced, never left as "{{…}}" strings
    expect(req.inputs.parameters.files).toBeUndefined()
  })
  it('takes batch as an input, so a later part of one choice can join its batch', () => {
    expect(REPOSITORY_IMPORT?.overridable).toContain('batch')
  })
})

describe('only single PDF, DOC or DOCX files (legal-repository-import.r.only-single-pdf-doc-or-docx-files)', () => {
  it('takes the three types in any case and skips the rest', () => {
    expect(isAcceptedFile('Lease.PDF')).toBe(true)
    expect(isAcceptedFile('NDA.docx')).toBe(true)
    expect(isAcceptedFile('Old.doc')).toBe(true)
    expect(isAcceptedFile('Rates.xlsx')).toBe(false)
    expect(isAcceptedFile('scan.png')).toBe(false)
    const { take, skipped } = splitAccepted([{ name: 'a.pdf' }, { name: 'b.xlsx' }, { name: 'c.docx' }])
    expect(take.map((f) => f.name)).toEqual(['a.pdf', 'c.docx'])
    expect(skipped).toBe(1)
  })
  it('says why nothing went when every file was skipped, and notes skips on the card', () => {
    expect(nothingToUpload(1)).toBe('Nothing to upload: 1 file skipped as it was not PDF, DOC or DOCX.')
    expect(nothingToUpload(3)).toBe('Nothing to upload: 3 files skipped as they were not PDF, DOC or DOCX.')
    expect(skippedNote(2)).toBe('2 files were skipped because they were not PDF, DOC or DOCX.')
  })
})

describe('the corner card\'s words (r.progress-is-one-card-per-batch, add-from-device.r.one-file-reads-uploading-1-file)', () => {
  it('titles the card "Uploading N files", in the singular for one, or "Importing N files from <source>"', () => {
    expect(cardTitle(1)).toBe('Uploading 1 file')
    expect(cardTitle(4)).toBe('Uploading 4 files')
    expect(cardTitle(3, 'sharepoint')).toBe('Importing 3 files from SharePoint')
    expect(cardTitle(1, 'google-drive')).toBe('Importing 1 file from Google Drive')
  })
  it('the six steps in order; the card says only the time left, not "Step n of 6" and no notify words (LB-906)', () => {
    expect(CHECK_STEPS).toHaveLength(6)
    expect(CHECK_STEPS[2]).toBe('Checking signatures')
    expect(timeLeft(0)).toBe('Less than a minute left')
    expect(timeLeft(3)).toBe('Less than a minute left')
    expect(timeLeft(4)).toBe('About 1 min left')
    expect(timeLeft(5)).toBe('About 2 min left')
  })
  it('guesses the time left from the bar once it moves, so it falls while files are held (Atlas LB-906)', () => {
    // before the bar moves, or in the first seconds: the per-file guess
    expect(secondsLeft(4, 0, 30)).toBe(60)
    expect(secondsLeft(4, 50, 2)).toBe(60)
    // then the bar's pace: half done in 30 s leaves 30 s, whatever the held count says
    expect(secondsLeft(4, 50, 30)).toBe(30)
    expect(secondsLeft(14, 25, 60)).toBe(180)
    // resumed after a reload at 60%: only the bar's move since then counts
    expect(secondsLeft(14, 60, 10, 60)).toBe(210)
    expect(secondsLeft(14, 70, 60, 60)).toBe(180)
    expect(timeLeftOf(180)).toBe('About 3 min left')
    expect(timeLeftOf(-5)).toBe('Less than a minute left')
  })
  it("the notify words are the round ×'s tooltip, and the notice reads 'Upload process completed · Check status'", () => {
    expect(HIDE_TIP).toBe("Close. We'll notify once completed")
    expect(`${NOTICE_WORDS}${NOTICE_LINK}`).toBe('Upload process completed · Check status')
    expect(NOTICE_LINK).toBe('status')
  })
  it("Upload details' running subtitle adds ' · M failed' only once a file has failed", () => {
    expect(inProcessSubtitle(1)).toBe('1 file upload in process')
    expect(inProcessSubtitle(3)).toBe('3 files upload in process')
    expect(inProcessSubtitle(3, 0)).toBe('3 files upload in process')
    expect(inProcessSubtitle(6, 1)).toBe('6 files upload in process · 1 failed')
    expect(inProcessSubtitle(7, 2)).toBe('7 files upload in process · 2 failed')
  })
  it('M counts the files under the reason headings; the label and View all count the files still being checked', () => {
    const g = (n: number): DetailsSection => ({
      reason: 'unreadable',
      label: 'Could not be read',
      heading: '',
      retry: false,
      left: 0,
      files: Array.from({ length: n }, (_, i) => ({ importId: '', fileName: `f${i}`, retryable: false, result: '' as const })),
    })
    expect(failedCount([])).toBe(0)
    expect(failedCount([g(1), g(2)])).toBe(3)
    expect(IN_PROCESS_SHOWN).toBe(5)
    expect(uploadingLabel(7)).toBe('Uploading · 7 files')
    expect(uploadingLabel(1)).toBe('Uploading · 1 file')
    expect(viewAllLabel(7)).toBe('View all 7 files')
  })
  it('the files still in process: the server\'s in-process lines and the ones still sending', () => {
    const st = { lines: [line('A.pdf', 'added'), line('B.pdf', 'in-process'), line('C.pdf', 'not-added')] } as StatusAnswer
    expect(filesInProcess(st, [localLine('D.pdf', 'sending'), localLine('B.pdf', 'sending')])).toEqual(['B.pdf', 'D.pdf'])
    expect(filesInProcess(undefined, [])).toEqual([])
  })
  it('counts files, not names: two files both named Signed.pdf are two, while the server holds one of them (hp.which-n)', () => {
    const st = { lines: [line('Signed.pdf', 'in-process'), line('A.pdf', 'added')] } as StatusAnswer
    const local = [localLine('Signed.pdf', 'in-process'), localLine('Signed.pdf', 'sending')]
    expect(filesInProcess(st, local)).toEqual(['Signed.pdf', 'Signed.pdf'])
    // once the server holds both, the local lines are covered one for one: still two, never four
    const both = { lines: [line('Signed.pdf', 'in-process'), line('Signed.pdf', 'in-process')] } as StatusAnswer
    expect(filesInProcess(both, local)).toEqual(['Signed.pdf', 'Signed.pdf'])
  })
  it('words the finished card and Upload details (r.the-finished-card, r.the-failed-files-summary-words)', () => {
    expect(DONE_TITLE).toBe('Processing completed')
    expect(resultLine(5, 3)).toBe('3 of 5 files added · 2 failed')
    expect(resultLine(2, 2)).toBe('All 2 files added')
    expect(detailsSubtitle(5, 3)).toBe('2 of 5 files could not be added.')
    expect(detailsSubtitle(5, 5)).toBe('Every file that failed has now been added.')
    expect(sectionHeading('Could not be read', 1)).toBe('Could not be read · 1 document failed')
    expect(sectionHeading('Not signed by all parties', 2)).toBe('Not signed by all parties · 2 documents failed')
    expect(CANCELLED).toBe('Upload cancelled. Nothing was added.')
  })
})

const fileOf = (name: string) => ({ name, url: `/f/${name}`, source: `/f/${name}`, sourceType: 'URL' as const, fileType: 'pdf', mimeType: 'application/pdf', size: 1 })

describe('leaving while files are sent (add-from-device.r.leaving-while-files-are-sent)', () => {
  it('sends a choice one file at a time, in the order chosen (Atlas LB-811: one add-files call per file)', () => {
    const ten = Array.from({ length: 10 }, (_, i) => `f${i + 1}.pdf`)
    const parts = partsOf(ten)
    expect(SEND_PART).toBe(1)
    expect(parts).toEqual(ten.map((n) => [n]))
    expect(parts.every((p) => p.length <= SEND_PART)).toBe(true)
    expect(parts.flat()).toEqual(ten)
    expect(parts.length).toBeGreaterThan(1)
    expect(partsOf(['a', 'b', 'c'], 1)).toEqual([['a'], ['b'], ['c']])
    expect(partsOf([])).toEqual([])
  })
  it('the first part starts the batch; each later part of the choice joins it by batch', () => {
    expect(addFilesParams([fileOf('a.pdf')], 'device-upload')).toEqual({ op: 'add-files', files: [fileOf('a.pdf')], source: 'device-upload' })
    expect(addFilesParams([fileOf('b.pdf')], 'device-upload', 'b1')).toEqual({ op: 'add-files', files: [fileOf('b.pdf')], source: 'device-upload', batch: 'b1' })
    const req = callRequest(REPOSITORY_IMPORT!, addFilesParams([fileOf('b.pdf')], 'device-upload', 'b1')) as { inputs: { parameters: Record<string, unknown> } }
    expect(req.inputs.parameters.batch).toBe('b1')
    expect(req.inputs.parameters.op).toBe('add-files')
  })
  it("a part's lines: add-files' own, a refused file kept; the uploader's failures after", () => {
    const ok = parseAddFiles({ response: { ok: true, batch: 'b1', imports: [{ fileName: 'A.pdf', state: 'in-process' }, { fileName: 'Bad.pdf', state: 'not-added', reasonLabel: 'Could not be read' }] } })
    expect(partLines(['A.pdf', 'Bad.pdf'], ['Lost.pdf'], ok).map((l) => `${l.fileName}:${l.state}:${l.reasonLabel}`)).toEqual([
      'A.pdf:in-process:',
      'Bad.pdf:not-added:Could not be read',
      `Lost.pdf:not-added:${SEND_FAILED}`,
    ])
    const bare = parseAddFiles({ response: { ok: true, batch: 'b1' } })
    expect(partLines(['A.pdf'], [], bare).map((l) => l.state)).toEqual(['in-process'])
  })
  it("a refused part's files are Not added; the other parts' lines are untouched", () => {
    const no = parseAddFiles({ response: { ok: false, error: 'The files could not be added.' } })
    expect(partLines(['C.pdf'], [], no)).toEqual([localLine('C.pdf', 'not-added', SEND_FAILED)])
  })
  it("merges the status lines of several add-files of one batch with each part's refused lines", () => {
    // part 1 gave A (In process) and Bad (refused, no stored line); part 2 gave C; status holds A and C
    const local = [
      ...partLines(['A.pdf', 'Bad.pdf'], [], parseAddFiles({ response: { ok: true, batch: 'b1', imports: [{ fileName: 'A.pdf', state: 'in-process' }, { fileName: 'Bad.pdf', state: 'not-added', reasonLabel: 'Could not be read' }] } })),
      ...partLines(['C.pdf'], ['Lost.pdf'], parseAddFiles({ response: { ok: true, batch: 'b1', imports: [{ fileName: 'C.pdf', state: 'in-process' }] } })),
    ]
    const all = mergeLines([line('A.pdf', 'added'), line('C.pdf', 'not-added', { reasonLabel: 'Not signed by all parties' })], local)
    expect(all.map((l) => `${l.fileName}:${l.state}`)).toEqual(['A.pdf:added', 'C.pdf:not-added', 'Bad.pdf:not-added', 'Lost.pdf:not-added'])
  })
  it("a done status while parts are still sent or added is not the batch's end", () => {
    expect(afterStatus({ adding: true }, true)).toBe('update')
    expect(afterStatus({ adding: false }, false)).toBe('update')
    expect(afterStatus({ adding: false }, true)).toBe('result')
  })
})

/** A hand-driven uploader: each part's send waits until the test lets it finish. */
function harness(answers: ImportParsed<AddFilesAnswer>[]) {
  const log: string[] = []
  const gates: (() => void)[] = []
  const lines = new Map<number, string[]>()
  const calls: { names: string[]; batch?: string }[] = []
  let n = 0
  const run = (parts: string[][], failNames: string[] = []) =>
    sendInParts<{ name: string }>({
      parts: parts.map((p) => p.map((name) => ({ name }))),
      send: (part) =>
        new Promise<PartSent<{ name: string }>>((resolve) => {
          gates.push(() => {
            log.push(`sent ${part.map((f) => f.name).join(',')}`)
            resolve({ sent: part.filter((f) => !failNames.includes(f.name)).map((f) => ({ file: f, legal: fileOf(f.name) })), failed: part.filter((f) => failNames.includes(f.name)) })
          })
        }),
      addFiles: async (files, batch) => {
        calls.push({ names: files.map((f) => f.name), batch })
        log.push(`add ${files.map((f) => f.name).join(',')}${batch ? ` +${batch}` : ''}`)
        return answers[n++] ?? answers[answers.length - 1]!
      },
      onSent: () => undefined,
      onAdded: (i, l) => lines.set(i, l.map((x) => `${x.fileName}:${x.state}`)),
      onBatch: (b) => log.push(`batch ${b}`),
    })
  const flush = () => new Promise((r) => setTimeout(r, 0))
  return { log, gates, lines, calls, run, flush }
}

describe('sending a choice part by part (add-from-device.r.leaving-while-files-are-sent, t.14, t.15)', () => {
  const ok = (batch: string): ImportParsed<AddFilesAnswer> => ({ ok: true, batch, imports: [], count: 1, message: 'Uploading 1 file. It shows as In process until done.' })
  it('imports each part as soon as it is sent, before the later parts are sent, and joins one batch', async () => {
    const h = harness([ok('b1'), ok('b1'), ok('b1')])
    const done = h.run([['1.pdf', '2.pdf'], ['3.pdf', '4.pdf'], ['5.pdf']])
    await h.flush()
    expect(h.gates).toHaveLength(3)
    h.gates[0]!()
    await h.flush()
    // the person could leave now: files 1 and 2 are already imported, 3 to 5 not yet sent
    expect(h.log).toEqual(['sent 1.pdf,2.pdf', 'add 1.pdf,2.pdf', 'batch b1'])
    h.gates[1]!()
    await h.flush()
    h.gates[2]!()
    expect(await done).toBe('b1')
    expect(h.calls.map((c) => c.batch)).toEqual([undefined, 'b1', 'b1'])
    expect(h.log.filter((l) => l.startsWith('batch'))).toEqual(['batch b1'])
  })
  it('a refused first part leaves the batch to the next part that is taken', async () => {
    const h = harness([{ ok: false, forbidden: false, error: 'The files could not be added.' }, ok('b2'), ok('b2')])
    const done = h.run([['1.pdf'], ['2.pdf'], ['3.pdf']])
    await h.flush()
    h.gates.forEach((g) => g())
    expect(await done).toBe('b2')
    expect(h.calls.map((c) => c.batch)).toEqual([undefined, undefined, 'b2'])
    expect(h.lines.get(0)).toEqual(['1.pdf:not-added'])
    expect(h.lines.get(1)).toEqual(['2.pdf:in-process'])
  })
  it('a part the uploader could not send makes no add-files call; its lines say Could not be read', async () => {
    const h = harness([ok('b1')])
    const done = h.run([['1.pdf'], ['2.pdf']], ['1.pdf'])
    await h.flush()
    h.gates.forEach((g) => g())
    expect(await done).toBe('b1')
    expect(h.calls.map((c) => c.names)).toEqual([['2.pdf']])
    expect(h.lines.get(0)).toEqual(['1.pdf:not-added'])
  })
  it('answers no batch when nothing reached the server', async () => {
    const h = harness([ok('b1')])
    const done = h.run([['1.pdf']], ['1.pdf'])
    await h.flush()
    h.gates.forEach((g) => g())
    expect(await done).toBe('')
    expect(h.calls).toHaveLength(0)
  })
})

describe('Cancel adds nothing (r.cancel-adds-nothing)', () => {
  it('adds no part sent after Cancel, and stops sending', async () => {
    let stop = false
    const added: string[] = []
    const gates: (() => void)[] = []
    const done = sendInParts<{ name: string }>({
      parts: [[{ name: '1.pdf' }], [{ name: '2.pdf' }], [{ name: '3.pdf' }]],
      send: (part) => new Promise((resolve) => gates.push(() => resolve({ sent: part.map((f) => ({ file: f, legal: fileOf(f.name) })), failed: [] }))),
      addFiles: async (files) => {
        added.push(...files.map((f) => f.name))
        return { ok: true, batch: 'b1', imports: [], count: 1, message: '' }
      },
      onSent: () => undefined,
      onAdded: () => undefined,
      onBatch: () => undefined,
      stopped: () => stop,
    })
    await new Promise((r) => setTimeout(r, 0))
    gates[0]!()
    await new Promise((r) => setTimeout(r, 0))
    stop = true
    gates[1]!()
    gates[2]!()
    expect(await done).toBe('b1')
    expect(added).toEqual(['1.pdf'])
  })
  it("reads cancel's message, or the book's words when none is sent", () => {
    expect(parseCancel({ response: { ok: true, message: 'Upload cancelled. Nothing was added.' } })).toEqual({ ok: true, message: CANCELLED })
    expect(parseCancel({ response: { ok: true } })).toEqual({ ok: true, message: CANCELLED })
    const late = parseCancel({ response: { ok: false, error: 'This upload has already finished.' } })
    expect(late.ok).toBe(false)
  })
})

describe('reading the answers: anything but ok === true is a refusal', () => {
  it('add-files gives the batch, the message and every import line', () => {
    const a = parseAddFiles({
      response: {
        ok: true,
        batch: 'b1',
        count: 2,
        message: 'Uploading 2 files. They show as In process until done.',
        imports: [
          { fileName: 'A.pdf', state: 'in-process', stepLabel: 'Reading files' },
          { fileName: 'B.pdf', state: 'not-added', reasonLabel: 'Not a PDF, DOC or DOCX' },
        ],
      },
    })
    expect(a.ok).toBe(true)
    if (!a.ok) return
    expect(a.batch).toBe('b1')
    expect(a.imports.map((l) => l.state)).toEqual(['in-process', 'not-added'])
    expect(a.imports[1]!.reasonLabel).toBe('Not a PDF, DOC or DOCX')
  })
  it('an answer with no ok, or forbidden, is refused', () => {
    expect(parseAddFiles({ response: { batch: 'b1' } }).ok).toBe(false)
    const f = parseStatus({ response: { ok: false, forbidden: true } })
    expect(f.ok).toBe(false)
    if (!f.ok) expect(f.forbidden).toBe(true)
    const r = parseOk({ response: { ok: false, error: 'Wait until every file of this batch is checked.' } }, 'x')
    expect(r.ok).toBe(false)
    if (!r.ok) expect(r.error).toBe('Wait until every file of this batch is checked.')
  })
  it('status reads the step, the bar, the result, Upload details and sources', () => {
    const s = parseStatus({
      response: {
        ok: true,
        lines: [
          { fileName: 'Scan.pdf', state: 'not-added', reasonLabel: 'Could not be read' },
          { fileName: 'MSA.pdf', state: 'added', documentName: 'MSA (1)' },
        ],
        total: 2,
        added: 1,
        notAdded: 1,
        retrying: 0,
        done: true,
        title: 'Processing completed',
        result: '1 of 2 files added · 1 failed',
        stepNo: 0,
        stepLabel: '',
        progress: 100,
        canCancel: false,
        summary: [
          {
            reason: 'unreadable',
            label: 'Could not be read',
            count: 1,
            heading: 'Could not be read · 1 document failed',
            retry: true,
            left: 1,
            files: [{ importId: 'i1', fileName: 'Scan.pdf', state: 'not-added', retryable: true, result: '' }],
          },
        ],
        detailsSubtitle: '1 of 2 files could not be added.',
        retryAll: true,
        sources: { deviceUpload: true, sharepoint: { connected: false, connectionId: '' }, googleDrive: { connected: true, connectionId: 'c9' } },
      },
    })
    expect(s.ok).toBe(true)
    if (!s.ok) return
    expect(s.done).toBe(true)
    expect(s.title).toBe('Processing completed')
    expect(s.result).toBe('1 of 2 files added · 1 failed')
    expect(s.progress).toBe(100)
    expect(s.summary[0]).toEqual({
      reason: 'unreadable',
      label: 'Could not be read',
      heading: 'Could not be read · 1 document failed',
      retry: true,
      left: 1,
      files: [{ importId: 'i1', fileName: 'Scan.pdf', retryable: true, result: '' }],
    })
    expect(s.detailsSubtitle).toBe('1 of 2 files could not be added.')
    expect(s.retryAll).toBe(true)
    expect(s.sources?.googleDrive).toEqual({ connected: true, connectionId: 'c9' })
  })
  it('status while processing: the one current step and its place, the bar and Cancel', () => {
    const s = parseStatus({ response: { ok: true, total: 4, done: false, stepNo: 3, stepLabel: 'Checking signatures', progress: 42, canCancel: true, retrying: 0 } })
    expect(s.ok && [s.stepNo, s.stepLabel, s.progress, s.canCancel]).toEqual([3, 'Checking signatures', 42, true])
    // a step with no label reads its name from the six steps; a step out of range is kept to 6
    const t = parseStatus({ response: { ok: true, stepNo: 9 } })
    expect(t.ok && [t.stepNo, t.stepLabel]).toEqual([6, 'Extracting fields'])
  })
  it('add-files refused while another upload of the caller runs carries busyBatch (Atlas LB-864)', () => {
    const a = parseAddFiles({
      response: { ok: false, error: 'Your upload of Contract.pdf and 8 more files is still in process…', busyBatch: 'b-busy' },
    })
    expect(a.ok).toBe(false)
    if (a.ok) return
    expect(a.error).toBe('Your upload of Contract.pdf and 8 more files is still in process…')
    expect(a.busyBatch).toBe('b-busy')
  })
  it('an ordinary add-files refusal carries no busyBatch', () => {
    const a = parseAddFiles({ response: { ok: false, error: 'The files could not be added.' } })
    expect(a.ok).toBe(false)
    if (a.ok) return
    expect(a.busyBatch).toBeUndefined()
  })
  it('status with no batch answers the caller\'s own upload still running, by its batch (Atlas LB-864)', () => {
    const running = parseStatus({ response: { ok: true, batch: 'b-running', total: 3, done: false } })
    expect(running.ok && running.batch).toBe('b-running')
    const nothing = parseStatus({ response: { ok: true, total: 0 } })
    expect(nothing.ok && nothing.batch).toBeUndefined()
  })
  it("status says when none of the asked batch's files are the caller's (Atlas LB-1019)", () => {
    const other = parseStatus({ response: { ok: true, total: 0, done: false, notYours: true } })
    expect(other.ok && other.notYours).toBe(true)
    const own = parseStatus({ response: { ok: true, total: 2, done: false } })
    expect(own.ok && own.notYours).toBe(false)
  })
  it('reads the state words the server may send', () => {
    expect(stateOf('not-added')).toBe('not-added')
    expect(stateOf('not_added')).toBe('not-added')
    expect(stateOf('added')).toBe('added')
    expect(stateOf('in-process')).toBe('in-process')
    expect(stateOf(undefined)).toBe('in-process')
  })
})

describe('a status read with a time limit (dec.2026-11-19.an-error-while-the-card-is-hidden, rv1.03)', () => {
  it('gives up well under the minute, and the poll itself is unchanged', () => {
    expect(STATUS_POLL_MS).toBe(3000)
    expect(STATUS_READ_LIMIT_MS).toBeLessThan(HIDDEN_READ_FAILS_MS / 2)
    expect(HIDDEN_READ_FAILS_MS).toBe(60_000)
  })
  it('a read that hangs fails with the words given once the limit passes; one that answers in time keeps its answer', async () => {
    vi.useFakeTimers()
    try {
      const hung = withTimeLimit(new Promise<string>(() => undefined), 10_000, 'The upload could not be read.')
      const caught = hung.catch((e: Error) => e.message)
      vi.advanceTimersByTime(9_999)
      vi.advanceTimersByTime(1)
      expect(await caught).toBe('The upload could not be read.')
      const quick = withTimeLimit(Promise.resolve('ok'), 10_000, 'late')
      expect(await quick).toBe('ok')
    } finally {
      vi.useRealTimers()
    }
  })
  it("keeps the status answer's source, so a rebuilt card keeps its title; an unknown or empty source is left out", () => {
    const sp = parseStatus({ response: { ok: true, batch: 'b1', total: 3, source: 'sharepoint' } })
    expect(sp.ok && sp.source).toBe('sharepoint')
    const gd = parseStatus({ response: { ok: true, batch: 'b1', total: 3, source: 'google-drive' } })
    expect(gd.ok && gd.source).toBe('google-drive')
    const none = parseStatus({ response: { ok: true, batch: 'b1', total: 3, source: '' } })
    expect(none.ok && 'source' in none).toBe(false)
    const odd = parseStatus({ response: { ok: true, batch: 'b1', total: 3, source: 'dropbox' } })
    expect(odd.ok && 'source' in odd).toBe(false)
  })
})

describe('the bar and the step only move forward (proof.repository-upload-card-shows-at-once-in-the-corner)', () => {
  const st = (progress: number, stepNo: number, done = false) =>
    ({ ...parseStatus({ response: { ok: true, progress, stepNo, done } }), ok: true }) as StatusAnswer & { ok: true }
  it('a lower bar or an earlier step keeps the last; a higher one is taken', () => {
    const kept = keepForward(st(33, 3), st(30, 1))
    expect(kept.progress).toBe(33)
    expect([kept.stepNo, kept.stepLabel]).toEqual([3, 'Checking signatures'])
    const on = keepForward(st(33, 3), st(50, 4))
    expect([on.progress, on.stepNo, on.stepLabel]).toEqual([50, 4, 'Checking for duplicates'])
    // a running read with no step keeps the step reached
    expect(keepForward(st(33, 3), st(40, 0)).stepNo).toBe(3)
  })
  it('a new batch (no last read) starts from what it reads', () => {
    expect(keepForward(undefined, st(5, 1)).progress).toBe(5)
  })
  it('the end is taken as read', () => {
    const end = keepForward(st(80, 6), st(100, 0, true))
    expect([end.progress, end.stepNo, end.done]).toEqual([100, 0, true])
  })
})

describe('the lines the server does not hold', () => {
  it('merges the files refused before upload, which only add-files returns, into the status lines', () => {
    const server = [line('A.pdf', 'added'), line('B.pdf', 'in-process')]
    const local = [line('A.pdf', 'in-process'), line('Bad.pdf', 'not-added', { reasonLabel: 'Not a PDF, DOC or DOCX' })]
    const all = mergeLines(server, local)
    expect(all.map((l) => `${l.fileName}:${l.state}`)).toEqual(['A.pdf:added', 'B.pdf:in-process', 'Bad.pdf:not-added'])
  })
  it('knows when a line turned Added or moved at all, to read the list again', () => {
    const before = [line('a', 'in-process'), line('b', 'in-process')]
    const after = [line('a', 'added'), line('b', 'in-process')]
    expect(statesChanged(before, after)).toBe(true)
    expect(statesChanged(after, after)).toBe(false)
    expect(statesChanged([], [line('a', 'in-process')])).toBe(true)
  })
})

const status = (over: Partial<StatusAnswer>): StatusAnswer => ({
  lines: [],
  total: 0,
  added: 0,
  notAdded: 0,
  retrying: 0,
  done: true,
  title: 'Processing completed',
  result: '',
  stepNo: 0,
  stepLabel: '',
  progress: 100,
  canCancel: false,
  summary: [],
  detailsSubtitle: '',
  retryAll: false,
  ...over,
})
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

describe('the finished card and Upload details (r.the-finished-card, r.the-failed-files-summary-words)', () => {
  it("shows the server's result, subtitle and sections as it sends them", () => {
    const f = finishedOf(status({ total: 5, added: 2, result: '2 of 5 files added · 3 failed', detailsSubtitle: '3 of 5 files could not be added.', summary: [unsigned, unreadable] }), [], 5)
    expect(f).toMatchObject({ allAdded: false, result: '2 of 5 files added · 3 failed', subtitle: '3 of 5 files could not be added.' })
    expect(f.sections.map((g) => g.label)).toEqual(['Not signed by all parties', 'Could not be read'])
  })
  it('a tick only when every file was added', () => {
    expect(finishedOf(status({ total: 2, added: 2, result: 'All 2 files added' }), [], 2).allAdded).toBe(true)
    expect(finishedOf(status({ total: 2, added: 1 }), [], 2).allAdded).toBe(false)
  })
  it('a file the uploader could not send joins N, the failed count and Could not be read, with no retry', () => {
    const f = finishedOf(status({ total: 2, added: 1, result: '1 of 2 files added · 1 failed', summary: [unreadable] }), [line('Lost.pdf', 'not-added', { reasonLabel: SEND_FAILED })], 3)
    expect(f.result).toBe('1 of 3 files added · 2 failed')
    expect(f.subtitle).toBe('2 of 3 files could not be added.')
    expect(f.sections).toHaveLength(1)
    expect(f.sections[0]!.heading).toBe('Could not be read · 3 documents failed')
    expect(f.sections[0]!.files.at(-1)).toEqual({ importId: '', fileName: 'Lost.pdf', retryable: false, result: '' })
  })
  it('nothing reached the server: every chosen file failed', () => {
    const f = finishedOf(undefined, [line('A.pdf', 'not-added'), line('B.pdf', 'not-added')], 2)
    expect(f).toMatchObject({ allAdded: false, result: '0 of 2 files added · 2 failed' })
    expect(f.sections[0]!.files.map((x) => x.retryable)).toEqual([false, false])
  })
})

describe('retrying in Upload details (legal-repository-import.retry)', () => {
  it("a file's row: its retry icon, a spinner once pressed, then the server's tick or cross", () => {
    const none = new Set<string>()
    expect(fileView({ importId: '', fileName: 'a', retryable: true, result: '' }, none)).toBe('retry')
    expect(fileView({ importId: '', fileName: 'a', retryable: true, result: '' }, new Set(['a']))).toBe('busy')
    expect(fileView({ importId: '', fileName: 'a', retryable: false, result: 'retrying' }, none)).toBe('busy')
    expect(fileView({ importId: '', fileName: 'a', retryable: false, result: 'added' }, new Set(['a']))).toBe('added')
    expect(fileView({ importId: '', fileName: 'a', retryable: false, result: 'failed-again' }, none)).toBe('failed')
    // not signed by all parties: no retry of any kind (retry.r.no-retry-for-a-file-not-signed)
    expect(fileView(unsigned.files[0]!, none)).toBe('none')
  })
  it("a reason's Retry sends its files not yet pressed; it is off once none is left", () => {
    expect(sectionRetryNames(unreadable, new Set())).toEqual(['Scan.pdf', 'Twice.pdf'])
    expect(sectionRetryNames(unreadable, new Set(['Scan.pdf']))).toEqual(['Twice.pdf'])
    expect(sectionRetryNames(unreadable, new Set(['Scan.pdf', 'Twice.pdf']))).toEqual([])
    expect(sectionRetryNames(unsigned, new Set())).toEqual([])
  })
  it('Retry all sends every retryable file left, never one not signed by all parties', () => {
    expect(retryAllNames([unsigned, unreadable], new Set(['Twice.pdf']))).toEqual(['Scan.pdf'])
    expect(retryAllNames([unsigned], new Set())).toEqual([])
  })
  it('one file or a reason stays in its batch; Retry all asks for a new batch', () => {
    expect(retryParams('b1', [fileOf('Scan.pdf')])).toEqual({ op: 'retry', batch: 'b1', files: [fileOf('Scan.pdf')] })
    expect(retryParams('b1', [fileOf('Scan.pdf')], true)).toEqual({ op: 'retry', batch: 'b1', files: [fileOf('Scan.pdf')], mode: 'all' })
    const r = parseRetry({ response: { ok: true, batch: 'b2', imports: [{ fileName: 'Scan.pdf', state: 'in-process' }], count: 1 } })
    expect(r.ok && r.batch).toBe('b2')
    expect(parseRetry({ response: { ok: false, error: 'None of these files can be sent again.' } }).ok).toBe(false)
  })
  it('finds the kept Files by the names they were sent under', () => {
    const kept = new Map([
      ['Scan.pdf', ['F1']],
      ['Twice.pdf', ['F2', 'F3']],
    ])
    expect(filesFor(kept, ['Scan.pdf', 'Twice.pdf', 'Gone.pdf'])).toEqual(['F1', 'F2', 'F3'])
  })
})

describe('the LegalFile sent', () => {
  const up = (over: Partial<UploadedFile>): UploadedFile => ({ id: 'u1', name: 'My_NDA.pdf', size: 10, type: 'application/pdf', status: 'success', progress: 100, url: '/api/file/x', ...over })
  it('is the platform file descriptor, named as the person named the file', () => {
    expect(toImportFile(up({}), 'My NDA.pdf')).toEqual({
      name: 'My NDA.pdf',
      url: '/api/file/x',
      source: '/api/file/x',
      sourceType: 'URL',
      fileType: 'pdf',
      mimeType: 'application/pdf',
      size: 10,
    })
    expect(toImportFile(up({ key: 'k/1' }), 'A.docx')).toMatchObject({ source: 'k/1', sourceType: 'CLOUD_STORAGE', fileType: 'docx' })
  })
  it('refuses an upload that did not finish', () => {
    expect(() => toImportFile(up({ status: 'error', url: undefined, error: 'SaveError' }))).toThrow('SaveError')
  })
})

describe('reading the list again', () => {
  it('matches only the Repository list in mode list', () => {
    const id = REPOSITORY_LIST!.id
    const key = (mode: string) => ({ queryKey: ['/api/workflow/execute/node', { id, inputs: { parameters: { mode } } }] })
    expect(isListQuery(key('list'), id)).toBe(true)
    expect(isListQuery(key('names'), id)).toBe(false)
    expect(isListQuery({ queryKey: ['/api/workflow/execute/node', { id: 'other', inputs: { parameters: { mode: 'list' } } }] }, id)).toBe(false)
  })
})

describe('a retry sends fresh copies (the uploader skips a File it has seen)', () => {
  it('keeps the bytes, name and type, and gives each a new last change', async () => {
    const f = new File(['%PDF-1.4 scan'], 'Scan 0412.pdf', { type: 'application/pdf', lastModified: 1 })
    const [copy, second] = freshCopies([f, f], 1000)
    expect(copy).not.toBe(f)
    expect(copy.name).toBe('Scan 0412.pdf')
    expect(copy.type).toBe('application/pdf')
    expect(copy.size).toBe(f.size)
    expect(await copy.text()).toBe('%PDF-1.4 scan')
    expect(copy.lastModified).toBe(1000)
    expect(second.lastModified).toBe(1001)
  })
})
