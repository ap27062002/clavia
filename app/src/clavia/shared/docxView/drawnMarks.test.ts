// @vitest-environment happy-dom
// The drawn pages finished from wordMarkup's marks (LB-506), on a tree shaped as docx-preview draws.
import { describe, expect, it } from 'vitest'
import { finishDrawnMarks, FORMAT_ATTR, ROW_ATTR } from './drawnMarks'
import type { PreparedDocx } from './prepareDocx'

const mark = (name: string) => `<span id="_lbx${name}"></span>`
const field = (kind: string, cached: string, format = '') => `${mark(`p-${kind}-${format}`)}<span>${cached}</span>${mark('q')}`
const footer = (inner: string, part = 0) => `<footer><p>${mark(`h${part}`)}<span>Page </span>${inner}</p></footer>`
const page = (article: string, foot = footer(field('PAGE', '2')), extra = '') => `<section class="docx"><article>${article}</article>${extra}${foot}</section>`

function draw(html: string, prepared: Partial<PreparedDocx> = {}) {
  const root = document.createElement('div')
  root.innerHTML = html
  finishDrawnMarks(root, { marked: true, buffer: new ArrayBuffer(0), documentXml: '', sections: [{}], formatMarks: [], partChanges: [], ...prepared }, 'docx')
  return root
}
const footers = (root: HTMLElement) => [...root.querySelectorAll('footer')].map((f) => f.textContent)

describe('finishDrawnMarks: page numbers', () => {
  it('does nothing to a file that was not prepared (drawn as it came)', () => {
    const root = document.createElement('div')
    root.innerHTML = page(`<p>${mark('s0')}one</p>`)
    finishDrawnMarks(root, { marked: false, buffer: new ArrayBuffer(0), documentXml: '', sections: [], formatMarks: [], partChanges: [] }, 'docx')
    expect(root.querySelector('footer')?.textContent).toBe('Page 2')
  })

  it('writes each page its own number where the footer had the saved one, and leaves no mark behind', () => {
    const root = draw(page(`<p>${mark('s0')}one</p>`) + page('<p>two</p>') + page('<p>three</p>'))
    expect(footers(root)).toEqual(['Page 1', 'Page 2', 'Page 3'])
    expect(root.querySelector('[id^="_lbx"]')).toBeNull()
  })

  it('restarts where a section begins, in the section’s format, and counts all pages for NUMPAGES', () => {
    const foot = footer(`${field('PAGE', '9')}<span> of </span>${field('NUMPAGES', '9')}`)
    const root = draw(page(`<p>${mark('s0')}cover</p>`, foot) + page(`<p>${mark('s1')}body</p>`, foot) + page('<p>more</p>', foot), {
      sections: [{ fmt: 'lowerRoman' }, { start: 1 }],
    })
    expect(footers(root)).toEqual(['Page i of 3', 'Page 1 of 3', 'Page 2 of 3'])
  })

  it('numbers the page after a section that began part way down as start + 1', () => {
    const root = draw(page(`<p>${mark('s0')}a</p><p>${mark('s1')}b</p>`) + page('<p>c</p>'), { sections: [{}, { start: 5 }] })
    expect(footers(root)).toEqual(['Page 5', 'Page 6'])
  })

  it('counts a section from the next page when its first paragraph was split there, leaving an empty stub', () => {
    const root = draw(page(`<p>${mark('s0')}a</p>`) + page(`<p>b</p><p>${mark('s1')}<span></span></p>`) + page('<p>c</p>'), { sections: [{}, { start: 1 }] })
    expect(footers(root)).toEqual(['Page 1', 'Page 2', 'Page 1'])
  })

  it('keeps a tracked change inside the field’s result', () => {
    const foot = footer(`${mark('p-PAGE-')}<span>1</span><ins>DRAFT</ins>${mark('q')}`)
    const root = draw(page(`<p>${mark('s0')}a</p>`, foot) + page('<p>b</p>', foot))
    expect(footers(root)).toEqual(['Page 1DRAFT', 'Page 2DRAFT'])
  })

  it('leaves the saved number when the end mark is missing', () => {
    const root = draw(page(`<p>${mark('s0')}a</p>`, footer(`${mark('p-PAGE-')}<span>7</span>`)) + page('<p>b</p>', footer(`${mark('p-PAGE-')}<span>7</span>`)))
    expect(footers(root)).toEqual(['Page 7', 'Page 7'])
  })
})

describe('finishDrawnMarks: footnotes, formatting, rows and header authors', () => {
  it('numbers footnote references on across pages and starts each page’s list there', () => {
    const ref = `${mark('n')}<span><sup>1</sup></span>`
    const root = draw(page(`<p>${mark('s0')}a${ref}b${ref}</p>`, '', '<ol><li>x</li><li>y</li></ol>') + page(`<p>c${ref}</p>`, '', '<ol><li>z</li></ol>'))
    expect([...root.querySelectorAll('article sup')].map((s) => s.textContent)).toEqual(['1', '2', '3'])
    expect([...root.querySelectorAll('section > ol')].map((o) => o.getAttribute('start'))).toEqual(['1', '3'])
  })

  it('starts a page’s list at its first note when a note carried on from the page before heads it', () => {
    const ref = `${mark('n')}<span><sup>1</sup></span>`
    const carried = '<li data-lbx-carried="">y</li>'
    const root = draw(page(`<p>${mark('s0')}a${ref}b${ref}</p>`, '', '<ol><li>x</li></ol>') + page(`<p>c${ref}</p>`, '', `<ol>${carried}</ol>`) + page('<p>d</p>', '', '<ol><li data-lbx-carried="">z</li></ol>'))
    expect([...root.querySelectorAll('article sup')].map((s) => s.textContent)).toEqual(['1', '2', '3'])
    expect([...root.querySelectorAll('section > ol')].map((o) => o.getAttribute('start'))).toEqual(['1', '2', '3'])
  })

  it('numbers each note as its reference after a cut, a note carried on keeping its own page’s number (restart each page)', () => {
    // zz-fnrestart: after a cut, page 2's references read 1 to 6 and its notes 7 to 12
    const ref = `${mark('n')}<span><sup>9</sup></span>`
    const note = (text: string, carried = false) => `<li${carried ? ' data-lbx-carried=""' : ''}><p><span data-lbx-note-number="">9</span> ${text}</p></li>`
    const root = draw(page(`<p>${mark('s0')}a${ref}b${ref}</p>`, '', `<ol>${note('x')}</ol>`) + page(`<p>c${ref}</p>`, '', `<ol>${note('y', true)}${note('z')}</ol>`), {
      footnotes: { format: 'decimal', start: 1, restartEachPage: true },
    })
    expect([...root.querySelectorAll('article sup')].map((s) => s.textContent)).toEqual(['1', '2', '1'])
    expect([...root.querySelectorAll('li')].map((li) => li.textContent)).toEqual(['1 x', '2 y', '1 z'])
    // numbered on through the file: the same notes read 1, 2, 3
    const on = draw(page(`<p>${mark('s0')}a${ref}b${ref}</p>`, '', `<ol>${note('x')}</ol>`) + page(`<p>c${ref}</p>`, '', `<ol>${note('y', true)}${note('z')}</ol>`))
    expect([...on.querySelectorAll('li')].map((li) => li.textContent)).toEqual(['1 x', '2 y', '3 z'])
  })

  it('marks a run, a paragraph and rows with who and when, by data attribute, never a class', () => {
    const who = { author: 'Priya Shah', date: '2026-11-10T09:15:00Z' }
    const root = draw(
      page(`<p>${mark('s0')}${mark('f0')}<span>bold</span>${mark('f1')}<span>   </span></p><p>${mark('f2')}moved left</p><table><tr><td><p>${mark('f3')}new</p></td></tr><tr><td><p>${mark('f4')}old</p></td></tr></table>`, ''),
      {
        formatMarks: [
          { kind: 'run', ...who },
          { kind: 'run', ...who },
          { kind: 'paragraph', ...who },
          { kind: 'row-ins', ...who },
          { kind: 'row-del', author: '' },
        ],
      },
    )
    const runs = root.querySelectorAll(`[${FORMAT_ATTR}=run]`)
    expect(runs.length).toBe(1) // a run of spaces has nothing to underline
    expect(runs[0].textContent).toBe('bold')
    expect(runs[0].getAttribute('title')).toMatch(/^Formatted by Priya Shah on /)
    expect(runs[0].getAttribute('class')).toBeNull()
    expect(root.querySelector(`p[${FORMAT_ATTR}=paragraph]`)?.getAttribute('title')).toMatch(/^Paragraph formatted by Priya Shah/)
    const rows = [...root.querySelectorAll('tr')]
    expect(rows.map((r) => r.getAttribute(ROW_ATTR))).toEqual(['ins', 'del'])
    expect(rows[1].title).toBe('Row deleted by an unknown author')
  })

  it('finds the run after a footnote mark and a format mark placed at the same spot', () => {
    const root = draw(page(`<p>${mark('s0')}${mark('n')}${mark('f0')}<span>Term<sup>1</sup></span></p>`, ''), { formatMarks: [{ kind: 'run', author: 'Ben' }] })
    const run = root.querySelector(`[${FORMAT_ATTR}=run]`)
    expect(run?.textContent).toBe('Term1')
    expect(run?.getAttribute('title')).toBe('Formatted by Ben')
  })

  it('puts each header or footer change’s author on hover, from its own part', () => {
    const foot = `<footer><p>${mark('h1')}<span>Page</span><ins>DRAFT</ins></p></footer>`
    const root = draw(page(`<p>${mark('s0')}a</p>`, foot), { partChanges: [[], [{ kind: 'ins', author: 'Clavia' }]] })
    expect(root.querySelector('footer ins')?.getAttribute('title')).toBe('Inserted by Clavia')
  })
})
