// The Overview summary.
//
// Everything here is a sentence a person reads as fact, so the failures that matter are the
// ones that still typecheck: a negative day count read out as "due in -3 days", a snippet cut
// mid-word, the wrong document called the newest, or a field-change line quoted as the last
// thing somebody said.
import { describe, expect, it } from 'vitest'
import { clip, daysTo, dueShort, requestSummary, type SummaryDoc } from './summary'
import type { RequestActivityRow, RequestRow } from '@/data'

const NOW = new Date(2026, 9, 30, 14, 30) // 30 Oct 2026, mid-afternoon
const day = (d: number, h = 9) => new Date(2026, 9, d, h).getTime()
const index = { name: (ref?: string) => (ref === 'elena' ? 'Elena Petrova' : null) }

const req = (over: Partial<RequestRow> = {}) =>
  ({ submitter_name: 'Priya Shah', team: 'Partnerships', type: 'NDA', status: 'new', ...over }) as RequestRow

describe('daysTo', () => {
  it('counts whole days from midnight, so a time of day cannot shift the answer', () => {
    // due at 09:00 today, read at 14:30 today — still today, not yesterday
    expect(daysTo(day(30), NOW)).toBe(0)
    expect(daysTo(day(31), NOW)).toBe(1)
    expect(daysTo(day(29), NOW)).toBe(-1)
    expect(daysTo(day(27), NOW)).toBe(-3)
  })

  it('is null for no due date rather than 0, which would read as "due today"', () => {
    expect(daysTo(undefined, NOW)).toBeNull()
    expect(daysTo(NaN, NOW)).toBeNull()
  })
})

describe('dueShort', () => {
  it('never prints a negative number of days', () => {
    expect(dueShort(-1, false)).toBe('Was due yesterday')
    expect(dueShort(-3, false)).toBe('Was due 3 days ago')
    expect(dueShort(-3, false)).not.toContain('-3')
  })

  it('says today and tomorrow in words', () => {
    expect(dueShort(0, false)).toBe('Due today')
    expect(dueShort(1, false)).toBe('Due tomorrow')
    expect(dueShort(5, false)).toBe('Due in 5 days')
  })

  it('a finished request is Done, however overdue it was', () => {
    expect(dueShort(-40, true)).toBe('Done')
  })

  it('says so when there is no due date', () => {
    expect(dueShort(null, false)).toBe('No due date')
  })
})

describe('clip', () => {
  it('leaves short text alone', () => {
    expect(clip('short', 20)).toBe('short')
  })

  it('cuts on a word boundary, never mid-word', () => {
    const out = clip('the quick brown fox jumps over', 14)
    expect(out.endsWith('…')).toBe(true)
    // every word that survives must be a whole word from the source
    const words = out.replace('…', '').trim().split(/\s+/)
    const source = 'the quick brown fox jumps over'.split(' ')
    for (const w of words) expect(source).toContain(w)
  })
})

describe('requestSummary', () => {
  it('names the requester, their team, what they want and who it is with', () => {
    const s = requestSummary(
      req({ counterparty_info: { name: 'Acme Ltd' }, deal_info: { name: 'Acme renewal' } } as Partial<RequestRow>),
      [], [], index, NOW,
    )
    expect(s.intro).toBe('Priya Shah in Partnerships needs an NDA with Acme Ltd for the Acme renewal deal.')
  })

  it('leaves out what the request does not carry, rather than printing a gap', () => {
    const s = requestSummary(req({ team: undefined, type: undefined }), [], [], index, NOW)
    expect(s.intro).toBe('Priya Shah needs help.')
    expect(s.intro).not.toContain('undefined')
    expect(s.intro).not.toContain(' in .')
  })

  it('says nobody has it when it is unassigned', () => {
    const t = requestSummary(req(), [], [], index, NOW).points.find((p) => p.lead === 'Timing')
    expect(t?.text).toContain('Nobody on legal has picked it up yet')
  })

  it('names the assignee when there is one', () => {
    const t = requestSummary(req({ assignee: 'elena' }), [], [], index, NOW).points.find((p) => p.lead === 'Timing')
    expect(t?.text).toContain('Elena Petrova has it')
  })

  it('takes the caller\'s first document as the latest, and drops the file extension', () => {
    // the caller hands them newest-first, in the same order the Documents tab shows
    const docs: SummaryDoc[] = [
      { title: 'New.docx', versions: 3, latestBy: 'Vinay' },
      { title: 'Old.docx', versions: 1 },
    ]
    const l = requestSummary(req(), docs, [], index, NOW).points.find((p) => p.lead === 'Latest')
    expect(l?.text).toContain('New v3')
    expect(l?.text).toContain('2 documents in all')
    expect(l?.text).not.toContain('.docx')
  })

  it('says no document has come in, except on Advice where that is normal', () => {
    expect(requestSummary(req(), [], [], index, NOW).points.some((p) => p.lead === 'Latest')).toBe(true)
    expect(requestSummary(req({ type: 'Advice' }), [], [], index, NOW).points.some((p) => p.lead === 'Latest')).toBe(false)
  })

  it('leads an Advice request with its question', () => {
    const s = requestSummary(req({ type: 'Advice', detail: 'Can we share usage data with a reseller?' }), [], [], index, NOW)
    expect(s.points[0].lead).toBe('Question')
  })

  it('lists what is still needed from the requester', () => {
    const n = requestSummary(req({ missing_details: ['The counterparty', 'A due date'] }), [], [], index, NOW)
      .points.find((p) => p.lead === 'Needed')
    expect(n?.text).toBe('From Priya: the counterparty and a due date.')
  })

  it('quotes the last thing a PERSON said, not a field change', () => {
    const activity = [
      { kind: 'reply', what: 'early', message_body: 'early', who: 'elena' },
      { kind: 'field', what: 'changed Due to 2026-11-04', who: 'elena' },
    ] as unknown as RequestActivityRow[]
    const w = requestSummary(req(), [], activity, index, NOW).points.find((p) => p.lead === 'Last word')
    expect(w?.text).toBe('Elena: “early”')
    expect(w?.text).not.toContain('changed Due')
  })

  it('has no last word when nobody has said anything', () => {
    const activity = [{ kind: 'field', what: 'moved this to Drafting' }] as unknown as RequestActivityRow[]
    expect(requestSummary(req(), [], activity, index, NOW).points.some((p) => p.lead === 'Last word')).toBe(false)
  })

  it('always gives Timing, so the summary is never empty', () => {
    const s = requestSummary(req({ due: undefined }), [], [], index, NOW)
    expect(s.points.length).toBeGreaterThan(0)
    expect(s.points.some((p) => p.lead === 'Timing')).toBe(true)
  })
})
