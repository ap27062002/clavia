// Ours: "At least" line spacing (w:spacing w:lineRule="atLeast") as Word lays it out. Word makes each
// line the font's own single height, or the given height when that is more: a floor. docx-preview
// writes `calc(100% + Npt)`, the font size PLUS the given height, so a 10pt paragraph "at least
// 13pt" drew 23pt lines and its pages ran 1.4 to 1.8 times as long as Word's.
//
// A font's single line height is about 1.15 times its size in the fonts contracts use (Times New
// Roman, Arial, Calibri sit between 1.15 and 1.22), so the floor is `max(1.15em, Npt)`.

// The height in any length unit, either side of the 100%: a style set as a property and read back
// from the attribute is the browser's serialization of it, and Chrome writes `calc(100% + 15.6pt)`
// back as `calc(100% + 20.8px)` (the stylesheets keep docx-preview's pt).
const LENGTH = String.raw`(-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(px|pt|pc|in|cm|mm|q|em|rem)`
// only a line height: another property's `calc(100% + …)` (a width) is not "at least" spacing
const AT_LEAST = new RegExp(String.raw`(line-height\s*:\s*)calc\(\s*(?:100%\s*\+\s*${LENGTH}|${LENGTH}\s*\+\s*100%)\s*\)`, 'gi')
const MAYBE = (css: string) => css.includes('calc(') && css.includes('100%')

/** The line height docx-preview wrote for "at least N", as a floor: max(single, N). */
export function atLeastAsFloor(css: string): string {
  if (!MAYBE(css)) return css
  return css.replace(AT_LEAST, (_m, property: string, n1?: string, u1?: string, n2?: string, u2?: string) => `${property}max(1.15em, ${n1 ?? n2}${u1 ?? u2})`)
}

/** Every stylesheet and inline style in the drawn tree, with "at least" line heights as floors. */
export function floorAtLeastLineHeights(root: HTMLElement): void {
  for (const style of root.querySelectorAll('style')) {
    const text = style.textContent ?? ''
    if (MAYBE(text)) style.textContent = atLeastAsFloor(text)
  }
  for (const el of root.querySelectorAll<HTMLElement>('[style*="calc("]')) {
    // the attribute's text, not el.style: a property set to a value the engine does not parse is dropped
    const value = el.getAttribute('style') ?? ''
    if (MAYBE(value)) el.setAttribute('style', atLeastAsFloor(value))
  }
}
