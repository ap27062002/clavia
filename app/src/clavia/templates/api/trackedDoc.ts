// Area C — Track changes on a template the server read (LB-1491, LB-1492): what a person types while Track changes is
// on, written into the paragraph's markdown as their own tracked change, the way Word keeps one
// (legal-template.update.r.tracked-changes-in-the-clavia-editor, legal-template-suggestion.create.r.a-tracked-change-is-a-suggestion,
// dec.2026-11-30.a-suggestion-lives-only-as-a-tracked-change).
//
// The marks are the doc's own (data/liveDocMd.ts): `<ins data-by data-name data-at data-kind="person">…</ins>` for
// words put in and `<del …>…</del>` for words taken out, `data-by` the signed-in person's user id, `data-at` the time
// in epoch ms. Manage accept / reject settles them (api/reviewServer.ts reads them back); this file never settles one.
// - Typing: the words that changed are found as the plain editor finds them (editorDoc.ts mdForWords); words taken out
//   are struck, words put in are inserted. A replaced part of a word grows to the whole word ("60" struck, "30" put
//   in), as Word shows a replaced word.
// - Taking out words of your own waiting insertion takes them back, as Word does
//   (legal-template-suggestion.r.the-author-takes-it-back); typing next to your own insertion or deletion joins it.
// - Words of someone else's suggestion are never struck or moved here: that is refused with the reason, so their
//   suggestion stays as they made it (r.the-author-takes-it-back: "change no other person's suggestion").
// - Enter at the end of a paragraph: a new paragraph, wholly inserted. Enter in the middle: the words after the caret
//   struck in the first and a new paragraph wholly inserted with them, so rejecting it restores the paragraph exactly.
// - Joining a paragraph to the one above (Backspace at its start): its words inserted at the end of the one above,
//   and the paragraph itself wholly struck; joining a paragraph wholly your own insertion takes it back.
// Pure: tested in node (trackedDoc.test.ts).
import { TemplateError } from '@/clavia/templates/api/_shared'
import { afterClosers, wordsOf } from '@/clavia/templates/api/docWords'
import { BLANK_PARAGRAPH, tcAttrs, tcAuthor, type TcAuthor } from '@/data/liveDocMd'
import { wordsToMd } from '@/documentHost/web/replace'

/** Who is typing: the signed-in person (their platform user id, digits) and their name. */
export interface Typist {
  by: string
  name?: string
}

/** One tracked change's tags in a block's markdown: its opening tag [os, oe) and closing tag [cs, ce). */
export interface TcSpan {
  tag: 'ins' | 'del'
  os: number
  oe: number
  cs: number
  ce: number
  author: TcAuthor
  /** its opening tag as written */
  open: string
}

/** A tracked change's opening tag, the shape liveDocMd.ts writes and docText.ts reads. */
const OPEN = /^<(ins|del)((?:\s+data-(?:by|name|at|kind|in)="[^"<>]*")*)\s*>/i
const CLOSE = /^<\/(ins|del)>/i
const ATTR = /data-(by|name|at|kind|in)="([^"<>]*)"/gi
const unEsc = (s: string) =>
  s
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#92;/g, '\\')
    .replace(/&#96;/g, '`')
    .replace(/&amp;/g, '&')

/** Every tracked change in a block's markdown, in the order they open. An escaped `\<` is a character, never a tag. */
export function tcSpans(md: string): TcSpan[] {
  const out: TcSpan[] = []
  const open: Omit<TcSpan, 'cs' | 'ce'>[] = []
  let i = 0
  while (i < md.length) {
    if (md[i] === '\\') {
      i += 2
      continue
    }
    if (md[i] === '<') {
      const rest = md.slice(i)
      const o = OPEN.exec(rest)
      if (o) {
        const attrs = new Map<string, string>()
        for (const a of o[2]!.matchAll(ATTR)) attrs.set(`data-${a[1]!.toLowerCase()}`, unEsc(a[2]!))
        open.push({ tag: o[1]!.toLowerCase() as 'ins' | 'del', os: i, oe: i + o[0].length, author: tcAuthor((n) => attrs.get(n)), open: o[0] })
        i += o[0].length
        continue
      }
      const c = CLOSE.exec(rest)
      if (c) {
        const tag = c[1]!.toLowerCase()
        const k = open.map((x) => x.tag).lastIndexOf(tag as 'ins' | 'del')
        if (k >= 0) out.push({ ...open.splice(k, 1)[0]!, cs: i, ce: i + c[0].length })
        i += c[0].length
        continue
      }
    }
    i++
  }
  return out.sort((a, b) => a.os - b.os)
}

/** The person's own mark: theirs by user id, typed by them (never one Clavia made on an ask). */
const isMine = (s: TcSpan, me: Typist, tag: 'ins' | 'del') => s.tag === tag && !!s.author.by && s.author.by === me.by && s.author.kind !== 'clavia'

/** The innermost insertion holding the markdown [s, e). */
const insAround = (spans: TcSpan[], s: number, e: number) =>
  spans.filter((x) => x.tag === 'ins' && x.oe <= s && e <= x.cs).reduce<TcSpan | undefined>((best, x) => (!best || x.os > best.os ? x : best), undefined)

type Kind = 'plain' | 'mine' | 'other'

/** Whose a shown character is: plain words of the draft, words of the person's own insertion, or someone else's. */
const kindOf = (spans: TcSpan[], me: Typist, c: { s: number; e: number }): Kind => {
  const ins = insAround(spans, c.s, c.e)
  return !ins ? 'plain' : isMine(ins, me, 'ins') ? 'mine' : 'other'
}

export const OTHERS_WORDS = 'Those words are someone else’s suggested change, so they were not changed. Accept or reject it first.'
export const SPLIT_MOVES_A_SUGGESTION = 'The words after the caret hold a suggested change, so no new paragraph was made there. Accept or reject it first, or press Enter at the end of the paragraph.'
export const JOIN_HOLDS_A_SUGGESTION = 'This paragraph holds a suggested change, so it was not joined to the one above. Accept or reject it first.'
export const NOT_KEPT = 'This paragraph’s formatting could not be kept for that change, so it was not saved. Change it in Word.'

const squashed = (t: string) => t.replace(/\s+/g, ' ').trim()
const isWord = (ch: string | undefined) => !!ch && /[\p{L}\p{N}]/u.test(ch)
/** Marks the edit left with nothing inside them. */
const tidy = (md: string) => {
  let out = md
  for (let prev = ''; prev !== out; ) {
    prev = out
    out = out.replace(/<(ins|del)\b[^>]*><\/\1>/gi, '')
  }
  return out
}

/** The tags of the person's new mark, made now. */
const tagsOf = (me: Typist, at: string) => {
  const attrs = tcAttrs({ by: me.by, ...(me.name ? { name: me.name } : {}), at, kind: 'person' })
  return { ins: `<ins${attrs}>`, del: `<del${attrs}>` }
}

/**
 * Where words put in at markdown `at` go: into the person's own insertion when they touch it (so a run of typing is one
 * suggestion), before or after someone else's when at its edge, and with `split` when in the middle of someone else's.
 */
function placeAt(md: string, spans: TcSpan[], me: Typist, at: number): { at: number; raw: boolean; split?: TcSpan } {
  for (let guard = 0; guard < 16; guard++) {
    const ending = spans.find((x) => x.ce === at && isMine(x, me, 'ins'))
    if (ending) return { at: ending.cs, raw: true }
    const starting = spans.find((x) => x.os === at && isMine(x, me, 'ins'))
    if (starting) return { at: starting.oe, raw: true }
    const ins = spans.filter((x) => x.tag === 'ins' && x.oe <= at && at <= x.cs).pop()
    if (!ins) return { at, raw: false }
    if (isMine(ins, me, 'ins')) return { at, raw: true }
    if (at === ins.oe) at = ins.os
    else if (at === ins.cs) at = ins.ce
    else return { at, raw: false, split: ins }
  }
  return { at, raw: false }
}

/**
 * The block's new markdown for the words now on the page, typed with Track changes on, or null when they read the
 * same. `at` is the time of the change (epoch ms). `merge` false keeps a new deletion apart from the person's earlier
 * ones (a split must be rejected on its own). Throws, with the reason, when the change would touch someone else's
 * suggestion or the result would not read back as the typed words.
 */
export function trackedMdForWords(doc: { md: string; heading?: number }, text: string, me: Typist, at: string, merge = true): string | null {
  const { text: was, chars } = wordsOf(doc.md)
  if (squashed(was) === squashed(text)) return null
  const spans = tcSpans(doc.md)
  const tags = tagsOf(me, at)
  let md = doc.md
  if (!chars.length) {
    // nothing shown yet: an empty paragraph (or one Enter made), or one whose words are all struck
    const add = wordsToMd(text.trim())
    const mine = spans.find((x) => isMine(x, me, 'ins'))
    if (mine) {
      const inner = md.slice(mine.oe, mine.cs)
      md = !inner.trim() || inner.trim() === BLANK_PARAGRAPH ? md.slice(0, mine.oe) + add + md.slice(mine.cs) : md.slice(0, mine.oe) + add + md.slice(mine.oe)
    } else if (!md.trim() || md.trim() === BLANK_PARAGRAPH) {
      md = `${doc.heading ? `${'#'.repeat(doc.heading)} ` : ''}${tags.ins}${add}</ins>`
    } else {
      const end = /<\/p>\s*$/i.exec(md)?.index ?? md.trimEnd().length
      md = `${md.slice(0, end)}${tags.ins}${add}</ins>${md.slice(end)}`
    }
    return checked(md, text)
  }
  // the changed run: what is the same at the start and at the end stays
  let p = 0
  while (p < was.length && p < text.length && was[p] === text[p]) p++
  let q = 0
  while (q < was.length - p && q < text.length - p && was[was.length - 1 - q] === text[text.length - 1 - q]) q++
  const kind = (i: number) => kindOf(spans, me, chars[i]!)
  // a part of a word replaced: the whole word is struck and put in again, as Word shows a replaced word
  if (p < was.length - q && p < text.length - q) {
    while (p > 0 && isWord(was[p - 1]) && (isWord(was[p]) || isWord(text[p])) && kind(p - 1) === 'plain') p--
    while (q > 0 && isWord(was[was.length - q]) && (isWord(was[was.length - q - 1]) || isWord(text[text.length - q - 1])) && kind(was.length - q) === 'plain') q--
  }
  const goneAt = Array.from({ length: was.length - q - p }, (_, k) => p + k)
  if (goneAt.some((i) => kind(i) === 'other')) throw new TemplateError('failed', OTHERS_WORDS)
  const add = wordsToMd(text.slice(p, text.length - q))
  // where the words put in go
  let place: ReturnType<typeof placeAt>
  if (goneAt.length) {
    const last = goneAt[goneAt.length - 1]!
    place = kind(last) === 'mine' ? { at: chars[last]!.e, raw: true } : placeAt(md, spans, me, chars[last]!.e)
  } else if (p > 0) {
    place = kind(p - 1) === 'mine' ? { at: chars[p - 1]!.e, raw: true } : placeAt(md, spans, me, afterClosers(md, chars[p - 1]!.e, chars[p]?.s ?? md.length - (/<\/p>\s*$/i.test(md) ? 4 : 0)))
  } else {
    place = kind(0) === 'mine' ? { at: chars[0]!.s, raw: true } : placeAt(md, spans, me, chars[0]!.s)
  }
  if (add) {
    const put = place.raw ? add : place.split ? `</ins>${tags.ins}${add}</ins>${place.split.open}` : `${tags.ins}${add}</ins>`
    md = md.slice(0, place.at) + put + md.slice(place.at)
  }
  // the words taken out, last first so the earlier places still hold: runs side by side in the markdown, of one kind
  const runs: { s: number; e: number; kind: Kind }[] = []
  for (const i of goneAt) {
    const c = chars[i]!
    const k = kind(i)
    const last = runs[runs.length - 1]
    if (last && last.e === c.s && last.kind === k) last.e = c.e
    else runs.push({ s: c.s, e: c.e, kind: k })
  }
  for (const r of runs.reverse()) {
    if (r.kind === 'mine') {
      // the author takes back their own words
      md = md.slice(0, r.s) + md.slice(r.e)
      continue
    }
    const now = merge ? tcSpans(md) : []
    const after = now.find((x) => x.os === r.e && isMine(x, me, 'del'))
    const before = now.find((x) => x.ce === r.s && isMine(x, me, 'del'))
    let s = r.s
    let e = r.e
    if (after) md = md.slice(0, after.os) + md.slice(after.oe)
    if (before) {
      md = md.slice(0, before.cs) + md.slice(before.ce)
      s -= before.ce - before.cs
      e -= before.ce - before.cs
    }
    const close = after ? '' : '</del>'
    const open = before ? '' : (after?.open ?? tags.del)
    md = md.slice(0, s) + open + md.slice(s, e) + close + md.slice(e)
  }
  md = tidy(md)
  if (!md.trim()) md = BLANK_PARAGRAPH
  return checked(md, text)
}

/** The markdown, when it reads back as the typed words; else the change is refused, never written wrong. */
function checked(md: string, text: string): string {
  if (squashed(wordsOf(md).text) !== squashed(text)) throw new TemplateError('failed', NOT_KEPT)
  return md
}

/**
 * Enter at shown offset `offset` with Track changes on: the first paragraph's new markdown and the new paragraph's,
 * wholly inserted. In the middle, the words after the caret are struck in the first (never joined to an earlier
 * deletion) and are the new paragraph's words, so rejecting the change restores the first exactly. Words after the
 * caret that are a suggested change (anyone's, the person's own too) are refused: rejecting would lose them.
 */
export function trackedSplit(doc: { md: string; heading?: number }, offset: number, me: Typist, at: string): { first: string; second: string } {
  const { text: was, chars } = wordsOf(doc.md)
  const tags = tagsOf(me, at)
  const k = Math.max(0, Math.min(offset, was.length))
  const tail = was.slice(k)
  if (!tail.trim()) return { first: doc.md, second: `${tags.ins}${BLANK_PARAGRAPH}</ins>` }
  const spans = tcSpans(doc.md)
  if (chars.slice(k).some((c) => kindOf(spans, me, c) !== 'plain')) throw new TemplateError('failed', SPLIT_MOVES_A_SUGGESTION)
  const first = trackedMdForWords(doc, was.slice(0, k), me, at, false) ?? doc.md
  return { first, second: `${tags.ins}${wordsToMd(tail.trim())}</ins>` }
}

/**
 * Backspace at the start of paragraph `b` with Track changes on: `a`'s new markdown (null: as it is) and `b`'s (null:
 * the paragraph goes). Its words are inserted at the end of `a`, and `b` is wholly struck. A paragraph wholly the
 * person's own insertion is taken back instead, and when `a` ends with the person's struck words that are the same
 * words (an Enter in the middle), they are unstruck: the paragraph is as it was before the Enter.
 */
export function trackedJoin(a: { md: string; heading?: number }, b: { md: string; heading?: number }, me: Typist, at: string): { first: string | null; second: string | null } {
  const wa = wordsOf(a.md)
  const wb = wordsOf(b.md)
  const bSpans = tcSpans(b.md)
  const tags = tagsOf(me, at)
  // only the person's own insertions, and every word shown is in one
  const wholeMine = bSpans.length > 0 && bSpans.every((x) => isMine(x, me, 'ins')) && wb.chars.every((c) => kindOf(bSpans, me, c) === 'mine')
  if (wholeMine) {
    if (!wb.text.trim()) return { first: null, second: null }
    const struck = tcSpans(a.md).filter((x) => isMine(x, me, 'del')).pop()
    const after = struck ? a.md.slice(struck.ce).replace(/<\/p>\s*$/i, '') : ''
    if (struck && !after.trim() && squashed(wordsOf(a.md.slice(struck.oe, struck.cs)).text) === squashed(wb.text))
      return { first: a.md.slice(0, struck.os) + a.md.slice(struck.oe, struck.cs) + a.md.slice(struck.ce), second: null }
    return { first: trackedMdForWords(a, wa.text + wb.text, me, at), second: null }
  }
  if (bSpans.length) throw new TemplateError('failed', JOIN_HOLDS_A_SUGGESTION)
  if (!wb.chars.length) return { first: null, second: `${tags.del}${b.md.trim() || BLANK_PARAGRAPH}</del>` }
  const s = wb.chars[0]!.s
  const e = wb.chars[wb.chars.length - 1]!.e
  return { first: trackedMdForWords(a, wa.text + wb.text, me, at), second: `${b.md.slice(0, s)}${tags.del}${b.md.slice(s, e)}</del>${b.md.slice(e)}` }
}

/* ------------------------------------------------------------------ what the page draws */

/** A run of a paragraph's words as drawn: plain, inserted or struck, with who made the mark and when. */
export interface TcSegment {
  text: string
  kind: 'plain' | 'ins' | 'del'
  author?: TcAuthor
}

/**
 * A paragraph's words in runs to draw the way Word shows tracked changes: inserted words marked, struck words drawn
 * struck through in place. Null when the paragraph has no tracked change, or when its struck words cannot be placed
 * so that the words shown read exactly as the page's (then it is drawn as plain words, the margin marks still showing
 * the change).
 */
export function tcSegments(md: string): TcSegment[] | null {
  const spans = tcSpans(md)
  if (!spans.length) return null
  // the struck words read as if inserted: `<del` and `<ins` are the same length, so every place in the markdown holds
  const all = wordsOf(md.replace(/<(\/?)del(?=[\s>])/gi, '<$1ins')).chars
  const marked = all.map((c) => {
    const del = spans.find((x) => x.tag === 'del' && x.oe <= c.s && c.e <= x.cs)
    const ins = del ? undefined : insAround(spans, c.s, c.e)
    return { ch: c.ch, span: del ?? ins, kind: (del ? 'del' : ins ? 'ins' : 'plain') as TcSegment['kind'] }
  })
  // the shown words lose their spaces at the ends, as the page's words do
  const shown = marked.flatMap((m, i) => (m.kind === 'del' ? [] : [i]))
  for (const end of [shown, [...shown].reverse()])
    for (const i of end) {
      if (!/\s/.test(marked[i]!.ch)) break
      marked[i]!.kind = 'del'
      marked[i]!.ch = ''
    }
  const out: (TcSegment & { span?: TcSpan })[] = []
  for (const m of marked) {
    if (!m.ch) continue
    const last = out[out.length - 1]
    if (last && last.kind === m.kind && last.span === m.span) last.text += m.ch
    else out.push({ text: m.ch, kind: m.kind, span: m.span, ...(m.span ? { author: m.span.author } : {}) })
  }
  const segments = out.map(({ span: _, ...s }) => s)
  if (segments.filter((s) => s.kind !== 'del').map((s) => s.text).join('') !== wordsOf(md).text) return null
  return segments
}
