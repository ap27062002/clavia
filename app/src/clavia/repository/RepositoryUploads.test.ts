import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { NO_SOURCES, localLine, type StatusAnswer } from '@/data/repositoryImport'
import { UploadCards } from './RepositoryUploads'
import type { UploadBatch, UploadsApi } from './uploadsContext'

const noop = () => undefined
const api = (cards: UploadBatch[]): UploadsApi => ({ ready: true, cards, sources: NO_SOURCES, choose: noop, close: noop, skip: noop, retry: noop })
const batch = (over: Partial<UploadBatch>): UploadBatch => ({
  key: 'up-1',
  source: 'device-upload',
  n: 4,
  skipped: 0,
  batch: 'b1',
  phase: 'checking',
  sending: false,
  local: [],
  hidden: false,
  ...over,
})
const render = (cards: UploadBatch[]) => renderToStaticMarkup(createElement(UploadCards, { api: api(cards), onGone: noop }))

const doneStatus: StatusAnswer = {
  lines: [
    { ...localLine('Scan.pdf', 'not-added', 'Could not be read') },
    { ...localLine('Twice.pdf', 'not-added', 'Could not be read') },
    { ...localLine('Draft.docx', 'not-added', 'Not signed by all parties') },
    { ...localLine('MSA.pdf', 'added'), warning: 'MSA.pdf was added, but it is past the 7-year keep: it will be erased in 24 hours.' },
  ],
  added: 1,
  notAdded: 3,
  result: '1 added · 3 not added',
  done: true,
  summary: [
    { reason: 'unreadable', label: 'Could not be read', count: 2, title: "2 files couldn't be uploaded: Could not be read", files: ['Scan.pdf', 'Twice.pdf'], retry: true },
    { reason: 'not-signed', label: 'Not signed by all parties', count: 1, title: "1 file couldn't be uploaded: Not signed by all parties", files: ['Draft.docx'], retry: false },
  ],
  retryAll: true,
}

describe('the upload progress card (legal-repository-import.r.progress-is-one-card-per-batch)', () => {
  it('draws nothing with no batch', () => {
    expect(render([])).toBe('')
  })
  it('while files are checked: the title, where from, the six steps and a line per file, no result yet', () => {
    const html = render([
      batch({
        local: [localLine('A.pdf', 'in-process')],
        status: { ...doneStatus, done: false, summary: [], retryAll: false, lines: [{ ...localLine('A.pdf', 'in-process'), stepLabel: 'Checking signatures' }] },
        skipped: 1,
      }),
    ])
    expect(html).toContain('Uploading 4 files')
    expect(html).toContain('From your computer')
    expect(html).toContain('Recognising text in scans')
    expect(html).toContain('In process · Checking signatures')
    expect(html).toContain('1 file was skipped because it was not PDF, DOC or DOCX.')
    expect(html).toContain('aria-label="Close"')
    expect(html).not.toContain('Skip')
    expect(html).not.toContain('added ·')
  })
  it('once done: the result, the groups by reason, Retry on Could not be read only, Retry all beside Skip', () => {
    const html = render([batch({ phase: 'done', status: doneStatus })])
    expect(html).toContain('1 added · 3 not added')
    expect(html).toContain('2 files couldn&#x27;t be uploaded: Could not be read')
    expect(html).toContain('1 file couldn&#x27;t be uploaded: Not signed by all parties')
    expect(html.match(/>Retry</g)).toHaveLength(1)
    expect(html).toContain('Retry all')
    expect(html).toContain('Skip')
    expect(html).toContain('past the 7-year keep')
    expect(html).toContain('Upload finished. Documents are ready in the repository.')
  })
  it('no Retry all when nothing can be retried', () => {
    const html = render([batch({ phase: 'done', status: { ...doneStatus, retryAll: false, summary: [doneStatus.summary[1]!] } })])
    expect(html).not.toContain('Retry')
    expect(html).toContain('Skip')
  })
  it('while later parts are still sent: the sent files checked, the rest Sending, no result even if the server says done', () => {
    const html = render([
      batch({
        phase: 'sending',
        sending: true,
        n: 3,
        local: [localLine('A.pdf', 'in-process'), localLine('B.pdf', 'sending'), localLine('C.pdf', 'sending')],
        status: { ...doneStatus, lines: [localLine('A.pdf', 'added')], added: 1, notAdded: 0, result: '1 added', summary: [], retryAll: false },
      }),
    ])
    expect(html).toContain('Uploading 3 files')
    expect(html).toContain('A.pdf<span class="wc-m"> · Added')
    expect(html).toContain('B.pdf<span class="wc-m"> · Sending')
    expect(html).not.toContain('role="status"')
    expect(html).not.toContain('Upload finished')
  })
  it('the files of several add-files of one batch, and a part refused, show on the one card', () => {
    const html = render([
      batch({
        phase: 'done',
        n: 3,
        local: [localLine('A.pdf', 'in-process'), localLine('C.pdf', 'not-added', 'Could not be uploaded')],
        status: { ...doneStatus, lines: [localLine('A.pdf', 'added'), localLine('B.pdf', 'added')], added: 2, notAdded: 0, result: '2 added', summary: [], retryAll: false },
      }),
    ])
    expect(html.match(/<section/g)).toHaveLength(1)
    expect(html).toContain('2 added · 1 not added')
    expect(html).toContain('1 file couldn&#x27;t be uploaded: Could not be uploaded')
  })
  it('a card closed while checked comes back with its result when every file was added; Close, no Skip', () => {
    const allAdded: StatusAnswer = { ...doneStatus, lines: [localLine('A.pdf', 'added'), localLine('B.pdf', 'added')], added: 2, notAdded: 0, result: '2 added', summary: [], retryAll: false }
    const html = render([batch({ phase: 'done', n: 2, status: allAdded })])
    expect(html).toContain('2 added')
    expect(html).not.toContain('not added')
    expect(html).toContain('Upload finished. Documents are ready in the repository.')
    expect(html).toContain('aria-label="Close"')
    expect(html).not.toContain('Skip')
  })
  it('a second upload is a card of its own, newest on top', () => {
    const html = render([batch({ key: 'up-2', n: 1 }), batch({ key: 'up-1', n: 4 })])
    expect(html.indexOf('Uploading 1 file')).toBeLessThan(html.indexOf('Uploading 4 files'))
  })
})

describe('a failed status read stops nothing', () => {
  it('shows the reason on a card that is still checking, with no result', () => {
    const html = render([batch({ readError: 'The upload status could not be read.', local: [localLine('MSA.pdf', 'in-process')] })])
    expect(html).toContain('The upload status could not be read.')
    expect(html).not.toContain('added ·')
  })
})
