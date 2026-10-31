// The Overview's summary, computed (LB-129).
//
// It used to be READ and never written. `ai_summary_intro` and `ai_summary_points` are fields
// on the request that no automation on the tenant fills, so the block was gated on
// `r.ai_summary_intro &&` and simply never rendered — the Overview's headline feature was
// invisible on every request.
//
// The prototype does not store it either: `mxSummary` (modules-work.js:1644) computes it from
// the request each time it draws. So this is a port of that, not a new idea, and it needs no
// backend.
//
// PURE, because the thing that can be wrong is the SENTENCES, not the plumbing — a summary
// that says "due in -3 days" or names a document that is not the newest one is wrong in a way
// no typecheck catches.
//
// Two of the prototype's points are deliberately not ported: `Negotiation` needs a round
// record, which does not exist here, and `Review` needs the first-pass flags, which do not
// either. Inventing either would mean printing a confident sentence about something the app
// cannot see.
import type { RequestActivityRow, RequestRow } from '@/data'

export interface SummaryPoint {
  lead: string
  text: string
}
export interface Summary {
  intro: string
  points: SummaryPoint[]
}

/**
 * What each type of request is actually asking for, in the requester's words rather than ours.
 *
 * KEYED ON THE CODE, NOT THE LABEL. `RequestRow.type` is this app's code (`nda`), mapped from
 * the legal object's label by `fromLegalType` — see the note on the field. The first version
 * of this file keyed on the labels the prototype uses, where `r.type` IS the label, so on
 * every real request `WANTS[r.type]` was undefined and the intro read "needs help" rather
 * than "needs an NDA". The tests missed it because the fixture passed a label too, which made
 * them agree with the bug instead of catching it.
 */
const WANTS: Record<string, string> = {
  nda: 'an NDA',
  contract_review: 'a contract reviewed',
  drafting: 'an agreement drafted',
  advice: 'an answer to a question',
  termination: 'an agreement ended',
  privacy: 'privacy terms agreed',
  signature: 'an agreement signed',
}

/** The one type whose question matters more than its documents — again, the CODE. */
const ADVICE = 'advice'

/** Whole days from today to `due`, both taken at local midnight so a time of day cannot
 *  make "today" read as yesterday. */
export function daysTo(due: number | undefined, now: Date): number | null {
  if (typeof due !== 'number' || !Number.isFinite(due)) return null
  const d = new Date(due)
  const a = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  const b = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  return Math.round((a - b) / 86_400_000)
}

/** "Due tomorrow", "Was due 3 days ago" — the short form, for the Timing point. */
export function dueShort(days: number | null, done: boolean): string {
  if (done) return 'Done'
  if (days === null) return 'No due date'
  if (days < 0) return `Was due ${days === -1 ? 'yesterday' : `${-days} days ago`}`
  if (days === 0) return 'Due today'
  if (days === 1) return 'Due tomorrow'
  return `Due in ${days} days`
}

/** Cut on a word boundary and mark it, so a snippet never ends mid-word. */
export function clip(text: string, max: number): string {
  const t = text.trim()
  if (t.length <= max) return t
  return `${t.slice(0, max - 1).replace(/\s+\S*$/, '')}…`
}

const deExt = (title: string) => title.replace(/\.(docx?|pdf|txt|md)$/i, '')

/**
 * A document, as the summary needs it. ALREADY ORDERED NEWEST FIRST by the caller.
 *
 * It does not sort. The Documents tab orders on the newest version's `when`, which is a real
 * ISO timestamp, so that order is correct and this follows it. A second ordering here would
 * let the summary call one document the latest while the list below it named another, and two
 * answers on one screen is worse than one in two places.
 */
export interface SummaryDoc {
  title: string
  versions: number
  /** the newest version's name, which says whose paper it is */
  latestName?: string
  latestBy?: string
  /** when the newest version arrived, already said the way the app says times elsewhere */
  when?: string
}

/**
 * The summary, as an intro and a few points.
 *
 * `now` is passed in rather than read, so the tests are not hostage to the clock.
 */
export function requestSummary(
  r: RequestRow,
  docs: SummaryDoc[],
  activity: RequestActivityRow[],
  index: { name: (ref?: string) => string | null },
  now: Date,
  /**
   * How many documents the request has IN ALL. Passed separately because the caller hands in
   * the three the Overview lists, not every one — counting `docs` said "3 documents in all"
   * on a request with five.
   */
  total = docs.length,
): Summary {
  const who = r.submitter_name ?? 'Someone'
  const wants = WANTS[r.type ?? ''] ?? 'help'
  const cp = r.counterparty_info?.name
  const deal = r.deal_info?.name
  const intro = `${who}${r.team ? ` in ${r.team}` : ''} needs ${wants}${cp ? ` with ${cp}` : ''}${deal ? ` for the ${deal} deal` : ''}.`

  const assignee = index.name(r.assignee) ?? r.assignee_name ?? null
  const hasIt = assignee ? `${assignee} has it` : 'Nobody on legal has picked it up yet'
  const days = daysTo(r.due, now)
  const done = r.status === 'done'

  const points: SummaryPoint[] = []

  // An Advice request IS its question, so it leads. Every other type is about a document.
  const ask = (r.detail ?? '').trim()
  if (r.type === ADVICE && ask) points.push({ lead: 'Question', text: clip(ask, 160) })

  points.push({ lead: 'Timing', text: `${dueShort(days, done)}. ${hasIt}.` })

  const latest = docs[0]
  if (latest) {
    const from = latest.latestName && /^(uploaded|new version)/i.test(latest.latestName)
      ? 'uploaded'
      : latest.latestBy
        ? `from ${latest.latestBy}`
        : 'added'
    // WHEN it arrived, which this dropped. "v3, from Gulf Systems LLC" reads as though it
    // landed just now; the whole point of the line is that it is eight days old.
    const when = latest.when ? ` ${latest.when}` : ''
    points.push({
      lead: 'Latest',
      text: `${deExt(latest.title)} v${latest.versions}, ${from}${when}.${total > 1 ? ` ${total} documents in all.` : ''}`,
    })
  } else if (r.type !== ADVICE) {
    // Advice rarely has one, so its absence is not worth a line there.
    points.push({ lead: 'Latest', text: 'No document has come in yet.' })
  }

  if (r.missing_details?.length) {
    // NOT lowercased. `missing_details` carries the Settings labels verbatim, and the field's
    // own note says to render them as given and never re-case them — the prototype lowercases
    // because its labels are its own, where these are the workspace's. "What it's for" must
    // not become "what it's for".
    points.push({ lead: 'Needed', text: `From ${who.split(' ')[0]}: ${r.missing_details.join(' and ')}.` })
  }

  // where the conversation stands — the last thing a PERSON said, not a field change
  const said = [...activity].reverse().find((a) => a.kind === 'reply' || a.kind === 'note')
  if (said) {
    const words = said.message_body || said.what
    if (words) {
      const name = index.name(said.who) ?? said.who_label ?? 'Someone'
      points.push({ lead: 'Last word', text: `${name.split(' ')[0]}: “${clip(words, 120)}”` })
    }
  }

  return { intro, points }
}

/** A gist that has come back from `Legal Intake | Refresh Summary` during this visit. */
export interface FetchedGist {
  /** the request it was asked for — NOT assumed to be the one on screen */
  id: string
  text: string
  at?: number
}

/** The gist line as stored on the request row. */
export interface StoredGist {
  gist?: string
  gist_at?: number
}

/**
 * Which gist line the Overview shows: this visit's answer, or the one already on the row.
 *
 * THE ID CHECK IS THE POINT. `/intake/:requestId` keeps one component instance while the
 * param moves, so a reply for RQ-1041 can land after the reader has opened RQ-1052. Without
 * the check it would be drawn under RQ-1052's heading, attributed to Clavia, reading as a
 * judgement about a request it was never about. Pure and tested for that one reason.
 *
 * The stored line is the fallback rather than a loading state because it is also the answer
 * on every refusal: `busy`, `fresh`, `failed` and `not_found` all hand back what is stored.
 */
export function gistToShow(
  requestId: string,
  row: StoredGist,
  fetched: FetchedGist | null,
): { text: string; at?: number } | null {
  if (fetched && fetched.id === requestId) return { text: fetched.text, at: fetched.at }
  if (row.gist) return { text: row.gist, at: row.gist_at }
  return null
}
