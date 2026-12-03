// The Create New Review Table page's own logic (LB-1987, screen.review-create-page). The store is sample
// data with no backend, so this is a unit test: which files the box takes, what a pick or a drop adds,
// when Send is on, the table's name and its sources — each against the book row that decides it.
import { describe, expect, it } from 'vitest'
import {
  FALLBACK_TABLE_NAME,
  REFUSED_FILE_WORDS,
  chipsAfterAdd,
  isAllowedFile,
  sendIsOn,
  sourcesOf,
  tableNameFor,
  type AskChip,
} from './createPageModel'

describe('what the Create page takes', () => {
  it('takes PDF, DOC and DOCX, either case', () => {
    expect(isAllowedFile('Brightline MSA.pdf')).toBe(true)
    expect(isAllowedFile('Supply agreement.DOC')).toBe(true)
    expect(isAllowedFile('NDA.docx')).toBe(true)
  })

  it('turns away anything else before upload', () => {
    expect(isAllowedFile('signed page.png')).toBe(false)
    expect(isAllowedFile('notes.txt')).toBe(false)
    expect(isAllowedFile('no-extension')).toBe(false)
  })

  it('says the book’s own words when it refuses', () => {
    expect(REFUSED_FILE_WORDS).toBe('Only PDF, DOC and DOCX files can be added.')
  })
})

describe('a pick or a drop onto the ask box', () => {
  it('adds every PDF, DOC and DOCX as one chip each', () => {
    const { kept, refused } = chipsAfterAdd([], [
      { name: 'Brightline MSA.pdf', source: 'computer' },
      { name: 'Halden supply agreement.docx', source: 'computer' },
    ])
    expect(kept.map((c) => c.name)).toEqual(['Brightline MSA.pdf', 'Halden supply agreement.docx'])
    expect(refused).toBe(0)
  })

  it('refuses a file that is not PDF, DOC or DOCX, and adds the rest of the same drop', () => {
    const { kept, refused } = chipsAfterAdd([], [
      { name: 'Brightline MSA.pdf', source: 'computer' },
      { name: 'a png of a signed page.png', source: 'computer' },
    ])
    expect(kept.map((c) => c.name)).toEqual(['Brightline MSA.pdf'])
    expect(refused).toBe(1)
  })

  it('leaves out a file already on the page', () => {
    const have: AskChip[] = [{ name: 'Brightline MSA.pdf', source: 'computer' }]
    const { kept } = chipsAfterAdd(have, [{ name: 'Brightline MSA.pdf', source: 'computer' }])
    expect(kept).toEqual([])
  })
})

describe('Send on the Create page', () => {
  it('is off with no text and no chip, and with spaces only', () => {
    expect(sendIsOn('', [])).toBe(false)
    expect(sendIsOn('   ', [])).toBe(false)
  })

  it('is on with words, and on with a chip alone', () => {
    expect(sendIsOn('find the notice period', [])).toBe(true)
    expect(sendIsOn('', [{ name: 'Brightline MSA.pdf', source: 'computer' }])).toBe(true)
  })
})

describe('the table a Send makes', () => {
  it('is named by the template chip when there is one', () => {
    expect(tableNameFor('', [{ name: 'Supplier contracts', source: 'template' }])).toBe('Supplier contracts')
  })

  it('is named by the person’s words when there is no template', () => {
    expect(tableNameFor('supplier MSAs renewing next year', [{ name: 'Brightline MSA.pdf', source: 'computer' }])).toBe(
      'supplier MSAs renewing next year',
    )
  })

  it('keeps the person’s words as typed, up to the book’s 100 characters', () => {
    const words = 's'.repeat(101)
    expect(tableNameFor(words, [])).toBe('s'.repeat(100))
    expect(tableNameFor('find the notice period', [])).toBe('find the notice period')
  })

  it('falls back to the first chip, then to the page’s own heading', () => {
    expect(tableNameFor('', [{ name: 'Brightline MSA.pdf', source: 'computer' }])).toBe('Brightline MSA.pdf')
    expect(tableNameFor('', [])).toBe(FALLBACK_TABLE_NAME)
  })

  it('lists every way the documents came in, in the order first used', () => {
    expect(
      sourcesOf([
        { name: 'a.pdf', source: 'computer' },
        { name: 'b.pdf', source: 'repository' },
        { name: 'c.pdf', source: 'computer' },
      ]),
    ).toEqual(['Uploaded', 'Repository'])
    expect(sourcesOf([{ name: 'Supplier contracts', source: 'template' }])).toEqual([])
  })
})
