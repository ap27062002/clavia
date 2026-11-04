import { describe, expect, it } from 'vitest'
import type { IntakeDocument } from '@/clavia/data/intake'
import { COMPARE_STEP_MS, compareInput, compareWork, stepAt } from './compareRun'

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
    expect(compareWork(docs, { di: 0, k: 0 }, { di: 0, k: 2 }, true, 'Redline of v1 and v3', short)).toEqual({
      name: 'MSA — v1 vs v3',
      head: 'Comparing v1 with v3',
      sub: 'MSA',
      steps: ['Reading v1 · Draft', 'Reading v3 · Our revision', 'Lining up the clauses', 'Marking every change'],
    })
  })

  it('takes the typed name of a new document, and names both documents under the head', () => {
    const w = compareWork(docs, { di: 0, k: 1 }, { di: 1, k: 0 }, false, ' Their markup vs DPA ', short)
    expect(w).toMatchObject({ name: 'Their markup vs DPA', sub: 'MSA and DPA' })
  })

  it('falls back to the reference name when the typed one is blank', () => {
    expect(compareWork(docs, { di: 0, k: 1 }, { di: 1, k: 0 }, false, '  ', short)?.name).toBe('MSA v2 vs DPA v1')
  })

  it('answers null when a side is gone', () => {
    expect(compareWork(docs, { di: 0, k: 9 }, { di: 1, k: 0 }, false, 'x', short)).toBeNull()
  })
})

describe('stepAt', () => {
  it('moves one step every 1.6 s and holds on the last until the answer comes', () => {
    expect(stepAt(0, 4)).toBe(0)
    expect(stepAt(COMPARE_STEP_MS - 1, 4)).toBe(0)
    expect(stepAt(COMPARE_STEP_MS, 4)).toBe(1)
    expect(stepAt(COMPARE_STEP_MS * 3, 4)).toBe(3)
    expect(stepAt(COMPARE_STEP_MS * 40, 4)).toBe(3)
    expect(stepAt(-5, 4)).toBe(0)
  })
})
