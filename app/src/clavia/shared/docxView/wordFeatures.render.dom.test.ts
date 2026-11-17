// @vitest-environment happy-dom
// The loop3 Word features wired into renderDocxToHtml (render.ts): a small file holding each part
// is drawn end to end, and each pass must run on it (a pass taken out of render.ts fails here).
// happy-dom's XML reads no namespaced attribute, so what docx-preview draws here is not Word's:
// each pass is spied on, and only what does not hang on docx-preview's reading is checked in the
// output. The page cut, the fonts and the line-number frame need a real browser: stood in for.
import JSZip from 'jszip'
import { describe, expect, it, vi } from 'vitest'

vi.mock('./paginate', async (importOriginal) => {
  const real = await importOriginal<typeof import('./paginate')>()
  return { ...real, paginate: vi.fn(async (root: HTMLElement) => ({ tree: root, result: { before: 0, after: 0, ms: 0 } })) }
})
vi.mock('./frameFonts', () => ({ frameFontCss: vi.fn(async () => '') }))
// no layout in happy-dom: the column check is left to the browser (wordFeatures.dom.test.ts stands one in)
vi.mock('./layoutFrame', async (importOriginal) => ({ ...(await importOriginal<typeof import('./layoutFrame')>()), openLayoutFrame: vi.fn(async () => undefined) }))
vi.mock('./lineNumbers', async (importOriginal) => {
  const real = await importOriginal<typeof import('./lineNumbers')>()
  return { ...real, drawLineNumbers: vi.fn(async () => 0), markSuppressedLineNumbers: vi.fn(real.markSuppressedLineNumbers) }
})
vi.mock('./bidiLayout', async (importOriginal) => {
  const real = await importOriginal<typeof import('./bidiLayout')>()
  return { ...real, alignBidiParagraphs: vi.fn(real.alignBidiParagraphs) }
})
vi.mock('./columnBreaks', async (importOriginal) => {
  const real = await importOriginal<typeof import('./columnBreaks')>()
  // happy-dom reads no w:type, so the breaks are not seen: the count says one was marked
  return { ...real, markColumnBreaks: vi.fn((parsed: unknown) => ({ ...real.markColumnBreaks(parsed), marks: 1 })), settleColumnBreaks: vi.fn(real.settleColumnBreaks) }
})
vi.mock('./displayMath', async (importOriginal) => {
  const real = await importOriginal<typeof import('./displayMath')>()
  return { ...real, alignDisplayMath: vi.fn(real.alignDisplayMath) }
})
vi.mock('./wordObjects', async (importOriginal) => {
  const real = await importOriginal<typeof import('./wordObjects')>()
  return { ...real, drawableObjects: vi.fn(real.drawableObjects) }
})

const { renderDocxToHtml } = await import('./render')
const lineNumbers = await import('./lineNumbers')
const bidi = await import('./bidiLayout')
const columns = await import('./columnBreaks')
const math = await import('./displayMath')
const objects = await import('./wordObjects')

const W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart"'
const R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
const PNG = Uint8Array.from(atob('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='), (ch) => ch.charCodeAt(0))
const run = (t: string) => `<w:r><w:t xml:space="preserve">${t}</w:t></w:r>`
const SECT = '<w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1440" w:right="1440" w:bottom="1440" w:left="1440" w:header="708" w:footer="708" w:gutter="0"/>'

async function file(): Promise<ArrayBuffer> {
  const body =
    `<w:p><w:pPr><w:bidi/><w:jc w:val="left"/></w:pPr>${run('RTL-LEFT')}</w:p>` +
    `<w:tbl><w:tblPr><w:bidiVisual/></w:tblPr><w:tblGrid><w:gridCol w:w="2000"/><w:gridCol w:w="2000"/></w:tblGrid><w:tr><w:tc><w:p>${run('COL1')}</w:p></w:tc><w:tc><w:p>${run('COL2')}</w:p></w:tc></w:tr></w:tbl>` +
    `<w:p>${run('OLE-BEFORE ')}<w:r><w:object w:dxaOrig="2880" w:dyaOrig="1440"><v:shape id="s1" style="width:144pt;height:72pt"><v:imagedata r:id="rIdPic"/></v:shape></w:object></w:r></w:p>` +
    `<w:p><w:r><w:drawing><wp:inline><wp:extent cx="100" cy="100"/><wp:docPr id="9" name="Chart"/><a:graphic><a:graphicData uri="c"><c:chart r:id="rIdChart"/></a:graphicData></a:graphic></wp:inline></w:drawing></w:r></w:p>` +
    `<w:p>${run('ONE-BEFORE')}<w:r><w:br w:type="column"/></w:r>${run('ONE-AFTER')}</w:p>` +
    `<w:p><w:pPr><w:sectPr>${SECT}<w:pgBorders w:offsetFrom="page"><w:top w:val="single" w:sz="8" w:space="24"/></w:pgBorders><w:lnNumType w:countBy="1"/></w:sectPr></w:pPr></w:p>` +
    `<w:p>${run('TWO-A')}<w:r><w:br w:type="column"/></w:r>${run('TWO-B')}</w:p>` +
    `<w:sectPr>${SECT}<w:type w:val="continuous"/><w:cols w:num="2" w:space="720"/></w:sectPr>`
  const zip = new JSZip()
  zip.file('[Content_Types].xml', '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Default Extension="png" ContentType="image/png"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>')
  zip.file('_rels/.rels', `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${R}/officeDocument" Target="word/document.xml"/></Relationships>`)
  zip.file('word/_rels/document.xml.rels', `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rIdPic" Type="${R}/image" Target="media/ole.png"/><Relationship Id="rIdChart" Type="${R}/chart" Target="charts/chart1.xml"/></Relationships>`)
  zip.file('word/document.xml', `<w:document ${W}><w:body>${body}</w:body></w:document>`)
  zip.file('word/media/ole.png', PNG)
  zip.file('word/charts/chart1.xml', '<c:chartSpace xmlns:c="http://schemas.openxmlformats.org/drawingml/2006/chart" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><c:chart><c:title><c:tx><c:rich><a:p><a:r><a:t>CHARTTITLE</a:t></a:r></a:p></c:rich></c:tx></c:title></c:chart></c:chartSpace>')
  return await zip.generateAsync({ type: 'arraybuffer' })
}

describe('renderDocxToHtml runs every loop3 pass', () => {
  it('on the file, the parsed tree and the drawn pages, and its output carries them', async () => {
    const out = await renderDocxToHtml(await file())
    // the body handed to docx-preview: object pictures, right-to-left tables, line-number marks
    expect(objects.drawableObjects).toHaveBeenCalledTimes(1)
    expect(await (vi.mocked(objects.drawableObjects).mock.results[0].value as Promise<string>)).toContain('<w:bidi/>')
    expect(await (vi.mocked(objects.drawableObjects).mock.results[0].value as Promise<string>)).toContain('<a:blip r:embed="rIdPic"/>')
    expect(lineNumbers.markSuppressedLineNumbers).toHaveBeenCalledTimes(1)
    // the parsed tree's passes, then the drawn pages'
    expect(bidi.alignBidiParagraphs).toHaveBeenCalledTimes(1)
    expect(columns.markColumnBreaks).toHaveBeenCalledTimes(1)
    expect(columns.settleColumnBreaks).toHaveBeenCalledTimes(1)
    expect(math.alignDisplayMath).toHaveBeenCalledWith(expect.anything(), [])
    // the right-to-left table's cells rule, the chart's words, the page border, the line numbers
    expect(out.srcDoc).toContain('table[style*="direction: rtl"]')
    expect(out.check).toMatchObject({ same: false, expected: 'CHARTTITLE' })
    expect(out.srcDoc).toContain('data-lbx-page-border')
    expect(lineNumbers.drawLineNumbers).toHaveBeenCalledWith(
      expect.anything(),
      [expect.objectContaining({ lineNumbers: expect.objectContaining({ countBy: 1 }) }), {}],
      expect.objectContaining({ className: 'docx' }),
    )
  })
})
