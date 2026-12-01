// LB-1678: Add From's Repository in the template flows. A picked document is copied up as the composer's Repository add
// does (Copy To Chat, its answer shaped as backend/docs/features/chat-input/ledger-repo.json), keeps its Repository id,
// and goes with the first message as an attachment the runtime context names by that id; one deleted before Continue is
// left out, with why.
import { describe, expect, it } from 'vitest'
import { keptAfterCheck, repositoryFilesOf, type PickedFile } from '@/clavia/templates/chat/repositoryFiles'
import { firstMessageOf, runtimeContextOf } from '@/clavia/templates/chat/serverChat'
import { copyFailedNote, parseCopy } from '@/data/repositoryPicker'

const ANSWER = {
  success: true,
  files: [
    { id: 'e_copy1', name: 'Northwind MSA (signed).pdf', url: '/api/file/asset/download/e_copy1', sourceType: 'URL', mimeType: 'application/pdf', size: 5851, docId: 'e_doc1' },
    { id: 'e_copy2', name: 'Orchard MSA.docx', url: '/api/file/asset/download/e_copy2', sourceType: 'URL', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', size: 10, docId: 'e_doc2' },
  ],
  failed: [{ docId: 'e_doc3', reason: 'NOT_FOUND', message: '' }],
}

describe('the Repository documents picked (LB-1678)', () => {
  it('Copy To Chat keeps each copy’s Repository id, in order', () => {
    expect(parseCopy(ANSWER).docIds).toEqual(['e_doc1', 'e_doc2'])
  })

  it('each copy is listed by its name, from the Repository, with its id and the attachment it goes as', () => {
    const files = repositoryFilesOf(parseCopy(ANSWER))
    expect(files.map((f) => [f.name, f.source, f.repositoryId])).toEqual([
      ['Northwind MSA (signed).pdf', 'repository', 'e_doc1'],
      ['Orchard MSA.docx', 'repository', 'e_doc2'],
    ])
    expect(files[0]!.attachment).toEqual({
      id: 'e_copy1',
      name: 'Northwind MSA (signed).pdf',
      url: '/api/file/asset/download/e_copy1',
      source: '/api/file/asset/download/e_copy1',
      sourceType: 'URL',
      fileType: 'pdf',
      size: 5851,
      type: 'FILE',
      mimeType: 'application/pdf',
    })
  })

  it('a copy the answer names no document for is not listed', () => {
    expect(repositoryFilesOf({ files: parseCopy(ANSWER).files, docIds: ['e_doc1', ''] })).toHaveLength(1)
  })
})

describe('Continue leaves out a Repository contract deleted meanwhile, with why', () => {
  const computer: PickedFile = { name: 'Acme NDA.pdf', source: 'computer', file: new File(['x'], 'Acme NDA.pdf') }
  const [northwind, orchard] = repositoryFilesOf(parseCopy(ANSWER))

  it('keeps the computer’s files and the documents still there; the gone one is said', () => {
    const { kept, failed } = keptAfterCheck([computer, northwind!, orchard!], new Map([['e_doc2', 'NOT_FOUND']]))
    expect(kept.map((f) => f.name)).toEqual(['Acme NDA.pdf', 'Northwind MSA (signed).pdf'])
    expect(copyFailedNote(failed)).toBe('1 document could not be added: no longer in the Repository.')
  })

  it('a document no longer shared is left out too', () => {
    const { failed } = keptAfterCheck([northwind!], new Map([['e_doc1', 'NOT_ALLOWED']]))
    expect(copyFailedNote(failed)).toBe('1 document could not be added: not shared with you.')
  })

  it('nothing gone keeps everything', () => {
    expect(keptAfterCheck([computer, northwind!], new Map()).kept).toHaveLength(2)
  })
})

describe('the first message with Repository contracts', () => {
  const computer: PickedFile = { name: 'Acme NDA.pdf', source: 'computer', file: new File(['x'], 'Acme NDA.pdf', { type: 'application/pdf' }) }
  const [northwind] = repositoryFilesOf(parseCopy(ANSWER))

  it('Extract: the computer’s files go up, the Repository copy goes as it is, named by its id', () => {
    const first = firstMessageOf('extract', [computer, { ...northwind!, label: 'Renamed' }], 'Build templates from these 2 signed contracts.')
    expect(first.text).toBe('Build templates from these 2 signed contracts.')
    expect(first.files!.map((f) => f.name)).toEqual(['Acme_NDA.pdf'])
    // an Extract rename changes nothing (legal-template.start-extracting.r.renaming-a-file-changes-nothing)
    expect(first.attachments!.map((a) => a.name)).toEqual(['Northwind MSA (signed).pdf'])
    expect(first.repository).toEqual([{ name: 'Northwind MSA (signed).pdf', repositoryId: 'e_doc1' }])
    expect(runtimeContextOf({ flow: 'extract' }, first)).toEqual({ templateChat: 'extract', repositoryFiles: [{ name: 'Northwind MSA (signed).pdf', repositoryId: 'e_doc1' }] })
  })

  it('Upload: a renamed Repository document goes under its new name (legal-template.start-uploading.r.a-renamed-file-names-its-template)', () => {
    const first = firstMessageOf('upload', [{ ...northwind!, label: 'Master Services' }], 'Turn this into a template.')
    expect(first.files).toBeUndefined()
    expect(first.attachments!.map((a) => [a.name, a.source])).toEqual([['Master_Services.pdf', '/api/file/asset/download/e_copy1']])
    expect(first.repository).toEqual([{ name: 'Master_Services.pdf', repositoryId: 'e_doc1' }])
  })

  it('no Repository document: the context names only the flow', () => {
    const first = firstMessageOf('describe', [computer], 'Draft a template from Acme NDA.pdf.')
    expect(first.attachments).toBeUndefined()
    expect(runtimeContextOf({ flow: 'describe' }, first)).toEqual({ templateChat: 'describe' })
  })
})
