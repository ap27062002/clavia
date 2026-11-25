// @vitest-environment happy-dom
// LB-731 (parent LB-727): the Repository's Upload menu brings in files from SharePoint, on the
// organization's connection, exactly as the chat composer's "+" menu does (useSharePoint.ts,
// legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection,
// dec.2026-11-16.connector-levels): Settings › Connectors when the organization has none,
// greyed "SharePoint isn't available", or the picker.
//
// Proved through the real Upload menu and the real uploader (RepositoryUploadsProvider), with
// only the backend calls, the file transport and the picker's own protocol mocked: a mocked pick
// reaches add-files with source "sharepoint" and the folder's skipped count
// (legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in).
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

const mount = async () => {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    // the router outside the uploads, as Shell nests them in the app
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
  // the uploader's own status-on-mount effect, and the list's mount, are async
  await act(async () => Promise.resolve())
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  statusMock.mockReset()
  addFilesMock.mockReset()
  sharePointRowMock.mockReset()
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
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

const uploadButton = () => [...host.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.textContent?.trim() === 'Upload')!
// PopMenu's items render through a portal straight onto document.body, outside `host`
const menuItem = (label: string) => [...document.body.querySelectorAll<HTMLButtonElement>('.menu-item')].find((b) => b.textContent?.trim() === label)

describe("the Repository's Upload menu, SharePoint on the organization's connection (LB-731)", () => {
  it('connected: the item is enabled, and a confirmed pick reaches add-files with source "sharepoint"', async () => {
    sharePointRowMock.mockReturnValue({ row: 'add', baseUrl: 'https://contoso.sharepoint.com', refetchToken: async () => 'token', connect: vi.fn() })
    addFilesMock.mockResolvedValue({ ok: true, batch: 'b-sp', imports: [], count: 1 })
    await mount()

    await act(async () => uploadButton().click())
    const item = menuItem('SharePoint')
    expect(item).toBeTruthy()
    expect(item!.getAttribute('aria-disabled')).toBeNull()

    await act(async () => item!.click())
    // choosing files through the picker mock, sending them, and add-files answering, in turn
    await act(async () => Promise.resolve())
    await act(async () => Promise.resolve())
    await act(async () => Promise.resolve())

    expect(addFilesMock).toHaveBeenCalledWith([expect.objectContaining({ name: 'Kestrel MSA.pdf' })], 'sharepoint', undefined)
    // the folder's other file is skipped, not sent (add-from-connection.r.what-a-folders-other-files-show)
    expect(host.textContent).toContain('Importing 1 file from SharePoint')
  })

  it('the organization has none: the row still reads SharePoint, and clicking it opens Settings rather than a picker', async () => {
    const connect = vi.fn()
    sharePointRowMock.mockReturnValue({ row: 'connect', baseUrl: undefined, refetchToken: async () => undefined, connect })
    await mount()

    await act(async () => uploadButton().click())
    const item = menuItem('SharePoint')
    expect(menuItem('Connect SharePoint')).toBeUndefined()
    expect(item).toBeTruthy()
    expect(item!.getAttribute('aria-disabled')).toBeNull()
    await act(async () => item!.click())
    expect(connect).toHaveBeenCalledTimes(1)
    expect(addFilesMock).not.toHaveBeenCalled()
  })

  // LB-923: under the "Add from" head the row reads "SharePoint" from the moment the menu opens,
  // never "Add from SharePoint" first (screen.repository-upload-menu.sharepoint)
  it('while the organization connection is read: a greyed row that already reads SharePoint, never Add from SharePoint or Connect SharePoint', async () => {
    sharePointRowMock.mockReturnValue({ row: 'loading', baseUrl: undefined, refetchToken: async () => undefined, connect: vi.fn() })
    await mount()

    await act(async () => uploadButton().click())
    expect(menuItem('Connect SharePoint')).toBeUndefined()
    expect(menuItem('Add from SharePoint')).toBeUndefined()
    const item = menuItem('SharePoint')
    expect(item).toBeTruthy()
    expect(item!.getAttribute('aria-disabled')).toBe('true')
  })

  it('a connection with no usable token: greyed "SharePoint isn’t available"', async () => {
    sharePointRowMock.mockReturnValue({ row: 'unavailable', baseUrl: undefined, refetchToken: async () => undefined, connect: vi.fn() })
    await mount()

    await act(async () => uploadButton().click())
    const item = menuItem("SharePoint isn’t available")
    expect(item).toBeTruthy()
    expect(item!.getAttribute('aria-disabled')).toBe('true')
    await act(async () => item!.click())
    expect(addFilesMock).not.toHaveBeenCalled()
  })
})
