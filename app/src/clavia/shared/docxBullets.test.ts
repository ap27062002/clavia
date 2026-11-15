import { describe, expect, it } from 'vitest'
import { bulletGlyph, fixBulletCss, fixNumberCss, markOf, numberLevels } from '@/clavia/shared/docxBullets'

// Word's bullets are characters of a symbol font: Symbol's U+F0B7 is "•", Wingdings' U+F0A7 is "▪".
// docx-preview draws them as written, in that font; where the font maps no such character (every
// browser but Word's own fonts on Windows) the bullet is an empty box or nothing (2026-11-11).
describe('a Word bullet in a symbol font is drawn as the character it shows in Word', () => {
  it('maps the symbol fonts’ bullets, with or without the private-use offset', () => {
    expect(bulletGlyph('\uf0b7', 'Symbol')).toBe('•')
    expect(bulletGlyph('·', 'Symbol')).toBe('•')
    expect(bulletGlyph('\uf0a7', 'Wingdings')).toBe('▪')
    expect(bulletGlyph('\uf0d8', 'Wingdings')).toBe('➢')
    expect(bulletGlyph('\uf0fc', 'Wingdings')).toBe('✓')
    expect(bulletGlyph('\uf076', 'Wingdings')).toBe('❖')
    expect(bulletGlyph('\uf06e', 'Wingdings')).toBe('■')
    expect(bulletGlyph('\uf071', 'Wingdings')).toBe('❑')
  })

  it('an unknown symbol character is a plain bullet, never an empty box', () => {
    expect(bulletGlyph('\uf0e0', 'Wingdings 2')).toBe('•')
    expect(bulletGlyph('\uf0e0', 'Calibri')).toBe('•')
  })

  it('leaves a bullet in an ordinary font as it is ("o" in Courier New, "-" or "–")', () => {
    expect(bulletGlyph('o', 'Courier New')).toBe('o')
    expect(bulletGlyph('–', 'Calibri')).toBe('–')
  })

  it('rewrites docx-preview’s list rules: the glyph, and the symbol font dropped', () => {
    const css =
      '.docx p.docx-num-1-0:before {\r\n  content: "\uf0b7\\9";\r\n  counter-increment: docx-num-1-0;\r\n  font-family: Symbol;\r\n}\r\n' +
      '.docx p.docx-num-2-0:before {\r\n  content: "counter(docx-num-2-0, decimal)".\\9";\r\n  counter-increment: docx-num-2-0;\r\n}\r\n' +
      '.docx span { font-family: Symbol; }'
    const out = fixBulletCss(css)
    expect(out).toContain('content: "•\\9";')
    expect(out).not.toMatch(/num-1-0:before[^}]*font-family: Symbol/)
    // a numbered rule and a rule that is not a list's are left alone
    expect(out).toContain('content: "counter(docx-num-2-0, decimal)".\\9";')
    expect(out).toContain('.docx span { font-family: Symbol; }')
  })

  it('is unchanged when there is nothing to fix', () => {
    const css = '.docx p { margin: 0 }'
    expect(fixBulletCss(css)).toBe(css)
  })
})

describe('the mark a list line is drawn with, read off its ::before', () => {
  it('a bullet is its glyph; a counter is a number; no list is nothing', () => {
    expect(markOf('"•\\9 "')).toBe('•')
    expect(markOf('"\uf0b7\\9 "', 'Symbol')).toBe('•')
    expect(markOf('counter(docx-num-2-0, decimal) "."')).toBe('#')
    expect(markOf('none')).toBeUndefined()
    expect(markOf('normal')).toBeUndefined()
    expect(markOf('""')).toBeUndefined()
  })
})

// docx-preview writes each numbered level's ::before with one format for every number in it: a
// level written "%1.%2." under a lettered first level drew "1.1." where Word draws "A.1.", and a
// level with no numFmt drew no number at all (2026-11-11, audit of #475).
describe('a numbered level follows the file’s format for each number it shows', () => {
  const lvl = (i: number, fmt: string | null, text: string, legal = false) =>
    `<w:lvl w:ilvl="${i}"><w:start w:val="1"/>${fmt ? `<w:numFmt w:val="${fmt}"/>` : ''}${legal ? '<w:isLgl/>' : ''}<w:lvlText w:val="${text}"/></w:lvl>`
  const xml =
    '<w:numbering>' +
    `<w:abstractNum w:abstractNumId="3">${lvl(0, 'upperLetter', '%1.')}${lvl(1, 'decimal', '%1.%2.')}</w:abstractNum>` +
    `<w:abstractNum w:abstractNumId="5">${lvl(0, 'upperRoman', '%1.')}${lvl(1, 'decimal', '%1.%2.', true)}</w:abstractNum>` +
    `<w:abstractNum w:abstractNumId="6">${lvl(0, null, '%1.')}${lvl(1, null, '%2.')}${lvl(2, null, '%3.')}</w:abstractNum>` +
    '<w:num w:numId="7"><w:abstractNumId w:val="3"/></w:num><w:num w:numId="8"><w:abstractNumId w:val="5"/></w:num><w:num w:numId="9"><w:abstractNumId w:val="6"/></w:num>' +
    '</w:numbering>'
  const rule = (id: string, l: number, content: string) => `p.docx-num-${id}-${l}:before {\r\n  content: ${content};\r\n  counter-increment: docx-num-${id}-${l};\r\n}\r\n`

  it('reads each numbering’s levels: their format and whether they count in plain numbers', () => {
    const levels = numberLevels(xml)
    expect(levels.get('7')?.get(0)).toEqual({ format: 'upper-alpha', unnamed: false, legal: false })
    expect(levels.get('8')?.get(1)).toEqual({ format: 'decimal', unnamed: false, legal: true })
    expect(levels.get('9')?.get(2)).toEqual({ format: undefined, unnamed: true, legal: false })
  })

  it('"%1.%2." under a lettered level draws A.1., as Word does', () => {
    const css = rule('7', 0, '""counter(docx-num-7-0, upper-alpha)".\\9"') + rule('7', 1, '""counter(docx-num-7-0, decimal)"."counter(docx-num-7-1, decimal)".\\9"')
    const out = fixNumberCss(css, numberLevels(xml))
    expect(out).toContain('content: ""counter(docx-num-7-0, upper-alpha)"."counter(docx-num-7-1, decimal)".\\9";')
    // without the file's numbering, each number takes its own level's format from the sheet
    expect(fixNumberCss(css)).toBe(out)
  })

  it('a level Word counts in plain numbers (isLgl) keeps 1.1.', () => {
    const css = rule('8', 0, '""counter(docx-num-8-0, upper-roman)".\\9"') + rule('8', 1, '""counter(docx-num-8-0, decimal)"."counter(docx-num-8-1, decimal)".\\9"')
    expect(fixNumberCss(css, numberLevels(xml))).toBe(css)
  })

  // isLgl draws every number the level shows in plain numbers, its own as well: Word draws "1.1.1"
  // for a lettered third level, where we drew "1.1.a" (loop2, s2-numbering)
  it('a legal level (isLgl) draws its own number in plain numbers too: 1.1.1, not 1.1.a', () => {
    const legal = '<w:numbering>' +
      `<w:abstractNum w:abstractNumId="1">${lvl(0, 'upperRoman', '%1.')}${lvl(1, 'decimal', '%1.%2', true)}${lvl(2, 'lowerLetter', '%1.%2.%3', true)}</w:abstractNum>` +
      '<w:num w:numId="11"><w:abstractNumId w:val="1"/></w:num></w:numbering>'
    const css = rule('11', 2, '""counter(docx-num-11-0, upper-roman)"."counter(docx-num-11-1, decimal)"."counter(docx-num-11-2, lower-alpha)"\\9"')
    expect(fixNumberCss(css, numberLevels(legal))).toContain('counter(docx-num-11-0, decimal)"."counter(docx-num-11-1, decimal)"."counter(docx-num-11-2, decimal)')
  })

  // review of #623: isLgl turns a non-Arabic format to plain numbers but keeps one already Arabic, so a
  // classic "Article I / Section 1.01" list keeps its leading zero (as LibreOffice matches Word)
  it('a legal level keeps a format already in Arabic numbers: Section 1.01, not 1.1', () => {
    const legal = '<w:numbering>' +
      `<w:abstractNum w:abstractNumId="2">${lvl(0, 'upperRoman', 'Article %1')}${lvl(1, 'decimalZero', 'Section %1.%2', true)}</w:abstractNum>` +
      '<w:num w:numId="12"><w:abstractNumId w:val="2"/></w:num></w:numbering>'
    const css = rule('12', 1, '"Section "counter(docx-num-12-0, upper-roman)"."counter(docx-num-12-1, decimal-leading-zero)"\\9"')
    expect(fixNumberCss(css, numberLevels(legal))).toContain('counter(docx-num-12-0, decimal)"."counter(docx-num-12-1, decimal-leading-zero)')
  })

  it('a level with no format counts in Word’s own order: 1. then a. then i.', () => {
    const css = [0, 1, 2].map((l) => rule('9', l, `""counter(docx-num-9-${l}, undefined)".\\9"`)).join('')
    const out = fixNumberCss(css, numberLevels(xml))
    expect(out).toContain('counter(docx-num-9-0, decimal)')
    expect(out).toContain('counter(docx-num-9-1, lower-alpha)')
    expect(out).toContain('counter(docx-num-9-2, lower-roman)')
    expect(fixNumberCss(css)).toBe(out)
  })

  it('a format CSS names no style for is left as docx-preview draws it', () => {
    const other = '<w:numbering><w:abstractNum w:abstractNumId="1"><w:lvl w:ilvl="0"><w:numFmt w:val="ordinalText"/><w:lvlText w:val="%1"/></w:lvl></w:abstractNum><w:num w:numId="4"><w:abstractNumId w:val="1"/></w:num></w:numbering>'
    const css = rule('4', 0, '""counter(docx-num-4-0, ordinalText)"\\9"')
    expect(fixNumberCss(css, numberLevels(other))).toBe(css)
  })

  it('leaves a sheet with nothing to fix as it is: a bullet, a single-level number, another rule', () => {
    const css = rule('1', 0, '"•\\9"') + rule('2', 1, '""counter(docx-num-2-1, lower-alpha)".\\9"') + '.docx p { margin: 0 }'
    expect(fixNumberCss(css, numberLevels(xml))).toBe(css)
    expect(fixNumberCss(css)).toBe(css)
  })
})
