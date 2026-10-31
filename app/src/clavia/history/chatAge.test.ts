// The History page's age column, against the enterprise chat's own formatChatAge cases.
import { describe, expect, it } from 'vitest'
import { chatAge, isJustNow } from '@/clavia/history/chatAge'

const NOW = new Date('2026-10-24T12:00:00Z').getTime()
const SECOND = 1000
const MINUTE = 60 * SECOND
const HOUR = 60 * MINUTE
const DAY = 24 * HOUR

describe('chatAge', () => {
  it.each([
    [5 * MINUTE, '5m ago'],
    [HOUR, '1h ago'],
    [6 * HOUR, '6h ago'],
    [20 * HOUR, '20h ago'],
    [DAY, '1d ago'],
    [2 * DAY, '2d ago'],
    [12 * DAY, '12d ago'],
    [62 * DAY, '2mo ago'],
    [400 * DAY, '1y ago'],
  ])('writes %i ms as %s', (age, expected) => {
    expect(chatAge(NOW - age, NOW)).toBe(expected)
  })

  it('says "Just now" under a whole minute, and a distance from one minute on', () => {
    expect(chatAge(NOW - 30 * SECOND, NOW)).toBe('Just now')
    expect(chatAge(NOW - 59 * SECOND, NOW)).toBe('Just now')
    expect(chatAge(NOW - MINUTE, NOW)).toBe('1m ago')
  })

  it('says nothing for a conversation with no time', () => {
    expect(chatAge(undefined, NOW)).toBe('')
  })
})

describe('isJustNow', () => {
  it('is true under a whole minute and false from one minute on', () => {
    expect(isJustNow(NOW - 59 * SECOND, NOW)).toBe(true)
    expect(isJustNow(NOW - MINUTE, NOW)).toBe(false)
  })
})
