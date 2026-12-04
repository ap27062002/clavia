// The sample store's add-from-the-Repository path (app/src/data/reviewTables.ts), against the book row that
// decides it: legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out — a ticked
// document the Repository no longer holds is refused, the others are added, and the count of those left out
// comes back with the add so the screen can say it.
import { beforeEach, describe, expect, it } from 'vitest'
import { addRowsFromRepository, listDocuments, listRows, resetReviewTables, setReviewTablesLatency } from './reviewTables'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

describe('addRowsFromRepository (LB-1825)', () => {
  it('adds every ticked document and leaves none out when the Repository still holds them all', async () => {
    const before = (await listRows('rt-northwind')).length
    const out = await addRowsFromRepository('rt-northwind', ['repo-5', 'repo-6'])
    expect(out).toEqual({ added: 2, leftOut: 0 })
    expect((await listRows('rt-northwind')).length).toBe(before + 2)
  })

  it('leaves out a ticked document the Repository no longer holds, adds the others, and counts it', async () => {
    const before = (await listRows('rt-northwind')).length
    const out = await addRowsFromRepository('rt-northwind', ['repo-5', 'repo-gone', 'repo-6'])
    expect(out).toEqual({ added: 2, leftOut: 1 })
    const rows = await listRows('rt-northwind')
    expect(rows.length).toBe(before + 2)
    // the two that were there became rows, named as the Repository names them; the gone one made none
    const docs = await listDocuments('rt-northwind')
    const names = docs.filter((d) => rows.some((r) => r.documentId === d.id)).map((d) => d.name)
    expect(names).toContain('Calder — Mutual NDA.pdf')
    expect(names).toContain('Vantage — Licence agreement.docx')
  })

  it('counts every ticked document that is gone, and adds nothing when none is left', async () => {
    const before = (await listRows('rt-northwind')).length
    const out = await addRowsFromRepository('rt-northwind', ['repo-a', 'repo-b'])
    expect(out).toEqual({ added: 0, leftOut: 2 })
    expect((await listRows('rt-northwind')).length).toBe(before)
  })

  it('leaves out nothing and adds nothing for an add with nothing ticked', async () => {
    const before = (await listRows('rt-northwind')).length
    expect(await addRowsFromRepository('rt-northwind', [])).toEqual({ added: 0, leftOut: 0 })
    expect((await listRows('rt-northwind')).length).toBe(before)
  })
})
