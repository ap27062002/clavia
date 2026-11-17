// A guard that must always resolve, never wait forever (LB-913 round 3, found on QA: a
// Commenter by link on a playbook's chat — the stored chat itself, not the `?case=` fallback —
// saw the chat area spin indefinitely). Whatever the exact cause upstream (a lookup that never
// settles, an access check waiting on data a non-owner's request shapes differently), a reader
// is never left looking at a spinner for ever: after a bounded wait, the guard gives up and lets
// the content show, rather than staying blocked on a condition that may never clear.
import { useEffect, useState } from 'react'

/** How long a guard may hold something back before giving up (PageLoader, a hidden chat body). */
export const GUARD_TIMEOUT_MS = 8000

/**
 * `active` (a loading/hiding condition), given up on after `ms` of it being continuously true.
 * Returns the still-active value while under the limit, then `false` once it has run past it —
 * so a caller using this to gate a loader or a hidden element always, eventually, shows its
 * content. Resets the instant `active` turns false on its own (the guard resolving normally).
 */
export function useGiveUpAfter(active: boolean, ms: number = GUARD_TIMEOUT_MS): boolean {
  const [timedOut, setTimedOut] = useState(false)
  useEffect(() => {
    if (!active) {
      setTimedOut(false)
      return
    }
    const timer = setTimeout(() => setTimedOut(true), ms)
    return () => clearTimeout(timer)
  }, [active, ms])
  return active && !timedOut
}

/**
 * `useGiveUpAfter` FAILS OPEN: once it gives up, the thing it was guarding shows, whatever the
 * real answer turns out to be. That is only safe for a guard that may fall back to a known-safe
 * DEFAULT CHOICE — `stillResolving`, above, may safely give up in favour of the playbook's own
 * stored chat id, which is never the wrong chat to open.
 *
 * It is NEVER safe for a guard that decides whether PROTECTED CONTENT shows at all. An access
 * check (a chat's grants, who may read it) must FAIL CLOSED: giving up on an answer that never
 * arrived must say so, never assume "probably fine" and show the content anyway (LB-913 round 4,
 * found by the coordinator's grid: `useGiveUpAfter` on `PlaybookCopilot`'s `hiding` would have
 * shown a stranger's conversation if the access check ever genuinely hung, undoing PR #774's
 * protection — `chat-thread.r.only-the-starter-may-read-it`).
 *
 * `useAccessCheckTimedOut` is the fail-closed shape: it reports whether `active` (a hiding
 * condition driven by an access check) has run past `ms`, without ever touching `active` itself.
 * The caller keeps the content hidden throughout and, once this turns true, shows an error with
 * a way to try again — never the content. `resetKey`, when it changes, restarts the wait (a
 * Retry button bumping a counter), the same way a falling-then-rising `active` restarts
 * `useGiveUpAfter`'s.
 */
export function useAccessCheckTimedOut(active: boolean, ms: number = GUARD_TIMEOUT_MS, resetKey: unknown = undefined): boolean {
  const [timedOut, setTimedOut] = useState(false)
  useEffect(() => {
    if (!active) {
      setTimedOut(false)
      return
    }
    setTimedOut(false)
    const timer = setTimeout(() => setTimedOut(true), ms)
    return () => clearTimeout(timer)
  }, [active, ms, resetKey])
  return timedOut
}
