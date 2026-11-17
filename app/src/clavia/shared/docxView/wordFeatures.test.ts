// The loop3 bug hunt's Word features (2026-11-17), their pure parts: right-to-left alignment and
// tables, embedded objects, charts' words, page borders, line numbers and display equations. The
// drawn-page steps are in wordFeatures.dom.test.ts and were checked in a real browser.
import { describe, expect, it } from 'vitest'
import { alignBidiParagraphs } from './bidiLayout'
import { displayMathAlignments } from './displayMath'
import { lineNumbersFor, markSuppressedLineNumbers, NO_LINE_NUMBERS_MARK, suppressingStyles } from './lineNumbers'
import type { ParsedDocument } from './parsedTree'
import { borderBox, readSectionDecor } from './sectionDecor'
import { DRAWABLE_PICTURE, drawableObjects, objectPartText, oleObjectPictures, relationshipTargets, textWidthPt, undrawnObjectRefs, visualRtlTables, vmlPoints, withUndrawnText } from './wordObjects'

const body = (xml: string) => `<w:document><w:body>${xml}</w:body></w:document>`

describe('a right-to-left paragraph is aligned as Word aligns it: jc is logical, not a side', () => {
  const doc = (paragraphs: object[], styles: object[] = []): ParsedDocument =>
    ({ documentPart: { body: { type: 'body', children: paragraphs } }, stylesPart: { styles } }) as ParsedDocument
  const p = (cssStyle: Record<string, string>, styleName?: string) => ({ type: 'paragraph', cssStyle, styleName, children: [] })

  it('draws jc=left (and start) in a w:bidi paragraph at its start, the right edge, and jc=right at its left edge', () => {
    const left = p({ direction: 'rtl', 'text-align': 'left' })
    const right = p({ direction: 'rtl', 'text-align': 'right' })
    expect(alignBidiParagraphs(doc([left, right]))).toBe(2)
    expect(left.cssStyle['text-align']).toBe('start')
    expect(right.cssStyle['text-align']).toBe('end')
  })

  it('reads the direction and the side from the paragraph style too', () => {
    const own = p({ 'text-align': 'left' }, 'Arabic')
    const styled = p({ direction: 'rtl' }, 'Left')
    const styles = [
      { id: 'Arabic', styles: [{ target: 'p', values: { direction: 'rtl' } }] },
      { id: 'Left', styles: [{ target: 'p', values: { 'text-align': 'left' } }] },
    ]
    alignBidiParagraphs(doc([own, styled], styles))
    expect(own.cssStyle['text-align']).toBe('start')
    expect(styled.cssStyle['text-align']).toBe('start')
  })

  it('reads a right-to-left direction the file gives every paragraph (w:docDefaults, a style with no id)', () => {
    const left = p({ 'text-align': 'left' })
    alignBidiParagraphs(doc([left], [{ styles: [{ target: 'p', values: { direction: 'rtl' } }] }]))
    expect(left.cssStyle['text-align']).toBe('start')
  })

  it('leaves a left-to-right paragraph, and a centred or justified right-to-left one, as they are', () => {
    const ltr = p({ 'text-align': 'left' })
    const centred = p({ direction: 'rtl', 'text-align': 'center' })
    const justified = p({ direction: 'rtl', 'text-align': 'justify' })
    expect(alignBidiParagraphs(doc([ltr, centred, justified]))).toBe(0)
    expect([ltr, centred, justified].map((x) => x.cssStyle['text-align'])).toEqual(['left', 'center', 'justify'])
  })
})

describe('a table laid out right to left (w:bidiVisual) has its first column at the right', () => {
  it('hands docx-preview a right-to-left direction it reads', () => {
    expect(visualRtlTables('<w:tblPr><w:bidiVisual/><w:tblW w:w="0"/></w:tblPr>')).toBe('<w:tblPr><w:bidi/><w:tblW w:w="0"/></w:tblPr>')
    expect(visualRtlTables('<w:tblPr><w:bidiVisual w:val="1"/></w:tblPr>')).toBe('<w:tblPr><w:bidi/></w:tblPr>')
  })
  it('leaves one turned off, and a file without any, as they are', () => {
    expect(visualRtlTables('<w:tblPr><w:bidiVisual w:val="0"/></w:tblPr>')).toBe('<w:tblPr><w:bidiVisual w:val="0"/></w:tblPr>')
    const plain = body('<w:tbl><w:tblPr/></w:tbl>')
    expect(visualRtlTables(plain)).toBe(plain)
  })
})

describe('an embedded object (w:object) shows its preview picture, as in Word', () => {
  const object = (shapeStyle: string, data = '<v:imagedata r:id="rId9" o:title=""/>') =>
    `<w:r><w:object w:dxaOrig="2880" w:dyaOrig="1440"><v:shape id="s1" type="#_x0000_t75" style="${shapeStyle}" o:ole="">${data}</v:shape><o:OLEObject Type="Embed" ProgID="Excel.Sheet.12" r:id="rId10"/></w:object></w:r>`

  it('becomes an inline picture of its v:imagedata at its shape size (144pt by 72pt)', () => {
    const out = oleObjectPictures(body(object('width:144pt;height:72pt')))
    expect(out).not.toContain('<w:object')
    expect(out).toContain('<wp:extent cx="1828800" cy="914400"/>')
    expect(out).toContain('<a:blip r:embed="rId9"/>')
    expect(out).toMatch(/^<w:document><w:body><w:r><w:drawing><wp:inline [^>]*>/)
  })

  it('takes the object’s own size (twentieths of a point) when its shape has none', () => {
    expect(oleObjectPictures(object(''))).toContain('<wp:extent cx="1828800" cy="914400"/>')
    expect(vmlPoints('2in')).toBe(144)
    expect(vmlPoints('96px')).toBe(72)
    expect(vmlPoints('auto')).toBeUndefined()
  })

  it('leaves an object whose picture a browser cannot draw (a WMF equation) or that leads nowhere as it is', async () => {
    const xml = body(object('width:51pt;height:34pt', '<v:imagedata r:id="rIdW"/>') + object('width:5pt;height:5pt', '<v:imagedata r:id="rIdGone"/>') + object('width:144pt;height:72pt'))
    const rels = '<Relationships><Relationship Id="rIdW" Target="media/image3.wmf"/><Relationship Id="rId9" Target="media/ole1.png"/></Relationships>'
    const out = await drawableObjects(xml, async (path) => (path === 'word/_rels/document.xml.rels' ? rels : undefined), (path) => path !== 'word/media/gone.png')
    expect(out.match(/<w:object\b/g)).toHaveLength(2)
    expect(out).toContain('<a:blip r:embed="rId9"/>')
    expect(DRAWABLE_PICTURE.test('word/media/x.emf')).toBe(false)
  })

  it('is never wider than the narrowest section’s text, keeping its shape', () => {
    const sect = '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:left="1440" w:right="1440" w:gutter="0"/></w:sectPr>'
    expect(textWidthPt(body(sect))).toBe(451.3)
    const out = oleObjectPictures(body(object('width:902.6pt;height:300pt') + sect))
    expect(out).toContain('<wp:extent cx="5731510" cy="1905000"/>')
    // and never taller than its text (here the page's whole 841.9pt): a tall picture keeps its shape
    expect(oleObjectPictures(body(object('width:100pt;height:2000pt') + sect))).toContain('<wp:extent cx="534607" cy="10692130"/>')
  })

  it('leaves an object with no picture, and a file with no object, as they are', () => {
    const bare = object('width:144pt;height:72pt', '')
    expect(oleObjectPictures(bare)).toBe(bare)
    const plain = body('<w:p><w:r><w:t>x</w:t></w:r></w:p>')
    expect(oleObjectPictures(plain)).toBe(plain)
  })
})

describe('a chart’s or SmartArt’s words, which are not drawn, make the "may not match" note show', () => {
  const chart = '<w:drawing><wp:inline><a:graphic><a:graphicData uri="c"><c:chart r:id="rIdC"/></a:graphicData></a:graphic></wp:inline></w:drawing>'
  const smart = '<w:drawing><wp:inline><a:graphic><a:graphicData uri="d"><dgm:relIds r:dm="rIdD" r:lo="rIdL" r:qs="rIdQ" r:cs="rIdS"/></a:graphicData></a:graphic></wp:inline></w:drawing>'

  it('finds the body’s charts and SmartArt, but not one kept only beside a Fallback picture that is drawn', () => {
    expect(undrawnObjectRefs(body(`<w:p><w:r>${chart}</w:r><w:r>${smart}</w:r></w:p>`))).toEqual(['rIdC', 'rIdD'])
    const alternate = `<mc:AlternateContent><mc:Choice Requires="cx">${chart}</mc:Choice><mc:Fallback><w:drawing/></mc:Fallback></mc:AlternateContent>`
    expect(undrawnObjectRefs(body(`<w:p><w:r>${alternate}</w:r></w:p>`))).toEqual([])
    expect(undrawnObjectRefs(body('<w:p/>'))).toEqual([])
  })

  it('reads a chart’s title and cached labels, and a SmartArt data part’s words', () => {
    expect(objectPartText('<c:title><a:t>CHARTTITLE</a:t></c:title><c:pt idx="0"><c:v>Q1</c:v></c:pt><c:v>3</c:v>')).toBe('CHARTTITLE Q1 3')
    expect(objectPartText('<dgm:pt><dgm:t><a:p><a:r><a:t>Fees &amp; costs</a:t></a:r></a:p></dgm:t></dgm:pt><a:t> </a:t>')).toBe('Fees & costs')
    expect(relationshipTargets('<Relationship Id="rIdC" Type="t" Target="charts/chart1.xml"/><Relationship Id="rIdX" Target="http://x" TargetMode="External"/>')).toEqual(
      new Map([['rIdC', 'word/charts/chart1.xml']]),
    )
  })

  it('turns a matching check into a mismatch only when such words exist', () => {
    expect(withUndrawnText({ same: true }, 'CHARTTITLE Q1')).toMatchObject({ same: false, expected: 'CHARTTITLE Q1', drawn: '' })
    expect(withUndrawnText({ same: true }, '')).toEqual({ same: true })
  })
})

describe('page borders and line numbers are read per section, in body order', () => {
  const sect = (inner: string) => `<w:sectPr>${inner}<w:pgSz w:w="11906" w:h="16838"/></w:sectPr>`
  const borders =
    '<w:pgBorders w:offsetFrom="page"><w:top w:val="double" w:sz="24" w:space="24" w:color="1F4E79"/><w:left w:val="single" w:sz="8" w:space="24" w:color="auto"/><w:bottom w:val="nil"/></w:pgBorders>'

  it('reads w:pgBorders: each side’s line, width (eighths of a point), space and colour', () => {
    const [decor] = readSectionDecor(body(`<w:p/>${sect(borders)}`))
    expect(decor.borders).toEqual({
      offsetFrom: 'page',
      display: 'allPages',
      sides: { top: { style: 'double', widthPt: 3, spacePt: 24, color: '#1F4E79' }, left: { style: 'solid', widthPt: 1, spacePt: 24, color: '#000' } },
    })
  })

  it('places the box from the page edge, or outside the text by its space', () => {
    const [{ borders: page }] = readSectionDecor(body(sect(borders)))
    const margins = { top: 72, left: 72, bottom: 72, right: 72 }
    expect(borderBox(page!, margins)).toMatchObject({ top: '24pt', left: '24pt', 'border-top': '3pt double #1F4E79', 'border-left': '1pt solid #000' })
    const [{ borders: text }] = readSectionDecor(body(sect('<w:pgBorders><w:top w:val="single" w:sz="4" w:space="1"/></w:pgBorders>')))
    expect(text!.offsetFrom).toBe('text')
    expect(borderBox(text!, margins).top).toBe('70.5pt')
  })

  it('reads w:lnNumType: count by, first number (Word stores it less one), restart, distance', () => {
    const decor = readSectionDecor(
      body(`<w:p><w:pPr>${sect('<w:lnNumType w:countBy="5" w:distance="360" w:restart="continuous"/>')}</w:pPr></w:p>${sect('<w:lnNumType w:countBy="1" w:start="9"/>')}`),
    )
    expect(decor.map((d) => d.lineNumbers)).toEqual([
      { countBy: 5, first: 1, restart: 'continuous', distancePt: 18 },
      { countBy: 1, first: 10, restart: 'newPage', distancePt: 18 },
    ])
  })

  it('counts each section once, never the old properties a w:sectPrChange keeps', () => {
    const changed = `<w:sectPr><w:lnNumType w:countBy="1"/><w:sectPrChange w:id="1"><w:sectPr><w:pgBorders><w:top w:val="single"/></w:pgBorders></w:sectPr></w:sectPrChange></w:sectPr>`
    const decor = readSectionDecor(body(`<w:p><w:pPr>${changed}</w:pPr></w:p><w:p/><w:sectPr/>`))
    expect(decor).toHaveLength(2)
    expect(decor[0].borders).toBeUndefined()
    expect(decor[0].lineNumbers?.countBy).toBe(1)
    expect(readSectionDecor(body(sect('')))).toEqual([])
  })
})

describe('line numbers count as Word counts them', () => {
  const decor = (restart: 'newPage' | 'newSection' | 'continuous', countBy = 1) => [{ lineNumbers: { countBy, first: 1, restart, distancePt: 18 } }, {}]
  const para = (page: number, lines: number, extra: Partial<{ section: number; suppressed: boolean }> = {}) => ({ page, lines, section: 0, suppressed: false, ...extra })

  it('numbers every line, from 1 again on each page (restart newPage)', () => {
    expect(lineNumbersFor([para(0, 2), para(0, 1), para(1, 2)], decor('newPage'))).toEqual([[1, 2], [3], [1, 2]])
  })

  it('goes on across pages when continuous, and shows every countBy-th number only', () => {
    expect(lineNumbersFor([para(0, 3), para(1, 3)], decor('continuous', 5))).toEqual([[undefined, undefined, undefined], [undefined, 5, undefined]])
  })

  it('skips a paragraph that turns them off, and a section that has none, without counting their lines', () => {
    expect(lineNumbersFor([para(0, 1), para(0, 2, { suppressed: true }), para(0, 1, { section: 1 }), para(0, 1)], decor('newPage'))).toEqual([[1], [undefined, undefined], [undefined], [2]])
  })
})

describe('a paragraph that turns line numbers off (w:suppressLineNumbers) is marked', () => {
  const styles =
    '<w:styles><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:pPr/></w:style><w:style w:type="paragraph" w:styleId="Caption"><w:pPr><w:suppressLineNumbers/></w:pPr></w:style>' +
    '<w:style w:type="paragraph" w:styleId="Sub"><w:basedOn w:val="Caption"/></w:style><w:style w:type="paragraph" w:styleId="On"><w:basedOn w:val="Caption"/><w:pPr><w:suppressLineNumbers w:val="0"/></w:pPr></w:style></w:styles>'

  it('knows the styles that turn them off, through their base style', () => {
    expect([...suppressingStyles(styles)].sort()).toEqual(['Caption', 'Sub'])
  })

  it('marks a paragraph by its own w:suppressLineNumbers or its style’s, after its properties', () => {
    const xml = body(
      '<w:p><w:pPr><w:suppressLineNumbers/></w:pPr><w:r><w:t>a</w:t></w:r></w:p><w:p><w:pPr><w:pStyle w:val="Sub"/></w:pPr></w:p><w:p><w:r><w:t>c</w:t></w:r></w:p>' +
        '<w:p><w:pPr><w:pStyle w:val="Caption"/><w:suppressLineNumbers w:val="0"/></w:pPr></w:p><w:sectPr><w:lnNumType w:countBy="1"/></w:sectPr>',
    )
    const out = markSuppressedLineNumbers(xml, styles)
    expect(out.match(new RegExp(NO_LINE_NUMBERS_MARK, 'g'))).toHaveLength(2)
    expect(out).toContain(`<w:pPr><w:suppressLineNumbers/></w:pPr><w:bookmarkStart w:id="1280180224" w:name="${NO_LINE_NUMBERS_MARK}0"/><w:r>`)
    expect(out).toContain(`<w:pPr><w:pStyle w:val="Sub"/></w:pPr><w:bookmarkStart w:id="1280180225" w:name="${NO_LINE_NUMBERS_MARK}1"/></w:p>`)
  })

  it('reads a paragraph’s own properties, not the old ones its w:pPrChange keeps; a file without line numbers is left as it is', () => {
    const xml = body('<w:p><w:pPr><w:pPrChange w:id="1"><w:pPr><w:suppressLineNumbers/></w:pPr></w:pPrChange></w:pPr></w:p><w:sectPr><w:lnNumType/></w:sectPr>')
    expect(markSuppressedLineNumbers(xml, '')).toBe(xml)
    const plain = body('<w:p><w:pPr><w:suppressLineNumbers/></w:pPr></w:p>')
    expect(markSuppressedLineNumbers(plain, styles)).toBe(plain)
  })
})

describe('a display equation (m:oMathPara) is placed on its own line, centred unless it says otherwise', () => {
  it('reads each display equation’s m:jc, Word’s default being centred as a group', () => {
    const xml = body(
      '<w:p><m:oMathPara><m:oMath><m:r><m:t>a</m:t></m:r></m:oMath></m:oMathPara></w:p>' +
        '<w:p><m:oMathPara><m:oMathParaPr><m:jc m:val="left"/></m:oMathParaPr><m:oMath/></m:oMathPara></w:p>' +
        '<w:p><m:oMathPara><m:oMathParaPr><m:jc m:val="centerGroup"/></m:oMathParaPr><m:oMath/></m:oMathPara></w:p>',
    )
    expect(displayMathAlignments(xml)).toEqual(['center', 'left', 'center'])
    expect(displayMathAlignments(body('<w:p><m:oMath/></w:p>'))).toEqual([])
  })
})
