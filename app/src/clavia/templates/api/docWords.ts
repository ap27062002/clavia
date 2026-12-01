// Area C — a doc block's markdown read as the words the page shows (documentHost/web/docText.ts), with a template's
// own reading of a blank line of underscores, and where words typed after a marked word go. Shared by the plain
// writer (editorDoc.ts mdForWords) and the tracked one (trackedDoc.ts); pure, so both are tested in node.
import { blockText } from '@/documentHost/web/docText'

/** A stand-in for one underscore of a run (a blank line to fill: "Date: ________"), the same length, so no position moves. */
const RUN = '\uE000'

/**
 * A run of three or more underscores that is a blank line to fill, each underscore swapped for RUN. A run with a word
 * on neither side is one; so is a run against a word on one side (a letter typed right after the blank line,
 * LB-1558) unless a run of three or more on the word's other side closes it as emphasis (`___bold italic___`).
 */
function blankRuns(md: string): string {
  return md.replace(/_{3,}/g, (m, at: number) => {
    const before = md[at - 1] ?? ''
    const after = md[at + m.length] ?? ''
    // escaped, or a run with a word on both sides: left to the reader as it is
    if (before === '\\' || (/\w/.test(before) && /\w/.test(after))) return m
    const opens = /\w/.test(after) && /[^\s\\_]_{3,}(?!\w)/.test(md.slice(at + m.length))
    const closes = /\w/.test(before) && /(?<![\w\\])_{3,}[^\s_]/.test(md.slice(0, at))
    return opens || closes ? m : RUN.repeat(m.length)
  })
}

/**
 * A block's markdown as the words the page shows, each tied to its markdown (documentHost/web/docText.ts), with a run
 * of underscores that is a blank line shown as underscores (blankRuns): blockText would read it as emphasis marks
 * and hide it.
 */
export function wordsOf(md: string) {
  const r = blockText(blankRuns(md))
  return { ...r, text: r.text.split(RUN).join('_'), chars: r.chars.map((c) => (c.ch === RUN ? { ...c, ch: '_' } : c)) }
}

/**
 * How many times an emphasis token stands in `md`, counted by runs of its mark that are not escaped: `**` in each run
 * of two or more, `*` in each run of odd length (`***` is both, LB-1559). A blank line of underscores is no mark.
 */
const countToken = (md: string, t: string) => {
  const c = t[0] === '*' ? '\\*' : t[0] === '_' ? '_' : '~'
  const runs = [...md.matchAll(new RegExp(`(?<!\\\\)${c}+`, 'g'))].map((m) => m[0].length)
  return runs.filter((n) => (t.length === 2 ? n >= 2 : n % 2 === 1)).length
}

/**
 * Where words typed right after a character go: after the markup that closes a mark the character is in (bold, a
 * link, a tracked insertion), never inside it, and before the markup that opens the next character's mark.
 */
export function afterClosers(md: string, at: number, end: number): number {
  const marks = blankRuns(md)
  let i = at
  while (i < end) {
    const rest = md.slice(i, end)
    const tag = /^<\/(u|mark|span|ins|del)>/i.exec(rest)?.[0] ?? /^\]\([^)]*\)/.exec(rest)?.[0]
    if (tag) {
      i += tag.length
      continue
    }
    const em = /^(\*\*|__|~~|\*|_)/.exec(rest)?.[0]
    // an emphasis token closes when the markdown before it holds an odd number of them
    if (em && countToken(marks.slice(0, i), em) % 2 === 1) {
      i += em.length
      continue
    }
    break
  }
  return i
}
