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
// - A paragraph restarts EVERY deeper level, not only the next one (deeperResetCss).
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

const counter = (className: string, numId: string, level: number) => `${className}-num-${numId}-${level}`

/** The levels of each list, by numId: start and whether docx-preview draws it (by level). */
function listLevels(doc: ParsedDocument): Map<string, Map<number, number>> {
  const out = new Map<string, Map<number, number>>()
  for (const level of doc.numberingPart?.domNumberings ?? []) {
    if (level.id === undefined) continue
    let levels = out.get(level.id)
    if (!levels) out.set(level.id, (levels = new Map()))
    levels.set(level.level ?? 0, level.start ?? 1)
  }
  return out
}

/** The resets a paragraph at `level` makes: every deeper level back to start - 1. */
function deeperResets(className: string, numId: string, level: number, levels: Map<number, number>): string[] {
  const out: string[] = []
  for (const [deeper, start] of [...levels].sort((a, b) => a[0] - b[0])) {
    if (deeper > level) out.push(`${counter(className, numId, deeper)} ${start - 1}`)
  }
  return out
}

/** A rule per list level restarting every deeper level (placed after docx-preview's numbering sheet). */
export function deeperResetCss(doc: ParsedDocument, className: string): string {
  const rules: string[] = []
  for (const [numId, levels] of listLevels(doc)) {
    for (const level of levels.keys()) {
      const resets = deeperResets(className, numId, level, levels)
      if (resets.length > 1) rules.push(`p.${counter(className, numId, level)}{counter-set:${resets.join(' ')}}`)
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
      const start = levels.get(shown)
      if (start === undefined) continue
      sets.push(`${counter(className, level.numId, shown)} ${start}`)
      seen.add(shown)
    }
    seen.add(level.level)
    for (const deeper of [...seen]) if (deeper > level.level) seen.delete(deeper)
    if (sets.length === 0) continue
    const resets = deeperResets(className, level.numId, level.level, levels)
    el.cssStyle = { ...el.cssStyle, 'counter-set': [...sets, ...resets].join(' ') }
    marked++
  }
  return marked
}
