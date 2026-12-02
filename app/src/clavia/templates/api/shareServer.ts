// Area D on the server (LB-1588): the Share dialog of a template the server holds. Who has access is Legal
// Template | Read op shares, and each add, role change or removal is Legal Template | Manage op share, per the
// backend's templates-api guide. A template only the in-memory store holds keeps api/review.ts shareTemplate.
//
// The list is the template's chat share (dec.2026-11-29.the-template-share-list-is-the-chat-share): Read shares
// answers it as people, the owner first, then the Editors and Commenters, and the other templates made in the same
// chat (`sameChat`, for the shared-chat warning). A link grant comes as a group, shown with no role menu. Who may is
// the server's rights.share (legal-template.share.r.who-may); the server checks every call again. A template with no
// chat gets one at its first share (r.a-share-changes-only-the-list); a server that cannot start one refuses
// `needs_chat` in its own words, which the dialog shows.
import { useQuery, type QueryClient } from '@tanstack/react-query'
import type { ShareRole } from '@/clavia/data/templates'
import type { LegalTemplateManageInput, LegalTemplateReadInput } from '@/data/automationTypes'
import { LEGAL_TEMPLATE_MANAGE, LEGAL_TEMPLATE_READ } from '@/data/callables'
import { TEMPLATE_READS, callTemplate, templateRefused, templateRetry } from '@/data/templateCall'

/** [guide] One person (or a group: a link grant) on Read shares. `name` is '' when the server found no user. */
export interface ServerSharePerson {
  userId?: string
  groupId?: string
  name?: string
  role?: string
}

/** [guide] Read shares: `people` (the owner first, then Editors and Commenters) and the other templates on its chat. */
export interface SharesAnswer {
  people?: ServerSharePerson[]
  sameChat?: { key?: string; name?: string }[]
}

/** One row of the dialog's list. `link` is a group grant (everyone with the link): shown, never changed here. */
export interface ShareEntry {
  id: string
  /** the server's name, '' when it gave none (the dialog looks the user up) */
  name: string
  role: ShareRole
  link: boolean
}

export interface ShareList {
  owner?: { id: string; name: string }
  people: ShareEntry[]
  /** the names of the other templates made in the same chat */
  sameChat: string[]
}

const str = (v: unknown) => (typeof v === 'string' || typeof v === 'number' ? String(v) : '')
const roleOf = (v: unknown): ShareRole | 'owner' | null => (v === 'owner' || v === 'editor' || v === 'commenter' ? v : null)

/**
 * The dialog's list from one Read shares answer: the owner (legal-template.share.r.the-owner-is-first-and-stays),
 * then each Editor and Commenter in the server's order. An entry with a role the dialog does not know is not drawn;
 * this template itself is never one of the "same chat" names.
 */
export function shareListOf(data: unknown, self: string | readonly (string | undefined)[] = []): ShareList {
  // this template is never one of "the others", whether the server names it by its key or its record id
  const me = new Set((typeof self === 'string' ? [self] : self).filter(Boolean))
  const a = (data && typeof data === 'object' ? data : {}) as SharesAnswer
  const out: ShareList = { people: [], sameChat: [] }
  const seen = new Set<string>()
  for (const p of Array.isArray(a.people) ? a.people : []) {
    const role = roleOf(p?.role)
    const userId = str(p?.userId)
    const link = !userId && p?.groupId !== undefined
    const id = link ? `g:${str(p?.groupId)}` : userId
    if (!role || (!link && !id) || seen.has(id)) continue
    seen.add(id)
    const name = str(p?.name).trim()
    if (role === 'owner') {
      if (!out.owner && !link) out.owner = { id, name }
      continue
    }
    out.people.push({ id, name, role, link })
  }
  for (const c of Array.isArray(a.sameChat) ? a.sameChat : []) {
    const name = str(c?.name).trim()
    if (name && !me.has(str(c?.key)) && !me.has(str((c as { id?: unknown })?.id))) out.sameChat.push(name)
  }
  return out
}

/** The query key of one template's share list, under TEMPLATE_READS so every write re-reads it. */
export const sharesKey = (templateId: string) => [TEMPLATE_READS, 'shares', templateId] as const

/** Read shares, for a server template whose dialog is open. A refusal (`forbidden`, an unknown op) is not retried. */
export function useServerShares(templateId: string, thisKey: string | undefined, enabled = true) {
  return useQuery({
    queryKey: sharesKey(templateId),
    // the answer is cached as the server gave it; the page and the list may name this template by different keys
    queryFn: ({ signal, meta }) => callTemplate<unknown>(LEGAL_TEMPLATE_READ, { op: 'shares', templateId } satisfies LegalTemplateReadInput, { signal, meta }),
    select: (data: unknown) => shareListOf(data, [templateId, thisKey]),
    enabled,
    retry: templateRetry,
  })
}

/**
 * legal-template.share on a server template: adds a person or changes their role (r.anyone-in-the-company-with-a-role),
 * or with role null takes them off at once (r.a-removal-takes-access-at-once: Manage role 'none'). The caller reads
 * again once, after all its writes (sharesWritten), so several people make one re-read. A share the server refuses for
 * a template that is gone reads the page again too, so the page showing it becomes the deleted state
 * (legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends).
 */
export async function shareOnServer(templateId: string, userId: string, role: ShareRole | null): Promise<void> {
  const input: LegalTemplateManageInput = { op: 'share', templateId, userId, role: role === null ? 'none' : role }
  try {
    await callTemplate(LEGAL_TEMPLATE_MANAGE, input)
  } catch (e) {
    templateRefused(e)
    throw e
  }
}

/**
 * After a run of share writes, saved, part saved or lost: every Templates read is read again (the page's rights and
 * the list's included), and the share list is waited for, so the dialog never shows the old list after a change.
 */
export const sharesWritten = (queryClient: QueryClient) => queryClient.invalidateQueries({ queryKey: [TEMPLATE_READS] })
