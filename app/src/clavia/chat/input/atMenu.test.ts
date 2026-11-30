// The @ and / menus' waits and the @ menu's closing (LB-1630, LB-1631).
import { describe, expect, it } from 'vitest'

import { atShutsOnNoMatch, atStaysShut, menuLoading } from './atMenu'

describe('menuLoading', () => {
  it('waits in an @ menu that loads with no row drawn', () => {
    expect(menuLoading('tag', { tagLoading: true, tagRows: 0, skillsLoading: false })).toBe(true)
  })
  it('lets Enter take a row still shown while the next search is read', () => {
    expect(menuLoading('tag', { tagLoading: true, tagRows: 2, skillsLoading: false })).toBe(false)
  })
  it('does not wait once the @ menu has answered', () => {
    expect(menuLoading('tag', { tagLoading: false, tagRows: 0, skillsLoading: true })).toBe(false)
  })
  it('waits in a / menu while the skills load', () => {
    expect(menuLoading('skill', { tagLoading: false, tagRows: 0, skillsLoading: true })).toBe(true)
    expect(menuLoading('skill', { tagLoading: true, tagRows: 0, skillsLoading: false })).toBe(false)
  })
})

describe('atShutsOnNoMatch', () => {
  const base = { q: 'acme msa', readFor: 'acme msa', loading: false, rows: 0, problems: 0 }
  it('closes on a query with a space that the search answered with nothing', () => {
    expect(atShutsOnNoMatch(base)).toBe(true)
    expect(atShutsOnNoMatch({ ...base, q: 'acme ', readFor: 'acme' })).toBe(true)
  })
  it('stays open on a query with no space, which shows Nothing matches', () => {
    expect(atShutsOnNoMatch({ ...base, q: 'acme', readFor: 'acme' })).toBe(false)
  })
  it('stays open while the read is out, or when the answer is for other words', () => {
    expect(atShutsOnNoMatch({ ...base, loading: true })).toBe(false)
    expect(atShutsOnNoMatch({ ...base, readFor: 'acme' })).toBe(false)
    expect(atShutsOnNoMatch({ ...base, readFor: null })).toBe(false)
  })
  it('stays open while something matches, or a read failed', () => {
    expect(atShutsOnNoMatch({ ...base, rows: 1 })).toBe(false)
    expect(atShutsOnNoMatch({ ...base, problems: 1 })).toBe(false)
  })
})

describe('atStaysShut', () => {
  const shut = { from: 4, q: 'acme msa' }
  it('keeps the same @ shut while its words grow', () => {
    expect(atStaysShut(shut, 4, 'acme msa')).toBe(true)
    expect(atStaysShut(shut, 4, 'acme msa for')).toBe(true)
  })
  it('opens again once the words are cut back, or for another @', () => {
    expect(atStaysShut(shut, 4, 'acme ms')).toBe(false)
    expect(atStaysShut(shut, 9, 'acme msa')).toBe(false)
    expect(atStaysShut(null, 4, 'acme msa')).toBe(false)
  })
})
