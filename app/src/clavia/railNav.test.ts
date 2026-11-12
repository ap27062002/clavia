import { describe, expect, it } from 'vitest'
import { HIDDEN_THIS_PHASE, inHiddenSection, NAV } from './railNav'

describe('the main menu this phase (LB-573)', () => {
  it('lists New Chat, Playbooks and Intake, in that order', () => {
    expect(NAV.map((item) => item.label)).toEqual(['New Chat', 'Playbooks', 'Intake'])
  })

  it('lists none of the sections out of this phase', () => {
    expect(NAV.filter((item) => HIDDEN_THIS_PHASE.has(item.to))).toEqual([])
    expect([...HIDDEN_THIS_PHASE].sort()).toEqual(['/agents', '/projects', '/requests', '/templates', '/vault'])
  })
})

// LB-623: the router sends an address in a hidden section to New Chat (App.tsx ThisPhaseOnly)
describe('an address in a section out of this phase opens New Chat (LB-623)', () => {
  it.each(['/requests/new', '/requests', '/requests/', '/Requests/RQ-1', '/templates/x', '/templates/x/use', '/vault/v1', '/vault', '/projects/p1', '/projects', '/agents', '/agents/a1'])(
    '%s is in a hidden section',
    (path) => {
      expect(inHiddenSection(path)).toBe(true)
    },
  )

  it.each(['/', '/intake', '/intake/RQ-1', '/intake/RQ-1/ask', '/playbooks', '/playbooks/nda', '/chat/c/abc', '/chat/t1', '/history', '/settings', '/settings/x', '/review', '/assistant', '/requestsx', '/vaults'])(
    '%s opens as addressed',
    (path) => {
      expect(inHiddenSection(path)).toBe(false)
    },
  )
})
