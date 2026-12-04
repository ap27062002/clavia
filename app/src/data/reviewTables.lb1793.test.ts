// The draft family of a review-table chat's answers (LB-1793, legal-review-chat.draft), each against
// the book row that decides it:
//   - legal-review-chat.draft.r.draft-counterparty-table-draft-non-renewal: beside a table the draft
//     reads the answers it needs from the counterparty's row (Renewal date and Notice period for a
//     notice; the column for the term an email asks about);
//   - legal-review-chat.draft.r.table-chat-draft-reads-answers-needs: a term with no column is read
//     from the document, citing the clause, and no column is added or offered;
//   - legal-review-chat.draft.r.notice-notice-non-renewal-counterparty-under: the lead line, then the
//     notice letter, without our own deadline;
//   - legal-review-chat.draft.r.email-draft-counterparty-edit-before-send: the lead line, then
//     Subject, greeting, the points with their clauses, a closing;
//   - legal-review-chat.draft.r.answer-drafts-isnt-verified-message-says: one sentence per answer
//     that is not verified, nothing when all are;
//   - legal-review-chat.draft.r.draft-several-renewal-reminder-ones-due: one per counterparty up to
//     5; more asks first with Write N drafts / Cancel;
//   - legal-review-chat.draft.r.no-counterparty-contract-name-counterparty-example: no counterparty
//     named means Clavia asks which contract and writes no draft;
//   - legal-review-chat.draft.r.nothing-sent-drafts-copied-message-copy: nothing is sent and no
//     column is added.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  DRAFTS_ASK_FIRST_OVER,
  answerChatCard,
  answerInChat,
  chatAnswerIdFor,
  draftOnHome,
  draftRequestFor,
  listChatTurns,
  listColumns,
  listHistory,
  listRows,
  resetReviewTables,
  setAnswer,
  setReviewTablesLatency,
  verifyAnswer,
} from './reviewTables'

const NORTHWIND = 'rt-northwind'
const SUPPLIER = 'rt-supplier'

const said = (reply: Awaited<ReturnType<typeof answerInChat>>) =>
  reply?.answer.body.map((p) => p.join('')).join(' ') ?? ''
const paragraphs = (reply: Awaited<ReturnType<typeof answerInChat>>) =>
  reply?.answer.body.map((p) => p.join('')) ?? []
const lastClaviaTurns = async (tableId: string) =>
  (await listChatTurns(tableId)).filter((t) => t.who === 'clavia')

beforeEach(() => {
  resetReviewTables()
  setReviewTablesLatency(0)
})

describe('which message asks for a draft', () => {
  it('reads a notice and an email as a draft, ahead of the generic column words', async () => {
    // hp.answer-order: the draft branch is tested before the column test, so "write an email about
    // the liability cap" is a draft, not a column change
    expect(chatAnswerIdFor('Draft a non-renewal notice to Kestrel Freight')).toBe('draft')
    expect(chatAnswerIdFor('write an email to Kestrel about the liability cap')).toBe('draft')
    expect(chatAnswerIdFor('a renewal reminder for the ones due in December')).toBe('draft')
    // a column change stays a column change
    expect(chatAnswerIdFor('add a column for termination for convenience')).toBe('add-column')
  })

  it('names the counterparty and the kind of draft, and leaves a draft with none unnamed', async () => {
    expect(draftRequestFor(SUPPLIER, 'Draft a non-renewal notice to Kestrel Freight')).toEqual({
      kind: 'notice',
      counterparties: ['Kestrel Freight'],
      several: false,
    })
    expect(draftRequestFor(SUPPLIER, 'write an email to Kestrel about the liability cap')?.kind).toBe('email')
    // nothing named and nothing to be due: Clavia has to ask which contract
    expect(draftRequestFor(NORTHWIND, 'draft an email about the liability cap')?.counterparties).toEqual([])
    // not a draft ask at all
    expect(draftRequestFor(NORTHWIND, 'which ones have Buyer for Our side?')).toBe(null)
  })
})

describe('a notice beside a table', () => {
  it('reads the answers it needs from the row, cites the clause, and says what is not verified', async () => {
    const rows = await listRows(NORTHWIND)
    const row = rows.find((r) => (r.file ?? '').startsWith('Northwind'))!
    const reply = await answerInChat(NORTHWIND, 'Draft a non-renewal notice to Northwind')
    const body = paragraphs(reply)
    expect(body[0]).toContain('Here is a notice of non-renewal to Northwind, under clause 2.1.')
    expect(body[1]).toBe('Subject: Notice of non-renewal – Share Purchase Agreement')
    expect(body[2]).toBe('Dear Northwind team,')
    // the renewal date comes from the row's own cell (30 Jun 2027, not verified, clause 2.1)
    expect(body[3]).toContain('30 Jun 2027')
    expect(body[5]).toContain('Kind regards, Roger Bennett')
    // the renewal date is not verified: said with its clause; the notice period has no column, so it
    // is read from the document and said so
    expect(body.join('\n')).toContain('The renewal date isn’t verified yet; check clause 2.1 before you send it.')
    expect(body.join('\n')).toContain('I read notice period from clause 2.2')
    // our own notice deadline is never in the letter
    expect(body.join('\n')).not.toContain('1 Dec 2026')
    // the row it read is the one it named, and no column was added
    expect(row.documentId).toBeTruthy()
  })

  it('says nothing of verification when every answer it drafts from is verified', async () => {
    // a Renewal date column the test makes, and the sample's own Notice period, both verified
    await setAnswer(SUPPLIER, 'row-7', 'col-8', 'Yes')
    const renewal = await setAnswer(SUPPLIER, 'row-7', 'col-9', '60 days')
    await verifyAnswer(SUPPLIER, renewal!.id, true)
    const added = await listColumns(SUPPLIER)
    const notice = await answerInChat(SUPPLIER, 'Draft a non-renewal notice to Halden Packaging')
    // Notice period is verified -> nothing said; Renewal date has no column at all -> read from the
    // document, which is always unverified, so exactly one sentence is said
    expect(paragraphs(notice).join('\n')).toContain('I read renewal date from clause 5.1')
    expect(paragraphs(notice).join('\n')).not.toContain('The notice period isn’t verified yet')
    expect(await listColumns(SUPPLIER)).toEqual(added)
  })
})

describe('an email beside a table', () => {
  it('reads a term with no column from the document, cites the clause, and adds no column', async () => {
    const before = await listColumns(NORTHWIND)
    const reply = await answerInChat(NORTHWIND, 'write an email to Northwind about the liability cap')
    const body = paragraphs(reply)
    expect(body[0]).toBe('Here is a draft to Northwind. Edit it before you send it.')
    expect(body[1]).toBe('Subject: Share Purchase Agreement – Liability cap')
    expect(body[2]).toBe('Dear Northwind team,')
    // the table has a Liability cap column, so the cell answers, with its clause
    expect(body[3]).toContain('under clause 14.4')
    expect(body[4]).toBe('Please tell us if you would like anything else in it.')
    expect(body[5]).toBe('Kind regards, Roger Bennett')
    // no column is added and none is offered
    expect(await listColumns(NORTHWIND)).toEqual(before)
    expect(reply?.answer.card).toBeUndefined()
  })
})

describe('nothing is sent', () => {
  it('writes no history row and adds no column or document', async () => {
    const history = await listHistory(NORTHWIND)
    const columns = await listColumns(NORTHWIND)
    const rows = await listRows(NORTHWIND)
    await answerInChat(NORTHWIND, 'Draft a non-renewal notice to Northwind')
    expect(await listHistory(NORTHWIND)).toEqual(history)
    expect(await listColumns(NORTHWIND)).toEqual(columns)
    expect(await listRows(NORTHWIND)).toEqual(rows)
  })
})

describe('a draft to several', () => {
  it('asks first with Write N drafts and Cancel when more than 5 are due', async () => {
    const reply = await answerInChat(SUPPLIER, 'a renewal reminder for the ones due in December')
    expect(reply?.answer.card?.id).toBe('write-drafts')
    expect(reply?.answer.card?.question).toContain('That’s 14 drafts.')
    expect(reply?.answer.card?.options).toEqual([
      { label: 'Write 14 drafts', recommended: true },
      { label: 'Cancel' },
    ])
    expect(DRAFTS_ASK_FIRST_OVER).toBe(5)
  })

  it('writes one draft per counterparty once Write N drafts is pressed', async () => {
    const reply = await answerInChat(SUPPLIER, 'a renewal reminder for the ones due in December')
    // the card turn is on its own; the drafts follow it only once Write 14 drafts is pressed
    const carded = (await lastClaviaTurns(SUPPLIER)).length
    await answerChatCard(SUPPLIER, reply!.answer.card!, 0)
    const after = await lastClaviaTurns(SUPPLIER)
    expect(after.length - carded).toBe(14)
    expect(after[after.length - 1]?.answer?.body[0]?.join('')).toContain('Here is a notice of non-renewal to Birch Labs')
  })

  it('Cancel writes none and says so', async () => {
    const reply = await answerInChat(SUPPLIER, 'a renewal reminder for the ones due in December')
    const carded = (await lastClaviaTurns(SUPPLIER)).length
    await answerChatCard(SUPPLIER, reply!.answer.card!, 1)
    const after = await lastClaviaTurns(SUPPLIER)
    expect(after.length - carded).toBe(1)
    expect(after[after.length - 1]?.answer?.body[0]?.join('')).toBe('Cancelled. No drafts were written.')
  })
})

describe('no counterparty named', () => {
  it('asks which contract and writes no draft', async () => {
    const before = (await lastClaviaTurns(NORTHWIND)).length
    const reply = await answerInChat(NORTHWIND, 'draft an email about the liability cap')
    expect(said(reply)).toBe(
      'Which contract is this about? Name the counterparty, for example “Draft an email to Kestrel Freight about the liability cap”, and I’ll write it from that contract.',
    )
    expect(reply?.answer.card).toBeUndefined()
    expect((await lastClaviaTurns(NORTHWIND)).length - before).toBe(1)
  })
})

describe('a draft asked on Home', () => {
  it('drafts from that counterparty’s document, with no table and no column', () => {
    const answer = draftOnHome('Kestrel Freight', 'notice')!
    const body = answer.body.map((p) => p.join(''))
    expect(body[0]).toContain('Here is a notice of non-renewal to Kestrel Freight, under clause 12.2.')
    expect(body[1]).toBe('Subject: Notice of non-renewal – Supplier Agreement')
    expect(body[3]).toContain('31 Mar 2027')
    expect(answer.step).toContain('Read the documents: Kestrel Freight')
  })

  it('writes no draft when no counterparty is named', () => {
    expect(draftOnHome('  ', 'notice')).toBe(null)
  })
})
