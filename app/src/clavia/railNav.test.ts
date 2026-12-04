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
    expect(navFor(true).map((item) => item.label)).toEqual(['New Chat', 'Playbooks', 'Templates', 'Intake', 'Repository', 'Review Tables'])
    expect(navFor(true).find((item) => item.label === 'Repository')).toMatchObject({ to: '/repository', icon: 'vault', legalOnly: true })
  })

  // feat.review-tables-list.scope.menu-item, dec.2026-11-30.review-tables-is-in-the-rail:
  // a top-level rail item after the Repository, for Legal roles only
  it('adds Review Tables right after Repository for a Legal role, and for nobody else', () => {
    const legal = navFor(true).map((item) => item.label)
    expect(legal.indexOf('Review Tables')).toBe(legal.indexOf('Repository') + 1)
    expect(navFor(true).find((item) => item.label === 'Review Tables')).toMatchObject({
      to: '/review-tables',
      icon: 'review-tables',
      legalOnly: true,
    })
    expect(navFor(false).some((item) => item.label === 'Review Tables')).toBe(false)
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
  it.each(['/', '/intake', '/intake/RQ-1', '/intake/RQ-1/ask', '/playbooks', '/playbooks/nda', '/chat/c/abc', '/chat/t1', '/history', '/settings', '/settings/x', '/review', '/assistant', '/requestsx', '/vault', '/vault/v1', '/repository', '/repository/d1', '/review-tables', '/templates', '/templates/x', '/templates/x/use', '/templates/new'])(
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

// feat.review-tables-list.scope.menu-item: the Review Tables list is Legal-only too
describe('Review Tables is a Legal-only section', () => {
  it.each(['/review-tables', '/review-tables/', '/Review-Tables'])('%s is Legal-only', (path) => {
    expect(inLegalOnlySection(path)).toBe(true)
  })
  it.each(['/', '/playbooks', '/review', '/review-tablesx'])('%s is not', (path) => {
    expect(inLegalOnlySection(path)).toBe(false)
  })
})
