// A live-doc block's markdown read as the words a person sees (LB-548), each word's characters
// tied to where they sit in the markdown, so an edit found in the words can be written back
// into the markdown at exactly that place.
//
// WHY NOT THE OUTLINE'S TEXT. `GET /api/doc/<id>/outline` strips bold, but leaves a tracked
// change's raw tags in its `text` (measured on orbit UAT, Dummy_MSA_Redlined, revision 7:
// `… as of <del data-name="Priya Nair …">October 1, 2026</del><ins …>November 15, 2026</ins> …`),
// and drops a heading's number ("## 1. Definitions" reads "Definitions"). A review would read
// the tags as words and quote them. So the words are read here, from the markdown, the way
// `liveDocMd.ts` draws it: struck words (inside `<del>`) are not part of the text, inserted words
// are, and markup (marks, tags, escapes, entities, list and heading markers) is not.

/** One character of the visible text, and the markdown it came from: `md.slice(s, e)`. */
export interface Char {
  ch: string
  s: number
  e: number
}

export interface BlockText {
  /** the visible words */
  text: string
  /** one per character of `text` */
  chars: Char[]
  /** drawn as it is and never typed into on the page (a table, an image, a list in a list) */
  fixed: boolean
}

const ENTITIES: Record<string, string> = { nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }
const ESCAPABLE = '\\`*_{}[]()#+-.!~<>|'
const TC_OPEN = /^<(ins|del)((?:\s+data-(?:by|name|at|kind|in)="[^"<>]*")*)\s*>/i
const OTHER_TAG = /^<(?:\/(?:ins|del|span|u|mark|p)|span\s+style="[^"]*"|u|mark|br\s*\/?)>/i
const LIST_LINE = /^\s*([-*+]|\d+[.)])\s+/

/** Stands in for a character that is no mark: an escaped one (`\*`), or a run already read as marks. */
const NOT_A_MARK = '\u0001'

/**
 * The markdown positions of single `*` or `_` that are emphasis marks, as `liveDocMd` reads them. An escaped mark
 * (`\_`) is a plain character, never half of a pair (LB-1559). Three marks on each side (`***x***`, `___x___`) are
 * bold and italic: the reader skips the first two of each run as bold, so the third is the italic mark. A `*` may
 * stand against an underscore (`__*x*__`), as liveDocMd draws it.
 */
function emphasisMarks(md: string): Set<number> {
  const at = new Set<number>()
  let plain = md.replace(/\\[\\*_]/g, NOT_A_MARK.repeat(2))
  for (const re of [/(^|[^*\p{L}\p{N}])\*\*\*(?!\s)(.+?)\*\*\*(?!\*)/gu, /(^|[^_\w])___(?!\s)(.+?)___(?!\w)/g]) {
    for (const m of plain.matchAll(re)) {
      const open = (m.index ?? 0) + m[1].length
      const close = open + 3 + m[2].length
      at.add(open + 2)
      at.add(close + 2)
      plain = plain.slice(0, open) + NOT_A_MARK.repeat(3) + plain.slice(open + 3, close) + NOT_A_MARK.repeat(3) + plain.slice(close + 3)
    }
  }
  for (const re of [/(^|[^*\p{L}\p{N}])\*(?!\s)(.+?)\*(?![\p{L}\p{N}])/gu, /(^|[^_\w])_(?!\s)(.+?)_(?!\w)/g]) {
    for (const m of plain.matchAll(re)) {
      const open = (m.index ?? 0) + m[1].length
      at.add(open)
      at.add(open + 1 + m[2].length)
    }
  }
  return at
}

/** Where each line's text starts once its block marker (heading, list, quote) is skipped. */
function lineStarts(md: string): Map<number, number> {
  const skip = new Map<number, number>()
  const lines = md.split('\n')
  const isList = lines.length > 0 && LIST_LINE.test(lines[0]) && lines.every((l) => LIST_LINE.test(l) || /^\s+\S/.test(l))
  const isQuote = lines.every((l) => l.startsWith('>'))
  let pos = 0
  lines.forEach((line, i) => {
    let n = 0
    if (i === 0) n = /^#{1,6}\s+/.exec(line)?.[0].length ?? /^\\(?=\d+[.)]\s)/.exec(line)?.[0].length ?? 0
    if (isList) n = LIST_LINE.exec(line)?.[0].length ?? /^\s+/.exec(line)?.[0].length ?? 0
    if (isQuote) n = /^>\s?/.exec(line)?.[0].length ?? 0
    if (n) skip.set(pos, pos + n)
    pos += line.length + 1
  })
  return skip
}

/** A block's markdown as the words a person sees, each tied to its markdown. */
export function blockText(md: string): BlockText {
  const fixed =
    /!\[[^\]]*\]\(/.test(md) ||
    md.split('\n').some((l) => /^\s{2,}([-*+]|\d+[.)])\s/.test(l)) ||
    (md.includes('\n') && md.split('\n').every((l) => l.trim().startsWith('|')))
  const chars: Char[] = []
  if (md.trim() === '&nbsp;') return { text: '', chars, fixed }
  const em = emphasisMarks(md)
  const starts = lineStarts(md)
  let deleted = 0
  let code = false
  const push = (ch: string, s: number, e: number) => {
    if (!deleted) chars.push({ ch, s, e })
  }
  let i = 0
  // a paragraph with its own look is wrapped `<p style="…">…</p>`
  const wrap = /^<p style="[^"<>]*">/i.exec(md)
  if (wrap) i = wrap[0].length
  while (i < md.length) {
    const skipTo = starts.get(i)
    if (skipTo !== undefined && skipTo > i) {
      i = skipTo
      continue
    }
    const rest = md.slice(i)
    const c = md[i]
    if (code) {
      if (c === '`') code = false
      else push(c, i, i + 1)
      i++
      continue
    }
    if (c === '\\' && i + 1 < md.length && ESCAPABLE.includes(md[i + 1])) {
      push(md[i + 1], i, i + 2)
      i += 2
      continue
    }
    if (c === '\\' && (md[i + 1] === '\n' || i + 1 === md.length)) {
      i++
      continue
    }
    if (c === '`' && md.indexOf('`', i + 1) > i + 1) {
      code = true
      i++
      continue
    }
    if (c === '<') {
      const tc = TC_OPEN.exec(rest)
      if (tc) {
        if (tc[1].toLowerCase() === 'del') deleted++
        i += tc[0].length
        continue
      }
      if (/^<\/del>/i.test(rest)) {
        deleted = Math.max(0, deleted - 1)
        i += 6
        continue
      }
      const tag = OTHER_TAG.exec(rest)
      if (tag) {
        if (/^<br/i.test(tag[0])) push(' ', i, i + tag[0].length)
        i += tag[0].length
        continue
      }
    }
    if (c === '&') {
      const ent = /^&(#\d{1,6}|[a-z]+);/i.exec(rest)
      const named = ent ? (ent[1].startsWith('#') ? String.fromCharCode(Number(ent[1].slice(1))) : ENTITIES[ent[1].toLowerCase()]) : undefined
      if (ent && named !== undefined) {
        push(named, i, i + ent[0].length)
        i += ent[0].length
        continue
      }
    }
    if (rest.startsWith('**') || rest.startsWith('__') || rest.startsWith('~~')) {
      i += 2
      continue
    }
    if ((c === '*' || c === '_') && em.has(i)) {
      i++
      continue
    }
    if (c === '[') {
      const link = /^\[([^\]]*)\]\(([^)\s]*)\)/.exec(rest)
      if (link) {
        // the link's words are words; the brackets and the address are not
        const close = i + 1 + link[1].length
        for (let k = i + 1; k < close; k++) push(md[k], k, k + 1)
        i += link[0].length
        continue
      }
    }
    if (c === '\n') {
      // a line break inside a block reads as a space; markdown's own break marks are not words
      push(' ', i, i + 1)
      i++
      continue
    }
    if (c === ' ' && md.slice(i, i + 3) === '  \n') {
      i += 2
      continue
    }
    if (wrap && /^<\/p>\s*$/i.test(rest)) break
    push(c, i, i + 1)
    i++
  }
  // trailing spaces and a trailing break are not words
  while (chars.length && /\s/.test(chars[chars.length - 1].ch)) chars.pop()
  while (chars.length && /\s/.test(chars[0].ch)) chars.shift()
  return { text: chars.map((x) => x.ch).join(''), chars, fixed }
}
