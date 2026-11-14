import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { trackedSpans, trackedTitle } from './redlineMarks'
import { TrackedLine } from './TrackedLine'

const html = (v: string) => renderToStaticMarkup(createElement(TrackedLine, { v }))

// A version's stored text is the live doc's markdown, which keeps a tracked change as
// `<ins|del data-by data-name data-at data-kind>`. With no Word file to draw, the pane shows that
// text, and the changes are always shown (2026-11-12: "we will be keeping the tracking on").
describe('trackedSpans', () => {
  it('reads the inserted and deleted words with who made them and when', () => {
    expect(
      trackedSpans('The term is <del data-by="42" data-name="Priya" data-at="1700000000000" data-kind="person">one year</del><ins data-name="Clavia" data-kind="clavia">two years</ins>.'),
    ).toEqual([
      { k: 'eq', s: 'The term is ' },
      { k: 'del', s: 'one year', who: { by: '42', name: 'Priya', at: '1700000000000', kind: 'person' } },
      { k: 'ins', s: 'two years', who: { name: 'Clavia', kind: 'clavia' } },
      { k: 'eq', s: '.' },
    ])
  })

  it('decodes an escaped name, and drops an attribute of the wrong shape', () => {
    expect(trackedSpans('<ins data-name="A &amp; B &quot;C&quot;" data-at="soon" data-kind="robot">x</ins>')).toEqual([
      { k: 'ins', s: 'x', who: { name: 'A & B "C"' } },
    ])
  })

  it('keeps every other tag as words', () => {
    expect(trackedSpans('<b>bold</b> <script>alert(1)</script>')).toEqual([{ k: 'eq', s: '<b>bold</b> <script>alert(1)</script>' }])
  })
})

describe('trackedTitle', () => {
  it('names the person and the date', () => {
    const t = trackedTitle('ins', { name: 'Priya', at: String(Date.UTC(2026, 10, 12, 10, 0)) })
    expect(t.startsWith('Inserted by Priya, ')).toBe(true)
    expect(t).toMatch(/2026/)
  })

  it('names Clavia as Clavia, whatever name is stored', () => {
    expect(trackedTitle('del', { name: 'agent', kind: 'clavia' })).toBe('Deleted by Clavia')
  })

  it('still says what it is with no author', () => {
    expect(trackedTitle('ins', undefined)).toBe('Inserted')
  })
})

describe('TrackedLine', () => {
  it('draws insertions and deletions as marks, with who and when on hover', () => {
    const out = html('a <ins data-name="Priya" data-kind="person">new</ins> <del data-kind="clavia">old</del> b')
    expect(out).toContain('<p class="doc-p rqp-rl">a <ins title="Inserted by Priya" data-kind="person">new</ins> <del title="Deleted by Clavia" data-kind="clavia">old</del> b</p>')
  })

  it('never puts stored markup on the page: a script or any other tag stays text', () => {
    const out = html('<script>alert(1)</script><img src=x onerror=alert(1)><ins data-name="&lt;b&gt;x"><i>y</i></ins>')
    expect(out).not.toContain('<script')
    expect(out).not.toContain('<img')
    expect(out).not.toContain('<i>')
    expect(out).toContain('&lt;script&gt;alert(1)&lt;/script&gt;')
    expect(out).toContain('<ins title="Inserted by &lt;b&gt;x">&lt;i&gt;y&lt;/i&gt;</ins>')
  })

  it('a line with no marks is the words as they are', () => {
    expect(html('plain words')).toBe('<p class="doc-p rqp-rl">plain words</p>')
  })
})
