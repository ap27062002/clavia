// The Word markup prepared before docx-preview draws a file (LB-506, Apoorva Ankit, 2026-11-14:
// "Moved text is lost, page numbers repeat and some files get empty pages. For Monday, fix these").
// Pure string transforms on XML fixtures: the test environment has no DOM.
import { describe, expect, it } from 'vitest'
import { trackedChanges } from './changeAuthors'
import { compareDocxText, docxBodyText } from '../docxText'
import { formatPageNumber, pageNumbers } from './pageNumbers'
import {
  convertMoves,
  dropDoubledPageBreaks,
  expandSimpleFields,
  markFootnoteRefs,
  markFormatChanges,
  markPageFields,
  markPart,
  markSections,
  MARK,
  MAX_DEPTH,
  prepareBodyXml,
  stripOwnMarks,
  UnpreparedMarkup,
} from './wordMarkup'

const doc = (body: string) => `<w:document xmlns:w="w"><w:body>${body}</w:body></w:document>`
const A = 'w:id="1" w:author="Priya Shah" w:date="2026-11-10T09:15:00Z"'

describe('convertMoves: moved text is drawn as Word draws it, struck where it left and marked where it went', () => {
  const moved = doc(
    `<w:p><w:moveFromRangeStart ${A} w:name="move1"/><w:moveFrom ${A}><w:r><w:t>Clause 4</w:t></w:r><w:r><w:tab/><w:t xml:space="preserve"> text</w:t></w:r></w:moveFrom><w:moveFromRangeEnd w:id="1"/></w:p>` +
      `<w:p><w:pPr><w:rPr><w:moveTo ${A}/></w:rPr></w:pPr><w:moveToRangeStart ${A} w:name="move1"/><w:moveTo ${A}><w:r><w:t>Clause 4</w:t></w:r></w:moveTo><w:moveToRangeEnd w:id="1"/></w:p>`,
  )
  const out = convertMoves(moved)

  it('turns the source into a deletion of the same words, its text as deleted text', () => {
    expect(out).toContain(`<w:del ${A} w:lbxMove="from"><w:r><w:delText>Clause 4</w:delText></w:r><w:r><w:tab/><w:delText xml:space="preserve"> text</w:delText></w:r></w:del>`)
  })

  it('turns the destination into an insertion, and a moved paragraph mark into an inserted one', () => {
    expect(out).toContain(`<w:ins ${A} w:lbxMove="to"><w:r><w:t>Clause 4</w:t></w:r></w:ins>`)
    expect(out).toContain(`<w:rPr><w:ins ${A} w:lbxMove="to"/></w:rPr>`)
  })

  it('drops the range markers, which draw nothing', () => {
    expect(out).not.toMatch(/moveFromRange|moveToRange|<w:move/)
  })

  it('says on hover that the words were moved, by whom and when', () => {
    const changes = trackedChanges(out)
    expect(changes.map((c) => [c.kind, c.move, c.author])).toEqual([
      ['del', 'from', 'Priya Shah'],
      ['ins', 'to', 'Priya Shah'],
    ])
  })

  it('leaves a file with no moves as it was', () => {
    const plain = doc('<w:p><w:r><w:t>tabs</w:t><w:tab/></w:r></w:p>')
    expect(convertMoves(plain)).toBe(plain)
  })
})

describe('expandSimpleFields: a simple field keeps its words (docx-preview drops w:fldSimple)', () => {
  it('becomes a complex field around the same runs', () => {
    const out = expandSimpleFields('<w:p><w:fldSimple w:instr=" PAGE   \\* MERGEFORMAT "><w:r><w:rPr><w:b/></w:rPr><w:t>3</w:t></w:r></w:fldSimple></w:p>')
    expect(out).toBe(
      '<w:p><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE   \\* MERGEFORMAT </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:rPr><w:b/></w:rPr><w:t>3</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>',
    )
  })
  it('handles an empty one', () => {
    expect(expandSimpleFields('<w:p><w:fldSimple w:instr="NUMPAGES"/></w:p>')).toContain('<w:instrText xml:space="preserve">NUMPAGES</w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r>')
  })
})

describe('markPageFields: each page number field is marked so the drawn page can put its own number in', () => {
  const footer = (instr: string) =>
    `<w:ftr><w:p><w:r><w:t>-</w:t></w:r><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve">${instr}</w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>2</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r><w:r><w:t>-</w:t></w:r></w:p></w:ftr>`

  it('puts a start mark after the separator and an end mark before the end, around the cached number', () => {
    const out = markPageFields(footer(' PAGE '))
    expect(out).toContain(
      `<w:fldChar w:fldCharType="separate"/></w:r><w:bookmarkStart w:id="0" w:name="${MARK}p-PAGE-"/><w:r><w:t>2</w:t></w:r><w:bookmarkStart w:id="0" w:name="${MARK}q"/><w:r><w:fldChar w:fldCharType="end"/>`,
    )
  })

  it('keeps the number format switch and knows NUMPAGES and SECTIONPAGES', () => {
    expect(markPageFields(footer(' PAGE \\* roman \\* MERGEFORMAT'))).toContain(`${MARK}p-PAGE-roman"`)
    expect(markPageFields(footer('NUMPAGES'))).toContain(`${MARK}p-NUMPAGES-"`)
    expect(markPageFields(footer(' SECTIONPAGES \\* ALPHABETIC'))).toContain(`${MARK}p-SECTIONPAGES-ALPHABETIC"`)
  })

  it('reads an instruction split over several runs', () => {
    const split = footer(' PA').replace('PA</w:instrText></w:r>', 'PA</w:instrText></w:r><w:r><w:instrText>GE </w:instrText></w:r>')
    expect(markPageFields(split)).toContain(`${MARK}p-PAGE-"`)
  })

  it('leaves other fields, and a field nested in another, alone', () => {
    expect(markPageFields(footer(' DATE \\@ "d MMMM yyyy" '))).not.toContain(MARK)
    const nested = `<w:p><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText>IF </w:instrText></w:r><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText>PAGE</w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>`
    expect(markPageFields(nested)).not.toContain(MARK)
  })

  it('leaves a field whose result and end are not side by side alone', () => {
    const across = `<w:p><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText>PAGE</w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r></w:p><w:p><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p>`
    expect(markPageFields(across)).not.toContain(MARK)
  })
})

describe('pageNumbers: each drawn page gets its own number, as Word counts them', () => {
  it('counts on from 1 and restarts where a section says so', () => {
    expect(pageNumbers([0, 0, 0], [{}])).toEqual([1, 2, 3])
    expect(pageNumbers([0, 0, 1, 1], [{}, { start: 1 }])).toEqual([1, 2, 1, 2])
    expect(pageNumbers([0, 1, 1], [{ start: 5 }, {}])).toEqual([5, 6, 7])
  })
  it('restarts on the page a section begins on, even part way down it, so the next page is start + 1', () => {
    // section 1 (start 1) begins half way down page 2 (index 1): page 2 is 1, page 3 is 2
    expect(pageNumbers([0, 0, 1], [{}, { start: 1 }], [[0], [1], []])).toEqual([1, 1, 2])
    // without a restart it counts on
    expect(pageNumbers([0, 0, 1], [{}, {}], [[0], [1], []])).toEqual([1, 2, 3])
  })
  it('writes the number in the field’s format, or else the section’s', () => {
    expect(formatPageNumber(4, 'roman')).toBe('iv')
    expect(formatPageNumber(14, 'ROMAN')).toBe('XIV')
    expect(formatPageNumber(28, 'alphabetic')).toBe('bb')
    expect(formatPageNumber(3, 'ALPHABETIC')).toBe('C')
    expect(formatPageNumber(9, undefined, 'lowerRoman')).toBe('ix')
    expect(formatPageNumber(2, undefined, 'numberInDash')).toBe('- 2 -')
    expect(formatPageNumber(2, 'Arabic', 'upperRoman')).toBe('2')
    expect(formatPageNumber(12)).toBe('12')
  })
})

describe('markSections: where each section starts, with its page numbering', () => {
  it('marks the first paragraph of every section and reads pgNumType', () => {
    const { xml, sections } = markSections(
      doc(
        '<w:p><w:r><w:t>cover</w:t></w:r></w:p><w:p><w:pPr><w:sectPr><w:pgNumType w:fmt="lowerRoman"/></w:sectPr></w:pPr></w:p>' +
          '<w:tbl><w:tr><w:tc><w:p w:rsidR="1"><w:r><w:t>table first</w:t></w:r></w:p></w:tc></w:tr></w:tbl><w:p/>' +
          '<w:sectPr><w:pgNumType w:start="1"/></w:sectPr>',
      ),
    )
    expect(sections).toEqual([{ fmt: 'lowerRoman' }, { start: 1 }])
    expect(xml).toContain(`<w:p><w:bookmarkStart w:id="0" w:name="${MARK}s0"/><w:r><w:t>cover`)
    expect(xml).toContain(`<w:p w:rsidR="1"><w:bookmarkStart w:id="0" w:name="${MARK}s1"/><w:r><w:t>table first`)
  })

  it('does not count the old section properties a tracked change keeps', () => {
    const { sections } = markSections(doc('<w:p/><w:sectPr><w:pgNumType w:start="3"/><w:sectPrChange w:id="2"><w:sectPr><w:pgNumType w:start="9"/></w:sectPr></w:sectPrChange></w:sectPr>'))
    expect(sections).toEqual([{ start: 3 }])
  })
})

describe('dropDoubledPageBreaks: no empty page where Word saved a page break twice', () => {
  const br = '<w:r><w:br w:type="page"/></w:r>'
  const lrpb = '<w:r><w:lastRenderedPageBreak/><w:t>Schedule 2</w:t></w:r>'

  it('drops Word’s rendered break when it repeats a manual page break with nothing between', () => {
    // a paragraph's tab stops (<w:tabs><w:tab/>) are not something drawn
    const xml = doc(`<w:p><w:r><w:t>end of 1</w:t></w:r>${br}</w:p><w:p><w:pPr><w:tabs><w:tab w:val="left" w:pos="630"/></w:tabs><w:jc w:val="center"/></w:pPr>${lrpb}</w:p>`)
    const out = dropDoubledPageBreaks(xml, '')
    expect(out).not.toContain('lastRenderedPageBreak')
    expect(out).toContain('<w:br w:type="page"/>')
  })

  it('keeps it when words come between, or when only a table does', () => {
    const words = doc(`<w:p>${br}</w:p><w:p><w:r><w:t>more</w:t></w:r></w:p><w:p>${lrpb}</w:p>`)
    expect(dropDoubledPageBreaks(words, '')).toBe(words)
    const table = doc(`<w:p>${br}</w:p><w:tbl><w:tr><w:tc><w:p/></w:tc></w:tr></w:tbl><w:p>${lrpb}</w:p>`)
    expect(dropDoubledPageBreaks(table, '')).toBe(table)
  })

  it('drops it at the top of a paragraph that already starts a page (pageBreakBefore, own or from its style)', () => {
    const own = doc(`<w:p><w:r><w:t>a</w:t></w:r></w:p><w:p><w:pPr><w:pageBreakBefore/></w:pPr>${lrpb}</w:p>`)
    expect(dropDoubledPageBreaks(own, '')).not.toContain('lastRenderedPageBreak')
    const styles = '<w:styles><w:style w:type="paragraph" w:styleId="H1"><w:pPr><w:pageBreakBefore/></w:pPr></w:style><w:style w:styleId="H2"><w:basedOn w:val="H1"/></w:style></w:styles>'
    const styled = doc(`<w:p><w:r><w:t>a</w:t></w:r></w:p><w:p><w:pPr><w:pStyle w:val="H2"/></w:pPr>${lrpb}</w:p>`)
    expect(dropDoubledPageBreaks(styled, styles)).not.toContain('lastRenderedPageBreak')
  })

  it('drops a manual page break right before a paragraph that starts its own page: Word shows no empty page between', () => {
    const styles = '<w:styles><w:style w:type="paragraph" w:styleId="Style1"><w:pPr><w:pageBreakBefore/></w:pPr></w:style></w:styles>'
    const xml = doc(`<w:p><w:r><w:t>a</w:t></w:r></w:p><w:p>${br}</w:p><w:p><w:pPr><w:pStyle w:val="Style1"/></w:pPr>${lrpb}</w:p>`)
    const out = dropDoubledPageBreaks(xml, styles)
    expect(out).not.toContain('w:type="page"')
    expect(out).not.toContain('lastRenderedPageBreak')
    expect(out).toContain('<w:pStyle w:val="Style1"/>')
  })

  it('keeps two manual page breaks in a row: Word shows that empty page too', () => {
    const two = doc(`<w:p>${br}</w:p><w:p>${br}</w:p>`)
    expect(dropDoubledPageBreaks(two, '')).toBe(two)
  })

  it('leaves breaks inside a table alone (docx-preview does not break there)', () => {
    const xml = doc(`<w:p>${br}</w:p><w:tbl><w:tr><w:tc><w:p>${lrpb}</w:p></w:tc></w:tr></w:tbl>`)
    expect(dropDoubledPageBreaks(xml, '')).toBe(xml)
  })
})

describe('markFormatChanges: a formatting change is marked, with who made it', () => {
  it('marks a run whose formatting changed, a paragraph whose layout changed, and inserted and deleted rows', () => {
    const xml = doc(
      `<w:p><w:pPr><w:jc w:val="center"/><w:pPrChange ${A}><w:pPr/></w:pPrChange></w:pPr><w:r><w:rPr><w:b/><w:rPrChange ${A}><w:rPr/></w:rPrChange></w:rPr><w:t>bold</w:t></w:r></w:p>` +
        `<w:tbl><w:tr><w:trPr><w:ins ${A}/></w:trPr><w:tc><w:p><w:r><w:t>new row</w:t></w:r></w:p></w:tc></w:tr><w:tr><w:trPr><w:del ${A}/></w:trPr><w:tc><w:p/></w:tc></w:tr></w:tbl>`,
    )
    const { xml: out, marks } = markFormatChanges(xml, 0)
    expect(marks.map((m) => [m.kind, m.author])).toEqual([
      ['paragraph', 'Priya Shah'],
      ['run', 'Priya Shah'],
      ['row-ins', 'Priya Shah'],
      ['row-del', 'Priya Shah'],
    ])
    expect(out).toContain(`</w:pPr><w:bookmarkStart w:id="0" w:name="${MARK}f0"/><w:bookmarkStart w:id="0" w:name="${MARK}f1"/><w:r><w:rPr><w:b/>`)
    expect(out).toContain(`<w:p><w:bookmarkStart w:id="0" w:name="${MARK}f2"/><w:r><w:t>new row`)
    expect(out).toContain(`<w:p><w:bookmarkStart w:id="0" w:name="${MARK}f3"/></w:p>`)
  })

  it('marks the link, not the run inside it (docx-preview reads only runs inside a link)', () => {
    const { xml } = markFormatChanges(doc(`<w:p><w:hyperlink r:id="r1"><w:r><w:rPr><w:rPrChange ${A}/></w:rPr><w:t>x</w:t></w:r></w:hyperlink></w:p>`), 4)
    expect(xml).toContain(`<w:p><w:bookmarkStart w:id="0" w:name="${MARK}f4"/><w:hyperlink`)
  })

  it('ignores a change to the paragraph mark’s own formatting, which draws nothing', () => {
    const { marks } = markFormatChanges(doc(`<w:p><w:pPr><w:rPr><w:rPrChange ${A}/></w:rPr></w:pPr></w:p>`), 0)
    expect(marks).toEqual([])
  })
})

describe('markPart and markFootnoteRefs', () => {
  it('marks a header or footer part at its first paragraph', () => {
    expect(markPart('<w:hdr><w:p w:x="1"><w:r/></w:p><w:p/></w:hdr>', 3)).toBe(`<w:hdr><w:p w:x="1"><w:bookmarkStart w:id="0" w:name="${MARK}h3"/><w:r/></w:p><w:p/></w:hdr>`)
  })
  it('marks each footnote reference run, so the drawn number can run on across pages', () => {
    expect(markFootnoteRefs('<w:p><w:r><w:rPr><w:rStyle w:val="FR"/></w:rPr><w:footnoteReference w:id="2"/></w:r></w:p>')).toBe(
      `<w:p><w:bookmarkStart w:id="0" w:name="${MARK}n"/><w:r><w:rPr><w:rStyle w:val="FR"/></w:rPr><w:footnoteReference w:id="2"/></w:r></w:p>`,
    )
  })
})

describe('trackedChanges reads a header or footer part too', () => {
  it('finds the changes in a w:ftr', () => {
    expect(trackedChanges(`<w:ftr><w:p><w:ins ${A}><w:r><w:t>DRAFT</w:t></w:r></w:ins></w:p></w:ftr>`)).toEqual([{ kind: 'ins', author: 'Priya Shah', date: '2026-11-10T09:15:00Z' }])
  })
})

describe('compareDocxText: a difference only in tabs is not a different document', () => {
  it('is the same when only tabs (drawn as U+2003) differ', () => {
    expect(compareDocxText('Inc.  By', 'Inc. By')).toEqual({ same: true })
    expect(compareDocxText('Price).  Initial', 'Price). Initial')).toEqual({ same: true })
  })
  it('still reports a difference in ordinary spaces (docxText.test: one space differs)', () => {
    expect(compareDocxText('Signature:  ___', 'Signature: ___').same).toBe(false)
  })
  it('still reports a difference in the words', () => {
    expect(compareDocxText('Clause 13', 'Clause 17').same).toBe(false)
  })
})

describe('the passes stay linear on a crafted file (security review of #606)', () => {
  const unclosed = doc('<w:p><w:r><w:t>hi</w:t></w:r></w:p>' + '<w:x>'.repeat(60_000) + '</w:y>'.repeat(60_000))
  const deep = doc('<w:sdt><w:sdtContent>'.repeat(30_000) + '<w:p><w:r><w:lastRenderedPageBreak/><w:t>x</w:t></w:r></w:p>' + '</w:sdtContent></w:sdt>'.repeat(30_000))

  it(`refuses, fast, a part nested past ${MAX_DEPTH} or whose tags do not close in order`, () => {
    for (const xml of [unclosed, deep]) {
      const t0 = performance.now()
      for (const pass of [convertMoves, (x: string) => dropDoubledPageBreaks(x, ''), markFootnoteRefs, (x: string) => markSections(x).xml, (x: string) => markFormatChanges(x, 0).xml]) {
        try {
          pass(xml + '<w:moveFrom/><w:footnoteReference/>')
        } catch (failure) {
          expect(failure).toBeInstanceOf(UnpreparedMarkup)
        }
      }
      expect(performance.now() - t0).toBeLessThan(1000)
    }
    expect(() => markSections(deep)).toThrow(UnpreparedMarkup)
    expect(() => markSections(doc('<w:p></w:r></w:p>'))).toThrow(UnpreparedMarkup)
  })

  it('prepares a big, flat, well-formed body in well under a second', () => {
    const big = doc(`<w:p><w:r><w:t>words</w:t></w:r><w:r><w:br w:type="page"/></w:r></w:p><w:p><w:r><w:lastRenderedPageBreak/><w:t>next</w:t></w:r></w:p>`.repeat(20_000))
    const t0 = performance.now()
    const out = markSections(markFormatChanges(markFootnoteRefs(dropDoubledPageBreaks(convertMoves(big), '')), 0).xml).xml
    expect(performance.now() - t0).toBeLessThan(1000)
    expect(out).not.toContain('lastRenderedPageBreak')
  })
})

describe('stripOwnMarks: a file cannot fake our marks', () => {
  it('drops a file\'s own lbx attributes and _lbx bookmarks, any case, and keeps its other bookmarks', () => {
    const xml = `<w:p><w:bookmarkStart w:id="900" w:name="_lbxp-PAGE-"/><w:bookmarkStart w:id="9" w:name="_LBXq"/><w:bookmarkStart w:id="8" w:name="_Toc1"/><w:ins w:id="2" w:author="Fake" w:lbxMove="from"><w:r><w:t>x</w:t></w:r></w:ins></w:p>`
    const out = stripOwnMarks(xml)
    expect(out).toBe('<w:p><w:bookmarkStart w:id="8" w:name="_Toc1"/><w:ins w:id="2" w:author="Fake"><w:r><w:t>x</w:t></w:r></w:ins></w:p>')
    expect(trackedChanges(doc(out))[0].move).toBeUndefined()
  })
})

describe('the drawn-text check reads the file itself (review of #606)', () => {
  it('leaves out words moved away, which are drawn struck through, and keeps the words where they went', () => {
    const xml = doc(`<w:p><w:moveFrom ${A}><w:r><w:t>Clause 4</w:t></w:r></w:moveFrom><w:r><w:t> stays</w:t></w:r></w:p><w:p><w:moveTo ${A}><w:r><w:t>Clause 4</w:t></w:r></w:moveTo></w:p>`)
    expect(docxBodyText(xml, { movesDrawn: true })).toBe(' staysClause 4')
    expect(docxBodyText(xml)).toBe('Clause 4 staysClause 4')
  })
})

describe('prepareBodyXml: the body\'s passes in one walk give what they give one by one', () => {
  it('drops the doubled break and marks footnotes, formatting and sections as the passes do alone', () => {
    const xml = doc(
      `<w:p><w:r><w:t>a</w:t></w:r><w:r><w:br w:type="page"/></w:r></w:p>` +
        `<w:p><w:r><w:rPr><w:b/><w:rPrChange ${A}/></w:rPr><w:lastRenderedPageBreak/><w:footnoteReference w:id="1"/></w:r></w:p>` +
        `<w:p><w:pPr><w:sectPr><w:pgNumType w:start="3"/></w:sectPr></w:pPr></w:p><w:p><w:r><w:t>b</w:t></w:r></w:p><w:sectPr/>`,
    )
    const one = prepareBodyXml(xml, '')
    const alone = markSections(markFormatChanges(markFootnoteRefs(dropDoubledPageBreaks(xml, '')), 0).xml)
    expect(one.xml).not.toContain('lastRenderedPageBreak')
    expect(one.sections).toEqual(alone.sections)
    expect(one.marks.map((m) => m.kind)).toEqual(['run'])
    // the same marks, each once (the order of two marks at one spot may differ)
    for (const name of [`${MARK}s0`, `${MARK}s1`, `${MARK}n`, `${MARK}f0`]) {
      expect(one.xml.split(`"${name}"`).length).toBe(2)
      expect(alone.xml.split(`"${name}"`).length).toBe(2)
    }
    expect(one.xml.replace(/<w:bookmarkStart[^>]*\/>/g, '')).toBe(alone.xml.replace(/<w:bookmarkStart[^>]*\/>/g, ''))
  })
})
