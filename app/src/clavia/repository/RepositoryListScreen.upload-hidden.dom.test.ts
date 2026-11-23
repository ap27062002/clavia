// @vitest-environment happy-dom
// Atlas LB-906, on the real Repository list: while the card is hidden with its × and the batch
// runs, Upload stays off as aria-disabled, so its tooltip shows and the keyboard reaches it, and it
// opens no menu and gives no way back to the card (dec.2026-11-19.upload-off-while-the-card-is-hidden);
// the × sends keyboard focus to the page heading (dec.2026-11-19.focus-after-the-card-hides).
// The mocks are the SharePoint test's: only the backend calls and the file transport.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { AddFilesResult, ImportParsed, StatusAnswer } from '@/data/repositoryImport'
import type { RepositoryDeleteResult, RepositoryDownloadResult, RepositoryRead, RepositoryList } from '@/data/repository'

const statusMock = vi.fn<() => Promise<ImportParsed<StatusAnswer>>>()
const addFilesMock = vi.fn<() => Promise<AddFilesResult>>()
const sharePointRowMock = vi.fn()

const LOADING_READ: RepositoryRead<RepositoryList> = {
  available: true,
  loading: true,
  forbidden: false,
  data: undefined,
  error: undefined,
  updatedAt: undefined,
  refetch: () => undefined,
}

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  return {
    ...actual,
    useRepositoryList: () => LOADING_READ,
    useRepositoryDownload: () => ({
      run: async (): Promise<RepositoryDownloadResult> => ({ ok: false, forbidden: false, deleted: false, error: '' }),
      downloading: false,
    }),
    useRepositoryDelete: () => ({
      run: async (): Promise<RepositoryDeleteResult> => ({ ok: false, forbidden: false, deleted: false, error: '' }),
      deleting: false,
    }),
  }
})

vi.mock('@/data/repositoryImport', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repositoryImport')>()
  const calls = {
    addFiles: addFilesMock,
    status: statusMock,
    retry: vi.fn(),
    cancel: vi.fn(),
    ack: vi.fn(),
    rereadList: vi.fn(),
  }
  return { ...actual, useImportCalls: () => calls }
})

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

// the organization's SharePoint connection (useSharePoint.ts): each test drives its own row
vi.mock('@/clavia/chat/useSharePoint', () => ({
  useSharePoint: () => sharePointRowMock(),
}))

// the picker's own protocol (Microsoft file picker v8) is not what this ticket re-tests
// (sharePoint.test.ts, repositorySharePoint.test.ts); stand in with the files a confirmed pick
// would have handed back, as the real RepositorySharePointPicker does through onPicked.
vi.mock('./RepositorySharePointPicker', () => ({
  RepositorySharePointPicker: ({ onPicked }: { onPicked: (files: File[], skipped: number, failed: string[]) => void }) => {
    onPicked([new File(['pdf-bytes'], 'Kestrel MSA.pdf', { type: 'application/pdf' })], 1, [])
    return null
  },
}))

const { RepositoryUploadsProvider } = await import('./RepositoryUploads')
const { default: RepositoryListScreen } = await import('./RepositoryListScreen')

let root: Root
let host: HTMLElement

const running = (): ImportParsed<StatusAnswer> => ({
  ok: true,
  batch: 'b1',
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
})

const mount = async () => {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        MemoryRouter,
        { initialEntries: ['/repository'] },
        createElement(
          RepositoryUploadsProvider,
          null,
          createElement(Routes, null, createElement(Route, { path: '/repository', element: createElement(RepositoryListScreen) })),
        ),
      ),
    )
  })
  for (let i = 0; i < 4; i++) await act(async () => Promise.resolve())
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  sessionStorage.clear()
  statusMock.mockReset()
  sharePointRowMock.mockReset()
  sharePointRowMock.mockReturnValue({ row: 'loading' })
  // her upload is running: the card is rebuilt on open
  statusMock.mockResolvedValue(running())
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const uploadButton = () => [...host.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim() === 'Upload')!

describe('Upload while the card is hidden (add-from-device.r.a-second-upload-while-one-runs)', () => {
  it('with the card shown Upload is off as today; after the × it is aria-disabled with the notice tooltip, opens no menu, and focus is on the heading', async () => {
    await mount()
    expect(host.querySelector('.rp-up')).not.toBeNull()
    expect(uploadButton().disabled).toBe(true)
    expect(uploadButton().title).toBe("Another upload is in progress. Try again once it's done.")
    const x = host.querySelector<HTMLButtonElement>('.rp-up-x')!
    await act(async () => x.click())
    await act(async () => Promise.resolve())
    expect(host.querySelector('.rp-up')).toBeNull()
    const heading = host.querySelector('h1.view-title')
    expect(document.activeElement).toBe(heading)
    const up = uploadButton()
    expect(up.disabled).toBe(false)
    expect(up.getAttribute('aria-disabled')).toBe('true')
    expect(up.title).toBe('An upload is still running. A notice will say when it ends.')
    expect(up.title).not.toMatch(/cancel/i)
    await act(async () => up.click())
    expect(document.body.querySelector('.menu-item')).toBeNull()
    expect(up.getAttribute('aria-expanded')).toBe('false')
    // no way back to the card
    expect(host.querySelector('.rp-up')).toBeNull()
  })
})
