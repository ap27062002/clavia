// The second round of Word fidelity (wordFidelity.ts): the pure parts of each fix. The drawn-page
// steps are checked in a real browser against Word's own viewer (the test environment has no DOM).
import { describe, expect, it } from 'vitest'
import { docxBodyText } from '@/clavia/shared/docxText'
import { atLeastAsFloor } from './atLeastSpacing'
import { chooseHeadersAndFooters, type SectionRefs } from './headerFooterChoice'
import { footnoteNumbering, formatNoteNumber, markNoteRefs, FOOTNOTE_MARK } from './noteMarks'
import { applyStartOverrides, deeperResetCss, orphanLevels, startOverrides } from './numberCounters'
import { paragraphFontCss } from './numberFonts'
import type { ParsedDocument, ParsedElement } from './parsedTree'
import { collapseAfterRight, fitsOnLine, markPositionalTabs, type TabPlan, mergeStops, nextStop, planParagraph, planTabs, TAB_CLASS } from './tabStops'
import { contentsLinkCss, contentsStyles } from './tocLinks'
import { moveLeadingPageBreaks } from './wordFidelity'

describe('"at least" line spacing is a floor, as Word lays it out', () => {
  it('turns the font size PLUS the height into the larger of a single line and the height', () => {
    // Fast-track model agreement: TOC 1 "at least 13pt" in 10pt type drew 23pt lines
    expect(atLeastAsFloor('p.docx_toc1 { line-height: calc(100% + 13pt); }')).toBe('p.docx_toc1 { line-height: max(1.15em, 13pt); }')
    expect(atLeastAsFloor('line-height: calc(100% + 12.5pt)')).toBe('line-height: max(1.15em, 12.5pt)')
  })

  it('leaves exact and multiple spacing as they are', () => {
    expect(atLeastAsFloor('line-height: 15pt; min-height: 15pt')).toBe('line-height: 15pt; min-height: 15pt')
    expect(atLeastAsFloor('line-height: 1.15')).toBe('line-height: 1.15')
  })
})

describe('tab stops', () => {
  const toc = mergeStops([[{ position: '35.45pt', style: 'left' }, { position: '70.90pt', style: 'left' }, { position: '382.75pt', style: 'right', leader: 'dot' }]])

  it('merges a style chain’s stops with the paragraph’s own, a clear removing one', () => {
    const stops = mergeStops([[{ position: '36.00pt', style: 'left' }, { position: '72.00pt', style: 'center' }], [{ position: '36.00pt', style: 'clear' }, { position: '451.30pt', style: 'right' }]])
    expect(stops.map((s) => [s.pos, s.align])).toEqual([[72, 'center'], [451.3, 'right']])
  })

  it('goes to the first custom stop past the text, else the hanging indent, else the default grid', () => {
    expect(nextStop(10, toc, 0, 0, 36).pos).toBe(35.45)
    expect(nextStop(100, toc, 0, 0, 36)).toMatchObject({ pos: 382.75, align: 'right', leader: 'dot' })
    // "(a)<tab>" in a paragraph indented 36pt hanging 36pt, no custom stops: the indent is the stop
    expect(nextStop(14, [], 36, -36, 36).pos).toBe(36)
    // past every custom stop: the next default stop
    expect(nextStop(390, toc, 0, 0, 36).pos).toBe(396)
  })

  it('plans a contents line: number to its stop, title, then the page number at the right stop with dots', () => {
    const plan = planParagraph({ stops: toc, left: 0, firstLine: 0, defaultStop: 36, segments: ['2.', 'Commencement and duration', '3'], positional: [undefined, undefined] })
    expect(plan.tabs.map((t) => [t?.align, t?.at, t?.leader])).toEqual([
      ['left', 35.45, 'none'],
      ['right', 382.75, 'dot'],
    ])
  })

  it('folds a second tab into a right stop the first was sent to ("Waiver<tab><tab>12")', () => {
    const plans = collapseAfterRight([
      { align: 'right', at: 382.75, unit: 'pt', leader: 'dot', before: 6, after: 2, start: 0 },
      { align: 'left', at: 396, unit: 'pt', leader: 'none', before: 0, after: 2, start: 0 },
    ])
    expect(plans[0]).toMatchObject({ collapsed: true })
    expect(plans[1]).toMatchObject({ align: 'right', at: 382.75, leader: 'dot' })
  })

  it('gives a list number a box to its hanging indent, so the words start at the indent', () => {
    // sustainable warmth MOU: "19.<tab>Where…" indented 28.35pt hanging 28.35pt
    const plan = planParagraph({ stops: [], left: 28.35, firstLine: -28.35, defaultStop: 36, number: '88.', segments: ['Where the Grant'], positional: [] })
    expect(plan.numberWidth).toBeCloseTo(28.35)
  })

  it('places a positional tab at the centre or right of the line', () => {
    const plan = planParagraph({ stops: [], left: 0, firstLine: 0, defaultStop: 36, segments: ['Crown Copyright 2025', '[Subject to Contract]'], positional: ['center'] })
    expect(plan.tabs[0]).toMatchObject({ align: 'center', at: 50, unit: '%' })
  })

  it('rewrites w:ptab, which docx-preview drops, as a marked symbol', () => {
    expect(markPositionalTabs('<w:r><w:ptab w:relativeTo="margin" w:alignment="center" w:leader="none"/></w:r>')).toBe('<w:r><w:sym w:font="lbxptab" w:char="63"/></w:r>')
    expect(markPositionalTabs('<w:r><w:t>x</w:t></w:r>')).toBe('<w:r><w:t>x</w:t></w:r>')
  })

  it('swaps each tab in the parsed tree for a marked run with the same em space', () => {
    const run: ParsedElement = { type: 'run', children: [{ type: 'text', text: '(a)' }, { type: 'tab' }, { type: 'text', text: 'all national standards' }] }
    const p: ParsedElement = { type: 'paragraph', cssStyle: { 'margin-inline-start': '36.00pt', 'text-indent': '-36.00pt' }, children: [run] }
    const doc: ParsedDocument = { documentPart: { body: { type: 'document', children: [p] } }, settingsPart: { settings: { defaultTabStop: '36.00pt' } } }
    const { plans } = planTabs(doc)
    expect(plans).toHaveLength(1)
    expect(plans[0]).toMatchObject({ align: 'left', at: 0, start: -36 })
    expect(run.children?.[1]).toMatchObject({ type: 'run', className: `${TAB_CLASS} lbx-tab-0`, children: [{ type: 'text', text: '\u2003' }] })
  })
})

describe('contents entries are drawn as text, not web links', () => {
  const styles =
    '<w:style w:type="paragraph" w:styleId="TOC1"><w:name w:val="toc 1"/></w:style>' +
    '<w:style w:type="paragraph" w:styleId="Inhalt2"><w:name w:val="toc 2"/></w:style>' +
    '<w:style w:type="character" w:styleId="Hyperlink"><w:name w:val="Hyperlink"/></w:style>' +
    '<w:style w:type="paragraph" w:styleId="Normal"><w:name w:val="Normal"/></w:style>'

  it('finds the contents styles and the Hyperlink style by their names, whatever their ids', () => {
    expect(contentsStyles(styles)).toEqual({ toc: ['TOC1', 'Inhalt2'], hyperlink: ['Hyperlink'] })
  })

  it('styles links inside contents paragraphs and links to _Toc bookmarks in the paragraph’s colour', () => {
    const css = contentsLinkCss(styles, 'docx')
    expect(css).toContain('.docx p.docx_toc1 span.docx_hyperlink')
    expect(css).toContain('.docx p.docx_inhalt2 a')
    expect(css).toContain('.docx a[href^="#_Toc"] span.docx_hyperlink')
    expect(css.endsWith('{color:inherit;text-decoration:none}')).toBe(true)
    expect(css).not.toContain('docx_normal')
  })
})

describe('a footnote’s own mark is numbered', () => {
  it('keeps the mark inside a note as a stand-in character', () => {
    expect(markNoteRefs('<w:r><w:t>[</w:t></w:r><w:r><w:footnoteRef/></w:r>')).toBe(`<w:r><w:t>[</w:t></w:r><w:r><w:t>${FOOTNOTE_MARK}</w:t></w:r>`)
  })

  it('reads the footnote format and per-page restart, and writes numbers in that format', () => {
    expect(footnoteNumbering('')).toEqual({ format: 'decimal', start: 1, restartEachPage: false })
    expect(footnoteNumbering('<w:footnotePr><w:numFmt w:val="lowerRoman"/><w:numRestart w:val="eachPage"/><w:numStart w:val="8"/></w:footnotePr>')).toEqual({ format: 'lowerRoman', start: 1, restartEachPage: true })
    expect(formatNoteNumber(4, 'lowerRoman')).toBe('iv')
    expect(formatNoteNumber(6, 'chicago')).toBe('††')
    expect(formatNoteNumber(12, 'decimal')).toBe('12')
  })
})

describe('first-page and even-page headers and footers', () => {
  it('a "different first page" section with no first footer shows none on its first page', () => {
    // Mainstream supplemental funding agreement: the cover page showed the running footer
    const sections: SectionRefs[] = [{ titlePage: true, footerRefs: [{ id: 'rId8', type: 'default' }] }]
    chooseHeadersAndFooters(sections, false)
    expect(sections[0].footerRefs).toEqual([{ id: 'rId8', type: 'default' }, { id: 'lbx-blank', type: 'first' }])
  })

  it('inherits each kind on its own from the section before', () => {
    const sections: SectionRefs[] = [
      { footerRefs: [{ id: 'd1', type: 'default' }, { id: 'f1', type: 'first' }] },
      { titlePage: true, footerRefs: [{ id: 'd2', type: 'default' }] },
    ]
    chooseHeadersAndFooters(sections, false)
    expect(sections[1].footerRefs).toEqual([{ id: 'd2', type: 'default' }, { id: 'f1', type: 'first' }])
  })

  it('with even and odd headers on, an even page with no even header shows none', () => {
    const sections: SectionRefs[] = [{ headerRefs: [{ id: 'h', type: 'default' }] }]
    chooseHeadersAndFooters(sections, true)
    expect(sections[0].headerRefs).toEqual([{ id: 'h', type: 'default' }, { id: 'lbx-blank', type: 'even' }])
  })
})

describe('list numbers in the paragraph’s font', () => {
  it('puts each paragraph style’s run font on the paragraph, where its ::before number inherits it', () => {
    const css = 'p.docx_listparagraph span {\n  font-family: Calibri;\n  font-size: 11.00pt;\n}\nspan.docx_strong { font-family: Arial; }'
    expect(paragraphFontCss(css)).toBe('p.docx_listparagraph{font-family:Calibri}')
  })
})

describe('list counters as Word counts them', () => {
  const numbering = (levels: { level: number; start: number; levelText: string }[]): ParsedDocument['numberingPart'] => ({
    domNumberings: levels.map((l) => ({ id: '16', format: 'decimal', ...l })),
  })

  it('a level shown before any paragraph used it shows its start ("2.15", not "1.15")', () => {
    // Collaboration Agreement 2018: level 1 starts at 2 and is never used; level 2 starts at 15
    const p: ParsedElement = { type: 'paragraph', numbering: { id: '16', level: 1 }, children: [] }
    const doc: ParsedDocument = {
      documentPart: { body: { type: 'document', children: [p] } },
      numberingPart: numbering([
        { level: 0, start: 2, levelText: '%1' },
        { level: 1, start: 15, levelText: '%1.%2' },
        { level: 2, start: 1, levelText: '%1.%2.%3' },
      ]),
    }
    expect(orphanLevels(doc, 'docx')).toBe(1)
    expect(p.cssStyle?.['counter-set']).toBe('docx-num-16-0 2 docx-num-16-2 0')
  })

  it('leaves a level that a paragraph above has used', () => {
    const a: ParsedElement = { type: 'paragraph', numbering: { id: '16', level: 0 }, children: [] }
    const b: ParsedElement = { type: 'paragraph', numbering: { id: '16', level: 1 }, children: [] }
    const doc: ParsedDocument = {
      documentPart: { body: { type: 'document', children: [a, { type: 'table', children: [{ type: 'row', children: [{ type: 'cell', children: [b] }] }] }] } },
      numberingPart: numbering([
        { level: 0, start: 1, levelText: '%1.' },
        { level: 1, start: 1, levelText: '%1.%2' },
      ]),
    }
    expect(orphanLevels(doc, 'docx')).toBe(0)
    expect(b.cssStyle).toBeUndefined()
  })

  it('reads a list’s own start (w:startOverride) and applies it to that list only', () => {
    const xml = '<w:num w:numId="7"><w:abstractNumId w:val="3"/><w:lvlOverride w:ilvl="0"><w:startOverride w:val="5"/></w:lvlOverride></w:num><w:num w:numId="8"><w:abstractNumId w:val="3"/></w:num>'
    const overrides = startOverrides(xml)
    expect([...overrides]).toEqual([['7:0', 5]])
    const doc: ParsedDocument = { numberingPart: { domNumberings: [{ id: '7', level: 0, start: 1 }, { id: '8', level: 0, start: 1 }] } }
    applyStartOverrides(doc, overrides)
    expect(doc.numberingPart?.domNumberings?.map((l) => l.start)).toEqual([5, 1])
  })

  it('restarts every deeper level, not only the next one', () => {
    const doc: ParsedDocument = {
      numberingPart: numbering([
        { level: 0, start: 1, levelText: '%1' },
        { level: 1, start: 1, levelText: '%1.%2' },
        { level: 2, start: 1, levelText: '%1.%2.%3' },
      ]),
    }
    expect(deeperResetCss(doc, 'docx')).toBe('p.docx-num-16-0{counter-set:docx-num-16-1 0 docx-num-16-2 0}')
  })
})

describe('a style id is never written into a selector unless it is a plain name', () => {
  it('leaves out a contents style whose id could close the rule', () => {
    const styles = '<w:style w:type="paragraph" w:styleId="x}body{display:none"><w:name w:val="toc 1"/></w:style>'
    expect(contentsLinkCss(styles, 'docx')).not.toContain('display:none')
  })
})

describe('a paragraph whose page mark comes first starts its page whole', () => {
  const brk = { type: 'break', break: 'lastRenderedPageBreak' }
  it('turns a leading saved page mark into "page break before" (YC SAFE signature page)', () => {
    const p = { type: 'paragraph', children: [{ type: 'bookmarkStart' }, { type: 'run', children: [brk, { type: 'text', text: 'IN WITNESS WHEREOF' }] }] }
    const end = { type: 'paragraph', sectionProps: { titlePage: true }, children: [] }
    const doc = { documentPart: { body: { type: 'document', children: [end, p] } } }
    expect(moveLeadingPageBreaks(doc)).toBe(1)
    expect(p).toMatchObject({ pageBreakBefore: true, children: [{ type: 'bookmarkStart' }, { type: 'run', children: [{ type: 'text', text: 'IN WITNESS WHEREOF' }] }] })
  })

  it('leaves a mark that falls after words, where the paragraph really is split', () => {
    const p = { type: 'paragraph', children: [{ type: 'run', children: [{ type: 'text', text: 'before' }, brk, { type: 'text', text: 'after' }] }] }
    expect(moveLeadingPageBreaks({ documentPart: { body: { type: 'document', children: [{ type: 'paragraph', children: [] }, p] } } })).toBe(0)
    expect(p).not.toHaveProperty('pageBreakBefore')
  })

  it('leaves the first paragraph, and one after a paragraph that breaks the page, so no page is empty', () => {
    const first = { type: 'paragraph', children: [{ type: 'run', children: [brk, { type: 'text', text: 'a' }] }] }
    const second = { type: 'paragraph', children: [{ type: 'run', children: [brk, { type: 'text', text: 'b' }] }] }
    expect(moveLeadingPageBreaks({ documentPart: { body: { type: 'document', children: [first, second] } } })).toBe(0)
  })
})

describe('footnote symbols stay short', () => {
  it('doubles symbols up to four of a kind, then counts in digits', () => {
    expect(formatNoteNumber(5, 'chicago')).toBe('**')
    expect(formatNoteNumber(16, 'chicago')).toBe('§§§§')
    expect(formatNoteNumber(3000, 'chicago')).toBe('3000')
  })
})

describe('words placed at a stop never start before the words ahead of them', () => {
  const plan = (p: Partial<TabPlan>): TabPlan => ({ align: 'left', at: 0, unit: 'pt', leader: 'none', before: 0, after: 0, start: 0, ...p })
  it('places a header’s centred words, and refuses a right stop the words before would run under', () => {
    expect(fitsOnLine([plan({ align: 'center', at: 50, unit: '%', before: 20, after: 21 })])).toBe(true)
    expect(fitsOnLine([plan({ align: 'right', at: 100, before: 30, after: 5 })])).toBe(false)
  })
})

describe('the text check counts footnotes as the file numbers them', () => {
  const body = '<w:document><w:body><w:p><w:r><w:t>a</w:t></w:r><w:r><w:footnoteReference w:id="1"/></w:r><w:r><w:t>b</w:t></w:r><w:r><w:footnoteReference w:id="2"/></w:r></w:p></w:body></w:document>'
  it('in symbols (chicago) and small roman numerals', () => {
    expect(docxBodyText(body, { footnotes: { format: 'chicago', start: 1, restartEachPage: false } })).toBe('a*b†')
    expect(docxBodyText(body, { footnotes: { format: 'lowerRoman', start: 1, restartEachPage: false } })).toBe('aibii')
    expect(docxBodyText(body)).toBe('a1b2')
  })
  it('leaves the numbers out when they restart each page', () => {
    expect(docxBodyText(body, { footnotes: { format: 'decimal', start: 1, restartEachPage: true } })).toBe('ab')
  })
})
