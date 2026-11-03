import { describe, expect, it } from 'vitest'
import { redlineRows, redlineSpans, redlineWordFile } from './redlineMarks'

describe('redlineSpans', () => {
  it('reads the struck and new words the Compare automation stores', () => {
    expect(redlineSpans('<del>true</del><ins>1. Have all the users data</ins>')).toEqual([
      { k: 'del', s: 'true' },
      { k: 'ins', s: '1. Have all the users data' },
    ])
  })

  it('keeps the words around the marks, and the styles the PDF page adds', () => {
    expect(redlineSpans('within <del style="color:#b3261e">thirty</del> <ins data-c="1">sixty</ins> days')).toEqual([
      { k: 'eq', s: 'within ' },
      { k: 'del', s: 'thirty' },
      { k: 'eq', s: ' ' },
      { k: 'ins', s: 'sixty' },
      { k: 'eq', s: ' days' },
    ])
  })

  it('draws any other markup as its text, never as markup', () => {
    expect(redlineSpans('<b>Fees</b> &amp; <script>alert(1)</script><ins>&lt;b&gt;</ins>')).toEqual([
      { k: 'eq', s: 'Fees & alert(1)' },
      { k: 'ins', s: '<b>' },
    ])
  })
})

describe('redlineRows', () => {
  it('skips rows that are not { t, v } and defaults t to a paragraph', () => {
    expect(redlineRows([{ v: 'kept' }, { t: 'h2', v: '<ins>New</ins>' }, null, { t: 'p' }, 'x'])).toEqual([
      { t: 'p', spans: [{ k: 'eq', s: 'kept' }] },
      { t: 'h2', spans: [{ k: 'ins', s: 'New' }] },
    ])
  })

  it('reads nothing from a value that is not a list', () => {
    expect(redlineRows(undefined)).toEqual([])
    expect(redlineRows({ t: 'p', v: 'x' })).toEqual([])
  })
})

describe('redlineWordFile', () => {
  it('writes the marks as Word reads them, with every word escaped', async () => {
    const rows = redlineRows([{ t: 'p', v: 'term <del>three &lt;b&gt;</del> <ins>five</ins>' }])
    const html = await redlineWordFile('NDA <x>', rows).text()
    expect(html).toContain('<title>NDA &lt;x&gt;</title>')
    expect(html).toContain('<p>term <del style="color:#b3261e;text-decoration:line-through">three &lt;b&gt;</del> <ins style="color:#1e7a4f;text-decoration:underline">five</ins></p>')
    expect(html).not.toContain('<b>')
  })
})
