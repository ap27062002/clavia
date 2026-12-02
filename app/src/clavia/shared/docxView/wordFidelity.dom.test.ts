// @vitest-environment happy-dom
// The drawn-page steps of wordFidelity.ts, on trees shaped as docx-preview draws them.
import { describe, expect, it } from 'vitest'
import { floorAtLeastLineHeights } from './atLeastSpacing'
import { dropEmptyPages } from './leadingBreaks'
import { fillNoteMarks, FOOTNOTE_MARK } from './noteMarks'
import { numberFontsFromRuns } from './numberFonts'
import { layoutTabs, tabCss, type TabPlan } from './tabStops'

const tree = (html: string) => {
  const root = document.createElement('div')
  root.innerHTML = html
  return root
}
const plan = (p: Partial<TabPlan>): TabPlan => ({ align: 'left', at: 0, unit: 'pt', leader: 'none', before: 0, after: 0, start: 0, ...p })

describe('tabs drawn at their stops', () => {
  it('draws a contents line as title, dot leader and page number ending at the stop', () => {
    const root = tree(
      '<section class="docx"><article><p class="docx_toc1"><a href="#_Toc1"><span>2.</span><span><span class="lbx-tab lbx-tab-0">\u2003</span></span>' +
        '<span>Commencement</span><span><span class="lbx-tab lbx-tab-1">\u2003</span></span><span>3</span></a></p></article></section>',
    )
    layoutTabs(root, [plan({ at: 35.45, before: 2, after: 13 }), plan({ align: 'right', at: 382.75, leader: 'dot', before: 12, after: 1 })])
    const p = root.querySelector('p')!
    expect(p.classList.contains('lbx-tabrow')).toBe(true)
    expect(p.style.maxWidth).toBe('min(382.75pt, 100%)')
    expect([...p.children].map((c) => c.className)).toEqual(['lbx-tabhead', 'lbx-tab lbx-tab-1 lbx-leader-dot', 'lbx-tabtail'])
    expect(p.querySelector('.lbx-tabtail')!.textContent).toBe('3')
    // the number is held to the first stop, inside the title
    const label = p.querySelector<HTMLElement>('.lbx-tabhead .lbx-tabseg')!
    expect(label.textContent).toBe('2.')
    expect(label.style.minWidth).toBe('35.45pt')
    // the words and the link stay; no em space is left
    expect(p.textContent).toBe('2.\u2003Commencement\u20033')
    expect(p.querySelectorAll('a[href="#_Toc1"]').length).toBeGreaterThan(0)
  })

  it('holds "(a)" to the hanging indent, so the words start at the indent', () => {
    const root = tree('<p style="margin-inline-start: 36pt; text-indent: -36pt"><span>(a)</span><span class="lbx-tab lbx-tab-0">\u2003</span><span>all national standards</span></p>')
    layoutTabs(root, [plan({ at: 0, start: -36, before: 3, after: 22 })])
    const label = root.querySelector<HTMLElement>('.lbx-tabseg')!
    expect(label.textContent).toBe('(a)')
    expect(label.style.minWidth).toBe('36.00pt')
  })

  it('places a header’s words at a centred stop on a short line', () => {
    const root = tree('<header><p><span>Crown Copyright 2025</span><span class="lbx-tab lbx-tab-0"></span><span>[Subject to Contract]</span></p></header>')
    layoutTabs(root, [plan({ align: 'center', at: 50, unit: '%', before: 20, after: 21 })])
    const seg = root.querySelector<HTMLElement>('.lbx-tababs')!
    expect(seg.textContent).toBe('[Subject to Contract]')
    expect(seg.style.left).toBe('50.00%')
    expect(seg.style.transform).toBe('translateX(-50%)')
    expect(root.querySelector('p')!.style.position).toBe('relative')
  })

  it('keeps a line that starts with a tab one line high with a CSS strut, no character to copy', () => {
    const root = tree('<header><p><span class="lbx-tab lbx-tab-0"></span><span>The Short Form Contract</span></p></header>')
    layoutTabs(root, [plan({ align: 'center', at: 50, unit: '%', before: 0, after: 23 })])
    const p = root.querySelector('p')!
    expect(p.querySelector('.lbx-strut')).not.toBeNull()
    expect(p.textContent).not.toContain('\u200b')
    expect(p.textContent).toBe('The Short Form Contract')
  })

  it('leaves a tab with no plan as docx-preview drew it', () => {
    const root = tree('<p><span>a</span><span class="lbx-tab lbx-tab-9">\u2003</span><span>b</span></p>')
    layoutTabs(root, [plan({})])
    expect(root.querySelector('p')!.textContent).toBe('a\u2003b')
  })
})

describe('the rest of the drawn page', () => {
  it('turns "at least" line heights into floors in sheets and inline styles', () => {
    const root = tree('<style>p.x { line-height: calc(100% + 13pt); }</style><p style="line-height: calc(100% + 12pt)">a</p>')
    floorAtLeastLineHeights(root)
    expect(root.querySelector('style')!.textContent).toBe('p.x { line-height: max(1.15em, 13pt); }')
    expect(root.querySelector('p')!.getAttribute('style')).toBe('line-height: max(1.15em, 12pt)')
  })

  it('turns an inline "at least" height into a floor once the engine has written it back in px', () => {
    // docx-preview sets the property; a browser stores `calc(100% + 15.6pt)` as `calc(100% + 20.8px)`
    const root = tree('<p style="line-height: calc(100% + 20.8px); margin-top: 6pt">a</p><p style="line-height:calc(20.8px + 100%)">b</p>')
    floorAtLeastLineHeights(root)
    const [first, second] = root.querySelectorAll('p')
    expect(first.getAttribute('style')).toBe('line-height: max(1.15em, 20.8px); margin-top: 6pt')
    expect(second.getAttribute('style')).toBe('line-height:max(1.15em, 20.8px)')
  })

  it('drops a page drawn with nothing in it, and keeps a blank page the file asks for', () => {
    // t-land-plain: the landscape section broke the page after it twice, leaving an empty landscape page
    const root = tree(
      '<div class="docx-wrapper"><section class="docx"><article><p>a</p></article></section>' +
        '<section class="docx"><header><p>H</p></header><article></article><footer><p>F</p></footer></section>' +
        '<section class="docx"><article><p></p></article></section><section class="docx"><article><p>b</p></article></section></div>',
    )
    expect(dropEmptyPages(root, 'docx')).toBe(1)
    expect([...root.querySelectorAll('section')].map((s) => s.querySelector('article')!.innerHTML)).toEqual(['<p>a</p>', '<p></p>', '<p>b</p>'])
  })

  it('fills each note’s own mark with its number and hides the list’s numbers', () => {
    const root = tree(`<section class="docx"><article></article><ol start="5"><li><p><sup>[${FOOTNOTE_MARK}]</sup> Cluster</p></li><li><p><sup>[${FOOTNOTE_MARK}]</sup> Standard</p></li></ol></section>`)
    fillNoteMarks(root, 'docx', { format: 'decimal', start: 1, restartEachPage: false })
    expect([...root.querySelectorAll('li')].map((li) => li.textContent)).toEqual(['[5] Cluster', '[6] Standard'])
    expect(root.querySelector('ol')!.classList.contains('lbx-notes')).toBe(true)
    // each number in a box of its own, to be numbered again once the pages are cut
    expect([...root.querySelectorAll('[data-lbx-note-number]')].map((b) => b.textContent)).toEqual(['5', '6'])
  })

  it('gives a numbered paragraph its first words’ font and size, for its number', () => {
    const root = tree('<section class="docx"><article><p class="docx_listparagraph docx-num-4-0"><span style="font-family: Arial; font-size: 12pt">Where the Grant</span></p><p class="docx_x"><span style="font-family: Arial">x</span></p></article></section>')
    numberFontsFromRuns(root, 'docx')
    const [numbered, plain] = root.querySelectorAll('p')
    expect(numbered.style.fontFamily).toBe('Arial')
    expect(numbered.style.fontSize).toBe('12pt')
    expect(plain.style.fontFamily).toBe('')
  })
})

describe('laying out tabs takes time in proportion to the tabs', () => {
  const many = (paragraphs: number, tabs: number) => {
    const p = `<p>${Array.from({ length: tabs }, (_, i) => `<span>(${i})</span><span class="lbx-tab lbx-tab-${i}"> </span>`).join('')}<span>end</span></p>`
    return tree(`<section class="docx"><article>${p.repeat(paragraphs)}</article></section>`)
  }
  const plans = Array.from({ length: 20 }, (_, i) => plan({ at: 30 * (i + 1), start: 0, before: 3, after: 3 }))
  const time = (root: HTMLElement) => {
    const t0 = performance.now()
    layoutTabs(root, plans)
    return performance.now() - t0
  }

  // three trees cost ~4.6s on an idle machine and the 5s default cuts them off on a loaded one; the ratio is the check
  it('four times the tabs take about four times as long, not sixteen (no live range per tab)', { timeout: 30000 }, () => {
    time(many(50, 20))
    const small = time(many(500, 20))
    const big = time(many(2000, 20))
    expect(big / small).toBeLessThan(6)
  }, 30000)
})

describe('a contents line whose number is right-aligned at a near stop', () => {
  it('draws the title straight after the number and the page number at the right stop (Mainstream FA)', () => {
    const root = tree('<p class="docx_toc1"><span>1.</span><span class="lbx-tab lbx-tab-0"> </span><span>ESTABLISHING THE ACADEMY</span><span class="lbx-tab lbx-tab-1"> </span><span>8</span></p>')
    layoutTabs(root, [plan({ align: 'right', at: 24, before: 2, after: 25 }), plan({ align: 'right', at: 453.6, before: 24, after: 1 })])
    const p = root.querySelector('p')!
    expect(p.classList.contains('lbx-tabrow')).toBe(true)
    expect(p.querySelector('.lbx-tabtail')!.textContent).toBe('8')
    expect(p.querySelector('.lbx-tab-0')!.classList.contains('lbx-tab-gone')).toBe(true)
  })
})

// loop2 bug hunt (NIH CRADA, "IC estimates that<tab><tab> person-years of effort …"): the words after
// the last tab were placed in a box that never wrapped, so they ran off the page's right edge, and
// the underlined tabs drew no line
describe('words after a left stop on a placed line wrap as Word wraps them', () => {
  const words = ' person-years of effort per year will be required to complete the CRADA research.  '
  const nih = () =>
    tree(
      '<section class="docx"><article><p><span>IC</span><span> estimates that </span>' +
        '<span style="text-decoration: underline"><span class="lbx-tab lbx-tab-0">\u2003</span></span>' +
        '<span style="text-decoration: underline"><span class="lbx-tab lbx-tab-1">\u2003</span></span>' +
        `<span>${words}</span></p></article></section>`,
    )
  const plans = [plan({ align: 'center', at: 234, before: 18, after: words.length }), plan({ at: 252, before: 0, after: words.length })]

  it('keeps the words after the last stop in the paragraph’s flow, the first line starting at the stop', () => {
    const root = nih()
    layoutTabs(root, plans)
    const p = root.querySelector('p')!
    expect(p.getAttribute('style')).toContain('text-indent:min(252.00pt, 100%)')
    const flow = p.querySelector<HTMLElement>('.lbx-tabflow')!
    expect(flow.textContent).toBe(words)
    expect(flow.closest('.lbx-tababs, .lbx-tablead')).toBeNull()
    // the words before the first stop stay at the line's start, out of the flow
    const lead = p.querySelector<HTMLElement>('.lbx-tablead')!
    expect(lead.textContent).toBe('IC estimates that ')
    expect(lead.style.left).toMatch(/^0(\.00)?pt$/)
    expect(lead.getAttribute('style')).toContain('width:min(252.00pt, 100%)')
    // nothing is lost or added to the text
    expect(p.textContent).toBe(`IC estimates that \u2003\u2003${words}`)
  })

  it('draws the underline of underlined tabs from the words before to the stop', () => {
    const root = nih()
    layoutTabs(root, plans)
    expect(root.querySelector('.lbx-tablead .lbx-tabfill')).not.toBeNull()
    const plain = tree(`<p><span>IC estimates that </span><span class="lbx-tab lbx-tab-0">\u2003</span><span class="lbx-tab lbx-tab-1">\u2003</span><span>${words}</span></p>`)
    layoutTabs(plain, plans)
    expect(plain.querySelector('.lbx-tabfill')).toBeNull()
  })

  // review of #623 (case 19): a last stop past the text's right edge pushed the flowing words to the
  // second line, under words placed at a stop between, which sat on that line too
  it('holds a stop past the text’s edge at the edge, and the words between on the first line', () => {
    const root = tree(
      '<p><span>Name</span><span class="lbx-tab lbx-tab-0">\u2003</span><span>Middle words</span>' +
        `<span class="lbx-tab lbx-tab-1">\u2003</span><span>${words}</span></p>`,
    )
    layoutTabs(root, [plan({ align: 'center', at: 220, before: 4, after: 12 + words.length }), plan({ at: 600, before: 12, after: words.length })])
    const p = root.querySelector('p')!
    expect(p.getAttribute('style')).toContain('text-indent:min(600.00pt, 100%)')
    const mid = p.querySelector<HTMLElement>('.lbx-tababs')!
    expect(mid.textContent).toBe('Middle words')
    expect(mid.getAttribute('style')).toContain('top:0')
    expect(p.querySelector('.lbx-tablead')!.getAttribute('style')).toContain('width:min(600.00pt, 100%)')
  })

  it('no rule holds the flowing words to one line', () => {
    const css = tabCss('docx')
    expect(css).not.toMatch(/lbx-tabflow[^{]*\{[^}]*white-space:\s*(pre|nowrap)\b/)
    expect(css).toMatch(/\.lbx-tabfill\{[^}]*border-bottom/)
  })

  it('leaves a numbered paragraph’s line as it was placed: its number is drawn before its words', () => {
    const root = tree(`<p class="docx-num-3-0"><span>IC</span><span class="lbx-tab lbx-tab-0">\u2003</span><span class="lbx-tab lbx-tab-1">\u2003</span><span>${words}</span></p>`)
    layoutTabs(root, plans)
    expect(root.querySelector('p')!.getAttribute('style') ?? '').not.toContain('text-indent')
    expect(root.querySelector('.lbx-tabflow')).toBeNull()
  })
})
