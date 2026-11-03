import { beforeEach, describe, expect, it } from 'vitest'
import { useRailStore } from './railStore'

const rail = () => useRailStore.getState()

describe('the rail fold (LB-351)', () => {
  beforeEach(() => useRailStore.setState({ collapsed: false, before: null, folds: 0 }))

  it('folds an open rail while a screen asks, and opens it again when the screen closes', () => {
    rail().fold()
    expect(rail().collapsed).toBe(true)
    rail().unfold()
    expect(rail().collapsed).toBe(false)
  })

  it('keeps a rail the person had folded folded after the screen closes', () => {
    rail().toggle()
    rail().fold()
    rail().unfold()
    expect(rail().collapsed).toBe(true)
  })

  it("keeps the person's own choice made on the screen", () => {
    rail().toggle() // folded on Intake
    rail().fold() // Submit with AI opens
    rail().toggle() // they open the rail there
    rail().unfold() // and leave
    expect(rail().collapsed).toBe(false)
  })

  it('stays folded until the last screen asking for it closes', () => {
    rail().fold()
    rail().fold()
    rail().unfold()
    expect(rail().collapsed).toBe(true)
    rail().unfold()
    expect(rail().collapsed).toBe(false)
    expect(rail().folds).toBe(0)
  })

  it('a stray close changes nothing', () => {
    rail().unfold()
    expect(rail()).toMatchObject({ collapsed: false, before: null, folds: 0 })
  })
})
