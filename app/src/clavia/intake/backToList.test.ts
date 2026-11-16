import { describe, expect, it } from 'vitest'
import { backToList, keepFrom, listFrom } from '@/clavia/intake/intakeUrl'

describe('the way back to the Intake list a request was opened from (LB-898)', () => {
  it('goes back to the same view, filters and search', () => {
    const state = { from: '?view=following&status=waiting&q=acme' }
    expect(listFrom(state)).toBe('?view=following&status=waiting&q=acme')
    expect(backToList(state)).toBe('/intake?view=following&status=waiting&q=acme')
    expect(keepFrom(state)).toEqual({ from: '?view=following&status=waiting&q=acme' })
  })

  it('goes to plain /intake when the request was opened from a link, a new tab or a chat', () => {
    for (const state of [null, undefined, {}, { from: '' }, 'from']) {
      expect(listFrom(state)).toBe('')
      expect(backToList(state)).toBe('/intake')
      expect(keepFrom(state)).toBeUndefined()
    }
  })

  it('takes no address that is not a query string', () => {
    for (const from of [42, null, { q: 'x' }, ['?a'], '//evil.example', 'https://evil.example', '/settings']) {
      expect(listFrom({ from })).toBe('')
      expect(backToList({ from })).toBe('/intake')
    }
  })

  it('never leaves /intake, whatever follows the ?', () => {
    expect(backToList({ from: '?//evil.example' })).toBe('/intake?//evil.example')
  })
})
