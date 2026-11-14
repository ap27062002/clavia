import { describe, expect, it, vi } from 'vitest'

vi.mock('sonner', () => ({ toast: vi.fn() }))

import { toast } from 'sonner'
import { deletePlaybook } from '@/clavia/playbooks/deletePlaybook'
import { hiddenPlaybooks } from '@/clavia/playbooks/pendingDelete'

/** Just what the slide out touches on a list row. */
function listRow() {
  const classes = new Set<string>()
  return {
    isConnected: true,
    offsetHeight: 40,
    style: { height: '' },
    classList: { add: (c: string) => classes.add(c), remove: (c: string) => classes.delete(c), contains: (c: string) => classes.has(c) },
  } as unknown as HTMLElement
}

describe('deletePlaybook (LB-599)', () => {
  it('sends the delete at once, with no Undo, and says Deleted once it is done', async () => {
    vi.useFakeTimers()
    const archive = vi.fn().mockResolvedValue({ action_taken: 'delete' })
    deletePlaybook({ key: 'pb-a', name: 'Vendor MSA', archive, refresh: vi.fn() })
    expect(hiddenPlaybooks().has('pb-a')).toBe(true)
    expect(toast).not.toHaveBeenCalled()
    await vi.advanceTimersByTimeAsync(0)
    expect(archive).toHaveBeenCalledWith({ playbookKey: 'pb-a', action: 'delete' })
    expect(toast).toHaveBeenCalledWith('Deleted “Vendor MSA”')
    expect(hiddenPlaybooks().has('pb-a')).toBe(true)
    vi.useRealTimers()
  })

  it('a refusal that answers before the row has slid out leaves the row shown', async () => {
    vi.useFakeTimers()
    const row = listRow()
    const archive = vi.fn().mockResolvedValue({ action_taken: 'none', message: 'Only the owner can delete it.' })
    deletePlaybook({ key: 'pb-b', name: 'Old NDA', archive, refresh: vi.fn(), row })
    await vi.advanceTimersByTimeAsync(0)
    await vi.advanceTimersByTimeAsync(1000)
    expect(hiddenPlaybooks().has('pb-b')).toBe(false)
    expect(row.classList.contains('is-leaving')).toBe(false)
    expect(toast).toHaveBeenCalledWith('Only the owner can delete it.')
    vi.useRealTimers()
  })
})
