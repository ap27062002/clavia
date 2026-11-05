import { describe, expect, it } from 'vitest'
import { findCount, matchSpans } from './findMarks'

describe('what a playbook search marks (LB-207)', () => {
  it('finds every place the words sit, any case, never overlapping', () => {
    expect(matchSpans('Consequential and Confidential', 'con')).toEqual([
      [0, 3],
      [18, 21],
    ])
    expect(matchSpans('aaaa', 'aa')).toEqual([
      [0, 2],
      [2, 4],
    ])
    expect(matchSpans('nothing here', 'con')).toEqual([])
    expect(matchSpans('anything', '')).toEqual([])
  })

  it('counts as the reference does', () => {
    expect(findCount('', 0, 20, 0, -1)).toBe('')
    expect(findCount('zzz', 0, 20, 0, -1)).toBe('No matches')
    expect(findCount('con', 3, 10, 9, -1)).toBe('9 matches')
    expect(findCount('con', 1, 10, 1, -1)).toBe('1 match')
    expect(findCount('con', 3, 10, 9, 1)).toBe('2 of 9')
    // clauses that hold it, when no field shows the words (a playbook that reads only)
    expect(findCount('con', 13, 20, 0, -1)).toBe('13 of 20')
  })
})
