// @vitest-environment happy-dom
// LB-905 round 5: a Word file is drawn whole into one container, a page as its running head,
// its body, its footnotes and its running foot (docx-preview: section.docx > header, article,
// ol, footer). The highlight must find a passage through a footnote mark, words left out at an
// ellipsis, and a page break with the foot, the footnotes and the next head between its parts,
// and never mark inside them unless the passage is itself there.
import { beforeAll, describe, expect, it } from 'vitest'
import { applyHighlightToContainer } from './textHighlight'

function page(head: string, body: string[], notes: string[], foot: string): string {
  return `<section class="docx"><header><p><span>${head}</span></p></header><article>${body.map((b) => `<p>${b}</p>`).join('')}</article><ol>${notes.map((n) => `<li><p><span>${n}</span></p></li>`).join('')}</ol><footer><p><span>${foot}</span></p></footer></section>`
}

let host: HTMLElement
const marks = () => [...host.querySelectorAll('mark.fv-hl')]
const marked = () => marks().map((m) => m.textContent).join('')
const inChrome = () => marks().some((m) => m.closest('header, footer, section.docx > ol'))

beforeAll(() => {
  ;(Element.prototype as unknown as { scrollIntoView: () => void }).scrollIntoView = () => {}
})

describe('a Word file drawn page by page', () => {
  const draw = () => {
    host = document.createElement('div')
    host.innerHTML =
      page(
        'Glenmore / Baltic - Strictly Confidential',
        [
          '<span>9. The Supplier grants the exclusive right to sell the Products in Lithuania, Latvia and Estonia</span><sup><span>2</span></sup><span> for an initial term of three (3) years.</span>',
          '<span>11. Either party may terminate this Agreement if the other commits a material breach and fails to remedy it within forty-five (45) days after</span>',
        ],
        ['The Territory may be extended to Finland by written agreement.'],
        'Distribution Agreement v4 - Page',
      ) +
      page('Glenmore / Baltic - Strictly Confidential', ['<span> receiving written notice requiring it to do so.</span>'], [], 'Distribution Agreement v4 - Page')
    document.body.replaceChildren(host)
  }

  it('a saved passage with the footnote mark glued to a word ("Estonia1") is found and marked through the mark', () => {
    draw()
    expect(applyHighlightToContainer(host, 'The Supplier grants the exclusive right to sell the Products in Lithuania, Latvia and Estonia1 for an initial term of three (3) years.', { loose: true })).toBe(true)
    expect(marked()).toContain('Estonia2 for an initial term')
    expect(inChrome()).toBe(false)
  })

  it('a passage over a page break is marked in both bodies, never in the foot, the footnotes or the next head', () => {
    draw()
    expect(applyHighlightToContainer(host, 'Either party may terminate this Agreement if the other commits a material breach and fails to remedy it within forty-five (45) days after receiving written notice requiring it to do so.', { loose: true })).toBe(true)
    expect(marks()).toHaveLength(2)
    expect(inChrome()).toBe(false)
  })

  it('words left out at an ellipsis: marked from the first words to the last, through the page break, in the bodies only', () => {
    draw()
    expect(applyHighlightToContainer(host, 'Either party may terminate this Agreement … requiring it to do so.', { loose: true })).toBe(true)
    expect(inChrome()).toBe(false)
    expect(marked()).toContain('requiring it to do so.')
  })

  it('a passage that is itself a footnote or a running head is still found', () => {
    draw()
    expect(applyHighlightToContainer(host, 'The Territory may be extended to Finland by written agreement.', { loose: true })).toBe(true)
    expect(marks()[0]!.closest('ol')).not.toBeNull()
  })

  it('without loose (a PDF page text layer), only an exact match marks', () => {
    draw()
    expect(applyHighlightToContainer(host, 'Lithuania, Latvia and Estonia1 for an initial term', {})).toBe(false)
  })
})
