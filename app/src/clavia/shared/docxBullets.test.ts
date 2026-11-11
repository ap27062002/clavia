import { describe, expect, it } from 'vitest'
import { bulletGlyph, fixBulletCss, markOf } from '@/clavia/shared/docxBullets'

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
