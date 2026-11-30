// The composer's usage metrics (PRD 2026-11-28 "Success metrics"), through `LB | Composer Event`
// (6b0d2eda9077941300e4ec5c), which keeps one OBJ_lb_composer_event row per event. The user comes from
// the server. Fire and forget: a metric that fails never reaches the screen, and no message words
// are ever sent, only counts and short names (`composerEventProps` drops the rest here, and the
// automation drops them again on its side).
import { useCallback } from 'react'
import { useCallable } from './callable'
import { LB_COMPOSER_EVENT } from './callables'

/** The automation's closed list; anything else is refused there. */
export type ComposerEventName =
  | 'send'
  | 'improve'
  | 'improve_undo'
  | 'prompt_save'
  | 'prompt_use'
  | 'prompt_share'
  | 'offer_shown'
  | 'offer_accept'
  | 'offer_dismiss'

export type ComposerEventProps = Record<string, number | boolean | string | null | undefined>

/** keys that could carry what was written, never sent */
const WORDS = new Set(['text', 'message', 'body', 'content', 'prompt', 'words'])
/** the automation keeps a string only up to this long, so anything longer is likely words */
const SHORT = 64
const MAX_KEYS = 20

/** Counts, flags and short names only: a string over 64 characters, a key that names words, and anything else are dropped. */
export function composerEventProps(props: ComposerEventProps = {}): Record<string, number | boolean | string> {
  const out: Record<string, number | boolean | string> = {}
  for (const [key, value] of Object.entries(props)) {
    if (Object.keys(out).length >= MAX_KEYS) break
    if (!key || key.length > SHORT || WORDS.has(key.toLowerCase())) continue
    if (typeof value === 'number' ? Number.isFinite(value) : typeof value === 'boolean') out[key] = value as number | boolean
    else if (typeof value === 'string' && value.length <= SHORT) out[key] = value
  }
  return out
}

/** `track(event, props)`: returns at once and never throws. */
export function useComposerEvent() {
  const { call } = useCallable<{ success?: boolean; message?: string }, { event: ComposerEventName; props: Record<string, number | boolean | string> }>(
    LB_COMPOSER_EVENT,
    'The event could not be saved.',
  )
  return useCallback(
    (event: ComposerEventName, props?: ComposerEventProps) => {
      try {
        void call({ event, props: composerEventProps(props) }).catch(() => undefined)
      } catch {
        // a metric never breaks the box
      }
    },
    [call],
  )
}
