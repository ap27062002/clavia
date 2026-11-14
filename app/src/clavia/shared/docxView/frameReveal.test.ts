// The drawn page shows once, styled and at its fitted size: the frame stays out of sight (keeping its
// place) until its own document has loaded, stand-in fonts and all, and its fit-to-width scale is set.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { REVEAL_MAX_MS, frameShown, revealLater, reportedState, revealStyle } from './frameReveal'

describe('frameShown: the page shows once loaded and fitted', () => {
  it('not before the frame has loaded the drawn page', () => {
    expect(frameShown({ srcDoc: '<p>a</p>', loaded: null, fitted: true })).toBe(false)
    // a frame that loaded an earlier drawing does not count for this one
    expect(frameShown({ srcDoc: '<p>b</p>', loaded: '<p>a</p>', fitted: true })).toBe(false)
  })
  it('not before the fit-to-width scale is known', () => {
    expect(frameShown({ srcDoc: '<p>a</p>', loaded: '<p>a</p>', fitted: false })).toBe(false)
  })
  it('once both are true', () => {
    expect(frameShown({ srcDoc: '<p>a</p>', loaded: '<p>a</p>', fitted: true })).toBe(true)
  })
  it('never with nothing drawn', () => {
    expect(frameShown({ srcDoc: null, loaded: null, fitted: true })).toBe(false)
  })
})

describe('a frame whose load event never comes is shown after REVEAL_MAX_MS', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())
  it('counts the drawing as loaded at 4 s, so frameShown turns true and the page cannot stay hidden', () => {
    let loaded: string | null = null
    revealLater('<p>a</p>', (s) => (loaded = s))
    vi.advanceTimersByTime(REVEAL_MAX_MS - 1)
    expect(frameShown({ srcDoc: '<p>a</p>', loaded, fitted: true })).toBe(false)
    vi.advanceTimersByTime(1)
    expect(REVEAL_MAX_MS).toBe(4_000)
    expect(frameShown({ srcDoc: '<p>a</p>', loaded, fitted: true })).toBe(true)
  })
  it('does nothing once cancelled (the drawing changed or the view closed)', () => {
    let loaded: string | null = null
    const cancel = revealLater('<p>a</p>', (s) => (loaded = s))
    cancel()
    vi.advanceTimersByTime(REVEAL_MAX_MS * 2)
    expect(loaded).toBeNull()
  })
})

describe('revealStyle: out of sight, in its place', () => {
  it('hides the frame with visibility, keeping its size and scale', () => {
    const fit = { width: 816, height: '125%', transform: 'scale(0.8)', transformOrigin: 'top left' }
    expect(revealStyle(fit, false)).toEqual({ ...fit, visibility: 'hidden' })
    expect(revealStyle(fit, true)).toEqual(fit)
  })
})

describe('reportedState: the caller hears "drawn" only once the page shows', () => {
  it('a drawn page still out of sight is reported as loading', () => {
    expect(reportedState('drawn', false)).toBe('loading')
    expect(reportedState('drawn', true)).toBe('drawn')
  })
  it('every other state as it is', () => {
    expect(reportedState('loading', false)).toBe('loading')
    expect(reportedState('load-failed', false)).toBe('load-failed')
    expect(reportedState('not-docx', true)).toBe('not-docx')
  })
})
