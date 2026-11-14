// LB-581: a file's look is read once per file and kept, so opening a document again does not
// fetch and draw the whole .docx again. The drawing itself needs a browser; here the fetch and
// the drawing are stood in for, and only what is fetched, when, is checked.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@/clavia/shared/docxFonts', () => ({ addWordFonts: () => undefined }))
vi.mock('@/clavia/shared/docxView/drawInPage', () => ({
  drawDocxInPage: vi.fn(async () => undefined),
  loadDocxWeighed: async (url: string) => {
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await (await res.blob()).arrayBuffer()
  },
}))
vi.mock('@/clavia/shared/docxBullets', () => ({ fixBulletStyles: () => undefined, markOf: () => undefined }))

const host = { setAttribute: () => undefined, style: {}, querySelectorAll: () => [], remove: () => undefined }

let fetched: string[]
let answer: (url: string) => { ok: boolean; status: number; blob: () => Promise<Blob> }

beforeEach(() => {
  vi.resetModules()
  fetched = []
  answer = () => ({ ok: true, status: 200, blob: async () => new Blob(['x']) })
  vi.stubGlobal('document', { createElement: () => host, body: { appendChild: () => undefined } })
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string) => {
      fetched.push(url)
      return answer(url)
    }),
  )
})

afterEach(() => vi.unstubAllGlobals())

const load = () => import('@/clavia/intake/docxRuns')

describe('docxLook', () => {
  it('reads a file once, however many times it is opened', async () => {
    const { docxLook, docxLookNow } = await load()
    expect(docxLookNow('a.docx')).toBeUndefined()
    const first = docxLook('a.docx')
    expect(docxLook('a.docx')).toBe(first)
    await first
    await docxLook('a.docx')
    expect(fetched).toEqual(['a.docx'])
    expect(docxLookNow('a.docx')).toEqual({ paras: [], tables: [] })
  })

  it('has nothing to give while the read is under way', async () => {
    const { docxLook, docxLookNow } = await load()
    const read = docxLook('a.docx')
    expect(docxLookNow('a.docx')).toBeUndefined()
    await read
    expect(docxLookNow('a.docx')).toBeDefined()
  })

  it('does not keep a read that failed: the next open reads again', async () => {
    const { docxLook, docxLookNow } = await load()
    answer = () => ({ ok: false, status: 500, blob: async () => new Blob() })
    await expect(docxLook('a.docx')).rejects.toThrow('HTTP 500')
    expect(docxLookNow('a.docx')).toBeUndefined()
    answer = () => ({ ok: true, status: 200, blob: async () => new Blob(['x']) })
    await docxLook('a.docx')
    expect(fetched).toEqual(['a.docx', 'a.docx'])
  })

  it('keeps the 20 files used last and lets the oldest go', async () => {
    const { docxLook } = await load()
    for (let i = 0; i < 20; i++) await docxLook(`f${i}.docx`)
    // f0 used again: f1 is now the one used longest ago
    await docxLook('f0.docx')
    await docxLook('f20.docx')
    fetched = []
    await docxLook('f0.docx')
    await docxLook('f1.docx')
    expect(fetched).toEqual(['f1.docx'])
  })
})
