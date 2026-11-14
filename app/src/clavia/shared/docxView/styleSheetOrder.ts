// Ported from the platform's DocViewer (unify-apps/www, packages/carbon/src/components/DocViewer/adapters/docx/styleSheetOrder.ts).
// Kept close to the original so a fix there can be carried here; only the code style differs.

export const COMMENT_NODE = 8; // Node.COMMENT_NODE — a plain number survives realm hops

// docx-preview labels each stylesheet it emits with a comment node just ahead
// of the <style>, which is the only handle on them from out here.
export const DOC_STYLES_MARKER = 'docxjs document styles'
const NUMBERING_MARKER = 'docxjs document numbering styles'

// A numbering level's own indent ranks BELOW the paragraph style in OOXML's
// formatting cascade (ECMA-376 §17.7.2: docDefaults → table style → numbering →
// paragraph style → direct). So a style that pins its own w:ind — Heading1 with
// left=0/firstLine=0, the usual way a contract puts its clause numbers flush in
// the margin — must beat the level's indent.
//
// docx-preview emits both as single-class rules on `p`, which tie on
// specificity, and appends numbering LAST. Source order then hands the win to
// numbering, and every numbered clause is shoved in by an indent Word never
// applies (an inch, in the contract this was found on). Swapping the two blocks
// restores the spec order without editing either rule: nothing in the styles
// block declares display, list-style or content, so the only thing that flips
// is the indent conflict this exists to settle. Direct w:ind on a paragraph
// still wins over both — docx-preview writes that inline.
export function orderNumberingBeforeStyles(nodes: Node[]) {
  const markerIndex = (marker: string) =>
    nodes.findIndex((node) => node.nodeType === COMMENT_NODE && node.nodeValue === marker)

  const numberingAt = markerIndex(NUMBERING_MARKER)
  const stylesAt = markerIndex(DOC_STYLES_MARKER)
  if (numberingAt < 0 || stylesAt < 0 || numberingAt < stylesAt) return nodes

  // the comment and the <style> it labels travel together
  const block = nodes.slice(numberingAt, numberingAt + 2)
  if (block[1]?.nodeName !== 'STYLE') return nodes

  const rest = [...nodes.slice(0, numberingAt), ...nodes.slice(numberingAt + 2)]
  return [...rest.slice(0, stylesAt), ...block, ...rest.slice(stylesAt)]
}
