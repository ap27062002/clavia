// The Overview summary: which gist line is shown. Every other line is the server's.
import { describe, expect, it } from 'vitest'
import { gistToShow } from './summary'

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
