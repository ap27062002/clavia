import { describe, expect, it, vi } from 'vitest'
import { handOffer, takeOffers } from './offerHandoff'

// chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once
describe('an offer whose box went away', () => {
  it('waits for the next box that mounts, and is taken once', () => {
    handOffer('Review the indemnity clause in the attached MSA')
    const first = vi.fn()
    const stop = takeOffers(first)
    expect(first).toHaveBeenCalledWith('Review the indemnity clause in the attached MSA')
    stop()
    const second = vi.fn()
    takeOffers(second)()
    expect(second).not.toHaveBeenCalled()
  })

  it('goes straight to a box already on screen', () => {
    const live = vi.fn()
    const stop = takeOffers(live)
    handOffer('Summarise the termination rights for the business team')
    expect(live).toHaveBeenCalledWith('Summarise the termination rights for the business team')
    stop()
    const later = vi.fn()
    takeOffers(later)()
    expect(later).not.toHaveBeenCalled()
  })
})
