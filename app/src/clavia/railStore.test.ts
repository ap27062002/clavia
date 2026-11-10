import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { playbookDockedBeside, railHiddenFor, readStoredRail, storeRail, useRailStore } from './railStore'
import { chatRequestArtifact, playbookArtifact } from '@/clavia/artifact/getArtifactState'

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

describe('the rail folds while a playbook is docked beside its chat (LB-576)', () => {
  const open = (artifact = playbookArtifact('pb-1'), fromList = false) => ({ artifact, vi: null, route: '/chat/pb-ses-pb-1', fromList })

  it('is docked when this chat\'s playbook is open beside it', () => {
    expect(playbookDockedBeside(open(), 'pb-1')).toBe(true)
  })

  it('is not docked with nothing open, once the panel is closed, or on a chat with no playbook', () => {
    expect(playbookDockedBeside(null, 'pb-1')).toBe(false)
    expect(playbookDockedBeside(open(), null)).toBe(false)
  })

  it('is not docked for another playbook, another artifact, or one opened from a list', () => {
    expect(playbookDockedBeside(open(playbookArtifact('pb-2')), 'pb-1')).toBe(false)
    expect(playbookDockedBeside(open(chatRequestArtifact()), 'pb-1')).toBe(false)
    expect(playbookDockedBeside(open(playbookArtifact('pb-1'), true), 'pb-1')).toBe(false)
  })
})

describe('no rail over a playbook opened from a list (LB-279)', () => {
  const open = (artifact = playbookArtifact('pb-1'), fromList = true) => ({ artifact, vi: null, route: '/playbooks/pb-1', fromList })

  it('hides the rail while a playbook from the list fills the window', () => {
    expect(railHiddenFor(open(), true)).toBe(true)
  })

  it('keeps it beside a chat, when nothing is open, and for other artifacts', () => {
    expect(railHiddenFor(open(), false)).toBe(false)
    expect(railHiddenFor(open(playbookArtifact('pb-1'), false), true)).toBe(false)
    expect(railHiddenFor(open(chatRequestArtifact()), true)).toBe(false)
    expect(railHiddenFor(null, true)).toBe(false)
  })
})

describe('the rail keeps the person\'s fold across a reload (LB-511)', () => {
  let saved: Map<string, string>
  beforeEach(() => {
    saved = new Map()
    vi.stubGlobal('window', {
      localStorage: {
        getItem: (k: string) => saved.get(k) ?? null,
        setItem: (k: string, v: string) => void saved.set(k, v),
      },
    })
    useRailStore.setState({ collapsed: false, before: null, folds: 0 })
  })
  afterEach(() => vi.unstubAllGlobals())

  it('opens folded when nothing was saved (LB-562)', () => {
    expect(readStoredRail()).toBe(true)
  })

  it('opens expanded once the person unfolded it', () => {
    storeRail(false)
    expect(readStoredRail()).toBe(false)
  })

  it('remembers a fold and an unfold the person makes', () => {
    rail().toggle()
    expect(readStoredRail()).toBe(true)
    rail().toggle()
    expect(readStoredRail()).toBe(false)
  })

  it('never saves a fold a screen asks for', () => {
    storeRail(false)
    rail().fold()
    expect(rail().collapsed).toBe(true)
    expect(readStoredRail()).toBe(false)
    rail().unfold()
    expect(readStoredRail()).toBe(false)
  })

  it('saves a choice made while a screen holds the fold', () => {
    rail().fold()
    rail().toggle() // they open the rail on Submit with AI
    expect(readStoredRail()).toBe(false)
    rail().toggle() // and fold it again
    expect(readStoredRail()).toBe(true)
  })

  it('reads an unknown saved value as folded', () => {
    saved.set('clavia.rail', 'sideways')
    expect(readStoredRail()).toBe(true)
  })

  it('a storage that throws leaves the rail working and folded', () => {
    vi.stubGlobal('window', {
      localStorage: {
        getItem: () => {
          throw new Error('denied')
        },
        setItem: () => {
          throw new Error('denied')
        },
      },
    })
    expect(readStoredRail()).toBe(true)
    expect(() => storeRail(true)).not.toThrow()
    rail().toggle()
    expect(rail().collapsed).toBe(true)
  })
})
