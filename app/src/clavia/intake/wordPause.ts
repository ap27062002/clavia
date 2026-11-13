// What the request page does while Word sync is paused (LB-561, legal-document.reconnect-editor).
//
// Word sync signs in to SharePoint through ONE workspace connection (Legal Document | SharePoint
// names it on every step), not the request's and not each person's. When its sign-in expires,
// every Word session of every document pauses (`editorFile.pausedAt`). Nothing in the app renews
// that connection: the page shows a popup that says what happened and what to do (the PM's answer,
// "popup with instructions on what to do"). A legal admin renews the connection in the platform;
// anyone else asks one. Then Check again runs SharePoint's catch-up (`op: "reconnect"`) for each of
// the request's paused documents. Pure, so ./wordPause.test.ts holds every rule.

import type { IntakeDocument } from '@/clavia/data/intake'

/** The workspace's SharePoint connection that Word sync signs in through, as the platform names it. */
export const WORD_SYNC_CONNECTION = { id: '6a5dd9741001c143f099d23d', name: 'sharepoint_INT', app: 'Microsoft SharePoint' } as const

/** The row's band while any of its Word files is paused; pressing its action reopens the popup. */
export const WORD_PAUSED_BAND = 'Word sync paused'
export const WORD_PAUSED_BAND_ACT = 'What to do'

/** The documents with at least one paused Word session. */
export const pausedDocuments = (docs: readonly IntakeDocument[]) => docs.filter((d) => d.wordSessions?.some((s) => s.paused))

/** The popup's words. A legal admin is told how to renew the connection; anyone else, to ask one. */
export function wordPauseWords(legalAdmin: boolean) {
  const { name, app } = WORD_SYNC_CONNECTION
  return {
    title: 'Word sync is paused',
    lead:
      'Clavia’s sign-in to SharePoint has expired, so edits made in Word aren’t coming back to Clavia, and comments made here aren’t reaching Word. ' +
      'This pauses Word sync for every document, not only this one.',
    steps: legalAdmin
      ? [
          `In the UnifyApps platform, open Connections and find the ${app} connection “${name}”. Word sync signs in through it.`,
          'Sign in to that connection again with the SharePoint account it was set up with.',
          'Come back here and press Check again. What changed while sync was paused then catches up.',
        ]
      : [
          `Ask a legal admin to renew the workspace’s ${app} connection, “${name}”, in the UnifyApps platform’s Connections.`,
          'Once they have, press Check again. What changed while sync was paused then catches up.',
        ],
    check: 'Check again',
    checking: 'Checking…',
    still: (why: string) => `Word sync is still paused. The SharePoint sign-in still isn’t working${why ? `: ${why}` : '.'}`,
    done: 'Word sync is back. What changed while it was paused has caught up.',
  }
}

/**
 * Check again: SharePoint's catch-up for each paused document, one after another (the automation
 * catches each paused version up in turn). `ok` only when every one caught up; otherwise the
 * reasons, so the popup can stay open and say why.
 */
export async function checkWordAgain(
  docs: readonly IntakeDocument[],
  reconnect: (input: { documentId: string }) => Promise<{ ok?: boolean; error?: string }>,
  failed: (failure: unknown) => string = () => 'no answer',
): Promise<{ ok: true } | { ok: false; why: string }> {
  const why: string[] = []
  for (const d of pausedDocuments(docs)) {
    try {
      const result = await reconnect({ documentId: d.id })
      if (result.ok !== true) why.push(`${d.title}: ${result.error || 'no answer'}`)
    } catch (failure) {
      why.push(`${d.title}: ${failed(failure)}`)
    }
  }
  return why.length ? { ok: false, why: why.join('; ') } : { ok: true }
}

/**
 * When the popup shows. It opens by itself once for each document that pauses, and closing it
 * leaves it closed for those; the row's band opens it again. `seen` holds the paused documents
 * the person has already been shown.
 */
export interface PausePopup {
  seen: readonly string[]
  open: boolean
}
export const PAUSE_POPUP_START: PausePopup = { seen: [], open: false }

export const pausePopupShows = (s: PausePopup, paused: readonly string[], legal: boolean) =>
  legal && paused.length > 0 && (s.open || paused.some((id) => !s.seen.includes(id)))

export const closePausePopup = (s: PausePopup, paused: readonly string[]): PausePopup => ({ seen: [...new Set([...s.seen, ...paused])], open: false })

export const reopenPausePopup = (s: PausePopup): PausePopup => ({ ...s, open: true })
