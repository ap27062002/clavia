// The Ask Clavia clause card, as data: which copilot messages are cards, and what one says.
//
// WHERE THE CARD COMES FROM. After its short verdict, the Ask Clavia agent calls a card tool. The
// tool posts a Bot message that carries no prose, only `interfaceDetails`: a no-code page of the
// ChargePoint add-in (interface "microsoft-addins-unify", page slug "doc-suggestions") and the
// inputs to draw it with. The no-code copilot draws that page; the SDK copilot this pane mounts
// does not, and leaves an empty `[data-message-id]` element where the message belongs. So the
// pane reads the message itself and draws the card in React (./AskClauseCards.tsx).
//
// THE INPUTS ARE THE AGENT'S, NOT A CONTRACT WE OWN. Only `subject`, `original_clause_text`,
// `findings` and `options` were seen on a live message. The card tool's input schema also allows
// assessment, risk, confidence, response, match, matched_provision, basis, jurisdiction_note,
// what_it_does, watch_items, actions and an option's description, so each is read when present
// and simply left out when not. Nothing here assumes a field the agent may skip.
//
// `diffHtml` IS READ BY NOBODY. Each option carries the server's own redline as HTML. Drawing it
// would mean `dangerouslySetInnerHTML` on text an agent wrote; the card draws its own redline from
// the two plain wordings instead (./clauseDiff.ts).

import type { CopilotMessage } from '@unifyapps/app-builder-sdk/hooks/copilot'

/** The ChargePoint add-in's Doc Suggestions page, which the card tool's messages point at. */
export const DOC_SUGGESTIONS_SLUG = 'doc-suggestions'
export const DOC_SUGGESTIONS_PAGE_ID = 'e_6ad0b181e9bc1433da9bd5e8'

export type CardStrength = 'strong' | 'moderate' | 'light'

/** The switch, in order: the agent leads with Strong, so it comes first. */
export const CARD_STRENGTHS: CardStrength[] = ['strong', 'moderate', 'light']

export const CARD_STRENGTH_LABEL: Record<CardStrength, string> = {
  strong: 'Strong',
  moderate: 'Moderate',
  light: 'Light',
}

export interface CardOption {
  strength: CardStrength
  /** What the clause becomes. '' when the option deletes the clause. */
  wording: string
  /** The option removes the clause outright; its wording was a bracketed note, not clause text. */
  isDeletion: boolean
  description?: string
  /**
   * The option's own name, shown in place of its strength. A proposal from `propose_doc_edits`
   * (./proposalCards.ts) names its wordings itself ("Mutual cap", "Option 2"); the card tool's
   * options have none and show Strong, Moderate or Light.
   */
  label?: string
}

/** What the card's switch calls an option: its own name when it has one, else its strength. */
export const optionLabel = (option: CardOption) => option.label ?? CARD_STRENGTH_LABEL[option.strength]

export interface ClauseCardModel {
  /** The copilot message the card belongs to: its key, and where the card is placed. */
  messageId: string
  subject: string
  /** analysis, or another kind the agent names; shown as a chip. */
  type?: string
  /** replacement, or another; the engine works the same either way, so it is only kept. */
  operation?: string
  /** The clause as the document reads it now. The engine finds the clause by it. */
  originalText: string
  findings: string[]
  options: CardOption[]
  assessment?: string
  risk?: string
  confidence?: string
  response?: string
  match?: string
  matchedProvision?: string
  basis?: string
  jurisdictionNote?: string
  whatItDoes: string[]
  watchItems: string[]
  actions: string[]
}

type InterfaceDetails = { slug?: unknown; pageId?: unknown; pageInputs?: unknown }

function detailsOf(message: CopilotMessage): InterfaceDetails | undefined {
  const details = message.interfaceDetails as InterfaceDetails | undefined
  return details && typeof details === 'object' ? details : undefined
}

/** Whether a copilot message is a Doc Suggestions card, by the page it points at. */
export function isClauseCardMessage(message: CopilotMessage): boolean {
  const details = detailsOf(message)
  if (!details) return false
  return details.slug === DOC_SUGGESTIONS_SLUG || details.pageId === DOC_SUGGESTIONS_PAGE_ID
}

/** A value as one line of text: strings trimmed, numbers and booleans spelled, anything else dropped. */
function text(value: unknown): string | undefined {
  if (typeof value === 'string') return value.trim() || undefined
  if (typeof value === 'number' || typeof value === 'boolean') return String(value)
  return undefined
}

/**
 * A list of short lines. The schema says string[], but an agent may hand over one string, or
 * objects for actions; a string becomes one line, and an object gives the first wording it has.
 */
function lines(value: unknown): string[] {
  const items = Array.isArray(value) ? value : value === undefined || value === null ? [] : [value]
  return items
    .map((item) => {
      if (item && typeof item === 'object') {
        const row = item as Record<string, unknown>
        return text(row.label) ?? text(row.text) ?? text(row.title) ?? text(row.description)
      }
      return text(item)
    })
    .filter((line): line is string => Boolean(line))
}

/**
 * Whether an option's wording is a note saying the clause goes, not wording for it.
 *
 * The agent writes a deletion as a bracketed note — "[Section 7 (Remedies) deleted in its
 * entirety. No remedies provision.]" — in the field that otherwise holds the new clause. Applied
 * as written, that note would be typed into the contract. So a wording that is WHOLLY one
 * bracketed note, and the note speaks of deleting, means "delete the clause". A wording that
 * merely contains brackets (a "[Party]" placeholder, a cross-reference) is clause text and stays.
 * (An empty wording is the agent's other way of saying the same; `toOption` reads that.)
 */
export function isDeletionNote(wording: string): boolean {
  const note = /^\s*\[([^[\]]*)\]\s*$/.exec(wording)
  return Boolean(note && /delet/i.test(note[1]))
}

function toOption(raw: unknown): CardOption | undefined {
  if (!raw || typeof raw !== 'object') return undefined
  const row = raw as Record<string, unknown>
  const strength = text(row.strength)?.toLowerCase()
  if (!CARD_STRENGTHS.includes(strength as CardStrength)) return undefined
  const updated = typeof row.updated_clause === 'string' ? row.updated_clause : ''
  // The agent writes a deletion two ways: the bracketed note, or no wording at all. The second was
  // seen live (2026-11-01): a Strong option with `updated_clause: ""`, whose own server redline
  // struck the whole clause and inserted nothing. So an empty wording deletes too; the card says
  // "Deletes the clause" over a fully struck redline, so the reader sees it before applying.
  const isDeletion = isDeletionNote(updated) || !updated.trim()
  const wording = isDeletion ? '' : updated.trim()
  const description = text(row.description)
  return { strength: strength as CardStrength, wording, isDeletion, ...(description ? { description } : {}) }
}

/** One message as a card, or nothing when it is not one or has nothing to show. */
export function toClauseCard(message: CopilotMessage): ClauseCardModel | undefined {
  if (!isClauseCardMessage(message) || !message.messageId) return undefined
  const inputs = detailsOf(message)?.pageInputs
  if (!inputs || typeof inputs !== 'object') return undefined
  const input = inputs as Record<string, unknown>

  // one option per strength, the first the agent gave, in the switch's order
  const byStrength = new Map<CardStrength, CardOption>()
  for (const raw of Array.isArray(input.options) ? input.options : []) {
    const option = toOption(raw)
    if (option && !byStrength.has(option.strength)) byStrength.set(option.strength, option)
  }
  const options = CARD_STRENGTHS.flatMap((strength) => {
    const option = byStrength.get(strength)
    return option ? [option] : []
  })

  const optional = {
    type: text(input.type),
    operation: text(input.operation),
    assessment: text(input.assessment),
    risk: text(input.risk),
    confidence: text(input.confidence),
    response: text(input.response),
    match: text(input.match),
    matchedProvision: text(input.matched_provision),
    basis: text(input.basis),
    jurisdictionNote: text(input.jurisdiction_note),
  }
  return {
    messageId: message.messageId,
    subject: text(input.subject) ?? 'Clause suggestion',
    originalText: typeof input.original_clause_text === 'string' ? input.original_clause_text.trim() : '',
    findings: lines(input.findings),
    options,
    whatItDoes: lines(input.what_it_does),
    watchItems: lines(input.watch_items),
    actions: lines(input.actions),
    ...Object.fromEntries(Object.entries(optional).filter(([, value]) => value !== undefined)),
  }
}

/**
 * What the card's "Reasoning" section says, as short paragraphs, in reading order: why the
 * chosen wording, what is wrong with the clause, the agent's notes, then what the clause does,
 * what to watch for and what to do next. Every field the card reads is here; the card shows it
 * folded away under the redline, as the ChargePoint add-in does, instead of always open.
 * A list becomes one paragraph per line, with its heading on the first.
 */
export function reasoningFor(card: ClauseCardModel, option?: CardOption): string[] {
  const notes: [string, string | undefined][] = [
    ['Assessment', card.assessment],
    ['Risk', card.risk],
    ['Confidence', card.confidence],
    ['Response', card.response],
    ['Match', card.match],
    ['Matched provision', card.matchedProvision],
    ['Basis', card.basis],
    ['Jurisdiction', card.jurisdictionNote],
  ]
  const headed = (heading: string, items: string[]) => items.map((item, index) => (index === 0 ? `${heading}: ${item}` : item))
  return [
    ...(option?.description ? [option.description] : []),
    ...card.findings,
    ...notes.flatMap(([label, value]) => (value ? [`${label}: ${value}`] : [])),
    ...headed('What it does', card.whatItDoes),
    ...headed('Watch for', card.watchItems),
    ...headed('Next steps', card.actions),
  ]
}

/** Every card in a conversation's messages, in the order they were posted. */
export function cardsIn(messages: CopilotMessage[]): ClauseCardModel[] {
  const sorted = [...messages].sort((a, b) => (a.createdTime ?? 0) - (b.createdTime ?? 0))
  return sorted.flatMap((message) => {
    const card = toClauseCard(message)
    return card ? [card] : []
  })
}

/**
 * The cards known so far, with a fresh read folded in. A read covers only the latest page, so a
 * card read earlier and not on this page is kept; one on both is replaced by the newer copy.
 */
export function mergeCards(had: ClauseCardModel[], fresh: ClauseCardModel[]): ClauseCardModel[] {
  const freshById = new Map(fresh.map((card) => [card.messageId, card]))
  const hadIds = new Set(had.map((card) => card.messageId))
  // a card keeps its place when it is read again; new ones go after
  const merged = [
    ...had.map((card) => freshById.get(card.messageId) ?? card),
    ...fresh.filter((card) => !hadIds.has(card.messageId)),
  ]
  const same = merged.length === had.length && merged.every((card, index) => sameCard(card, had[index]))
  return same ? had : merged
}

function sameCard(a: ClauseCardModel, b: ClauseCardModel | undefined): boolean {
  return Boolean(b) && JSON.stringify(a) === JSON.stringify(b)
}
