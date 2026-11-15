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

/** Whether the element draws anything (depth-capped). */
const shown = (el: ParsedElement, depth: number): boolean =>
  depth <= MAX_DEPTH &&
  ((typeof el.text === 'string' && el.text.length > 0 && el.type !== 'instruction') || SHOWN.has(el.type ?? '') || (el.children ?? []).some((c) => shown(c, depth + 1)))

/** Whether anything drawn comes before `at` in the paragraph (depth-capped). */
function shownBefore(p: ParsedElement, at: { child: number; inRun: number }): boolean {
  const children = p.children ?? []
  return children.slice(0, at.child).some((c) => shown(c, 1)) || (children[at.child].children ?? []).slice(0, at.inRun).some((c) => shown(c, 2))
}

interface Section {
  type?: string
  pageSize?: { orientation?: string; width?: string; height?: string }
}
type TopElement = ParsedElement & { sectionProps?: Section; pageBreakBefore?: boolean }

/** Paragraphs whose forced page break (w:br type page, not a saved mark) moveLeadingPageBreaks turned into "page break before". */
const movedBreaks = new WeakSet<ParsedElement>()

/**
 * Each top-level body paragraph whose page break comes before any of its words starts its page
 * whole. Not the first paragraph, nor one after a paragraph that itself breaks the page: each would
 * leave an empty page. A section that turns the page sideways is no exception: docx-preview breaks
 * the page one section late there (after the sideways section's first part, not before it), so its
 * empty part would still be left on the page before, with the new section's footer.
 */
export function moveLeadingPageBreaks(parsed: unknown): number {
  const body = (parsed as ParsedDocument).documentPart?.body as (ParsedElement & { props?: Section }) | undefined
  const top = (body?.children ?? []) as TopElement[]
  let moved = 0
  for (let i = 1; i < top.length; i++) {
    const p = top[i]
    const prev = top[i - 1]
    if (p.type !== 'paragraph' || prev.type !== 'paragraph' || p.pageBreakBefore) continue
    const at = splitAt(p)
    if (!at || shownBefore(p, at) || splitAt(prev)) continue
    const [mark] = p.children?.[at.child].children?.splice(at.inRun, 1) ?? []
    p.pageBreakBefore = true
    if ((mark as { break?: string } | undefined)?.break === 'page') movedBreaks.add(p)
    moved++
  }
  return moved
}

/** The section each top-level element ends up in: the next sectPr at or after it, else the body's. */
function sectionsAt(top: TopElement[], last: Section | undefined): (Section | undefined)[] {
  const out: (Section | undefined)[] = new Array(top.length)
  let next = last
  for (let i = top.length - 1; i >= 0; i--) {
    if (top[i].sectionProps) next = top[i].sectionProps
    out[i] = next
  }
  return out
}

/** The last drawn thing in the element is a page break (a saved page mark draws nothing). Depth-capped. */
function endsWithPageBreak(el: ParsedElement & { break?: string }, depth = 0): boolean {
  if (depth > MAX_DEPTH) return false
  const children = el.children ?? []
  for (let i = children.length - 1; i >= 0; i--) {
    const c = children[i] as ParsedElement & { break?: string }
    if (c.type === 'break' && c.break === 'lastRenderedPageBreak') continue
    if (c.type === 'break') return c.break === 'page'
    if (!shown(c, depth + 1)) continue
    return endsWithPageBreak(c, depth + 1)
  }
  return false
}

/** Removes the page break endsWithPageBreak found at the element's end. Depth-capped. */
function dropEndBreak(el: ParsedElement & { break?: string }, depth = 0): boolean {
  if (depth > MAX_DEPTH) return false
  const children = el.children ?? []
  for (let i = children.length - 1; i >= 0; i--) {
    const c = children[i] as ParsedElement & { break?: string }
    if (c.type === 'break' && c.break === 'lastRenderedPageBreak') continue
    if (c.type === 'break') {
      if (c.break !== 'page') return false
      children.splice(i, 1)
      return true
    }
    if (!shown(c, depth + 1)) continue
    return dropEndBreak(c, depth + 1)
  }
  return false
}

/** Its page break moveLeadingPageBreaks turned into "page break before", and nothing drawn in it. */
const movedOnly = (p: ParsedElement) => movedBreaks.has(p) && !shown(p, 0)

/**
 * The paragraph's last drawn thing is a forced page break, or it draws nothing and
 * moveLeadingPageBreaks turned its forced page break into "page break before" (that runs first).
 */
const breaksAtEnd = (p: ParsedElement) => endsWithPageBreak(p) || movedOnly(p)

const sizeOf = (s: Section | undefined) => `${s?.pageSize?.width}|${s?.pageSize?.height}|${s?.pageSize?.orientation}`

/**
 * A new page where a section begins that Word starts on one: any but a continuous section (w:type
 * absent is "next page"), and a continuous one whose page is another size or way round. docx-preview
 * breaks the page only at a saved break, or one section late where the page size changes, so a file
 * saved by a tool that writes no page marks ran its sections on: the next section's first paragraph
 * gets "page break before", or, when a table opens the section, the last paragraph of the one before
 * ends with a page break. Left alone where the paragraph already breaks the page. Where the section
 * already ends on a forced page break (in its end paragraph, or in the one before an empty end), only
 * one break is kept: that one when the page keeps its size, the section's when it changes. Linear.
 */
export function breakBeforeSections(parsed: unknown): number {
  const body = (parsed as ParsedDocument).documentPart?.body as (ParsedElement & { props?: Section }) | undefined
  const top = (body?.children ?? []) as TopElement[]
  const sectionAt = sectionsAt(top, body?.props)
  let added = 0
  for (let i = 0; i + 1 < top.length; i++) {
    const end = top[i]
    if (!end.sectionProps || end.type !== 'paragraph') continue
    const nextSection = sectionAt[i + 1]
    if (nextSection?.type === 'continuous' && sizeOf(nextSection) === sizeOf(end.sectionProps)) continue
    // a section that ends on a page break, in its own end paragraph (wb-rfp-db2's "PART 2") or in the
    // paragraph before an empty end (DCIA's annexes, cr-pbsect; not one that ends a section itself,
    // whose break is its own section's): two breaks would leave a page of only the empty paragraph.
    // Where the page keeps its size the section's break is left out. Where it changes, the earlier
    // break goes instead: docx-preview turns the page one section late, so only the section's own
    // break starts the new section on its new page size (warmth's Annex 5, World Bank's forms).
    const before = top[i - 1]
    const holder = breaksAtEnd(end)
      ? end
      : before?.type === 'paragraph' && !before.sectionProps && !shown(end, 0) && breaksAtEnd(before)
        ? before
        : undefined
    if (holder) {
      if (sizeOf(nextSection) === sizeOf(end.sectionProps)) continue
      if (movedOnly(holder)) {
        holder.pageBreakBefore = false
        movedBreaks.delete(holder)
      } else dropEndBreak(holder)
    }
    const next = top[i + 1]
    if (next.type === 'paragraph') {
      if (next.pageBreakBefore || splitAt(next)) continue
      next.pageBreakBefore = true
    } else {
      if (splitAt(end)) continue
      ;(end.children ??= []).push({ type: 'run', children: [{ type: 'break', break: 'page' } as ParsedElement] })
    }
    added++
  }
  return added
}

/**
 * The pages docx-preview drew with nothing in them: every article empty, no element at all (a page
 * of an empty paragraph is a blank page the file asks for, and stays). Such a page is the empty
 * part a page break leaves when docx-preview breaks the same page twice: at a section that turns
 * the page sideways it breaks after that section's first part, where the next section's own break
 * (breakBeforeSections, or a saved mark moved by moveLeadingPageBreaks) breaks it again. Removed
 * before anything reads the pages. Linear.
 */
export function dropEmptyPages(root: ParentNode, className: string): number {
  let dropped = 0
  for (const page of root.querySelectorAll(`section.${className}`)) {
    const articles = [...page.children].filter((c) => c.tagName === 'ARTICLE')
    if (articles.length === 0 || articles.some((a) => a.childElementCount > 0 || a.textContent?.trim())) continue
    // the last page is kept whatever it holds: the file has at least one
    if (!page.nextElementSibling && !page.previousElementSibling) continue
    page.remove()
    dropped++
  }
  return dropped
}
