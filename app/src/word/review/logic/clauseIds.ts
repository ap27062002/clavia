/** A clause id made from its title, never from its place in the list. */
export function clauseIdFromTitle(title: string): string {
  return `clause-${title.trim().toLowerCase().replace(/\s+/gu, '-')}`
}
