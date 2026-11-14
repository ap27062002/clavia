// Ours: "At least" line spacing (w:spacing w:lineRule="atLeast") as Word lays it out. Word makes each
// line the font's own single height, or the given height when that is more: a floor. docx-preview
// writes `calc(100% + Npt)`, the font size PLUS the given height, so a 10pt paragraph "at least
// 13pt" drew 23pt lines and its pages ran 1.4 to 1.8 times as long as Word's.
//
// A font's single line height is about 1.15 times its size in the fonts contracts use (Times New
// Roman, Arial, Calibri sit between 1.15 and 1.22), so the floor is `max(1.15em, Npt)`.

const AT_LEAST = /calc\(100% \+ (-?\d+(?:\.\d+)?)pt\)/g

/** The line height docx-preview wrote for "at least N", as a floor: max(single, N). */
export function atLeastAsFloor(css: string): string {
  if (!css.includes('calc(100% +')) return css
  return css.replace(AT_LEAST, (_m, n: string) => `max(1.15em, ${n}pt)`)
}

/** Every stylesheet and inline style in the drawn tree, with "at least" line heights as floors. */
export function floorAtLeastLineHeights(root: HTMLElement): void {
  for (const style of root.querySelectorAll('style')) {
    const text = style.textContent ?? ''
    if (text.includes('calc(100% +')) style.textContent = atLeastAsFloor(text)
  }
  for (const el of root.querySelectorAll<HTMLElement>('[style*="calc(100%"]')) {
    // the attribute's text, not el.style: a property set to a value the engine does not parse is dropped
    const value = el.getAttribute('style') ?? ''
    if (value.includes('calc(100% +')) el.setAttribute('style', atLeastAsFloor(value))
  }
}
