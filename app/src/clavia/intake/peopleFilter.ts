// The Intake list's two people filters, Assigned to and Submitted by: the choices each menu offers,
// in order, and what a tick does (feat.intake-list.scope.filters,
// dec.2026-11-16.intake-people-filters-end-with-other-people, Atlas LB-900).
import { OTHER_PEOPLE, UNASSIGNED, type RequestFilters } from '@/data'

export type PeopleKey = 'assignees' | 'submitters'

/** A choice that stands alone in its filter: the read's filters only AND, so it cannot be "or Grace". */
const ALONE: Record<PeopleKey, readonly string[]> = {
  assignees: [UNASSIGNED, OTHER_PEOPLE],
  submitters: [OTHER_PEOPLE],
}

/**
 * The ticked values after one press. A person adds to the people ticked; Unassigned and Other
 * people each clear the rest, and a person clears them.
 */
export function togglePeople(key: PeopleKey, on: readonly string[], value: string): string[] {
  if (on.includes(value)) return on.filter((x) => x !== value)
  if (ALONE[key].includes(value)) return [value]
  return [...on.filter((x) => !ALONE[key].includes(x)), value]
}

export interface PeopleChoice {
  key: string
  label: string
  kind: 'nobody' | 'person' | 'others'
}

/**
 * The menu's choices, in order: Unassigned first (Assigned to only), then you marked (You), then
 * every other user of the app, then Other people last. Other people is left out until the app's
 * users have loaded: before then there is no list for it to leave out.
 */
export function peopleChoices(
  key: PeopleKey,
  users: readonly { id: string; name: string }[],
  meId: string | undefined,
  usersLoaded: boolean,
): PeopleChoice[] {
  const people = [...users]
    .sort((a, b) => Number(b.id === meId) - Number(a.id === meId))
    .map((u): PeopleChoice => ({ key: u.id, label: u.id === meId ? `${u.name} (You)` : u.name, kind: 'person' }))
  return [
    ...(key === 'assignees' ? [{ key: UNASSIGNED, label: 'Unassigned', kind: 'nobody' as const }] : []),
    ...people,
    ...(usersLoaded && users.length > 0 ? [{ key: OTHER_PEOPLE, label: 'Other people', kind: 'others' as const }] : []),
  ]
}

/**
 * The filters with the app's users' ids added when Other people is ticked in either filter, and
 * only then, so every other read (and its cache key) is the same whether or not the users have
 * loaded.
 */
export function withAppUsers(filters: RequestFilters, appUserIds: readonly string[]): RequestFilters {
  const others = filters.assignees?.includes(OTHER_PEOPLE) || filters.submitters?.includes(OTHER_PEOPLE)
  return others ? { ...filters, appUserIds: [...appUserIds] } : filters
}
