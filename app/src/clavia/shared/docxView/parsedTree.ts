// Ours: reading docx-preview's parsed tree (the step between parseAsync and renderDocument) for the
// passes in tabStops.ts and numberCounters.ts: each paragraph in order, its style chain, its list
// level, its indents. Only what those passes need; every walk is linear and depth-capped, as the
// file is untrusted (a table nested a thousand deep must not blow the stack).

export interface ParsedElement {
  type?: string
  children?: ParsedElement[]
  text?: string
  styleName?: string
  className?: string
  cssStyle?: Record<string, string>
  numbering?: { id?: string; level?: number }
  tabs?: ParsedTabStop[]
  font?: string
  char?: number
  id?: string
}

export interface ParsedTabStop {
  position?: string
  leader?: string
  style?: string
}

export interface ParsedStyle {
  id?: string
  isDefault?: boolean
  target?: string
  basedOn?: string
  name?: string
  styles?: { target?: string; values?: Record<string, string> }[]
  paragraphProps?: { tabs?: ParsedTabStop[]; numbering?: { id?: string; level?: number } }
}

export interface NumberingLevel {
  id?: string
  level?: number
  start?: number
  levelText?: string
  format?: string
  suff?: string
  pStyleName?: string
  pStyle?: Record<string, string>
  rStyle?: Record<string, string>
  bullet?: unknown
  /** ours: the level's w:lvlRestart (numberCounters.ts) */
  restart?: number
}

export interface ParsedDocument {
  documentPart?: { body?: ParsedElement }
  stylesPart?: { styles?: ParsedStyle[] }
  numberingPart?: { domNumberings?: NumberingLevel[] }
  settingsPart?: { settings?: { defaultTabStop?: string; evenAndOddHeaders?: boolean } }
  parts?: { rootElement?: ParsedElement }[]
  footnotesPart?: { notes?: ParsedElement[] }
  endnotesPart?: { notes?: ParsedElement[] }
}

/** Nesting deeper than this is not walked: no real document nests tables this far. */
export const MAX_DEPTH = 64

/** A length docx-preview wrote ("35.45pt", "-18.00pt") in points; undefined when it is not one. */
export function points(value: string | undefined): number | undefined {
  if (!value) return undefined
  const m = /^\s*(-?\d+(?:\.\d+)?)pt\s*$/.exec(value)
  return m ? Number(m[1]) : undefined
}

/** Every paragraph under `root`, in document order (through tables, links, changes), depth-capped. */
export function paragraphsOf(root: ParsedElement | undefined): ParsedElement[] {
  const out: ParsedElement[] = []
  const visit = (el: ParsedElement, depth: number) => {
    if (depth > MAX_DEPTH) return
    if (el.type === 'paragraph') {
      out.push(el)
      return
    }
    for (const child of el.children ?? []) visit(child, depth + 1)
  }
  if (root) visit(root, 0)
  return out
}

/** The body's paragraphs, then each header and footer part's, then the notes'. */
export function allParagraphs(doc: ParsedDocument): { body: ParsedElement[]; other: ParsedElement[] } {
  const body = paragraphsOf(doc.documentPart?.body)
  const other: ParsedElement[] = []
  for (const part of doc.parts ?? []) {
    if (part.rootElement && (part.rootElement.type === 'header' || part.rootElement.type === 'footer')) {
      other.push(...paragraphsOf(part.rootElement))
    }
  }
  for (const note of [...(doc.footnotesPart?.notes ?? []), ...(doc.endnotesPart?.notes ?? [])]) other.push(...paragraphsOf(note))
  return { body, other }
}

/** The styles a paragraph takes, nearest first: its own style, then each it is based on. */
export function styleChain(styles: Map<string, ParsedStyle>, styleId: string | undefined): ParsedStyle[] {
  const chain: ParsedStyle[] = []
  const seen = new Set<string>()
  let at = styleId
  while (at && !seen.has(at) && chain.length < 20) {
    seen.add(at)
    const style = styles.get(at)
    if (!style) break
    chain.push(style)
    at = style.basedOn ?? undefined
  }
  return chain
}

export interface StyleIndex {
  byId: Map<string, ParsedStyle>
  defaultParagraph?: string
}

export function indexStyles(doc: ParsedDocument): StyleIndex {
  const byId = new Map<string, ParsedStyle>()
  let defaultParagraph: string | undefined
  for (const style of doc.stylesPart?.styles ?? []) {
    if (!style.id) continue
    byId.set(style.id, style)
    if (style.isDefault && style.target === 'p') defaultParagraph = style.id
  }
  return { byId, defaultParagraph }
}

export interface ParagraphLevel {
  numId: string
  level: number
  def?: NumberingLevel
}

/** The list level a paragraph is numbered at: its own w:numPr, or its style's; none for numId 0. */
export function paragraphLevel(
  p: ParsedElement,
  styles: StyleIndex,
  levels: Map<string, NumberingLevel>,
): ParagraphLevel | undefined {
  let numId = p.numbering?.id
  let level = p.numbering?.level
  const chain = styleChain(styles.byId, p.styleName ?? styles.defaultParagraph)
  if (numId === undefined) {
    for (const style of chain) {
      const n = style.paragraphProps?.numbering
      if (n?.id !== undefined) {
        numId = n.id
        level ??= n.level
        break
      }
    }
    // a style bound to a level by the level's w:pStyle (docx-preview's prodessNumberings)
    if (numId !== undefined && level === undefined && p.styleName) {
      for (const def of levels.values()) {
        if (def.id === numId && def.pStyleName === p.styleName) level = def.level
      }
    }
  }
  if (numId === undefined || numId === '0') return undefined
  const lvl = level ?? 0
  return { numId, level: lvl, def: levels.get(`${numId}:${lvl}`) }
}

export function indexLevels(doc: ParsedDocument): Map<string, NumberingLevel> {
  const out = new Map<string, NumberingLevel>()
  for (const def of doc.numberingPart?.domNumberings ?? []) out.set(`${def.id}:${def.level ?? 0}`, def)
  return out
}

/**
 * A paragraph's left indent and first-line indent in points, as the drawn page applies them: the
 * list level's, then its style chain's (the styles sheet is placed after the numbering sheet,
 * styleSheetOrder.ts), then its own.
 */
export function paragraphIndent(
  p: ParsedElement,
  styles: StyleIndex,
  level: ParagraphLevel | undefined,
): { left: number; firstLine: number } {
  let left: number | undefined
  let firstLine: number | undefined
  const take = (values: Record<string, string> | undefined) => {
    if (!values) return
    const l = points(values['margin-inline-start'] ?? values['margin-left'])
    if (l !== undefined) left = l
    const f = points(values['text-indent'])
    if (f !== undefined) firstLine = f
  }
  take(level?.def?.pStyle)
  const chain = styleChain(styles.byId, p.styleName ?? styles.defaultParagraph)
  for (const style of [...chain].reverse()) {
    for (const s of style.styles ?? []) if (s.target === 'p') take(s.values)
  }
  take(p.cssStyle)
  return { left: left ?? 0, firstLine: firstLine ?? 0 }
}
