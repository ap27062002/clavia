// The rail's main menu, kept apart from Shell so what it lists can be tested without drawing it.
import type { NavIconName } from '@/clavia/icons'

export interface NavItem {
  to: string
  label: string
  icon: NavIconName
  primary?: boolean
}

// The reference's NAV (app.js). Contracts is the module once called Requests;
// its route keeps the old name, as it does in the reference.
const ALL_NAV: NavItem[] = [
  { to: '/', label: 'New Chat', icon: 'plus', primary: true },
  { to: '/playbooks', label: 'Playbooks', icon: 'playbooks' },
  { to: '/templates', label: 'Templates', icon: 'templates' },
  { to: '/intake', label: 'Intake', icon: 'intake' },
  { to: '/agents', label: 'Agents', icon: 'agents' },
  { to: '/vault', label: 'Vault', icon: 'vault' },
  { to: '/requests', label: 'Contracts', icon: 'requests' },
  { to: '/projects', label: 'Projects', icon: 'projects' },
]

/**
 * Sections out of this phase (LB-573). Only their menu entries go: their routes stay, because
 * other screens still link in, a request's form reads the templates, and a chat card opens one.
 * A section comes back by leaving this list.
 */
export const HIDDEN_THIS_PHASE: ReadonlySet<string> = new Set(['/templates', '/agents', '/vault', '/requests', '/projects'])

export const NAV: NavItem[] = ALL_NAV.filter((item) => !HIDDEN_THIS_PHASE.has(item.to))
