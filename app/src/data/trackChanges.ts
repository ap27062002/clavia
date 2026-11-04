// Tracked changes on the live doc's page (LB-76, step 1), as the reference's review page has
// them: words typed with Track changes on are an insertion (`<ins class="tc">`), words removed
// stay on the page struck through (`<del class="tc">`), each naming who made it and when
// (`liveDocMd.ts` keeps them through a save). A person's changes are blue; Clavia's
// (`data-kind="clavia"`) are green, as the reference's `.chg` marks.
//
// What is here is the part that needs no browser: finding the changes on a page in reading
// order, and what accepting or rejecting one does. Accept keeps an insertion's words and drops
// a deletion's; Reject does the opposite. Either way the mark itself goes.

import { tcAuthor, type MiniNode, type TcAuthor } from '@/data/liveDocMd'

const ELEMENT = 1
const TEXT = 3

export type MarkType = 'ins' | 'del'

/** An insertion or deletion mark's type, or null for anything else (a comparison's own del, a plain ins). */
export function markType(n: MiniNode): MarkType | null {
  if (n.nodeType !== ELEMENT || (n.nodeName !== 'INS' && n.nodeName !== 'DEL')) return null
  return ` ${n.getAttribute?.('class') ?? ''} `.includes(' tc ') ? (n.nodeName === 'INS' ? 'ins' : 'del') : null
}

/** One change as the Show changes list shows it: one mark, or a deletion and the insertion typed over it. */
export interface Change<N extends MiniNode = MiniNode> {
  type: 'ins' | 'del' | 'replace'
  /** the marks, in page order (a replace: the deletion, then the insertion) */
  els: N[]
  author: TcAuthor
  /** the words removed (del, replace) */
  removed: string
  /** the words added (ins, replace) */
  added: string
  /**
   * People's deletions inside this change's insertion (Clavia's, split around them): rejecting
   * this change takes them with it; accepting it leaves them as people's own deletions.
   */
  within: N[]
}

const sameAuthor = (a: TcAuthor, b: TcAuthor) => a.by === b.by && (a.kind ?? 'person') === (b.kind ?? 'person') && a.name === b.name

/**
 * Every change on the page, in reading order. A deletion directly followed by an insertion from
 * the same person (words typed over a selection) is one change, a replace, as Word shows it.
 * Marks inside marks (someone striking words another person added) are listed too.
 */
export function listChanges<N extends MiniNode>(root: N): Change<N>[] {
  const out: Change<N>[] = []
  // people's deletions made inside one of Clavia's insertions, by that insertion's `at`
  const inside = new Map<string, N[]>()
  const walk = (parent: N) => {
    // the last change made from a sibling, while nothing but empty text has come after it
    let open: Change<N> | null = null
    // the last of Clavia's insertions here, while only people's marks made inside it have come after
    let clavia: Change<N> | null = null
    for (const c of Array.from(parent.childNodes) as N[]) {
      if (c.nodeType === TEXT) {
        if (c.textContent) open = clavia = null
        continue
      }
      const type = markType(c)
      if (!type) {
        open = clavia = null
        walk(c)
        continue
      }
      const words = c.textContent ?? ''
      // an empty mark (Enter copies one into the new paragraph) is no change: not listed
      if (!words) continue
      const author = tcAuthor((k) => c.getAttribute?.(k))
      if (author.in) inside.set(author.in, [...(inside.get(author.in) ?? []), c])
      // the next half of one of Clavia's insertions that a person's edit split: the same change
      if (clavia && type === 'ins' && author.kind === 'clavia' && author.at && clavia.author.at === author.at && sameAuthor(clavia.author, author)) {
        clavia.els.push(c)
        clavia.added += words
        open = clavia
        walk(c)
        continue
      }
      if (open && open.type === 'del' && type === 'ins' && sameAuthor(open.author, author)) {
        open.type = 'replace'
        open.els.push(c)
        open.added = words
        if (author.kind === 'clavia') clavia = open
        open = null
      } else {
        const change: Change<N> = { type, els: [c], author, removed: type === 'del' ? words : '', added: type === 'ins' ? words : '', within: [] }
        out.push(change)
        open = change
        // a person's mark made inside Clavia's insertion keeps it open for its next half
        if (type === 'ins' && author.kind === 'clavia') clavia = change
        else if (author.kind === 'clavia') clavia = null
      }
      walk(c)
    }
  }
  walk(root)
  for (const c of out) if (c.author.kind === 'clavia' && c.author.at && c.type !== 'del') c.within = inside.get(c.author.at) ?? []
  return out
}

/**
 * The changes Show changes lists and accepts or rejects one by one: Clavia's only (asked
 * 2026-11-04: the list is the edits the AI chat made).
 */
export const claviaOnly = <C extends { author: TcAuthor }>(list: C[]): C[] => list.filter((c) => c.author.kind === 'clavia')

/**
 * People's tracked edits (every person's, not only the reader's): what Accept all tracked edits
 * and Reject all tracked edits act on. A person's edits are drawn while Track changes is on and
 * are never cards in Show changes.
 */
export const peopleOnly = <C extends { author: TcAuthor }>(list: C[]): C[] => list.filter((c) => c.author.kind !== 'clavia')

/** What accepting or rejecting a mark does to it: its words stay (`unwrap`) or go (`remove`). */
export function decide(type: MarkType, how: 'accept' | 'reject'): 'unwrap' | 'remove' {
  return (type === 'ins') === (how === 'accept') ? 'unwrap' : 'remove'
}

/** A mark that can be taken off the page: a DOM element has both. */
export interface ResolvableNode extends MiniNode {
  replaceWith: (...nodes: never[]) => void
  remove: () => void
}

/**
 * Accepts or rejects the given marks in place. A mark already taken off the page with an
 * outer one (rejecting an insertion with a deletion inside it) is left alone.
 */
export function resolveMarks<N extends ResolvableNode>(els: N[], how: 'accept' | 'reject', isOnPage: (n: N) => boolean = () => true): number {
  let n = 0
  for (const el of els) {
    const type = markType(el)
    if (!type || !isOnPage(el)) continue
    if (decide(type, how) === 'unwrap') el.replaceWith(...(Array.from(el.childNodes) as never[]))
    else el.remove()
    n++
  }
  return n
}

/** Who made a change, in words: their name, "Clavia" for the agent, else "Someone". */
export const authorLabel = (a: TcAuthor, myId?: string) => (a.kind === 'clavia' ? 'Clavia' : a.by && myId && a.by === myId ? 'You' : a.name || 'Someone')

/** When, short: "Just now", "5 min ago", "3 h ago", "Yesterday", else "4 Nov". */
export function whenShort(at: string | undefined, now = Date.now()): string {
  const t = Number(at)
  if (!at || !Number.isFinite(t) || t <= 0) return ''
  const min = Math.floor((now - t) / 60000)
  if (min < 1) return 'Just now'
  if (min < 60) return `${min} min ago`
  const h = Math.floor(min / 60)
  if (h < 24) return `${h} h ago`
  const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
  if (day(new Date(now)) - day(new Date(t)) === 86400000) return 'Yesterday'
  return new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
}
