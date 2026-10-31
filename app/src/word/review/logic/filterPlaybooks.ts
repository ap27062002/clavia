import type { PlaybookSummary } from '../types'

/** The playbooks whose name holds the search text. */
export function filterPlaybooks<T extends Pick<PlaybookSummary, 'name'>>(
  playbooks: T[],
  query: string,
): T[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return playbooks

  return playbooks.filter((playbook) => playbook.name.toLowerCase().includes(needle))
}
