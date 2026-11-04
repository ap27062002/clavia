import { describe, expect, it } from 'vitest'
import { readSnapshot, snapshotHtml } from '@/data/docSnapshot'
import { versionEdits } from '@/data/intakeRecords'
import { readRequestUrl, writeRequestUrl } from '@/clavia/intake/intakeUrl'

describe('readSnapshot: a version’s words after its in-place edits (LB-459)', () => {
  const blocks = [
    { id: 'a', content: 'Pay in <del data-by="1" data-at="2">30</del><ins data-by="1" data-at="2">45</ins> days' },
    { id: 'b', content: '## Terms' },
  ]
  const want = [
    { id: 'a', md: 'Pay in <del data-by="1" data-at="2">30</del><ins data-by="1" data-at="2">45</ins> days' },
    { id: 'b', md: '## Terms' },
  ]
  it('reads the live doc’s own shape', () => {
    expect(readSnapshot({ revision: 4, doc: { tabs: [{ id: 't', blocks }] } })).toEqual(want)
  })
  it('reads it wrapped, or with tabs or blocks straight on the answer', () => {
    expect(readSnapshot({ snapshot: { doc: { tabs: [{ blocks }] } } })).toEqual(want)
    expect(readSnapshot({ snapshot: { tabs: [{ blocks }] } })).toEqual(want)
    expect(readSnapshot({ tabs: [{ blocks }] })).toEqual(want)
    expect(readSnapshot({ blocks })).toEqual(want)
  })
  it('reads one markdown string as its paragraphs', () => {
    expect(readSnapshot({ markdown: 'One\n\nTwo\n\n\n' })).toEqual([
      { id: 's0', md: 'One' },
      { id: 's1', md: 'Two' },
    ])
  })
  it('is null for an answer that is not a document', () => {
    expect(readSnapshot({ ok: true })).toBeNull()
    expect(readSnapshot(null)).toBeNull()
  })
  it('draws the words escaped, with the tracked marks as stored', () => {
    expect(snapshotHtml([{ id: 'x', md: '<img src=x onerror=alert(1)> and <ins data-kind="clavia" data-at="5">more</ins>' }])).toBe(
      '<p data-id="x">&lt;img src=x onerror=alert(1)&gt; and <ins class="tc" data-at="5" data-kind="clavia">more</ins></p>',
    )
    expect(snapshotHtml([])).toBe('<p><br></p>')
  })
})

describe('versionEdits: a version’s `edits`, as Legal Document | Add stores it', () => {
  it('reads the snapshot number, who and when', () => {
    expect(versionEdits({ docVersion: 7, revision: 12, by: { userId: '106758', name: ' Roger Bennett ' }, at: 1762250000000 })).toEqual({
      docVersion: 7,
      revision: 12,
      byName: 'Roger Bennett',
      byUserId: '106758',
      at: 1762250000000,
    })
    expect(versionEdits({ docVersion: '7' })).toEqual({ docVersion: 7 })
  })
  it('is nothing without a whole snapshot number, and drops what is the wrong shape', () => {
    expect(versionEdits(undefined)).toBeUndefined()
    expect(versionEdits({ docVersion: '7/../x' })).toBeUndefined()
    expect(versionEdits({ docVersion: 2.5 })).toBeUndefined()
    expect(versionEdits({ docVersion: 3, by: { name: 42, userId: 'x y' }, at: 'soon' })).toEqual({ docVersion: 3 })
  })
})

describe('the address keeps a version with edits as v=3e', () => {
  const TABS = ['summary', 'docs'] as const
  it('reads and writes it, and an old reader still lands on v3', () => {
    expect(readRequestUrl(new URLSearchParams('doc=e_1&v=3e'), TABS, 'summary')).toEqual({ tab: 'summary', doc: 'e_1', v: 3, edits: true })
    expect(readRequestUrl(new URLSearchParams('v=3'), TABS, 'summary')).toEqual({ tab: 'summary', doc: undefined, v: 3 })
    expect(writeRequestUrl(new URLSearchParams(), { tab: 'summary', doc: 'e_1', v: 3, edits: true }, 'summary').toString()).toBe('doc=e_1&v=3e')
    expect(writeRequestUrl(new URLSearchParams('v=3e'), { tab: 'summary', v: 3 }, 'summary').toString()).toBe('v=3')
  })
})
