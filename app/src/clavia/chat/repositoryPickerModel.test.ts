import { describe, expect, it } from 'vitest'
import { NO_PICKER_FILTERS, type PickerDoc } from '@/data/repositoryPicker'
import {
  PICKER_TEXT,
  anyActive,
  chipLabel,
  clampIndex,
  clearFilter,
  confirmLabel,
  countLine,
  menuValues,
  nearEnd,
  rowMeta,
  shortDay,
  stepIndex,
  toggleRow,
  toggleValue,
  type Selection,
} from './repositoryPickerModel'

const NOW = new Date(2026, 10, 30)
const doc = (over: Partial<PickerDoc> = {}): PickerDoc => ({
  id: 'd1',
  name: 'Brightwell MSA (v4)',
  counterparty: 'Brightwell Systems',
  counterparties: ['Brightwell Systems'],
  type: 'msa',
  typeLabel: 'MSA',
  owner: 'u1',
  format: 'DOC',
  modifiedAt: new Date(2026, 10, 28).getTime(),
  ...over,
})
const none: Selection = new Set()
const label = (_key: string, value: string) => (value === 'u1' ? 'Roger Bennett' : value)

describe('the filter chips (proto: Counterparty, Type, Format, Owner, Modified)', () => {
  it('say their name with nothing chosen, the value for one, and "Name · n" for more', () => {
    expect(chipLabel(NO_PICKER_FILTERS, 'counterparty', label)).toBe('Counterparty')
    const one = toggleValue(NO_PICKER_FILTERS, 'owner', 'u1')
    expect(chipLabel(one, 'owner', label)).toBe('Roger Bennett')
    const two = toggleValue(toggleValue(NO_PICKER_FILTERS, 'type', 'msa'), 'type', 'dpa')
    expect(chipLabel(two, 'type', label)).toBe('Type · 2')
  })

  it('Modified names its one choice', () => {
    expect(chipLabel(NO_PICKER_FILTERS, 'modified', label)).toBe('Modified')
    expect(chipLabel({ ...NO_PICKER_FILTERS, modifiedDays: 30 }, 'modified', label)).toBe('Last 30 days')
    expect(chipLabel({ ...NO_PICKER_FILTERS, modifiedDays: 365 }, 'modified', label)).toBe('Last 12 months')
  })

  it('a value toggles on and off, a chip clears alone, and Clear filters shows only while one is on', () => {
    const on = toggleValue(NO_PICKER_FILTERS, 'format', 'PDF')
    expect(on.format).toEqual(['PDF'])
    expect(toggleValue(on, 'format', 'PDF').format).toEqual([])
    expect(anyActive(NO_PICKER_FILTERS)).toBe(false)
    expect(anyActive(on)).toBe(true)
    expect(anyActive(clearFilter(on, 'format'))).toBe(false)
    expect(anyActive(clearFilter({ ...NO_PICKER_FILTERS, modifiedDays: 7 }, 'modified'))).toBe(false)
  })

  it('a menu lists most documents first, then A to Z', () => {
    const v = menuValues([
      { value: 'b', label: 'Vantage', count: 3 },
      { value: 'a', label: 'Harbor', count: 3 },
      { value: 'c', label: 'Corvid', count: 0 },
      { value: 'd', label: 'Brightwell', count: 5 },
    ])
    expect(v.map((f) => f.label)).toEqual(['Brightwell', 'Harbor', 'Vantage', 'Corvid'])
  })
})

describe('the count line and the rows', () => {
  it('says "most recent first" only while nothing narrows the list', () => {
    expect(countLine(21, false)).toBe('21 documents · most recent first')
    expect(countLine(1, true)).toBe('1 document')
  })

  it('a row reads counterparty · type · owner first name · day', () => {
    expect(rowMeta(doc(), 'Roger Bennett', NOW)).toBe('Brightwell Systems · MSA · Roger · 28 Nov')
    expect(rowMeta(doc({ counterparties: ['A', 'B'], counterparty: 'A' }), '', NOW)).toBe('A +1 · MSA · 28 Nov')
    expect(rowMeta(doc({ counterparties: [], counterparty: '' }), 'Grace Coleman', NOW)).toBe('MSA · Grace · 28 Nov')
  })

  it('a day from an earlier year says its year', () => {
    expect(shortDay(new Date(2025, 9, 3).getTime(), NOW)).toBe('3 Oct 2025')
    expect(shortDay(0, NOW)).toBe('')
  })

  it('a search or filter that finds nothing is worded apart from an empty repository', () => {
    expect(PICKER_TEXT.noMatch('acme')).toBe('Nothing matches “acme” with these filters.')
    expect(PICKER_TEXT.noMatch('')).toBe('Nothing matches with these filters.')
    expect(PICKER_TEXT.noMatch('acme')).not.toBe(PICKER_TEXT.empty)
  })
})

describe('the selection and the confirm', () => {
  it('a row toggles, and past the limit nothing changes', () => {
    const one = toggleRow(none, 'a')
    expect([...one.selected]).toEqual(['a'])
    expect(toggleRow(one.selected, 'a').selected.size).toBe(0)
    expect(toggleRow(one.selected, 'b', 1)).toEqual({ selected: one.selected, refused: true })
  })

  it('names the count past one', () => {
    expect(confirmLabel(0)).toBe('Add to chat')
    expect(confirmLabel(1)).toBe('Add to chat')
    expect(confirmLabel(3)).toBe('Add 3 to chat')
  })
})

describe('the keyboard and the next page', () => {
  it('the Repository window stops at both ends; the drive pickers wrap', () => {
    expect(clampIndex(0, -1, 3)).toBe(0)
    expect(clampIndex(2, 1, 3)).toBe(2)
    expect(clampIndex(-1, 1, 3)).toBe(0)
    expect(clampIndex(0, 1, 0)).toBe(-1)
    expect(stepIndex(2, 1, 3)).toBe(0)
    expect(stepIndex(0, -1, 3)).toBe(2)
  })

  it('reads the next page near the end of the list', () => {
    expect(nearEnd({ scrollTop: 400, clientHeight: 300, scrollHeight: 800 })).toBe(true)
    expect(nearEnd({ scrollTop: 0, clientHeight: 300, scrollHeight: 800 })).toBe(false)
  })
})
