// Editing the chat input's doc (a run of text with mention pills inside it) as plain data, with no
// DOM. Every offset is in plain-text units, as the prototype's `ser()` counts the box
// (prototype/chat-input-v1/chat-input.html, LB-1562): a character is 1, a newline is 1, and a pill
// is the length of `@<label>`. So `plainText(doc)` and these offsets agree, and Composer's string
// logic (the @ scan, dictation, undo) reads the same whether the box is a textarea or RichInput.
import type { Doc, Mention, MentionKind, Offset, Seg } from './types'

/** Every kind a pill may be; an unknown kind on the wire reads as text. */
export const MENTION_KINDS: readonly MentionKind[] = ['person', 'web', 'playbook', 'template', 'review-table', 'artifact']

const isKind = (k: string): k is MentionKind => (MENTION_KINDS as readonly string[]).includes(k)
const same = (a: Mention, b: Mention) => a.kind === b.kind && a.id === b.id

/** A pill as plain text: `@<label>`, as the prototype's `ser()` writes it. */
export const mentionText = (m: Mention): string => '@' + m.label

/** A run's length in Offset units. */
export const lengthOf = (seg: Seg): number => (seg.t === 'text' ? seg.v.length : 1 + seg.m.label.length)

/** No empty text runs and no two text runs side by side. */
export function normalize(doc: Doc): Doc {
  const out: Seg[] = []
  for (const s of doc) {
    if (s.t === 'text') {
      if (!s.v) continue
      const last = out[out.length - 1]
      if (last && last.t === 'text') out[out.length - 1] = { t: 'text', v: last.v + s.v }
      else out.push({ t: 'text', v: s.v })
    } else out.push(s)
  }
  return out
}

const ZW = /[​﻿]/g

/** Nothing to send: no pill, and the text is only whitespace or zero-width characters. */
export const isEmpty = (doc: Doc): boolean => doc.every((s) => s.t === 'text' && !s.v.replace(ZW, '').trim())

export const fromPlain = (s: string): Doc => normalize([{ t: 'text', v: s }])

export const plainText = (doc: Doc): string => doc.map((s) => (s.t === 'text' ? s.v : mentionText(s.m))).join('')

/**
 * The words a send carries: `plainText`, with a space put in where a pill touches a word, so each
 * tag reads `@<label>` with whitespace before it and no letter or digit after it. A pill typed
 * right after a word ("…playbook" then the pill) would otherwise send "…playbook@<label>", which
 * the sent message cannot draw as one tag (chat-thread.tag-in-an-ask.r.a-sent-tag-stays-one-pill).
 * Offsets inside the box keep `plainText`; this string is only for what leaves.
 */
export function sendText(doc: Doc): string {
  let out = ''
  let afterPill = false
  for (const s of doc) {
    if (s.t === 'mention') {
      if (out && !/\s$/.test(out)) out += ' '
      out += mentionText(s.m)
      afterPill = true
    } else {
      out += afterPill && /^[\p{L}\p{N}_]/u.test(s.v) ? ' ' + s.v : s.v
      afterPill = false
    }
  }
  return out
}

export const docLength = (doc: Doc): number => doc.reduce((n, s) => n + lengthOf(s), 0)

/** The pills in order, each kind+id once. */
export function mentionsOf(doc: Doc): Mention[] {
  const out: Mention[] = []
  for (const s of doc) if (s.t === 'mention' && !out.some((m) => same(m, s.m))) out.push(s.m)
  return out
}

/** [from, to) clamped and widened so it never cuts a pill: a pill it reaches into goes whole. */
export function expandRange(doc: Doc, from: Offset, to: Offset): [Offset, Offset] {
  const len = docLength(doc)
  let a = Math.max(0, Math.min(len, Math.min(from, to)))
  let b = Math.max(0, Math.min(len, Math.max(from, to)))
  let at = 0
  for (const s of doc) {
    const end = at + lengthOf(s)
    if (s.t === 'mention') {
      if (a > at && a < end) a = at
      if (b > at && b < end) b = end
    }
    at = end
  }
  return [a, b]
}

/** Split the doc at an offset that falls on a run boundary or inside a text run. */
function splitAt(doc: Doc, o: Offset): [Seg[], Seg[]] {
  const left: Seg[] = []
  const right: Seg[] = []
  let at = 0
  for (const s of doc) {
    const L = lengthOf(s)
    if (at + L <= o) left.push(s)
    else if (at >= o) right.push(s)
    else if (s.t === 'text') {
      left.push({ t: 'text', v: s.v.slice(0, o - at) })
      right.push({ t: 'text', v: s.v.slice(o - at) })
    } else right.push(s) // never reached after expandRange
    at += L
  }
  return [left, right]
}

/** Replace [from, to) with `insert`. A range that cuts into a pill takes the whole pill. */
export function replaceRange(doc: Doc, from: Offset, to: Offset, insert: Doc): Doc {
  const [a, b] = expandRange(doc, from, to)
  const [left] = splitAt(doc, a)
  const [, right] = splitAt(doc, b)
  return normalize([...left, ...insert, ...right])
}

/**
 * Put pills where [from, to) was (the typed `@query`, or the caret for the sources window), as the
 * prototype's `atPick` does: a space before them when they would touch the word before, one space
 * after each, and the spaces that already followed the caret dropped so there are never two. The
 * caret lands after the last space. With no pills the doc stays as it was.
 */
export function insertMentionsAt(doc: Doc, from: Offset, to: Offset, ms: readonly Mention[]): { doc: Doc; caret: Offset } {
  const [a, b0] = expandRange(doc, from, to)
  if (!ms.length) return { doc, caret: a }
  const text = plainText(doc)
  // the prototype strips every \s after the caret; newlines stay here so picking mid-text never joins two lines
  let b = b0
  while (b < text.length && (text[b] === ' ' || text[b] === '\u00a0' || text[b] === '\t')) b++
  const pre = a > 0 && !/\s/.test(text[a - 1]) ? ' ' : ''
  const ins: Doc = normalize([{ t: 'text', v: pre }, ...ms.flatMap((m): Seg[] => [{ t: 'mention', m }, { t: 'text', v: ' ' }])])
  return { doc: replaceRange(doc, a, b, ins), caret: a + docLength(ins) }
}

/** One pill where [from, to) was; see insertMentionsAt. */
export const insertMentionAt = (doc: Doc, from: Offset, to: Offset, m: Mention): { doc: Doc; caret: Offset } =>
  insertMentionsAt(doc, from, to, [m])

/**
 * The doc once its plain text reads `next`, for an edit made on the words alone (dictation, Tag's
 * @, a textarea), which changes one stretch: the start and end the two texts share keep their runs,
 * pills included, and only the changed middle is new text. So a pill stays the item it was, by place, never by its
 * label: `@<label>` typed, pasted or written by a rewrite stays text, and two items of one name stay
 * two pills. A pill the change reaches into goes, its words left as text.
 */
export function editPlain(doc: Doc, next: string): Doc {
  const prev = plainText(doc)
  if (prev === next) return doc
  const max = Math.min(prev.length, next.length)
  let head = 0
  while (head < max && prev[head] === next[head]) head++
  let tail = 0
  while (tail < max - head && prev[prev.length - 1 - tail] === next[next.length - 1 - tail]) tail++
  const [a, b] = expandRange(doc, head, prev.length - tail)
  return replaceRange(doc, a, b, fromPlain(next.slice(a, next.length - (prev.length - b))))
}

/**
 * The pill Backspace takes at the caret, with the space after it when the caret sits after that
 * space, as the prototype's Backspace does (it tests `@name ` before `@name`). Null when none.
 */
export function pillBefore(doc: Doc, caret: Offset): { from: Offset; to: Offset } | null {
  let at = 0
  for (let i = 0; i < doc.length; i++) {
    const s = doc[i]
    const end = at + lengthOf(s)
    if (s.t === 'mention') {
      if (caret === end) return { from: at, to: end }
      const next = doc[i + 1]
      if (caret === end + 1 && next && next.t === 'text' && next.v[0] === ' ') return { from: at, to: end + 1 }
    }
    at = end
    if (at > caret) break
  }
  return null
}

/** Backspace at a collapsed caret: a pill just before it goes whole, else one character. */
export function deleteBackward(doc: Doc, caret: Offset): { doc: Doc; caret: Offset } {
  if (caret <= 0) return { doc, caret: 0 }
  const p = pillBefore(doc, caret)
  if (p) return { doc: replaceRange(doc, p.from, p.to, []), caret: p.from }
  const text = plainText(doc)
  // a surrogate pair (an emoji) is one character to the person
  const w = caret >= 2 && /[\uDC00-\uDFFF]/.test(text[caret - 1]) && /[\uD800-\uDBFF]/.test(text[caret - 2]) ? 2 : 1
  return { doc: replaceRange(doc, caret - w, caret, []), caret: caret - w }
}

/** A trigger typed before the caret: `from` is where its `@` or `/` sits, `to` the caret. */
export interface Trigger {
  from: Offset
  to: Offset
  query: string
}

// The text before the caret with each pill masked, so a pill's own `@label` never reads as a trigger
// and never joins a query. Offsets hold because the mask keeps the pill's length.
const PILL = '￼'
function maskedBefore(doc: Doc, caret: Offset): string {
  const s = doc.map((x) => (x.t === 'text' ? x.v : PILL.repeat(lengthOf(x)))).join('')
  return s.slice(0, Math.max(0, caret))
}

// the @ query holds single spaces, so a name with several words can be found (LB-1631); two spaces
// in a row, a newline or 60 characters end it. The prototype's atScan stops at one space, which cut
// off a name such as "QA test only - chat-composer - 13" at its second word
const AT_RE = /(^|\s)@((?:[^\s@￼]| (?! )){0,60})$/
const SLASH_RE = /(^|\s)\/([^\s/￼]{0,24})$/

function scan(re: RegExp, doc: Doc, caret: Offset): Trigger | null {
  const m = maskedBefore(doc, caret).match(re)
  if (!m || m.index === undefined) return null
  const from = m.index + m[1].length
  return { from, to: caret, query: m[2] }
}

/** The @ query at the caret: `@` at a word's start, then words with single spaces between them. */
export const atTrigger = (doc: Doc, caret: Offset): Trigger | null => scan(AT_RE, doc, caret)

/** The / query at the caret: `/` at a word's start, no spaces, at most 24 characters. */
export const slashTrigger = (doc: Doc, caret: Offset): Trigger | null => scan(SLASH_RE, doc, caret)

// ---- the wire form: `@[label](kind:id)` ----
// Inside a label or id, `\`, `]` and `)` are escaped with `\`. In text, `@[` is escaped as `\@[`,
// and backslashes right before an `@[` are doubled, so text that looks like a token stays text.

const escPart = (s: string) => s.replace(/[\\\])]/g, (c) => '\\' + c)
const unescPart = (s: string) => s.replace(/\\(.)/g, '$1')

/** The doc as one string with each pill as `@[label](kind:id)`. */
export function wireText(doc: Doc): string {
  let out = ''
  doc.forEach((s, i) => {
    if (s.t === 'mention') {
      out += `@[${escPart(s.m.label)}](${s.m.kind}:${escPart(s.m.id)})`
      return
    }
    let v = s.v.replace(/(\\*)@\[/g, (_, bs: string) => bs + bs + '\\@[')
    // backslashes that end the run would sit right before the next pill's `@[`
    if (doc[i + 1]?.t === 'mention') v = v.replace(/(\\+)$/, '$1$1')
    out += v
  })
  return out
}

const TOKEN = /^@\[((?:\\.|[^\\\]])*)\]\(([a-z-]+):((?:\\.|[^\\)])*)\)/

/**
 * A wire string back to a doc. With `allowed`, a token whose kind+id is not in it reads as the plain
 * text `@label` (and an allowed one takes the allowed mention, with its hover text); a token of an
 * unknown kind reads as text too.
 */
export function parseWire(s: string, allowed?: readonly Mention[]): Doc {
  const out: Seg[] = []
  let text = ''
  let i = 0
  const re = /(\\*)@\[/g
  let m: RegExpExecArray | null
  while ((m = re.exec(s))) {
    const bs = m[1].length
    const at = m.index + bs
    text += s.slice(i, m.index) + '\\'.repeat(bs >> 1)
    if (bs % 2 === 1) {
      text += '@['
      i = at + 2
      continue
    }
    const tok = s.slice(at).match(TOKEN)
    if (!tok) {
      text += '@['
      i = at + 2
      continue
    }
    const label = unescPart(tok[1])
    const kind = tok[2]
    const id = unescPart(tok[3])
    const ok = isKind(kind) ? (allowed ? allowed.find((a) => a.kind === kind && a.id === id) : { kind, id, label }) : undefined
    if (ok) {
      if (text) out.push({ t: 'text', v: text })
      text = ''
      out.push({ t: 'mention', m: ok })
    } else text += '@' + label
    i = at + tok[0].length
    re.lastIndex = i
  }
  text += s.slice(i)
  if (text) out.push({ t: 'text', v: text })
  return normalize(out)
}
