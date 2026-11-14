// Ours: a paragraph that Word last laid out at the top of a page, its saved page mark
// (w:lastRenderedPageBreak) or page break the first thing in it, starts the new page whole.
// docx-preview splits a paragraph at such a mark and leaves the empty part before it at the foot of
// the page before. When that paragraph opens a section, the empty part carries the section onto
// the page before: docx-preview then gives THAT page the section's first-page header and footer, and
// the section's real first page its running ones (YC SAFE: the signature page drew "Version 1.2…"
// and "-7-" where Word draws its empty first-page header and footer). Turned into "page break
// before" on the paragraph, the page ends before it and nothing is left behind.
// Runs before collectSplitContinuationLeads: the paragraph is no longer split, so it keeps its number.
import { MAX_DEPTH, type ParsedDocument, type ParsedElement } from './parsedTree'

const BREAK = (el: ParsedElement & { break?: string }) => el.type === 'break' && (el.break === 'lastRenderedPageBreak' || el.break === 'page')
const SHOWN = new Set(['tab', 'symbol', 'drawing', 'image', 'vmlPicture', 'footnoteReference', 'endnoteReference', 'break'])

/**
 * Where docx-preview splits the paragraph (its splitBySection: the first page break that is a direct
 * child of one of the paragraph's runs), or undefined when it does not split it.
 */
function splitAt(p: ParsedElement): { child: number; inRun: number } | undefined {
  const children = p.children ?? []
  for (let child = 0; child < children.length; child++) {
    const inRun = children[child].children?.findIndex(BREAK) ?? -1
    if (inRun >= 0) return { child, inRun }
  }
  return undefined
}

/** Whether anything drawn comes before `at` in the paragraph (depth-capped). */
function shownBefore(p: ParsedElement, at: { child: number; inRun: number }): boolean {
  const shown = (el: ParsedElement, depth: number): boolean =>
    depth <= MAX_DEPTH &&
    ((typeof el.text === 'string' && el.text.length > 0 && el.type !== 'instruction') || SHOWN.has(el.type ?? '') || (el.children ?? []).some((c) => shown(c, depth + 1)))
  const children = p.children ?? []
  return children.slice(0, at.child).some((c) => shown(c, 1)) || (children[at.child].children ?? []).slice(0, at.inRun).some((c) => shown(c, 2))
}

interface Section {
  pageSize?: { orientation?: string }
}
type TopElement = ParsedElement & { sectionProps?: Section; pageBreakBefore?: boolean }

/**
 * Each top-level body paragraph whose page break comes before any of its words starts its page
 * whole. Not the first paragraph, one after a paragraph that itself breaks the page, nor one after
 * a section change docx-preview already breaks the page at (a change of orientation): each would
 * leave an empty page.
 */
export function moveLeadingPageBreaks(parsed: unknown): number {
  const body = (parsed as ParsedDocument).documentPart?.body as (ParsedElement & { props?: Section }) | undefined
  const top = (body?.children ?? []) as TopElement[]
  // the section each top-level element ends up in: the next sectPr at or after it, else the body's
  const sectionAt: (Section | undefined)[] = new Array(top.length)
  let next: Section | undefined = body?.props
  for (let i = top.length - 1; i >= 0; i--) {
    if (top[i].sectionProps) next = top[i].sectionProps
    sectionAt[i] = next
  }
  let moved = 0
  for (let i = 1; i < top.length; i++) {
    const p = top[i]
    const prev = top[i - 1]
    if (p.type !== 'paragraph' || prev.type !== 'paragraph' || p.pageBreakBefore) continue
    const at = splitAt(p)
    if (!at || shownBefore(p, at) || splitAt(prev)) continue
    const prevSection = prev.sectionProps
    if (prevSection && prevSection.pageSize?.orientation !== sectionAt[i]?.pageSize?.orientation) continue
    p.children?.[at.child].children?.splice(at.inRun, 1)
    p.pageBreakBefore = true
    moved++
  }
  return moved
}
