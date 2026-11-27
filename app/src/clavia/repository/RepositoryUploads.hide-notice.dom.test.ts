// @vitest-environment happy-dom
// Atlas LB-906: the running card's × hides it until the batch ends, and the upload notice shows
// once when this page watched the batch end out of the card's sight
// (legal-repository-import.r.hiding-the-card, r.the-upload-notice, r.the-card-shows-on-the-list-only;
// dec.2026-11-19.an-error-while-the-card-is-hidden). Proved through the real provider, engine,
// corner card and notice, with only the Import calls and the uploader's file transport mocked,
// and the poll's clock faked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes, useNavigate, type NavigateFunction } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { AddFilesResult, ImportParsed, StatusAnswer } from '@/data/repositoryImport'

// the app's message area (sonner): what the engine says, read by the cancelled-elsewhere tests
const toastMock = vi.hoisted(() => Object.assign(vi.fn(), { error: vi.fn() }))
vi.mock('sonner', () => ({ toast: toastMock }))

const statusMock = vi.fn<(batch?: string) => Promise<ImportParsed<StatusAnswer>>>()
const addFilesMock = vi.fn<() => Promise<AddFilesResult>>()
const cancelMock = vi.fn(async () => ({ ok: true as const, message: 'Upload cancelled. Nothing was added.' }))
const ackMock = vi.fn(async () => ({ ok: true as const }))
const retryMock = vi.fn()

vi.mock('@/data/repositoryImport', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repositoryImport')>()
  // one stable object: the engine's status-on-mount effect depends on it
  const calls = { addFiles: addFilesMock, status: statusMock, retry: retryMock, cancel: cancelMock, ack: ackMock, rereadList: vi.fn() }
  return { ...actual, useImportCalls: () => calls }
})

// the names the uploader fails to send (a test sets them)
const failing = new Set<string>()
vi.mock('@unifyapps/app-builder-sdk/hooks/upload', () => ({
  useUppy: () => ({
    files: [],
    isUploading: false,
    isReady: true,
    error: undefined,
    addFiles: (input: File[] | FileList) =>
      Promise.resolve(
        Array.from(input as File[]).map((f, i) =>
          failing.has(f.name)
            ? { id: `up-${i}`, name: f.name, size: f.size, type: f.type, status: 'error' as const, progress: 0, error: 'failed' }
            : {
                id: `up-${i}`,
                name: f.name,
                size: f.size,
                type: f.type,
                status: 'success' as const,
                progress: 100,
                url: `https://files.example/${f.name}`,
              },
        ),
      ),
    removeFile: () => undefined,
    clearFiles: () => undefined,
    retryFile: () => undefined,
  }),
}))

const { RepositoryUploadsProvider } = await import('./RepositoryUploads')
const { UploadCornerCard } = await import('./UploadCornerCard')
const { useRepositoryUploads, useUploadsListInSight, WATCH_KEY } = await import('./uploadsContext')
const { HIDDEN_READ_FAILS_MS, STATUS_POLL_MS } = await import('@/data/repositoryImport')

const answer = (over: Partial<StatusAnswer>): ImportParsed<StatusAnswer> => ({
  ok: true,
  lines: [],
  total: 2,
  added: 0,
  notAdded: 0,
  retrying: 0,
  done: false,
  title: '',
  result: '',
  stepNo: 2,
  stepLabel: 'Recognising text in scans',
  progress: 30,
  canCancel: true,
  summary: [],
  detailsSubtitle: '',
  retryAll: false,
  ...over,
})
const running = (batch = 'b1') => answer({ batch })
const finished = (batch = 'b1') =>
  answer({ batch, done: true, title: 'Processing completed', added: 2, result: 'All 2 files added', stepNo: 0, stepLabel: '', progress: 100, canCancel: false })
const nothing = () => answer({ total: 0, stepNo: 0, stepLabel: '', canCancel: false })

// the Repository list stand-in: asks for the uploads, says it is on screen, draws the card
function List() {
  const api = useRepositoryUploads()
  useUploadsListInSight()
  if (!api) return null
  return createElement(
    'div',
    null,
    createElement('h1', { tabIndex: -1, id: 'heading' }, 'Repository'),
    createElement(
      'button',
      {
        type: 'button',
        onClick: () =>
          api.choose([new File(['a'], 'One.pdf', { type: 'application/pdf' }), new File(['b'], 'Two.pdf', { type: 'application/pdf' })]),
      },
      'pick',
    ),
    createElement(
      'button',
      {
        type: 'button',
        onClick: () =>
          api.choose(['One.pdf', 'Two.pdf', 'Three.pdf'].map((n) => new File([n], n, { type: 'application/pdf' }))),
      },
      'pick3',
    ),
    createElement(UploadCornerCard, { api, onGone: () => undefined, onHidden: () => document.getElementById('heading')?.focus() }),
  )
}
// another Shell page: it never asks for the uploads
const Intake = () => createElement('p', null, 'Intake page')
let go: NavigateFunction
function Nav() {
  go = useNavigate()
  return null
}

let root: Root
let host: HTMLElement

const flush = async () => {
  for (let i = 0; i < 6; i++) await act(async () => Promise.resolve())
}
const mount = async (at: string) => {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: [at] },
        createElement(
          RepositoryUploadsProvider,
          null,
          createElement(Nav),
          createElement(Routes, null, createElement(Route, { path: '/repository', element: createElement(List) }), createElement(Route, { path: '/intake', element: createElement(Intake) })),
        ),
      ),
    )
  })
  await flush()
}
const tick = async (ms = STATUS_POLL_MS) => {
  await act(async () => {
    await vi.advanceTimersByTimeAsync(ms)
  })
  await flush()
}
const button = (label: string) => [...document.body.querySelectorAll<HTMLElement>('button, a')].find((b) => (b.getAttribute('aria-label') || b.textContent?.trim()) === label)
const notice = () => document.body.querySelector('.rp-note')
const card = () => host.querySelector('.rp-up')
const watch = () => sessionStorage.getItem(WATCH_KEY)

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval', 'setTimeout', 'clearTimeout', 'Date'] })
  sessionStorage.clear()
  failing.clear()
  statusMock.mockReset()
  ackMock.mockReset()
  ackMock.mockImplementation(async () => ({ ok: true as const }))
  addFilesMock.mockReset()
  cancelMock.mockClear()
  ackMock.mockClear()
  retryMock.mockClear()
  toastMock.mockClear()
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
  vi.useRealTimers()
})

/** On the list, two files chosen; the first add-files starts batch b1, the second joins it. */
const startOnList = async () => {
  statusMock.mockImplementation(async (batch) => (batch ? running(batch) : nothing()))
  addFilesMock.mockResolvedValue({ ok: true, batch: 'b1', imports: [], count: 1, message: '' })
  await mount('/repository')
  await act(async () => button('pick')!.click())
  await flush()
  await tick()
}

describe('the card hides with its × and the notice shows once (r.hiding-the-card, r.the-upload-notice)', () => {
  it('the × hides the card, moves focus to the page heading and sends no call; this tab keeps only the batch and a hide flag', async () => {
    await startOnList()
    expect(card()).not.toBeNull()
    expect(host.querySelector('.rp-up-tip')?.textContent).toBe("Close. We'll notify once completed")
    await act(async () => button('Close')!.click())
    await flush()
    expect(card()).toBeNull()
    expect(document.activeElement?.id).toBe('heading')
    expect(cancelMock).not.toHaveBeenCalled()
    expect(ackMock).not.toHaveBeenCalled()
    expect(JSON.parse(watch()!)).toEqual({ batch: 'b1', hidden: true })
    // the batch goes on being read while hidden; no card and no notice until it ends
    await tick()
    await tick()
    expect(statusMock).toHaveBeenCalledWith('b1')
    expect(card()).toBeNull()
    expect(notice()).toBeNull()
  })

  it('hidden on the list, the end raises the notice once with no card beside it; status shows the finished card', async () => {
    await startOnList()
    await act(async () => button('Close')!.click())
    statusMock.mockImplementation(async (batch) => (batch ? finished(batch) : nothing()))
    await tick()
    expect(notice()?.textContent).toBe('Upload process completed · Check status')
    expect(notice()?.querySelectorAll('a')).toHaveLength(1)
    expect(notice()?.querySelector('a')?.textContent).toBe('status')
    expect(card()).toBeNull()
    // the batch ended: this tab watches it no more
    expect(watch()).toBeNull()
    await tick()
    expect(document.body.querySelectorAll('.rp-note')).toHaveLength(1)
    await act(async () => button('status')!.click())
    await flush()
    expect(notice()).toBeNull()
    expect(card()?.textContent).toContain('Processing completed')
    expect(card()?.textContent).toContain('All 2 files added')
    expect(host.querySelector('.rp-up-x')).toBeNull()
  })

  it('with the card open on the list, the end turns the card and raises no notice', async () => {
    await startOnList()
    statusMock.mockImplementation(async (batch) => (batch ? finished(batch) : nothing()))
    await tick()
    expect(card()?.textContent).toContain('Processing completed')
    expect(notice()).toBeNull()
  })

  it('on another Shell page the end raises the notice there; its × leaves the finished card for the list', async () => {
    await startOnList()
    await act(async () => go('/intake'))
    await flush()
    expect(host.textContent).toContain('Intake page')
    statusMock.mockImplementation(async (batch) => (batch ? finished(batch) : nothing()))
    await tick()
    expect(notice()?.textContent).toBe('Upload process completed · Check status')
    await act(async () => button('Close notice')!.click())
    await flush()
    expect(notice()).toBeNull()
    await act(async () => go('/repository'))
    await flush()
    expect(card()?.textContent).toContain('Processing completed')
    expect(notice()).toBeNull()
  })

  it('a Retry all that cannot be sent goes back to the finished card, and the watch it wrote goes with it', async () => {
    await startOnList()
    const unreadable = {
      reason: 'unreadable',
      label: 'Could not be read',
      heading: 'Could not be read · 1 document failed',
      retry: true,
      left: 1,
      files: [{ importId: 'i2', fileName: 'Two.pdf', retryable: true, result: '' as const }],
    }
    statusMock.mockImplementation(async (batch) =>
      batch ? answer({ batch, done: true, title: 'Processing completed', added: 1, notAdded: 1, result: '1 of 2 files added · 1 failed', stepNo: 0, stepLabel: '', summary: [unreadable], retryAll: true }) : nothing(),
    )
    await tick()
    expect(watch()).toBeNull()
    let refuse: (r: unknown) => void = () => undefined
    retryMock.mockImplementationOnce(() => new Promise((done) => (refuse = done)))
    await act(async () => button('View details')!.click())
    await act(async () => button('Retry')!.click())
    await flush()
    // the retry run is sending: this tab watches the batch again
    expect(watch()).not.toBeNull()
    await act(async () => refuse({ ok: false, forbidden: false, error: 'The files could not be sent again.' }))
    await flush()
    expect(card()?.textContent).toContain('Processing completed')
    expect(watch()).toBeNull()
  })

  it('Cancel raises no notice and this tab forgets the batch', async () => {
    await startOnList()
    expect(watch()).not.toBeNull()
    await act(async () => button('Cancel')!.click())
    await flush()
    expect(cancelMock).toHaveBeenCalledWith('b1')
    expect(card()).toBeNull()
    expect(watch()).toBeNull()
    await tick()
    expect(notice()).toBeNull()
  })

  it('a new upload over a finished card waiting after a closed notice replaces it, as Close would', async () => {
    await startOnList()
    await act(async () => go('/intake'))
    await flush()
    statusMock.mockImplementation(async (batch) => (batch ? finished(batch) : nothing()))
    await tick()
    await act(async () => button('Close notice')!.click())
    await act(async () => go('/repository'))
    await flush()
    expect(card()?.textContent).toContain('Processing completed')
    statusMock.mockImplementation(async (batch) => (batch ? running(batch) : nothing()))
    addFilesMock.mockResolvedValue({ ok: true, batch: 'b2', imports: [], count: 1, message: '' })
    await act(async () => button('pick')!.click())
    await flush()
    expect(ackMock).toHaveBeenCalledWith('b1')
    expect(host.querySelectorAll('.rp-up')).toHaveLength(1)
    expect(card()?.textContent).toContain('Uploading 2 files')
  })
})

describe('the notice is announced and the title counts the files chosen', () => {
  it('the live region is there before the notice, and holds its words once it shows', async () => {
    await startOnList()
    const live = document.body.querySelector('[role="status"].rp-note-live')
    expect(live).not.toBeNull()
    expect(live?.textContent).toBe('')
    await act(async () => go('/intake'))
    statusMock.mockImplementation(async (batch) => (batch ? finished(batch) : nothing()))
    await tick()
    expect(document.body.querySelector('[role="status"].rp-note-live')).toBe(live)
    expect(live?.textContent).toBe('Upload process completed · Check status')
  })

  it('a status read holding only the first part does not turn "Uploading 2 files" into "Uploading 1 file"', async () => {
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, total: 1 }) : nothing()))
    let second: (r: AddFilesResult) => void = () => undefined
    addFilesMock
      .mockResolvedValueOnce({ ok: true, batch: 'b1', imports: [], count: 1, message: '' })
      .mockImplementationOnce(() => new Promise<AddFilesResult>((done) => (second = done)))
    await mount('/repository')
    await act(async () => button('pick')!.click())
    await flush()
    await tick()
    expect(statusMock).toHaveBeenCalledWith('b1')
    expect(card()?.textContent).toContain('Uploading 2 files')
    await act(async () => second({ ok: true, batch: 'b1', imports: [], count: 1, message: '' }))
    await flush()
  })
})

describe('N while the last part lands (dec.2026-11-17.the-upload-card-counts-from-its-latest-read)', () => {
  it('a read asked for while parts were sent, landing after the move to checking, keeps the chosen N; the next read is followed', async () => {
    let lateRead: (a: ImportParsed<StatusAnswer>) => void = () => undefined
    let second: (r: AddFilesResult) => void = () => undefined
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, total: 2 }) : nothing()))
    addFilesMock
      .mockResolvedValueOnce({ ok: true, batch: 'b1', imports: [], count: 1, message: '' })
      .mockImplementationOnce(() => new Promise<AddFilesResult>((done) => (second = done)))
    await mount('/repository')
    await act(async () => button('pick')!.click())
    await flush()
    // a read goes out while the second part is still on its way, and is held
    statusMock.mockImplementationOnce(() => new Promise((done) => (lateRead = done)))
    await tick()
    // the last part lands: the card moves to checking
    await act(async () => second({ ok: true, batch: 'b1', imports: [], count: 1, message: '' }))
    await flush()
    // the stale read lands now, holding only the first part
    await act(async () => lateRead(answer({ batch: 'b1', total: 1 })))
    await flush()
    expect(card()?.textContent).toContain('Uploading 2 files')
    // a read asked for after the move holds the whole choice and is followed, also when it drops one
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, total: 1 }) : nothing()))
    await tick()
    expect(card()?.textContent).toContain('Uploading 1 file')
  })
})

describe('QA fixes: forward-only bar and step, a busyBatch switch, the leave warning, Close after a reload', () => {
  const bar = () => Number(host.querySelector('[role="progressbar"]')?.getAttribute('aria-valuenow'))
  const step = () => host.querySelector('.rp-up-cur')?.textContent

  it('the bar never shrinks and the step never goes back when a later read reports less', async () => {
    await startOnList()
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, progress: 33, stepNo: 3, stepLabel: 'Checking signatures' }) : nothing()))
    await tick()
    expect(bar()).toBe(33)
    expect(step()).toBe('Checking signatures')
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, progress: 30, stepNo: 1, stepLabel: 'Reading files' }) : nothing()))
    await tick()
    expect(bar()).toBe(33)
    expect(step()).toBe('Checking signatures')
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, progress: 50, stepNo: 4, stepLabel: 'Checking for duplicates' }) : nothing()))
    await tick()
    expect(bar()).toBe(50)
    expect(step()).toBe('Checking for duplicates')
  })

  it('a refusal naming her running upload ends the choice: no later part is sent, and the card is that upload alone', async () => {
    statusMock.mockImplementation(async (batch) =>
      batch === 'b-old' ? answer({ batch, total: 1, progress: 60, stepNo: 4, stepLabel: 'Checking for duplicates' }) : nothing(),
    )
    addFilesMock.mockResolvedValueOnce({ ok: false, forbidden: false, error: 'Your upload of LB905_Test_NDA.pdf is still in process.', busyBatch: 'b-old' })
    // were a later part ever sent, the server would take it as a new batch
    addFilesMock.mockResolvedValue({ ok: true, batch: 'b-new', imports: [], count: 1, message: '' })
    await mount('/repository')
    await act(async () => button('pick')!.click())
    await flush()
    await tick()
    await tick()
    expect(addFilesMock).toHaveBeenCalledTimes(1)
    expect(statusMock).not.toHaveBeenCalledWith('b-new')
    expect(card()?.textContent).toContain('Uploading 1 file')
    // the refusal is said once, in the message area, never as the server's words on the card (LB-996)
    expect(toastMock).toHaveBeenCalledWith("Another upload is in progress. Try again once it's done.")
    expect(card()?.textContent).not.toContain('still in process')
    // the choice's own files are not drawn as that upload's
    await act(async () => button('Show progress')!.click())
    expect(document.body.querySelector('[role="dialog"]')?.textContent).not.toMatch(/One\.pdf|Two\.pdf/)
    // nothing of the choice is left to keep: leaving does not warn
    const leave = new Event('beforeunload', { cancelable: true })
    window.dispatchEvent(leave)
    expect(leave.defaultPrevented).toBe(false)
  })

  it('a pick that gets through while her upload still runs sends nothing and says another upload is in progress (LB-996)', async () => {
    await startOnList()
    const calls = addFilesMock.mock.calls.length
    toastMock.mockClear()
    // Upload is off, but a pick can still arrive (a SharePoint pick that finished downloading meanwhile)
    await act(async () => button('pick')!.click())
    await flush()
    expect(addFilesMock).toHaveBeenCalledTimes(calls)
    expect(toastMock).toHaveBeenCalledWith("Another upload is in progress. Try again once it's done.")
    expect(card()?.textContent).toContain('Uploading 2 files')
  })

  it('the leave warning holds while a part is out and goes as soon as the last part answers, while checks still run', async () => {
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, stepNo: 3, stepLabel: 'Checking signatures' }) : nothing()))
    let second: (r: AddFilesResult) => void = () => undefined
    addFilesMock
      .mockResolvedValueOnce({ ok: true, batch: 'b1', imports: [], count: 1, message: '' })
      .mockImplementationOnce(() => new Promise<AddFilesResult>((done) => (second = done)))
    await mount('/repository')
    await act(async () => button('pick')!.click())
    await flush()
    await tick()
    const out = new Event('beforeunload', { cancelable: true })
    window.dispatchEvent(out)
    expect(out.defaultPrevented).toBe(true)
    expect(card()?.getAttribute('data-sending')).toBe('true')
    await act(async () => second({ ok: true, batch: 'b1', imports: [], count: 1, message: '' }))
    await flush()
    expect(card()?.textContent).toContain('Checking signatures')
    const after = new Event('beforeunload', { cancelable: true })
    window.dispatchEvent(after)
    expect(after.defaultPrevented).toBe(false)
    expect(card()?.getAttribute('data-sending')).toBe('false')
  })

  it('Close sticks in this tab when a reload beats the ack: the closed batch is not rebuilt', async () => {
    await startOnList()
    statusMock.mockImplementation(async (batch) => finished(batch ?? 'b1'))
    await tick()
    ackMock.mockImplementationOnce(() => new Promise(() => undefined))
    await act(async () => button('Close')!.click())
    await flush()
    expect(ackMock).toHaveBeenCalledWith('b1')
    expect(card()).toBeNull()
    // the reload: the server still answers the finished batch as not closed
    await act(async () => root.unmount())
    host.remove()
    await mount('/repository')
    expect(card()).toBeNull()
    // the same ack once more (closing twice is safe), so no other tab or session rebuilds it
    expect(ackMock).toHaveBeenCalledTimes(2)
    expect(ackMock).toHaveBeenLastCalledWith('b1')
  })
})

describe('review round: last-part failure, closed batch ack, Cancel after a switch, its title and words', () => {
  it('a last part that could not be sent does not end sending while the part before it is still being added', async () => {
    statusMock.mockImplementation(async (batch) => (batch ? running(batch) : nothing()))
    let first: (r: AddFilesResult) => void = () => undefined
    addFilesMock.mockImplementationOnce(() => new Promise<AddFilesResult>((done) => (first = done)))
    await mount('/repository')
    // the uploader takes One.pdf and fails Two.pdf
    failing.add('Two.pdf')
    await act(async () => button('pick')!.click())
    await flush()
    expect(card()?.getAttribute('data-sending')).toBe('true')
    const out = new Event('beforeunload', { cancelable: true })
    window.dispatchEvent(out)
    expect(out.defaultPrevented).toBe(true)
    await act(async () => first({ ok: true, batch: 'b1', imports: [], count: 1, message: '' }))
    await flush()
    expect(card()?.getAttribute('data-sending')).toBe('false')
  })

  it('a closed batch the open read still answers is acked again, and not rebuilt', async () => {
    sessionStorage.setItem('lb.repository-upload.closed', 'b1')
    statusMock.mockImplementation(async (batch) => finished(batch ?? 'b1'))
    await mount('/repository')
    expect(card()).toBeNull()
    expect(ackMock).toHaveBeenCalledWith('b1')
  })

  it('after a switch on a later part, the card keeps its title (never 0) until the other upload is read, and Cancel stops that upload', async () => {
    let oldRead: (a: ImportParsed<StatusAnswer>) => void = () => undefined
    statusMock.mockImplementation(async (batch) => (batch === 'b1' ? running('b1') : nothing()))
    addFilesMock
      .mockResolvedValueOnce({ ok: true, batch: 'b1', imports: [], count: 1, message: '' })
      .mockResolvedValueOnce({ ok: false, forbidden: false, error: 'Your upload of Old.pdf is still in process. Wait until it finishes, or cancel it.', busyBatch: 'b-old' })
    await mount('/repository')
    await act(async () => button('pick')!.click())
    await flush()
    // the switch: until b-old's first read lands the title keeps its count, never 0
    statusMock.mockImplementation((batch) => (batch === 'b-old' ? new Promise((done) => (oldRead = done)) : Promise.resolve(nothing())))
    expect(card()?.textContent).toContain('Uploading 2 files')
    expect(card()?.textContent).not.toContain('Uploading 0 files')
    await tick()
    expect(card()?.textContent).toContain('Uploading 2 files')
    await act(async () => oldRead(answer({ batch: 'b-old', total: 3 })))
    await flush()
    expect(card()?.textContent).toContain('Uploading 3 files')
    expect(toastMock).toHaveBeenCalledWith("Another upload is in progress. Try again once it's done.")
    // Cancel goes to the upload the card shows, not this choice's own b1
    await act(async () => button('Cancel')!.click())
    await flush()
    expect(cancelMock).toHaveBeenCalledWith('b-old')
    expect(cancelMock).not.toHaveBeenCalledWith('b1')
  })

})

describe('a batch cancelled in another tab (r.cancel-adds-nothing)', () => {
  it('a read answering no file for a batch this card had counted ends the card as Cancel does: the message, no notice, no leave warning', async () => {
    await startOnList()
    expect(card()?.textContent).toContain('Uploading 2 files')
    toastMock.mockClear()
    await act(async () => go('/intake'))
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, total: 0, lines: [], canCancel: false }) : nothing()))
    await tick()
    expect(toastMock).toHaveBeenCalledWith('Upload cancelled. Nothing was added.')
    expect(watch()).toBeNull()
    expect(notice()).toBeNull()
    await tick()
    expect(notice()).toBeNull()
    await act(async () => go('/repository'))
    await flush()
    expect(card()).toBeNull()
    const leave = new Event('beforeunload', { cancelable: true })
    window.dispatchEvent(leave)
    expect(leave.defaultPrevented).toBe(false)
    // this tab sent no cancel of its own
    expect(cancelMock).not.toHaveBeenCalled()
  })

  it('a fresh batch reading total 0 before its first read has landed or while it still sends is not ended', async () => {
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, total: 0, lines: [], canCancel: false }) : nothing()))
    let second: (r: AddFilesResult) => void = () => undefined
    addFilesMock
      .mockResolvedValueOnce({ ok: true, batch: 'b1', imports: [], count: 1, message: '' })
      .mockImplementationOnce(() => new Promise<AddFilesResult>((done) => (second = done)))
    await mount('/repository')
    await act(async () => button('pick')!.click())
    await flush()
    await tick()
    // still sending: left alone
    expect(card()?.textContent).toContain('Uploading 2 files')
    await act(async () => second({ ok: true, batch: 'b1', imports: [], count: 1, message: '' }))
    await flush()
    // past sending, but no read has ever counted a file for it: left alone
    await tick()
    expect(card()?.textContent).toContain('Uploading 2 files')
    expect(cancelMock).not.toHaveBeenCalled()
  })
})

describe('a browser now signed in as someone else (r.another-sign-in-sees-no-card, Atlas LB-1019)', () => {
  it('a read answering notYours removes the card on the list with no message, no notice and no cancel sent', async () => {
    await startOnList()
    expect(card()?.textContent).toContain('Uploading 2 files')
    toastMock.mockClear()
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, total: 0, lines: [], canCancel: false, notYours: true }) : nothing()))
    await tick()
    expect(card()).toBeNull()
    expect(toastMock).not.toHaveBeenCalled()
    expect(watch()).toBeNull()
    await tick()
    expect(notice()).toBeNull()
    expect(cancelMock).not.toHaveBeenCalled()
  })

  it('a notYours read while parts are still being sent stops the rest: no later part is added, and a later answer shows nothing', async () => {
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, total: 0, lines: [], canCancel: false, notYours: true }) : nothing()))
    let second: (r: AddFilesResult) => void = () => undefined
    addFilesMock
      .mockResolvedValueOnce({ ok: true, batch: 'b1', imports: [], count: 1, message: '' })
      .mockImplementationOnce(() => new Promise<AddFilesResult>((done) => (second = done)))
      .mockResolvedValue({ ok: true, batch: 'b1', imports: [], count: 1, message: '' })
    await mount('/repository')
    await act(async () => button('pick3')!.click())
    await flush()
    // the first part made batch b1; the second part's add-files is still on its way
    expect(addFilesMock).toHaveBeenCalledTimes(2)
    await tick()
    // the browser is now someone else's: the card goes quietly, mid-send
    expect(card()).toBeNull()
    // the second part's answer comes back refused, naming another upload
    await act(async () => second({ ok: false, forbidden: false, error: 'Your upload is still in process', busyBatch: 'b-busy' }))
    await flush()
    await tick()
    // the third part is never added under the new sign-in, and nothing is said or shown
    expect(addFilesMock).toHaveBeenCalledTimes(2)
    expect(toastMock).not.toHaveBeenCalled()
    expect(card()).toBeNull()
    expect(notice()).toBeNull()
    expect(cancelMock).not.toHaveBeenCalled()
  })

  it('a notYours read while parts are still being sent adds no later part under the new sign-in', async () => {
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, total: 0, lines: [], canCancel: false, notYours: true }) : nothing()))
    let second: (r: AddFilesResult) => void = () => undefined
    addFilesMock
      .mockResolvedValueOnce({ ok: true, batch: 'b1', imports: [], count: 1, message: '' })
      .mockImplementationOnce(() => new Promise<AddFilesResult>((done) => (second = done)))
      .mockResolvedValue({ ok: true, batch: 'b1', imports: [], count: 1, message: '' })
    await mount('/repository')
    await act(async () => button('pick3')!.click())
    await flush()
    expect(addFilesMock).toHaveBeenCalledTimes(2)
    await tick()
    expect(card()).toBeNull()
    await act(async () => second({ ok: true, batch: 'b1', imports: [], count: 1, message: '' }))
    await flush()
    await tick()
    // the third part waited behind the second: it is never added once the card went
    expect(addFilesMock).toHaveBeenCalledTimes(2)
    expect(toastMock).not.toHaveBeenCalled()
    expect(card()).toBeNull()
    // nothing is left to warn about on leave
    const leave = new Event('beforeunload', { cancelable: true })
    window.dispatchEvent(leave)
    expect(leave.defaultPrevented).toBe(false)
  })

  it('a hidden card watched from Intake goes quietly too, and no notice shows later', async () => {
    sessionStorage.setItem(WATCH_KEY, JSON.stringify({ batch: 'b1', hidden: true }))
    statusMock.mockImplementation(async (batch) => (batch ? answer({ batch, total: 0, lines: [], canCancel: false, notYours: true }) : nothing()))
    await mount('/intake')
    await tick()
    await tick()
    expect(toastMock).not.toHaveBeenCalled()
    expect(watch()).toBeNull()
    expect(notice()).toBeNull()
    await act(async () => go('/repository'))
    await flush()
    expect(card()).toBeNull()
  })
})

describe('after a reload, and on every Shell page (o.01, check.k.end-after-a-reload, check.k.end-on-another-shell-page)', () => {
  it('a tab holding a hidden running batch boots the uploads on Intake, keeps the card hidden, and raises the notice at the end', async () => {
    sessionStorage.setItem(WATCH_KEY, JSON.stringify({ batch: 'b1', hidden: true }))
    statusMock.mockImplementation(async (batch) => (batch ? running(batch) : running('b1')))
    await mount('/intake')
    // nobody on this page asked for the uploads: the tab's own watch booted them
    expect(statusMock).toHaveBeenCalledWith()
    await tick()
    expect(statusMock).toHaveBeenCalledWith('b1')
    expect(notice()).toBeNull()
    statusMock.mockImplementation(async (batch) => (batch ? finished(batch) : finished('b1')))
    await tick()
    expect(notice()?.textContent).toBe('Upload process completed · Check status')
    // status opens the Repository list with the finished card
    await act(async () => button('status')!.click())
    await flush()
    expect(notice()).toBeNull()
    expect(card()?.textContent).toContain('Processing completed')
  })

  it('a slow or failed open read is read again on the next tick while the tab watches a batch, so the hidden card and its notice are not lost', async () => {
    sessionStorage.setItem(WATCH_KEY, JSON.stringify({ batch: 'b1', hidden: true }))
    statusMock.mockResolvedValueOnce({ ok: false, forbidden: false, error: 'The upload could not be read.' })
    statusMock.mockImplementation(async (batch) => running(batch ?? 'b1'))
    await mount('/intake')
    expect(statusMock).toHaveBeenCalledTimes(1)
    expect(JSON.parse(watch()!)).toEqual({ batch: 'b1', hidden: true })
    await tick()
    // read again with no batch, then polled
    expect(statusMock.mock.calls.filter((c) => c.length === 0 || c[0] === undefined).length).toBeGreaterThanOrEqual(2)
    await tick()
    expect(statusMock).toHaveBeenCalledWith('b1')
    statusMock.mockImplementation(async (batch) => finished(batch ?? 'b1'))
    await tick()
    expect(notice()?.textContent).toBe('Upload process completed · Check status')
  })

  it('a tab watching nothing does not read the open status again after it fails', async () => {
    statusMock.mockResolvedValue({ ok: false, forbidden: false, error: 'x' })
    await mount('/repository')
    const n = statusMock.mock.calls.length
    await tick()
    await tick()
    expect(statusMock.mock.calls.length).toBe(n)
  })

  it('reloaded on the list while hidden: the card shows again with its ×, and its end raises no notice (LB-906 round 4)', async () => {
    sessionStorage.setItem(WATCH_KEY, JSON.stringify({ batch: 'b1', hidden: true }))
    statusMock.mockImplementation(async (batch) => running(batch ?? 'b1'))
    await mount('/repository')
    await tick()
    expect(card()).not.toBeNull()
    expect(card()!.querySelector('.rp-up-x')).not.toBeNull()
    expect(button('Cancel')).not.toBeNull()
    expect(JSON.parse(watch()!)).toEqual({ batch: 'b1', hidden: false })
    statusMock.mockImplementation(async (batch) => finished(batch ?? 'b1'))
    await tick()
    expect(card()?.textContent).toContain('Processing completed')
    expect(notice()).toBeNull()
  })

  it('reloaded on Intake while hidden: the card stays hidden on the list too, and the notice shows at the end', async () => {
    sessionStorage.setItem(WATCH_KEY, JSON.stringify({ batch: 'b1', hidden: true }))
    statusMock.mockImplementation(async (batch) => running(batch ?? 'b1'))
    await mount('/intake')
    await tick()
    await act(async () => go('/repository'))
    await flush()
    await tick()
    expect(card()).toBeNull()
    expect(JSON.parse(watch()!)).toEqual({ batch: 'b1', hidden: true })
    statusMock.mockImplementation(async (batch) => finished(batch ?? 'b1'))
    await tick()
    expect(notice()?.textContent).toBe('Upload process completed · Check status')
  })

  it('a batch already ended when the page opens is rebuilt as the finished card with no notice, and the watch goes', async () => {
    sessionStorage.setItem(WATCH_KEY, JSON.stringify({ batch: 'b1', hidden: true }))
    statusMock.mockImplementation(async (batch) => finished(batch ?? 'b1'))
    await mount('/intake')
    await tick()
    expect(notice()).toBeNull()
    expect(watch()).toBeNull()
    await act(async () => go('/repository'))
    await flush()
    expect(card()?.textContent).toContain('Processing completed')
    expect(notice()).toBeNull()
  })

  it('a tab watching nothing boots nothing off the Repository', async () => {
    await mount('/intake')
    expect(statusMock).not.toHaveBeenCalled()
  })

  it('a rebuilt SharePoint batch keeps its title (hp.rebuilt-card-title)', async () => {
    statusMock.mockImplementation(async (batch) => answer({ batch: batch ?? 'b1', total: 3, source: 'sharepoint' }))
    await mount('/repository')
    expect(card()?.textContent).toContain('Importing 3 files from SharePoint')
  })
})

describe('an error while the card is hidden (dec.2026-11-19.an-error-while-the-card-is-hidden)', () => {
  it('a refused later part brings the hidden card back with that answer\'s words', async () => {
    statusMock.mockImplementation(async (batch) => (batch ? running(batch) : nothing()))
    let refuse: (r: AddFilesResult) => void = () => undefined
    addFilesMock
      .mockResolvedValueOnce({ ok: true, batch: 'b1', imports: [], count: 1, message: '' })
      .mockImplementationOnce(() => new Promise<AddFilesResult>((done) => (refuse = done)))
    await mount('/repository')
    await act(async () => button('pick')!.click())
    await flush()
    await act(async () => button('Close')!.click())
    await flush()
    expect(card()).toBeNull()
    await act(async () => refuse({ ok: false, forbidden: false, error: 'Part refused for test' }))
    await flush()
    expect(card()?.textContent).toContain('Part refused for test')
    expect(host.querySelector('.rp-up-x')).not.toBeNull()
  })

  it('a refused first part naming her running upload switches the hidden card to that upload, shown, and says so in a message', async () => {
    statusMock.mockImplementation(async (batch) => (batch === 'b-busy' ? answer({ batch, total: 6 }) : nothing()))
    let refuse: (r: AddFilesResult) => void = () => undefined
    const busy: AddFilesResult = { ok: false, forbidden: false, error: 'Your upload of 6 files is still in process.', busyBatch: 'b-busy' }
    // the first part's answer waits for the test; the second part is refused the same way
    addFilesMock.mockResolvedValue(busy).mockImplementationOnce(() => new Promise<AddFilesResult>((done) => (refuse = done)))
    await mount('/repository')
    await act(async () => button('pick')!.click())
    await flush()
    await act(async () => button('Close')!.click())
    await flush()
    expect(card()).toBeNull()
    await act(async () => refuse(busy))
    await flush()
    await tick()
    expect(toastMock).toHaveBeenCalledWith("Another upload is in progress. Try again once it's done.")
    expect(card()?.textContent).not.toContain('still in process')
    expect(card()?.textContent).toContain('Uploading 6 files')
    expect(JSON.parse(watch()!)).toEqual({ batch: 'b-busy', hidden: false })
  })

  it('failed reads stay silent until they have failed for a minute in a row, timed from the first; a good read starts it again', async () => {
    await startOnList()
    await act(async () => button('Close')!.click())
    await flush()
    statusMock.mockImplementation(async (batch) => (batch ? { ok: false, forbidden: false, error: 'Status read refused for test' } : nothing()))
    // 40 s of failed reads, then one that works: still hidden, and the clock starts again
    await tick(40_000)
    expect(card()).toBeNull()
    statusMock.mockImplementation(async (batch) => (batch ? running(batch) : nothing()))
    await tick()
    expect(card()).toBeNull()
    statusMock.mockImplementation(async (batch) => (batch ? { ok: false, forbidden: false, error: 'Status read refused for test' } : nothing()))
    await tick(HIDDEN_READ_FAILS_MS - 2 * STATUS_POLL_MS)
    expect(card()).toBeNull()
    await tick(3 * STATUS_POLL_MS)
    expect(card()?.textContent).toContain('Status read refused for test')
    expect(notice()).toBeNull()
  })

  it('a shown card says a failed read at once', async () => {
    await startOnList()
    statusMock.mockImplementation(async (batch) => (batch ? { ok: false, forbidden: false, error: 'The upload could not be read.' } : nothing()))
    await tick()
    expect(card()?.textContent).toContain('The upload could not be read.')
  })
})
