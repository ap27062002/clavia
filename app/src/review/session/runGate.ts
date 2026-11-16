import type { RunWatch } from './store'

/**
 * What pressing Run on a playbook does while `going` is the run already going in the pane, if any
 * (legal-document.run-playbook.r.one-run-at-a-time, B4.1): `start` a run, `show` the playbook
 * without running it (its own run is the one going, or it was reviewed already), or `refuse`,
 * because another playbook's run is going and a second would drop it.
 */
export function onRunPressed(going: RunWatch | undefined, playbookId: string, isReviewed: boolean): 'start' | 'show' | 'refuse' {
  if (going) return going.playbookId === playbookId ? 'show' : 'refuse'
  return isReviewed ? 'show' : 'start'
}

/** Whether Re-run may start a run: never while one goes in the pane (B4.1). */
export function mayRerun(going: RunWatch | undefined): boolean {
  return !going
}
