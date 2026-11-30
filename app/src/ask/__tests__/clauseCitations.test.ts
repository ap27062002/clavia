import { describe, expect, it, vi } from 'vitest'

import { chipLabel, clauseSearches, goToClause } from '../clauseCitations'

describe('clauseSearches', () => {
  it('reads the encoded form word for word, punctuation and numbers kept, then the heading', () => {
    expect(clauseSearches('#clause:12.1%20Each%20party%20shall%20indemnify%2C%20defend', 'Indemnification')).toEqual([
      '12.1 Each party shall indemnify, defend',
      'Indemnification',
    ])
  })

  it('reads the hyphenated form as words, again without its clause number, then the heading', () => {
    expect(clauseSearches('#clause-12-1-each-party-shall-indemnify', 'Indemnification ↗')).toEqual([
      '12 1 each party shall indemnify',
      'each party shall indemnify',
      'Indemnification',
    ])
  })

  it('keeps a stray % as written instead of throwing', () => {
    expect(clauseSearches('#clause:fees up to 100%', 'Fees')).toEqual(['fees up to 100%', 'Fees'])
  })

  it('leaves out empties and repeats', () => {
    expect(clauseSearches('#clause:Term', 'term')).toEqual(['Term'])
    expect(clauseSearches('#clause', '  ')).toEqual([])
  })
})

// LB-1077: the agent copies a paragraph's markdown escape ("\\1. Definitions") into the chip
describe('chipLabel', () => {
  it('takes out the escapes before punctuation or a digit, and nothing else', () => {
    expect(chipLabel('\\1. Definitions')).toBe('1. Definitions')
    expect(chipLabel('\\# Term and \\- dash')).toBe('# Term and - dash')
    expect(chipLabel('Indemnification ↗')).toBe('Indemnification ↗')
    expect(chipLabel('C:\\path')).toBe('C:\\path')
  })

  it('the search by the chip’s words is made without the escape', () => {
    expect(clauseSearches('#clause', '\\1. Definitions')).toEqual(['1. Definitions'])
  })
})

describe('goToClause', () => {
  it('stops at the first search the document finds', async () => {
    const goto = vi.fn(async (text: string) => ({ ok: text === 'each party shall indemnify' }))
    await expect(goToClause(goto, '#clause-12-1-each-party-shall-indemnify', 'Indemnification')).resolves.toBe(true)
    expect(goto.mock.calls.map(([text]) => text)).toEqual(['12 1 each party shall indemnify', 'each party shall indemnify'])
  })

  it('falls back to the heading, and says false when nothing is found', async () => {
    const goto = vi.fn(async () => ({ ok: false }))
    await expect(goToClause(goto, '#clause:Nothing%20like%20this', 'Missing')).resolves.toBe(false)
    expect(goto).toHaveBeenCalledTimes(2)
  })

  it('treats a host that throws as not found and tries the next search', async () => {
    const goto = vi
      .fn<(text: string) => Promise<{ ok: boolean }>>()
      .mockRejectedValueOnce(new Error('Word is busy'))
      .mockResolvedValueOnce({ ok: true })
    await expect(goToClause(goto, '#clause:Term', 'Duration')).resolves.toBe(true)
  })
})
