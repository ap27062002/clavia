// The sample store's rules for a preview column (app/src/data/reviewTables.ts), each against the book
// row that decides it (LB-1884):
//   - legal-review-column.preview.r.reads-only-the-first-5-in-the-current-order: Preview adds the column
//     tagged Preview and reads the first 5 rows of the order the screen passes in;
//   - legal-review-column.preview.r.a-table-of-5-rows-or-fewer-is-read-whole: a table of 5 rows or fewer
//     is read whole;
//   - legal-review-column.preview.r.preview-only-from-add-column-and-add-columns: a column added from the
//     chat, a suggestion or the first request is never tagged Preview;
//   - legal-review-column.add.r.*: the card's Add checks hold for Preview too.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  COLUMN_LIMIT,
  PREVIEW_SIZE,
  addColumn,
  applyChatChange,
  columnRefusal,
  listAnswers,
  listColumns,
  listRows,
  resetReviewTables,
  setReviewTablesLatency,
} from './reviewTables'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

const answersOf = async (tableId: string, columnId: string) =>
  (await listAnswers(tableId)).filter((a) => a.columnId === columnId)

describe('a column previewed on the first 5 documents (LB-1884)', () => {
  it('tags the column Preview and reads only the first 5 rows of the order given', async () => {
    const rows = await listRows('rt-northwind')
    expect(rows.length).toBeGreaterThan(PREVIEW_SIZE)
    // the order the screen passes in is the table's own: take them reversed, so a wrong order shows
    const order = rows.map((r) => r.id).reverse()
    const column = await addColumn('rt-northwind', 'Cap amount', 'What is the cap amount?', 'currency', {
      preview: true,
      rowIds: order,
    })
    expect(column!.preview).toBe(true)
    const answers = await answersOf('rt-northwind', column!.id)
    expect(answers.map((a) => a.rowId)).toEqual(order.slice(0, PREVIEW_SIZE))
  })

  it('reads a table of 5 rows or fewer whole', async () => {
    const rows = await listRows('rt-ndas')
    expect(rows.length).toBeLessThanOrEqual(PREVIEW_SIZE)
    const column = await addColumn('rt-ndas', 'Breach notice', 'How much notice?', 'text', {
      preview: true,
      rowIds: rows.map((r) => r.id),
    })
    expect(await answersOf('rt-ndas', column!.id)).toHaveLength(rows.length)
  })

  it('leaves a column added from the chat untagged, so it is never read on 5', async () => {
    // applyChatChange is the chat's own write; it never passes a preview
    await applyChatChange('rt-northwind', { kind: 'add-column', name: 'Termination for convenience', question: 'Can either side end it early?' })
    const added = (await listColumns('rt-northwind')).find((c) => c.name === 'Termination for convenience')!
    expect(added.preview).toBeUndefined()
    // no preview read of 5 rows was made for it
    expect(await answersOf('rt-northwind', added.id)).toHaveLength(0)
  })
})

describe('the card\u2019s Add checks hold for Preview (LB-1884)', () => {
  it('refuses an empty prompt', () => {
    expect(columnRefusal('rt-northwind', 'Cap amount', '  ')).toBe('prompt-required')
  })

  it('refuses a name the table already has, whatever its capitals or spaces', async () => {
    const first = (await listColumns('rt-northwind'))[0]!
    expect(columnRefusal('rt-northwind', `  ${first.name.toUpperCase()}  `, 'A prompt')).toBe('name-taken')
    expect(columnRefusal('rt-northwind', 'Cap amount', 'A prompt')).toBeNull()
  })

  it('refuses a column over the 100-column limit, preview columns counted with the rest', async () => {
    const columns = await listColumns('rt-northwind')
    for (let i = columns.length; i < COLUMN_LIMIT; i += 1) {
      await addColumn('rt-northwind', `Filler ${i}`, `Question ${i}?`, 'text', { preview: true, rowIds: [] })
    }
    expect(columnRefusal('rt-northwind', 'One more', 'A prompt?')).toBe('column-limit')
  })
})
