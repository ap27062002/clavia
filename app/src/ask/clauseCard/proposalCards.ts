// Clause cards for the edits `propose_doc_edits` hands back (LB-1077,
// google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards).
//
// WHY THESE ARE NOT READ FROM THE CONVERSATION. The card tool's cards are interface messages the
// pane reads back from the chat (./AskClauseCards.tsx). A proposal is not: `propose_doc_edits` is
// a client tool, run IN THIS PAGE (documentHost/web/clientTools.ts), and its answer is only a tool
// result, which the copilot draws as nothing. So the tool keeps the edits it passed when it runs,
// here, and the pane draws them as the same ClauseCard, with Apply (three ways), Undo, Dismiss and
// the card store, so <user_reviewed_edits> reports them as it reports the other cards.
//
// ONE CARD PER EDIT, keyed `proposal:<tool call id>:<edit id>`, so a call answered twice (the
// watchdog's second ask) gives the same cards, never two. Kept for this pane session only, as the
// card store is: a reload starts clean, and another chat drops them.
//
// THE CLAUSE IS THE PHRASE. `old_text` is the words that change plus enough to be unique, and the
// card hands exactly those to Apply; the Google engine finds them inside their paragraph and
// writes only there. Not the whole paragraph: a paragraph read when the edit was proposed is stale
// once anything else in it changes (another card applied, someone typing), and Apply would then
// suggest putting those words back. A phrase that is no longer there is refused, writing nothing.

import { useEffect, useSyncExternalStore } from 'react'

import type { ProposedEdit } from '@/documentHost/web/askTools'
import { appliedIn } from '@/review/logic/wordRecords'

import { CARD_STRENGTHS, type CardOption, type ClauseCardModel, mergeCards } from './cardModel'
import { readCard } from './cardStore'
import { cardClauseId } from './clauseDiff'

/** The prefix of every proposal card's id: it never has a row in the copilot's thread. */
export const PROPOSAL_PREFIX = 'proposal:'

export const isProposalCard = (messageId: string) => messageId.startsWith(PROPOSAL_PREFIX)

/** The name a lone wording goes by on the card's chip. */
const LONE_LABEL = 'Proposed'

/** The longest name an option's chip shows; a longer one is cut with an ellipsis. */
export const MAX_LABEL = 30

const clampLabel = (label: string) => (label.length > MAX_LABEL ? `${label.slice(0, MAX_LABEL - 1).trimEnd()}…` : label)

/** Every wording the edit offers: new_text, then each alternative. */
function allWordings(edit: ProposedEdit): { label?: string; text: string }[] {
  const alternatives = Array.isArray(edit.alternatives) ? edit.alternatives.filter((a) => typeof a?.text === 'string') : []
  return [{ label: edit.new_text_label, text: edit.new_text }, ...alternatives]
}

/**
 * How many of an edit's wordings the card leaves off: the switch has three places (Strong,
 * Moderate, Light). The tool says so in its answer, so the agent knows they were not shown.
 */
export const droppedWordings = (edit: ProposedEdit) => Math.max(0, allWordings(edit).length - CARD_STRENGTHS.length)

/** The wordings on offer, in order: new_text, then each alternative, at most one per card strength. */
function wordingsOf(edit: ProposedEdit): { label?: string; text: string }[] {
  const all = allWordings(edit)
  return all.slice(0, CARD_STRENGTHS.length).map((wording, index) => ({
    text: wording.text,
    label: clampLabel(wording.label?.trim() || (all.length > 1 ? `Option ${String(index + 1)}` : LONE_LABEL)),
  }))
}

/** One edit as a card: the words it changes, and each wording offered for them. */
export function proposalCard(key: string, edit: ProposedEdit & { id: string }): ClauseCardModel {
  const options: CardOption[] = wordingsOf(edit).map((wording, index) => {
    const isDeletion = !wording.text.trim()
    return { strength: CARD_STRENGTHS[index], wording: isDeletion ? '' : wording.text, isDeletion, label: wording.label }
  })
  const reasoning = typeof edit.reasoning === 'string' ? edit.reasoning.trim() : ''
  return {
    messageId: `${PROPOSAL_PREFIX}${key}:${edit.id}`,
    subject: edit.change_summary?.trim() || edit.section?.trim() || 'Proposed edit',
    originalText: edit.old_text,
    findings: reasoning ? [reasoning] : [],
    options,
    whatItDoes: [],
    watchItems: [],
    actions: [],
  }
}

/** The cards for one `propose_doc_edits` answer's edits. */
export function proposalCardsFrom(key: string, edits: (ProposedEdit & { id: string })[]): ClauseCardModel[] {
  return edits.map((edit) => proposalCard(key, edit))
}

// ---------- the store ----------

let cards: ClauseCardModel[] = []
/** The conversation the cards were proposed in; undefined until the pane names one. */
let owner: string | undefined
const listeners = new Set<() => void>()
const emit = () => {
  listeners.forEach((listener) => {
    listener()
  })
}

/** Keeps a proposal's cards; the same card again (the same call answered twice) replaces itself. */
export function addProposalCards(fresh: ClauseCardModel[]) {
  // the same edit proposed again in a later call, while its card still waits for the person, is
  // not drawn twice: the waiting card stays, with whatever the person picked on it
  const waiting = cards.filter((card) => !isSettled(card.messageId))
  const added = fresh.filter((card) => !waiting.some((had) => had.messageId !== card.messageId && sameProposal(had, card)))
  const next = mergeCards(cards, added)
  if (next === cards) return
  cards = next
  emit()
}

/** The same change: the same words found, and the same wordings on offer. */
function sameProposal(a: ClauseCardModel, b: ClauseCardModel): boolean {
  const wordings = (card: ClauseCardModel) => JSON.stringify(card.options.map((option) => [option.wording, option.isDeletion]))
  return a.originalText === b.originalText && wordings(a) === wordings(b)
}

/** The person applied the card (and it landed), or dismissed it. */
function isSettled(messageId: string): boolean {
  const state = readCard(messageId)
  return appliedIn(state.records).has(cardClauseId(messageId)) || state.dismissed
}

export function proposalCards(): ClauseCardModel[] {
  return cards
}

/** A new chat: the last one's proposals go. */
export function clearProposalCards() {
  owner = undefined
  if (!cards.length) return
  cards = []
  emit()
}

/**
 * The open conversation, as the pane knows it. Proposals made before the chat had an id (its first
 * turn) are its own; another chat's id drops them. An id not known yet (a remount, a chat still
 * loading) changes nothing.
 */
export function claimProposalCards(caseId: string | undefined) {
  if (!caseId) return
  if (owner !== undefined && owner !== caseId) {
    owner = caseId
    if (cards.length) {
      cards = []
      emit()
    }
    return
  }
  owner = caseId
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

/** The proposal cards of the open conversation. */
export function useProposalCards(caseId: string | undefined): ClauseCardModel[] {
  useEffect(() => {
    claimProposalCards(caseId)
  }, [caseId])
  return useSyncExternalStore(subscribe, proposalCards)
}
