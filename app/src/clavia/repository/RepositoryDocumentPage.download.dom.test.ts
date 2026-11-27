// @vitest-environment happy-dom
// LB-926: the pane's Download. A document that keeps a certificate of completion opens a menu of
// "Download document" and "Download certificate"
// (legal-repository-document.download.r.download-offers-the-certificate); any other document
// downloads at once, with no menu (legal-repository-document.download.r.download-without-a-certificate-is-direct).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryDocument, RepositoryDownloadParams, RepositoryDownloadResult, RepositoryGetAnswer, RepositoryRead } from '@/data/repository'

const DOCUMENT: RepositoryDocument = {
  id: 'd1',
  name: 'Birch Labs DPA',
  counterparty: 'Birch Labs',
  counterparties: ['Birch Labs'],
  type: 'dpa',
  typeLabel: 'DPA',
  status: 'active',
  statusLabel: 'Active',
  statusSet: '',
  statusSetOn: '',
  statusWorkedOut: 'active',
  terminatedOn: '',
  endDate: '',
  signedDate: '2026-11-19',
  lastUpdated: '1',
  createdOn: '2026-11-19',
  source: 'clavia',
  sourceLabel: 'Clavia',
  fileFormat: 'pdf',
  fileUrl: '',
  hasCertificate: true,
  access: 'viewer',
  canEdit: false,
  canShare: false,
}
// the page reads `document` on every render: each case swaps it before the first render
let answer: RepositoryGetAnswer = { document: DOCUMENT, fields: [], deleted: false, notFound: false, message: '' }
const SWITCH_PAGE = { rows: [], hasMore: false }

const refetch = vi.fn()
const toastFn = vi.fn()
const toastError = vi.fn()
const saveFromUrl = vi.fn(async (_url: string, _name: string) => undefined)
let downloadAnswer: (p: RepositoryDownloadParams) => RepositoryDownloadResult
const run = vi.fn(async (p: RepositoryDownloadParams): Promise<RepositoryDownloadResult> => downloadAnswer(p))

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  const read = <T,>(data?: T): RepositoryRead<T> => ({ available: true, loading: false, forbidden: false, data, refetch })
  return {
    ...actual,
    useRepositoryDocument: () => read(answer),
    useRepositoryUpdate: () => ({ save: vi.fn(), saving: false }),
    useRepositoryDownload: () => ({ run, downloading: false }),
    useRepositorySwitcher: () => read(SWITCH_PAGE),
  }
})
vi.mock('@/lib/saveFile', () => ({ saveFromUrl }))
vi.mock('@/components/FileViewer', () => ({ FileViewer: () => null }))
vi.mock('sonner', () => ({ toast: Object.assign(toastFn, { success: vi.fn(), error: toastError }) }))

const { default: RepositoryDocumentPage } = await import('./RepositoryDocumentPage')

let root: Root
let host: HTMLElement
async function open(document: RepositoryDocument) {
  answer = { ...answer, document }
  await act(async () => {
    root.render(
      createElement(
        TooltipProvider,
        null,
        createElement(
          MemoryRouter,
          { initialEntries: ['/repository/d1'] },
          createElement(Routes, null, createElement(Route, { path: '/repository/:documentId', element: createElement(RepositoryDocumentPage) })),
        ),
      ),
    )
  })
}
const downloadButton = () => host.querySelector<HTMLButtonElement>('button[aria-label="Download"]')!
const menuItems = () => [...document.querySelectorAll<HTMLElement>('[role="menu"] [role="menuitem"]')]

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  for (const f of [refetch, toastFn, toastError, saveFromUrl, run]) f.mockClear()
  downloadAnswer = (p) =>
    p.what === 'certificate'
      ? { ok: true, url: 'https://files/cert', fileName: 'Birch Labs DPA – Certificate of completion.pdf', count: 1, message: '' }
      : { ok: true, url: 'https://files/doc', fileName: 'Birch Labs DPA.pdf', count: 1, message: 'Downloading Birch Labs DPA.pdf' }
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('a document with a certificate: Download opens a menu (download-offers-the-certificate)', () => {
  it('offers "Download document" then "Download certificate", and downloads nothing yet', async () => {
    await open(DOCUMENT)
    expect(downloadButton().getAttribute('aria-haspopup')).toBe('menu')
    await act(async () => downloadButton().click())
    expect(menuItems().map((b) => b.textContent)).toEqual(['Download document', 'Download certificate'])
    expect(run).not.toHaveBeenCalled()
  })

  it('draws a glyph before each item, marks the button open, and the menu takes its own look (LB-926 look, Hitansh 24 Nov)', async () => {
    await open(DOCUMENT)
    await act(async () => downloadButton().click())
    expect(menuItems().map((b) => !!b.querySelector('.ic svg'))).toEqual([true, true])
    expect(downloadButton().getAttribute('aria-expanded')).toBe('true')
    const menu = document.querySelector<HTMLElement>('[role="menu"]')!
    expect(menu.classList.contains('rqp-dl-menu')).toBe(true)
    // its own width, not stretched to the button's: a spanning menu sets an inline width
    expect(menu.style.width).toBe('')
  })

  it('Download certificate asks for what: "certificate" and saves it under the name the server gives', async () => {
    await open(DOCUMENT)
    await act(async () => downloadButton().click())
    await act(async () => menuItems().find((b) => b.textContent === 'Download certificate')!.click())
    expect(run).toHaveBeenCalledTimes(1)
    expect(run.mock.calls[0]![0]).toMatchObject({ op: 'one', documentId: 'd1', what: 'certificate' })
    expect(saveFromUrl).toHaveBeenCalledWith('https://files/cert', 'Birch Labs DPA – Certificate of completion.pdf')
    expect(toastFn).toHaveBeenCalledWith('Downloading Birch Labs DPA – Certificate of completion.pdf')
    // the menu closes once an item is picked
    expect(menuItems()).toHaveLength(0)
  })

  it('Download document is the same call as today: no `what`', async () => {
    await open(DOCUMENT)
    await act(async () => downloadButton().click())
    await act(async () => menuItems().find((b) => b.textContent === 'Download document')!.click())
    expect(run).toHaveBeenCalledTimes(1)
    expect(run.mock.calls[0]![0]).not.toHaveProperty('what')
    expect(saveFromUrl).toHaveBeenCalledWith('https://files/doc', 'Birch Labs DPA.pdf')
  })

  it('a refused certificate says the server\'s reason, saves nothing, and reads the document again', async () => {
    downloadAnswer = () => ({ ok: false, forbidden: false, deleted: false, error: 'This document has no certificate of completion.' })
    await open(DOCUMENT)
    await act(async () => downloadButton().click())
    await act(async () => menuItems().find((b) => b.textContent === 'Download certificate')!.click())
    expect(toastError).toHaveBeenCalledWith('This document has no certificate of completion.')
    expect(saveFromUrl).not.toHaveBeenCalled()
    expect(refetch).toHaveBeenCalled()
  })

  it('a Viewer and an Editor both get the menu: anyone who can open the document may download its certificate', async () => {
    for (const who of [
      { access: 'viewer', canEdit: false },
      { access: 'editor', canEdit: true },
    ]) {
      await open({ ...DOCUMENT, ...who })
      await act(async () => downloadButton().click())
      expect(menuItems().map((b) => b.textContent)).toContain('Download certificate')
      await act(async () => downloadButton().click())
    }
  })

  it('Escape, or a click outside, closes the menu and downloads nothing; Escape does not leave the page', async () => {
    await open(DOCUMENT)
    await act(async () => downloadButton().click())
    expect(downloadButton().getAttribute('aria-expanded')).toBe('true')
    await act(async () => {
      document.activeElement?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    })
    expect(menuItems()).toHaveLength(0)
    expect(downloadButton().getAttribute('aria-expanded')).toBe('false')
    // still on the document: the page's own Escape (back to the list) did not fire
    expect(downloadButton()).toBeTruthy()

    await act(async () => downloadButton().click())
    expect(menuItems()).toHaveLength(2)
    await act(async () => {
      document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }))
      document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
    })
    expect(menuItems()).toHaveLength(0)
    expect(run).not.toHaveBeenCalled()
    expect(saveFromUrl).not.toHaveBeenCalled()
  })
})

describe('a document with no certificate: Download downloads at once (download-without-a-certificate-is-direct)', () => {
  it('an older Clavia document: one press saves the document, with no menu', async () => {
    await open({ ...DOCUMENT, hasCertificate: false })
    expect(downloadButton().hasAttribute('aria-haspopup')).toBe(false)
    await act(async () => downloadButton().click())
    expect(menuItems()).toHaveLength(0)
    expect(run).toHaveBeenCalledTimes(1)
    expect(run.mock.calls[0]![0]).not.toHaveProperty('what')
    expect(saveFromUrl).toHaveBeenCalledWith('https://files/doc', 'Birch Labs DPA.pdf')
  })

  it('an uploaded document: the same direct download', async () => {
    await open({ ...DOCUMENT, source: 'device-upload', sourceLabel: 'Device upload', hasCertificate: false })
    await act(async () => downloadButton().click())
    expect(menuItems()).toHaveLength(0)
    expect(saveFromUrl).toHaveBeenCalledWith('https://files/doc', 'Birch Labs DPA.pdf')
  })
})
