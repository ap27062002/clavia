// The which-ones answer of a table's chat (LB-1854, legal-review-chat.answer-which-ones): the count
// is read from the table's own cells, and the reply says what the book's rules and texts say.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  answerChatCard,
  answerInChat,
  chatViewFilter,
  clearChatViewFilter,
  listChatTurns,
  listRows,
  resetReviewTables,
  setAnswer,
  setReviewTablesLatency,
  whichOnesAnswer,
  whichOnesFor,
} from './reviewTables'

const NORTHWIND = 'rt-northwind'
const SUPPLIER = 'rt-supplier'
const GOVERNING_LAW = 'col-7'

const bodyOf = (answer: { body: unknown[][] } | undefined) =>
  (answer?.body ?? [])
    .map((p) => (p as { text?: string; value?: string }[]).map((s) => (typeof s === 'string' ? s : `${s.text}${s.value ? ` · ${s.value}` : ''}`)).join(''))
    .join(' ')

const said = async (tableId: string, text: string) => bodyOf((await answerInChat(tableId, text))?.answer)

const chipsOf = (answer: { body: unknown[][] } | undefined) =>
  (answer?.body ?? []).flat().filter((s) => typeof s !== 'string' && 'rowId' in (s as object))

/** The table's six rows, each given the same answer, so a value question matches more than 5. */
const seedSixGoverningLawAnswers = async () => {
  const rows = await listRows(NORTHWIND)
  for (const row of rows) await setAnswer(NORTHWIND, row.id, GOVERNING_LAW, 'England and Wales')
  return rows
}

const lastClaviaTurn = async (tableId: string) => {
  const turns = await listChatTurns(tableId)
  for (let i = turns.length - 1; i >= 0; i -= 1) if (turns[i]?.answer) return turns[i]!.answer
  return undefined
}

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

describe('a which-ones question is counted from the cells', () => {
  it('counts a Yes / No column by option, the option asked about first', async () => {
    const q = whichOnesFor(NORTHWIND, 'which ones have No for Assignment?')
    expect(q?.kind).toBe('option')
    expect(q?.column.name).toBe('Assignment needs consent')
    expect(q?.hits).toHaveLength(1)

    expect(await said(NORTHWIND, 'which ones have No for Assignment?')).toBe('1 of the 6: No. Yes: 2.')
  })

  it('counts a Multi-select column by option, the option asked about first', async () => {
    // Change of control is the sample's Multi-select column, holding Notice only
    const q = whichOnesFor(NORTHWIND, 'which ones have Notice only for Change of control?')
    expect(q?.kind).toBe('option')
    expect(q?.column.name).toBe('Change of control')
    expect(q?.hits).toHaveLength(1)

    expect(await said(NORTHWIND, 'which ones have Notice only for Change of control?')).toBe('1 of the 6: Notice only.')
  })

  it('counts a Single select column by option, the option asked about first', async () => {
    // Our side is a Single select column whose answers are Buyer
    const q = whichOnesFor(NORTHWIND, 'which ones have Buyer for Our side?')
    expect(q?.kind).toBe('option')
    expect(q?.column.name).toBe('Our side')
    expect(q?.hits).toHaveLength(3)

    expect(await said(NORTHWIND, 'which ones have Buyer for Our side?')).toBe('3 of the 6: Buyer.')
  })

  it('lists 5 or fewer value matches as These N, a chip each carrying its value', async () => {
    const q = whichOnesFor(SUPPLIER, 'which ones have 60 days in Notice period?')
    expect(q?.kind).toBe('value')
    expect(q?.hits).toHaveLength(1)

    const reply = await answerInChat(SUPPLIER, 'which ones have 60 days in Notice period?')
    expect(bodyOf(reply?.answer)).toContain('These 1:')
    expect(chipsOf(reply?.answer)).toHaveLength(1)
    expect(chipsOf(reply?.answer).every((c) => (c as { value?: string }).value === '60 days')).toBe(true)
    expect(reply?.answer.card).toBeUndefined()
  })

  it('says None of the M documents has a <Column> that is <value>, and filters nothing', async () => {
    expect(await said(SUPPLIER, 'which ones have 120 days in Notice period?')).toBe(
      'None of the 1 documents has a Notice period that is 120 days.',
    )
    expect(chatViewFilter(SUPPLIER)).toBe(null)
  })

  it('counts a column’s answers across the table: up to 3 commonest, the Not found count, the rest', async () => {
    const reply = await said(NORTHWIND, 'what are the Liability caps?')
    expect(reply).toContain('Liability cap across 6 documents: 100% of annual fees in 1, 150% of annual fees in 1, Per MSA in 1.')
    expect(reply).toContain('Not found in 3.')
  })

  it('counts presence: how many have an answer, and the rest counted as not mentioning it', async () => {
    const reply = await said(SUPPLIER, 'which documents have a Notice period?')
    expect(reply).toContain('1 of the 1 documents have an answer for Notice period:')
    expect(reply).toContain('The other 0 don’t mention it.')
  })

  it('leaves an amount given as a rule in words out, and says so with chips', async () => {
    const q = whichOnesFor(NORTHWIND, 'which have a Liability cap over $1m?')
    expect(q?.kind).toBe('amount')
    expect(q?.hits).toHaveLength(0)
    // 100% of annual fees, 150% of annual fees and Per MSA are rules in words, so all three are left out
    expect(q?.leftOut).toHaveLength(3)

    const reply = await answerInChat(NORTHWIND, 'which have a Liability cap over $1m?')
    expect(bodyOf(reply?.answer)).toContain('3 give the liability cap as a rule in words, so I left them out:')
    expect(chipsOf(reply?.answer)).toHaveLength(3)
  })

  it('compares an amount as a number in the same unit', async () => {
    const q = whichOnesFor(SUPPLIER, 'which have more than 30 days notice?')
    expect(q?.kind).toBe('amount')
    expect(q?.hits.map((h) => h.value)).toEqual(['60 days'])
  })

  it('more than five: the count, then the card with Filter the table recommended', async () => {
    await seedSixGoverningLawAnswers()
    const reply = await answerInChat(NORTHWIND, 'which ones have England and Wales in Governing law?')
    expect(bodyOf(reply?.answer)).toBe('Governing law is England and Wales for 6 of the 6 documents.')
    expect(reply?.answer.card?.question).toBe('List them here, or filter the table?')
    expect(reply?.answer.card?.options).toEqual([
      { label: 'List them' },
      { label: 'Filter the table', recommended: true },
    ])
  })

  it('List them numbers them with their values; Filter the table filters the asker’s view with Show all', async () => {
    const rows = await seedSixGoverningLawAnswers()

    // List them
    const listing = await answerInChat(NORTHWIND, 'which ones have England and Wales in Governing law?')
    await answerChatCard(NORTHWIND, listing!.answer.card!, 0)
    expect(bodyOf(await lastClaviaTurn(NORTHWIND))).toContain('These 6:')
    expect(chatViewFilter(NORTHWIND)).toBe(null)

    // Filter the table: the asker's own view, with Show all and Undo
    const filtering = await answerInChat(NORTHWIND, 'which ones have England and Wales in Governing law?')
    const done = await answerChatCard(NORTHWIND, filtering!.answer.card!, 1)
    expect(done?.kind).toBe('filter')
    const filter = chatViewFilter(NORTHWIND)
    expect([...filter!.rowIds].sort()).toEqual(rows.map((r) => r.id).sort())
    expect(filter?.total).toBe(6)
    expect(bodyOf(await lastClaviaTurn(NORTHWIND))).toBe('Filtered the table to the 6. Show all 6')
    const showAll = (await lastClaviaTurn(NORTHWIND))!.body.flat().find((s) => typeof s !== 'string' && (s as { showAll?: boolean }).showAll)
    expect(showAll && typeof showAll !== 'string' ? (showAll as { text: string }).text : '').toBe('Show all 6')

    // Show all clears it
    expect(await clearChatViewFilter(NORTHWIND)).toBe(true)
    expect(chatViewFilter(NORTHWIND)).toBe(null)
  })

  it('answers nothing when the words name no column of the table', async () => {
    expect(whichOnesFor(NORTHWIND, 'hello there')).toBe(null)
    expect(whichOnesFor('nope', 'which ones are Buyer?')).toBe(null)
    expect(whichOnesAnswer(NORTHWIND, 'hello there')).toBe(null)
  })

  it('still answers a fixed sample question from the sample', async () => {
    expect(await said(NORTHWIND, 'Sync the 3 new documents')).toContain('Syncing 3 new documents now.')
  })
})
