import { describe, expect, it } from 'vitest'
import type { TemplateField } from '@/clavia/data/templates'
import { FOUND_NONE, planFill } from '@/clavia/templates/use/fillPlan'

const F: TemplateField[] = [
  { key: 'counterparty', name: 'Counterparty', example: '' },
  { key: 'effective_date', name: 'Effective date', example: '' },
  { key: 'governing_law', name: 'Governing law', example: '' },
  { key: 'purpose', name: 'Purpose', example: '' },
]

describe('a fill with Clavia on Use Template (legal-template.fill-with-clavia)', () => {
  it('r.says-what-it-filled-and-what-is-empty: "Filled N of M:" then "Still empty:"', () => {
    const p = planFill(F, {}, new Set(), { counterparty: 'Acme Corp', governing_law: 'England and Wales' })
    expect(p.put).toEqual({ counterparty: 'Acme Corp', governing_law: 'England and Wales' })
    expect(p.message).toBe('Filled 2 of 4: Counterparty, Governing law. Still empty: Effective date, Purpose.')
    expect(p.none).toBe(false)
  })

  it('r.says-what-it-filled-and-what-is-empty: nothing found says so', () => {
    const p = planFill(F, {}, new Set(), {})
    expect(p).toMatchObject({ put: {}, asks: [], message: FOUND_NONE, none: true })
    expect(FOUND_NONE).toBe("I couldn't find any of these fields in what you gave me.")
  })

  it('r.never-overwrites-a-typed-value-without-asking: a box typed by hand is asked about and kept', () => {
    const p = planFill(F, { counterparty: 'Globex Ltd' }, new Set(['counterparty']), { counterparty: 'Acme Corp', purpose: 'evaluating a deal' })
    expect(p.put).toEqual({ purpose: 'evaluating a deal' })
    expect(p.asks).toEqual([{ key: 'counterparty', name: 'Counterparty', typed: 'Globex Ltd', read: 'Acme Corp' }])
    expect(p.message).toBe('Filled 1 of 4: Purpose. Still empty: Effective date, Governing law.')
    // the same value, or a value Clavia put there itself, is no question
    expect(planFill(F, { counterparty: 'Acme Corp' }, new Set(['counterparty']), { counterparty: 'Acme Corp' }).asks).toEqual([])
    expect(planFill(F, { counterparty: 'Globex Ltd' }, new Set(), { counterparty: 'Acme Corp' }).put).toEqual({ counterparty: 'Acme Corp' })
    // only a question: no "Filled" line
    expect(planFill(F, { counterparty: 'Globex Ltd' }, new Set(['counterparty']), { counterparty: 'Acme Corp' }).message).toBeNull()
  })

  it('r.a-precedents-effective-date-is-asked: a document’s date is never copied; Clavia asks for it', () => {
    const p = planFill(F, {}, new Set(), { counterparty: 'Northwind Ltd', effective_date: '1 January 2025' }, true)
    expect(p.put).toEqual({ counterparty: 'Northwind Ltd' })
    expect(p.message).toBe('Filled 1 of 4: Counterparty. Still empty: Effective date, Governing law, Purpose. What should Effective date be?')
    // from a sentence about this deal, the date is filled
    expect(planFill(F, {}, new Set(), { effective_date: '6 October 2026' }).put).toEqual({ effective_date: '6 October 2026' })
    // a document with only a date fills nothing and asks
    expect(planFill(F, {}, new Set(), { effective_date: '1 January 2025' }, true)).toMatchObject({ none: false, message: `${FOUND_NONE} What should Effective date be?` })
  })
})
