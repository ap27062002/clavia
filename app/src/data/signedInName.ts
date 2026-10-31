// The signed-in person's NAME, for the screens that show it rather than match on it.
//
// `signedInUser` answers "which row is this person"; this answers "what do we call them".
// They are separate because the second has a correct answer when the first has none: most
// sessions match no member row (only 4 of 24 rows carry a `platform_user_id`), and the
// platform session still knows the person's name.
//
// THIS REPLACES A HARDCODED NAME. The prototype screens — projects, vault, and the
// conversation path that drafts a request — credited their work to `CURRENT_USER`, a
// `'Roger Bennett'` literal left over from the seeded prototype (LB-106). The data layer and
// the nav rail were moved onto the real session first; these were left because the original
// sweep looked for `index.current` and `is_current_user` and a literal name matches neither.
// A seeded request therefore went on claiming Roger submitted it.
//
// The name comes from the PLATFORM SESSION, not a member row, per
// `dec.2026-10-31.intake-people-are-platform-users` — "Everything should work depending on
// the who the logged in user is". The nav rail is the one place that still reads a member
// row's `full_name` first, which that decision leaves standing.

import { useEffect } from 'react'

import { useSignedInUser } from './signedInUser'

/**
 * What we call a session whose name the platform does not give us.
 *
 * Naming nobody beats naming the wrong person, which is the whole of LB-106. It is not an
 * error state: a session with no name is simply one we cannot label.
 */
export const SIGNED_IN_UNKNOWN = 'Signed in'

let published = SIGNED_IN_UNKNOWN

/**
 * The signed-in person's name, for a module that cannot hold a hook.
 *
 * `requestDraft` and `intakeStore` are plain modules behind zustand singletons, reached from
 * store actions rather than from a render, so they cannot call `useSignedInName`. They read
 * this instead. It is whatever the last render published — `SIGNED_IN_UNKNOWN` until the
 * session has loaded once, which is correct rather than stale: before then nobody has been
 * identified.
 *
 * Only ever the signed-in person. It is not a general-purpose store.
 */
export function signedInName(): string {
  return published
}

/**
 * The signed-in person's name, and the publisher of it for `signedInName`.
 *
 * `Shell` calls this, so one mount on any route keeps the plain modules in step.
 */
export function useSignedInName(): string {
  const me = useSignedInUser()
  const name = me.name?.trim() || SIGNED_IN_UNKNOWN
  useEffect(() => {
    published = name
  }, [name])
  return name
}
