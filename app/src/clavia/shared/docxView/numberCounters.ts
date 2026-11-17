// Ours: list numbers counted as Word counts them. docx-preview gives each list level a CSS counter
// set to (start - 1) and raised by each paragraph at that level. Three places that differs from Word:
//
// - A level shown in a number before any paragraph used it ("%1.%2" on the first paragraph at level
//   2) shows its START in Word; the counter, never raised, showed start - 1. A clause list whose
//   first level starts at 2 and is never used itself (only "%1.%2" paragraphs) drew "1.15" where
//   Word draws "2.15" (Collaboration Agreement 2018, clause 2.15). Such a paragraph sets the level
//   to its start (orphanLevels, on the parsed tree).
// - A level's start can be changed for one list (w:num/w:lvlOverride/w:startOverride);
//   docx-preview read only the abstract level's start (applyStartOverrides).
// - A paragraph restarts EVERY deeper level, not only the next one (deeperResetCss), unless the
//   deeper level says otherwise (w:lvlRestart: 0 never restarts, n restarts only after levels 1..n;
//   levelRestarts).
// - A list can replace a whole level (a w:lvl inside w:lvlOverride: "Part %1:" for one list of an
//   "Article %1" numbering); docx-preview read only the abstract levels. Each such list is given
//   its own copy of the abstract numbering before docx-preview reads it (foldLevelOverrides).
// - A numbering can take its levels from a numbering style (w:numStyleLink names the style; the
//   numbering that defines it carries w:styleLink with the same name). docx-preview reads only a
//   numbering's own levels, so such a list drew no number and no indent (loop3 bug hunt:
//   n01-legalnum). The defining numbering's levels are copied in first (resolveStyleLinks).
// - A style may name its list (w:numId) and not its level (w:ilvl). Word takes the level whose
//   w:pStyle names the style, else the first; docx-preview handled the first case only and drew no
//   number for the second ("docx-num-4-undefined"). The first level is written in (withListLevels).
import {
  indexLevels,
  indexStyles,
  paragraphLevel,
  type ParsedDocument,
} from './parsedTree'

/** The start each list (numId) gives a level instead of its abstract level's, by `numId:level`. */
export function startOverrides(numberingXml: string): Map<string, number> {
  const out = new Map<string, number>()
  if (!numberingXml.includes('<w:startOverride')) return out
  for (const n of numberingXml.matchAll(/<w:num\b[^>]*\bw:numId="([^"]+)"[^>]*>([\s\S]*?)<\/w:num>/g)) {
    for (const o of n[2].matchAll(/<w:lvlOverride\b[^>]*\bw:ilvl="(\d+)"[^>]*>([\s\S]*?)<\/w:lvlOverride>/g)) {
      const start = /<w:startOverride\b[^>]*\bw:val="(\d+)"/.exec(o[2])?.[1]
      if (start !== undefined) out.set(`${n[1]}:${o[1]}`, Number(start))
    }
  }
  return out
}

/** Each list level's start, with the list's own override where it has one. */
export function applyStartOverrides(doc: ParsedDocument, overrides: Map<string, number>): void {
  if (overrides.size === 0) return
  for (const level of doc.numberingPart?.domNumberings ?? []) {
    const start = overrides.get(`${level.id}:${level.level ?? 0}`)
    if (start !== undefined) level.start = start
  }
}

const NUM = /<w:num\b[^>]*\bw:numId="([^"]+)"[^>]*>([\s\S]*?)<\/w:num>/g
const ABSTRACT = /<w:abstractNum\b[^>]*\bw:abstractNumId="([^"]+)"[^>]*>([\s\S]*?)<\/w:abstractNum>/g
// a whole level: `<w:lvl ` (never <w:lvlText …/> and the like), to its own close
const LEVEL = /<w:lvl\s[^>]*?\bw:ilvl="(\d+)"[^>]*>[\s\S]*?<\/w:lvl>/g

/**
 * The numbering part with each abstract numbering that takes its levels from a numbering style
 * (w:numStyleLink) given the levels of the abstract numbering that defines that style (w:styleLink
 * of the same name), for each level it does not define itself. The link stays. A part with no
 * such link, or a link no numbering defines, is returned as it is. Runs before foldLevelOverrides,
 * so a list overriding a level of a linked numbering copies the resolved levels.
 */
export function resolveStyleLinks(numberingXml: string): string {
  if (!numberingXml.includes('<w:numStyleLink')) return numberingXml
  const defining = new Map<string, string[]>()
  for (const a of numberingXml.matchAll(ABSTRACT)) {
    const style = /<w:styleLink\b[^>]*\bw:val="([^"]+)"/.exec(a[2])?.[1]
    if (style !== undefined && !defining.has(style)) defining.set(style, [...a[2].matchAll(LEVEL)].map((l) => l[0]))
  }
  const out = numberingXml.replace(ABSTRACT, (whole: string, _id: string, body: string) => {
    const style = /<w:numStyleLink\b[^>]*\bw:val="([^"]+)"/.exec(body)?.[1]
    const levels = style === undefined ? undefined : defining.get(style)
    if (!levels) return whole
    const own = new Set([...body.matchAll(LEVEL)].map((l) => l[1]))
    const added = levels.filter((lvl) => !own.has(/\bw:ilvl="(\d+)"/.exec(lvl)?.[1] ?? ''))
    if (added.length === 0) return whole
    const close = whole.lastIndexOf('</w:abstractNum>')
    return whole.slice(0, close) + added.join('') + whole.slice(close)
  })
  return out
}

/**
 * The styles part with each style whose w:numPr names a list (w:numId) but no level (w:ilvl) given
 * the first level, as Word reads it, unless a list level names the style (a w:lvl's w:pStyle):
 * Word, and docx-preview, take that level's number then. A w:numId of 0 (no list) and any other
 * style are left as they are.
 */
export function withListLevels(stylesXml: string, numberingXml = ''): string {
  if (!stylesXml.includes('<w:numPr>')) return stylesXml
  const named = new Set([...numberingXml.matchAll(/<w:pStyle\b[^>]*?\bw:val="([^"]+)"/g)].map((m) => m[1]))
  return stylesXml.replace(/<w:style\b[^>]*>(?:(?!<\/w:style>)[\s\S])*<\/w:style>/g, (style: string) => {
    const id = /\bw:styleId="([^"]+)"/.exec(style)?.[1]
    if (id === undefined || named.has(id)) return style
    return style.replace(/<w:numPr>((?:(?!<\/w:numPr>)[\s\S])*?)<\/w:numPr>/, (whole: string, inner: string) =>
      // numId 0 takes numbering away: it names no list to be at a level of
      /<w:numId\b/.test(inner) && !/<w:numId\b[^>]*?\bw:val="0"/.test(inner) && !/<w:ilvl\b/.test(inner) ? `<w:numPr><w:ilvl w:val="0"/>${inner}</w:numPr>` : whole,
    )
  })
}

const abstractIdOf = (num: string) => /<w:abstractNumId\b[^>]*\bw:val="([^"]+)"/.exec(num)?.[1]

/**
 * The numbering part with each list that replaces a whole level (w:lvlOverride holding a w:lvl)
 * pointed at its own copy of its abstract numbering, the level replaced there. The list's
 * w:startOverride stays where it is (startOverrides reads it, and it wins over the level's start).
 * A part with no such list is returned as it is.
 */
export function foldLevelOverrides(numberingXml: string): string {
  if (!/<w:lvlOverride\b[^>]*>(?:(?!<\/w:lvlOverride>)[\s\S])*?<w:lvl\s/.test(numberingXml)) return numberingXml
  const abstracts = new Map<string, { open: string; body: string }>()
  for (const a of numberingXml.matchAll(ABSTRACT)) abstracts.set(a[1], { open: a[0].slice(0, a[0].indexOf('>') + 1), body: a[2] })
  const copies: string[] = []
  const out = numberingXml.replace(NUM, (num: string, numId: string, inner: string) => {
    const levels = new Map<number, string>()
    const rest = inner.replace(/(<w:lvlOverride\b[^>]*>)([\s\S]*?)(<\/w:lvlOverride>)/g, (_o, open: string, body: string, close: string) =>
      open + body.replace(LEVEL, (lvl: string, ilvl: string) => (levels.set(Number(ilvl), lvl), '')) + close,
    )
    const abstractId = abstractIdOf(inner)
    const abstract = abstractId === undefined ? undefined : abstracts.get(abstractId)
    if (levels.size === 0 || !abstract) return num
    const copyId = `lbx${numId}`
    let body = abstract.body.replace(LEVEL, (lvl: string, ilvl: string) => {
      const own = levels.get(Number(ilvl))
      if (own === undefined) return lvl
      levels.delete(Number(ilvl))
      return own
    })
    // a level the abstract numbering does not have is added to the copy
    body += [...levels.values()].join('')
    copies.push(`${abstract.open.replace(/\bw:abstractNumId="[^"]+"/, `w:abstractNumId="${copyId}"`)}${body}</w:abstractNum>`)
    const pointed = rest.replace(/(<w:abstractNumId\b[^>]*\bw:val=")[^"]+"/, `$1${copyId}"`)
    return num.replace(inner, () => pointed)
  })
  if (copies.length === 0) return numberingXml
  // abstract numberings come before the lists, as Word writes them
  const first = out.search(/<w:num\b/)
  return first < 0 ? out : out.slice(0, first) + copies.join('') + out.slice(first)
}

/** Each list level's w:lvlRestart, by `numId:level` (0: never restarts; n: restarts only after levels 1..n). */
export function levelRestarts(numberingXml: string): Map<string, number> {
  const out = new Map<string, number>()
  if (!numberingXml.includes('<w:lvlRestart')) return out
  const byAbstract = new Map<string, [number, number][]>()
  for (const a of numberingXml.matchAll(ABSTRACT)) {
    const levels: [number, number][] = []
    for (const l of a[2].matchAll(LEVEL)) {
      const restart = /<w:lvlRestart\b[^>]*\bw:val="(\d+)"/.exec(l[0])?.[1]
      if (restart !== undefined) levels.push([Number(l[1]), Number(restart)])
    }
    if (levels.length > 0) byAbstract.set(a[1], levels)
  }
  for (const n of numberingXml.matchAll(NUM)) {
    const id = abstractIdOf(n[2])
    for (const [level, restart] of (id === undefined ? undefined : byAbstract.get(id)) ?? []) out.set(`${n[1]}:${level}`, restart)
  }
  return out
}

/** Each list level's w:lvlRestart put on its parsed level (read by deeperResetCss and orphanLevels). */
export function applyLevelRestarts(doc: ParsedDocument, restarts: Map<string, number>): void {
  if (restarts.size === 0) return
  for (const level of doc.numberingPart?.domNumberings ?? []) {
    const restart = restarts.get(`${level.id}:${level.level ?? 0}`)
    if (restart !== undefined) level.restart = restart
  }
}

const counter = (className: string, numId: string, level: number) => `${className}-num-${numId}-${level}`

interface ListLevel {
  start: number
  /** w:lvlRestart: 0 never restarts; n restarts only after a paragraph at levels 1..n (ilvl < n) */
  restart?: number
}

/** The levels of each list, by numId: start and restart rule (by level). */
function listLevels(doc: ParsedDocument): Map<string, Map<number, ListLevel>> {
  const out = new Map<string, Map<number, ListLevel>>()
  for (const level of doc.numberingPart?.domNumberings ?? []) {
    if (level.id === undefined) continue
    let levels = out.get(level.id)
    if (!levels) out.set(level.id, (levels = new Map()))
    levels.set(level.level ?? 0, { start: level.start ?? 1, restart: level.restart })
  }
  return out
}

/** Whether a paragraph at `level` restarts a deeper level, as the deeper level's w:lvlRestart says. */
const restartsAfter = (deeper: ListLevel, level: number) => deeper.restart === undefined || level < deeper.restart

/** The resets a paragraph at `level` makes: every deeper level its restart rule allows, back to start - 1. */
function deeperResets(className: string, numId: string, level: number, levels: Map<number, ListLevel>): string[] {
  const out: string[] = []
  for (const [deeper, def] of [...levels].sort((a, b) => a[0] - b[0])) {
    if (deeper > level && restartsAfter(def, level)) out.push(`${counter(className, numId, deeper)} ${def.start - 1}`)
  }
  return out
}

/**
 * A rule per list level restarting the deeper levels (placed after docx-preview's numbering sheet,
 * which resets only the next level, always): written where that differs, `none` where a level
 * resets nothing but docx-preview reset the next one.
 */
export function deeperResetCss(doc: ParsedDocument, className: string): string {
  const rules: string[] = []
  for (const [numId, levels] of listLevels(doc)) {
    for (const level of [...levels.keys()].sort((a, b) => a - b)) {
      const resets = deeperResets(className, numId, level, levels)
      const next = levels.get(level + 1)
      const drawn = next ? [`${counter(className, numId, level + 1)} ${next.start - 1}`] : []
      if (resets.join(' ') === drawn.join(' ')) continue
      if (resets.length > 0) rules.push(`p.${counter(className, numId, level)}{counter-set:${resets.join(' ')}}`)
      else if (drawn.length > 0) rules.push(`p.${counter(className, numId, level)}{counter-set:none}`)
    }
  }
  return rules.join('\n')
}

/**
 * Each body paragraph whose number shows a level no paragraph has used yet (since a paragraph above
 * it last restarted it) sets that level to its start, along with the resets its own level makes.
 */
export function orphanLevels(doc: ParsedDocument, className: string): number {
  const styles = indexStyles(doc)
  const levelDefs = indexLevels(doc)
  const lists = listLevels(doc)
  const used = new Map<string, Set<number>>()
  let marked = 0
  const body = doc.documentPart?.body
  const stack: { el: typeof body; depth: number }[] = body ? [{ el: body, depth: 0 }] : []
  // document order without recursion: children pushed in reverse
  while (stack.length > 0) {
    const { el, depth } = stack.pop()!
    if (!el) continue
    if (el.type !== 'paragraph') {
      if (depth < 64) for (const child of [...(el.children ?? [])].reverse()) stack.push({ el: child, depth: depth + 1 })
      continue
    }
    const level = paragraphLevel(el, styles, levelDefs)
    if (!level?.def?.levelText) continue
    const levels = lists.get(level.numId)
    if (!levels) continue
    let seen = used.get(level.numId)
    if (!seen) used.set(level.numId, (seen = new Set()))
    const sets: string[] = []
    for (const m of level.def.levelText.matchAll(/%(\d)/g)) {
      const shown = Number(m[1]) - 1
      if (shown >= level.level || seen.has(shown)) continue
      const start = levels.get(shown)?.start
      if (start === undefined) continue
      sets.push(`${counter(className, level.numId, shown)} ${start}`)
      seen.add(shown)
    }
    seen.add(level.level)
    for (const deeper of [...seen]) {
      const def = levels.get(deeper)
      if (deeper > level.level && (!def || restartsAfter(def, level.level))) seen.delete(deeper)
    }
    if (sets.length === 0) continue
    const resets = deeperResets(className, level.numId, level.level, levels)
    el.cssStyle = { ...el.cssStyle, 'counter-set': [...sets, ...resets].join(' ') }
    marked++
  }
  return marked
}
