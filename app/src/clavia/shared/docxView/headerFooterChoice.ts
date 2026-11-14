// Ours: which header and footer each page gets, as Word chooses them (ECMA-376 §17.10). Runs after
// inheritHeaderFooterRefs (sectionInheritance.ts), on the same parsed section properties.
//
// - Each KIND of reference (default, first, even) is inherited from the section before on its own:
//   a section that names only its first-page footer keeps the default footer it inherits.
// - A section with "different first page" (w:titlePg) and no first-page header or footer of its own
//   or inherited shows none on its first page: Word leaves it blank, where docx-preview fell back to
//   the default, so a cover page showed the running footer.
// - With even and odd headers on (w:evenAndOddHeaders) an even page with no even header shows none,
//   for the same reason; with it off, an even header is never used (docx-preview already does so).

export interface HeaderFooterRef {
  id?: string
  type?: string
}

export interface SectionRefs {
  headerRefs?: HeaderFooterRef[]
  footerRefs?: HeaderFooterRef[]
  titlePage?: boolean
}

/** A reference to no part: docx-preview finds nothing for it and draws no header or footer. */
const BLANK_ID = 'lbx-blank'
const KINDS = ['default', 'first', 'even'] as const

function choose(sections: SectionRefs[], key: 'headerRefs' | 'footerRefs', evenAndOdd: boolean) {
  const inherited = new Map<string, HeaderFooterRef>()
  for (const section of sections) {
    const own = section[key] ?? []
    for (const ref of own) if (ref.type) inherited.set(ref.type, ref)
    const refs: HeaderFooterRef[] = []
    for (const kind of KINDS) {
      const ref = inherited.get(kind)
      if (ref) refs.push(ref)
    }
    if (section.titlePage && !inherited.has('first')) refs.push({ id: BLANK_ID, type: 'first' })
    if (evenAndOdd && !inherited.has('even')) refs.push({ id: BLANK_ID, type: 'even' })
    // a new list for each section: inheritHeaderFooterRefs shares one list between sections
    if (refs.length > 0) section[key] = refs
  }
}

/** Each section's header and footer references completed as Word chooses them (see above). */
export function chooseHeadersAndFooters(sections: SectionRefs[], evenAndOddHeaders: boolean): void {
  choose(sections, 'headerRefs', evenAndOddHeaders)
  choose(sections, 'footerRefs', evenAndOddHeaders)
}
