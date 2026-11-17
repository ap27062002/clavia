// @vitest-environment happy-dom
// LB-913 round 3: a Commenter by link on a playbook's chat (the stored chat itself) saw the
// chat area spin forever. `useGiveUpAfter` is the guard that must always resolve, whatever the
// upstream condition it is watching — a loading flag, a hidden-while-access-is-checked flag.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const { useGiveUpAfter, useAccessCheckTimedOut } = await import('./useGiveUpAfter')

let root: Root
const got: { value?: boolean } = {}
const Probe = ({ active, ms }: { active: boolean; ms: number }) => {
  got.value = useGiveUpAfter(active, ms)
  return null
}
const TimedOutProbe = ({ active, ms, resetKey }: { active: boolean; ms: number; resetKey?: unknown }) => {
  got.value = useAccessCheckTimedOut(active, ms, resetKey)
  return null
}

beforeEach(() => {
  vi.useFakeTimers()
  root = createRoot(document.createElement('div'))
})
afterEach(() => {
  act(() => root.unmount())
  vi.useRealTimers()
})

describe('useGiveUpAfter: a guard that must always resolve, never wait forever', () => {
  it('stays active (true) under the timeout', () => {
    act(() => root.render(createElement(Probe, { active: true, ms: 1000 })))
    act(() => void vi.advanceTimersByTime(500))
    expect(got.value).toBe(true)
  })

  it('gives up (false) once the timeout elapses, even though the caller never cleared it', () => {
    act(() => root.render(createElement(Probe, { active: true, ms: 1000 })))
    act(() => void vi.advanceTimersByTime(1000))
    expect(got.value).toBe(false)
  })

  it('resolves immediately, before any timeout, once the caller clears the condition itself', () => {
    act(() => root.render(createElement(Probe, { active: true, ms: 1000 })))
    act(() => void vi.advanceTimersByTime(200))
    expect(got.value).toBe(true)
    act(() => root.render(createElement(Probe, { active: false, ms: 1000 })))
    expect(got.value).toBe(false)
  })

  it('a fresh active=true after giving up starts its own fresh wait, not an immediate give-up', () => {
    act(() => root.render(createElement(Probe, { active: true, ms: 1000 })))
    act(() => void vi.advanceTimersByTime(1000))
    expect(got.value).toBe(false)
    // cleared, then a new wait begins
    act(() => root.render(createElement(Probe, { active: false, ms: 1000 })))
    act(() => root.render(createElement(Probe, { active: true, ms: 1000 })))
    expect(got.value).toBe(true)
  })

  it('never active at all: always false, no timer needed', () => {
    act(() => root.render(createElement(Probe, { active: false, ms: 1000 })))
    act(() => void vi.advanceTimersByTime(5000))
    expect(got.value).toBe(false)
  })
})

// LB-913 round 4, found by the coordinator's grid: using `useGiveUpAfter` on an access check
// FAILS OPEN (it shows protected content once it gives up), which would have undone PR #774's
// protection if the check ever genuinely hung. `useAccessCheckTimedOut` never touches `active`
// itself — it only reports whether the caller has been waiting too long, so the caller (gated
// separately, directly on its own unmodified `active`/`hiding`) can show an error instead of the
// content, never the content itself.
describe('useAccessCheckTimedOut: fails CLOSED — reports timing out, never clears the condition it watches', () => {
  it('under the timeout: not timed out yet', () => {
    act(() => root.render(createElement(TimedOutProbe, { active: true, ms: 1000 })))
    act(() => void vi.advanceTimersByTime(500))
    expect(got.value).toBe(false)
  })

  it('past the timeout, with the access check still unresolved: reports timed out (an error may show), but this hook never implies the content may show', () => {
    act(() => root.render(createElement(TimedOutProbe, { active: true, ms: 1000 })))
    act(() => void vi.advanceTimersByTime(1000))
    expect(got.value).toBe(true)
  })

  it('the access check resolves (the caller clears `active` itself): no longer timed out', () => {
    act(() => root.render(createElement(TimedOutProbe, { active: true, ms: 1000 })))
    act(() => void vi.advanceTimersByTime(1000))
    expect(got.value).toBe(true)
    act(() => root.render(createElement(TimedOutProbe, { active: false, ms: 1000 })))
    expect(got.value).toBe(false)
  })

  it('never active: never times out', () => {
    act(() => root.render(createElement(TimedOutProbe, { active: false, ms: 1000 })))
    act(() => void vi.advanceTimersByTime(5000))
    expect(got.value).toBe(false)
  })

  it('a changed resetKey (Retry) restarts the wait, even while active stays true throughout', () => {
    act(() => root.render(createElement(TimedOutProbe, { active: true, ms: 1000, resetKey: 0 })))
    act(() => void vi.advanceTimersByTime(1000))
    expect(got.value).toBe(true)
    // Retry: active is still true (still hidden/checking), but the resetKey changes
    act(() => root.render(createElement(TimedOutProbe, { active: true, ms: 1000, resetKey: 1 })))
    expect(got.value).toBe(false)
    act(() => void vi.advanceTimersByTime(999))
    expect(got.value).toBe(false)
    act(() => void vi.advanceTimersByTime(1))
    expect(got.value).toBe(true)
  })
})
