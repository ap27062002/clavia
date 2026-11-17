// @vitest-environment happy-dom
// LB-876: an id that never named a document ("/repository/not-a-real-id") is a different page
// from one that really was deleted — a different title, a different line, never the same
// "This document was deleted" wording for both (legal-repository-document.r.*).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { TooltipProvider } from '@/components/ui/tooltip'
import type { RepositoryGetAnswer, RepositoryRead } from '@/data/repository'

const ANSWERS: Record<string, RepositoryGetAnswer> = {
  'not-a-real-id': { fields: [], deleted: false, notFound: true, message: 'Document not found.' },
  gone: { fields: [], deleted: true, notFound: false, message: 'This document was deleted.' },
}

vi.mock('@/data/repository', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/data/repository')>()
  const read = <T,>(data?: T): RepositoryRead<T> => ({ available: true, loading: false, forbidden: false, data, refetch: () => undefined })
  return {
    ...actual,
    useRepositoryDocument: (id: string | undefined) => read(id ? ANSWERS[id] : undefined),
    useRepositoryUpdate: () => ({ save: async () => ({ ok: true as const }), saving: false }),
    useRepositoryDownload: () => ({ run: async () => ({ ok: false as const, forbidden: false, deleted: false, error: '' }) }),
    useRepositorySwitcher: () => read({ rows: [], hasMore: false }),
  }
})
vi.mock('@/components/FileViewer', () => ({ FileViewer: () => null }))
vi.mock('sonner', () => ({ toast: { error: () => undefined, success: () => undefined } }))

const { default: RepositoryDocumentPage } = await import('./RepositoryDocumentPage')

let root: Root
let host: HTMLElement
async function renderAt(path: string) {
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
  await act(async () => {
    root.render(
      createElement(
        TooltipProvider,
        null,
        createElement(
          MemoryRouter,
          { initialEntries: [path] },
          createElement(Routes, null, createElement(Route, { path: '/repository/:documentId', element: createElement(RepositoryDocumentPage) })),
        ),
      ),
    )
  })
}
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('an id that never named a document reads differently from one that was deleted', () => {
  it('shows "Document not found", never "This document was deleted"', async () => {
    await renderAt('/repository/not-a-real-id')
    const title = host.querySelector('.cv-empty-t')!
    const line = host.querySelector('.cv-empty-s')!
    expect(title.textContent).toBe('Document not found')
    expect(line.textContent).toBe('Check the link, or go back to the Repository.')
    // item 2 of the ticket: the title and the line say different things, never the same sentence twice
    expect(title.textContent).not.toBe(line.textContent)
    expect(host.textContent).not.toContain('This document was deleted')
  })

  it('a document that really was deleted still says so', async () => {
    await renderAt('/repository/gone')
    expect(host.querySelector('.cv-empty-t')!.textContent).toBe('This document was deleted')
    expect(host.textContent).not.toContain('Document not found')
  })

  it('a deleted document says it once, never as both the title and the line under it', async () => {
    await renderAt('/repository/gone')
    expect(host.querySelector('.cv-empty-s')).toBeNull()
    expect(host.textContent!.split('This document was deleted').length - 1).toBe(1)
  })
})
