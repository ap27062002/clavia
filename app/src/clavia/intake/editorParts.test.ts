// The editor's parts load on first use (./editorParts). Review of PR #478 (2026-11-13): drawn
// through React.lazy, the editor's first render came a tick late, after the page's effects had
// read its element (useSelectionComment reads pageRef once), so selecting words to comment did
// nothing on the first document of a session with the switch on. Once loaded, a part now draws
// at once, with no Suspense in between; the request page loads the parts as it opens.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'

vi.mock('./documentEditing', () => ({ DOCUMENT_EDITING: true }))
vi.mock('./LiveDocEditor', () => ({ default: (p: { artifactId: string }) => createElement('div', { 'data-editor': p.artifactId }) }))
vi.mock('./SnapshotView', () => ({ default: () => createElement('div', { 'data-snapshot': '' }) }))
vi.mock('@/clavia/shared/DocxPreview', () => ({ DocxPreview: () => createElement('div', { 'data-docx': '' }) }))

describe('the editor parts, once loaded, draw in the same render', () => {
  it('says the document is opening before the load, and draws the editor itself at once after it', async () => {
    const parts = await import('./editorParts')
    const draw = () => renderToStaticMarkup(createElement(parts.LiveDocEditor, { artifactId: 'a1', documentId: 'd1' } as never))
    // before: the words the document panel says while it opens (LB-571), not an empty place
    expect(draw()).toContain('Opening the document…')
    await parts.preloadEditorParts()
    // after: no Suspense in between, so the element exists when the page's effects run
    expect(draw()).toBe('<div data-editor="a1"></div>')
    expect(renderToStaticMarkup(createElement(parts.SnapshotView, {} as never))).toBe('<div data-snapshot=""></div>')
    expect(renderToStaticMarkup(createElement(parts.DocxPreview, {} as never))).toBe('<div data-docx=""></div>')
  })

  it('loads each part once, however often it is asked', async () => {
    const parts = await import('./editorParts')
    const a = parts.preloadEditorParts()
    const b = parts.preloadEditorParts()
    await Promise.all([a, b])
    expect(parts.editorPartsLoaded()).toBe(true)
  })
})

describe('with the switch off nothing is fetched', () => {
  it('preloading does nothing', async () => {
    vi.resetModules()
    vi.doMock('./documentEditing', () => ({ DOCUMENT_EDITING: false }))
    const parts = await import('./editorParts')
    await parts.preloadEditorParts()
    expect(parts.editorPartsLoaded()).toBe(false)
    vi.doUnmock('./documentEditing')
  })
})

// Re-check of PR #478 (2026-11-13): when the documents were read before the editor's chunk landed,
// the page armed its comment selection while the editor's element did not exist yet, and never
// armed it again. The page now waits for `useEditorPartsReady` before arming it, so the selection
// is armed once, after the editor is on the page. A chunk that lands late is tested here.
describe('a late editor chunk: the page is told when the parts land', () => {
  it('reports not ready until the delayed chunk lands, then tells every listener', async () => {
    vi.resetModules()
    let land: () => void = () => undefined
    const late = new Promise<void>((r) => (land = r))
    vi.doMock('./documentEditing', () => ({ DOCUMENT_EDITING: true }))
    vi.doMock('./LiveDocEditor', async () => {
      await late
      return { default: () => createElement('div', { 'data-editor': '' }) }
    })
    const parts = await import('./editorParts')
    const told = vi.fn()
    const stop = parts.subscribeEditorParts(told)
    const loading = parts.preloadEditorParts()
    await Promise.resolve()
    expect(parts.editorPartsReady()).toBe(false)
    expect(told).not.toHaveBeenCalled()
    land()
    await loading
    expect(parts.editorPartsReady()).toBe(true)
    expect(told).toHaveBeenCalled()
    stop()
    vi.doUnmock('./LiveDocEditor')
    vi.doUnmock('./documentEditing')
  })

  it('with the switch off, the page never waits', async () => {
    vi.resetModules()
    vi.doMock('./documentEditing', () => ({ DOCUMENT_EDITING: false }))
    const parts = await import('./editorParts')
    expect(parts.editorPartsReady()).toBe(true)
    vi.doUnmock('./documentEditing')
  })
})
