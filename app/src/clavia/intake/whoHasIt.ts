// WHO HAS THE REQUEST, as the requester view says it (LB-343,
// feat.intake-requester-view.scope.status-words).
//
// A person named as assignee has it. With nobody named, a request a routing rule handed to
// Clavia is Clavia's: `legal_request.delegatedTo` says so (legal-request.f.delegated-to) —
// `clavia` end to end, `clavia_first_pass` a first pass before a lawyer. Reading only the
// assignee made such a request say it was waiting to be picked up while its timeline said
// Clavia had it.
//
// `delegatedTo`, not `handling`: handling is what the rule asked for when the request came in
// and is never cleared. Giving the request to a person clears `clavia` but leaves
// `clavia_first_pass` alone (legal-request.f.delegated-to), which is why the assignee is read
// first: a named person always wins over a first pass.

export type WhoHasIt = { kind: 'person'; name: string } | { kind: 'clavia'; name: 'Clavia' } | null

export function whoHasIt(r: { assignee_name?: string | null; delegated_to?: string | null }): WhoHasIt {
  const name = r.assignee_name?.trim()
  if (name) return { kind: 'person', name }
  if (r.delegated_to === 'clavia' || r.delegated_to === 'clavia_first_pass') return { kind: 'clavia', name: 'Clavia' }
  return null
}
