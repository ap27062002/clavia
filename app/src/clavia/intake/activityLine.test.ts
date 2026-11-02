// An activity line says each thing once: the chip carries "on v2", and a date reads as a date.
import { describe, expect, it } from 'vitest'
import { shortDate, tidyLine } from './activityLine'

const NOW = new Date(2026, 10, 2)

describe('tidyLine', () => {
  it('leaves "on v2" to the chip and moves what was said to the body', () => {
    expect(tidyLine('commented on v2 of One-way NDA (harshal): is two years right?', undefined, { v: 2 }, NOW)).toEqual({
      what: 'commented',
      body: 'is two years right?',
    })
    expect(tidyLine('replied on v2: Yes, two years.', undefined, { v: 2 }, NOW)).toEqual({ what: 'replied', body: 'Yes, two years.' })
    expect(tidyLine('resolved a comment on v2', undefined, { v: 2 }, NOW)).toEqual({ what: 'resolved a comment', body: undefined })
  })
  it('keeps the words when the line has no chip, or names another version', () => {
    expect(tidyLine('resolved a comment on v2', undefined, undefined, NOW).what).toBe('resolved a comment on v2')
    expect(tidyLine('resolved a comment on v2', undefined, { v: 3 }, NOW).what).toBe('resolved a comment on v2')
  })
  it('keeps a body the row already has', () => {
    expect(tidyLine('commented on v2: short', 'the whole note', { v: 2 }, NOW).body).toBe('the whole note')
  })
  it('says a date the way the header does', () => {
    expect(tidyLine('changed Due to 2026-11-07', undefined, undefined, NOW).what).toBe('changed Due to 7 Nov')
    expect(shortDate('2027-01-15', NOW)).toBe('15 Jan 2027')
  })
})
