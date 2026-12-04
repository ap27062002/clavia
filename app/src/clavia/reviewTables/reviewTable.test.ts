// The pure logic of the Review Tables table screen (LB-1988): the status a cell is in, the footer's
// counts, and what a typed answer must hold, each against the book row that decides it.
//   - kind.legal-review-cell-status: the eight statuses, worked out never stored;
//   - feat.review-table-review.scope.progress-line: the footer counts the answers in the columns shown,
//     unreadable and Not run cells left out;
//   - legal-review-answer.edit: what a Date, Number, Currency and Yes / No answer accepts.
import { describe, expect, it } from 'vitest'
import {
  ANSWER_TYPES,
  OPTION_COLOURS,
  cellStatus,
  checkTypedAnswer,
  inCount,
  rowInCount,
  nextOptionColour,
  parseDate,
  repositoryAddWords,
  tableStats,
  verifiedPercent,
} from './reviewTable'
import type { ReviewTableAnswer, ReviewTableColumn, ReviewTableRow } from '@/data/reviewTables'

const answer = (patch: Partial<ReviewTableAnswer>): ReviewTableAnswer => ({
  id: 'a',
  tableId: 't',
  rowId: 'r',
  columnId: 'c',
  value: '',
  verified: false,
  flagged: false,
  ...patch,
})

describe('the seven answer types', () => {
  it('are the book\u2019s own seven, in its order', () => {
    expect(ANSWER_TYPES.map((t) => t.label)).toEqual([
      'Free text',
      'Single select',
      'Multi-select',
      'Yes / No',
      'Date',
      'Number',
      'Currency',
    ])
  })
})

describe('the twelve option colours', () => {
  it('are twelve, and the next one is the first not yet taken', () => {
    expect(OPTION_COLOURS).toHaveLength(12)
    expect(nextOptionColour(['grey', 'blue'])).toBe('green')
    expect(nextOptionColour(OPTION_COLOURS.slice(0, 12) as string[])).toBe('grey')
  })
})

describe('the status of a cell (kind.legal-review-cell-status)', () => {
  it('is Unreadable on every cell of an unreadable row, whatever the answer says', () => {
    expect(cellStatus(answer({ value: 'Buyer', verified: true }), true)).toBe('unreadable')
  })

  it('is Not run when Clavia has not read the cell at all', () => {
    expect(cellStatus(undefined, false)).toBe('not-run')
  })

  it('is Flagged over Verified, and Verified over Needs review', () => {
    expect(cellStatus(answer({ verified: true, flagged: true }), false)).toBe('flagged')
    expect(cellStatus(answer({ verified: true, needsReview: true }), false)).toBe('verified')
  })

  it('says why an empty answer is empty', () => {
    expect(cellStatus(answer({ emptyKind: 'not-found' }), false)).toBe('not-found')
    expect(cellStatus(answer({ emptyKind: 'not-applicable' }), false)).toBe('not-applicable')
  })

  it('is Needs review for a low-confidence answer that is not verified or flagged', () => {
    expect(cellStatus(answer({ needsReview: true }), false)).toBe('needs-review')
    expect(cellStatus(answer({ value: '1 Apr 2027', waiting: { value: 'x', why: '', quote: '', source: '' } }), false)).toBe('not-yet-verified')
  })

  it('is Not yet verified for an answer no one has checked', () => {
    expect(cellStatus(answer({ value: 'Buyer' }), false)).toBe('not-yet-verified')
  })
})

describe('the footer\u2019s counts (feat.review-table-review.scope.progress-line)', () => {
  const rows: ReviewTableRow[] = [
    { id: 'r1', tableId: 't', documentId: 'd1' },
    { id: 'r2', tableId: 't', documentId: 'd2', unreadable: true },
  ]
  const columns: ReviewTableColumn[] = [
    { id: 'c1', tableId: 't', name: 'One', question: 'q', type: 'text' },
    { id: 'c2', tableId: 't', name: 'Two', question: 'q', type: 'text' },
  ]
  const answers: ReviewTableAnswer[] = [
    answer({ id: 'a1', rowId: 'r1', columnId: 'c1', value: 'x', verified: true }),
    answer({ id: 'a2', rowId: 'r1', columnId: 'c2', value: 'y', needsReview: true }),
    // an unreadable row's answer is left out of every count
    answer({ id: 'a3', rowId: 'r2', columnId: 'c1', value: 'z', verified: true }),
  ]

  it('counts verified, need review and flagged over the answers in the columns shown', () => {
    const stats = tableStats(rows, columns, answers, 2)
    expect(stats.verified).toBe(1)
    expect(stats.needReview).toBe(1)
    expect(stats.flagged).toBe(0)
    expect(stats.answers).toBe(2)
    expect(stats.documents).toBe(2)
    expect(stats.columns).toBe(2)
    expect(stats.comments).toBe(2)
  })

  it('leaves a Not run cell out, since it holds no answer', () => {
    const stats = tableStats(rows, columns, answers.filter((a) => a.id !== 'a2'), 0)
    expect(stats.answers).toBe(1)
    expect(stats.needReview).toBe(0)
  })

  it('shows the share of answers verified, and 0 when there are none', () => {
    expect(verifiedPercent(tableStats(rows, columns, answers, 0))).toBe(50)
    expect(verifiedPercent(tableStats([], columns, [], 0))).toBe(0)
  })
})

describe('what a typed answer must hold (legal-review-answer.edit)', () => {
  it('takes a Date in each accepted form, and saves it as 30 Jun 2027', () => {
    expect(parseDate('30 Jun 2027')).toBe('30 Jun 2027')
    expect(parseDate('30/06/2027')).toBe('30 Jun 2027')
    expect(parseDate('30.06.2027')).toBe('30 Jun 2027')
    expect(parseDate('2027-06-30')).toBe('30 Jun 2027')
  })

  it('refuses a date that does not exist, and keeps the field open', () => {
    expect(parseDate('31 Feb 2027')).toBe(null)
    expect(checkTypedAnswer('date', '31 Feb 2027', '')).toEqual({ value: '', error: 'Enter a real date.' })
  })

  it('needs a number for a Number answer, a period in words included', () => {
    expect(checkTypedAnswer('number', '60 days', '').value).toBe('60 days')
    expect(checkTypedAnswer('number', 'sixty', '').error).toBe('Enter a number.')
  })

  it('needs a currency, or a rule in words, for a Currency answer', () => {
    expect(checkTypedAnswer('currency', 'USD 250,000', '').value).toBe('USD 250,000')
    expect(checkTypedAnswer('currency', '12 months of fees', '').value).toBe('12 months of fees')
    expect(checkTypedAnswer('currency', '250000', '').error).toBe('Add the currency.')
  })

  it('takes Yes or No and nothing else for a Yes / No answer', () => {
    expect(checkTypedAnswer('yes-no', 'yes', '').value).toBe('Yes')
    expect(checkTypedAnswer('yes-no', 'maybe', '').error).toBe('Pick Yes or No.')
  })

  it('changes nothing for empty or unchanged input', () => {
    expect(checkTypedAnswer('text', '   ', 'Buyer')).toEqual({ value: '', error: '' })
    expect(checkTypedAnswer('text', 'Buyer', 'Buyer')).toEqual({ value: '', error: '' })
    expect(checkTypedAnswer('text', 'Seller', 'Buyer').value).toBe('Seller')
  })
})

describe('a footer count pressed as a filter (feat.review-table-filters.scope.apply)', () => {
  const column = (id: string): ReviewTableColumn => ({ id, tableId: 't', name: id, question: id, type: 'text' })
  const row = (id: string, patch: Partial<ReviewTableRow> = {}): ReviewTableRow => ({ id, tableId: 't', documentId: `d-${id}`, ...patch })

  it('keeps a row whose any shown cell answers the count, and drops the rest', () => {
    const columns = [column('c1'), column('c2')]
    const answers = [answer({ rowId: 'r1', columnId: 'c1', needsReview: true }), answer({ rowId: 'r2', columnId: 'c2', verified: true })]
    const rows = [row('r1'), row('r2'), row('r3')]
    const kept = rows.filter((r) => rowInCount(r, columns, answers, [], 'nr')).map((r) => r.id)
    expect(kept).toEqual(['r1'])
  })

  it('never keeps an unreadable row: its cells are not reviewed', () => {
    const columns = [column('c1')]
    const answers = [answer({ rowId: 'r1', columnId: 'c1', verified: true })]
    expect(rowInCount(row('r1', { unreadable: true }), columns, answers, [], 'ok')).toBe(false)
  })

  it('counts a comment by the row it is on, not by an answer', () => {
    const columns = [column('c1')]
    expect(rowInCount(row('r1'), columns, [], [{ rowId: 'r1' }], 'cm')).toBe(true)
    expect(rowInCount(row('r2'), columns, [], [{ rowId: 'r1' }], 'cm')).toBe(false)
  })

  it('reads one cell: a flag answers Flagged and nothing else, and no answer answers nothing', () => {
    expect(inCount(answer({ flagged: true }), 'flag')).toBe(true)
    expect(inCount(answer({ flagged: true }), 'ok')).toBe(false)
    expect(inCount(undefined, 'nr')).toBe(false)
  })
})

describe('what an Add from Repository says (LB-1825)', () => {
  // legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out and
  // legal-review-row.add-as-rows.t.added-n-documents
  it('says how many were added, and nothing about being left out, when none was', () => {
    expect(repositoryAddWords(2, 0)).toBe('2 documents added. Clavia is reading every column.')
    expect(repositoryAddWords(1, 0)).toBe('1 document added. Clavia is reading every column.')
  })

  it('says how many were left out beside the ones added', () => {
    expect(repositoryAddWords(2, 1)).toBe('2 documents added. Clavia is reading every column. 1 document was left out.')
    expect(repositoryAddWords(1, 3)).toBe('1 document added. Clavia is reading every column. 3 documents were left out.')
  })

  it('says only the left-out count when none could be added', () => {
    expect(repositoryAddWords(0, 1)).toBe('1 document was left out.')
    expect(repositoryAddWords(0, 2)).toBe('2 documents were left out.')
  })

  it('says nothing at all when nothing was added and none was left out', () => {
    expect(repositoryAddWords(0, 0)).toBe('')
  })
})
