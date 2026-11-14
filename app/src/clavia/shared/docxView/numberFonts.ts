// Ours: a list number in the paragraph's own font. Word draws a number in the level's own run
// properties when it has them, else in the paragraph mark's (w:pPr/w:rPr), which nearly always
// match the paragraph's first words. docx-preview draws the number as the paragraph's ::before,
// which takes the font of the <p> itself, and docx-preview puts a style's font only on the style's
// spans: the number fell back to the frame's serif while its words were in Arial.
//
// Two steps, each lower in the cascade than a level's own font (which docx-preview writes on the
// ::before rule itself, so it still wins):
// - each paragraph style's run font also on the paragraph (paragraphFontCss);
// - a numbered paragraph whose first words carry their own font and size takes them on the <p>
//   (numberFontsFromRuns): its number then matches its words.

const RULE = /([^{}]+)\{([^{}]*)\}/g
const FAMILY = /(?:^|;)\s*font-family\s*:\s*([^;]+)/

/** For each `p.<style> span { font-family }` rule, the same family on `p.<style>`. */
export function paragraphFontCss(documentStylesCss: string): string {
  const out: string[] = []
  for (const rule of documentStylesCss.matchAll(RULE)) {
    const family = FAMILY.exec(rule[2])?.[1]?.trim()
    if (!family) continue
    for (const part of rule[1].split(',')) {
      const selector = part.trim()
      if (/^p\.[\w-]+ span$/.test(selector)) out.push(`${selector.slice(0, -' span'.length)}{font-family:${family}}`)
    }
  }
  return out.join('\n')
}

/** Each numbered paragraph takes its first words' own font family and size, for its number. */
export function numberFontsFromRuns(root: HTMLElement, className: string): void {
  for (const p of root.querySelectorAll<HTMLElement>(`section.${className} p[class*="${className}-num-"]`)) {
    const walker = p.ownerDocument.createTreeWalker(p, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const text = walker.currentNode as Text
      if (!text.data.trim()) continue
      const run = text.parentElement?.closest<HTMLElement>('span[style]')
      if (run && p.contains(run)) {
        if (run.style.fontFamily && !p.style.fontFamily) p.style.fontFamily = run.style.fontFamily
        if (run.style.fontSize && !p.style.fontSize) p.style.fontSize = run.style.fontSize
      }
      break
    }
  }
}
