import { describe, expect, it } from 'vitest'
import {
  cardEditCurrent,
  cardEditFields,
  cardEditOf,
  cardEditRefusal,
  cardNumberOf,
  choiceCode,
  dayToMs,
  mayEditCard,
  msToDay,
  msToWords,
  wordsToMs,
  type CardRow,
} from './draftCardEdit'
import type { IntakeCardView } from './intakeRecords'

const view = (state: string) => ({ schemaVersion: 1, requestId: 'e_1', state }) as IntakeCardView
const row = (edit?: unknown) => ({ key: 'k', label: 'L', edit }) as CardRow

describe('cardEditOf', () => {
  it('reads each input kind Show Request sends', () => {
    expect(cardEditOf(row({ field: 'neededBy', input: 'date' }))).toEqual({ field: 'neededBy', input: 'date' })
    expect(cardEditOf(row({ field: 'purpose', input: 'text' }))?.input).toBe('text')
    const urgent = { field: 'urgent', input: 'choice', options: [{ value: false, label: 'Normal' }, { value: true, label: 'Urgent' }] }
    expect(cardEditOf(row(urgent))).toEqual(urgent)
  })
  it('leaves a row with no edit, or one it cannot draw, as text', () => {
    expect(cardEditOf(row())).toBeNull()
    expect(cardEditOf(row({ input: 'text' }))).toBeNull()
    expect(cardEditOf(row({ field: 'type', input: 'choice' }))).toBeNull()
    expect(cardEditOf(row({ field: 'type', input: 'choice', options: [] }))).toBeNull()
    expect(cardEditOf(row({ field: 'x', input: 'slider' }))).toBeNull()
  })
})

// the rows Show Request leaves unmarked, as its n_view builds them (6ae4fdc7b8d22b2196987ba9_10.json)
const plain = (key: string, value?: unknown, label = 'L') => ({ key, label, value }) as CardRow

describe('cardEditOf, for a row Show Request does not mark (LB-425: every row is editable)', () => {
  it('sends the register facts into the same counterparty', () => {
    expect(cardEditOf(plain('companyType', 'Private limited company'))).toEqual({ field: 'counterparty.kind', input: 'text' })
    expect(cardEditOf(plain('companyNumber', '01234567'))).toEqual({ field: 'counterparty.number', input: 'text' })
    expect(cardEditOf(plain('registeredOffice', '1 High St'))).toEqual({ field: 'counterparty.address', input: 'text' })
  })
  it('sends the deal rows into the deal, the value as a number and the close as a date', () => {
    expect(cardEditOf(plain('dealName', 'Northwind renewal'))?.field).toBe('deal.name')
    expect(cardEditOf(plain('dealValue', { value: 50000, currency: 'USD' }))).toEqual({ field: 'deal.value', input: 'number', current: '50000' })
    expect(cardEditOf(plain('dealStage', 'Negotiation'))).toEqual({ field: 'deal.stage', input: 'text' })
    expect(cardEditOf(plain('expectedClose', '2026-12-15'))).toEqual({ field: 'deal.expectedClose', input: 'date' })
    expect(cardEditOf(plain('dealOwner', 'Ana Ruiz'))).toEqual({ field: 'deal.ownerName', input: 'text' })
  })
  it('sends the contact whole, so its role is kept', () => {
    const ct = { name: 'Jo Bloggs', role: 'CFO', email: 'jo@example.com' }
    const e = cardEditOf(plain('contact', ct))!
    expect(e).toMatchObject({ field: 'contact.name', input: 'text', current: 'Jo Bloggs' })
    expect(cardEditFields(e.field, 'Jo Smith', e.base)).toEqual({ contact: { name: 'Jo Smith', role: 'CFO', email: 'jo@example.com' } })
  })
  it('sends a document blank as a template field, a date blank in words', () => {
    expect(cardEditOf(plain('doc_governing_law', 'England and Wales'))).toEqual({ field: 'templateFields.governing_law', input: 'text' })
    expect(cardEditOf(plain('doc_effective_date', null, 'Effective date'))).toEqual({ field: 'templateFields.effective_date', input: 'date', words: true })
    expect(cardEditOf(plain('doc_start', null, 'Start date'))?.input).toBe('date')
    expect(cardEditOf(plain('doc_term', null, 'Confidentiality period'))?.input).toBe('text')
  })
  it('leaves the files rows, and a row it does not know, as text', () => {
    expect(cardEditOf(plain('files', []))).toBeNull()
    expect(cardEditOf(plain('heldFiles', ['a.pdf']))).toBeNull()
    expect(cardEditOf(plain('doc_'))).toBeNull()
    expect(cardEditOf(plain('somethingNew', 'x'))).toBeNull()
  })
  it('lets the mark Show Request sends win over its own entry', () => {
    expect(cardEditOf({ key: 'dealStage', edit: { field: 'deal.stage', input: 'choice', options: [{ value: 'Won', label: 'Won' }] } } as CardRow)?.input).toBe('choice')
  })
})

describe('cardEditCurrent', () => {
  it('starts from the edit’s own value, else the row’s text value, else its words', () => {
    expect(cardEditCurrent(plain('dealValue', { value: 5 }), { field: 'deal.value', input: 'number', current: '5' })).toBe('5')
    expect(cardEditCurrent(plain('dealStage', 'Won'), { field: 'deal.stage', input: 'text' })).toBe('Won')
    expect(cardEditCurrent({ key: 'x', value: { a: 1 }, text: 'A' } as CardRow, { field: 'x', input: 'text' })).toBe('A')
  })
})

describe('cardNumberOf', () => {
  it('reads an amount with or without commas', () => {
    expect(cardNumberOf('1,250,000')).toBe(1250000)
    expect(cardNumberOf(' 99.5 ')).toBe(99.5)
  })
  it('reads nothing from words or an empty box', () => {
    expect(cardNumberOf('fifty')).toBeNull()
    expect(cardNumberOf('')).toBeNull()
    expect(cardNumberOf('-5')).toBeNull()
  })
})

describe('msToWords and wordsToMs', () => {
  it('go round a day in words, and read a day given as YYYY-MM-DD or short words', () => {
    expect(msToWords(wordsToMs('1 December 2026')!)).toBe('1 December 2026')
    expect(msToWords(wordsToMs('2026-12-01')!)).toBe('1 December 2026')
    expect(msToWords(wordsToMs('1 Dec 2026')!)).toBe('1 December 2026')
  })
  it('reads no day from anything else', () => {
    expect(wordsToMs('31 February 2026')).toBeUndefined()
    expect(wordsToMs('soon')).toBeUndefined()
    expect(wordsToMs(undefined)).toBeUndefined()
  })
})

describe('mayEditCard', () => {
  const mine = { submitter_user_id: '106758' }
  it('lets the person who started the draft change it', () => {
    expect(mayEditCard(view('draft'), { userId: '106758' }, mine)).toBe(true)
  })
  it('keeps it from anybody else, from nobody known yet, and once it is submitted', () => {
    expect(mayEditCard(view('draft'), { userId: '87133' }, mine)).toBe(false)
    expect(mayEditCard(view('draft'), {}, mine)).toBe(false)
    expect(mayEditCard(view('draft'), { userId: '106758' }, {})).toBe(false)
    expect(mayEditCard(view('submitted'), { userId: '106758' }, mine)).toBe(false)
    expect(mayEditCard(view('empty'), { userId: '106758' }, mine)).toBe(false)
    expect(mayEditCard(undefined, { userId: '106758' }, mine)).toBe(false)
  })
})

describe('cardEditFields', () => {
  it('sends the counterparty name as Update Draft takes it', () => {
    expect(cardEditFields('counterparty.name', 'Acme Ltd')).toEqual({ counterparty: { name: 'Acme Ltd' } })
  })
  it('sends any other field under its own name, in its own type', () => {
    expect(cardEditFields('urgent', true)).toEqual({ urgent: true })
    expect(cardEditFields('neededBy', '2026-11-27')).toEqual({ neededBy: '2026-11-27' })
  })
  it('nests every dotted field in its object, as Update Draft takes it', () => {
    expect(cardEditFields('templateFields.effective_date', '1 December 2026')).toEqual({ templateFields: { effective_date: '1 December 2026' } })
    expect(cardEditFields('deal.value', 50000)).toEqual({ deal: { value: 50000 } })
    expect(cardEditFields('deal.expectedClose', '2026-12-15')).toEqual({ deal: { expectedClose: '2026-12-15' } })
    expect(cardEditFields('counterparty.number', '01234567')).toEqual({ counterparty: { number: '01234567' } })
  })
})

describe('choiceCode', () => {
  it('keeps a boolean and its string apart', () => {
    expect(choiceCode(true)).not.toBe(choiceCode('true'))
    expect(choiceCode(undefined)).toBe(choiceCode(null))
  })
})

describe('dayToMs and msToDay', () => {
  it('go round a day in the local calendar', () => {
    expect(msToDay(dayToMs('2026-11-27')!)).toBe('2026-11-27')
    expect(msToDay(new Date(2026, 0, 5, 17).getTime())).toBe('2026-01-05')
  })
  it('reads no day from anything else', () => {
    expect(dayToMs(null)).toBeUndefined()
    expect(dayToMs('27 Nov 2026')).toBeUndefined()
  })
})

describe('cardEditRefusal', () => {
  it('says the automation’s own refusal', () => {
    expect(cardEditRefusal({ error: 'Only the person who started this request can change it.' })).toBe(
      'Only the person who started this request can change it.',
    )
    expect(cardEditRefusal({ error: 'already submitted as RQ-1; it is with legal now' })).toBe('Already submitted as RQ-1; it is with legal now')
  })
  it('refuses a value it did not take, and an answer it could not read', () => {
    expect(cardEditRefusal({ rejected: ['type Foo'], draft: {} })).toMatch(/not taken/)
    expect(cardEditRefusal({})).toMatch(/not saved/)
  })
  it('passes a save', () => {
    expect(cardEditRefusal({ error: '', rejected: [], changed: ['neededBy'], draft: { neededBy: 1 } })).toBeNull()
  })
})
