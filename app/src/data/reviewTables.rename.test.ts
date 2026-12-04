// A column renamed to a name the table has, or to nothing, keeps its old name
// (legal-review-column.rename.r.a-taken-or-empty-name), and a rename renames every mention
// (legal-review-column.rename.r.renaming-renames-the-mention).
import { beforeEach, describe, expect, it } from 'vitest'
import {
  addColumn,
  columnNameKey,
  editColumn,
  listColumns,
  promptStored,
  promptText,
  resetReviewTables,
  setReviewTablesLatency,
} from './reviewTables'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

const byName = async (tableId: string, name: string) =>
  (await listColumns(tableId)).find((c) => c.name === name)!

describe('a taken or empty name keeps the old one (LB-1845)', () => {
  it('refuses a name another column of the table already has, and keeps the old name', async () => {
    const law = await byName('rt-northwind', 'Governing law')
    const returned = await editColumn('rt-northwind', law.id, { name: 'Renewal date' })
    expect(returned?.name).toBe('Governing law')
    // the refusal carries the words to show, so a caller can tell it from a save
    // (legal-review-column.add.t.name-taken)
    expect(returned?.nameRefusal).toBe('Renewal date is already a column in this table. Give this one another name.')
    expect((await listColumns('rt-northwind')).find((c) => c.id === law.id)?.name).toBe('Governing law')
  })

  it('compares names without capitals and without spaces at either end, doubled spaces inside as one', async () => {
    const law = await byName('rt-northwind', 'Governing law')
    await editColumn('rt-northwind', law.id, { name: '  renewal   DATE ' })
    expect((await listColumns('rt-northwind')).find((c) => c.id === law.id)?.name).toBe('Governing law')
  })

  it('keeps the old name when the new name is empty, and saves the rest of the change', async () => {
    const law = await byName('rt-northwind', 'Governing law')
    const saved = await editColumn('rt-northwind', law.id, { name: '   ', question: 'Which law governs it?' })
    expect(saved?.name).toBe('Governing law')
    expect(saved?.question).toBe('Which law governs it?')
  })

  it('renames to a free name, and the name a column had is free again', async () => {
    const law = await byName('rt-northwind', 'Governing law')
    const saved = await editColumn('rt-northwind', law.id, { name: 'Law' })
    expect(saved?.name).toBe('Law')
    const other = await addColumn('rt-northwind', 'Governing law', 'Which law governs this agreement?', 'text')
    expect(other?.name).toBe('Governing law')
  })

  it('does not mistake the column itself for a column with its name', async () => {
    const law = await byName('rt-northwind', 'Governing law')
    const saved = await editColumn('rt-northwind', law.id, { name: 'Governing law' })
    expect(saved?.name).toBe('Governing law')
  })

  it('compares names with one key', () => {
    expect(columnNameKey('  Governing   LAW ')).toBe('governing law')
  })
})

describe('a mention is drawn by its column (LB-1845)', () => {
  it('shows the renamed column in every prompt that mentions it, at once', async () => {
    const columns = await listColumns('rt-northwind')
    const renewal = columns.find((c) => c.name === 'Renewal date')!
    const notice = columns.find((c) => c.name === 'Auto-renewal')!
    await editColumn('rt-northwind', notice.id, {
      question: `The last day to give notice: @${renewal.id} minus 30 days.`,
    })
    await editColumn('rt-northwind', renewal.id, { name: 'End date' })
    const after = await listColumns('rt-northwind')
    const prompt = after.find((c) => c.id === notice.id)!.question
    expect(promptText(prompt, after)).toBe('The last day to give notice: @End date minus 30 days.')
    // the prompt still holds the column, not its words
    expect(prompt).toContain(`@${renewal.id}`)
  })

  it('stores a shown mention back as the column it names', async () => {
    const columns = await listColumns('rt-northwind')
    const renewal = columns.find((c) => c.name === 'Renewal date')!
    expect(promptStored('@Renewal date minus 30 days', columns)).toBe(`@${renewal.id} minus 30 days`)
    expect(promptStored('Renewal date minus 30 days', columns)).toBe('Renewal date minus 30 days')
  })
})
