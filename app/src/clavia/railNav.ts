// The rail's main menu, kept apart from Shell so what it lists can be tested without drawing it.
import type { NavIconName } from '@/clavia/icons'

export interface NavItem {
  to: string
  label: string
  icon: NavIconName
  primary?: boolean
  /**
   * Shown to Legal roles only. A person without one does not see the item at all, and its
   * address opens New Chat (legal-repository-document.r.only-legal-roles-use-the-repository).
   */
  legalOnly?: boolean
}

// The reference's NAV (app.js). Contracts is the module once called Requests;
// its route keeps the old name, as it does in the reference.
// REPOSITORY sits after Intake, where the Vault was, and replaces it
// (legal-repository-document.r.where-the-repository-sits). It keeps the Vault's glyph, as the
// prototype draws it (prototype/src/app.js NAV); an old /vault link opens it (App.tsx).
const ALL_NAV: NavItem[] = [
  { to: '/', label: 'New Chat', icon: 'plus', primary: true },
  { to: '/playbooks', label: 'Playbooks', icon: 'playbooks' },
  { to: '/templates', label: 'Templates', icon: 'templates' },
  { to: '/intake', label: 'Intake', icon: 'intake' },
  { to: '/repository', label: 'Repository', icon: 'vault', legalOnly: true },
  // REVIEW TABLES sits after the Repository, for Legal roles only
  // (dec.2026-11-30.review-tables-is-in-the-rail, feat.review-tables-list.scope.menu-item)
  { to: '/review-tables', label: 'Review Tables', icon: 'review-tables', legalOnly: true },
  { to: '/agents', label: 'Agents', icon: 'agents' },
  { to: '/requests', label: 'Contracts', icon: 'requests' },
  { to: '/projects', label: 'Projects', icon: 'projects' },
]

/**
 * Sections out of this phase (LB-573). Their menu entries go, and since LB-623 so do their
 * addresses: one typed, bookmarked or returned to after sign-in opens New Chat (App.tsx). A
 * request's form still reads the templates' data. A section comes back by leaving this list.
 * The Vault is not here: it is gone, and its old addresses open the Repository instead.
 * Templates came back on 2026-11-26, shown to everyone signed in, between Playbooks and Intake
 * (feat.templates-list.scope.menu-item, dec.2026-11-26.templates-is-in-the-menu-now).
 */
export const HIDDEN_THIS_PHASE: ReadonlySet<string> = new Set(['/agents', '/requests', '/projects'])

/** Whether an address is in a section out of this phase: the section's own page or any under it. */
export function inHiddenSection(pathname: string): boolean {
  // lower case, as the router matches a path whatever its case
  const path = pathname.toLowerCase()
  for (const to of HIDDEN_THIS_PHASE) if (path === to || path.startsWith(`${to}/`)) return true
  return false
}

/** Every item this phase shows to someone; the Legal-only ones are among them. */
export const NAV: NavItem[] = ALL_NAV.filter((item) => !HIDDEN_THIS_PHASE.has(item.to))

/** The menu one person sees: the Legal-only items only for a Legal role. */
export function navFor(isLegal: boolean): NavItem[] {
  return NAV.filter((item) => isLegal || !item.legalOnly)
}

/** Whether an address is in a section only Legal roles may open: its own page or any under it. */
export function inLegalOnlySection(pathname: string): boolean {
  const path = pathname.toLowerCase()
  return NAV.some((item) => item.legalOnly && (path === item.to || path.startsWith(`${item.to}/`)))
}
