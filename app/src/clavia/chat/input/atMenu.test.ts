// The @ and / menus' waits and the @ menu's closing (LB-1630, LB-1631).
import { describe, expect, it } from 'vitest'

import { atShutsOnNoMatch, atStaysShut, menuLoading, tokStillAt } from './atMenu'
import { fromPlain } from './richDoc'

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

describe('tokStillAt', () => {
  // two spaces after the @ words end them, as in proof.tag-at-the-cursor-lists-no-people-no-web-and-leaves-agents-out
  const doc = fromPlain('Please ask @al  about the renewal')
  const tok = { kind: 'tag' as const, from: 11, q: 'al' }
  it('holds while the caret still ends the words the menu lists for', () => {
    expect(tokStillAt(doc, 14, tok)).toBe(true)
    expect(tokStillAt(doc, 12, { ...tok, q: '' })).toBe(true)
  })
  it('lets go once the caret moved off that @, so a pick deletes nothing between', () => {
    expect(tokStillAt(doc, 33, tok)).toBe(false)
    expect(tokStillAt(doc, 5, tok)).toBe(false)
    expect(tokStillAt(doc, 11, tok)).toBe(false)
  })
  it('lets go when the caret moved inside the words, until the menu reads them again', () => {
    expect(tokStillAt(doc, 13, tok)).toBe(false)
    expect(tokStillAt(doc, 13, { ...tok, q: 'a' })).toBe(true)
  })
  it('reads a / menu by its own trigger', () => {
    const d = fromPlain('run /sum now')
    expect(tokStillAt(d, 8, { kind: 'skill', from: 4, q: 'sum' })).toBe(true)
    expect(tokStillAt(d, 12, { kind: 'skill', from: 4, q: 'sum' })).toBe(false)
  })
})
