// Ours (loop3 bug hunt, 2026-11-17): a display equation (m:oMathPara) placed as Word places it, on
// its own line and centred unless it says otherwise (m:oMathParaPr m:jc). docx-preview draws one as
// a plain <span> around its <math>, inline at the paragraph's left.

const SIDE: Record<string, string> = { left: 'left', right: 'right', center: 'center', centerGroup: 'center' }

/**
 * The alignment of each display equation of the body, in order: its m:jc, or Word's default
 * (centred as a group). Pure; read from word/document.xml.
 */
export function displayMathAlignments(documentXml: string): string[] {
  if (!documentXml.includes('<m:oMathPara')) return []
  const out: string[] = []
  for (const m of documentXml.matchAll(/<m:oMathPara\b[^>]*?(\/?)>/g)) {
    if (m[1]) {
      out.push('center')
      continue
    }
    // its own properties come first; an equation's inner m:jc (in m:oMath) is not the paragraph's
    const head = documentXml.slice(m.index + m[0].length, m.index + m[0].length + 400)
    const props = /^\s*<m:oMathParaPr\b[^>]*>([\s\S]*?)<\/m:oMathParaPr>/.exec(head)?.[1] ?? ''
    out.push(SIDE[/<m:jc\b[^>]*m:val="([^"]*)"/.exec(props)?.[1] ?? ''] ?? 'center')
  }
  return out
}

/**
 * Each display equation drawn in the pages' bodies (a bare <span> around a <math>, the way
 * docx-preview draws an m:oMathPara, inside a tracked change, a link or a table cell too) set on its
 * own line at its alignment. When the drawn count is
 * not the file's, every one is centred, Word's default. How many were set.
 */
export function alignDisplayMath(root: ParentNode, alignments: string[]): number {
  // a file with no display equation has none to look for
  if (alignments.length === 0) return 0
  // docx-preview draws an m:oMathPara as a bare <span> around its <math>; an inline m:oMath is a
  // <math> right in its paragraph, a tracked change or a link
  const found = new Set<HTMLElement>()
  for (const math of root.querySelectorAll('article math')) {
    const span = math.parentElement
    if (span?.tagName === 'SPAN' && span.attributes.length === 0) found.add(span)
  }
  const spans = [...found]
  const matched = spans.length === alignments.length
  spans.forEach((span, i) => {
    span.style.display = 'block'
    span.style.textAlign = matched ? alignments[i] : 'center'
    span.style.textIndent = '0'
  })
  return spans.length
}
