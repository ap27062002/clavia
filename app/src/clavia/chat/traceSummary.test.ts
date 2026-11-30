// The steps line of a reply (Trace.tsx traceSummary): every chat as before, a template flow's reply the design's way.
import { describe, expect, it } from 'vitest'
import { traceSummary } from '@/clavia/chat/Trace'
import type { TraceStep } from '@/clavia/chat/types'

const drafted: TraceStep[] = [
  { source: 'edit', query: 'Drafted 6 sections', count: 'v1' },
  { source: 'edit', query: 'Marked 4 fields to fill in' },
  { source: 'think', query: 'Checked the draft', count: 'nothing to fix' },
]

describe('a template flow reply leads with "Reasoned over the results · …" (conv.template-drafting.r.working-steps-name-what-and-the-result)', () => {
  it('a finished drafting reply reads "Reasoned over the results · Edited the text"', () => {
    expect(traceSummary(drafted, false, 'template')).toBe('Reasoned over the results · Edited the text')
  })
  it('leads with the reasoning even when the reasoning step came first or not at all', () => {
    expect(traceSummary([{ source: 'think', query: 'Read what you asked for' }, ...drafted.slice(0, 1)], false, 'template')).toBe('Reasoned over the results · Edited the text')
    expect(traceSummary([{ source: 'template', query: 'Read Mutual NDA' }], false, 'template')).toBe('Reasoned over the results · Used the template')
  })
  it('past two kinds it says how many more', () => {
    const steps: TraceStep[] = [{ source: 'template', query: 'Looked through your templates', count: 'Mutual NDA v4' }, { source: 'doc', query: 'Read 12 signed NDAs' }, ...drafted]
    expect(traceSummary(steps, false, 'template')).toBe('Reasoned over the results · Used the template · +2 more')
  })
  it('says Reasoning while a reasoning step runs', () => {
    expect(traceSummary([{ source: 'think', query: 'Read what you asked for', running: true }], true, 'template')).toBe('Reasoning over the results')
  })
})

describe('every other chat keeps its line', () => {
  it('lists the kinds in the order they ran', () => {
    expect(traceSummary(drafted, false)).toBe('Edited the text · Reasoned over the results')
  })
})
