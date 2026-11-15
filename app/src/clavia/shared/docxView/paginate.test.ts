// @vitest-environment happy-dom
// The drawn pages broken where they run past the page's foot (paginate.ts): the plan from measured
// heights (pure), and the split itself on a tree shaped as docx-preview draws it. happy-dom has no
// layout, so heights are given; the measuring is checked in a real browser.
import { describe, expect, it } from 'vitest'
import { BandChooser, bandKind, columnFrames, drawnScale, mergeOrigins, refFor, sharePictures, headingRowFlags, KEEP_NEXT_CLASS, markHeadingRows, markKeepNext, matchesNothing, planBreaks, REPEAT_ATTR, splitPage, type Unit } from './paginate'

const block = (top: number, bottom: number, more: Partial<Unit> = {}): Unit => ({ top, bottom, keepNext: false, ...more })
const row = (table: number, index: number, top: number, bottom: number, more: Partial<Unit> = {}): Unit => ({
  top,
  bottom,
  keepNext: false,
  table,
  row: index,
  ...more,
})

describe('planBreaks: where each new page begins', () => {
  it('leaves a page that fits as it is', () => {
    expect(planBreaks([block(0, 100), block(100, 200)], 300)).toEqual([])
  })

  it('starts a new page at the first paragraph that runs past the foot, again and again', () => {
    const units = [block(0, 100), block(100, 200), block(200, 300), block(300, 400), block(400, 500)]
    expect(planBreaks(units, 250)).toEqual([2, 4])
  })

  it('keeps a heading with the paragraph after it (keep with next)', () => {
    const units = [block(0, 100), block(100, 120, { keepNext: true }), block(120, 300)]
    expect(planBreaks(units, 250)).toEqual([1])
  })

  it('keeps a chain of keep-with-next paragraphs together, but never empties a page for it', () => {
    const chain = [block(0, 100, { keepNext: true }), block(100, 120, { keepNext: true }), block(120, 300)]
    expect(planBreaks(chain, 250)).toEqual([2])
  })

  it('puts a paragraph taller than a page on its own page, and moves on', () => {
    const units = [block(0, 50), block(50, 900), block(900, 950)]
    expect(planBreaks(units, 250)).toEqual([1, 2])
  })

  it('breaks a table between rows, and counts its repeated heading rows on the next page', () => {
    // a heading row (40), then rows of 100: 40+100+100 fits 250; on the next page 40+100+100 again
    const units = [row(0, 0, 0, 40, { header: true }), row(0, 1, 40, 140), row(0, 2, 140, 240), row(0, 3, 240, 340), row(0, 4, 340, 440), row(0, 5, 440, 540)]
    expect(planBreaks(units, 250)).toEqual([3, 5])
  })

  it('never breaks right after a table’s heading rows: the whole table moves', () => {
    const units = [block(0, 200), row(0, 0, 200, 230, { header: true }), row(0, 1, 230, 400)]
    expect(planBreaks(units, 250)).toEqual([1])
  })

  it('never breaks inside a cell merged down several rows', () => {
    const units = [row(0, 0, 0, 100), row(0, 1, 100, 200), row(0, 2, 200, 300, { joined: true })]
    expect(planBreaks(units, 250)).toEqual([1])
  })

  it('breaks inside a merged cell taller than a page, rather than leave the page before almost empty', () => {
    // c3-tables: a cell merged down 20 long rows moved whole to the next page, leaving two rows behind
    const merged = { mergeBottom: 750 }
    const units = [
      block(0, 150),
      row(0, 0, 150, 200, merged),
      row(0, 1, 200, 300, { joined: true, ...merged }),
      row(0, 2, 300, 400, { joined: true, ...merged }),
      row(0, 3, 400, 500, { joined: true, ...merged }),
      row(0, 4, 500, 600, { joined: true, ...merged }),
      row(0, 5, 600, 700, { joined: true, ...merged }),
    ]
    expect(planBreaks(units, 300)).toEqual([3, 6])
  })

  it('still moves a merged cell whole when its rows fit on the next page', () => {
    const merged = { mergeBottom: 350 }
    const units = [block(0, 150), row(0, 0, 150, 250, merged), row(0, 1, 250, 350, { joined: true, ...merged })]
    expect(planBreaks(units, 300)).toEqual([1])
  })
})

const page = (inner: string) =>
  `<section class="docx" style="padding: 72pt; width: 595pt; min-height: 842pt;"><header><p>Head</p></header>${inner}<footer><p>Foot</p></footer></section>`

function tree(html: string) {
  const root = document.createElement('div')
  root.innerHTML = html
  return root
}
const texts = (root: HTMLElement) =>
  [...root.querySelectorAll('section')].map((s) =>
    [...s.children].map((c) => `${c.tagName.toLowerCase()}:${c.textContent}`).join('|'),
  )

describe('splitPage: the page cut where the plan says', () => {
  it('moves the paragraphs from each cut to a new page, with the header and footer repeated', () => {
    const root = tree(page('<article><p>a</p><p>b</p><p>c</p></article>'))
    const section = root.querySelector('section')!
    const ps = [...section.querySelectorAll('article > p')] as HTMLElement[]
    splitPage(section, [{ el: ps[1] }, { el: ps[2] }])
    expect(texts(root)).toEqual([
      'header:Head|article:a|footer:Foot',
      'header:Head|article:b|footer:Foot',
      'header:Head|article:c|footer:Foot',
    ])
    expect(root.querySelectorAll('section')[1].getAttribute('style')).toBe(section.getAttribute('style'))
  })

  it('moves the later articles of the page whole, and keeps the bookmark before a paragraph with it', () => {
    const root = tree(page('<article><p>a</p><span id="bm"></span><p>b</p></article><article style="column-count: 1"><p>c</p></article>'))
    const section = root.querySelector('section')!
    splitPage(section, [{ el: section.querySelectorAll('article > p')[1] as HTMLElement }])
    expect(texts(root)).toEqual(['header:Head|article:a|footer:Foot', 'header:Head|article:b|article:c|footer:Foot'])
    expect(root.querySelectorAll('section')[1].querySelector('#bm')).not.toBeNull()
  })

  it('breaks a table between rows, repeating its heading rows, marked so they are not read twice', () => {
    const root = tree(
      page('<article><table><colgroup><col></colgroup><tbody><tr><td>H</td></tr><tr><td>1</td></tr><tr><td>2</td></tr></tbody></table><p>after</p></article>'),
    )
    const section = root.querySelector('section')!
    const rows = section.querySelectorAll('tr')
    splitPage(section, [{ el: section.querySelector('table')!, row: rows[2] as HTMLElement, headerRows: 1 }])
    expect(texts(root)).toEqual(['header:Head|article:H1|footer:Foot', 'header:Head|article:H2after|footer:Foot'])
    const second = root.querySelectorAll('section')[1]
    expect(second.querySelector('colgroup')).not.toBeNull()
    expect(second.querySelector('tr')!.hasAttribute(REPEAT_ATTR)).toBe(true)
    expect(second.querySelectorAll('tr')[1].hasAttribute(REPEAT_ATTR)).toBe(false)
  })

  it('keeps a merged cell’s column on the next page: an empty cell in its place, with its borders', () => {
    // c3-tables p4: the merged first column was hidden on the continuation and every cell moved left
    const root = tree(
      page(
        '<article><table><tbody><tr><td>H1</td><td>H2</td></tr>' +
          '<tr><td rowspan="3" class="c" style="border: 1px solid red; width: 50pt;">M</td><td>a</td></tr>' +
          '<tr><td style="display: none;"><p></p></td><td>b</td></tr>' +
          '<tr><td style="display: none;"><p></p></td><td>c</td></tr></tbody></table></article>',
      ),
    )
    const section = root.querySelector('section')!
    const rows = [...section.querySelectorAll('tr')] as HTMLElement[]
    const origins = mergeOrigins(rows)
    expect(origins.get(2)?.map((o) => o.originRow)).toEqual([1])
    splitPage(section, [{ el: section.querySelector('table')!, row: rows[2], headerRows: 1, rowIndex: 2, standIns: origins.get(2) }])
    const [first, second] = root.querySelectorAll('section')
    expect((first.querySelector('td[rowspan]') as HTMLTableCellElement).rowSpan).toBe(1)
    const standIn = second.querySelectorAll('tr')[1].children[0] as HTMLTableCellElement
    expect(standIn.style.display).toBe('')
    expect(standIn.style.border).toBe('1px solid red')
    expect(standIn.className).toBe('c')
    expect(standIn.rowSpan).toBe(2)
    expect(standIn.textContent).toBe('')
    expect(texts(root)).toEqual(['header:Head|article:H1H2Ma|footer:Foot', 'header:Head|article:H1H2bc|footer:Foot'])
  })

  it('counts a merged cell’s rows right when one cell is cut twice', () => {
    const body = ['<tr><td rowspan="5">M</td><td>0</td></tr>', ...[1, 2, 3, 4].map((i) => `<tr><td style="display: none;"></td><td>${i}</td></tr>`)].join('')
    const root = tree(page(`<article><table><tbody>${body}</tbody></table></article>`))
    const section = root.querySelector('section')!
    const rows = [...section.querySelectorAll('tr')] as HTMLElement[]
    const origins = mergeOrigins(rows)
    const table = section.querySelector('table')!
    splitPage(section, [
      { el: table, row: rows[2], rowIndex: 2, standIns: origins.get(2) },
      { el: table, row: rows[4], rowIndex: 4, standIns: origins.get(4) },
    ])
    const spans = [...root.querySelectorAll('section')].map((s) => (s.querySelector('tr')!.children[0] as HTMLTableCellElement).rowSpan)
    expect(spans).toEqual([2, 2, 1])
  })

  it('leaves column-fill to the last part of a page in newspaper columns it cuts', () => {
    const root = tree(page('<article style="column-count: 2; column-fill: auto;"><p>a</p><p>b</p><p>c</p></article>'))
    const section = root.querySelector('section')!
    const ps = [...section.querySelectorAll('p')].filter((p) => p.closest('article')) as HTMLElement[]
    splitPage(section, [{ el: ps[1] }, { el: ps[2] }])
    expect([...root.querySelectorAll('article')].map((a) => a.style.columnFill)).toEqual(['', '', 'auto'])
    expect([...root.querySelectorAll('article')].map((a) => a.style.columnCount)).toEqual(['2', '2', '2'])
  })

  it('keeps the footnotes with the first page, so their numbers stay in order', () => {
    const root = tree(page('<article><p>a</p><p>b</p></article><ol><li>note</li></ol>'))
    const section = root.querySelector('section')!
    splitPage(section, [{ el: section.querySelectorAll('article > p')[1] as HTMLElement }])
    expect(texts(root)).toEqual(['header:Head|article:a|ol:note|footer:Foot', 'header:Head|article:b|footer:Foot'])
  })
})

describe('markKeepNext: which paragraphs keep with the next', () => {
  it('marks a paragraph set to keep with next, or whose style (or the style it is based on) is', () => {
    const p = (styleName?: string, keepNext?: boolean) => ({ type: 'paragraph', styleName, keepNext, className: undefined as string | undefined, children: [] })
    const own = p(undefined, true)
    const styled = p('Heading2')
    const plain = p('Normal')
    const inCell = p(undefined, true)
    const parsed = {
      documentPart: { body: { children: [own, styled, plain, { type: 'table', children: [{ type: 'row', children: [{ type: 'cell', children: [inCell] }] }] }] } },
      stylesPart: {
        styles: [
          { id: 'Heading1', paragraphProps: { keepNext: true } },
          { id: 'Heading2', basedOn: 'Heading1', paragraphProps: {} },
          { id: 'Normal', paragraphProps: {} },
        ],
      },
    }
    markKeepNext(parsed)
    expect(own.className).toBe(KEEP_NEXT_CLASS)
    expect(styled.className).toBe(KEEP_NEXT_CLASS)
    expect(plain.className).toBeUndefined()
    // only the body's own paragraphs: a table is broken between its rows, never kept whole
    expect(inCell.className).toBeUndefined()
  })
})

describe('drawnScale: how much longer this file is drawn than Word draws it', () => {
  it('is the typical length of the full pages that end at Word’s breaks', () => {
    expect(drawnScale([1.6, 1.5, 1.62, 1.58, 0.3])).toBe(1.6)
  })

  it('is 1 when pages fit, when there are too few to tell, and leaves out pages that are several of Word’s', () => {
    expect(drawnScale([0.9, 0.85, 0.95, 0.9])).toBe(1)
    expect(drawnScale([1.5, 1.5])).toBe(1)
    expect(drawnScale([1.2, 7.3, 1.25, 9, 1.3])).toBe(1.25)
    // Template Funding Agreement: its sections are drawn as pages of two or three of Word's each
    expect(drawnScale([1.06, 2.3, 2.1, 2.4, 0.48, 12])).toBe(1)
  })
})

describe('matchesNothing: style rules the measuring frame can drop', () => {
  const used = new Set(['docx', 'docx_normal', 'first-row'])
  it('drops a rule for a class no element has, and keeps the rest', () => {
    expect(matchesNothing('table.docx_lightgrid1 tr.first-row td', used)).toBe(true)
    expect(matchesNothing('.docx p.docx_normal span', used)).toBe(false)
    expect(matchesNothing('section.docx > article', used)).toBe(false)
  })

  it('keeps a rule when any of its selectors may match, or when it cannot tell', () => {
    expect(matchesNothing('p.docx_heading1, p.docx_normal', used)).toBe(false)
    expect(matchesNothing('.docx span:not(.docx_missing)', used)).toBe(false)
    expect(matchesNothing('.docx [data-x="a.missing"]', used)).toBe(false)
    expect(matchesNothing('.docx_a\\3c b', used)).toBe(false)
    expect(matchesNothing('.docx :is(p, span):not([style^="color"])', used)).toBe(false)
  })
})

describe('bandKind and refFor: which header a page shows, as Word chooses', () => {
  it('shows the first-page one only on a section’s first page, the even one on even pages, else the default', () => {
    expect(bandKind(true, 1, true, false)).toBe('first')
    expect(bandKind(false, 2, true, false)).toBe('default')
    expect(bandKind(false, 2, false, true)).toBe('even')
    expect(bandKind(false, 3, false, true)).toBe('default')
  })

  it('goes by the number the page shows, not where it is drawn: a section restarting at 1 (or i) is odd', () => {
    // c7-sections: the landscape section restarts at "i" on the fifth page; Word shows its odd header
    expect(bandKind(false, 1, false, true)).toBe('default')
    expect(bandKind(false, 100, false, true)).toBe('even')
  })

  it('falls back to the default reference when the kind has none', () => {
    const refs = [{ id: 'r1', type: 'default' }, { id: 'r2', type: 'first' }]
    expect(refFor(refs, 'first')?.id).toBe('r2')
    expect(refFor(refs, 'even')?.id).toBe('r1')
    expect(refFor(undefined, 'default')).toBeUndefined()
  })
})

describe('BandChooser: the header and footer each cut page shows', () => {
  const mark = (i: number) => `<span id="_lbxh${i}"></span>`
  const part = (path: string, i: number, type: string) => ({
    path,
    rootElement: { type, children: [{ type: 'paragraph', children: [{ type: 'bookmarkStart', name: `_lbxh${i}` }] }] },
  })
  const setup = (titlePage: boolean, evenAndOdd: boolean) => {
    document.body.innerHTML =
      `<section class="docx"><header>${mark(0)}FIRSTHDR</header><article><p>a</p></article><footer>${mark(3)}FIRSTFTR</footer></section>` +
      `<section class="docx"><header>${mark(1)}RUNNING</header><article><p>b</p></article><footer>${mark(4)}FOOT</footer></section>` +
      `<section class="docx"><header>${mark(2)}EVEN</header><article><p>c</p></article></section>`
    const refs = (h: string[], kinds: string[]) => h.map((id, i) => ({ id, type: kinds[i] }))
    const parsed = {
      documentPart: {
        rels: ['h0', 'h1', 'h2', 'f0', 'f1'].map((id, i) => ({ id, target: ['header1.xml', 'header2.xml', 'header3.xml', 'footer1.xml', 'footer2.xml'][i] })),
        body: {
          children: [{ sectionProps: { titlePage, headerRefs: refs(['h0', 'h1', 'h2'], ['first', 'default', 'even']), footerRefs: refs(['f0', 'f1'], ['first', 'default']) } }],
          props: { headerRefs: refs(['h1'], ['default']) },
        },
      },
      settingsPart: { settings: { evenAndOddHeaders: evenAndOdd } },
      parts: [
        part('word/header1.xml', 0, 'header'),
        part('word/header2.xml', 1, 'header'),
        part('word/header3.xml', 2, 'header'),
        part('word/footer1.xml', 3, 'footer'),
        part('word/footer2.xml', 4, 'footer'),
      ],
    }
    return new BandChooser(document, parsed, undefined)
  }

  it('never gives a cut page the section’s first-page header', async () => {
    const chooser = setup(true, false)
    const pages = await Promise.all([1, 2, 3].map((i) => chooser.bands(0, i)))
    expect(pages.map((b) => b.header?.textContent)).toEqual(['RUNNING', 'RUNNING', 'RUNNING'])
    expect(pages.map((b) => b.footer?.textContent)).toEqual(['FOOT', 'FOOT', 'FOOT'])
  })

  it('alternates even and default headers by the page’s number when the file has even and odd headers', async () => {
    const chooser = setup(true, true)
    const pages = await Promise.all([2, 3, 4, 1].map((n) => chooser.bands(0, n)))
    expect(pages.map((b) => b.header?.textContent)).toEqual(['EVEN', 'RUNNING', 'EVEN', 'RUNNING'])
  })

  it('gives nothing for a part no page shows when it cannot draw one, rather than another part', async () => {
    const chooser = setup(false, false)
    expect((await chooser.bands(1, 5)).header?.textContent).toBe('RUNNING')
    expect((await chooser.bands(7, 5)).header).toBeUndefined()
  })
})

describe('columnFrames: a page in newspaper columns measured as Word fills it', () => {
  it('counts each article in N columns as a Nth of its one-column length, one after the other', () => {
    const frames = columnFrames([
      { top: 100, bottom: 300, columns: 1 },
      { top: 300, bottom: 1500, columns: 2 },
      { top: 1500, bottom: 2400, columns: 3 },
    ])
    expect(frames.map((f) => [f.start, f.end])).toEqual([
      [100, 300],
      [300, 900],
      [900, 1200],
    ])
    // a place inside the second article, 600px down its one column, is 300px down the page
    expect(frames[1].at(900)).toBe(600)
  })
})

describe('sharePictures: a header picture’s data once, however many pages show it', () => {
  it('draws each copy as a box with one shared rule, and leaves small and body pictures alone', () => {
    const big = `data:image/png;base64,${'A'.repeat(4000)}`
    const small = 'data:image/png;base64,AAAA'
    const root = document.createElement('div')
    const pageHtml = `<section class="docx"><header><p><img src="${big}" alt="Logo" style="width: 10pt; height: 5pt;"><img src="${small}"></p></header><article><p><img src="${big}"></p></article></section>`
    root.innerHTML = pageHtml + pageHtml + pageHtml
    sharePictures(root, 'docx')
    expect(root.innerHTML.split(big).length - 1).toBe(4) // one rule + three body pictures
    const boxes = root.querySelectorAll('header span.lbx-pic-0')
    expect(boxes.length).toBe(3)
    expect(boxes[0].getAttribute('aria-label')).toBe('Logo')
    expect((boxes[0] as HTMLElement).style.width).toBe('10pt')
    expect(root.querySelectorAll('header img').length).toBe(3)
    expect(root.querySelector('style')!.textContent).toContain('.docx .lbx-pic-0{background:url(data:image/png;base64,')
  })
})

describe('planBreaks: empty paragraphs at the end', () => {
  it('starts no page for the empty paragraphs (or section mark) the body ends with', () => {
    const units = [block(0, 200), block(200, 240), block(240, 260, { empty: true }), block(260, 280, { empty: true })]
    expect(planBreaks(units, 245)).toEqual([])
    // an empty paragraph with words after it still goes to the next page with them
    expect(planBreaks([block(0, 240), block(240, 260, { empty: true }), block(260, 300)], 245)).toEqual([1])
  })
})

describe('crafted files: the cut stays linear', () => {
  it('plans 300,000 rows in well under a second', () => {
    const units = Array.from({ length: 300_000 }, (_, i) => row(0, i, i * 20, i * 20 + 20))
    const started = performance.now()
    const cuts = planBreaks(units, 1000)
    // a quadratic plan takes minutes here
    expect(performance.now() - started).toBeLessThan(2000)
    expect(cuts.length).toBe(5999)
  })

  it('cuts a 5,000-row table into 50 pages moving each row once, its heading row repeated on each', () => {
    const rows = Array.from({ length: 5_000 }, (_, i) => `<tr><td>${i}</td></tr>`).join('')
    const root = tree(page(`<article><table><tbody><tr><td>H</td></tr>${rows}</tbody></table></article>`))
    const section = root.querySelector('section')!
    const trs = [...section.querySelectorAll('tr')] as HTMLElement[]
    const table = section.querySelector('table') as HTMLElement
    splitPage(section, Array.from({ length: 49 }, (_, k) => ({ el: table, row: trs[(k + 1) * 100], headerRows: 1 })))
    expect(root.querySelectorAll('section').length).toBe(50)
    expect(root.querySelectorAll(`tr:not([${REPEAT_ATTR}])`).length).toBe(5_001)
    expect(root.querySelectorAll(`tr[${REPEAT_ATTR}]`).length).toBe(49)
  }, 30_000)

  it('marks heading rows of tables nested far deeper than any real file without running out of stack', () => {
    type N = { type: string; isHeader?: boolean; className?: string; children: N[] }
    const top: N = { type: 'table', children: [] }
    let at = top
    for (let i = 0; i < 20_000; i++) {
      const inner: N = { type: 'table', children: [] }
      at.children.push({ type: 'row', isHeader: true, children: [inner] })
      at = inner
    }
    expect(() => markHeadingRows({ documentPart: { body: { children: [top] } } })).not.toThrow()
  })
})

describe('headingRowFlags and markHeadingRows: the rows Word repeats on each page', () => {
  const xml =
    '<w:tbl><w:tr><w:trPr><w:tblHeader/></w:trPr><w:tc><w:tcPr/><w:p/></w:tc></w:tr>' +
    '<w:tr><w:trPr><w:tblHeader w:val="0"/></w:trPr><w:tc><w:tbl><w:tr><w:trPr><w:tblHeader w:val="true"/></w:trPr><w:tc/></w:tr></w:tbl></w:tc></w:tr>' +
    '<w:tr><w:tc><w:p/></w:tc></w:tr></w:tbl>'

  it('reads <w:tblHeader/> as on, as Word does, and w:val="0" as off, nested tables in order', () => {
    expect(headingRowFlags(xml)).toEqual([true, false, true, false])
  })

  it('marks the parsed rows from the file’s flags, or from docx-preview’s when the rows do not line up', () => {
    const tree = () => {
      const inner = { type: 'row', isHeader: true, className: undefined as string | undefined, children: [] }
      const rows = [
        { type: 'row', isHeader: false, className: undefined as string | undefined, children: [] as unknown[] },
        { type: 'row', isHeader: false, className: undefined as string | undefined, children: [{ type: 'cell', children: [{ type: 'table', children: [inner] }] }] },
        { type: 'row', isHeader: false, className: undefined as string | undefined, children: [] },
      ]
      return { rows: [rows[0], rows[1], inner, rows[2]], parsed: { documentPart: { body: { children: [{ type: 'table', children: rows }] } } } }
    }
    const a = tree()
    markHeadingRows(a.parsed, xml)
    expect(a.rows.map((r) => Boolean(r.className))).toEqual([true, false, true, false])
    const b = tree()
    markHeadingRows(b.parsed, '<w:tbl><w:tr><w:tc/></w:tr></w:tbl>')
    expect(b.rows.map((r) => Boolean(r.className))).toEqual([false, false, true, false])
  })
})
