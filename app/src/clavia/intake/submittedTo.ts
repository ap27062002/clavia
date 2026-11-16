// WHO HAS A REQUEST JUST SUBMITTED, as the form's confirmation names it.
//
// Most requests are routed by the gated wrapper's call to Route Request, whose answer comes
// back as `route`. A request raised by somebody on the legal team is theirs as it is stored and
// no routing rule runs over it (LB-867,
// legal-intake-settings.legal-intake-create-request.r.a-request-legal-raises-is-theirs-at-once,
// ...r.what-else-a-legal-raised-request-gets-from-routing), so the owner may come back on the
// stored row (`request.assigneeName`) instead. Reading only `route` made such a request say it
// waits in Unassigned while the list showed its raiser under Assigned to.

import type { CreateRequestResult } from '@/data/intakeActions'

export function submittedTo(created: Pick<CreateRequestResult, 'route' | 'request'>): string | undefined {
  const routed = created.route?.assigneeName?.trim()
  if (routed) return routed
  const stored = created.request?.assigneeName
  return typeof stored === 'string' && stored.trim() ? stored.trim() : undefined
}
