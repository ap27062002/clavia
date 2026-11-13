// Whose paper a new request starts from, read from what the form holds rather than guessed
// from one half of it (LB-189).
//
// The form used to read `files.length ? 'theirs' : 'ours'`. Two asks came out wrong: our
// template picked alongside their draft reported theirs and said nothing about the template,
// and an empty form claimed our paper when the request started from no paper at all.
//
// It is not a label. Create Request derives the pipeline from `paper` — theirs walks the
// review ladder, ours the draft one — and Settings › Routing rules carry conditions on it,
// such as "NDAs on our paper". A guessed value routes the request to the wrong person.

/** `legal_request.paper` — the closed pair the object declares (kind.legal-request-paper). */
export type Paper = 'ours' | 'theirs'

/** The two routes the form offers, as the counts it holds when Submit is pressed. */
export interface PaperChoice {
  /** our live templates picked; each goes in as `whose: 'clavia'` */
  templates: number
  /** their finished uploads; each goes in as `whose: 'theirs'` */
  theirFiles: number
}

/**
 * Both routes can be taken at once — legal often sends our template and already holds their
 * draft — and their paper wins that tie, for two reasons that agree: the negotiation starts
 * from their document, so the work is a review and not a drafting job; and Create Request
 * reaches the same answer unaided, its own fallback reading files before templates
 * (`be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json` — "paper = !files.isEmpty()
 * ? 'theirs' : (!templateIds.isEmpty() ? 'ours' : ...)"). The template still goes in as ours,
 * as its own document row, so choosing it is not lost.
 *
 * Neither route gives `undefined`, never `'ours'`: a request that starts from no paper must
 * not claim ours. The key is then dropped from the call, and Create Request decides it from
 * the type, which is the only evidence left. Both callers accept an absent value — it is
 * optional on the gated wrapper, and the strict validator refuses only a value that is
 * present and outside the pair.
 */
export function paperOf({ templates, theirFiles }: PaperChoice): Paper | undefined {
  if (theirFiles > 0) return 'theirs'
  if (templates > 0) return 'ours'
  return undefined
}

/**
 * The papers the submit could not add, named with their reason (LB-561, legal-document.add.k.
 * asker-still-submitting): the submit run adds the asker's papers itself and answers one entry
 * per paper sent, in order. `null` when it answered none, a server from before: the form then
 * adds them one by one, as it did.
 */
export function papersNotAdded(sent: { name: string }[], answered: { name?: string; documentId?: string; error?: string }[] | undefined): string[] | null {
  if (!Array.isArray(answered)) return null
  return sent.flatMap((p, i) => {
    const a = answered[i]
    if (a?.documentId && !a.error) return []
    return [`${a?.name || p.name}: ${a?.error || 'could not be added'}`]
  })
}
