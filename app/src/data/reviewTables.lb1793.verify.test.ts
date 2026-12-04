// The unit proofs of LB-1793's nine "in" asks (legal-review-chat.draft.r.*), as the verify step proves
// them when Browser needed is false. One describe block per ask, named by the ask's own words; the
// expected words are the book's own rows in prd/part-10-review-tables/legal-review-chat/draft.md.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  DRAFTS_ASK_FIRST_OVER,
  answerChatCard,
  answerInChat,
  draftOnHome,
  listChatTurns,
  listColumns,
  listHistory,
  listRows,
  resetReviewTables,
  reviewTablesStore,
  setAnswer,
  setReviewTablesLatency,
  verifyAnswer,
  writeDrafts,
} from './reviewTables'

const NORTHWIND = 'rt-northwind'
const SUPPLIER = 'rt-supplier'

const paragraphs = (r: Awaited<ReturnType<typeof answerInChat>>) => r?.answer.body.map((p) => p.join('')) ?? []
const claviaTurns = async (tableId: string) => (await listChatTurns(tableId)).filter((t) => t.who === 'clavia')
const allTurns = () => Object.values(reviewTablesStore().chatTurns).reduce((n, t) => n + t.length, 0)

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

describe('ask: a draft asked on Home is drafted from that counterparty’s document, with no table and no column', () => {
  // legal-review-chat.draft.r.draft-non-renewal-notice-kestrel-freight
  it('drafts Kestrel Freight’s notice from that contract and writes no table and no column', async () => {
    const cols = reviewTablesStore().columns.length
    const rows = reviewTablesStore().rows.length
    const tables = reviewTablesStore().tables.length
    const turns = allTurns()
    const answer = draftOnHome('Kestrel Freight', 'notice')
    const body = answer?.body.map((p) => p.join('')) ?? []
    expect(body[0]).toBe(
      'Here is a notice of non-renewal to Kestrel Freight, under clause 12.2. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it.',
    )
    expect(body[1]).toBe('Subject: Notice of non-renewal – Supplier Agreement')
    expect(body[3]).toContain('dated 1 Apr 2024')
    expect(body[3]).toContain('on 31 Mar 2027')
    expect(answer?.step).toBe('Read the documents: Kestrel Freight')
    expect(reviewTablesStore().columns.length).toBe(cols)
    expect(reviewTablesStore().rows.length).toBe(rows)
    expect(reviewTablesStore().tables.length).toBe(tables)
    expect(allTurns()).toBe(turns)
  })
})

describe('ask: beside a table, a draft reads the answers it needs from the counterparty’s row', () => {
  // legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal
  it('reads Renewal date and Notice period from the row for a notice', async () => {
    const reply = await answerInChat(NORTHWIND, 'Draft a non-renewal notice to Northwind')
    const body = paragraphs(reply)
    // row-1's Renewal date cell (30 Jun 2027, clause 2.1) fills the letter and the lead line's clause
    expect(body[0]).toContain('Here is a notice of non-renewal to Northwind, under clause 2.1.')
    expect(body[3]).toContain('on 30 Jun 2027')
  })

  it('reads the column for the term an email asks about', async () => {
    const reply = await answerInChat(NORTHWIND, 'write an email to Northwind about the liability cap')
    const body = paragraphs(reply)
    // the table's Liability cap column (col-4, 100% of annual fees, clause 14.4) answers the term
    expect(body[3]).toBe('On the liability cap: 100% of annual fees, under clause 14.4.')
  })
})

describe('ask: a draft never adds a column; an answer it lacks is read from the document, citing the clause', () => {
  // legal-review-chat.draft.r.table-chat-draft-reads-answers-needs
  it('reads the Renewal date from the document at its clause when the table has no such column', async () => {
    const before = await listColumns(SUPPLIER)
    const reply = await answerInChat(SUPPLIER, 'Draft a non-renewal notice to Halden Packaging')
    const body = paragraphs(reply).join('\n')
    expect(before.some((c) => c.name === 'Renewal date')).toBe(false)
    expect(body).toContain('I read renewal date from clause 5.1; it isn’t in the table, so nobody has verified it.')
    expect(body).toContain('on 1 Feb 2027')
    expect(await listColumns(SUPPLIER)).toEqual(before)
    expect(reply?.answer.card).toBeUndefined()
  })
})

describe('ask: a notice of non-renewal: the lead line, then the notice letter, with our own deadline left out', () => {
  // legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under
  it('gives the lead line, then the letter, and never our own notice deadline', async () => {
    const reply = await answerInChat(NORTHWIND, 'Draft a non-renewal notice to Northwind')
    const body = paragraphs(reply)
    expect(body[0]).toBe(
      'Here is a notice of non-renewal to Northwind, under clause 2.1. If you meant to confirm the renewal instead, say so and I’ll redraft it. Edit it before you send it.',
    )
    expect(body[1]).toBe('Subject: Notice of non-renewal – Share Purchase Agreement')
    expect(body[2]).toBe('Dear Northwind team,')
    expect(body[3]).toBe(
      'We refer to the Share Purchase Agreement between us and Northwind dated 4 Nov 2026. In accordance with clause 2.1, we give notice that we do not wish the agreement to renew at the end of the current term, on 30 Jun 2027.',
    )
    expect(body[4]).toBe('Please confirm that you have received this notice.')
    expect(body[5]).toBe('Kind regards, Roger Bennett')
    expect(body.join('\n')).not.toContain('1 Dec 2026')
  })
})

describe('ask: an email: the lead line, then Subject, greeting, the points with their clauses, a closing', () => {
  // legal-review-chat.draft.r.email-draft-counterparty-edit-before-send
  it('gives the lead line, then Subject, greeting, the point with its clause and a closing', async () => {
    const reply = await answerInChat(NORTHWIND, 'write an email to Northwind about the liability cap')
    const body = paragraphs(reply)
    expect(body[0]).toBe('Here is a draft to Northwind. Edit it before you send it.')
    expect(body[1]).toBe('Subject: Share Purchase Agreement – Liability cap')
    expect(body[2]).toBe('Dear Northwind team,')
    expect(body[3]).toContain('under clause 14.4')
    expect(body[4]).toBe('Please tell us if you would like anything else in it.')
    expect(body[5]).toBe('Kind regards, Roger Bennett')
    expect(reply?.answer.card).toBeUndefined()
  })
})

describe('ask: an answer drafted from that is not verified is said with its clause, one sentence each; nothing said when all are verified', () => {
  // legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says
  it('says the not-verified sentence once per unverified answer, with its clause', async () => {
    const reply = await answerInChat(NORTHWIND, 'Draft a non-renewal notice to Northwind')
    const body = paragraphs(reply).join('\n')
    expect(body).toContain('The renewal date isn’t verified yet; check clause 2.1 before you send it.')
    // the Notice period has no column at all: read from the document, and said so in our own words
    expect(body).toContain('I read notice period from clause 2.2; it isn’t in the table, so nobody has verified it.')
  })

  it('says nothing for an answer that is verified', async () => {
    await setAnswer(SUPPLIER, 'row-7', 'col-9', '60 days')
    const notice = await answerInChat(SUPPLIER, 'Draft a non-renewal notice to Halden Packaging')
    expect(paragraphs(notice).join('\n')).not.toContain('The notice period isn’t verified yet')
  })
})

describe('ask: a draft to several: one per counterparty up to 5; more than 5 asks first with Write N drafts / Cancel on the confirm card', () => {
  // legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due
  it('writes one draft per counterparty, with no card, when 5 or fewer are asked for', async () => {
    const four = ['Kestrel Freight', 'Brightline Hosting', 'Halden Packaging', 'Northwind']
    const before = (await claviaTurns(SUPPLIER)).length
    await writeDrafts(SUPPLIER, { kind: 'notice', counterparties: four, several: true })
    const after = await claviaTurns(SUPPLIER)
    expect(after.length - before).toBe(4)
    expect(after.some((t) => t.answer?.card)).toBe(false)
    expect(after[after.length - 1]?.answer?.body[0]?.join('')).toContain('Here is a notice of non-renewal to Northwind')
  })

  it('asks first, with Write N drafts and Cancel, when more than 5 are due', async () => {
    const reply = await answerInChat(SUPPLIER, 'a renewal reminder for the ones due in December')
    expect(DRAFTS_ASK_FIRST_OVER).toBe(5)
    expect(reply?.answer.card?.id).toBe('write-drafts')
    expect(reply?.answer.card?.question).toBe(
      'That’s 14 drafts. I’ll write them one per counterparty in this chat. Go ahead?',
    )
    expect(reply?.answer.card?.options).toEqual([
      { label: 'Write 14 drafts', recommended: true },
      { label: 'Cancel' },
    ])
    const carded = (await claviaTurns(SUPPLIER)).length
    await answerChatCard(SUPPLIER, reply!.answer.card!, 0)
    const after = await claviaTurns(SUPPLIER)
    expect(after.length - carded).toBe(14)
    expect(after[after.length - 1]?.answer?.body[0]?.join('')).toContain('Here is a notice of non-renewal to Birch Labs')
  })

  it('Cancel writes no draft and says so', async () => {
    const reply = await answerInChat(SUPPLIER, 'a renewal reminder for the ones due in December')
    const carded = (await claviaTurns(SUPPLIER)).length
    await answerChatCard(SUPPLIER, reply!.answer.card!, 1)
    const after = await claviaTurns(SUPPLIER)
    expect(after.length - carded).toBe(1)
    expect(after[after.length - 1]?.answer?.body[0]?.join('')).toBe('Cancelled. No drafts were written.')
  })
})

describe('ask: no counterparty named: Clavia asks which contract and writes no draft', () => {
  // legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example
  it('asks Which contract and writes no draft', async () => {
    const before = (await claviaTurns(NORTHWIND)).length
    const reply = await answerInChat(NORTHWIND, 'draft an email about the liability cap')
    expect(paragraphs(reply).join('')).toBe(
      'Which contract is this about? Name the counterparty, for example “Draft an email to Kestrel Freight about the liability cap”, and I’ll write it from that contract.',
    )
    expect(reply?.answer.card).toBeUndefined()
    expect((await claviaTurns(NORTHWIND)).length - before).toBe(1)
  })
})

describe('ask: nothing is sent; the reply is copied with part-1’s own message Copy', () => {
  // legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy
  it('sends nothing: no history row, no column and no row is written by a draft', async () => {
    const history = await listHistory(NORTHWIND)
    const columns = await listColumns(NORTHWIND)
    const rows = await listRows(NORTHWIND)
    const turns = allTurns()
    await answerInChat(NORTHWIND, 'Draft a non-renewal notice to Northwind')
    await answerInChat(NORTHWIND, 'write an email to Northwind about the liability cap')
    expect(await listHistory(NORTHWIND)).toEqual(history)
    expect(await listColumns(NORTHWIND)).toEqual(columns)
    expect(await listRows(NORTHWIND)).toEqual(rows)
    // the only thing written is Clavia's own reply turn in the chat that asked
    expect(allTurns() - turns).toBe(2)
  })
})
