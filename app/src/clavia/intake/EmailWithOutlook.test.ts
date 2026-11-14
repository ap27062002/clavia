import { describe, expect, it } from 'vitest'
import { defaultVersion, numberOf } from './EmailWithOutlook'
import type { IntakeDocument } from '@/clavia/data/intake'

const nda: IntakeDocument = {
  id: 'd1',
  title: 'Mutual NDA.docx',
  versions: [
    { name: 'Their draft', by: 'Omar', when: '2026-10-01', n: 1 },
    { name: 'Our markup', by: 'hk', when: '2026-10-02', n: 2, approved: true },
    { name: 'Their reply', by: 'Omar', when: '2026-10-03', n: 3 },
  ],
}
const sched: IntakeDocument = {
  id: 'd2',
  title: 'Schedule 1.docx',
  versions: [{ name: 'Ours', by: 'hk', when: '2026-10-01', n: 1, approved: true }],
}
const none: IntakeDocument = { id: 'd3', title: 'Comparison.docx', versions: [{ name: 'v2 vs v3', by: 'Clavia', when: '2026-10-04', n: 1 }] }

describe('which version goes', () => {
  it('any version can go, approved or not: the one on screen, else the latest', () => {
    expect(defaultVersion(nda, 1)).toBe(1)
    expect(defaultVersion(nda, 2)).toBe(2)
    expect(defaultVersion(nda, 0)).toBe(0)
    expect(defaultVersion(nda)).toBe(2)
    expect(defaultVersion(nda, 7)).toBe(2)
    // an unapproved comparison ticks (legal-email.create.x.an-unapproved-comparison-is-attached)
    expect(defaultVersion(none, 0)).toBe(0)
    expect(defaultVersion(none)).toBe(0)
    expect(defaultVersion({ ...none, versions: [] })).toBeUndefined()
  })

  it('names a version by its stored number', () => {
    expect(numberOf(nda, 1)).toBe(2)
    expect(numberOf({ ...sched, versions: [{ name: 'x', by: 'y', when: '' }] }, 0)).toBe(1)
  })
})
