// The Overview summary.
//
// Everything here is a sentence a person reads as fact, so the failures that matter are the
// ones that still typecheck: a negative day count read out as "due in -3 days", a snippet cut
// mid-word, the wrong document called the newest, or a field-change line quoted as the last
// thing somebody said.
import { describe, expect, it } from 'vitest'
import { clip, daysTo, dueShort, gistToShow, requestSummary, type SummaryDoc } from './summary'
import type { RequestActivityRow, RequestRow } from '@/data'

const NOW = new Date(2026, 9, 30, 14, 30) // 30 Oct 2026, mid-afternoon
const day = (d: number, h = 9) => new Date(2026, 9, d, h).getTime()
const index = { name: (ref?: string) => (ref === 'elena' ? 'Elena Petrova' : null) }

// `type` is this app's CODE, not the legal object's label — `adaptRequest` maps it through
// `fromLegalType`. The first version of this fixture passed 'NDA', which is what the row does
// NOT carry, so the tests agreed with the bug instead of catching it.
const req = (over: Partial<RequestRow> = {}) =>
  ({ submitter_name: 'Priya Shah', team: 'Partnerships', type: 'nda', status: 'new', ...over }) as RequestRow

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

  it('takes the caller\'s first document as the latest, with when it arrived', () => {
    // the caller hands them newest-first, in the same order the Documents tab shows
    const docs: SummaryDoc[] = [
      { title: 'New.docx', versions: 3, latestBy: 'Vinay', when: '17 Oct' },
      { title: 'Old.docx', versions: 1 },
    ]
    const l = requestSummary(req(), docs, [], index, NOW).points.find((p) => p.lead === 'Latest')
    expect(l?.text).toBe('New v3, from Vinay 17 Oct. 2 documents in all.')
    expect(l?.text).not.toContain('.docx')
  })

  it('counts EVERY document, not only the ones it was handed', () => {
    // the Overview passes the three it lists; saying "3 documents in all" on a request with
    // five is the bug this argument exists to stop
    const docs: SummaryDoc[] = [{ title: 'A', versions: 1 }, { title: 'B', versions: 1 }, { title: 'C', versions: 1 }]
    const l = requestSummary(req(), docs, [], index, NOW, 5).points.find((p) => p.lead === 'Latest')
    expect(l?.text).toContain('5 documents in all')
  })

  it('names what is wanted from the TYPE CODE the row carries', () => {
    // the row holds `nda`, never `NDA` — keying on the label made every intro say "needs help"
    expect(requestSummary(req({ type: 'nda' }), [], [], index, NOW).intro).toContain('needs an NDA')
    expect(requestSummary(req({ type: 'contract_review' }), [], [], index, NOW).intro).toContain('needs a contract reviewed')
    expect(requestSummary(req({ type: 'NDA' as never }), [], [], index, NOW).intro).toContain('needs help')
  })

  it('says no document has come in, except on Advice where that is normal', () => {
    expect(requestSummary(req(), [], [], index, NOW).points.some((p) => p.lead === 'Latest')).toBe(true)
    expect(requestSummary(req({ type: 'advice' }), [], [], index, NOW).points.some((p) => p.lead === 'Latest')).toBe(false)
  })

  it('leads an Advice request with its question', () => {
    const s = requestSummary(req({ type: 'advice', detail: 'Can we share usage data with a reseller?' }), [], [], index, NOW)
    expect(s.points[0].lead).toBe('Question')
  })

  it('lists what is still needed, in the settings\' own words', () => {
    // these are the workspace's labels, and the field says to render them as given
    const n = requestSummary(req({ missing_details: ["What it's for", 'Mutual or one-way'] }), [], [], index, NOW)
      .points.find((p) => p.lead === 'Needed')
    expect(n?.text).toBe("From Priya: What it's for and Mutual or one-way.")
    expect(n?.text).not.toContain("what it's for")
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

describe('gistToShow', () => {
  const row = { gist: 'Stored line.', gist_at: 1_700_000_000_000 }

  it('prefers this visit\'s answer over the stored line', () => {
    const got = gistToShow('RQ-1', row, { id: 'RQ-1', text: 'Fresh line.', at: 1_800_000_000_000 })
    expect(got).toEqual({ text: 'Fresh line.', at: 1_800_000_000_000 })
  })

  // THE REGRESSION THIS FILE EXISTS FOR. A reply asked for one request must never be drawn
  // under another: the component instance survives a change of `:requestId`, so a late reply
  // for RQ-1 can arrive while RQ-2 is on screen.
  it('ignores an answer that belongs to a different request', () => {
    const got = gistToShow('RQ-2', row, { id: 'RQ-1', text: 'Fresh line.', at: 1_800_000_000_000 })
    expect(got).toEqual({ text: 'Stored line.', at: 1_700_000_000_000 })
  })

  it('and shows nothing at all when that other request is the only source', () => {
    const got = gistToShow('RQ-2', {}, { id: 'RQ-1', text: 'Fresh line.' })
    expect(got).toBeNull()
  })

  it('falls back to the stored line before an answer arrives', () => {
    expect(gistToShow('RQ-1', row, null)).toEqual({ text: 'Stored line.', at: 1_700_000_000_000 })
  })

  it('is null when nothing is stored and nothing has come back', () => {
    expect(gistToShow('RQ-1', {}, null)).toBeNull()
  })

  // An empty string is not a line. The automation answers `gist: ''` for a request with
  // nothing worth saying, and `<p>` with a bullet and an attribution round an empty string is
  // a visibly broken row rather than an absent one.
  it('treats a stored empty string as no line', () => {
    expect(gistToShow('RQ-1', { gist: '' }, null)).toBeNull()
  })

  it('carries a fresh line with no time, since the time is only an attribution', () => {
    expect(gistToShow('RQ-1', {}, { id: 'RQ-1', text: 'Fresh line.' })).toEqual({ text: 'Fresh line.', at: undefined })
  })
})
