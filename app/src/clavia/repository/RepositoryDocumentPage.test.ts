import { describe, expect, it } from 'vitest'
import { NO_FILTERS, listParams, type RepositoryDocument, type RepositoryField } from '@/data/repository'
import { clampSplit, dateToDay, dayToDate, fieldUpdateMessage, highlightTargetFor, splitPercentFor, confirmCopy, statusChoices, subtitleParts, switcherAsk } from './RepositoryDocumentPage'

const field = (sourceSentence: string, value: string): RepositoryField => ({
  key: 'Term',
  kind: 'text',
  value,
  read: value,
  sourceSentence,
  highlight: true,
})

// hp.date-shape-for-field-save: the custom date field and End date field must save a
// YYYY-MM-DD string, never an epoch timestamp — `Legal Repository | Update`'s `endDate` and
// `field` ops refuse anything else with "Pick a day on the calendar." (n_plan's `day()`).
describe('a picked day saves as YYYY-MM-DD, never an epoch timestamp (hp.date-shape-for-field-save)', () => {
  it('dateToDay: a Date at local midnight becomes its own YYYY-MM-DD, zero-padded', () => {
    expect(dateToDay(new Date(2027, 0, 31))).toBe('2027-01-31')
    expect(dateToDay(new Date(2026, 10, 4))).toBe('2026-11-04')
  })
  it('dateToDay never carries the day into UTC: a late-evening local date keeps its own day', () => {
    // 23:59 local on 4 Nov must read as 4 Nov, not shift a day east under UTC
    expect(dateToDay(new Date(2026, 10, 4, 23, 59))).toBe('2026-11-04')
  })
  it('dayToDate: round-trips a stored day back to a Date on that same day', () => {
    const d = dayToDate('2027-01-31')
    expect(d).toBeDefined()
    expect(dateToDay(d!)).toBe('2027-01-31')
  })
  it('dayToDate: a blank or unreadable value has no chosen day', () => {
    expect(dayToDate('')).toBeUndefined()
    expect(dayToDate('not a date')).toBeUndefined()
  })
  it('a full round trip through both directions is the identity', () => {
    for (const iso of ['2025-01-02', '2026-12-31', '2027-02-28']) {
      expect(dateToDay(dayToDate(iso)!)).toBe(iso)
    }
  })
})

// legal-repository-field.r.a-click-highlights-the-source-passage, item 7: a clicked field
// highlights its own source sentence when the server gave one — and, rather than highlight
// nothing, falls back to the field's plain value when it did not.
describe('what a clicked field marks in the document (highlightTargetFor)', () => {
  it('no field clicked (nothing, or a Document Field, which never sets one): nothing', () => {
    expect(highlightTargetFor(undefined)).toBe('')
  })
  it('a source sentence: that sentence, not the bare value', () => {
    expect(highlightTargetFor(field('This Agreement applies during the twelve months after the Effective date.', 'twelve months after the Effective date'))).toBe(
      'This Agreement applies during the twelve months after the Effective date.',
    )
  })
  it('no source sentence: falls back to the field’s own value', () => {
    expect(highlightTargetFor(field('', 'twelve months after the Effective date'))).toBe('twelve months after the Effective date')
  })
  it('the server says the value moved too far from what was read (70% rule): nothing', () => {
    expect(highlightTargetFor({ ...field('This Agreement applies during the twelve months.', 'five years'), highlight: false })).toBe('')
  })
  it('a source sentence of only whitespace counts as none: falls back to the value too', () => {
    expect(highlightTargetFor(field('   ', 'twelve months after the Effective date'))).toBe('twelve months after the Effective date')
  })
})

// legal-repository-document.r.nine-document-fields-in-order: under the title, "<Counterparty> · <Status>" (LB-857)
describe('the line under the title reads "<Counterparty> · <Status>"', () => {
  it('both parts, in that order (legal-repository-document.x.a-terminated-subtitle)', () => {
    expect(subtitleParts({ counterparty: 'Birch Labs', statusLabel: 'Terminated' })).toEqual(['Birch Labs', 'Terminated'])
    expect(subtitleParts({ counterparty: 'Birch Labs', statusLabel: 'Active' })).toEqual(['Birch Labs', 'Active'])
  })
  it('a blank Counterparty leaves the Status alone, never a lone "·"', () => {
    expect(subtitleParts({ counterparty: '  ', statusLabel: 'Expired' })).toEqual(['Expired'])
    expect(subtitleParts({ counterparty: '', statusLabel: '' })).toEqual([])
  })
})

// legal-repository-document.r.what-the-switcher-lists: 25 at a time, searched on the server (LB-858)
describe('the switcher reads its first page ahead, and never more than 25 at once', () => {
  const T = '2026-11-16'
  it('closed: the first page with no search, so the list is there when the name is clicked', () => {
    expect(switcherAsk(false, 'dpa', 50, T)).toMatchObject({ search: '', offset: 0, limit: 25 })
  })
  it('open with nothing typed: the very same ask, so the page read ahead is the one shown', () => {
    expect(switcherAsk(true, '', 0, T)).toEqual(switcherAsk(false, '', 0, T))
  })
  it('open: the typed search (trimmed) and the page scrolled to', () => {
    expect(switcherAsk(true, ' dpa ', 25, T)).toMatchObject({ search: 'dpa', offset: 25, limit: 25 })
  })
})

// legal-repository-document.r.switcher-search-matches-like-the-main-list (LB-884): the switcher
// asks List exactly as the main list's search does, so "birch" finds a document by its
// counterparty and a type word finds it by its type — the one match, on the server, never a copy
describe("the switcher's search is the main list's own search", () => {
  const T = '2026-11-16'
  it('asks the main list (mode list), never the name-only switcher mode', () => {
    expect(switcherAsk(true, 'birch', 0, T).mode).toBe('list')
    expect(switcherAsk(false, '', 0, T).mode).toBe('list')
  })
  it('is the very ask the main list sends for the same words with no filter, no grouping, Name A to Z', () => {
    const main = listParams({ filters: NO_FILTERS, q: ' birch labs ', sort: { field: 'name', dir: 'asc' }, group: '' }, T, { offset: 25 })
    expect(switcherAsk(true, ' birch labs ', 25, T)).toEqual(main)
  })
  it('no filter and no grouping narrow it, so every added document can be found; A to Z by name', () => {
    expect(switcherAsk(true, 'dpa', 0, T)).toMatchObject({ filters: NO_FILTERS, groupBy: '', sort: { field: 'name', dir: 'asc' }, today: T })
    expect(switcherAsk(true, 'dpa', 0, T)).not.toHaveProperty('group')
  })
  it('sends the words as typed (trimmed), so case and word order are left to the main search', () => {
    expect(switcherAsk(true, 'Birch', 0, T).search).toBe('Birch')
    expect(switcherAsk(true, '  Labs Birch ', 0, T).search).toBe('Labs Birch')
  })
})

// LB-874: one message pattern for every field save, document and custom alike — "<Field> set to
// <value>." or "<Field> cleared." — never the server's own words, which named a Document Field
// save differently from a custom field save ("Counterparty updated.", "Type set to MSA by
// Hitansh Chandra.", "Purpose updated.") and sometimes added "by <name>".
describe('fieldUpdateMessage: one pattern for every field, with no "by <name>"', () => {
  it('counterparties: every name, joined, or cleared when none are left', () => {
    expect(fieldUpdateMessage({ op: 'counterparties', value: '', names: ['Acme', 'Birch Labs'] })).toBe('Counterparty set to Acme, Birch Labs.')
    expect(fieldUpdateMessage({ op: 'counterparties', value: '', names: [] })).toBe('Counterparty cleared.')
  })
  it('type: the label, not the code', () => {
    expect(fieldUpdateMessage({ op: 'type', value: 'msa' })).toBe('Type set to MSA.')
  })
  it('terminated: the saved document\'s own worked-out label, on and off', () => {
    const after = { statusLabel: 'Terminated' } as RepositoryDocument
    expect(fieldUpdateMessage({ op: 'terminated', value: 'terminated' }, after)).toBe('Status set to Terminated.')
    const undone = { statusLabel: 'Active' } as RepositoryDocument
    expect(fieldUpdateMessage({ op: 'terminated', value: '' }, undone)).toBe('Status set to Active.')
  })
  it('endDate: a day, formatted, or cleared for blank — never "set to blank"', () => {
    expect(fieldUpdateMessage({ op: 'endDate', value: '2027-01-31' })).toBe('End date set to 31 Jan 2027.')
    expect(fieldUpdateMessage({ op: 'endDate', value: '' })).toBe('End date cleared.')
  })
  it('renewal: the option\'s label', () => {
    expect(fieldUpdateMessage({ op: 'renewal', value: 'auto' })).toBe('Renewal set to Auto.')
  })
  it('a custom text field: its own key as the label, never "updated"', () => {
    expect(fieldUpdateMessage({ op: 'field', value: 'Software', key: 'Purpose', kind: 'text' })).toBe('Purpose set to Software.')
  })
  it('a custom text field cleared: "<key> cleared.", the same word blank Document Fields use', () => {
    expect(fieldUpdateMessage({ op: 'field', value: '', key: 'Purpose', kind: 'text' })).toBe('Purpose cleared.')
  })
  it('a custom date field: formatted the same way a Document Field date is', () => {
    expect(fieldUpdateMessage({ op: 'field', value: '2026-03-06', key: 'Effective date', kind: 'date' })).toBe('Effective date set to 6 Mar 2026.')
  })
})

// LB-871: the Status dropdown (legal-repository-document.set-terminated.r.the-dropdown-has-three-choices)
// and a Status set by hand (PM answer on LB-871, 17 Nov 2026;
// q.legal-repository-document-hand-set-status-storage)
describe('the Status dropdown: Active, Expired and Terminated, each one pickable (LB-871)', () => {
  const view = (cs: ReturnType<typeof statusChoices>) => cs.map((c) => `${c.name}${c.on ? '*' : ''}${c.edit ? `=${c.edit.op}:${c.edit.value}` : ''}`)

  it('Active: Expired picks it by hand; Terminated stores the date', () => {
    expect(view(statusChoices({ status: 'active' }))).toEqual(['Active*', 'Expired=status:expired', 'Terminated=terminated:terminated'])
  })
  it('Expired (by the dates): Active picks it by hand', () => {
    expect(view(statusChoices({ status: 'expired' }))).toEqual(['Active=status:active', 'Expired*', 'Terminated=terminated:terminated'])
  })
  it('Terminated: Active and Expired each send status (the server ends the termination)', () => {
    expect(view(statusChoices({ status: 'terminated' }))).toEqual(['Active=status:active', 'Expired=status:expired', 'Terminated*'])
  })
  it('hand-set Expired on an Active-by-dates document: Active goes back to the dates (status:\'\')', () => {
    expect(view(statusChoices({ status: 'expired', statusSet: 'expired', statusWorkedOut: 'active' }))).toEqual(['Active=status:', 'Expired*', 'Terminated=terminated:terminated'])
  })
  it('hand-set Active on an Expired-by-dates document: Expired goes back to the dates (status:\'\')', () => {
    expect(view(statusChoices({ status: 'active', statusSet: 'active', statusWorkedOut: 'expired' }))).toEqual(['Active*', 'Expired=status:', 'Terminated=terminated:terminated'])
  })
  it('not hand-set: the dates\' own status is never sent as \'\'', () => {
    expect(view(statusChoices({ status: 'active', statusSet: '', statusWorkedOut: 'active' }))).toEqual(['Active*', 'Expired=status:expired', 'Terminated=terminated:terminated'])
  })
  it('terminated (statusWorkedOut terminated): Active and Expired send their own value', () => {
    expect(view(statusChoices({ status: 'terminated', statusSet: 'active', statusWorkedOut: 'terminated' }))).toEqual(['Active=status:active', 'Expired=status:expired', 'Terminated*'])
  })
  it('never a fourth choice', () => {
    for (const status of ['active', 'expired', 'terminated']) expect(statusChoices({ status })).toHaveLength(3)
  })
})

describe('the ask before a held-back save, by what it is about (LB-871)', () => {
  it('the Status set by hand', () => {
    expect(confirmCopy(['status']).title).toBe('Clear the Status set by hand?')
  })
  it('the erase, unchanged', () => {
    expect(confirmCopy(['erase'])).toEqual({ title: 'Erase this document in 24 hours?', action: 'Save' })
  })
  it('both, in one dialog', () => {
    expect(confirmCopy(['status', 'erase']).title).toBe('Clear the hand-set Status and erase in 24 hours?')
  })
})

describe('fieldUpdateMessage for a Status set by hand (LB-871)', () => {
  it('"Status set to <Label>." from the saved document, else from the picked value', () => {
    expect(fieldUpdateMessage({ op: 'status', value: 'expired' }, { statusLabel: 'Expired' } as RepositoryDocument)).toBe('Status set to Expired.')
    expect(fieldUpdateMessage({ op: 'status', value: 'active' })).toBe('Status set to Active.')
    // picking the dates' own status stores nothing, and the answer is the worked-out label
    expect(fieldUpdateMessage({ op: 'status', value: 'active' }, { statusLabel: 'Active' } as RepositoryDocument)).toBe('Status set to Active.')
  })
  it('value \'\' (back to the dates): the answer\'s resulting status', () => {
    expect(fieldUpdateMessage({ op: 'status', value: '' }, { statusLabel: 'Expired' } as RepositoryDocument)).toBe('Status set to Expired.')
    // no answer: the status the dates gave the document shown, never a guessed "Active"
    expect(fieldUpdateMessage({ op: 'status', value: '' }, undefined, { statusWorkedOut: 'expired' })).toBe('Status set to Expired.')
    // nothing true to say: no message, so no toast
    expect(fieldUpdateMessage({ op: 'status', value: '' })).toBe('')
  })
})

// LB-892: the fields text must never be overlapped by the preview, however the divider is
// dragged. The old code read `e.clientX / innerWidth` — the whole window, not the divider's own
// host — so a host that doesn't start at the window's left edge got a split that never matched
// the pointer; and a plain 25%-75% has no pixel floor, so a narrow window could still squeeze
// one side below what its own content needs.
describe('splitPercentFor: the percentage is relative to the HOST, never the window (LB-892)', () => {
  it('a host flush with the window: the same answer `clientX / innerWidth` would have given', () => {
    expect(splitPercentFor(500, { left: 0, width: 1000 })).toBe(50)
  })
  it('a host offset from the window\'s left edge: the pointer over the host\'s own middle is still 50%', () => {
    // innerWidth-based math would have put this nowhere near 50 (500 of, say, 1600)
    expect(splitPercentFor(700, { left: 400, width: 600 })).toBe(50)
  })
  it('a host with no width yet (not laid out): the default split, not NaN or Infinity', () => {
    expect(splitPercentFor(500, { left: 0, width: 0 })).toBe(48)
  })
})

describe('clampSplit: 25%-75%, and never past either side\'s own pixel floor (LB-892)', () => {
  it('within both floors: the plain percentage, untouched', () => {
    expect(clampSplit(48, 1400)).toBe(48)
  })
  it('the 25%/75% bounds still hold on a wide window (floors are not reached first)', () => {
    expect(clampSplit(10, 2000)).toBe(25)
    expect(clampSplit(95, 2000)).toBe(75)
  })
  it('a narrow window: the left pixel floor wins over a 25% that would be too thin for it', () => {
    // 25% of 800 = 200px, under LEFT_MIN_PX (280) — the floor must win
    expect(clampSplit(25, 800)).toBeCloseTo((280 / 800) * 100, 5)
  })
  it('a narrow window: the right pixel floor wins over a 75% that would be too thin for it', () => {
    // 100%-75% of 800 = 200px, under RIGHT_MIN_PX (320) — the floor must win
    expect(clampSplit(75, 800)).toBeCloseTo(100 - (320 / 800) * 100, 5)
  })
  it('a window too narrow for both floors at once: the two floors never cross, so the fields pane never goes negative', () => {
    const narrow = clampSplit(50, 400)
    expect(narrow).toBeGreaterThanOrEqual(0)
    expect(narrow).toBeLessThanOrEqual(100)
  })
  it('no host width (not yet laid out): falls back to the plain 25%-75% clamp', () => {
    expect(clampSplit(10, 0)).toBe(25)
    expect(clampSplit(95, 0)).toBe(75)
  })
})
