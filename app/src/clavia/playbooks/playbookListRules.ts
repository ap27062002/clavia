// The Playbooks list's rules for a row's status, testable without rendering the list.

/**
 * Is a row in the status view chosen ('any', 'live', 'draft' or 'archived')? "Any status" is
 * every playbook still in use: an archived one is put away, and shows under Archived only (PB-20).
 */
export const inStatusView = (view: string, status: string | undefined) => {
  const st = status ?? 'draft'
  return view === 'any' ? st !== 'archived' : st === view
}

/**
 * The row-menu items an archived playbook does not offer (PB-10): it is read-only until it
 * is restored, so there is no chat to edit it in and no audience to change.
 */
export const NOT_FOR_ARCHIVED: ReadonlySet<string> = new Set(['Edit with Chat', 'Share'])
