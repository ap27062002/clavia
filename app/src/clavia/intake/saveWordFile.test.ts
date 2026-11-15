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

import { saveWordFile } from './requestDocuments'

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
