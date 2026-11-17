// @vitest-environment happy-dom
// The loop3 bug hunt's drawn-page steps (2026-11-17), on trees shaped as docx-preview draws them:
// a column break, a right-to-left table's cells, a display equation, a page border, line numbers'
// lines. Where the numbers go needs a real layout: checked in a browser (the crafted n07 and the
// reviewer's r04 files); their counting is in wordFeatures.test.ts.
import { describe, expect, it, vi } from 'vitest'
import { rtlTableCss } from './bidiLayout'
import { breakAtColumnMarks, COLUMN_MARK, markColumnBreaks, settleColumnBreaks } from './columnBreaks'
import { alignDisplayMath } from './displayMath'
import { drawLineNumbers, LINE_NUMBERS_ATTR, linesOf, NO_LINE_NUMBERS_MARK } from './lineNumbers'
import { borderBox, drawPageBorders, drawSectionBorders, PAGE_BORDER_ATTR, readSectionDecor } from './sectionDecor'
import { SPLIT_CONTINUATION_CLASS } from './splitContinuations'

const tree = (html: string) => {
  const root = document.createElement('div')
  root.innerHTML = html
  return root
}

describe('a column break (w:br w:type="column") starts the next column', () => {
  const brk = () => ({ type: 'break', break: 'column' })
  const para = (...children: object[]) => ({ type: 'paragraph', children: [{ type: 'run', children }] })

  it('becomes a mark in a section of columns, a page break in a section of one, and stays out in a table', () => {
    const inOne = para({ type: 'text', text: 'a' }, brk())
    const closing = { ...para(), sectionProps: { columns: { numberOfColumns: 1 } } }
    const inTwo = para(brk(), { type: 'break', break: 'textWrapping' })
    const table = { type: 'table', children: [{ type: 'row', children: [{ type: 'cell', children: [para(brk())] }] }] }
    const parsed = { documentPart: { body: { type: 'body', props: { columns: { numberOfColumns: 2 } }, children: [inOne, closing, inTwo, table] } } }
    expect(markColumnBreaks(parsed)).toEqual({ marks: 1, pages: 1 })
    expect(inOne.children[0].children[1]).toEqual({ type: 'break', break: 'page' })
    expect(inTwo.children[0].children[0]).toEqual({ type: 'bookmarkStart', name: `${COLUMN_MARK}0` })
    expect(inTwo.children[0].children[1]).toEqual({ type: 'break', break: 'textWrapping' })
    expect(table.children[0].children[0].children[0].children[0].children[0]).toEqual(brk())
  })

  it('cuts its paragraph at the mark: the words after it open the next column, one paragraph still', () => {
    const root = tree(
      `<section class="docx"><article style="column-count: 2"><p class="docx_Normal" style="text-indent: 18pt;"><span>COLA-1 ends.</span><span><span id="${COLUMN_MARK}0"></span>COLA-2 starts</span><span> here.</span></p></article></section>`,
    )
    expect(breakAtColumnMarks(root)).toBe(1)
    const [first, rest] = root.querySelectorAll('p')
    expect(first.textContent).toBe('COLA-1 ends.')
    expect(rest.textContent).toBe('COLA-2 starts here.')
    expect(rest.style.breakBefore).toBe('column')
    expect(rest.classList.contains(SPLIT_CONTINUATION_CLASS)).toBe(true)
    expect(rest.classList.contains('docx_Normal')).toBe(true)
    expect(root.querySelector(`[id^="${COLUMN_MARK}"]`)).toBeNull()
  })

  it('starts the next page, never a column past the right edge, after a break in the last column', () => {
    const p = (k: number, text: string) => `<p><span>${text}</span>${k >= 0 ? `<span id="${COLUMN_MARK}${k}"></span>` : ''}</p>`
    const root = tree(
      `<section class="docx" style="width: 595pt"><header><p>HEAD</p></header><article style="column-count: 2">${p(0, 'EN-0')}${p(1, 'AR-0')}${p(2, 'EN-1')}${p(-1, 'AR-1')}</article><footer><p>FOOT</p></footer></section>`,
    )
    expect(breakAtColumnMarks(root)).toBe(3)
    const pages = [...root.querySelectorAll<HTMLElement>('section')]
    expect(pages).toHaveLength(2)
    expect(pages.map((page) => [...page.children].map((c) => c.tagName))).toEqual([
      ['HEADER', 'ARTICLE', 'FOOTER'],
      ['HEADER', 'ARTICLE', 'FOOTER'],
    ])
    // two columns take one break each page; the second break opens page 2
    const breaks = (page: HTMLElement) => [...page.querySelectorAll<HTMLElement>('article > p')].map((x) => x.style.breakBefore)
    expect(breaks(pages[0]).filter(Boolean)).toEqual(['column'])
    expect(pages[1].querySelector('article')!.style.columnCount).toBe('2')
    expect(breaks(pages[1]).filter(Boolean)).toEqual(['column'])
    expect(pages[1].textContent).toBe('HEADEN-1AR-1FOOT')
  })
})

describe('column breaks are kept only where the laid-out columns fit the page', () => {
  const page = (body: string) =>
    `<section class="docx" style="min-height: 841.9pt; padding: 72pt"><article style="column-count: 2">${body}</article><ol><li>NOTE-1</li><li>NOTE-2</li></ol></section>`
  const marked = (k: number, text: string, note = '') => `<p><span>${text}</span>${note}<span id="${COLUMN_MARK}${k}"></span></p>`
  const html = page(marked(0, 'EN-0', '<span id="_lbxn"></span><sup>1</sup>') + marked(1, 'AR-0') + '<p><span>EN-1</span><span id="_lbxn"></span><sup>2</sup></p>')
  // a stand-in layout: every column block `height` px tall
  const layout = (height: number) => async (laid: string) => {
    const doc = document.implementation.createHTMLDocument()
    doc.body.innerHTML = laid
    for (const a of doc.querySelectorAll<HTMLElement>('article')) a.getBoundingClientRect = () => ({ height }) as DOMRect
    return { doc, close: () => undefined }
  }

  it('keeps them when each page’s columns fit, moving a new page’s footnotes with their references', async () => {
    const root = tree(html)
    expect(await settleColumnBreaks(root, 'docx', layout(500))).toBe('drawn')
    const pages = [...root.querySelectorAll('section')]
    expect(pages).toHaveLength(2)
    expect(pages.map((p) => p.querySelector('ol')?.textContent)).toEqual(['NOTE-1', 'NOTE-2'])
    expect(root.querySelector('[data-lbx-column-page]')).toBeNull()
  })

  it('draws the file as before, its breaks left out, when the words between two breaks overrun a column', async () => {
    const root = tree(html)
    // the room is 841.9 - 144 = 697.9pt, 930px: a column block of 1400px is twice the paper
    expect(await settleColumnBreaks(root, 'docx', layout(1400))).toBe('left out')
    expect(root.querySelectorAll('section')).toHaveLength(1)
    expect(root.querySelector('[style*="break-before"]')).toBeNull()
    expect(root.querySelector(`[id^="${COLUMN_MARK}"]`)).toBeNull()
    expect(root.textContent).toBe('EN-01AR-0EN-12NOTE-1NOTE-2')
  })
})

describe('a right-to-left table keeps its cells’ words in their own direction', () => {
  it('matches the cells of a table drawn right to left, and no other', () => {
    const root = tree(
      '<div class="docx"><table style="direction: rtl;"><tbody><tr><td id="a"><table><tbody><tr><td id="b"></td></tr></tbody></table></td></tr></tbody></table><table><tbody><tr><td id="c"></td></tr></tbody></table></div>',
    )
    const css = rtlTableCss('docx')
    expect(css.endsWith('{direction:ltr}')).toBe(true)
    expect([...root.querySelectorAll(css.slice(0, css.indexOf('{')))].map((td) => td.id)).toEqual(['a'])
  })
})

describe('a display equation is drawn on its own line at its alignment', () => {
  const page = (n: number) => `<article>${'<p><span><math><mi>x</mi></math></span></p>'.repeat(n)}<p><span>words</span><math><mi>y</mi></math></p></article>`

  it('sets each one as the file says; inline equations and words are left as they are', () => {
    const root = tree(page(2))
    expect(alignDisplayMath(root, ['center', 'left'])).toBe(2)
    const spans = [...root.querySelectorAll<HTMLElement>('p > span')]
    expect(spans.map((s) => [s.style.display, s.style.textAlign])).toEqual([['block', 'center'], ['block', 'left'], ['', '']])
  })

  it('finds one inside a tracked insertion, a link or a table cell, keeping each one’s m:jc', () => {
    const root = tree(
      '<article><p><ins><span><math><mi>a</mi></math></span></ins></p><p><a href="#x"><span><math><mi>b</mi></math></span></a></p>' +
        '<table><tbody><tr><td><p><span><math><mi>c</mi></math></span></p></td></tr></tbody></table><p><ins><math><mi>inline</mi></math></ins></p></article>',
    )
    expect(alignDisplayMath(root, ['left', 'right', 'center'])).toBe(3)
    expect([...root.querySelectorAll('math')].map((m) => (m.parentElement as HTMLElement).style.textAlign)).toEqual(['left', 'right', 'center', ''])
  })

  it('centres them all when the drawn count is not the file’s', () => {
    const root = tree(page(2))
    alignDisplayMath(root, ['right'])
    expect([...root.querySelectorAll<HTMLElement>('p > span')].slice(0, 2).map((s) => s.style.textAlign)).toEqual(['center', 'center'])
  })
})

describe('a section’s page border is drawn on each of its pages', () => {
  const decor = readSectionDecor(
    '<w:body><w:p><w:pPr><w:sectPr><w:pgBorders w:offsetFrom="page" w:display="notFirstPage"><w:top w:val="single" w:sz="8" w:space="24"/></w:pgBorders></w:sectPr></w:pPr></w:p><w:sectPr/></w:body>',
  )

  it('as a box from the page edge, on the pages its display asks for, and none on a section without', () => {
    const root = tree('<section class="docx" style="padding: 72pt"></section>'.repeat(3))
    const pages = [...root.querySelectorAll<HTMLElement>('section')]
    expect(drawPageBorders(pages, decor, [0, 0, 1], [true, false, true])).toBe(1)
    const boxes = pages.map((p) => p.querySelector<HTMLElement>(`[${PAGE_BORDER_ATTR}]`))
    expect(boxes[0]).toBeNull()
    expect(boxes[2]).toBeNull()
    expect(boxes[1]!.style.top).toBe('24pt')
    expect(boxes[1]!.style.position).toBe('absolute')
    expect(boxes[1]!.style.borderTop).toBe('1pt solid #000')
  })
})

describe('the page border goes by each page’s section', () => {
  it('draws section 0’s box on its pages and none on a section without, read from the section marks', () => {
    const decor = readSectionDecor(
      '<w:body><w:p><w:pPr><w:sectPr><w:pgBorders w:offsetFrom="page"><w:top w:val="single" w:sz="8" w:space="24"/></w:pgBorders></w:sectPr></w:pPr></w:p><w:sectPr/></w:body>',
    )
    const page = (mark: string) => `<section class="docx" style="padding: 72pt"><article><p>${mark}<span>x</span></p></article></section>`
    const root = tree(page('<span id="_lbxs0"></span>') + page('') + page('<span id="_lbxs1"></span>'))
    expect(drawSectionBorders(root, decor, 'docx')).toBe(2)
    expect([...root.querySelectorAll('section')].map((s) => Boolean(s.querySelector(`[${PAGE_BORDER_ATTR}]`)))).toEqual([true, true, false])
  })

  it('goes round the header and the footer when it is measured from the text', () => {
    const [{ borders }] = readSectionDecor(
      '<w:body><w:sectPr><w:pgMar w:top="1440" w:bottom="1440" w:header="708" w:footer="708"/><w:pgBorders><w:top w:val="single" w:sz="8" w:space="4"/><w:bottom w:val="single" w:sz="8" w:space="4"/></w:pgBorders></w:sectPr></w:body>',
    )
    // the header starts 35.4pt from the top: the line is 4pt above it, 1pt thick
    expect(borderBox(borders!, { top: 72, left: 72, bottom: 72, right: 72 })).toMatchObject({ top: '30.4pt', bottom: '30.4pt' })
    const [{ borders: inside }] = readSectionDecor(
      '<w:body><w:sectPr><w:pgMar w:top="1440" w:bottom="1440" w:header="708" w:footer="708"/><w:pgBorders><w:top w:val="single" w:sz="8" w:space="4"/></w:pgBorders></w:sectPr></w:body>',
      '<w:settings><w:bordersDoNotSurroundHeader/><w:bordersDoNotSurroundFooter/></w:settings>',
    )
    expect(borderBox(inside!, { top: 72, left: 72, bottom: 72, right: 72 }).top).toBe('67pt')
  })
})

describe('line numbers', () => {
  it('group a paragraph’s text boxes into lines, leaving a text box’s words out', () => {
    const root = tree('<p><span>one</span><span>two</span><svg><foreignObject><p>boxed</p></foreignObject></svg></p>')
    document.body.appendChild(root)
    const rect = (top: number, left: number) => ({ top, bottom: top + 16, left, right: left + 20, width: 20, height: 16 }) as DOMRect
    const boxes: Record<string, DOMRect[]> = { one: [rect(0, 0), rect(17, 0)], two: [rect(18, 30)], boxed: [rect(100, 0)] }
    const spy = vi.spyOn(Range.prototype, 'getClientRects').mockImplementation(function (this: Range) {
      return (boxes[this.startContainer.textContent ?? ''] ?? []) as unknown as DOMRectList
    })
    expect(linesOf(root.querySelector('p')!).map((line) => line.top)).toEqual([0, 17])
    spy.mockRestore()
    root.remove()
  })

  it('draw nothing and leave no mark for a file whose sections number no lines', async () => {
    const root = tree(`<section class="docx"><article><p><span id="${NO_LINE_NUMBERS_MARK}0"></span>x</p></article></section>`)
    expect(await drawLineNumbers(root, [{}], { className: 'docx', css: '', csp: '' })).toBe(0)
    expect(root.querySelector(`[id^="${NO_LINE_NUMBERS_MARK}"]`)).toBeNull()
    expect(root.querySelector(`[${LINE_NUMBERS_ATTR}]`)).toBeNull()
  })
})
