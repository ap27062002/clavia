// Carries the box to Improve Prompt and back without losing a pill (chat-thread.improve-an-ask,
// LB-1562). The box is a doc of text runs and mention pills; the automation speaks text. On the way
// out each pill is written as its token `@[label](kind:id)` (richDoc.wireText), and every pill, every
// attached file and the older `sources` / `hasAttachments` go beside it. On the way back the front end
// keeps only what the person had, whatever the model did
// (backend/docs/features/chat-input/improve-contract.md):
// - a token the person never placed, or one whose label changed, is plain `@label` text;
// - the rewrite lands as it came back: a pill the rewrite left out stays out (Harshal, 2026-11-30:
//   "whatever we receive from the backend, just fill in that prompt as it is");
// - attachments are never touched: the chips above the box stay as they were.
import type { ImproveAttachment, ImproveInput, ImproveSource } from '@/data/improvePrompt'

import { mentionsOf, normalize, parseWire, wireText } from './richDoc'
import type { Doc, Mention, Seg } from './types'

/** What the caller still says itself: the mode, the surface, an `edit`'s body, the source chips (Web, Deep research). */
export type ImproveBase = Omit<ImproveInput, 'text' | 'mentions' | 'attachments' | 'hasAttachments'>

const key = (m: { kind: string; id: string }) => `${m.kind}:${m.id}`

const wireMention = (m: Mention): ImproveSource => ({ kind: m.kind, id: m.id, label: m.label })

/**
 * The request for one press. `text` carries the tokens, `mentions` every pill, `attachments` the files.
 * The pills are also added to `sources` (after the caller's own, skipping any already there) and
 * `hasAttachments` is set from the files, so an automation that predates `mentions` still names them.
 */
export function toImproveInput(doc: Doc, attachments: readonly ImproveAttachment[], base: ImproveBase): ImproveInput {
  const mentions = mentionsOf(doc).map(wireMention)
  const sources: ImproveSource[] = [...(base.sources ?? [])]
  const had = new Set(sources.map(key))
  for (const m of mentions) if (!had.has(key(m))) sources.push(m)
  return {
    ...base,
    text: wireText(doc),
    sources,
    mentions,
    attachments: attachments.map((a) => ({ id: a.id, name: a.name, mime: a.mime })),
    hasAttachments: attachments.length > 0,
  }
}

/**
 * Reads a rewrite back into a doc. A pill survives only when the person sent it, with the same kind,
 * id and label; it keeps the person's own mention (its hover line too). Anything else the model wrote
 * as a token is plain `@label`. A sent pill the rewrite left out is not put back; it is listed in
 * `dropped`.
 */
export function fromImproveText(text: string, sentMentions: readonly Mention[]): { doc: Doc; dropped: Mention[] } {
  const sent = new Map<string, Mention>()
  for (const m of sentMentions) if (!sent.has(key(m))) sent.set(key(m), m)

  const kept = new Set<string>()
  // no `allowed` here: parseWire would hand back the sent mention for a changed label, and a changed
  // label must read as text
  const segs: Seg[] = parseWire(text).map((s): Seg => {
    if (s.t !== 'mention') return s
    const mine = sent.get(key(s.m))
    if (!mine || mine.label !== s.m.label) return { t: 'text', v: `@${s.m.label}` }
    kept.add(key(mine))
    return { t: 'mention', m: mine }
  })

  const dropped = [...sent.values()].filter((m) => !kept.has(key(m)))
  return { doc: normalize(segs), dropped }
}
