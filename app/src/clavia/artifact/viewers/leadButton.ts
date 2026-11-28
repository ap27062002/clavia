// The button that leads a playbook's header, by how it was opened: its link page leads with
// Home, or Back when a row of the Playbooks list opened it (the enterprise chat's
// getNavButton, Back winning); a playbook opened over the list leads with Back to Playbooks;
// one beside a chat has none.
import type { OpenArtifact } from '@/clavia/artifact/artifactStore'

export type LeadButton = { label: 'Home' | 'Back' | 'Back to Playbooks'; icon: 'home' | 'back' }

export function leadButton(open: Pick<OpenArtifact, 'page' | 'fromList'>): LeadButton | null {
  if (open.page) return open.fromList ? { label: 'Back', icon: 'back' } : { label: 'Home', icon: 'home' }
  return open.fromList ? { label: 'Back to Playbooks', icon: 'back' } : null
}

/** Where closing a playbook goes, as its header's Close does (canvas.close.r.a-canvas-opened-from-a-list-closes-back-to-the-list):
 *  the list that opened it, the start for a link page opened by its link, nowhere for one beside a chat. */
export function closeTo(open: Pick<OpenArtifact, 'page' | 'fromList'>): string | null {
  if (open.page) return open.fromList ? '/playbooks' : '/'
  return open.fromList ? '/playbooks' : null
}
