// Content docx-preview loses or draws wrong, fixed in the markup before it parses the file (preview
// loop 1, 2026-11-14): content controls around table rows and cells, note references with their own
// superscript, and Word's style separator. Pure string transforms on XML fixtures: no DOM here.
import { describe, expect, it } from 'vitest'
import { compareDocxText, docxBodyText } from '../docxText'
import { joinStyleSeparators, plainNoteRefRuns, prepareBodyXml, unwrapContentControls, UnpreparedMarkup } from './wordMarkup'

const doc = (body: string) => `<w:document xmlns:w="w"><w:body>${body}<w:sectPr/></w:body></w:document>`
const sdt = (inner: string, pr = '<w:alias w:val="Row"/><w:tag w:val="r"/>') => `<w:sdt><w:sdtPr>${pr}</w:sdtPr><w:sdtContent>${inner}</w:sdtContent></w:sdt>`
const cell = (t: string) => `<w:tc><w:tcPr><w:tcW w:w="100"/></w:tcPr><w:p><w:r><w:t>${t}</w:t></w:r></w:p></w:tc>`

describe('unwrapContentControls: words inside a content control are kept wherever it sits', () => {
  it('keeps a table row, a cell and a cell\'s paragraphs wrapped in a content control', () => {
    const xml = doc(
      `<w:tbl><w:tblGrid/><w:tr>${cell('Item')}${cell('Price')}</w:tr>` +
        sdt(`<w:tr>${cell('Row item 0')}${sdt(cell('GBP 1,000'))}</w:tr>`, '<w15:repeatingSectionItem/>') +
        `<w:tr><w:tc>${sdt('<w:p><w:r><w:t>Insert the business address</w:t></w:r></w:p>', '<w:showingPlcHdr/><w:placeholder><w:docPart w:val="X"/></w:placeholder>')}</w:tc></w:tr></w:tbl>`,
    )
    const out = unwrapContentControls(xml)
    expect(out).not.toMatch(/w:sdt/)
    expect(out).toContain(`<w:tr>${cell('Row item 0')}${cell('GBP 1,000')}</w:tr>`)
    expect(out).toContain('<w:tc><w:p><w:r><w:t>Insert the business address</w:t></w:r></w:p></w:tc>')
    // the file's own text is unchanged: the check compares like with like
    expect(docxBodyText(out)).toBe(docxBodyText(xml))
  })

  it('unwraps a control in a paragraph, a hyperlink or the body the same way, and drops one with no content', () => {
    const xml = doc(sdt(`<w:p><w:hyperlink w:anchor="a">${sdt('<w:r><w:t>linked</w:t></w:r>')}</w:hyperlink>${sdt('<w:r><w:t> run</w:t></w:r>')}</w:p>`) + '<w:sdt><w:sdtPr/></w:sdt><w:sdt><w:sdtPr/><w:sdtContent/></w:sdt>')
    expect(unwrapContentControls(xml)).toBe(doc('<w:p><w:hyperlink w:anchor="a"><w:r><w:t>linked</w:t></w:r></w:hyperlink><w:r><w:t> run</w:t></w:r></w:p>'))
  })

  it('stays linear and refuses a part nested too deep', () => {
    const deep = doc('<w:sdt><w:sdtContent>'.repeat(30_000) + '<w:p/>' + '</w:sdtContent></w:sdt>'.repeat(30_000))
    const t0 = performance.now()
    expect(() => unwrapContentControls(deep)).toThrow(UnpreparedMarkup)
    const wide = doc(sdt('<w:p><w:r><w:t>x</w:t></w:r></w:p>').repeat(20_000))
    expect(unwrapContentControls(wide)).not.toContain('w:sdt')
    expect(performance.now() - t0).toBeLessThan(1500)
  })
})

describe('plainNoteRefRuns: a note reference with its own superscript is numbered once', () => {
  it('drops w:vertAlign from a run holding a footnote or endnote reference, and keeps it elsewhere', () => {
    const xml = doc(
      '<w:p><w:r><w:rPr><w:vertAlign w:val="superscript"/></w:rPr><w:footnoteReference w:id="2"/></w:r>' +
        '<w:r><w:rPr><w:b/><w:vertAlign w:val="superscript"/></w:rPr><w:endnoteReference w:id="3"/></w:r>' +
        '<w:r><w:rPr><w:vertAlign w:val="superscript"/></w:rPr><w:t>th</w:t></w:r></w:p>',
    )
    expect(plainNoteRefRuns(xml)).toBe(
      doc(
        '<w:p><w:r><w:rPr></w:rPr><w:footnoteReference w:id="2"/></w:r><w:r><w:rPr><w:b/></w:rPr><w:endnoteReference w:id="3"/></w:r>' +
          '<w:r><w:rPr><w:vertAlign w:val="superscript"/></w:rPr><w:t>th</w:t></w:r></w:p>',
      ),
    )
  })
})

describe('plainNoteRefRuns: words sharing a run with a note reference keep their superscript', () => {
  it('splits the reference into its own run with no vertAlign, and keeps the words raised', () => {
    const rPr = '<w:rPr><w:i/><w:vertAlign w:val="superscript"/></w:rPr>'
    const xml = doc(`<w:p><w:r>${rPr}<w:t>th</w:t><w:footnoteReference w:id="2"/><w:t>st</w:t></w:r></w:p>`)
    expect(plainNoteRefRuns(xml)).toBe(
      doc(`<w:p><w:r>${rPr}<w:t>th</w:t></w:r><w:r><w:rPr><w:i/></w:rPr><w:footnoteReference w:id="2"/></w:r><w:r>${rPr}<w:t>st</w:t></w:r></w:p>`),
    )
    expect(docxBodyText(plainNoteRefRuns(xml))).toBe(docxBodyText(xml))
  })
})

describe('joinStyleSeparators: a heading and its text joined by a style separator are one paragraph', () => {
  const sep = '<w:pPr><w:pStyle w:val="Heading2"/><w:rPr><w:vanish/><w:specVanish/></w:rPr></w:pPr>'
  it('joins the following paragraph\'s words onto the heading, keeping the heading\'s properties', () => {
    const xml = doc(
      `<w:p>${sep}<w:r><w:t>Limitation</w:t></w:r></w:p><w:bookmarkEnd w:id="1"/>` +
        `<w:p><w:pPr><w:pStyle w:val="HeadingPara2"/></w:pPr><w:r><w:t>. Notwithstanding</w:t></w:r></w:p><w:p><w:r><w:t>Next</w:t></w:r></w:p>`,
    )
    expect(joinStyleSeparators(xml)).toBe(
      doc(`<w:p>${sep}<w:r><w:t>Limitation</w:t></w:r><w:bookmarkEnd w:id="1"/><w:r><w:t>. Notwithstanding</w:t></w:r></w:p><w:p><w:r><w:t>Next</w:t></w:r></w:p>`),
    )
    expect(docxBodyText(joinStyleSeparators(xml))).toBe(docxBodyText(xml))
  })

  it('joins nothing when the separator is switched off (w:val 0, false or off)', () => {
    for (const off of ['0', 'false', 'off']) {
      const xml = doc(`<w:p><w:pPr><w:rPr><w:vanish/><w:specVanish w:val="${off}"/></w:rPr></w:pPr><w:r><w:t>A</w:t></w:r></w:p><w:p><w:r><w:t>B</w:t></w:r></w:p>`)
      expect(joinStyleSeparators(xml)).toBe(xml)
    }
  })

  it('joins a chain, and joins nothing across a table, a section break or a cell\'s end', () => {
    const a = `<w:p>${sep}<w:r><w:t>A</w:t></w:r></w:p>`
    const chain = doc(`${a}<w:p>${sep}<w:r><w:t>B</w:t></w:r></w:p><w:p><w:r><w:t>C</w:t></w:r></w:p>`)
    expect(joinStyleSeparators(chain)).toBe(doc(`<w:p>${sep}<w:r><w:t>A</w:t></w:r><w:r><w:t>B</w:t></w:r><w:r><w:t>C</w:t></w:r></w:p>`))
    const kept = [
      doc(`${a}<w:tbl><w:tr><w:tc><w:p/></w:tc></w:tr></w:tbl>`),
      doc(`${a}<w:p><w:pPr><w:sectPr/></w:pPr><w:r><w:t>B</w:t></w:r></w:p>`),
      doc(`<w:tbl><w:tr><w:tc>${a}</w:tc><w:tc><w:p><w:r><w:t>B</w:t></w:r></w:p></w:tc></w:tr></w:tbl>`),
    ]
    for (const xml of kept) expect(joinStyleSeparators(xml)).toBe(xml)
  })
})

describe('prepareBodyXml runs the content fixes', () => {
  it('unwraps controls, plain note references and joined headings in one preparation', () => {
    const xml = doc(
      `<w:tbl><w:tr>${cell('a')}</w:tr>${sdt(`<w:tr>${cell('b')}</w:tr>`)}</w:tbl>` +
        '<w:p><w:pPr><w:rPr><w:vanish/><w:specVanish/></w:rPr></w:pPr><w:r><w:t>H</w:t></w:r></w:p><w:p><w:r><w:rPr><w:vertAlign w:val="superscript"/></w:rPr><w:footnoteReference w:id="1"/></w:r></w:p>',
    )
    const out = prepareBodyXml(xml, '').xml
    expect(out).not.toContain('w:sdt')
    expect(out).not.toContain('vertAlign')
    // a paragraph in each cell, and the heading joined with the paragraph after it
    expect(out.match(/<w:p>/g)?.length).toBe(3)
    expect(out).toMatch(/<w:t>H<\/w:t><\/w:r>(?:<w:bookmarkStart[^>]*\/>)?<w:r><w:rPr><\/w:rPr><w:footnoteReference/)
  })
})

describe('docxBodyText: what the check reads', () => {
  it('reads an empty self-closing w:t as nothing, not as the markup up to the next text', () => {
    const xml = doc('<w:p><w:r><w:t xml:space="preserve"/></w:r><w:r><w:t>L4 right</w:t></w:r></w:p><w:p><w:r><w:t>L3</w:t></w:r></w:p>')
    expect(docxBodyText(xml)).toBe('L4 rightL3')
  })

  it('leaves equations out, as the drawn check does', () => {
    const xml = doc('<w:p><w:r><w:t xml:space="preserve">Inline: </w:t></w:r><m:oMath><m:r><m:t>E=mc</m:t></m:r></m:oMath><w:r><w:t xml:space="preserve"> END</w:t></w:r></w:p><w:p><m:oMathPara><m:oMath><m:r><w:t>x</w:t></m:r></m:oMath><m:oMath><m:r><m:t>y</m:t></m:r></m:oMath></m:oMathPara></w:p>')
    expect(docxBodyText(xml)).toBe('Inline:  END')
    expect(compareDocxText(docxBodyText(xml), 'Inline:  END')).toEqual({ same: true })
  })

  it('reads an unclosed equation in linear time', () => {
    const xml = doc('<w:p><m:oMath>'.repeat(50_000) + '<w:r><w:t>x</w:t></w:r></w:p>')
    const t0 = performance.now()
    docxBodyText(xml)
    expect(performance.now() - t0).toBeLessThan(1000)
  })
})
