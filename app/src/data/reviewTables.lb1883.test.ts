// The sample store's one-preview-column discard (LB-1883), against the book row that decides it
// (legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu): Delete column on a
// preview column's menu, or × on the column card after a preview, takes that one preview column out with
// its answers and comments, with no ask and no Undo, and leaves every other preview column as it is. A
// column that is no longer a preview is refused here and goes with removeColumn instead.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  addColumn,
  addComment,
  discardPreviewColumn,
  discardPreviewColumns,
  editColumn,
  listAnswers,
  listColumns,
  listComments,
  listRows,
  removeColumn,
  resetReviewTables,
  reviewTablesStore,
  setReviewTablesLatency,
} from './reviewTables'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

const previewColumn = async (name: string, question: string) => {
  const rows = await listRows('rt-northwind')
  return (await addColumn('rt-northwind', name, question, 'text', { preview: true, rowIds: rows.map((r) => r.id) }))!
}

describe('one preview column discarded (LB-1883)', () => {
  it('takes that column with its answers and comments, and leaves the other preview column alone', async () => {
    const cap = await previewColumn('Cap amount', 'What is the cap amount?')
    const law = await previewColumn('Governing law', 'Which law governs?')
    const capAnswers = await listAnswers('rt-northwind')
    expect(capAnswers.filter((a) => a.columnId === cap.id).length).toBeGreaterThan(0)
    await addComment('rt-northwind', capAnswers.find((a) => a.columnId === cap.id)!.rowId, cap.id, 'Worth checking')

    expect(await discardPreviewColumn('rt-northwind', cap.id)).toBe(true)
    const columns = await listColumns('rt-northwind')
    expect(columns.some((c) => c.id === cap.id)).toBe(false)
    expect(columns.some((c) => c.id === law.id)).toBe(true)
    expect((await listAnswers('rt-northwind')).some((a) => a.columnId === cap.id)).toBe(false)
    expect((await listComments('rt-northwind')).some((c) => c.columnId === cap.id)).toBe(false)
    // the other preview column keeps its own 5 answers
    expect((await listAnswers('rt-northwind')).filter((a) => a.columnId === law.id).length).toBeGreaterThan(0)
  })

  it('writes the table history line and offers nothing to put back', async () => {
    const cap = await previewColumn('Cap amount', 'What is the cap amount?')
    const before = reviewTablesStore().history.length
    expect(await discardPreviewColumn('rt-northwind', cap.id)).toBe(true)
    const written = reviewTablesStore().history.slice(before)
    expect(written).toHaveLength(1)
    expect(written[0]!.what).toBe('discarded a preview')
  })

  it('refuses a column that is no longer a preview, which goes with removeColumn instead', async () => {
    const columns = await listColumns('rt-northwind')
    const ordinary = columns[0]!
    expect(await discardPreviewColumn('rt-northwind', ordinary.id)).toBe(false)
    expect((await listColumns('rt-northwind')).some((c) => c.id === ordinary.id)).toBe(true)
    // removeColumn is the path for it: it returns what it took, for the Undo
    expect(await removeColumn('rt-northwind', ordinary.id)).not.toBeNull()
    expect((await listColumns('rt-northwind')).some((c) => c.id === ordinary.id)).toBe(false)
  })

  // legal-review-column.discard-preview~legal-review-column.l.mentions answers `clear`: a column whose
  // prompt mentions the discarded preview column keeps the words of the mention as plain text, as a
  // remove leaves it — never a raw @<column id> on the screen.
  it('turns a mention of the discarded preview column into its name as plain text', async () => {
    const cap = await previewColumn('Cap amount', 'What is the cap amount?')
    const law = await previewColumn('Governing law', 'Which law governs?')
    const mentioner = (await listColumns('rt-northwind')).find((c) => c.name === 'Auto-renewal')!
    await editColumn('rt-northwind', mentioner.id, { question: `Renews, and on @${cap.id}?` })

    expect(await discardPreviewColumn('rt-northwind', cap.id)).toBe(true)
    const after = await listColumns('rt-northwind')
    const kept = after.find((c) => c.id === mentioner.id)!
    expect(kept.question).not.toContain(`@${cap.id}`)
    expect(kept.question).toBe('Renews, and on Cap amount?')
    // the other preview column's own prompt is untouched
    expect(after.find((c) => c.id === law.id)!.question).toBe('Which law governs?')
  })

  it('turns a mention of any of them into plain text when Discard takes every preview column', async () => {
    const cap = await previewColumn('Cap amount', 'What is the cap amount?')
    const law = await previewColumn('Governing law', 'Which law governs?')
    const mentioner = (await listColumns('rt-northwind')).find((c) => c.name === 'Auto-renewal')!
    await editColumn('rt-northwind', mentioner.id, { question: `Renews, and on @${cap.id} or @${law.id}?` })

    expect(await discardPreviewColumns('rt-northwind')).toBe(2)
    const kept = (await listColumns('rt-northwind')).find((c) => c.id === mentioner.id)!
    expect(kept.question).toBe('Renews, and on Cap amount or Governing law?')
  })
})
