import { describe, expect, it } from 'vitest'
import { HIDDEN_THIS_PHASE, inHiddenSection, inLegalOnlySection, NAV, navFor } from './railNav'

describe('the main menu this phase (LB-573)', () => {
  // feat.templates-list.scope.menu-item: Templates between Playbooks and Intake, for everyone signed in
  it('lists New Chat, Playbooks, Templates and Intake for someone without a Legal role', () => {
    expect(navFor(false).map((item) => item.label)).toEqual(['New Chat', 'Playbooks', 'Templates', 'Intake'])
    expect(navFor(false).find((item) => item.label === 'Templates')).toMatchObject({ to: '/templates', icon: 'templates' })
  })

  // legal-repository-document.r.where-the-repository-sits: after Intake, where the Vault was
  it('adds Repository after Intake for a Legal role, at /repository', () => {
    expect(navFor(true).map((item) => item.label)).toEqual(['New Chat', 'Playbooks', 'Templates', 'Intake', 'Repository'])
    expect(navFor(true).find((item) => item.label === 'Repository')).toMatchObject({ to: '/repository', icon: 'vault', legalOnly: true })
  })

  it('has no Vault item any more', () => {
    expect([...navFor(true), ...navFor(false)].some((item) => item.to === '/vault' || item.label === 'Vault')).toBe(false)
  })

  it('lists none of the sections out of this phase', () => {
    expect(NAV.filter((item) => HIDDEN_THIS_PHASE.has(item.to))).toEqual([])
    expect([...HIDDEN_THIS_PHASE].sort()).toEqual(['/agents', '/projects', '/requests'])
  })
})

// LB-623: the router sends an address in a hidden section to New Chat (App.tsx ThisPhaseOnly)
describe('an address in a section out of this phase opens New Chat (LB-623)', () => {
  it.each(['/requests/new', '/requests', '/requests/', '/Requests/RQ-1', '/projects/p1', '/projects', '/agents', '/agents/a1'])(
    '%s is in a hidden section',
    (path) => {
      expect(inHiddenSection(path)).toBe(true)
    },
  )

  // /vault is not hidden: App.tsx sends it, and /vault/:id, to the Repository list
  it.each(['/', '/intake', '/intake/RQ-1', '/intake/RQ-1/ask', '/playbooks', '/playbooks/nda', '/chat/c/abc', '/chat/t1', '/history', '/settings', '/settings/x', '/review', '/assistant', '/requestsx', '/vault', '/vault/v1', '/repository', '/repository/d1', '/templates', '/templates/x', '/templates/x/use', '/templates/new'])(
    '%s opens as addressed',
    (path) => {
      expect(inHiddenSection(path)).toBe(false)
    },
  )
})

// legal-repository-document.r.only-legal-roles-use-the-repository: App.tsx LegalOnly
describe('the Repository is a Legal-only section', () => {
  it.each(['/repository', '/repository/', '/Repository', '/repository/d1'])('%s is Legal-only', (path) => {
    expect(inLegalOnlySection(path)).toBe(true)
  })
  it.each(['/', '/intake', '/repositoryx', '/vault', '/playbooks'])('%s is not', (path) => {
    expect(inLegalOnlySection(path)).toBe(false)
  })
})
