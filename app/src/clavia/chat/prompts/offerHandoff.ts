// The save offer of a box that went away before the offer was drawn (the box that sends is often
// replaced right after, as New Chat's opening box by the chat's own): the next box draws it under
// the same message, so a once-per-session offer is never spent unseen
// (chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once).
let pending: string | null = null
const takers = new Set<(text: string) => void>()

/** Hands an offer on: to a box on screen now, else to the next one that mounts. */
export function handOffer(text: string) {
  const taker = takers.values().next().value
  if (taker) taker(text)
  else pending = text
}

/** A box takes offers handed on, one waiting included; answers its stop. */
export function takeOffers(take: (text: string) => void): () => void {
  takers.add(take)
  if (pending !== null) {
    const text = pending
    pending = null
    take(text)
  }
  return () => void takers.delete(take)
}
