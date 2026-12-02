// What each clause card has done this pane session, kept outside React.
//
// The cards are portalled into the copilot's thread, and the copilot remounts its messages freely
// (a chat switch, the history drawer, a tab switch away from Ask and back). Card state held in the
// card component would be lost each time — an applied clause would offer Apply again, with no
// Undo. So it lives here, keyed by the card's message id, the way the playbook review keeps its
// records in ../../review/session/store.ts. Nothing is saved: reloading the pane starts clean,
// as the review does.

import { useSyncExternalStore } from 'react'

import type { ClauseRecords } from '@/word/engine/types'

import type { CardStrength } from './cardModel'

export interface CardState {
  /** The option the switch shows. Unset until the reader picks one. */
  selected?: CardStrength
  /** The option last applied. The undo is built from it, whatever the switch shows by then. */
  applied?: CardStrength
  /** That option's own name, when it has one (a proposal card's), for telling the agent what was applied. */
  appliedLabel?: string
  /** What this card's applies and undos left in the document: the engine's records. */
  records: ClauseRecords
  /** A write is running in Word. */
  pending: boolean
  dismissed: boolean
  /** An undo Word did not finish, in words for the reader. */
  undoError?: string
  /** The card's title, kept with its state so a host can tell the agent which card the person reviewed. */
  subject?: string
}

const EMPTY: CardState = { records: {}, pending: false, dismissed: false }

const states = new Map<string, CardState>()
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function readCard(messageId: string): CardState {
  return states.get(messageId) ?? EMPTY
}

export function updateCard(messageId: string, change: (state: CardState) => Partial<CardState>) {
  const state = readCard(messageId)
  states.set(messageId, { ...state, ...change(state) })
  listeners.forEach((listener) => {
    listener()
  })
}

/** Every card that has a state this pane session, by message id: what the person applied, dismissed or saw fail. */
export function allCards(): [string, CardState][] {
  return [...states.entries()]
}

export function useCardState(messageId: string): CardState {
  return useSyncExternalStore(subscribe, () => readCard(messageId))
}
