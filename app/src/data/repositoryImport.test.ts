import { describe, expect, it } from 'vitest'
import type { UploadedFile } from '@unifyapps/app-builder-sdk/hooks/upload'
import {
  REPOSITORY_IMPORT,
  SEND_FAILED,
  SEND_PART,
  addFilesParams,
  afterStatus,
  partLines,
  partsOf,
  sendInParts,
  type AddFilesAnswer,
  type ImportParsed,
  type PartSent,
  cardSub,
  cardTitle,
  filesFor,
  freshCopies,
  groupTitle,
  isAcceptedFile,
  isListQuery,
  localLine,
  mergeLines,
  newlyAdded,
  nothingToUpload,
  parseAddFiles,
  parseOk,
  parseStatus,
  progressOf,
  resultText,
  retryMessage,
  retryNames,
  skippedNote,
  splitAccepted,
  startMessage,
  stateOf,
  statesChanged,
  stepStates,
  summaryGroups,
  toImportFile,
  type ImportLine,
  type SummaryGroup,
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

describe('the start message and the card title (add-from-device.r.the-start-message, one-file-reads-uploading-1-file)', () => {
  it('reads in the singular for one file', () => {
    expect(startMessage(1)).toBe('Uploading 1 file. It shows as In process until done.')
    expect(startMessage(4)).toBe('Uploading 4 files. They show as In process until done.')
    expect(cardTitle(1)).toBe('Uploading 1 file')
    expect(cardTitle(4)).toBe('Uploading 4 files')
    expect(cardSub('device-upload')).toBe('From your computer')
  })
  it('counts the accepted files chosen, before anything is sent (t.10, t.11, t.12)', () => {
    const { take } = splitAccepted([{ name: 'a.pdf' }, { name: 'b.xlsx' }, { name: 'c.docx' }, { name: 'd.doc' }])
    expect(startMessage(take.length)).toBe('Uploading 3 files. They show as In process until done.')
    const one = splitAccepted([{ name: 'a.pdf' }, { name: 'b.png' }])
    expect(startMessage(one.take.length)).toBe('Uploading 1 file. It shows as In process until done.')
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
    const groups = summaryGroups([{ reason: 'not-signed', label: 'Not signed by all parties', count: 1, title: groupTitle(1, 'Not signed by all parties'), files: ['C.pdf'], retry: false }], local)
    expect(groups.map((g) => `${g.label}:${g.files.join(',')}`)).toEqual(['Not signed by all parties:C.pdf', 'Could not be read:Bad.pdf', `${SEND_FAILED}:Lost.pdf`])
  })
  it("a done status while parts are still sent or added is not the batch's end", () => {
    expect(afterStatus({ adding: true, hidden: false }, true)).toBe('update')
    expect(afterStatus({ adding: false, hidden: false }, false)).toBe('update')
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
  it('a part the uploader could not send makes no add-files call; its lines say Could not be uploaded', async () => {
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

describe('a closed card comes back with its result (r.progress-is-one-card-per-batch, screen.repository-upload-progress.close)', () => {
  it('shows the result once every part is in and the batch is done, whether or not anything failed', () => {
    // a card closed while its files were checked, every file added: it comes back, not dropped (d.01, t.04)
    expect(afterStatus({ adding: false, hidden: true }, true)).toBe('result')
    expect(afterStatus({ adding: false, hidden: false }, true)).toBe('result')
    // closed while parts are still sent: it waits for them
    expect(afterStatus({ adding: true, hidden: true }, true)).toBe('update')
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
  it('status reads lines, done, the summary, retryAll, retry and sources', () => {
    const s = parseStatus({
      response: {
        ok: true,
        lines: [
          { fileName: 'Scan.pdf', state: 'not-added', reasonLabel: 'Could not be read' },
          { fileName: 'MSA.pdf', state: 'added', documentName: 'MSA (1)', warning: '' },
        ],
        added: 1,
        notAdded: 1,
        result: '1 added · 1 not added',
        done: true,
        summary: [{ reason: 'unreadable', label: 'Could not be read', count: 1, title: '1 file couldn’t be uploaded: Could not be read', files: ['Scan.pdf'], retry: true }],
        retryAll: true,
        retry: { done: false, message: '' },
        sources: { deviceUpload: true, sharepoint: { connected: false, connectionId: '' }, googleDrive: { connected: true, connectionId: 'c9' } },
      },
    })
    expect(s.ok).toBe(true)
    if (!s.ok) return
    expect(s.done).toBe(true)
    expect(s.summary[0]!.files).toEqual(['Scan.pdf'])
    expect(s.summary[0]!.retry).toBe(true)
    expect(s.retryAll).toBe(true)
    expect(s.retry).toEqual({ done: false, message: '' })
    expect(s.sources?.googleDrive).toEqual({ connected: true, connectionId: 'c9' })
    expect(s.sources?.sharepoint.connected).toBe(false)
  })
  it('reads the state words the server may send', () => {
    expect(stateOf('not-added')).toBe('not-added')
    expect(stateOf('not_added')).toBe('not-added')
    expect(stateOf('added')).toBe('added')
    expect(stateOf('in-process')).toBe('in-process')
    expect(stateOf(undefined)).toBe('in-process')
  })
})

describe('the card: one per batch, a line per file, the result at the end (r.progress-is-one-card-per-batch)', () => {
  it('merges the files refused before upload, which only add-files returns, into the status lines', () => {
    const server = [line('A.pdf', 'added'), line('B.pdf', 'in-process')]
    const local = [line('A.pdf', 'in-process'), line('Bad.pdf', 'not-added', { reasonLabel: 'Not a PDF, DOC or DOCX' })]
    const all = mergeLines(server, local)
    expect(all.map((l) => `${l.fileName}:${l.state}`)).toEqual(['A.pdf:added', 'B.pdf:in-process', 'Bad.pdf:not-added'])
  })
  it('says "N added · M not added", or "N added" when every file got in', () => {
    expect(resultText([line('a', 'added'), line('b', 'added'), line('c', 'not-added')])).toBe('2 added · 1 not added')
    expect(resultText([line('a', 'added')])).toBe('1 added')
  })
  it('ticks a step once every file is past it, and turns the one a file is on', () => {
    const lines = [line('a', 'in-process', { stepLabel: 'Checking signatures' }), line('b', 'added')]
    expect(stepStates(lines)).toEqual(['done', 'done', 'active', 'pending', 'pending', 'pending'])
    expect(stepStates([line('a', 'added'), line('b', 'not-added')]).every((s) => s === 'done')).toBe(true)
    expect(stepStates([line('a', 'sending')])).toEqual(['pending', 'pending', 'pending', 'pending', 'pending', 'pending'])
  })
  it('fills the bar by where each file stands', () => {
    expect(progressOf([])).toBe(0)
    expect(progressOf([line('a', 'added'), line('b', 'sending')])).toBe(0.5)
    expect(progressOf([line('a', 'in-process', { stepLabel: 'Checking for duplicates' })])).toBe(3 / 6)
  })
  it('knows when a line turned Added or moved at all, to read the list again', () => {
    const before = [line('a', 'in-process'), line('b', 'in-process')]
    const after = [line('a', 'added'), line('b', 'in-process')]
    expect(newlyAdded(before, after)).toBe(1)
    expect(statesChanged(before, after)).toBe(true)
    expect(statesChanged(after, after)).toBe(false)
    expect(statesChanged([], [line('a', 'in-process')])).toBe(true)
  })
})

describe('the summary of failed files (r.the-failed-files-summary-words)', () => {
  const unreadable: SummaryGroup = { reason: 'unreadable', label: 'Could not be read', count: 2, title: groupTitle(2, 'Could not be read'), files: ['Scan.pdf', 'Twice.pdf'], retry: true }
  const unsigned: SummaryGroup = { reason: 'not-signed', label: 'Not signed by all parties', count: 1, title: groupTitle(1, 'Not signed by all parties'), files: ['Draft.docx'], retry: false }
  it('heads a group "X files couldn\'t be uploaded: <reason>", "1 file" for one', () => {
    expect(groupTitle(2, 'Could not be read')).toBe("2 files couldn't be uploaded: Could not be read")
    expect(groupTitle(1, 'Not signed by all parties')).toBe("1 file couldn't be uploaded: Not signed by all parties")
  })
  it('keeps the server\'s groups first and adds a group, with no Retry, for lines only this page knows', () => {
    const groups = summaryGroups([unreadable, unsigned], [line('Sheet.pdf', 'not-added', { reasonLabel: 'Not a PDF, DOC or DOCX' }), line('Up.pdf', 'not-added', { reasonLabel: '' }), line('ok.pdf', 'in-process')])
    expect(groups.map((g) => g.label)).toEqual(['Could not be read', 'Not signed by all parties', 'Not a PDF, DOC or DOCX', 'Could not be uploaded'])
    expect(groups.slice(2).every((g) => !g.retry)).toBe(true)
    expect(groups[2]!.title).toBe("1 file couldn't be uploaded: Not a PDF, DOC or DOCX")
  })
  it('joins a local line to a server group of the same reason that has no Retry', () => {
    const groups = summaryGroups([unsigned], [line('Other.docx', 'not-added', { reasonLabel: 'Not signed by all parties' })])
    expect(groups).toHaveLength(1)
    expect(groups[0]!.count).toBe(2)
    expect(groups[0]!.title).toBe("2 files couldn't be uploaded: Not signed by all parties")
  })
  it('a group\'s Retry resends its own files; Retry all every retryable group\'s, never an unsigned file', () => {
    expect(retryNames([unreadable, unsigned], unreadable)).toEqual(['Scan.pdf', 'Twice.pdf'])
    expect(retryNames([unreadable, unsigned], unsigned)).toEqual([])
    expect(retryNames([unreadable, unsigned])).toEqual(['Scan.pdf', 'Twice.pdf'])
  })
  it('finds the kept Files by the names they were sent under', () => {
    const kept = new Map([
      ['Scan.pdf', ['F1']],
      ['Twice.pdf', ['F2', 'F3']],
    ])
    expect(filesFor(kept, ['Scan.pdf', 'Twice.pdf', 'Gone.pdf'])).toEqual(['F1', 'F2', 'F3'])
  })
  it('words the message after a retry, success first (retry.r.the-message-after-a-retry)', () => {
    expect(retryMessage(1, 1)).toBe('1 file uploaded successfully. 1 file failed again on retry')
    expect(retryMessage(2, 0)).toBe('2 files uploaded successfully')
    expect(retryMessage(0, 3)).toBe('3 files failed again on retry')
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
