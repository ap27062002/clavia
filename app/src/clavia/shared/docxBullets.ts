// A Word list's bullet, drawn as the character Word shows (2026-11-11).
//
// Word writes a bullet as a character of a symbol font: Symbol's U+F0B7 is "•", Wingdings'
// U+F0A7 is "▪", U+F0D8 is "➢". The private-use offset (U+F000) is how Word's own symbol fonts
// map them; no other font has these characters, so outside Word they draw as an empty box or
// nothing. docx-preview writes the list's ::before rule with the character and the symbol font as
// they are: this puts the character Word shows in their place, in the paragraph's own font.
// Drawing only: nothing here is saved.

/** Symbol and Wingdings bullets, by their code within the font (the U+F0xx offset taken off). */
const SYMBOL: Record<number, string> = { 0xb7: '•', 0xa8: '♦', 0xa7: '♣', 0xe0: '◊', 0x2d: '–', 0x6f: 'o' }
const WINGDINGS: Record<number, string> = {
  0xa7: '▪',
  0xa8: '◻',
  0x6c: '●',
  0x6e: '■',
  0x6f: '□',
  0x71: '❑',
  0x76: '❖',
  0x77: '⬥',
  0xd8: '➢',
  0xe0: '➔',
  0xe8: '➔',
  0xfc: '✓',
  0xfb: '✗',
  0x9f: '•',
}

const SYMBOL_FONT = /^\s*["']?(symbol|wingdings|webdings)/i

/** The character Word shows for a bullet `text` written in `font`. */
export function bulletGlyph(text: string, font = ''): string {
  const ch = [...text].find((c) => c.trim()) ?? ''
  if (!ch) return text
  const code = ch.codePointAt(0) ?? 0
  const pua = code >= 0xf000 && code <= 0xf0ff
  const m = SYMBOL_FONT.exec(font)
  if (m) {
    const at = pua ? code - 0xf000 : code
    const table = /^symbol/i.test(m[1]) ? SYMBOL : /^wingdings$/i.test(font.replace(/["']/g, '').trim()) ? WINGDINGS : {}
    return table[at] ?? '•'
  }
  // a private-use character has no glyph in an ordinary font
  return code >= 0xe000 && code <= 0xf8ff ? '•' : text
}

/**
 * docx-preview's stylesheet with every list bullet in a symbol font (a `:before` rule whose content is
 * a written character, not a counter) drawn as the character Word shows, in the paragraph's font.
 */
export function fixBulletCss(css: string): string {
  return css.replace(/(:before\s*\{)([^}]*)\}/g, (rule, open: string, body: string) => {
    const font = /font-family:\s*([^;]+);?/i.exec(body)?.[1] ?? ''
    const content = /content:\s*"([^"]*)"\s*;/.exec(body)
    if (!content || /counter\(/.test(body)) return rule
    const words = content[1].replace(/\\9\s?|\\a0\s?/gi, '')
    const shown = bulletGlyph(words, font)
    const symbol = SYMBOL_FONT.test(font)
    if (shown === words && !symbol) return rule
    let next = body.replace(content[0], `content: "${content[1].replace(words, shown)}";`)
    if (symbol) next = next.replace(/\s*font-family:\s*[^;]+;?/i, '')
    return `${open}${next}}`
  })
}

/** Every docx-preview stylesheet under `root`, fixed in place (fixBulletCss). */
export function fixBulletStyles(root: ParentNode): void {
  for (const style of root.querySelectorAll('style')) {
    const css = style.textContent ?? ''
    const fixed = fixBulletCss(css)
    if (fixed !== css) style.textContent = fixed
  }
}

/**
 * The mark a list line is drawn with, from its `::before` content as the browser computes it:
 * a bullet's glyph, "#" for a number (a counter), or undefined for a line that is not in a list.
 */
export function markOf(content: string, font = ''): string | undefined {
  if (!content || content === 'none' || content === 'normal') return undefined
  if (/counter\(/.test(content)) return '#'
  const text = [...content.matchAll(/"((?:[^"\\]|\\.)*)"/g)]
    .map((m) => m[1])
    .join('')
    .replace(/\\9\s?|\\a0\s?|\\[0-9a-f]{1,6}\s?/gi, '')
    .trim()
  if (!text) return undefined
  return bulletGlyph(text, font)
}
