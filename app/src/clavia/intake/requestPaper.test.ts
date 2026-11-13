// The four asks the form can make, and the one the old guess got wrong.
//
// Each failure here is a request routed to the wrong person rather than a broken screen:
// `paper` picks the pipeline and feeds the routing conditions, and nothing downstream can
// tell a decided value from a guessed one.
import { describe, expect, it } from 'vitest'
import { papersNotAdded, paperOf } from './requestPaper'

describe('paperOf', () => {
  it('is ours when only our templates were picked', () => {
    expect(paperOf({ templates: 1, theirFiles: 0 })).toBe('ours')
    expect(paperOf({ templates: 3, theirFiles: 0 })).toBe('ours')
  })

  it('is theirs when only their files came in', () => {
    expect(paperOf({ templates: 0, theirFiles: 1 })).toBe('theirs')
    expect(paperOf({ templates: 0, theirFiles: 2 })).toBe('theirs')
  })

  it('is theirs when both, and does not drop the template', () => {
    // the ask LB-189 was filed for: the old guess said theirs for the right reason by
    // accident, and said it the same way whether or not a template was chosen
    expect(paperOf({ templates: 1, theirFiles: 1 })).toBe('theirs')
    expect(paperOf({ templates: 2, theirFiles: 3 })).toBe('theirs')
  })

  it('is undefined when neither, rather than claiming our paper', () => {
    // `files.length ? 'theirs' : 'ours'` returned 'ours' here, for a request that starts
    // from nothing at all. Undefined drops the key and lets Create Request read the type.
    expect(paperOf({ templates: 0, theirFiles: 0 })).toBeUndefined()
  })

  it('never answers outside the pair the object declares', () => {
    const asks = [0, 1, 2].flatMap((templates) => [0, 1, 2].map((theirFiles) => ({ templates, theirFiles })))
    for (const ask of asks) {
      const paper = paperOf(ask)
      expect(paper === undefined || paper === 'ours' || paper === 'theirs').toBe(true)
    }
  })
})

// LB-561: the submit run adds the asker's papers (task:request-form-sends-its-papers-with-the-submit)
describe('papersNotAdded', () => {
  const sent = [{ name: 'Mutual NDA' }, { name: 'Northwind Paper.docx' }]
  it('names each paper the submit could not add, with its reason', () => {
    expect(papersNotAdded(sent, [{ name: 'Mutual NDA', documentId: 'e_1' }, { name: 'Northwind Paper.docx', error: 'it has no text' }])).toEqual([
      'Northwind Paper.docx: it has no text',
    ])
  })
  it('is empty when every paper went', () => {
    expect(papersNotAdded(sent, [{ documentId: 'e_1' }, { documentId: 'e_2' }])).toEqual([])
  })
  it('names a paper the answer left out', () => {
    expect(papersNotAdded(sent, [{ documentId: 'e_1' }])).toEqual(['Northwind Paper.docx: could not be added'])
  })
  it('is null when the run took no papers (a server from before)', () => {
    expect(papersNotAdded(sent, undefined)).toBeNull()
  })
})
