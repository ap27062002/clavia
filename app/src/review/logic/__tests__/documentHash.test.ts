import { afterEach, describe, expect, it, vi } from 'vitest'

import { UNTITLED_DOCUMENT, documentTitleFromUrl, openDocument } from '@/word/office'

import { documentIdentity, sha256Hex, webAddress } from '../documentHash'

const URL = 'https://acme.sharepoint.com/sites/legal/Shared%20Documents/Acme%20MSA%20v3.docx?web=1#top'

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("the open document's title", () => {
  it('is the file name at the end of its url, unescaped, query and fragment left off', () => {
    expect(documentTitleFromUrl(URL)).toBe('Acme MSA v3.docx')
    expect(documentTitleFromUrl('C:\\Users\\ana\\Documents\\NDA.docx')).toBe('NDA.docx')
    expect(documentTitleFromUrl('https://x.test/files/100%.docx')).toBe('100%.docx')
  })

  it('is "Untitled document" with no url', () => {
    expect(documentTitleFromUrl(undefined)).toBe(UNTITLED_DOCUMENT)
    expect(documentTitleFromUrl('  ')).toBe(UNTITLED_DOCUMENT)
  })

  it("is read from Office's own url, and is untitled outside Word", () => {
    expect(openDocument()).toEqual({ title: UNTITLED_DOCUMENT })
    vi.stubGlobal('Office', { context: { document: { url: URL } } })
    expect(openDocument()).toEqual({ url: URL, title: 'Acme MSA v3.docx' })
    vi.stubGlobal('Office', { context: { document: { url: '' } } })
    expect(openDocument()).toEqual({ title: UNTITLED_DOCUMENT })
  })
})

describe("the open document's hash", () => {
  it('is SHA-256 in hex', async () => {
    await expect(sha256Hex('abc')).resolves.toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
  })

  // one review row per document: a re-run after edits must find the same row
  it('names the document by its url, so editing the text between runs keeps the same review', async () => {
    const before = await documentIdentity('Version one.', { url: URL, title: 'Acme MSA v3.docx' })
    const after = await documentIdentity('Version two, edited.', { url: URL, title: 'Acme MSA v3.docx' })
    expect(after.document_hash).toBe(before.document_hash)
    expect(before).toEqual({ document_title: 'Acme MSA v3.docx', document_url: URL, document_hash: await sha256Hex(URL) })
  })

  it('names a document with no url by its text', async () => {
    await expect(documentIdentity('Mutual NDA.', {})).resolves.toEqual({
      document_title: UNTITLED_DOCUMENT,
      document_url: '',
      document_hash: await sha256Hex('Mutual NDA.'),
    })
  })
})

describe('the url the review automation is sent', () => {
  it('escapes the spaces Word on the web leaves in a SharePoint path', () => {
    expect(webAddress('https://acme.sharepoint.com/sites/legal/Shared Documents/Mutual NDA.docx')).toBe(
      'https://acme.sharepoint.com/sites/legal/Shared%20Documents/Mutual%20NDA.docx',
    )
    expect(webAddress(URL)).toBe(URL)
  })

  it("leaves out desktop Word's local paths, and anything else that is not a web address", () => {
    expect(webAddress('/Users/ana/Documents/NDA.docx')).toBe('')
    expect(webAddress('C:\\Users\\ana\\Documents\\NDA.docx')).toBe('')
    expect(webAddress('file:///Users/ana/NDA.docx')).toBe('')
    expect(webAddress('')).toBe('')
  })

  it('leaves out a url longer than the automation takes', () => {
    expect(webAddress(`https://x.test/${'a'.repeat(2048)}`)).toBe('')
  })

  it('keeps the hash of the url as Office gave it, so earlier reviews of the document are still found', async () => {
    const spaced = 'https://acme.sharepoint.com/sites/legal/Shared Documents/Mutual NDA.docx'
    await expect(documentIdentity('text', { url: spaced, title: 'Mutual NDA.docx' })).resolves.toEqual({
      document_title: 'Mutual NDA.docx',
      document_url: 'https://acme.sharepoint.com/sites/legal/Shared%20Documents/Mutual%20NDA.docx',
      document_hash: await sha256Hex(spaced),
    })
    const local = await documentIdentity('text', { url: '/Users/ana/NDA.docx', title: 'NDA.docx' })
    expect(local.document_url).toBe('')
    expect(local.document_hash).toBe(await sha256Hex('/Users/ana/NDA.docx'))
  })

  it('cuts a title to the 500 characters the automation takes', async () => {
    const long = await documentIdentity('text', { title: 'x'.repeat(600) })
    expect(long.document_title).toHaveLength(500)
  })
})
