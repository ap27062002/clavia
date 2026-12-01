// Area B — the Activity tab of a template the server read (LB-1569): Legal Template | Read, op activity, by the
// template's record id. The answer is `data.lines` [{id, who {userId, name}, what, at, ref}], newest first, `at` in
// epoch ms (the backend team's wiring guide: "Show who.name followed by what"). Read only for who may see the draft
// (legal-template.r.who-sees-activity: the server's rights.seeDraft); a write re-reads it (templateWritten
// invalidates every TEMPLATE_READS key). Book: feat.template-page.scope.activity,
// legal-template.r.activity-lines-newest-first, legal-template.r.the-template-page-loads-in-pieces.
import { useQuery } from '@tanstack/react-query'
import { LEGAL_TEMPLATE_READ } from '@/data/callables'
import type { LegalTemplateReadInput } from '@/data/automationTypes'
import { TEMPLATE_READS, callTemplate, templateRetry } from '@/data/templateCall'

/** [guide] One line of Read activity. Times are epoch ms; a person is a user id with the name the server kept. */
export interface ServerActivityLine {
  id?: string
  who?: { userId?: string; name?: string }
  what?: string
  at?: number
  ref?: unknown
}

/** One Activity line as the tab draws it. */
export interface ActivityLine {
  id: string
  /** the user id, '' when the server named none */
  userId: string
  /** the name the server kept on the line, '' when none */
  name: string
  what: string
  /** epoch ms, NaN when the server gave no time */
  at: number
}

/**
 * The lines of one Read activity answer, newest first (legal-template.r.activity-lines-newest-first). The server
 * already sends them so; they are put in that order again so a line with no time never jumps to the top, and two
 * lines of the same time keep the server's order. A line with no words is not drawn.
 */
export function activityLinesOf(data: unknown): ActivityLine[] {
  const raw = Array.isArray(data) ? data : (data as { lines?: unknown } | null | undefined)?.lines
  if (!Array.isArray(raw)) return []
  const lines: ActivityLine[] = []
  raw.forEach((r: ServerActivityLine | null | undefined, i) => {
    const what = typeof r?.what === 'string' ? r.what.trim() : ''
    if (!what) return
    const userId = typeof r?.who?.userId === 'string' || typeof r?.who?.userId === 'number' ? String(r.who.userId) : ''
    const name = typeof r?.who?.name === 'string' ? r.who.name.trim() : ''
    // 0 is a time not set: the line shows no date rather than 1 Jan 1970
    const at = typeof r?.at === 'number' && Number.isFinite(r.at) && r.at > 0 ? r.at : Number.NaN
    lines.push({ id: typeof r?.id === 'string' && r.id ? r.id : `line-${i}`, userId, name, what, at })
  })
  const time = (l: ActivityLine) => (Number.isNaN(l.at) ? Number.NEGATIVE_INFINITY : l.at)
  // Array.prototype.sort is stable: lines of the same time keep the server's order
  return lines.sort((a, b) => time(b) - time(a))
}

/** A line Clavia itself wrote (a version it saved): the server names it Clavia, with no person's id. It shows no face. */
export const isClaviaLine = (l: Pick<ActivityLine, 'userId' | 'name'>) => l.userId.toLowerCase() === 'clavia' || (!l.userId && l.name.toLowerCase() === 'clavia')

/** A piece of a line's words: plain words, or a version number drawn as a small "vN" tag. */
export type WhatPart = { text: string } | { version: number }

/** "published v4" → ["published ", v4]: the version numbers in a line's words become tags (feat.template-page.scope.activity). */
export function whatParts(what: string): WhatPart[] {
  const parts: WhatPart[] = []
  let last = 0
  for (const m of what.matchAll(/\bv(\d+)\b/g)) {
    const at = m.index ?? 0
    if (at > last) parts.push({ text: what.slice(last, at) })
    parts.push({ version: Number(m[1]) })
    last = at + m[0].length
  }
  if (last < what.length) parts.push({ text: what.slice(last) })
  return parts
}

/** The query key of one template's Activity lines, under TEMPLATE_READS so every write re-reads it. */
export const activityKey = (templateId: string) => [TEMPLATE_READS, 'activity', templateId] as const

/**
 * Read activity for a template the server read. `enabled` is false for a template only the store holds and for a
 * person who sees only the published version: nothing is asked for them. The tab and its (N) share this one read.
 */
export function useServerActivity(templateId: string, enabled: boolean) {
  return useQuery({
    queryKey: activityKey(templateId),
    queryFn: async ({ signal, meta }) =>
      activityLinesOf(await callTemplate<unknown>(LEGAL_TEMPLATE_READ, { op: 'activity', templateId } satisfies LegalTemplateReadInput, { signal, meta })),
    enabled,
    retry: templateRetry,
  })
}
