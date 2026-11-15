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

/** A Word number format as the CSS counter style that draws it; any other is left as docx-preview draws it. */
const CSS_FORMAT: Record<string, string> = {
  decimal: 'decimal',
  lowerLetter: 'lower-alpha',
  upperLetter: 'upper-alpha',
  lowerRoman: 'lower-roman',
  upperRoman: 'upper-roman',
  decimalZero: 'decimal-leading-zero',
}

// counter styles already in Arabic numbers, which a legal level (w:isLgl) keeps as they are
const ARABIC = new Set(['decimal', 'decimal-leading-zero'])

/** Word's own order for the levels of a list that names no format: 1., then a., then i., and again. */
export const wordLevelFormat = (level: number) => ['decimal', 'lower-alpha', 'lower-roman'][level % 3]

export interface NumberLevel {
  /** the level's format as a CSS counter style; undefined when the file names none or one CSS has no style for */
  format?: string
  /** the file names no format for the level: Word counts it in its own order (`wordLevelFormat`) */
  unnamed: boolean
  /** `w:isLgl`: the level shows every number in it, its own too, as plain numbers ("1.1.1", never "A.1.a"); a format already Arabic (decimalZero, "1.01") is kept */
  legal: boolean
}

/**
 * Each numbering's levels in the file's `word/numbering.xml`, by `numId` (as docx-preview names its
 * counters) and level: the format each level counts in and whether it is legal (2026-11-11).
 */
export function numberLevels(xml: string): Map<string, Map<number, NumberLevel>> {
  const abstract = new Map<string, Map<number, NumberLevel>>()
  for (const a of xml.matchAll(/<w:abstractNum\b[^>]*\bw:abstractNumId="([^"]+)"[^>]*>([\s\S]*?)<\/w:abstractNum>/g)) {
    const levels = new Map<number, NumberLevel>()
    for (const l of a[2].matchAll(/<w:lvl\b[^>]*\bw:ilvl="(\d+)"[^>]*>([\s\S]*?)<\/w:lvl>/g)) {
      // the fallback a newer format is written with is the one an older reader draws
      const body = l[2].replace(/<mc:Choice\b[\s\S]*?<\/mc:Choice>/g, '')
      const fmt = /<w:numFmt\b[^>]*\bw:val="([^"]+)"/.exec(body)?.[1]
      levels.set(Number(l[1]), {
        format: fmt ? CSS_FORMAT[fmt] : undefined,
        unnamed: !fmt,
        legal: /<w:isLgl\b(?![^>]*\bw:val="(?:0|false|off)")[^>]*\/?>/.test(body),
      })
    }
    abstract.set(a[1], levels)
  }
  const out = new Map<string, Map<number, NumberLevel>>()
  for (const n of xml.matchAll(/<w:num\b[^>]*\bw:numId="([^"]+)"[^>]*>([\s\S]*?)<\/w:num>/g)) {
    const id = /<w:abstractNumId\b[^>]*\bw:val="([^"]+)"/.exec(n[2])?.[1]
    const levels = id === undefined ? undefined : abstract.get(id)
    if (levels) out.set(n[1], levels)
  }
  return out
}

/**
 * docx-preview's stylesheet with each numbered level's ::before counting every number it shows in
 * that number's own level's format (2026-11-11). docx-preview gives every number in a level's text
 * the level's own format, so "%1.%2." under a lettered first level drew "1.1." where Word draws
 * "A.1."; and a level with no format drew no number at all. With the file's numbering (`numberLevels`)
 * a legal level keeps plain numbers; without it, each level's format is read off its own rule.
 */
export function fixNumberCss(css: string, levels?: Map<string, Map<number, NumberLevel>>): string {
  const RULE = /(p\.[\w-]+?-num-([^\s.:-]+)-(\d+):before\s*\{)([^}]*)\}/g
  const COUNTER = /counter\(([\w-]+?-num-([^\s,)-]+)-(\d+)),\s*([\w-]+)\)/g
  // each level's own format, as its own rule draws its own number
  const own = new Map<string, string>()
  for (const [, , id, lvl, body] of css.matchAll(RULE)) {
    for (const c of body.matchAll(COUNTER)) if (c[2] === id && c[3] === lvl) own.set(`${id}-${lvl}`, c[4])
  }
  const format = (id: string, k: number, current: string): string => {
    const level = levels?.get(id)?.get(k)
    if (level?.format) return level.format
    if (level?.unnamed) return wordLevelFormat(k)
    const drawn = own.get(`${id}-${k}`)
    return drawn && drawn !== 'undefined' ? drawn : current === 'undefined' ? wordLevelFormat(k) : current
  }
  return css.replace(RULE, (rule, open: string, id: string, lvl: string, body: string) => {
    const l = Number(lvl)
    const legal = !!levels?.get(id)?.get(l)?.legal
    const next = body.replace(COUNTER, (counter, name: string, cid: string, k: string, current: string) => {
      if (cid !== id) return counter
      const n = Number(k)
      // a legal level turns each number it shows (its own too) to plain numbers, but keeps one
      // already in Arabic numbers: "Section 1.01" keeps its leading zero (as LibreOffice matches Word)
      const own = format(id, n, current)
      const want = legal && n <= l && !ARABIC.has(own) ? 'decimal' : own
      return want === current ? counter : `counter(${name}, ${want})`
    })
    return next === body ? rule : `${open}${next}}`
  })
}

/**
 * Every docx-preview stylesheet under `root`, fixed in place: its bullets (`fixBulletCss`) and its
 * numbers (`fixNumberCss`, with the file's `word/numbering.xml` when the caller has it).
 */
export function fixBulletStyles(root: ParentNode, numberingXml?: string): void {
  const levels = numberingXml ? numberLevels(numberingXml) : undefined
  for (const style of root.querySelectorAll('style')) {
    const css = style.textContent ?? ''
    const fixed = fixNumberCss(fixBulletCss(css), levels)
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
