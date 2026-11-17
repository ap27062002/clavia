// Ours (loop3 bug hunt, 2026-11-17): a right-to-left paragraph aligned as Word aligns it. In a
// paragraph with w:bidi, Word reads w:jc as logical: "left" (and "start") is the paragraph's start,
// its RIGHT edge, and "right" (and "end") its LEFT edge. docx-preview turns every jc into a physical
// side (valueOfJc: left/start -> left), so Arabic or Hebrew set "left" was drawn at the left edge.
// On the parsed tree, before drawing: the side becomes CSS start/end, which follow the direction.
import { allParagraphs, indexStyles, styleChain, type ParsedDocument, type ParsedElement, type ParsedStyle, type StyleIndex } from './parsedTree'

const LOGICAL: Record<string, string> = { left: 'start', right: 'end' }

/**
 * The paragraph's own value of `name`, else its style chain's (paragraph styles), else the file's
 * paragraph defaults' (w:docDefaults w:pPrDefault, docx-preview's style with no id), else undefined.
 */
function paragraphValue(p: ParsedElement, styles: StyleIndex, defaults: ParsedStyle[], name: string): string | undefined {
  const own = p.cssStyle?.[name]
  if (own !== undefined) return own
  for (const style of [...styleChain(styles.byId, p.styleName ?? styles.defaultParagraph), ...defaults]) {
    for (const s of style.styles ?? []) if (s.target === 'p' && s.values?.[name] !== undefined) return s.values[name]
  }
  return undefined
}

/**
 * Each right-to-left paragraph (its own w:bidi or its style's) whose alignment is a side (its own
 * jc or its style's) gets that side as start or end, on the paragraph itself so it outranks the
 * style's rule. A left-to-right paragraph, and a centred or justified one, is left as it is.
 */
export function alignBidiParagraphs(parsed: unknown): number {
  const doc = parsed as ParsedDocument
  const styles = indexStyles(doc)
  const defaults = (doc.stylesPart?.styles ?? []).filter((style) => !style.id)
  const { body, other } = allParagraphs(doc)
  let changed = 0
  for (const p of [...body, ...other]) {
    if (paragraphValue(p, styles, defaults, 'direction') !== 'rtl') continue
    const logical = LOGICAL[paragraphValue(p, styles, defaults, 'text-align') ?? '']
    if (!logical) continue
    p.cssStyle = { ...(p.cssStyle ?? {}), 'text-align': logical }
    changed++
  }
  return changed
}

/**
 * The cells of a table laid out right to left (wordObjects.ts visualRtlTables) keep their words'
 * own direction: only the order of the columns follows the table's. A right-to-left paragraph in a
 * cell still says so itself.
 */
export function rtlTableCss(className: string): string {
  const table = `.${className} table[style*="direction: rtl"]`
  return `${table}>tr>td,${table}>*>tr>td{direction:ltr}`
}
