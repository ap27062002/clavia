// The Repository's status marks follow the design (LB-854, pm:answers.md "Yes, recommended
// option"): three filled discs, each with a white sign. Intake keeps its own marks.
import { describe, expect, it } from 'vitest'
import { STATUS_MARK } from './marks'

const filledDisc = (svg: string) => /<circle[^>]*r="6.5"[^>]*fill="currentColor"/.test(svg)

describe('the Repository status marks (legal-repository-document.r.status-and-source-show-their-icon)', () => {
  it('draws Active as a filled green disc with a white tick', () => {
    expect(STATUS_MARK.active.color).toBe('#3A8457')
    expect(filledDisc(STATUS_MARK.active.svg)).toBe(true)
    expect(STATUS_MARK.active.svg).toContain('d="M5.4 8.2l1.8 1.8 3.5-3.7"')
    expect(STATUS_MARK.active.svg).toContain('stroke="#fff"')
  })
  it('draws Expired as a filled grey disc with a white dash', () => {
    expect(STATUS_MARK.expired.color).toBe('#9A968E')
    expect(filledDisc(STATUS_MARK.expired.svg)).toBe(true)
    expect(STATUS_MARK.expired.svg).toContain('d="M5.3 8h5.4"')
    expect(STATUS_MARK.expired.svg).toContain('stroke="#fff"')
  })
  it('draws Terminated as a filled red disc with a white cross', () => {
    expect(STATUS_MARK.terminated.color).toBe('#B4472F')
    expect(filledDisc(STATUS_MARK.terminated.svg)).toBe(true)
    expect(STATUS_MARK.terminated.svg).toContain('M5.9 5.9l4.2 4.2M10.1 5.9l-4.2 4.2')
    expect(STATUS_MARK.terminated.svg).toContain('stroke="#fff"')
  })
  it('no longer draws the half-full circle the Intake list uses', () => {
    for (const m of Object.values(STATUS_MARK)) expect(m.svg).not.toContain('a3.4 3.4 0 0 1 0 6.8z')
  })
})
