// The chat's prompt library (chat-thread.use-the-prompt-library, LB-1438, LB-1439), through the
// `LB | Prompt …` automations and `LB | Improve Prompt` (backend/docs/features/chat-input). A
// prompt is one record with an audience (dec.2026-11-28.a-prompt-is-one-record-with-an-audience):
// Only me, Restricted to named people, or Everyone at the workspace. Every signed-in person may use
// the library, whatever their role (the PM, 2026-12-01: "any role can create and edit prompts"); an
// automation that answers NOT_ALLOWED all the same makes the screen hide Prompts.
//
// Save carries the scope and the people itself, so one Save is the whole write: a new prompt, a
// changed one, and a house prompt edited into the person's own copy (the server makes the copy).
// `LB | Prompt Share` is not called — its answer (the access list with names) is drawn here from
// the people ids the List already gives the owner.
import { useSyncExternalStore } from 'react'
import { keepPreviousData, useInfiniteQuery, useQueryClient } from '@tanstack/react-query'
import { failureResult, useCallable, type AutomationOutcome } from './callable'
import { LB_IMPROVE_PROMPT, LB_PROMPT_DELETE, LB_PROMPT_LIST, LB_PROMPT_OFFER, LB_PROMPT_PIN, LB_PROMPT_SAVE } from './callables'

/* ───────────── what the automations take and give ───────────── */

export type PromptScope = 'ME' | 'RESTRICTED' | 'EVERYONE'

/** One prompt as `LB | Prompt List` gives it. `people` reaches its owner only. */
export interface Prompt {
  id: string
  name: string
  body: string
  /** `house`: the firm's; `own`: somebody's (mine, or shared with me) */
  kind: 'own' | 'house'
  scope: PromptScope
  people?: string[]
  isOwner: boolean
  canEdit: boolean
  canDelete: boolean
  pinned: boolean
  replacesId?: string | null
  updatedAt: number
}

/** Why an automation said no, as every `LB | Prompt …` names it. */
export type PromptRefusal = 'NOT_ALLOWED' | 'NOT_FOUND' | 'BAD_INPUT' | 'TOO_MANY' | 'CONFLICT' | 'FAILED'

type Outcome = AutomationOutcome & { reason?: PromptRefusal | string }

interface ListAnswer extends Outcome {
  pinned?: unknown[]
  rest?: unknown[]
  cursor?: string
  total?: number
}
interface ListInput {
  search: string
  cursor: string
  limit: number
}

interface SaveInput {
  id: string
  name: string
  body: string
  scope?: PromptScope
  people?: string[]
  expectedUpdatedAt?: string
}
interface SaveAnswer extends Outcome {
  prompt?: unknown
}

interface ImproveInput {
  mode: 'write' | 'edit'
  text: string
  body?: string
}
interface ImproveAnswer extends Outcome {
  /** `written` with `text`, or `cannot` (nothing usable came back: shake, say nothing) */
  outcome?: 'written' | 'cannot' | 'rewritten' | 'already_clear' | string
  text?: string
}

/** The reason a thrown refusal carries, or undefined for a call that never landed. */
export function refusalOf(failure: unknown): PromptRefusal | undefined {
  return failureResult<Outcome>(failure)?.reason as PromptRefusal | undefined
}

/* ───────────── pure helpers (tested) ───────────── */

const str = (v: unknown) => (typeof v === 'string' ? v : typeof v === 'number' ? String(v) : '')

/** One row of the List's answer, or null when it has no id. Unknown scopes read as Only me. */
export function toPrompt(raw: unknown): Prompt | null {
  const r = (raw ?? {}) as Record<string, unknown>
  const id = str(r.id)
  if (!id) return null
  const scope = str(r.scope).toUpperCase()
  return {
    id,
    name: str(r.name),
    body: str(r.body),
    kind: r.kind === 'house' ? 'house' : 'own',
    scope: scope === 'RESTRICTED' || scope === 'EVERYONE' ? scope : 'ME',
    ...(Array.isArray(r.people) ? { people: r.people.map(str).filter(Boolean) } : {}),
    isOwner: r.isOwner === true,
    canEdit: r.canEdit === true,
    canDelete: r.canDelete !== false,
    pinned: r.pinned === true,
    replacesId: str(r.replacesId) || null,
    updatedAt: typeof r.updatedAt === 'number' ? r.updatedAt : Number(r.updatedAt) || 0,
  }
}

/**
 * The library as it is drawn: pinned rows above the divider in the server's order (pin time), the
 * rest below. A row in both (a page boundary moved under a pin) shows once, pinned.
 */
export function libraryRows(pages: readonly { pinned: Prompt[]; rest: Prompt[] }[]): { pinned: Prompt[]; rest: Prompt[] } {
  const pinned: Prompt[] = []
  const seen = new Set<string>()
  // the pinned list comes whole on every page; the first page's is the one to draw
  for (const p of pages[0]?.pinned ?? []) if (!seen.has(p.id) && seen.add(p.id)) pinned.push(p)
  const rest: Prompt[] = []
  for (const page of pages) for (const p of page.rest) if (!p.pinned && !seen.has(p.id) && seen.add(p.id)) rest.push(p)
  return { pinned, rest }
}

/**
 * What Save answers, as the screen uses it: the saved name (the name as the server stored it, else
 * the name sent; no name is ever made up, and Save is greyed until the Name holds text, per
 * chat-thread.use-the-prompt-library.r.a-prompt-is-saved-only-with-a-name) and the saved prompt, or
 * null when the answer carries no id.
 */
export function savedOf(raw: unknown, sentName: string): { name: string; prompt: Prompt | null } {
  return { name: str((raw as { name?: unknown } | undefined)?.name) || sentName, prompt: toPrompt(raw) }
}

/** The first `[placeholder]` in a prompt, as the range to select, or null when there is none. */
export function firstPlaceholder(body: string): { from: number; to: number } | null {
  const m = /\[[^\]\n]+\]/.exec(body)
  return m ? { from: m.index, to: m.index + m[0].length } : null
}

/** The shortest message the save offer considers: 22 characters and 4 words (r.the-save-offer-comes-after-sending-and-once). */
export const OFFER_MIN_CHARS = 22
export const OFFER_MIN_WORDS = 4

/** Whether a sent message is long enough to ask the server about the offer at all. */
export function offerEligible(text: string): boolean {
  const t = text.trim()
  return t.length >= OFFER_MIN_CHARS && t.split(/\s+/).filter(Boolean).length >= OFFER_MIN_WORDS
}

/** The sharing row's and the footer's running summary of who has access. */
export function accessSummary(scope: PromptScope, people: readonly { name: string }[], workspace?: string): string {
  if (scope === 'EVERYONE') return `Everyone at ${workspace?.trim() || 'the workspace'} can use it`
  if (scope === 'ME') return 'Only you can use it'
  if (!people.length) return NOBODY_YET
  const names = people.map((p) => p.name)
  if (names.length === 1) return `You and ${names[0]} can use it`
  if (names.length === 2) return `You, ${names[0]} and ${names[1]} can use it`
  return `You, ${names[0]} and ${names.length - 1} others can use it`
}

/** Restricted with nobody on it (chat-thread.use-the-prompt-library.t.nobody-yet). */
export const NOBODY_YET = 'Nobody yet - choose who'

export const SCOPE_LABEL: Record<PromptScope, string> = {
  ME: 'Only me',
  RESTRICTED: 'Restricted',
  EVERYONE: 'Everyone at the workspace',
}

/**
 * The delete card's words, as the chat input prototype writes them: an own prompt goes for good, a
 * house or shared one only from this person's shelf.
 */
export function deleteWording(p: Pick<Prompt, 'name' | 'isOwner'>): { title: string; lead: string; action: string; done: string } {
  return {
    title: `Delete “${p.name}”?`,
    lead: p.isOwner ? 'It goes off your shelf for good. This cannot be undone.' : 'It goes off your shelf. It stays with everyone else.',
    action: 'Delete prompt',
    done: `“${p.name}” removed from your prompts.`,
  }
}

/** The library's search, as the server is sent it: trimmed, and short enough to be a search. */
export const searchParam = (q: string) => q.trim().slice(0, 200)

/* ───────────── who may use it ───────────── */

// The first List that answers NOT_ALLOWED hides the Prompts control and the offer for the rest of
// the page's life: the server, not the screen, is the last word on who may use the library.
let refused = false
const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
export function markLibraryRefused() {
  if (refused) return
  refused = true
  listeners.forEach((fn) => fn())
}
export function useLibraryRefused(): boolean {
  return useSyncExternalStore(subscribe, () => refused, () => refused)
}

/* ───────────── composer events ───────────── */

/** What the library tells the composer's success metrics (counts only, never words). */
export type PromptEvent = 'prompt_library_opened' | 'prompt_used' | 'prompt_saved' | 'prompt_pinned' | 'prompt_deleted' | 'prompt_offer_shown' | 'prompt_offer_accepted' | 'prompt_offer_dismissed'

/**
 * The library's events as `LB | Composer Event`'s closed list names them; the ones it has no name for
 * (opened, pinned, deleted) are not sent. A save to anyone but the owner also counts as a share.
 */
export function composerEventsFor(e: PromptEvent, detail?: Record<string, string | number | boolean>) {
  const named = {
    prompt_used: 'prompt_use',
    prompt_saved: 'prompt_save',
    prompt_offer_shown: 'offer_shown',
    prompt_offer_accepted: 'offer_accept',
    prompt_offer_dismissed: 'offer_dismiss',
  } as const
  const name = named[e as keyof typeof named]
  if (!name) return []
  const shared = e === 'prompt_saved' && detail?.scope && detail.scope !== 'ME'
  return shared ? [name, 'prompt_share' as const] : [name]
}

// the composer sets this to its LB_COMPOSER_EVENT sender while it is on screen
let sink: ((e: PromptEvent, detail?: Record<string, string | number | boolean>) => void) | null = null
export function setPromptEventSink(fn: typeof sink) {
  sink = fn
  // a composer that goes away clears only its own sender, never a newer one's
  return () => {
    if (sink === fn) sink = null
  }
}
export function promptEvent(e: PromptEvent, detail?: Record<string, string | number | boolean>) {
  try {
    sink?.(e, detail)
  } catch {
    // a metric never breaks the screen
  }
}

/* ───────────── the calls ───────────── */

export const PROMPT_LIST_KEY = 'lb-prompt-list'
const PAGE = 50

/** The library for `search`, a page at a time. `enabled` is the library being open. */
export function usePromptList(search: string, enabled: boolean) {
  const { call } = useCallable<ListAnswer, ListInput>(LB_PROMPT_LIST, 'Your prompts could not be loaded.')
  const q = searchParam(search)
  const query = useInfiniteQuery({
    queryKey: [PROMPT_LIST_KEY, q],
    initialPageParam: '',
    enabled,
    staleTime: 30_000,
    retry: (n, e) => !refusalOf(e) && n < 1,
    placeholderData: keepPreviousData,
    queryFn: async ({ pageParam }) => {
      try {
        const a = await call({ search: q, cursor: pageParam, limit: PAGE })
        const rows = (xs: unknown[] | undefined) => (xs ?? []).map(toPrompt).filter((p): p is Prompt => !!p)
        return { pinned: rows(a.pinned), rest: rows(a.rest), cursor: str(a.cursor) }
      } catch (e) {
        if (refusalOf(e) === 'NOT_ALLOWED') markLibraryRefused()
        throw e
      }
    },
    getNextPageParam: (last) => last.cursor || undefined,
  })
  const rows = libraryRows(query.data?.pages ?? [])
  return {
    ...rows,
    loading: query.isPending && enabled,
    // the rows shown are the last search's, kept while this one reads
    stale: query.isPlaceholderData,
    // a new search shows the last answer, faded, until its own comes
    searching: query.isFetching && !query.isFetchingNextPage,
    error: query.error,
    refetch: () => void query.refetch(),
    more: () => {
      if (query.hasNextPage && !query.isFetchingNextPage) void query.fetchNextPage()
    },
  }
}

/** Saving, pinning and deleting; each refreshes the library, and each throws a refusal with its words. */
export function usePromptWrites() {
  const qc = useQueryClient()
  // 'all': the library is usually closed when a save lands, and the shared client does not refetch
  // a stale list when it opens again, so the closed one is read again now
  const refresh = () => void qc.invalidateQueries({ queryKey: [PROMPT_LIST_KEY], refetchType: 'all' })
  const save = useCallable<SaveAnswer, SaveInput>(LB_PROMPT_SAVE, 'The prompt could not be saved.')
  const pin = useCallable<Outcome, { id: string; pinned: boolean }>(LB_PROMPT_PIN, 'The prompt could not be pinned.')
  const del = useCallable<Outcome & { removed?: 'deleted' | 'hidden' }, { id: string }>(LB_PROMPT_DELETE, 'The prompt could not be deleted.')
  return {
    save: async (input: SaveInput) => {
      const a = await save.call(input)
      refresh()
      return savedOf(a.prompt, input.name)
    },
    pin: async (id: string, pinned: boolean) => {
      await pin.call({ id, pinned })
      refresh()
    },
    remove: async (id: string) => {
      const a = await del.call({ id })
      refresh()
      return a.removed === 'hidden' ? 'hidden' : 'deleted'
    },
  }
}

/** Write with AI (`write`, from a description) and Edit with AI (`edit`, an instruction on the body). */
export function useWriteWithAi() {
  const { call, isPending } = useCallable<ImproveAnswer, ImproveInput>(LB_IMPROVE_PROMPT, 'The prompt could not be written.')
  return {
    working: isPending,
    /** the written text, or null for `cannot` */
    run: async (input: ImproveInput): Promise<string | null> => {
      const a = await call(input)
      const text = str(a.text).trim()
      return a.outcome === 'written' && text ? text : null
    },
  }
}

/** The save offer's three asks: check after a send, accept, dismiss. */
export function useOfferCalls() {
  const { call } = useCallable<Outcome & { show?: boolean }, { action: 'check' | 'accept' | 'dismiss'; text: string }>(
    LB_PROMPT_OFFER,
    'The offer could not be checked.',
  )
  return {
    check: async (text: string) => (await call({ action: 'check', text })).show === true,
    answer: (action: 'accept' | 'dismiss') => call({ action, text: '' }),
  }
}
