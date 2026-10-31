// What a turn cost, derived from what it did — sources read, systems called,
// something built — so it always agrees with the trace above it (app.js
// costOf). Every turn carries its price and the chat carries its total.
import type { BotMessage, Thread } from '@/clavia/chat/types'

const TIER = {
  opus: { in: 15, out: 75 }, // $ per million tokens
  sonnet: { in: 3, out: 15 },
}

const cache = new WeakMap<BotMessage, number>()

export function costOf(m: BotMessage) {
  if (m.cost != null) return m.cost
  const hit = cache.get(m)
  if (hit != null) return hit
  const searches = m.steps.filter((s) => s.source !== 'think')
  const rows = searches.reduce((n, s) => n + (s.rows?.length ?? 0), 0)
  const words = m.text.split(/\s+/).filter(Boolean).length
  const art = m.artifact ? 1 : 0
  // the bigger model is for turns that read widely or build something
  const R = art || rows > 4 ? TIER.opus : TIER.sonnet
  const tin = 8000 + rows * 4200 + searches.length * 1500
  const tout = Math.round(words * 1.35) + art * 900
  let usd = (tin * R.in + tout * R.out) / 1e6
  if (searches.length) usd += searches.length * 0.018 + rows * 0.011
  if (art) usd += 0.09
  if (!m.thinking) cache.set(m, usd)
  return usd
}

export const threadCost = (t: Thread) =>
  t.messages.reduce((n, m) => (m.role === 'bot' && m.text && !m.thinking ? n + costOf(m) : n), 0)

/** Under $2 is well inside the $5 a chat gets; under $5 is getting close; past it, start a new one. */
export const costBand = (n: number) => (n < 2 ? 'low' : n < 5 ? 'mid' : 'high')

export const usd = (n: number) => (n < 0.01 && n > 0 ? '<$0.01' : `$${n.toFixed(2)}`)
