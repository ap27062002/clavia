import { describe, expect, it } from 'vitest'
import { HIDDEN_THIS_PHASE, NAV } from './railNav'

describe('the main menu this phase (LB-573)', () => {
  it('lists New Chat, Playbooks and Intake, in that order', () => {
    expect(NAV.map((item) => item.label)).toEqual(['New Chat', 'Playbooks', 'Intake'])
  })

  it('lists none of the sections out of this phase', () => {
    expect(NAV.filter((item) => HIDDEN_THIS_PHASE.has(item.to))).toEqual([])
    expect([...HIDDEN_THIS_PHASE].sort()).toEqual(['/agents', '/projects', '/requests', '/templates', '/vault'])
  })
})
