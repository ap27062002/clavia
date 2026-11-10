// The pure half of the add-in's live sync (LB-535, LB-433): finding an edit's place among Word's
// paragraphs, Word's comments as the automation takes them, and the small text helpers. Nothing
// here touches Office; officePort.ts does that, and loop.ts decides when.
import type { WordAddinComment } from '@/data/automationTypes'
import type { AddinEdit } from './protocol'

/**
 * A paragraph's key, as `Legal Document | Word Add-in` makes it: its last 60 letters and digits,
 * lower case, everything else left out. The tail, so a clause number Word draws by itself (and the
 * page holds as text) does not change it.
 */
export function paragraphKey(text: string): string {
  const k = text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '')
  return k.length > 60 ? k.slice(k.length - 60) : k
}

const blank = (text: string) => !text.replace(/[\s​﻿]/g, '')

export interface EditPlace {
  /** the neighbour before the edit, or -1 at the start of the document */
  after: number
  /** the neighbour after it, or the paragraph count at the end of the document */
  before: number
  /** the paragraphs with words between the two neighbours: they go, the edit's paragraphs come */
  replace: number[]
}

/**
 * Where an edit goes among Word's paragraphs (their text, in order): the paragraph whose key is
 * `after.key`, then the next one whose key is `before.key`. With the same neighbours found more
 * than once, the place whose gap is closest to what Word had there (`wordWas`) wins, then the
 * first. Null when a neighbour is not found: the edit waits, and the next poll returns it again.
 *
 * Empty paragraphs between the neighbours stay (the automation does not count them), and at the
 * very start or end of the document they are not part of the edit.
 */
export function placeEdit(texts: string[], edit: Pick<AddinEdit, 'after' | 'before' | 'wordWas'>): EditPlace | null {
  const keys = texts.map(paragraphKey)
  const afters = edit.after ? keys.flatMap((k, i) => (k === edit.after!.key ? [i] : [])) : [-1]
  const want = edit.wordWas.filter((t) => !blank(t)).length
  let best: (EditPlace & { off: number }) | null = null
  for (const a of afters) {
    let b = texts.length
    if (edit.before) {
      b = keys.findIndex((k, i) => i > a && k === edit.before!.key)
      if (b < 0) continue
    }
    const replace: number[] = []
    for (let i = a + 1; i < b; i++) if (!blank(texts[i])) replace.push(i)
    const off = Math.abs(replace.length - want)
    if (!best || off < best.off) best = { after: a, before: b, replace, off }
  }
  if (!best) return null
  return { after: best.after, before: best.before, replace: best.replace }
}

/** Word's comments in a fixed order and form, so two reads can be told apart by a string compare. */
export function commentsSignature(comments: WordAddinComment[]): string {
  const rows = [...comments]
    .sort((x, y) => (x.id < y.id ? -1 : x.id > y.id ? 1 : 0))
    .map((c) => [c.id, c.author, c.text, c.quote, c.resolved, c.replies.map((r) => [r.author, r.text])])
  return JSON.stringify(rows)
}

/** One comment as Office.js loads it, in the shape the automation takes (`word`). */
export function toWordComment(raw: {
  id?: unknown
  authorName?: unknown
  content?: unknown
  resolved?: unknown
  quote?: unknown
  replies?: { authorName?: unknown; content?: unknown }[]
}): WordAddinComment | null {
  const s = (v: unknown) => (typeof v === 'string' ? v : '')
  if (!s(raw.id)) return null
  return {
    id: s(raw.id),
    author: s(raw.authorName),
    text: s(raw.content),
    quote: s(raw.quote),
    resolved: raw.resolved === true,
    replies: (raw.replies ?? []).map((r) => ({ author: s(r.authorName), text: s(r.content) })),
  }
}

/** Word's search takes at most 255 characters, and `^` starts one of its own codes: cut there. */
export function wordSearchText(search: string): string {
  const cut = search.split('^')[0]
  return cut.replace(/\s+/g, ' ').trim().slice(0, 255).trim()
}

/** Which of `hits` places a comment goes on: the `occurrence`-th (from 0) when there is one, else the first. */
export function pickOccurrence(hits: number, occurrence: number | null): number {
  if (hits <= 0) return -1
  return occurrence !== null && occurrence >= 0 && occurrence < hits ? occurrence : 0
}

/** Bytes as base64, in pieces, so a large file never meets the argument limit of String.fromCharCode. */
export function bytesToBase64(bytes: Uint8Array): string {
  let bin = ''
  const step = 0x8000
  for (let i = 0; i < bytes.length; i += step) bin += String.fromCharCode(...bytes.subarray(i, i + step))
  return btoa(bin)
}

/** The wait before the next poll after `failures` failures in a row: 2 s, doubling, at most 30 s. */
export const pollDelay = (everyMs: number, failures: number) => Math.min(30_000, everyMs * 2 ** Math.max(0, Math.min(failures, 6)))
