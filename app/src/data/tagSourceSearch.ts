// The read behind the chat box's @ menu and the Source picker: `LB | Tag Source Search`
// (6b0d2be59e14ed1e16e3a1f8), through data source e_6b0d3f92759b3f1c23f81552
// (chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out,
// dec.2026-11-29.the-at-menu-lists-every-source-kind-that-has-items-and-only-playbooks-fill-today).
//
// For each kind asked it answers up to `perKind` rows matching `query` by name, newest first, and
// the kind's `total`, read as the signed-in person: live playbooks they may see (keyed by
// `playbook_key`), templates listed as Published for them, the chat's artifacts (or their own),
// review tables (none stored yet: total 0) and one fixed Web search row. One kind that fails is
// named in `failedKinds` and the rest still answer; a bad request is `success: false`, thrown by
// `useCallable`. `cursor` pages one kind only.
import { useCallback } from 'react'

import { type AutomationOutcome, useCallable } from './callable'
import { LB_TAG_SOURCE_SEARCH } from './callables'

/** The kinds as the automation names them, in the Source picker's tab order. */
export const SEARCH_KINDS = ['web', 'playbook', 'template', 'review_table', 'artifact'] as const
export type SearchKind = (typeof SEARCH_KINDS)[number]

/** The automation's own bounds for `perKind`. */
export const PER_KIND_MAX = 50

export interface SearchItem {
  id: string
  kind: SearchKind
  name: string
  subtitle?: string
  icon?: string
}

export interface SearchGroup {
  kind: SearchKind
  total: number
  items: SearchItem[]
}

export interface FailedKind {
  kind: SearchKind
  message: string
}

export type TagSearchResult = AutomationOutcome & {
  groups?: unknown[]
  cursor?: string
  failedKinds?: unknown[]
}

export interface TagSearchInput {
  query?: string
  kinds?: readonly SearchKind[]
  perKind?: number
  cursor?: string
  chatId?: string
}

/** What the automation answered, checked: groups in tab order, the next page's cursor, the kinds that failed. */
export interface TagSearchAnswer {
  groups: SearchGroup[]
  cursor?: string
  failed: FailedKind[]
}

const isKind = (k: unknown): k is SearchKind => typeof k === 'string' && (SEARCH_KINDS as readonly string[]).includes(k)
const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '')

/**
 * The parameters in their declared types. Empty values are left out rather than sent as "", so
 * the automation's own defaults (all kinds, two each, the caller's own artifacts) apply.
 */
export function searchParams(input: TagSearchInput): Record<string, unknown> {
  const q = input.query?.trim()
  return {
    ...(q ? { query: q } : {}),
    ...(input.kinds?.length ? { kinds: [...input.kinds] } : {}),
    ...(input.perKind ? { perKind: Math.max(1, Math.min(PER_KIND_MAX, Math.round(input.perKind))) } : {}),
    ...(input.cursor ? { cursor: input.cursor } : {}),
    ...(input.chatId ? { chatId: input.chatId } : {}),
  }
}

/** Read the answer defensively: a row with no id or name is dropped, never drawn as a blank. */
export function parseSearchAnswer(result: TagSearchResult | undefined): TagSearchAnswer {
  const groups: SearchGroup[] = []
  for (const g of result?.groups ?? []) {
    const o = (g ?? {}) as Record<string, unknown>
    if (!isKind(o.kind)) continue
    const items = (Array.isArray(o.items) ? o.items : []).flatMap((it): SearchItem[] => {
      const r = (it ?? {}) as Record<string, unknown>
      const id = str(r.id)
      const name = str(r.name)
      if (!id || !name) return []
      const subtitle = str(r.subtitle)
      const icon = str(r.icon)
      return [{ id, kind: o.kind as SearchKind, name, ...(subtitle ? { subtitle } : {}), ...(icon ? { icon } : {}) }]
    })
    const total = typeof o.total === 'number' && Number.isFinite(o.total) ? Math.max(o.total, items.length) : items.length
    groups.push({ kind: o.kind, total, items })
  }
  groups.sort((a, b) => SEARCH_KINDS.indexOf(a.kind) - SEARCH_KINDS.indexOf(b.kind))
  const failed = (result?.failedKinds ?? []).flatMap((f): FailedKind[] => {
    const o = (f ?? {}) as Record<string, unknown>
    return isKind(o.kind) ? [{ kind: o.kind, message: str(o.message) || 'This list could not be read.' }] : []
  })
  const cursor = str(result?.cursor)
  return { groups, failed, ...(cursor ? { cursor } : {}) }
}

/** Call `LB | Tag Source Search`. Throws a refusal (bad input) or a call that never landed. */
export function useTagSourceSearch() {
  const { call } = useCallable<TagSearchResult>(LB_TAG_SOURCE_SEARCH, 'Sources could not be read.')
  const search = useCallback(async (input: TagSearchInput) => parseSearchAnswer(await call(searchParams(input))), [call])
  return { search }
}
