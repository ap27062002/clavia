// Improve Prompt (chat-thread.improve-an-ask), through `LB | Improve Prompt` (6b0d2aea9077941300d37284).
// The model rewrites the person's ask into the five-part prose shape (r.a-rewrite-is-five-parts-as-prose)
// and says itself when the box already reads that way, whoever wrote it
// (dec.2026-11-29.improve-prompt-knows-the-five-part-shape-whoever-wrote-it). The same automation also
// answers Write with AI (`write`) and Edit with AI (`edit`); this wrapper takes any of the three modes.
//
// The answer is `{success, reason, message, outcome, text, parts}`. A blank text or a bad mode is
// `success: false` (thrown by `useCallable`); a model that answers nothing usable is `success: false`
// with reason FAILED. Everything else is one of the outcomes below, read by `improveVerdict`.
import { useCallback } from 'react'
import { useCallable } from './callable'
import { LB_IMPROVE_PROMPT } from './callables'
import { withTimeLimit } from './repositoryImport'

export type ImproveMode = 'improve' | 'write' | 'edit'
/** where the composer is drawn (dec.2026-11-29.improve-prompt-is-in-every-box-the-composer-draws) */
export type ImproveSurface = 'new_chat' | 'thread' | 'build_with_ai'

/** A source or tag chip picked above the box: the rewrite never says the opposite of it (dec.2026-11-29.a-rewrite-keeps-the-persons-own-ask). */
export interface ImproveSource {
  kind: string
  id: string
  label: string
}

export interface ImproveInput {
  mode: ImproveMode
  text: string
  /** the prompt an `edit` changes */
  body?: string
  sources?: ImproveSource[]
  hasAttachments?: boolean
  surface?: ImproveSurface
}

type ImproveResult = {
  success?: boolean
  message?: string
  reason?: string
  outcome?: string
  text?: string
  parts?: string[]
}

/** What one press comes to, for the screen. */
export type ImproveVerdict =
  | { kind: 'rewrite'; text: string }
  /** the box already reads in the five-part shape */
  | { kind: 'already' }
  /** a rewrite would change nothing: shake, say nothing */
  | { kind: 'same' }
  /** not a request a legal assistant could run */
  | { kind: 'cannot' }

/** The screen's words (r.improve-prompt-is-never-dead-and-says-why). */
export const IMPROVE_EMPTY = 'Write the question first — then I will tidy it.'
export const IMPROVE_ALREADY = 'That prompt is already as clear as Clavia can make it.'
export const IMPROVE_CANNOT = "Clavia couldn't improve this one."
export const IMPROVE_FAILED = "Couldn't improve this right now. Try again."
/** dec.2026-11-29.improve-prompt-while-dictating-shakes-and-says-to-finish: the toast names the way out */
export const IMPROVE_DICTATING = 'Finish dictating first — then I will tidy it.'

/** A rewrite that has not answered in this long counts as failed. */
export const IMPROVE_TIME_LIMIT_MS = 15_000

/**
 * Read one answer. An outcome this screen does not know, or a rewrite with no words, throws: the
 * box must not be emptied by an answer that only looks like a success.
 */
export function improveVerdict(result: ImproveResult, before: string): ImproveVerdict {
  const text = (result.text ?? '').trim()
  switch (result.outcome) {
    case 'rewritten':
    case 'written':
      if (!text) throw new Error('The rewrite came back empty.')
      return text === before.trim() ? { kind: 'same' } : { kind: 'rewrite', text }
    case 'already_clear':
      return { kind: 'already' }
    case 'no_change':
      return { kind: 'same' }
    case 'cannot':
      return { kind: 'cannot' }
    default:
      throw new Error(`Unknown Improve Prompt outcome: ${String(result.outcome)}`)
  }
}

/** The chips that go with a rewrite: tags (`kind:id`) and the Web / Deep research sources. Other chips are not sources. */
export function improveSources(chips: readonly { kind: string; label: string; tagId?: string; key?: string }[]): ImproveSource[] {
  const out: ImproveSource[] = []
  for (const c of chips) {
    if (c.kind === 'tag' && c.tagId) {
      const at = c.tagId.indexOf(':')
      out.push(at > 0 ? { kind: c.tagId.slice(0, at), id: c.tagId.slice(at + 1), label: c.label } : { kind: 'tag', id: c.tagId, label: c.label })
    } else if (c.kind === 'src' && c.key) {
      out.push({ kind: c.key, id: c.key, label: c.label })
    }
  }
  return out
}

/**
 * Run one rewrite. Resolves to a verdict, or throws: a refusal, a call that never landed, or one
 * that took longer than `IMPROVE_TIME_LIMIT_MS`. The caller drops an answer that lands after it
 * stopped waiting.
 */
export function useImprovePrompt() {
  const { call } = useCallable<ImproveResult, Record<string, unknown>>(LB_IMPROVE_PROMPT, IMPROVE_FAILED)
  return useCallback(
    async (input: ImproveInput): Promise<ImproveVerdict> => {
      const answer = await withTimeLimit(
        call({
          mode: input.mode,
          text: input.text,
          ...(input.body !== undefined ? { body: input.body } : {}),
          sources: input.sources ?? [],
          hasAttachments: input.hasAttachments === true,
          surface: input.surface ?? 'new_chat',
        }),
        IMPROVE_TIME_LIMIT_MS,
        'Improve Prompt took too long.',
      )
      return improveVerdict(answer, input.mode === 'edit' ? (input.body ?? '') : input.text)
    },
    [call],
  )
}
