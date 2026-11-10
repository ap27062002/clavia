import { describe, expect, it } from 'vitest'
import { pacedStep, stepMeta, stepStates } from './workingSteps'

describe('stepStates', () => {
  it('ticks the steps before the running one and leaves the rest pending', () => {
    expect(stepStates(4, 0)).toEqual(['active', 'pending', 'pending', 'pending'])
    expect(stepStates(4, 2)).toEqual(['done', 'done', 'active', 'pending'])
    expect(stepStates(4, 3)).toEqual(['done', 'done', 'done', 'active'])
  })

  it('turns only the running step red on a failure, keeping the ticks before it', () => {
    expect(stepStates(3, 1, true)).toEqual(['done', 'failed', 'pending'])
  })
})

describe('stepMeta', () => {
  it('shows the result only once the step is done', () => {
    const s = { label: 'Reading MSA v1', meta: 'Draft' }
    expect(stepMeta(s, 'done')).toBe('Draft')
    expect(stepMeta(s, 'active')).toBeNull()
    expect(stepMeta(s, 'pending')).toBeNull()
    expect(stepMeta(s, 'failed')).toBeNull()
  })

  it('shows nothing when a done step has no result', () => {
    expect(stepMeta({ label: 'Lining up the clauses' }, 'done')).toBeNull()
  })
})

describe('pacedStep', () => {
  it('moves one step a beat and holds on the last until the answer comes', () => {
    expect(pacedStep(0, 4, 1100)).toBe(0)
    expect(pacedStep(1099, 4, 1100)).toBe(0)
    expect(pacedStep(1100, 4, 1100)).toBe(1)
    expect(pacedStep(3300, 4, 1100)).toBe(3)
    expect(pacedStep(60_000, 4, 1100)).toBe(3)
    expect(pacedStep(-5, 4, 1100)).toBe(0)
  })
})
