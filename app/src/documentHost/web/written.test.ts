import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { webHostFrom } from './webHost'
import { announceWrite, onWrite } from './written'

// LB-556: a write the page made through the web host (a card's Apply or Undo) is told to the
// page, so that document's own editor syncs at once.

describe('telling the page about a write', () => {
  beforeEach(() => {
    ;(globalThis as { window?: unknown }).window = new EventTarget()
  })
  afterEach(() => {
    delete (globalThis as { window?: unknown }).window
  })

  it('reaches the editor of that document only', () => {
    const mine = vi.fn()
    const other = vi.fn()
    const stopMine = onWrite('art_1', mine)
    const stopOther = onWrite('art_2', other)
    announceWrite('art_1')
    expect(mine).toHaveBeenCalledTimes(1)
    expect(other).not.toHaveBeenCalled()
    stopMine()
    announceWrite('art_1')
    expect(mine).toHaveBeenCalledTimes(1)
    stopOther()
  })

  it('is told after each write the web host makes', async () => {
    const seen = vi.fn()
    const stop = onWrite('art_1', seen)
    const host = webHostFrom({
      callDoc: async () => ({}),
      changeComment: async () => ({}),
      doc: { id: 'd', title: 't', requestId: 'RQ-1', artifactId: 'art_1' },
      me: () => ({}),
      page: () => null,
      locked: () => 'Out for signature or signed, so it is read only.',
      marker: () => null,
    })
    const outcome = await host.apply({ clause: { id: 'c', title: 'T', diffHtml: 'a <del>b</del><ins>c</ins>' }, records: {}, mode: 'tracked' })
    expect(outcome.code).toBe('read-only')
    expect(seen).toHaveBeenCalledTimes(1)
    stop()
  })
})
