// LB-837 (review of PR #643): Download gives the same Word file as the pane and Open in Word. A
// comparison whose differences are tracked changes in its own doc (`docMarks`) is made from that doc
// (Legal Document | Word Comments op write); when that make fails, the stored comparison is saved,
// saying so, as the pane falls back to it. Without docMarks a comparison is its stored copy, as before.
// Rows: legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file,
// legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file.
import { beforeEach, describe, expect, it, vi } from 'vitest'
import type { IntakeDocument } from '@/clavia/data/intake'
import type { LiveVersion } from './requestDocuments'

const toast = vi.hoisted(() => ({ loading: vi.fn(() => 't'), success: vi.fn(), dismiss: vi.fn(), error: vi.fn(), info: vi.fn() }))
vi.mock('sonner', () => ({ toast }))
const saveFromUrl = vi.hoisted(() => vi.fn(async (_url: string, name: string) => name))
vi.mock('@/lib/saveFile', () => ({ saveFromUrl, saveBlob: vi.fn(), safeFileName: (s: string, f: string) => s || f }))

import { downloadName, extensionOf, saveWordFile, SIGNED_DOWNLOAD_FAILED } from './requestDocuments'

const ver = (over: Partial<LiveVersion> = {}): LiveVersion => ({ name: 'v2', by: 'x', when: '', n: 2, position: 2, file: 'MSA — v1 vs v2.docx', url: '/api/file/stored', cmp: true, artifactId: 'cmp-doc', ...over })
const docOf = (v: LiveVersion): IntakeDocument => ({ id: 'DOC-1', title: 'MSA', artifactId: 'art', versions: [{ name: 'v1', by: 'x', when: '', n: 1 }, v] }) as IntakeDocument

describe('LB-837: Download of a comparison', () => {
  beforeEach(() => vi.clearAllMocks())

  it('with docMarks: made from its doc by Word Comments op write, the file the pane and Word show', async () => {
    const v = ver({ docMarks: true })
    const writeWordFile = vi.fn(async () => ({ ok: true as const, url: '/api/file/made' }))
    const storedCopy = vi.fn(async () => undefined)
    await saveWordFile(docOf(v), v, { writeWordFile, storedCopy })
    expect(writeWordFile).toHaveBeenCalledWith({ documentId: 'DOC-1', version: 2 })
    expect(saveFromUrl).toHaveBeenCalledWith('/api/file/made', 'MSA v2.docx')
    expect(storedCopy).not.toHaveBeenCalled()
  })

  it('without docMarks: its stored copy, as before', async () => {
    const v = ver()
    const writeWordFile = vi.fn()
    const storedCopy = vi.fn(async () => undefined)
    await saveWordFile(docOf(v), v, { writeWordFile, storedCopy })
    expect(writeWordFile).not.toHaveBeenCalled()
    expect(storedCopy).toHaveBeenCalledWith(expect.anything(), v)
  })

  it('docMarks but no doc behind it: its stored copy', async () => {
    const v = ver({ docMarks: true, artifactId: undefined })
    const d = { ...docOf(v), artifactId: undefined }
    const writeWordFile = vi.fn()
    const storedCopy = vi.fn(async () => undefined)
    await saveWordFile(d, v, { writeWordFile, storedCopy })
    expect(writeWordFile).not.toHaveBeenCalled()
    expect(storedCopy).toHaveBeenCalled()
  })

  it('the make fails or throws: the stored comparison, and a line saying so', async () => {
    const v = ver({ docMarks: true })
    const storedCopy = vi.fn(async () => undefined)
    await saveWordFile(docOf(v), v, { writeWordFile: vi.fn(async () => ({ ok: false as const, error: 'Export timed out.' })), storedCopy })
    await saveWordFile(docOf(v), v, { writeWordFile: vi.fn(async () => Promise.reject(new Error('network'))), storedCopy })
    expect(storedCopy).toHaveBeenCalledTimes(2)
    expect(toast.info).toHaveBeenCalledWith('The comparison couldn’t be made as Word shows it (Export timed out), so here is the comparison as saved.')
    expect(toast.error).not.toHaveBeenCalled()
  })

  it('an ordinary version that fails to make still says the error, with no stored fallback', async () => {
    const v = ver({ cmp: undefined, file: 'MSA.docx' })
    const storedCopy = vi.fn(async () => undefined)
    await saveWordFile(docOf(v), v, { writeWordFile: vi.fn(async () => ({ ok: false as const, error: 'No.' })), storedCopy })
    expect(storedCopy).not.toHaveBeenCalled()
    expect(toast.error).toHaveBeenCalledWith('No.')
  })
})

// LB-862: a signed copy is the stored PDF. Word Comments `write` answers its link and `file`
// (application/pdf), so Download saves it as a .pdf, not as `<title> v<n>.docx`, and says nothing
// about making a Word file; a Word version is named as before.
describe('LB-862: Download names the file by what came back', () => {
  beforeEach(() => vi.clearAllMocks())
  const signedDoc = (): IntakeDocument =>
    ({ id: 'DOC-1', title: 'Mutual NDA', signing: 'signed', versions: [{ name: 'v1', by: 'x', when: '', n: 1, file: 'Mutual NDA.docx' }, { name: 'v2', by: 'x', when: '', n: 2, position: 2, file: 'Mutual NDA - signed.pdf', url: '/api/file/x' }] }) as IntakeDocument
  const pdf = { name: 'Mutual NDA - signed.pdf', mimeType: 'application/pdf', fileFormat: 'pdf', size: 1200, source: 's', sourceType: 'CLOUD_STORAGE' }

  it('the name: the document’s own and the number on screen, with the extension of the file that came back', () => {
    const d = signedDoc()
    expect(downloadName(d, 2, { file: pdf })).toBe('Mutual NDA v2.pdf')
    expect(downloadName(d, 2, { file: { mimeType: 'application/pdf' } })).toBe('Mutual NDA v2.pdf')
    expect(downloadName(d, 2, { file: { name: 'signed', fileFormat: 'PDF' } })).toBe('Mutual NDA v2.pdf')
    expect(downloadName(d, 1)).toBe('Mutual NDA v1.docx')
    expect(downloadName(d, 1, { file: { name: 'x.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' } })).toBe('Mutual NDA v1.docx')
    expect(downloadName(d, 3, { comparison: true })).toBe('Mutual NDA v3.docx')
  })

  it('a signed copy: saved from the answered link as a .pdf, with no “Making the Word file…”', async () => {
    const d = signedDoc()
    const writeWordFile = vi.fn(async () => ({ ok: true as const, url: '/api/file/download/__UNIFY_ENCR_x', threads: 0, error: '', file: pdf }))
    await saveWordFile(d, d.versions[1] as LiveVersion, { writeWordFile, storedCopy: vi.fn() })
    expect(writeWordFile).toHaveBeenCalledWith({ documentId: 'DOC-1', version: 2 })
    expect(saveFromUrl).toHaveBeenCalledWith('/api/file/download/__UNIFY_ENCR_x', 'Mutual NDA v2.pdf')
    expect(toast.loading).not.toHaveBeenCalled()
    expect(toast.success).toHaveBeenCalledWith('“Mutual NDA v2.pdf” is downloading', undefined)
  })

  it('a signed copy with no stored source: skipped, saved as stored, as before', async () => {
    const d = signedDoc()
    const storedCopy = vi.fn(async () => undefined)
    await saveWordFile(d, d.versions[1] as LiveVersion, { writeWordFile: vi.fn(async () => ({ ok: true as const, skipped: 'signed' })), storedCopy })
    expect(storedCopy).toHaveBeenCalled()
    expect(toast.loading).not.toHaveBeenCalled()
  })

  it('a Word draft under it: made and named .docx, under “Making the Word file…”', async () => {
    const d = signedDoc()
    const writeWordFile = vi.fn(async () => ({ ok: true as const, url: '/api/file/made' }))
    await saveWordFile(d, d.versions[0] as LiveVersion, { writeWordFile, storedCopy: vi.fn() })
    expect(saveFromUrl).toHaveBeenCalledWith('/api/file/made', 'Mutual NDA v1.docx')
    expect(toast.loading).toHaveBeenCalledWith('Making the Word file…')
    expect(toast.success).toHaveBeenCalledWith('“Mutual NDA v1.docx” is downloading', { id: 't' })
  })
})

// LB-862 review: the extension comes from the file's type first, and from its name only when the
// name ends in a document's own extension; the signed copy is only the version the signed card shows.
describe('LB-862 review: extensionOf', () => {
  it('the type first: mimeType, then fileFormat', () => {
    expect(extensionOf({ name: 'MSA.v2', mimeType: 'application/pdf' })).toBe('.pdf')
    expect(extensionOf({ name: 'x.pdf', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' })).toBe('.docx')
    expect(extensionOf({ mimeType: 'application/msword' })).toBe('.doc')
    expect(extensionOf({ fileFormat: 'PDF' })).toBe('.pdf')
    expect(extensionOf({ fileFormat: '.docx' })).toBe('.docx')
  })
  it('the name only when it ends in a known document extension, never “.v2” or “.inc”', () => {
    expect(extensionOf({ name: 'Mutual NDA - signed.PDF' })).toBe('.pdf')
    expect(extensionOf({ name: 'MSA.v2' })).toBe('.docx')
    expect(extensionOf({ name: 'Acme.inc' })).toBe('.docx')
    expect(extensionOf({ name: 'Acme.inc', mimeType: 'application/octet-stream', fileFormat: 'bin' })).toBe('.docx')
    expect(extensionOf(undefined)).toBe('.docx')
  })
})

describe('LB-862 review: only the signed card’s version is the signed copy', () => {
  beforeEach(() => vi.clearAllMocks())
  const pdfVersion = { name: 'v1', by: 'x', when: '', n: 1, position: 1, file: 'Scan.pdf', url: '/api/file/scan' }

  it('an unsigned PDF version is made as any version is, under “Making the Word file…”', async () => {
    const d = { id: 'DOC-2', title: 'Scan', versions: [pdfVersion] } as IntakeDocument
    await saveWordFile(d, d.versions[0] as LiveVersion, { writeWordFile: vi.fn(async () => ({ ok: true as const, url: '/api/file/made' })), storedCopy: vi.fn() })
    expect(toast.loading).toHaveBeenCalledWith('Making the Word file…')
  })

  it('a PDF draft under a signed document is not the signed copy either', async () => {
    const d = { id: 'DOC-3', title: 'NDA', signing: 'signed', versions: [pdfVersion, { name: 'v2', by: 'x', when: '', n: 2, position: 2, file: 'NDA - signed.pdf' }] } as IntakeDocument
    const writeWordFile = vi.fn(async () => ({ ok: false as const, error: 'No.' }))
    await saveWordFile(d, d.versions[0] as LiveVersion, { writeWordFile, storedCopy: vi.fn() })
    expect(toast.loading).toHaveBeenCalled()
    expect(toast.error).toHaveBeenCalledWith('No.')
  })

  it('a signed copy that fails says so in its own words, not the Word file’s', async () => {
    const d = { id: 'DOC-3', title: 'NDA', signing: 'signed', versions: [pdfVersion, { name: 'v2', by: 'x', when: '', n: 2, position: 2, file: 'NDA - signed.pdf' }] } as IntakeDocument
    const signedCopy = d.versions[1] as LiveVersion
    await saveWordFile(d, signedCopy, { writeWordFile: vi.fn(async () => ({ ok: false as const, error: 'Could not make the Word file.' })), storedCopy: vi.fn() })
    expect(toast.error).toHaveBeenLastCalledWith(SIGNED_DOWNLOAD_FAILED)
    await saveWordFile(d, signedCopy, { writeWordFile: vi.fn(async () => Promise.reject(new Error('502'))), storedCopy: vi.fn() })
    expect(toast.error).toHaveBeenLastCalledWith('Could not download the signed PDF.')
    expect(toast.loading).not.toHaveBeenCalled()
  })
})
