// The words of a second ask Clavia joined to a request (legal-request.join-channel-ask, LB-944)
// and of lifting it out into a request of its own (legal-request.lift-out-joined-ask, LB-945).
// Kept apart from the page so they can be tested.

import type { LiftOutJoinedAskResult } from '@/data/intakeActions'

/**
 * The label on a joined line: which channel the second ask came on, so legal knows Clavia joined
 * it and nobody confirmed it. A channel the screen does not know is left unnamed.
 */
export const joinedLabel = (channelName?: string | null) =>
  channelName ? `Joined from another ${channelName} thread` : 'Joined from another thread'

/** What the confirm says before a lift, which also writes to the asker in their thread. */
export const LIFT_OUT_CONFIRM = {
  title: 'Lift this ask out into its own request?',
  lead: 'This makes it its own request and tells the asker in their thread.',
  action: 'Lift out',
} as const

export const LIFT_OUT_FAILED = 'This ask could not be lifted out.'

/**
 * How a lift ended, for the toast. `ok` with a number is done. An `ok: false` that names a number
 * was lifted out before (from another page, or a second press): that is no failure, it says where
 * the ask went. Any other `ok: false` is the automation's own reason, written for a person.
 */
export function liftOutOutcome(res: LiftOutJoinedAskResult | undefined): { done: boolean; text: string } {
  if (res?.ok) return { done: true, text: res.number ? `Lifted out as ${res.number}` : 'Lifted out into its own request' }
  if (res?.status === 'lifted' && res.number) return { done: true, text: `Already lifted out as ${res.number}` }
  return { done: false, text: res?.error || LIFT_OUT_FAILED }
}
