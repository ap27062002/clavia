// @vitest-environment happy-dom
// LB-1193: a paste or a drop that would take the live doc over the 4 MB limit never lands, the
// document is left as it was, and the page says so
// (dec.2026-11-29.a-paste-over-the-limit-is-refused). Before the fix the page added the copied
// words with no size check at all, so the paste landed and was saved. The review of the first fix
// found two things, both covered here: the page must measure what a save sends (its blocks'
// markdown, never the page's plain words) and must not count words the paste replaces anyway.
import { describe, expect, it } from 'vitest'
import {
  MAX_LIVE_DOC_BYTES,
  PASTE_OVER_LIMIT,
  pageDocBytes,
  pasteWouldPassLimit,
  statusAfterPasteRefusal,
} from '@/clavia/intake/LiveDocEditor'

describe('pasteWouldPassLimit: the size a paste adds to the document', () => {
  it('lets a paste through while the document stays under the limit', () => {
    expect(pasteWouldPassLimit(0, 'a short clause')).toBe(false)
    expect(pasteWouldPassLimit(MAX_LIVE_DOC_BYTES - 1, 'x')).toBe(false)
  })
  it('stops a paste that would take the document over the limit', () => {
    expect(pasteWouldPassLimit(MAX_LIVE_DOC_BYTES, 'x')).toBe(true)
    expect(pasteWouldPassLimit(MAX_LIVE_DOC_BYTES - 1, 'xx')).toBe(true)
    expect(pasteWouldPassLimit(0, 'x'.repeat(MAX_LIVE_DOC_BYTES + 1))).toBe(true)
  })
  it('counts the bytes of the words, not their characters', () => {
    // an accented letter is 2 bytes, so the same paste that fits as characters does not fit as bytes
    expect(pasteWouldPassLimit(MAX_LIVE_DOC_BYTES - 1, 'é')).toBe(true)
    expect(pasteWouldPassLimit(MAX_LIVE_DOC_BYTES - 2, 'é')).toBe(false)
  })
  it('an empty paste adds nothing', () => {
    expect(pasteWouldPassLimit(MAX_LIVE_DOC_BYTES, '')).toBe(false)
  })
  it('counts what the paste replaces first, so a paste over a large selection is not refused', () => {
    // the words the paste lands on are deleted before it is inserted: only what it adds counts
    expect(pasteWouldPassLimit(MAX_LIVE_DOC_BYTES, 'x', 10)).toBe(false)
    expect(pasteWouldPassLimit(MAX_LIVE_DOC_BYTES + 20, 'x', 100)).toBe(false)
    // still over the limit once what it replaces is taken off
    expect(pasteWouldPassLimit(MAX_LIVE_DOC_BYTES, 'x'.repeat(50), 10)).toBe(true)
  })
  it('says the words of the refusal the ticket names', () => {
    expect(PASTE_OVER_LIMIT).toBe('That paste would take the document over the 4 MB limit, so nothing was added.')
  })
})

describe('pageDocBytes: the size a save sends', () => {
  it("counts the blocks' markdown, not the page's plain words", () => {
    const root = document.createElement('div')
    root.innerHTML = '<p>Hello <b>world</b></p><p>Second</p>'
    const md = new TextEncoder().encode('Hello **world**').length + new TextEncoder().encode('Second').length
    expect(pageDocBytes(root)).toBe(md)
    // the plain words are smaller, so measuring them would let a paste the service refuses land
    expect(pageDocBytes(root)).toBeGreaterThan(new TextEncoder().encode(root.textContent ?? '').length)
  })
  it('an empty page is 0 bytes', () => {
    expect(pageDocBytes(document.createElement('div'))).toBe(0)
  })
  it('refuses a paste the page\u2019s plain words alone would have let land', () => {
    // every '*' is escaped in the markdown a save sends, so this page is over the limit by its
    // markdown while its plain words are under it: the plain measure (pageBytes, pre-review) let
    // the paste land and the save then took the lost path (the review of LB-1193's first fix)
    const root = document.createElement('div')
    root.innerHTML = `<p>${'*'.repeat(MAX_LIVE_DOC_BYTES / 2 + 1)}</p>`
    const plain = new TextEncoder().encode(root.textContent ?? '').length
    expect(plain + 1).toBeLessThanOrEqual(MAX_LIVE_DOC_BYTES)
    expect(pasteWouldPassLimit(pageDocBytes(root), 'x')).toBe(true)
  })
})

describe('statusAfterPasteRefusal: what a refused paste leaves on the page', () => {
  it('shows the refusal when nothing else is on the page', () => {
    expect(statusAfterPasteRefusal({ k: 'idle' })).toEqual({ k: 'refused', why: PASTE_OVER_LIMIT })
    expect(statusAfterPasteRefusal({ k: 'saved' })).toEqual({ k: 'refused', why: PASTE_OVER_LIMIT })
  })
  it('keeps a clash the reader has not settled, with Use theirs and Keep mine', () => {
    const clash = { k: 'conflict', ids: ['p1'] } as const
    expect(statusAfterPasteRefusal(clash)).toBe(clash)
  })
})
