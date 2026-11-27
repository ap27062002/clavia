import { describe, expect, it } from 'vitest'
import type { IntakeDocument } from '@/clavia/data/intake'
import { comparableVersions } from './CompareDialog'
import { compareBusyLine, compareInput, compareWork, showsPendingRow } from './compareRun'

const v = (name: string, n?: number) => ({ name, by: 'Ana', when: '2026-11-01', ...(n != null ? { n } : {}) })
const docs: IntakeDocument[] = [
  { id: 'doc-a', title: 'MSA', versions: [v('Draft', 1), v('Their markup', 2), v('Our revision', 3)] },
  { id: 'doc-b', title: 'DPA', versions: [v('Draft')] },
]

describe('compareInput', () => {
  it('sends the stored version numbers, as numbers, and saves as a document by default', () => {
    expect(compareInput(docs, { di: 0, k: 0 }, { di: 0, k: 2 }, false, ' MSA v1 vs v3 ')).toEqual({
      fromDocumentId: 'doc-a',
      toDocumentId: 'doc-a',
      fromVersion: 1,
      toVersion: 3,
      name: 'MSA v1 vs v3',
      saveAs: 'document',
    })
  })

  it('falls back to the place from 1 when a version carries no stored n', () => {
    const got = compareInput(docs, { di: 0, k: 1 }, { di: 1, k: 0 }, false, 'x')
    expect(got).toMatchObject({ fromVersion: 2, toVersion: 1, toDocumentId: 'doc-b' })
  })

  it('sends the stored list position when it differs from n — the place the automation reads', () => {
    const odd: IntakeDocument[] = [
      { id: 'doc-c', title: 'NDA', versions: [{ ...v('Draft', 1), position: 2 }, { ...v('Theirs', 2), position: 1 }] as IntakeDocument['versions'] },
    ]
    expect(compareInput(odd, { di: 0, k: 0 }, { di: 0, k: 1 }, false, 'x')).toMatchObject({ fromVersion: 2, toVersion: 1 })
  })

  it('saves as a version only within one document', () => {
    expect(compareInput(docs, { di: 0, k: 0 }, { di: 0, k: 1 }, true, 'Redline')).toMatchObject({ saveAs: 'version' })
    expect(compareInput(docs, { di: 0, k: 0 }, { di: 1, k: 0 }, true, 'Redline')).toEqual({
      refused: 'A comparison is saved as a new version only within one document.',
    })
  })

  it('refuses the same version on both sides, and a version that is gone', () => {
    expect(compareInput(docs, { di: 0, k: 1 }, { di: 0, k: 1 }, false, 'x')).toHaveProperty('refused')
    expect(compareInput(docs, { di: 0, k: 9 }, { di: 0, k: 1 }, false, 'x')).toHaveProperty('refused')
    expect(compareInput(docs, { di: 5, k: 0 }, { di: 0, k: 1 }, false, 'x')).toHaveProperty('refused')
  })

  it('drops an empty name, so the automation names it', () => {
    expect(compareInput(docs, { di: 0, k: 0 }, { di: 0, k: 1 }, false, '   ')).toMatchObject({ name: undefined })
  })
})

describe('compareWork', () => {
  const short = (d: IntakeDocument) => d.title
  it('names a comparison within one document as the reference does', () => {
    expect(compareWork(docs, { di: 0, k: 0 }, { di: 0, k: 2 }, true, 'Redline of v1 and v3', short)).toMatchObject({
      name: 'MSA — v1 vs v3',
      head: 'Comparing v1 with v3 of MSA',
      sub: 'MSA v1 · Draft and MSA v3 · Our revision',
    })
    const steps = compareWork(docs, { di: 0, k: 0 }, { di: 0, k: 2 }, true, '', short)!.steps
    expect(steps.map((s) => s.label)).toEqual(['Reading MSA v1', 'Reading MSA v3', 'Lining up the clauses', 'Marking every change'])
    expect(steps.slice(0, 2).map((s) => s.meta)).toEqual(['Draft', 'Our revision'])
  })

  it('ticks the clause and change steps with dummy counts, the same for the same two versions (LB-559)', () => {
    const one = compareWork(docs, { di: 0, k: 0 }, { di: 0, k: 2 }, false, '', short)!.steps
    const again = compareWork(docs, { di: 0, k: 0 }, { di: 0, k: 2 }, false, '', short)!.steps
    expect(one[2]!.meta).toMatch(/^\d+ clauses$/)
    expect(one[3]!.meta).toMatch(/^\d+ changes?$/)
    expect(again.map((s) => s.meta)).toEqual(one.map((s) => s.meta))
  })

  it('names each side with its document, so two v1s never read as v1 with v1', () => {
    const w = compareWork(docs, { di: 0, k: 0 }, { di: 1, k: 0 }, false, '', short)
    expect(w?.head).toBe('Comparing MSA v1 with DPA v1')
    expect(w?.steps.slice(0, 2)).toEqual([
      { label: 'Reading MSA v1', meta: 'Draft' },
      { label: 'Reading DPA v1', meta: 'Draft' },
    ])
  })

  it('drops a file extension from the sides, as the reference does', () => {
    const files: IntakeDocument[] = [{ id: 'd', title: 'Acme NDA.docx', versions: [v('Draft', 1), v('Theirs', 2)] }]
    expect(compareWork(files, { di: 0, k: 0 }, { di: 0, k: 1 }, false, '', (d) => d.title)?.head).toBe('Comparing v1 with v2 of Acme NDA')
  })

  it('takes the typed name of a new document, and names both sides and their versions under the head', () => {
    const w = compareWork(docs, { di: 0, k: 1 }, { di: 1, k: 0 }, false, ' Their markup vs DPA ', short)
    expect(w).toMatchObject({ name: 'Their markup vs DPA', sub: 'MSA v2 · Their markup and DPA v1 · Draft' })
  })

  it('falls back to the reference name when the typed one is blank', () => {
    expect(compareWork(docs, { di: 0, k: 1 }, { di: 1, k: 0 }, false, '  ', short)?.name).toBe('MSA v2 vs DPA v1')
  })

  it('answers null when a side is gone', () => {
    expect(compareWork(docs, { di: 0, k: 9 }, { di: 1, k: 0 }, false, 'x', short)).toBeNull()
  })
})

// LB-561: each side as it stands now (task:compare-dialog-shows-sides-as-they-stand)
describe('the sides a compare can take, as they stand now', () => {
  it('takes a version with its own editable doc, an older one too', () => {
    const d: IntakeDocument = {
      id: 'nda',
      title: 'NDA',
      artifactId: 'doc_v3',
      // v1 stored before with no text; v2 the last stored before (kept the old live doc); v3 added since
      versions: [{ ...v('Draft', 1), hasText: false }, { ...v('Theirs', 2), artifactId: 'doc_old' }, { ...v('Ours', 3), artifactId: 'doc_v3' }],
    }
    expect(comparableVersions([d])).toEqual([
      { di: 0, k: 1 },
      { di: 0, k: 2 },
    ])
  })
  it('takes a version with its own doc even when the row has none', () => {
    const d: IntakeDocument = { id: 'x', title: 'X', versions: [{ ...v('A', 1), artifactId: 'doc_a' }, v('B', 2)] }
    expect(comparableVersions([d])).toEqual([{ di: 0, k: 0 }])
  })
})

describe('where a compare in progress shows', () => {
  const short = (d: IntakeDocument) => d.title
  it('a comparison kept as a new document is a pending row of its own, first in the lists', () => {
    const w = compareWork(docs, { di: 0, k: 0 }, { di: 1, k: 0 }, false, 'MSA against DPA', short)!
    expect(w).toMatchObject({ asVersion: false, docId: 'doc-b', name: 'MSA against DPA' })
    expect(showsPendingRow(w)).toBe(true)
    expect(compareBusyLine(w, 'doc-b')).toBeNull()
  })

  it('a comparison kept as the next version adds no row: the document row says it is being made', () => {
    const w = compareWork(docs, { di: 0, k: 0 }, { di: 0, k: 2 }, true, 'Redline of v1 and v3', short)!
    expect(w).toMatchObject({ asVersion: true, docId: 'doc-a' })
    expect(showsPendingRow(w)).toBe(false)
    expect(compareBusyLine(w, 'doc-a')).toBe('Making v4 · redline of v1 and v3')
    expect(compareBusyLine(w, 'doc-b')).toBeNull()
  })
})
