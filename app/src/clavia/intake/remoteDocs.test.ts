// LB-580: one upload reads the request's documents once, not once per sync round that reports it,
// and a change someone else makes is never dropped because the page happened to read for something else.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { remoteDocs } from '@/clavia/intake/remoteDocs'

const WAIT = 3000

beforeEach(() => vi.useFakeTimers())
afterEach(() => vi.useRealTimers())

function setUp() {
  let busy = false
  const read = vi.fn()
  const docs = remoteDocs({ wait: WAIT, busy: () => busy, read, now: () => Date.now() })
  return { docs, read, setBusy: (b: boolean) => (busy = b) }
}

describe('remoteDocs', () => {
  it('reads once for reports that come within the wait of each other', () => {
    const { docs, read } = setUp()
    docs.report()
    vi.advanceTimersByTime(2000)
    docs.report()
    vi.advanceTimersByTime(2000)
    docs.report()
    expect(read).not.toHaveBeenCalled()
    vi.advanceTimersByTime(WAIT)
    expect(read).toHaveBeenCalledTimes(1)
  })

  it('an upload: rounds report while the add runs and just after; the page reads as it ends — no extra read', () => {
    const { docs, read, setBusy } = setUp()
    setBusy(true)
    docs.workStarted()
    docs.report()
    vi.advanceTimersByTime(2000)
    docs.report()
    vi.advanceTimersByTime(5000)
    expect(read).not.toHaveBeenCalled()
    // the add answers, the page reads the documents itself, and its work ends
    docs.asked()
    setBusy(false)
    docs.workEnded()
    vi.advanceTimersByTime(1500)
    docs.report()
    vi.advanceTimersByTime(10_000)
    expect(read).not.toHaveBeenCalled()
  })

  it('a comparison whose closing read takes longer than the wait: no extra read', () => {
    const { docs, read, setBusy } = setUp()
    setBusy(true)
    docs.workStarted()
    vi.advanceTimersByTime(2000)
    docs.report()
    // the comparison answers; the page's own read starts and runs for 8 s before the work ends
    docs.asked()
    vi.advanceTimersByTime(8000)
    setBusy(false)
    docs.workEnded()
    vi.advanceTimersByTime(WAIT * 3)
    expect(read).not.toHaveBeenCalled()
  })

  it('holds reports while the page works, and reads once after when the page did not read itself', () => {
    const { docs, read, setBusy } = setUp()
    setBusy(true)
    docs.workStarted()
    docs.report()
    vi.advanceTimersByTime(WAIT * 3)
    expect(read).not.toHaveBeenCalled()
    setBusy(false)
    docs.workEnded()
    vi.advanceTimersByTime(WAIT)
    expect(read).toHaveBeenCalledTimes(1)
  })

  it("does not drop someone else's change because the page read the documents for something else just before", () => {
    const { docs, read } = setUp()
    // e.g. a comment saved: the page reads the documents, with no document work of its own
    docs.asked()
    vi.advanceTimersByTime(1000)
    docs.report()
    vi.advanceTimersByTime(WAIT)
    expect(read).toHaveBeenCalledTimes(1)
  })

  it("reads someone else's change that comes well after the page's own work", () => {
    const { docs, read } = setUp()
    docs.workStarted()
    docs.asked()
    docs.workEnded()
    vi.advanceTimersByTime(20_000)
    docs.report()
    vi.advanceTimersByTime(WAIT)
    expect(read).toHaveBeenCalledTimes(1)
  })

  it('reads nothing after the page closed', () => {
    const { docs, read } = setUp()
    docs.report()
    docs.stop()
    vi.advanceTimersByTime(WAIT * 2)
    expect(read).not.toHaveBeenCalled()
  })
})
