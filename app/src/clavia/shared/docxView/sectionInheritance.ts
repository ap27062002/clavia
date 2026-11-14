// Ported from the platform's DocViewer (unify-apps/www, packages/carbon/src/components/DocViewer/adapters/docx/sectionInheritance.ts).
// Kept close to the original so a fix there can be carried here; only the code style differs.

// docx-preview's parsed section properties. Only the header/footer reference
// lists matter here; everything else on the object is left untouched.
interface SectionProps {
  headerRefs?: unknown[]
  footerRefs?: unknown[]
}

// A section that declares no headerReference/footerReference inherits the
// preceding section's (ECMA-376 §17.10.1) — Word suppresses a header by pointing
// at an empty part, never by omitting the reference. docx-preview has no such
// notion, so every section after the first renders bare.
//
// Patching the rendered DOM cannot fix this. docx-preview reads the header off a
// page group's FIRST section but the footer off its LAST, so when continuous
// sections merge onto one page the footer is simply never emitted — there is
// nothing left to copy from. The repair has to happen on the section properties,
// before rendering, which is also where the per-section page margins that size
// the header band still apply.
export function inheritHeaderFooterRefs(sections: SectionProps[]) {
  let headerRefs: unknown[] | undefined
  let footerRefs: unknown[] | undefined

  for (const props of sections) {
    if (props.headerRefs) headerRefs = props.headerRefs
    else if (headerRefs) props.headerRefs = headerRefs

    if (props.footerRefs) footerRefs = props.footerRefs
    else if (footerRefs) props.footerRefs = footerRefs
  }
}

// Section properties hang off the paragraph that closes each section, with the
// body's own props closing the last one — the same order docx-preview's
// splitBySection walks them in, which is what makes "preceding section" mean the
// right thing. `titlePg` is deliberately not carried across: it is a per-section
// switch, so an inheriting section should still get the default header.
export function collectSectionProps(document: unknown): SectionProps[] {
  const body = (document as { documentPart?: { body?: Record<string, unknown> } }).documentPart
    ?.body
  if (!body) return []

  const sections: SectionProps[] = []
  for (const child of (body.children as { sectionProps?: SectionProps }[] | undefined) ?? []) {
    if (child.sectionProps) sections.push(child.sectionProps)
  }
  if (body.props) sections.push(body.props as SectionProps)
  return sections
}
