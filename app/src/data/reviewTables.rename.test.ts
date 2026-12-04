// Renaming a table (LB-1955): the store keeps the later save when two people rename at once and
// shows it to the other live, and a name is kept to 100 characters with an empty name keeping the
// old one (legal-review-table.rename.r.two-saves-at-once-the-later-wins,
// legal-review-table.r.table-name-100-characters-empty-name).
// A column renamed to a name the table has, or to nothing, keeps its old name
// (legal-review-column.rename.r.a-taken-or-empty-name), and a rename renames every mention
// (legal-review-column.rename.r.renaming-renames-the-mention).
import { readFileSync } from 'node:fs'
import { beforeEach, describe, expect, it } from 'vitest'
import {
  addColumn,
  columnNameKey,
  editColumn,
  getReviewTable,
  listColumns,
  promptStored,
  promptText,
  renameReviewTable,
  resetReviewTables,
  setReviewTablesLatency,
  watchReviewTables,
} from './reviewTables'

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

describe('renaming a table (LB-1955)', () => {
  it('keeps the later save when two people rename at once, and shows it to the other live', async () => {
    const seen: string[] = []
    const off = watchReviewTables(() => {
      void getReviewTable('rt-supplier').then((t) => {
        if (t) seen.push(t.name)
      })
    })

    // Grace renames it, then Matt, a moment later, renames it again: no refusal.
    await expect(renameReviewTable('rt-supplier', 'Renewals 2026')).resolves.toBeTruthy()
    await expect(renameReviewTable('rt-supplier', 'Supplier renewals Q1')).resolves.toBeTruthy()
    off()

    // the later name stands for both
    expect((await getReviewTable('rt-supplier'))?.name).toBe('Supplier renewals Q1')
    // the store told the open screen on every change, so the other person sees it live
    expect(seen).toContain('Renewals 2026')
    expect(seen).toContain('Supplier renewals Q1')
  })

  it('keeps a name to at most 100 characters', async () => {
    const long = 'x'.repeat(140)
    const t = await renameReviewTable('rt-supplier', long)
    expect(t?.name).toHaveLength(100)
    expect((await getReviewTable('rt-supplier'))?.name).toHaveLength(100)
  })

  it('keeps the old name in place of an empty one', async () => {
    const before = (await getReviewTable('rt-supplier'))?.name
    await expect(renameReviewTable('rt-supplier', '   ')).resolves.toBe(null)
    expect((await getReviewTable('rt-supplier'))?.name).toBe(before)
  })

  it("cites the book's current rule id for the rename, not the old one", () => {
    const src = readFileSync(new URL('./reviewTables.ts', import.meta.url), 'utf8')
    expect(src).toContain('legal-review-table.r.table-name-100-characters-empty-name')
    expect(src).not.toMatch(/legal-review-table\.r\.table-name-100-characters(?![-\\w])/)
  })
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
