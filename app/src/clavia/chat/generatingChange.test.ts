import { describe, expect, it } from 'vitest'
import { changeGate } from '@/clavia/chat/generatingChange'

describe('changeGate', () => {
  it('ignores the same value repeated, as the copilot repeats `false` after every render', () => {
    const gate = changeGate()
    // the copilot's effect on mount, then once per re-render while idle
    expect([false, false, false, false].map(gate)).toEqual([false, false, false, false])
  })

  it('lets through a reply starting and ending once each', () => {
    const gate = changeGate()
    expect([false, true, true, false, false, false].map(gate)).toEqual([false, true, false, true, false, false])
  })

  it('lets through every real change across several replies', () => {
    const gate = changeGate()
    expect([true, false, true, false].map(gate)).toEqual([true, true, true, true])
  })
})
