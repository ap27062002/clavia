// Who outside legal a note reaches, for the toast after legal posts one (LB-318).
//
// legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names: a note that names the
// person who asked or a stakeholder on the request is shown to that person under Messages in
// their requester view (pm:answers.md "A note that @mentions the requester or a non-legal
// stakeholder is shown to that person in the requester view under Messages"). List Activity
// (gated) v5 sends a line to the submitter or a deal-team member it names, and to nobody else
// outside legal, so those are the people the toast names.

export interface NoteMention {
  userId?: string
  name?: string
}

export interface NoteRequest {
  submitter_user_id?: string
  deal_team?: { user_id?: string }[]
}

/** The names of the people a note reaches outside legal's own pages, in the order named. */
export function noteReaches(mentions: readonly NoteMention[], request: NoteRequest): string[] {
  const onIt = new Set(
    [request.submitter_user_id, ...(request.deal_team ?? []).map((p) => p?.user_id)].filter(
      (id): id is string => !!id,
    ),
  )
  const names: string[] = []
  for (const m of mentions) {
    const name = m.name?.trim()
    if (m.userId && name && onIt.has(String(m.userId)) && !names.includes(name)) names.push(name)
  }
  return names
}

/** The toast after legal posts a note: who it reaches, or that it stays inside legal. */
export function notePostedToast(names: readonly string[]): string {
  if (!names.length) return 'Posted. This stays inside legal.'
  const who = names.length === 1 ? names[0] : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
  return `Posted. ${who} can see this.`
}
