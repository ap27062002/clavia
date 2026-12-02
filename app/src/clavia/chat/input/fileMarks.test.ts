// The file-type marks (fileMarks.ts): which mark a file shows, as the prototype's FTname picks it,
// with a real upload's type settling what a name cannot.
import { describe, expect, it } from 'vitest'
import { fileMarkKind, fileMarkSvg, lineMarkSvg } from './fileMarks'

describe('fileMarkKind by name', () => {
  it.each([
    ['Brief.pdf', 'pdf'],
    ['NDA.docx', 'doc'],
    ['old.DOC', 'doc'],
    ['memo.rtf', 'doc'],
    ['fees.xlsx', 'sheet'],
    ['fees.xls', 'sheet'],
    ['rows.csv', 'csv'],
    ['deck.pptx', 'pres'],
    ['deck.key', 'pres'],
    ['bundle.zip', 'zip'],
    ['bundle.rar', 'zip'],
    ['scan.PNG', 'img'],
    ['photo.jpeg', 'img'],
    ['notes.md', 'md'],
    ['notes.txt', 'txt'],
    ['data.json', 'json'],
    ['thread.eml', 'mail'],
    ['thread.msg', 'mail'],
    ['call.mp4', 'video'],
    ['call.mov', 'video'],
  ])('%s is %s', (name, kind) => {
    expect(fileMarkKind(name)).toBe(kind)
  })

  it('an extension nobody knows is the generic page', () => {
    expect(fileMarkKind('drawing.dwg')).toBe('gen')
  })

  it('a name with no extension is a document, as the prototype', () => {
    expect(fileMarkKind('Brightwell renewal')).toBe('doc')
    expect(fileMarkKind('')).toBe('doc')
  })
})

describe('fileMarkKind by type', () => {
  it('the extension wins over the type', () => {
    expect(fileMarkKind('fees.xlsx', 'application/pdf')).toBe('sheet')
  })

  it.each([
    ['application/pdf', 'pdf'],
    ['image/heic', 'img'],
    ['video/webm', 'video'],
    ['text/csv', 'csv'],
    ['text/markdown', 'md'],
    ['application/json', 'json'],
    ['message/rfc822', 'mail'],
    ['application/x-zip-compressed', 'zip'],
    ['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'sheet'],
    ['application/vnd.ms-powerpoint', 'pres'],
    ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'doc'],
    ['text/plain; charset=utf-8', 'txt'],
  ])('a name the table cannot place, of type %s, is %s', (mime, kind) => {
    expect(fileMarkKind('upload', mime)).toBe(kind)
    expect(fileMarkKind('photo.heic', mime)).toBe(kind)
  })

  it('a type nobody knows leaves the name to decide', () => {
    expect(fileMarkKind('upload', 'application/octet-stream')).toBe('doc')
    expect(fileMarkKind('x.dwg', 'application/octet-stream')).toBe('gen')
  })
})

describe('fileMarkSvg', () => {
  it('draws at the size asked, on the prototype 52 grid', () => {
    const s = fileMarkSvg('pdf', 18, 'a')
    expect(s).toMatch(/^<svg width="18" height="18" viewBox="0 0 52 52"/)
    expect(s).toContain('aria-hidden="true"')
  })

  it('carries its own gradients, renamed by the uid, so two marks never share one', () => {
    for (const kind of ['pdf', 'doc', 'sheet', 'img', 'zip', 'mail', 'gen'] as const) {
      const a = fileMarkSvg(kind, 18, 'a')
      const b = fileMarkSvg(kind, 18, 'b')
      const ids = [...a.matchAll(/id="([^"]+)"/g)].map((m) => m[1])
      expect(ids.length).toBeGreaterThan(0)
      expect(ids.every((id) => id.startsWith('fta_'))).toBe(true)
      // every url(#…) and href="#…" points at an id inside this same drawing
      const refs = [...a.matchAll(/(?:url\(#|href="#)([^)"]+)/g)].map((m) => m[1])
      expect(refs.every((r) => ids.includes(r))).toBe(true)
      expect(b).not.toContain('fta_')
      expect(a).not.toMatch(/[#"]ft_/)
    }
  })

  it("makes React's useId safe for url(#…)", () => {
    expect(fileMarkSvg('pdf', 18, ':r1:')).toContain('id="ft_r1__')
  })
})

describe('lineMarkSvg', () => {
  it('draws the folder, Deep research, Web search and skill marks in currentColor', () => {
    for (const k of ['folder', 'deep', 'web', 'skill'] as const) {
      const s = lineMarkSvg(k, 14)
      expect(s).toMatch(/^<svg width="14" height="14" viewBox="0 0 24 24"/)
      expect(s).toContain('stroke="currentColor"')
      expect(s).toContain('stroke-width="1.5"')
    }
  })
})
