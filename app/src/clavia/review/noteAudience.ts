// A clause note and who it is for (LB-163). The logic half: pure, so it is tested.
//
// WHY A MODULE OF ITS OWN, and not functions inside `ClauseNotes.tsx`. The test runner is
// `environment: 'node'` and takes `src/**/*.test.ts` only, so nothing that imports React can
// be covered. `./mentions.ts` beside the intake composer is the same split for the same
// reason: every decision lives here and the component only draws it.
//
// THE AUDIENCE IS THE PRODUCT'S POSITION ON COMMENTING: a note is either your team's or the
// other side's, and there is no third thing. It is modelled as a two-value union rather than
// the prototype's `internal: true/false` because a boolean named after one of its two states
// reads backwards at every call site (`internal: false` to mean "for them"), and because a
// union is what a stored column would want if one ever existed.
//
// WHAT IS NOT KEPT, and must not be implied. No field anywhere holds the audience:
// `legal_comment`'s sixteen columns have nothing of the kind, and `legal_activity`'s
// `internal` flag is a different question (it means the REQUESTER may read the line, not the
// counterparty). So these notes live for as long as the screen is open, exactly as the
// margin note did before, and `audienceHint` below is deliberately not the prototype's
// "Goes to the other side as a Word comment" — nothing on this screen writes a Word comment.
// See q.legal-comment-what-for-them-does in the book.

/** Who a note is for. Two states, because the product has two. */
export type NoteAudience = 'internal' | 'theirs'

export interface ClauseNote {
  id: string
  text: string
  audience: NoteAudience
  /** the person's display name, as the screen knows it */
  by: string
  at: number
}

/** clause_key → its notes, oldest first. */
export type ClauseNotes = Record<string, ClauseNote[]>

export const AUDIENCE_ORDER: NoteAudience[] = ['internal', 'theirs']

export const AUDIENCE_LABEL: Record<NoteAudience, string> = {
  internal: 'Internal',
  theirs: 'For them',
}

/**
 * The tooltip on each side of the toggle.
 *
 * `theirs` says "meant for" and NOT "goes to", because the second would be a promise the app
 * does not keep: the Word add-in writes a real comment into the document
 * (`word/engine/apply/word/comment.ts`), but it is driven by the apply mode, nothing on this
 * screen reaches it, and no answer in the book says a note marked for them should become one.
 */
export const AUDIENCE_HINT: Record<NoteAudience, string> = {
  internal: 'Only your team sees this',
  theirs: 'Meant for the other side',
}

/**
 * What the composer admits, above the Save control.
 *
 * THIS SENTENCE IS THE WHOLE OF WHAT KEEPS THE TOGGLE HONEST. `conv.not-built-yet` sorts
 * unbuilt controls into shapes and puts this composer in the second one — a control whose
 * choice looks as though it landed — which it calls worse than a stub, because the feedback
 * is a false confirmation rather than an admission. The share dialog is the same shape, and
 * the book holds it up as the one that handles it properly, by saying so in its own words
 * (`ShareChat.tsx:524 "Sharing is not live yet: these choices stay in this browser and give
 * nobody access."`). This follows it.
 *
 * "YET" IS DELIBERATE, and only defensible because of the second sentence. The thing is
 * blocked, not impossible: `legal_comment` needs a field and `Change Comment` needs to carry
 * it. conv.not-built-yet.r.a-stub-says-what-it-waits-for asks the message to NAME what it
 * waits for, so it does, and "yet" then promises nothing that is not owed.
 *
 * It lives here rather than in the component so a test can hold it to all of that.
 */
export const NOT_SAVED_NOTICE =
  'Who sees this is not saved yet: the choice stays in this browser and is gone on reload. ' +
  'It is waiting on a field for the audience on the comment record. ' +
  'Your words are kept — they go to the contract’s history.'

/** What a saved note's badge adds, so the audience word alone does not read as recorded. */
export const NOT_SAVED_MARK = '· not saved'

/** The composer's placeholder, which changes with the audience. */
export const placeholderFor = (audience: NoteAudience): string =>
  audience === 'internal' ? 'Note for your team…' : 'Comment for the other side…'

/** The chip's label. The playbook's wording is only ever offered for a note to them. */
export const chipLabelFor = (audience: NoteAudience): string =>
  audience === 'internal' ? 'Use the playbook’s wording' : 'Use the playbook’s comment'

/** `3 notes`, `1 note` — the clause row's bubble, and its title. */
export const noteCountLabel = (n: number): string => `${n} ${n === 1 ? 'note' : 'notes'}`

/** True when any note on the clause is for the other side: the connector goes gold. */
export const hasShared = (notes: readonly ClauseNote[] | undefined): boolean =>
  (notes ?? []).some((n) => n.audience === 'theirs')

/** How many notes sit on a clause. */
export const noteCount = (notes: ClauseNotes, clauseKey: string): number =>
  (notes[clauseKey] ?? []).length

/**
 * The wording on offer for a clause, or '' when the playbook has none.
 *
 * It is OFFERED and never pre-filled. The composer opens empty on purpose: a box that already
 * holds words gets them sent unread, and the playbook's sentence is a suggestion about a
 * clause, not a note somebody wrote.
 */
export const suggestedWording = (
  clause: { options?: { text?: string }[] | null; concede?: string | null; need?: string | null },
): string => clause.options?.[0]?.text || clause.concede || clause.need || ''

/**
 * A new note's id. Taken from the clock and a counter, because two notes added inside one
 * millisecond would otherwise share an id and React would draw one of them twice.
 */
let seq = 0
export const newNoteId = (now: number = Date.now()): string => `n${now}-${++seq}`

/** Only for tests: put the counter back so ids are predictable. */
export const resetNoteIds = () => {
  seq = 0
}

/** Add a note to a clause. Empty and whitespace-only text adds nothing. */
export function addNote(
  notes: ClauseNotes,
  clauseKey: string,
  note: Omit<ClauseNote, 'id' | 'at'> & { id?: string; at?: number },
): ClauseNotes {
  const text = note.text.trim()
  if (!text) return notes
  const made: ClauseNote = {
    id: note.id ?? newNoteId(),
    text,
    audience: note.audience,
    by: note.by,
    at: note.at ?? Date.now(),
  }
  return { ...notes, [clauseKey]: [...(notes[clauseKey] ?? []), made] }
}

/**
 * Change a note's words, its audience, or both.
 *
 * Emptying the text DELETES it, as the prototype does: a saved note with nothing in it is not
 * a state the margin can draw, and making the person press Delete instead would be a second
 * way to say the same thing.
 */
export function editNote(
  notes: ClauseNotes,
  clauseKey: string,
  id: string,
  change: { text?: string; audience?: NoteAudience },
): ClauseNotes {
  const list = notes[clauseKey]
  if (!list) return notes
  const text = change.text === undefined ? undefined : change.text.trim()
  if (text === '') return removeNote(notes, clauseKey, id).notes
  const next = list.map((n) =>
    n.id === id ? { ...n, ...(text === undefined ? {} : { text }), ...(change.audience ? { audience: change.audience } : {}) } : n,
  )
  return { ...notes, [clauseKey]: next }
}

/**
 * Take a note off a clause, and hand back what is needed to put it back exactly where it was.
 * The Undo in the toast is why the index comes back with it.
 */
export function removeNote(
  notes: ClauseNotes,
  clauseKey: string,
  id: string,
): { notes: ClauseNotes; undo: { note: ClauseNote; at: number } | null } {
  const list = notes[clauseKey]
  if (!list) return { notes, undo: null }
  const at = list.findIndex((n) => n.id === id)
  if (at < 0) return { notes, undo: null }
  const next = list.filter((n) => n.id !== id)
  const trimmed: ClauseNotes = { ...notes }
  if (next.length) trimmed[clauseKey] = next
  else delete trimmed[clauseKey]
  return { notes: trimmed, undo: { note: list[at], at } }
}

/** Put a removed note back at the position it came from. */
export function restoreNote(
  notes: ClauseNotes,
  clauseKey: string,
  undo: { note: ClauseNote; at: number },
): ClauseNotes {
  const list = [...(notes[clauseKey] ?? [])]
  list.splice(Math.min(undo.at, list.length), 0, undo.note)
  return { ...notes, [clauseKey]: list }
}

/**
 * What a keypress in the composer means.
 *
 * Cmd/Ctrl+Enter saves and Escape cancels, which is the prototype's contract and NOT the
 * intake composer's (there a bare Enter sends). The difference is deliberate: a clause note
 * is written beside a paragraph of a contract and runs to several lines, so Enter has to be
 * a newline.
 */
export function composerKey(e: {
  key: string
  metaKey?: boolean
  ctrlKey?: boolean
}): 'save' | 'cancel' | null {
  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) return 'save'
  if (e.key === 'Escape') return 'cancel'
  return null
}
