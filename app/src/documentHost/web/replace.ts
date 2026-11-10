// Writing a suggestion into a request's live document (LB-548): the clause's words are found in
// the document, the difference between them and the suggestion is worked out word by word, and
// each changed block's markdown is written back as one guarded `replace` op.
//
// TRACKED, the difference goes in as the marks the Documents editor's own tracked typing writes
// (liveDocMd.ts: `<del data-by data-name data-at data-kind>`, `<ins …>`), named for the person
// applying it, so the page draws it as their redline and Word opens it as their tracked change.
// UNTRACKED, the words are simply changed.
//
// NEVER A SILENT WRONG EDIT. The clause's words must be in the document exactly once: words
// that are not there, or are there twice, are refused with the reason, not guessed at. A block
// drawn as it is (a table, an image) is never written. And every op carries the revision and the
// block's hash as read, so a block someone changed since is refused by the service.

import { tcAttrs, type TcAuthor } from '@/data/liveDocMd'
import { lcsPairs } from '@/word/engine/text/lcs'
import { squash } from '@/word/engine/text/normalize'

import { blockText, type BlockText } from './docText'

/** A block as read for writing: its markdown, its hash, and its words tied to the markdown. */
export interface WritableBlock extends BlockText {
  id: string
  md: string
  hash: string
}

export interface ReplaceOp {
  op: 'replace'
  target: { kind: 'blocks'; ids: string[] }
  with: { kind: 'markdown'; content: string }
  ifRev: number
  ifHash: string
}

/** One block the edit rewrites: enough to write it, and to put it back (undo). */
export interface BlockEdit {
  id: string
  before: string
  after: string
}

export type ReplacePlan = { ok: true; edits: BlockEdit[]; ops: ReplaceOp[] } | { ok: false; reason: string }

export const NOT_FOUND = "That wording isn't in the document any more."
export const TWICE = 'That wording is in the document more than once, so it is not clear which to change.'
export const FIXED = 'That wording is in a table or another part the page does not edit. Change it in Word.'
export const NO_CHANGE = 'The suggestion is the same as the document.'

export function writableBlock(id: string, md: string, hash: string): WritableBlock {
  return { id, md, hash, ...blockText(md) }
}

/** One character of the document's words: which block, and which of its characters. */
interface Spot {
  block: number
  at: number
}

/** The document's words, blocks joined by a line break, each character's spot, as compared. */
function joinWords(blocks: WritableBlock[]) {
  let text = ''
  const spots: (Spot | null)[] = []
  blocks.forEach((b, block) => {
    if (block) {
      text += '\n'
      spots.push(null)
    }
    for (let at = 0; at < b.chars.length; at++) {
      text += b.chars[at].ch
      spots.push({ block, at })
    }
  })
  return { text, spots }
}

/** Where `wanted` is in `text`, compared as the locator compares (case, spaces, quote style). */
function findAll(text: string, wanted: string): [number, number][] {
  const key = squash(wanted).toLowerCase()
  if (!key) return []
  let keyed = ''
  const from: number[] = []
  for (let i = 0; i < text.length; i++) {
    const k = squash(text[i]).toLowerCase()
    for (let j = 0; j < k.length; j++) from.push(i)
    keyed += k
  }
  const out: [number, number][] = []
  for (let at = keyed.indexOf(key); at >= 0; at = keyed.indexOf(key, at + 1)) out.push([from[at], from[at + key.length - 1] + 1])
  return out
}

interface Tok {
  t: string
  s: number
  e: number
}
const words = (text: string, base = 0): Tok[] =>
  [...text.matchAll(/[\p{L}\p{N}]+|[^\s\p{L}\p{N}]/gu)].map((m) => ({ t: m[0], s: base + (m.index ?? 0), e: base + (m.index ?? 0) + m[0].length }))

/** A piece of the difference: the document's words [s, e) go, `add` comes in at e. */
interface Hunk {
  s: number
  e: number
  add: string
}

/** The difference between the document's words [from, to) and `next`, word by word. */
function hunks(text: string, from: number, to: number, next: string): Hunk[] {
  const old = words(text.slice(from, to), from)
  const neu = words(next)
  // a word is kept only when it is the same word, case and all: "date" kept for "Date" would leave
  // the old spelling in the accepted text (LB-557)
  const pairs = lcsPairs(old, neu, (a, b) => a.t === b.t)
  const out: Hunk[] = []
  let oi = 0
  let ni = 0
  for (const [po, pn] of [...pairs, [old.length, neu.length] as [number, number]]) {
    if (po > oi || pn > ni) {
      const added = pn > ni ? next.slice(neu[ni].s, neu[pn - 1].e) : ''
      if (po > oi) out.push({ s: old[oi].s, e: old[po - 1].e, add: added })
      else {
        // words only added: after the word before, with a space between, unless the added words
        // start with punctuation that sits against it (", including …", "s", ")")
        const after = oi > 0 ? old[oi - 1].e : from
        const tight = /^[,.;:!?)\]’'"]/.test(added)
        out.push({ s: after, e: after, add: oi > 0 ? (tight ? added : ` ${added}`) : `${added} ` })
      }
    }
    oi = po + 1
    ni = pn + 1
  }
  return out
}

/**
 * Words as markdown that reads back as exactly these words. The live doc's markdown keeps a
 * character as itself and backslash-escapes only what it would read as markup, as the editor
 * writes it (liveDocMd `escMd`): an HTML entity here would be drawn as its letters (`&quot;`).
 */
export function wordsToMd(words: string): string {
  return words.replace(/\s+/g, ' ').replace(/([\\`*_[\]~<|])/g, '\\$1')
}

/**
 * The markdown of one block with the document's characters [s, e) of it struck (tracked) or
 * taken out (untracked), and `add` put in after them. Markup between the characters is left
 * where it is, so bold, links and other people's marks keep their shape.
 */
function rewrite(b: WritableBlock, s: number, e: number, add: string, tracked: boolean, author: TcAuthor, md: string): string {
  const attrs = tcAttrs(author)
  // the characters to take, in runs that sit side by side in the markdown
  const runs: [number, number][] = []
  for (let i = s; i < e; i++) {
    const c = b.chars[i]
    const last = runs[runs.length - 1]
    if (last && last[1] === c.s) last[1] = c.e
    else runs.push([c.s, c.e])
  }
  const at = e > s ? b.chars[e - 1].e : s > 0 ? b.chars[s - 1].e : (b.chars[0]?.s ?? 0)
  const insert = add ? (tracked ? `<ins${attrs}>${wordsToMd(add)}</ins>` : wordsToMd(add)) : ''
  // from the end back, so earlier positions still hold
  let out = md.slice(0, at) + insert + md.slice(at)
  for (const [rs, re] of [...runs].reverse()) {
    out = tracked ? `${out.slice(0, rs)}<del${attrs}>${out.slice(rs, re)}</del>${out.slice(re)}` : out.slice(0, rs) + out.slice(re)
  }
  return tracked ? out : tidy(out)
}

/** Marks a plain edit left with nothing inside them. */
function tidy(md: string): string {
  let prev = ''
  let out = md
  while (prev !== out) {
    prev = out
    out = out.replace(/\*\*\*\*|____|~~~~|<(u|mark)><\/\1>|<span[^>]*><\/span>|<(ins|del)\b[^>]*><\/\2>/gi, '')
  }
  return out
}

/**
 * The ops that change `oldText` into `newText` in these blocks (read at `revision`), or why not.
 * `author` names the person on a tracked change (their user id, name, the time, 'person').
 */
export function planReplace(args: {
  blocks: WritableBlock[]
  revision: number
  oldText: string
  newText: string
  tracked: boolean
  author: TcAuthor
}): ReplacePlan {
  const { blocks, revision, oldText, newText, tracked, author } = args
  const { text, spots } = joinWords(blocks)
  const found = findAll(text, oldText)
  if (!found.length) return { ok: false, reason: NOT_FOUND }
  if (found.length > 1) return { ok: false, reason: TWICE }
  const [from, to] = found[0]
  const list = hunks(text, from, to, newText.replace(/\s*\n\s*/g, ' '))
  if (!list.length) return { ok: false, reason: NO_CHANGE }
  // each hunk split at block edges: a block's own characters, and what comes in after them
  const perBlock = new Map<number, { s: number; e: number; add: string }[]>()
  for (const h of list) {
    const inside = spots.slice(h.s, Math.max(h.e, h.s + 1)).filter((x): x is Spot => !!x)
    const anchor = h.e > h.s ? inside : [spots[h.s - 1] ?? spots[h.s]].filter((x): x is Spot => !!x)
    if (!anchor.length) continue
    const byBlock = new Map<number, number[]>()
    for (const x of h.e > h.s ? inside : []) byBlock.set(x.block, [...(byBlock.get(x.block) ?? []), x.at])
    if (h.e === h.s) {
      // only added: after the character before it (or before the first one, at the very start)
      const x = anchor[0]
      const pos = spots[h.s - 1] ? x.at + 1 : x.at
      perBlock.set(x.block, [...(perBlock.get(x.block) ?? []), { s: pos, e: pos, add: h.add }])
      continue
    }
    const order = [...byBlock.keys()]
    order.forEach((block, k) => {
      const ats = byBlock.get(block)!
      // the new words go in once, after the last of the old ones
      const add = k === order.length - 1 ? h.add : ''
      perBlock.set(block, [...(perBlock.get(block) ?? []), { s: Math.min(...ats), e: Math.max(...ats) + 1, add }])
    })
  }
  const edits: BlockEdit[] = []
  const ops: ReplaceOp[] = []
  for (const [index, changes] of [...perBlock].sort((a, b) => a[0] - b[0])) {
    const b = blocks[index]
    if (b.fixed) return { ok: false, reason: FIXED }
    let md = b.md
    // last first, so the earlier characters' places still hold
    for (const c of [...changes].sort((x, y) => y.s - x.s)) md = rewrite(b, c.s, c.e, c.add, tracked, author, md)
    if (md === b.md) continue
    edits.push({ id: b.id, before: b.md, after: md })
    ops.push({ op: 'replace', target: { kind: 'blocks', ids: [b.id] }, with: { kind: 'markdown', content: md }, ifRev: revision, ifHash: b.hash })
  }
  if (!ops.length) return { ok: false, reason: NO_CHANGE }
  return { ok: true, edits, ops }
}
