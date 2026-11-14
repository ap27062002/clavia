// @vitest-environment happy-dom
// A header's or footer's pictures placed where Word places them, and its watermark drawn
// (headerImages.ts): read from the part's xml, set on docx-preview's parsed tree.
import { describe, expect, it } from 'vitest'
import { ART_CLASS, ON_PAGE_CLASS, anchorStyle, colour, anchorsInPart, finishHeaderArt, placeHeaderArt, watermarksInPart } from './headerImages'

const anchor = (h: string, v: string, rel = 'rId3', size = 'cx="1270000" cy="635000"') =>
  `<w:drawing><wp:anchor behindDoc="0" simplePos="0"><wp:simplePos x="0" y="0"/>${h}${v}<wp:extent ${size}/><wp:wrapSquare wrapText="bothSides"/><a:graphic><a:graphicData><pic:pic><pic:blipFill><a:blip r:embed="${rel}"/></pic:blipFill></pic:pic></a:graphicData></a:graphic></wp:anchor></w:drawing>`
const offsetH = (from: string, emu: number) => `<wp:positionH relativeFrom="${from}"><wp:posOffset>${emu}</wp:posOffset></wp:positionH>`
const offsetV = (from: string, emu: number) => `<wp:positionV relativeFrom="${from}"><wp:posOffset>${emu}</wp:posOffset></wp:positionV>`
const alignH = (from: string, align: string) => `<wp:positionH relativeFrom="${from}"><wp:align>${align}</wp:align></wp:positionH>`

const watermark = `<w:pict><v:shape id="PowerPlusWaterMarkObject1" type="#_x0000_t136" style="position:absolute;margin-left:0;margin-top:0;width:459.55pt;height:176.75pt;rotation:315;z-index:-251655168;mso-position-horizontal:center;mso-position-horizontal-relative:margin;mso-position-vertical:center;mso-position-vertical-relative:margin" fillcolor="silver" stroked="f"><v:fill opacity=".5"/><v:textpath style="font-family:&quot;Arial&quot;;font-size:1pt" string="DRAFT &amp; CONFIDENTIAL"/></v:shape></w:pict>`

describe('anchorsInPart: each floating picture’s place, by its image', () => {
  it('reads offsets in points from the column, the page and the paragraph', () => {
    const xml = `<w:hdr><w:p><w:r>${anchor(offsetH('column', 4495800), offsetV('paragraph', -152400))}</w:r></w:p></w:hdr>`
    expect(anchorsInPart(xml).get('rId3')).toEqual({ h: { from: 'column', offset: 354 }, v: { from: 'paragraph', offset: -12 }, width: 100, height: 50 })
  })

  it('reads an alignment instead of an offset, and leaves out a picture shown inline', () => {
    const xml = `${anchor(alignH('margin', 'right'), offsetV('page', 0), 'rId1')}<wp:inline><a:blip r:embed="rId2"/></wp:inline>`
    const anchors = anchorsInPart(xml)
    expect(anchors.get('rId1')?.h).toEqual({ from: 'margin', align: 'right' })
    expect(anchors.has('rId2')).toBe(false)
  })
})

describe('watermarksInPart: a header’s WordArt watermark', () => {
  it('reads its words, colour, see-through, font, turn and size, keyed by the shape’s style', () => {
    const marks = [...watermarksInPart(watermark).values()]
    expect(marks).toEqual([
      { text: 'DRAFT & CONFIDENTIAL', fill: 'silver', opacity: 0.5, font: 'Arial', rotation: 315, width: 459.55, height: 176.75, center: true },
    ])
  })

  it('finds nothing in a header without one', () => {
    expect(watermarksInPart('<w:hdr><w:p><w:r><w:t>Head</w:t></w:r></w:p></w:hdr>').size).toBe(0)
  })
})

const page = { width: 595, height: 842, left: 72, right: 72, top: 72, bottom: 72, header: 36, footer: 36 }

describe('placeHeaderArt: the parsed header set to draw them', () => {
  it('places a floating picture on the page, out of the header’s flow, and draws the watermark behind the body', async () => {
    const drawing = { type: 'drawing', cssStyle: { float: 'left' } as Record<string, string>, className: undefined as string | undefined, children: [{ type: 'image', src: 'rId3' }] }
    const vml = { type: 'vmlElement', tagName: 'g', cssStyleText: '', attrs: {} as Record<string, string>, children: [] as unknown[] }
    vml.cssStyleText =
      'position:absolute;margin-left:0;margin-top:0;width:459.55pt;height:176.75pt;rotation:315;z-index:-251655168;mso-position-horizontal:center;mso-position-horizontal-relative:margin;mso-position-vertical:center;mso-position-vertical-relative:margin'
    const picture = { type: 'vmlPicture', className: undefined as string | undefined, children: [vml] }
    const header = { path: 'word/header1.xml', rootElement: { type: 'header', children: [{ type: 'paragraph', children: [drawing, picture] }] } }
    const body = { type: 'paragraph', children: [{ type: 'drawing', cssStyle: {}, children: [{ type: 'image', src: 'rId3' }] }] }
    const parsed = { parts: [header, { path: 'word/document.xml', rootElement: { type: 'document', children: [body] } }], documentPart: { body: { props: {} } } }
    const xml = `${anchor(offsetH('column', 4495800), offsetV('page', 127000))}${watermark}`
    await placeHeaderArt(parsed, async (path) => (path === 'word/header1.xml' ? xml : undefined), page)
    expect(drawing.cssStyle).toMatchObject({ position: 'absolute', left: '426pt', top: '10pt', width: '100pt', height: '50pt' })
    expect(drawing.cssStyle.float).toBeUndefined()
    expect(drawing.className).toBe(`${ART_CLASS} ${ON_PAGE_CLASS}`)
    expect(vml.tagName).toBe('text')
    expect(vml.children).toEqual([{ type: 'text', text: 'DRAFT & CONFIDENTIAL' }])
    expect(vml.attrs).toMatchObject({ fill: 'silver', 'fill-opacity': '0.5', 'font-family': 'Arial' })
    expect(vml.cssStyleText).toContain('rotate(315deg)')
    expect(picture.className).toBe(ART_CLASS)
    // the body's own pictures are not touched
    expect(body.children[0].cssStyle).toEqual({})
  })

  it('places a picture set from its paragraph where that paragraph is, without taking room in it', async () => {
    const drawing = { type: 'drawing', cssStyle: {} as Record<string, string>, children: [{ type: 'image', src: 'rId3' }] }
    const parsed = { parts: [{ path: 'word/footer1.xml', rootElement: { type: 'footer', children: [drawing] } }] }
    await placeHeaderArt(parsed, async () => anchor(offsetH('page', 0), offsetV('paragraph', 254000)), page)
    expect(drawing.cssStyle).toMatchObject({ position: 'relative', display: 'inline-block', width: '0', height: '0', left: '-72pt', top: '20pt' })
  })
})

describe('finishHeaderArt: a placed picture stays inside its paragraph', () => {
  it('draws the placed picture’s box as a span, so the frame’s parse keeps it in its paragraph', () => {
    // built, not parsed: docx-preview makes these nodes one by one, a <div> inside a <p>
    const make = (tag: string, parent: Element, attrs: Record<string, string> = {}) => {
      const el = parent.appendChild(document.createElement(tag))
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
      return el
    }
    const root = document.createElement('div')
    make('img', make('div', make('p', make('header', root)), { class: ART_CLASS, style: 'left: 1pt' }))
    make('div', make('p', make('article', root)), { class: 'x' })
    finishHeaderArt(root)
    const placed = root.querySelector('header p > span')!
    expect(placed.getAttribute('style')).toBe('left: 1pt')
    expect(placed.hasAttribute('class')).toBe(false)
    expect(placed.querySelector('img')).not.toBeNull()
    expect(root.querySelector('article div.x')).not.toBeNull()
  })

  it('sets a picture placed on the page back to its place, where docx-preview drew it in its line', () => {
    const root = document.createElement('div')
    const box = root.appendChild(document.createElement('p')).appendChild(document.createElement('div'))
    box.className = `${ART_CLASS} ${ON_PAGE_CLASS}`
    box.setAttribute('style', 'left: 426pt; top: 10pt; display: inline-block; position: relative')
    finishHeaderArt(root)
    const placed = root.querySelector('span')!
    expect(placed.style.position).toBe('absolute')
    expect(placed.style.display).toBe('block')
    expect(placed.hasAttribute('class')).toBe(false)
  })
})

describe('crafted parts: read in one pass', () => {
  it('reads a part of 200,000 unclosed anchors and shapes quickly, finding nothing', () => {
    const xml = '<w:hdr>' + '<wp:anchor><v:shape style="width:1pt;height:1pt"><v:textpath string="X"/>'.repeat(200_000)
    const started = performance.now()
    expect(anchorsInPart(xml).size).toBe(0)
    expect(watermarksInPart(xml).size).toBe(0)
    expect(performance.now() - started).toBeLessThan(1000)
  })

  it('does not take a shape type for a shape', () => {
    const xml = '<v:shapetype id="t136"><v:textpath on="t"/></v:shapetype>'
    expect(watermarksInPart(xml).size).toBe(0)
  })
})

describe('crafted values: colours only, sizes within the page', () => {
  it('takes a colour, a colour name or a palette colour, and nothing else', () => {
    expect(colour('#c0c0c0 [3212]')).toBe('#c0c0c0')
    expect(colour('red')).toBe('red')
    expect(colour('url(https://evil.example/x)')).toBe('silver')
    expect(colour('expression(alert(1))')).toBe('silver')
    expect(colour(undefined)).toBe('silver')
    const xml = watermark.replace('fillcolor="silver"', 'fillcolor="url(https://evil.example/x)"')
    expect([...watermarksInPart(xml).values()][0].fill).toBe('silver')
  })

  it('draws a picture of an absurd size no larger than its page', () => {
    const xml = anchor(offsetH('column', 10 ** 13), offsetV('page', 10 ** 13), 'rId3', `cx="${10 ** 13}" cy="${10 ** 13}"`)
    const a = anchorsInPart(xml).get('rId3')!
    expect(a.width).toBeLessThanOrEqual(22 * 72)
    const style = anchorStyle(a, page)
    expect(style.width).toBe('595pt')
    expect(style.height).toBe('842pt')
  })
})
