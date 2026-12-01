// When the box's @ and / menus wait, and when the @ menu closes, as plain logic (Composer reads it).
// Standard keys are an engineering call (LB-1331), not the PM's: in an open menu that is still
// loading and draws no row, Enter picks nothing and sends nothing, and the words stay (LB-1630).
// The @ query may hold single spaces, so a name such as "QA test only - chat-composer - 13" can be
// found (LB-1631, chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out);
// two spaces in a row end it (richDoc's atTrigger), and so does a query with a space in it that the
// search answered with nothing, so a sentence typed after a stray @ does not keep the menu up.

import { atTrigger, slashTrigger } from './richDoc'
import type { Doc } from './types'

/** The words after one @ that the menu closed on for matching nothing. */
export interface AtShut {
  from: number
  q: string
}

/** Is the open menu loading with no row drawn? Enter then waits: no pick, no send. */
export function menuLoading(
  kind: 'tag' | 'skill',
  s: { tagLoading: boolean; tagRows: number; skillsLoading: boolean },
): boolean {
  return kind === 'tag' ? s.tagLoading && s.tagRows === 0 : s.skillsLoading
}

/**
 * Does the @ menu close for matching nothing? Only once the query holds a space, only on the
 * search's answer for these very words (`readFor`, the trimmed words the last read was asked for),
 * and never while a read failed, whose reason the menu shows instead.
 */
export function atShutsOnNoMatch(s: { q: string; readFor: string | null; loading: boolean; rows: number; problems: number }): boolean {
  return /\s/.test(s.q) && !s.loading && s.readFor === s.q.trim() && s.rows === 0 && s.problems === 0
}

/** The @ at `from` stays shut while what follows it still starts with the words it shut on. */
export function atStaysShut(shut: AtShut | null, from: number, q: string): boolean {
  return !!shut && shut.from === from && q.startsWith(shut.q)
}

/**
 * Is the open menu's @ or /, with the words it lists for, still the one before the caret? A caret
 * moved away (a click, an arrow) leaves it stale, and a pick then replaces only "the @ text"
 * (chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out): never the words
 * between that @ and the new caret.
 */
export function tokStillAt(doc: Doc, caret: number, tok: { kind: 'tag' | 'skill'; from: number; q: string }): boolean {
  const t = tok.kind === 'tag' ? atTrigger(doc, caret) : slashTrigger(doc, caret)
  return !!t && t.from === tok.from && t.query === tok.q
}
