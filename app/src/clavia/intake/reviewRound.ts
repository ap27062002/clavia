// Review v{n} as {side}’s Changes (the prototype's version menu, modules-work.js: canReview,
// mxRoundFromCompare, mxRoundReview, mxRoundPage's respond). A version on show is read as the
// other side's markup of the version before it: the two are compared, each changed paragraph
// becomes a point under the clause it sits in, legal decides each point — take their wording
// or keep ours — and the decisions make the text of our response: their version with every
// change of theirs taken, and our wording put back as tracked changes where we kept ours.
//
// HIDDEN, AND NOTHING HERE TALKS TO THE SERVER (asked 2026-11-02): compare is not available
// yet, so this is the part that does not need it. Three seams are left for later:
//   1. TEXT. A round needs both versions' text (`DocVersion.blocks`). Versions read from
//      legal_document carry only the file, so `roundFromVersions` answers null for them until
//      a compare (or text) automation fills the blocks.
//   2. SAVING. A round lives on the open page. Where it is stored is a data-shape decision
//      the book has not made.
//   3. THE RESPONSE FILE. `responseBlocks` gives the text; turning it into a .docx and adding
//      it as the next version needs the document automations.
import type { DocBlock, DocVersion } from '@/clavia/data/intake'
import { compareRows, type Row } from '@/clavia/intake/compare'

export type Seg = ['t' | 'del' | 'ins', string]

export interface RoundPoint {
  /** the clause heading the change sits under, "Opening" before the first heading */
  clause: string
  /** the changed paragraph: their deletions and insertions against our version */
  segs: Seg[]
  /** index into the round's rows */
  row: number
}

export interface Round {
  /** their version, the one read as their markup */
  v: number
  /** ours, the version before it */
  base: number
  /** every paragraph of the comparison, changed or not: the response is built from these */
  rows: { t: Row['t']; segs: Seg[] }[]
  points: RoundPoint[]
  /** the version our response became, once made */
  answered: number | null
}

/** take: their wording stands. keep: ours goes back, as tracked changes against theirs. */
export type Decision = 'take' | 'keep'

/** The counterparty's first name, as the menu and the review say it ("Gulf" for Gulf Systems LLC). */
export const sideOf = (counterparty: string | null | undefined, none = 'Their') => (counterparty ?? '').trim().split(/\s+/)[0] || none

/**
 * Whether the version on show (0-based `shown`) can be reviewed as their changes: not a
 * comparison, not the first (nothing before it), and no round on it yet.
 */
export function canReview(versions: DocVersion[], shown: number, rounds: Round[]): boolean {
  const v = versions[shown]
  return !!v && !v.cmp && shown > 0 && !rounds.some((r) => r.v === shown + 1)
}

/* the compare puts one space between a struck phrase and the new one, for reading; taken
   either way that space would be doubled, so a round's segments leave it out */
const segsOf = (row: Row): Seg[] =>
  row.ops
    .filter(([k, s], i, all) => s && !(k === 'eq' && /^\s+$/.test(s) && all[i - 1]?.[0] === 'del' && all[i + 1]?.[0] === 'ins'))
    .map(([k, s]) => [k === 'eq' ? 't' : k, s])

/**
 * A round from two versions (1-based numbers): `v` read as their markup of `base`. Null when
 * either version has no text to compare.
 */
export function roundFromVersions(versions: DocVersion[], v: number, base: number): Round | null {
  const a = versions[base - 1]
  const b = versions[v - 1]
  if (!a || !b) return null
  const res = compareRows(a, b)
  if (!res) return null
  const rows = res.rows.map((r) => ({ t: r.t, segs: segsOf(r) }))
  const points: RoundPoint[] = []
  let head = ''
  res.rows.forEach((r, i) => {
    if (r.t === 'h2') head = textOf(rows[i]!.segs).trim() || head
    if (r.changed && r.t === 'p') points.push({ clause: head || 'Opening', segs: rows[i]!.segs, row: i })
  })
  return { v, base, rows, points, answered: null }
}

/** The text segments leave once their changes are taken. */
export const textOf = (segs: Seg[]) =>
  segs
    .filter(([k]) => k !== 'del')
    .map(([, t]) => t)
    .join('')

/** Keep ours: their change turned round, so what they cut comes back and what they added goes. */
export const keepOurs = (segs: Seg[]): Seg[] => segs.map(([k, t]) => [k === 'del' ? 'ins' : k === 'ins' ? 'del' : 't', t])

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
export const segsHtml = (segs: Seg[]) => segs.map(([k, t]) => (k === 't' ? esc(t) : `<${k}>${esc(t)}</${k}>`)).join('')

/** Where a round stands, in a few words: "3 to answer", "Ready to send back", "With Gulf". */
export function roundSay(round: Round, decisions: Record<number, Decision>, side: string): string {
  if (round.answered) return `With ${side}`
  const open = round.points.filter((p) => !decisions[p.row]).length
  return open ? `${open} to answer` : 'Ready to send back'
}

/** "2 accepted, 1 answered": what the response does with their changes. Undecided counts as taken. */
export function responseSaid(round: Round, decisions: Record<number, Decision>): string {
  const kept = round.points.filter((p) => decisions[p.row] === 'keep').length
  const took = round.points.length - kept
  return [took && `${took} accepted`, kept && `${kept} answered`].filter(Boolean).join(', ') || 'no changes'
}

/**
 * The text of our response: their version with every change of theirs taken, and, where we
 * keep ours, our wording back as tracked changes. A point not decided goes back taken, as the
 * prototype's "Create anyway" does.
 */
export function responseBlocks(round: Round, decisions: Record<number, Decision>): DocBlock[] {
  return round.rows
    .map((r, i) => {
      const t = r.t
      if (decisions[i] === 'keep') return { t, v: segsHtml(keepOurs(r.segs)) }
      return { t, v: esc(textOf(r.segs)) }
    })
    .filter((b) => b.v.trim())
}
