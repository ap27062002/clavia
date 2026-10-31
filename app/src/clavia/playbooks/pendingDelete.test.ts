import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import {
  hiddenPlaybooks,
  hidePlaybook,
  isDeletePending,
  runPendingDeletes,
  scheduleDelete,
  showPlaybook,
  subscribeHidden,
  undoDelete,
  UNDO_MS,
} from '@/clavia/playbooks/pendingDelete'

describe('pendingDelete', () => {
  beforeEach(() => void vi.useFakeTimers())
  afterEach(() => {
    runPendingDeletes()
    vi.useRealTimers()
  })

  it('runs the delete once the undo window passes, not before', () => {
    const run = vi.fn()
    scheduleDelete('a', run)
    vi.advanceTimersByTime(UNDO_MS - 1)
    expect(run).not.toHaveBeenCalled()
    vi.advanceTimersByTime(1)
    expect(run).toHaveBeenCalledTimes(1)
    expect(isDeletePending('a')).toBe(false)
  })

  it('Undo inside the window cancels the delete for good', () => {
    const run = vi.fn()
    scheduleDelete('b', run)
    expect(undoDelete('b')).toBe(true)
    vi.advanceTimersByTime(UNDO_MS * 2)
    expect(run).not.toHaveBeenCalled()
  })

  it('Undo after the delete went out says so', () => {
    scheduleDelete('c', vi.fn())
    vi.advanceTimersByTime(UNDO_MS)
    expect(undoDelete('c')).toBe(false)
  })

  it('a page that unloads sends what is waiting, once', () => {
    const run = vi.fn()
    scheduleDelete('d', run)
    runPendingDeletes()
    expect(run).toHaveBeenCalledTimes(1)
    vi.advanceTimersByTime(UNDO_MS)
    runPendingDeletes()
    expect(run).toHaveBeenCalledTimes(1)
  })

  it('hiding and showing tells subscribers, with a new set each time', () => {
    const heard = vi.fn()
    const off = subscribeHidden(heard)
    const before = hiddenPlaybooks()
    hidePlaybook('e')
    expect(hiddenPlaybooks().has('e')).toBe(true)
    expect(hiddenPlaybooks()).not.toBe(before)
    hidePlaybook('e')
    showPlaybook('e')
    expect(hiddenPlaybooks().has('e')).toBe(false)
    expect(heard).toHaveBeenCalledTimes(2)
    off()
  })
})
