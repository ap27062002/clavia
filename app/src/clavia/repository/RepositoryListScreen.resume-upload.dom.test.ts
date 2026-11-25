// @vitest-environment happy-dom
// Atlas LB-864 (Pranshu's backend): two gaps in the Repository's upload corner card.
//  1. The card only ever came from a choice made on this page. A person who reloaded the list,
//     or opened it in a second tab, saw no card at all while their upload from elsewhere kept
//     running — status with no `batch` now answers that running upload (its own batch id), so
//     the card can come back on open and after a reload.
//  2. add-files is refused while another upload of the same person is still processing. The
//     refusal names that upload and carries `busyBatch`, its batch id, so the corner can show
//     that upload's card, with Cancel one press away, and the message area says another upload
//     is in progress (Atlas LB-996), instead of
//     leaving the person looking at a card for files that were never added.
// Both live in RepositoryUploads.tsx's UploadEngine (the provider the Repository list screen
// mounts via useRepositoryUploads' `want`), proved here through the real provider and corner
// card, with only the backend call and the uploader's own file transport mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { AddFilesResult, ImportParsed, StatusAnswer } from '@/data/repositoryImport'

const statusMock = vi.fn<() => Promise<ImportParsed<StatusAnswer>>>()
const addFilesMock = vi.fn<() => Promise<AddFilesResult>>()
const cancelMock = vi.fn(async (batch: string) => ({ ok: true as const, message: 'Upload cancelled. Nothing was added.', batch }))
const retryMock = vi.fn()
const ackMock = vi.fn()
const rereadListMock = vi.fn()
// the app's message area (sonner): the busy refusal is said there (Atlas LB-996)
const toastMock = vi.hoisted(() => Object.assign(vi.fn(), { error: vi.fn() }))
vi.mock('sonner', () => ({ toast: toastMock }))

vi.mock('@/data/repositoryImport', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repositoryImport')>()
  // ONE stable object, not a new one per render: UploadEngine's status-on-mount effect depends
  // on the whole `calls` value, so a fresh object every call would re-fire it forever.
  const calls = {
    addFiles: addFilesMock,
    status: statusMock,
    retry: retryMock,
    cancel: cancelMock,
    ack: ackMock,
    rereadList: rereadListMock,
  }
  return {
    ...actual,
    // The real hook calls a live automation binding and react-query's client; every pure
    // helper (cardTitle, finishedOf, parseStatus, ...) this test does not need to touch stays real.
    useImportCalls: () => calls,
  }
})

// The uploader itself (bytes to storage) is not what this ticket touches; it only needs to hand
// back a successful file so add-files is reached.
vi.mock('@unifyapps/app-builder-sdk/hooks/upload', () => ({
  useUppy: () => ({
    files: [],
    isUploading: false,
    isReady: true,
    error: undefined,
    addFiles: (input: File[] | FileList) =>
      Promise.resolve(
        Array.from(input as File[]).map((f, i) => ({
          id: `up-${i}`,
          name: f.name,
          size: f.size,
          type: f.type,
          status: 'success' as const,
          progress: 100,
          url: `https://files.example/${f.name}`,
        })),
      ),
    removeFile: () => undefined,
    clearFiles: () => undefined,
    retryFile: () => undefined,
  }),
}))

const { RepositoryUploadsProvider } = await import('./RepositoryUploads')
const { UploadCornerCard } = await import('./UploadCornerCard')
const { useRepositoryUploads } = await import('./uploadsContext')

// Stands in for what the list screen does: ask the provider to mount the uploader (`want`,
// through the hook's effect), draw the corner card, and offer one button to choose a file so a
// refusal can be triggered the same way Upload does.
function Harness() {
  const api = useRepositoryUploads()
  if (!api) return null
  return createElement(
    'div',
    null,
    createElement(
      'button',
      { type: 'button', onClick: () => api.choose([new File(['pdf-bytes'], 'Contract.pdf', { type: 'application/pdf' })]) },
      'pick',
    ),
    createElement(UploadCornerCard, { api, onGone: () => undefined }),
  )
}

let root: Root
let host: HTMLElement

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  statusMock.mockReset()
  addFilesMock.mockReset()
  cancelMock.mockClear()
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const mount = async () => {
  await act(async () => {
    // the router outside the uploads, as Shell nests them in the app
    root.render(createElement(MemoryRouter, { initialEntries: ['/repository'] }, createElement(RepositoryUploadsProvider, null, createElement(Harness))))
  })
  // the mount effect's status() is async: let it settle
  await act(async () => Promise.resolve())
}

describe('a running upload comes back on open and after a reload (Atlas LB-864)', () => {
  it('status with no batch answering a running batch shows the card, with Cancel', async () => {
    statusMock.mockResolvedValue({
      ok: true,
      batch: 'b-running',
      lines: [],
      total: 3,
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
    })
    await mount()
    expect(statusMock).toHaveBeenCalledWith()
    expect(host.textContent).toContain('Uploading 3 files')
    expect(host.textContent).toContain('Recognising text in scans')
    const cancelBtn = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Cancel')
    expect(cancelBtn).toBeTruthy()
    expect(cancelBtn?.disabled).toBe(false)
    await act(async () => cancelBtn?.click())
    await act(async () => Promise.resolve())
    expect(cancelMock).toHaveBeenCalledWith('b-running')
  })

  it('status with no batch answering nothing running shows no card', async () => {
    statusMock.mockResolvedValue({
      ok: true,
      lines: [],
      total: 0,
      added: 0,
      notAdded: 0,
      retrying: 0,
      done: false,
      title: '',
      result: '',
      stepNo: 0,
      stepLabel: '',
      progress: 0,
      canCancel: false,
      summary: [],
      detailsSubtitle: '',
      retryAll: false,
    })
    await mount()
    expect(host.querySelector('.rp-up')).toBeNull()
  })
})

describe('add-files refused with busyBatch shows that upload\'s card (Atlas LB-864)', () => {
  it('the refusal shows as a message, and the card switches to the busy batch so Cancel is one click away', async () => {
    statusMock.mockResolvedValue({
      ok: true,
      lines: [],
      total: 0,
      added: 0,
      notAdded: 0,
      retrying: 0,
      done: false,
      title: '',
      result: '',
      stepNo: 0,
      stepLabel: '',
      progress: 0,
      canCancel: false,
      summary: [],
      detailsSubtitle: '',
      retryAll: false,
    })
    addFilesMock.mockResolvedValue({
      ok: false,
      forbidden: false,
      error: 'Your upload of Contract.pdf and 8 more files is still in process…',
      busyBatch: 'b-busy',
    })
    await mount()
    const pickBtn = [...host.querySelectorAll('button')].find((b) => b.textContent === 'pick')!
    await act(async () => pickBtn.click())
    // the choice is sent, add-files is called and refused, in turn: let every microtask settle
    await act(async () => Promise.resolve())
    await act(async () => Promise.resolve())
    await act(async () => Promise.resolve())

    expect(toastMock).toHaveBeenCalledWith("Another upload is in progress. Try again once it's done.")
    // said once, in the message area: the server's words are not drawn on the card too
    expect(host.textContent).not.toContain('still in process')
    const cancelBtn = [...host.querySelectorAll('button')].find((b) => b.textContent === 'Cancel')
    expect(cancelBtn).toBeTruthy()
    await act(async () => cancelBtn?.click())
    await act(async () => Promise.resolve())
    // Cancel reaches the OTHER upload's batch, not whatever the local choice never got one for
    expect(cancelMock).toHaveBeenCalledWith('b-busy')
  })
})
