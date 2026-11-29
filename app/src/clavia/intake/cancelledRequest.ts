// A CANCELLED REQUEST HAS NO PATH TO DRAW (LB-1348,
// legal-request.r.a-cancelled-request-shows-one-line). The requester view's tracker marks where the
// request stands on its path, and the line beside it names who has the request; a cancelled ask is
// nobody's work, so both are replaced by one line. Kept apart from the screen so it can be tested
// without a DOM, as `whoHasIt` is.

/** What the requester view says in place of the tracker and the who-has-it line. */
export const CANCELLED_LINE = 'This request was cancelled.'

/** Whether the request is Cancelled, so the tracker and the who-has-it line give way to one line. */
export function isCancelledRequest(r: { status?: string | null } | null | undefined): boolean {
  return r?.status === 'cancelled'
}
