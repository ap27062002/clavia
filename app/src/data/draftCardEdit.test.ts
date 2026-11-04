import { describe, expect, it } from 'vitest'
import { cardEditFields, cardEditOf, cardEditRefusal, choiceCode, dayToMs, mayEditCard, msToDay, type CardRow } from './draftCardEdit'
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
