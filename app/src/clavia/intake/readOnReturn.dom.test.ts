// @vitest-environment happy-dom
// LB-1349: the request page reads again whenever the window gets focus or the tab comes back into
// view, whether or not an envelope is out, so a note posted in another tab shows as soon as the
// person looks (Atlas LB-1349, case qa.access.intake-work.second-tab-sees-note).
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { readOnReturn } from './readOnReturn'

let hidden = false

beforeEach(() => {
  hidden = false
  Object.defineProperty(document, 'visibilityState', {
    configurable: true,
    get: () => (hidden ? 'hidden' : 'visible'),
  })
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('readOnReturn (LB-1349)', () => {
  it('reads when the window gets focus again', () => {
    const read = vi.fn()
    const stop = readOnReturn(read)
    expect(read).toHaveBeenCalledTimes(0) // mounting it reads nothing by itself
    window.dispatchEvent(new Event('focus'))
    expect(read).toHaveBeenCalledTimes(1)
    stop()
  })

  it('reads when the tab comes back into view, and not while it is hidden', () => {
    const read = vi.fn()
    readOnReturn(read)
    hidden = true
    document.dispatchEvent(new Event('visibilitychange'))
    expect(read).toHaveBeenCalledTimes(0)
    hidden = false
    document.dispatchEvent(new Event('visibilitychange'))
    expect(read).toHaveBeenCalledTimes(1)
  })

  it('stops listening when it is taken off', () => {
    const read = vi.fn()
    const stop = readOnReturn(read)
    stop()
    window.dispatchEvent(new Event('focus'))
    document.dispatchEvent(new Event('visibilitychange'))
    expect(read).toHaveBeenCalledTimes(0)
  })
})

// The whole bug was the page mounting no focus listener at all with no envelope out, so the wiring
// is asserted here too: the request page takes readOnReturn for its focus and visibilitychange
// reads, and no envelope test guards it.
describe('the request page takes the re-read on return', () => {
  const page = readFileSync(join(__dirname, 'RequestPage.tsx'), 'utf8')

  it('wires readOnReturn for the request, its thread and its documents', () => {
    expect(page).toMatch(/readOnReturn\(readEnvelopesAgain\)/)
    expect(page).toMatch(/refresh\(ENTITY\.legalRequest, ENTITY\.legalActivity, ENTITY\.legalDocument\)/)
  })

  it('mounts it whatever an envelope on the request is doing', () => {
    expect(page).not.toMatch(/if \(!envelopePending\) return/)
    expect(page).not.toMatch(/envelopeReadMissed/)
  })

  // the 45-second timer and DocuSign's realtime hint both call the read, and a tab can be hidden
  // when they land: the read itself skips a hidden tab, and readOnReturn reads for the two when the
  // tab is back in view (LB-1349)
  it('skips the read while the tab is hidden', () => {
    expect(page).toMatch(/if \(document\.visibilityState !== 'visible'\) return/)
  })

  // the rule's "at most once a second": one return fires focus and visibilitychange together, and a
  // bring-to-front inside a second of the last read starts no second read, so the read itself is
  // capped (legal-request.x.a-note-posted-in-another-tab-shows, its second then)
  it('reads at most once a second, however many returns arrive', () => {
    expect(page).toMatch(/if \(Date\.now\(\) - lastEnvelopeRead\.current < 1000\) return/)
  })

  // the 45-second read stays tied to an envelope (LB-620): only the focus and visibilitychange
  // listeners became unconditional, so a request with nothing out does not poll
  it('keeps the 45-second read tied to an envelope on the request', () => {
    expect(page).toMatch(/const timer = envelopePending \? setInterval\(readEnvelopesAgain, 45_000\) : undefined/)
  })
})
