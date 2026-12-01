// What a person can do to one of their conversations with the agent: pin, rename, archive,
// delete, and the list of the ones they pinned. The enterprise chat does each of these, and
// the calls here are the ones it makes, captured off its wire.
//
// ── ONE CONVERSATION IS ONE `service_hub_case` ──
//
// A chat with the agent is a platform case (`e_…`, the `?case=` in the address). Its name is
// `properties.subject`, archived is `properties.isArchived`, and deleting the record deletes
// the conversation. A pin is NOT on the case: it is a `pinned_chats` record of its own, one
// per person, keyed `<agentId>_<caseId>_<userId>`, so pinning is the person's and never
// changes the case for anyone it is shared with.
//
// ── PLATFORM AUTOMATIONS, NOT OURS ──
//
// None of these is a Legal Brain automation and none needs an object of ours. Each is a
// platform automation reached through the callables app, and its id is configuration: a
// `platform_automation` record whose id IS its type name (`AI_AGENT_CREATE_PIN_RECORD` and
// so on), with the automation's id at `properties.automationId`. The SDK's own copilot
// history reads them the same way. They are read once and kept for the session.
//
// The AI_AGENT copilot config (`useCopilotConfig`) does not carry any of them, which is why
// they are looked up here and not read off that config.
import { useCallback, useMemo } from 'react'
import { keepPreviousData, useInfiniteQuery, useQueryClient } from '@tanstack/react-query'
import { getFindEntitiesByIdsQueryKey } from '@unifyapps/app-builder-sdk/hooks/object'
import {
  executeWorkflowNode,
  getExecuteWorkflowNodeQueryKey,
  throwIfAutomationFailed,
  useExecuteWorkflowNode,
  useExecuteWorkflowNodeMutation,
} from '@unifyapps/app-builder-sdk/hooks/workflow'
import { CLAVIA_AGENT_ID, NEW_CHAT_SOURCE } from '@/clavia/assistant/agent'
import { callAutomation, usePlatformAutomations } from '@/data/platformAutomation'
import { forgetChatEverywhere } from '@/clavia/playbooks/playbookCaseMemory'

/** The platform automations a conversation's menu calls, by their `platform_automation` id. */
export const CASE_AUTOMATION = {
  pin: 'AI_AGENT_CREATE_PIN_RECORD',
  unpin: 'AI_AGENT_DELETE_PIN_RECORD',
  update: 'COPILOT_UPDATE_RECORD_BY_ID',
  remove: 'COPILOT_DELETE_RECORD_BY_ID',
  list: 'AI_COPILOT_FETCH_CASE_LIST',
  // the copilot's own case read (its `fetchCaseDetails`): the entity API answers a code app's
  // read of `service_hub_case` with 204 No Content, so the name and cost come from here
  lookup: 'COPILOT_LOOKUP',
} as const
type CaseAutomation = (typeof CASE_AUTOMATION)[keyof typeof CASE_AUTOMATION]

const CASE_OBJECT = 'service_hub_case'

export { callAutomation }

/** Pin and unpin take the same two fields; the person is the caller. */
export const pinParameters = (caseId: string, aiAgentId = CLAVIA_AGENT_ID) => ({ aiAgentId, caseId })

/** A field-by-field update of one case, as the enterprise chat's rename and archive send it. */
export function updateCaseParameters(caseId: string, updateFields: { fieldName: string; actionType: 'SET'; setValue: unknown }[]) {
  return { object_type: CASE_OBJECT, recordId: caseId, updateFields }
}

/**
 * The new name. `shouldSummarise: false` is what stops the platform from writing its own
 * summary over a name the person chose — the SDK's rename sends it for that reason.
 */
export const renameParameters = (caseId: string, name: string) =>
  updateCaseParameters(caseId, [
    { fieldName: 'properties.subject', actionType: 'SET', setValue: name },
    { fieldName: 'properties.additional.shouldSummarise', actionType: 'SET', setValue: false },
  ])

export const archiveParameters = (caseId: string) =>
  updateCaseParameters(caseId, [{ fieldName: 'properties.isArchived', actionType: 'SET', setValue: true }])

export const deleteParameters = (caseId: string) => ({ object_type: CASE_OBJECT, entityId: caseId })

/**
 * The order a list of conversations comes back in. Newest last message first is what the
 * enterprise chat's History page sends for "Most Recent", and the rail asks for the same, so
 * a conversation just written to is at the top of both. `cTm` is the case's created time.
 */
export const BY_LAST_MESSAGE = { field: 'properties_lastFanMessageTime', order: 'DESC' } as const

/**
 * The person's conversations with the agent. `pinned` asks for the pinned ones only, newest
 * pin first, and the rest leave them out, newest last message first, as the enterprise
 * chat's two sidebar lists do.
 */
export function caseListParameters(input: { pinned: boolean; limit?: number; aiAgentId?: string; chatSource?: string }) {
  return {
    copilotType: 'AI_AGENT',
    page: { offset: 0, limit: input.limit ?? (input.pinned ? 100 : 20) },
    isArchived: false,
    isBookmarked: input.pinned,
    aiAgentId: input.aiAgentId ?? CLAVIA_AGENT_ID,
    ...(input.pinned ? { SortBy: { field: 'cTm', order: 'DESC' } } : { SortBy: BY_LAST_MESSAGE, excludePinSpace: true, excludePinAgent: true }),
    ...(input.chatSource ? { chatSource: input.chatSource } : {}),
  }
}

/**
 * The tag a playbook's chat (Edit with chat, Build with AI) put on its conversations until 1 Nov
 * 2026 (commit 50700e1, untagged again in PR #187). Those conversations keep it, so the lists
 * read it too, or they stay out of the rail and History (LB-231).
 */
export const PLAYBOOK_CHAT_SOURCE = 'playbook'

/**
 * The tags of the conversations the person's lists show: none (a playbook's chat, Build with
 * AI's), New Chat's, and the playbook chats' old tag. The platform's list answers one tag per
 * read — no tag at all answers only the untagged ones — so each list is read once per tag and
 * the answers merged.
 */
export const LISTED_SOURCES: readonly (string | undefined)[] = [undefined, NEW_CHAT_SOURCE, PLAYBOOK_CHAT_SOURCE]

/** Which of two cases a list puts first: below zero for `a`. */
export type CaseOrder = (a: ChatCase, b: ChatCase) => number

const newestFirst: CaseOrder = (a, b) => (caseAt(b) ?? 0) - (caseAt(a) ?? 0)
const byName = (c: ChatCase) => unmark(c.summary)?.trim() ?? ''

/** The order each History sort puts the merged rows in, as the platform orders each read. */
export const HISTORY_ORDER: Record<HistorySort, CaseOrder> = {
  recent: newestFirst,
  oldest: (a, b) => -newestFirst(a, b),
  az: (a, b) => byName(a).localeCompare(byName(b)),
  za: (a, b) => byName(b).localeCompare(byName(a)),
}

/** The pinned list's order: the case made last first (the read's `cTm` DESC). */
export const PINNED_ORDER: CaseOrder = (a, b) => (b.createdTime ?? 0) - (a.createdTime ?? 0)

/**
 * Merges lists the platform already sorted into one, keeping each list's own order (only
 * the heads are compared, so a field the rows do not carry, like the last message's time,
 * still decides within a list), at most `limit` rows, a case once. `taken` says how many
 * rows of each list were used, so a paged read knows where each list goes on from.
 */
export function mergeCaseLists(lists: ChatCase[][], order: CaseOrder, limit = Infinity): { cases: ChatCase[]; taken: number[] } {
  const taken = lists.map(() => 0)
  const cases: ChatCase[] = []
  const seen = new Set<string>()
  while (cases.length < limit) {
    let pick = -1
    lists.forEach((list, i) => {
      const head = list[taken[i]!]
      if (head && (pick < 0 || order(head, lists[pick]![taken[pick]!]!) < 0)) pick = i
    })
    if (pick < 0) break
    const c = lists[pick]![taken[pick]!++]!
    if (!seen.has(c.caseId)) {
      seen.add(c.caseId)
      cases.push(c)
    }
  }
  return { cases, taken }
}

/** The History page's sort menu, in its order, with the `SortBy` each one sends. */
export const HISTORY_SORTS = [
  { key: 'recent', label: 'Most Recent', sortBy: BY_LAST_MESSAGE },
  { key: 'oldest', label: 'Oldest First', sortBy: { field: 'properties_lastFanMessageTime', order: 'ASC' } },
  { key: 'az', label: 'A to Z', sortBy: { field: 'properties_subject', order: 'ASC' } },
  { key: 'za', label: 'Z to A', sortBy: { field: 'properties_subject', order: 'DESC' } },
] as const
export type HistorySort = (typeof HISTORY_SORTS)[number]['key']

/** How many of the person's other conversations one page of the History page reads. */
export const HISTORY_PAGE = 30
/** Pins are few, so the History page reads them in one page, as the enterprise chat does. */
export const HISTORY_PINNED_LIMIT = 2000

/**
 * One read for the History page: its pinned list (one page) or a page of its Recents, in the
 * chosen order, narrowed by what was typed in its search box.
 */
export function historyListParameters(input: { pinned: boolean; sort: HistorySort; search?: string; offset?: number; chatSource?: string }) {
  const sort = HISTORY_SORTS.find((s) => s.key === input.sort) ?? HISTORY_SORTS[0]
  const q = input.search?.trim()
  return {
    copilotType: 'AI_AGENT',
    page: input.pinned ? { offset: 0, limit: HISTORY_PINNED_LIMIT } : { offset: input.offset ?? 0, limit: HISTORY_PAGE },
    isArchived: false,
    isBookmarked: input.pinned,
    aiAgentId: CLAVIA_AGENT_ID,
    // the enterprise chat's History sends it for its "All" filter: every kind of chat this agent
    // has (not only agent chats), never other people's — who can see a chat is its grants
    includeAllChats: true,
    SortBy: sort.sortBy,
    ...(q ? { searchQuery: q } : {}),
    ...(input.chatSource ? { chatSource: input.chatSource } : {}),
  }
}

/** A searched list marks the words that matched as `**word**`; the rows show the plain words.
 *  A chat started with files alone is named after its invisible stand-in text: none of it shows. */
export const unmark = (s: string | undefined) => (s ? s.replace(/\*\*/g, '').replace(/\u200B/g, '') : s)

/**
 * A chat's name as the list and the header show it. The platform names a chat after its first
 * message, where a tagged item is `@<label>`, so the name shows each label without its `@`
 * (chat-thread.tag-in-an-ask.r.a-sent-tag-stays-one-pill): an `@` that starts a word goes, and an
 * `@` right after a word (a pill put just after it) becomes a space, unless what follows reads as an
 * email's domain (`ann@acme.com` stays). A lone `@` with a space after it stays.
 */
export const caseTitle = (s: string | undefined): string | undefined =>
  unmark(s)
    ?.replace(/(^|\s)@(?=[^\s@])/g, '$1')
    .replace(/(\S)@(?![\w-]+\.[\w-])(?=[^\s@])/g, '$1 ')
    .trim()

/** When a conversation last moved, for the list's order: its last message when the list says, else its last change. */
export const caseAt = (c: ChatCase) => c.lastFanMessageTime ?? c.modifiedTime ?? c.createdTime

/**
 * How old a conversation is, for the History page's TIME & DATE cell: the later of its last message
 * and a change to the case itself, so a chat renamed this minute reads Just now while the list still
 * puts it where its last message was (chat-thread.r.a-chats-age-is-said-short). The order keeps
 * `caseAt` (chat-thread.r.newest-first).
 */
export const caseMovedAt = (c: ChatCase) => Math.max(c.lastFanMessageTime ?? 0, c.modifiedTime ?? 0) || c.createdTime

/** One row of the case list. */
export interface ChatCase {
  caseId: string
  /** the conversation's name: `summary` is the subject the list hands back */
  summary?: string
  content?: string
  cost?: number
  createdTime?: number
  modifiedTime?: number
  /** the last message's time, which the list carries and the order sorts on */
  lastFanMessageTime?: number
  isBookMarked?: boolean
  /** what the reader may do to this case, when the list says (the enterprise chat's `Case.userPermissions`) */
  userPermissions?: string[]
  additional?: { runtimeContext?: Record<string, unknown> }
}

/** The list rows sit at `response.cases`; anything else is an empty list, not a failure. */
export function casesOf(envelope: unknown): ChatCase[] {
  const cases = (envelope as { response?: { cases?: unknown } } | undefined)?.response?.cases
  return Array.isArray(cases) ? (cases.filter((c) => typeof (c as ChatCase)?.caseId === 'string') as ChatCase[]) : []
}

/** Whether the list has more rows than this page: the rail then offers "View all". */
export const hasMoreOf = (envelope: unknown) => (envelope as { response?: { hasMore?: unknown } } | undefined)?.response?.hasMore === true

/** The ids of every platform automation above, read once for the session. */
export function useCaseAutomations() {
  const { byType, isLoading } = usePlatformAutomations<CaseAutomation>(Object.values(CASE_AUTOMATION))
  return { byType, isLoading }
}

/** One conversation's own record: its name, what it has cost, whether it is archived. */
export interface ChatCaseRecord {
  subject?: string
  cost?: number
  archived: boolean
}

/** The copilot lookup's request for one case, as the SDK's `fetchCaseDetails` sends it. */
export const caseLookupParameters = (caseId: string) => ({ lookupType: 'ENTITY_ID:service_hub_case', keys: [caseId], type: 'ByKeys' })

type FoundCase = { properties?: Record<string, unknown> }

/**
 * The case record's fields this app reads, from wherever the platform keeps them: a
 * find-by-ids answer (`objects[0]`) or the copilot lookup's (`response.object[<caseId>]`).
 */
export function caseRecordOf(found: unknown): ChatCaseRecord | undefined {
  const f = found as { objects?: FoundCase[]; response?: { object?: Record<string, FoundCase> } } | undefined
  const o = f?.objects?.[0] ?? Object.values(f?.response?.object ?? {})[0]
  if (!o) return undefined
  const p = o.properties ?? {}
  const additional = (p.additional ?? {}) as { llmUsageDetails?: { cost?: unknown } }
  const cost = additional.llmUsageDetails?.cost
  return {
    subject: typeof p.subject === 'string' && p.subject.trim() ? p.subject : undefined,
    cost: typeof cost === 'number' ? cost : undefined,
    archived: p.isArchived === true,
  }
}

/**
 * The conversation's record, read again whenever it is asked for: the platform renames a new
 * conversation by itself after its first turns, and the cost grows with every reply.
 */
export function useChatCase(caseId: string | undefined) {
  const { byType } = useCaseAutomations()
  const automationId = byType[CASE_AUTOMATION.lookup] ?? ''
  const request = useMemo(() => callAutomation(automationId, caseLookupParameters(caseId ?? '')), [automationId, caseId])
  const { data, isSuccess, isError, refetch } = useExecuteWorkflowNode(request, { query: { enabled: !!caseId && !!automationId, retry: false } })
  const record = useMemo(() => caseRecordOf(data), [data])
  // read, and the platform has no such case the person may see; `reading` until that is known
  return { record, missing: isSuccess && !record, reading: !!caseId && !isSuccess && !isError, refetch }
}

/**
 * The words a failed delete says when the chat it was aimed at is already gone, instead of the
 * platform's raw failure sentence. Said by the row menus (the rail and the History page) and by the
 * chat header's own Delete (chat-thread.r.deleting-a-listed-chat-is-for-ever, LB-1189).
 */
export const CHAT_ALREADY_GONE = 'This chat is already gone.'

/** A lookup's answer read as "there is no such chat any more". */
export function caseIsGone(answer: unknown): boolean {
  return !caseRecordOf(answer)
}

/**
 * Is this chat already gone? Read the case again by the id it is given — a call of its own, not the
 * state-driven `useChatCase`, whose record the Delete question's own close leaves empty — and answer
 * true only when the read lands and finds no case. A read that fails, or one that answers a case,
 * says false, so a real refusal keeps the platform's own sentence.
 */
export function useChatCaseGone() {
  const { byType } = useCaseAutomations()
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  return useCallback(
    async (caseId: string): Promise<boolean> => {
      const automationId = byType[CASE_AUTOMATION.lookup]
      if (!automationId) return false
      try {
        const answer = await mutateAsync({ data: callAutomation(automationId, caseLookupParameters(caseId)) })
        return caseIsGone(answer)
      } catch {
        return false
      }
    },
    [byType, mutateAsync],
  )
}

/** One read of a rail list, for one tag. Left disabled, it reads nothing and is not loading. */
function useCaseListRead(input: { pinned: boolean; limit?: number; chatSource?: string }, enabled = true) {
  const { byType } = useCaseAutomations()
  const automationId = byType[CASE_AUTOMATION.list] ?? ''
  const { pinned, limit, chatSource } = input
  const request = useMemo(() => callAutomation(automationId, caseListParameters({ pinned, limit, chatSource })), [automationId, pinned, limit, chatSource])
  // read again when the window comes back into focus, as the enterprise chat's sidebar does
  const { data, isLoading, isError } = useExecuteWorkflowNode(request, {
    query: { enabled: enabled && !!automationId, refetchOnWindowFocus: true },
  })
  return { data, isLoading: enabled && (isLoading || !automationId), isError: enabled && isError }
}

/** The person's pinned conversations with the agent, of every listed tag. Shared by every screen that asks. */
export function usePinnedCases() {
  const untagged = useCaseListRead({ pinned: true })
  const newChat = useCaseListRead({ pinned: true, chatSource: NEW_CHAT_SOURCE })
  const playbook = useCaseListRead({ pinned: true, chatSource: PLAYBOOK_CHAT_SOURCE })
  const cases = useMemo(
    () => mergeCaseLists([casesOf(untagged.data), casesOf(newChat.data), casesOf(playbook.data)], PINNED_ORDER).cases,
    [untagged.data, newChat.data, playbook.data],
  )
  return { cases, isLoading: untagged.isLoading || newChat.isLoading || playbook.isLoading }
}

/**
 * The person's other conversations with the agent: not pinned, not archived, newest first —
 * New Chat's among them unless `newChat` is false (a playbook's chat looks only at its own kind).
 */
export function useRecentCases(limit = 20, { newChat: withNewChat = true }: { newChat?: boolean } = {}) {
  const untagged = useCaseListRead({ pinned: false, limit })
  const newChat = useCaseListRead({ pinned: false, limit, chatSource: NEW_CHAT_SOURCE }, withNewChat)
  // a playbook's chats from before they went untagged are a playbook chat's own kind too
  const playbook = useCaseListRead({ pinned: false, limit, chatSource: PLAYBOOK_CHAT_SOURCE })
  return useMemo(() => {
    const lists = [casesOf(untagged.data), withNewChat ? casesOf(newChat.data) : [], casesOf(playbook.data)]
    const { cases, taken } = mergeCaseLists(lists, newestFirst, limit)
    return {
      cases,
      // any read had more, or together they ran past the limit
      hasMore:
        hasMoreOf(untagged.data) || (withNewChat && hasMoreOf(newChat.data)) || hasMoreOf(playbook.data) || taken.some((n, i) => n < lists[i]!.length),
      isLoading: untagged.isLoading || newChat.isLoading || playbook.isLoading,
      isError: untagged.isError || newChat.isError || playbook.isError,
    }
  }, [
    untagged.data, untagged.isLoading, untagged.isError,
    newChat.data, newChat.isLoading, newChat.isError,
    playbook.data, playbook.isLoading, playbook.isError,
    withNewChat, limit,
  ])
}

/** The conversations of one tag (`chatSource`; none for a playbook's chat), the only ones a reply can move. */
export interface CaseListTag {
  chatSource: string | undefined
}

/**
 * Whether a cached query is one of the case-list reads (the rail's, the History page's). With
 * `tag`, only the rail's reads of that tag: each rail list is read once per tag
 * (LISTED_SOURCES), and a reply moves only its own conversation. The History page reads every
 * tag in one query, so it is always one of them.
 */
export const isCaseListQuery = (key: readonly unknown[], listAutomationId: string | undefined, tag?: CaseListTag) => {
  if (key[0] !== getExecuteWorkflowNodeQueryKey()[0] && key[0] !== HISTORY_QUERY) return false
  const inputs = (key[1] as { inputs?: { automationId?: string; parameters?: { chatSource?: unknown } } } | undefined)?.inputs
  if (inputs?.automationId !== listAutomationId) return false
  if (!tag || key[0] === HISTORY_QUERY) return true
  return (inputs?.parameters?.chatSource ?? undefined) === tag.chatSource
}

/** The History page's own paged reads live under this key, with the request beside it. */
export const HISTORY_QUERY = 'clavia-history'

/**
 * Reads every list of conversations again: the rail's and the History page's. A new
 * conversation is listed once the platform has it, so this runs when one is started. Given a
 * `tag`, the rail's lists are read again only for that tag: after a reply, the one
 * conversation that moved is of the chat's own tag, and the other tag's reads cannot change.
 */
export function useRereadCaseLists() {
  const { byType } = useCaseAutomations()
  const queryClient = useQueryClient()
  const list = byType[CASE_AUTOMATION.list]
  return useCallback(
    (tag?: CaseListTag) => queryClient.invalidateQueries({ predicate: (q) => isCaseListQuery(q.queryKey, list, tag) }),
    [list, queryClient],
  )
}

/**
 * Pin, unpin, rename, archive and delete for one conversation. Each resolves once the
 * platform has done it and the case lists have been read again, and throws with the
 * automation's own sentence when it says no.
 */
export function useChatCaseActions() {
  const { byType } = useCaseAutomations()
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const queryClient = useQueryClient()

  const run = useCallback(
    async (type: CaseAutomation, parameters: Record<string, unknown>, done?: () => void) => {
      const automationId = byType[type]
      if (!automationId) throw new Error('This workspace does not offer that for conversations yet.')
      throwIfAutomationFailed(await mutateAsync({ data: callAutomation(automationId, parameters) }))
      // what follows a write that went through, at once: the list reads below can take seconds
      done?.()
      // read the case lists again, and only those, so the sidebar and the menu's Pin / Unpin
      // agree with what was just written
      const list = byType[CASE_AUTOMATION.list]
      await Promise.all([
        queryClient.invalidateQueries({ predicate: (q) => isCaseListQuery(q.queryKey, list) }),
        queryClient.invalidateQueries({ queryKey: [getFindEntitiesByIdsQueryKey(CASE_OBJECT)[0]] }),
      ])
    },
    [byType, mutateAsync, queryClient],
  )

  return useMemo(
    () => ({
      ready: !!byType[CASE_AUTOMATION.update],
      pin: (caseId: string) => run(CASE_AUTOMATION.pin, pinParameters(caseId)),
      unpin: (caseId: string) => run(CASE_AUTOMATION.unpin, pinParameters(caseId)),
      rename: (caseId: string, name: string) => run(CASE_AUTOMATION.update, renameParameters(caseId, name)),
      archive: (caseId: string) => run(CASE_AUTOMATION.update, archiveParameters(caseId)),
      // a deleted chat is no playbook's remembered chat any more: Edit with chat starts a new one
      // (obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id, LB-1171)
      remove: (caseId: string) => run(CASE_AUTOMATION.remove, deleteParameters(caseId), () => forgetChatEverywhere(caseId)),
    }),
    [byType, run],
  )
}

/** One conversation in the rail or on the History page, with the screen it opens on. */
export interface RailConversation {
  caseId: string
  title: string
  /** where it opens: its playbook's chat for a playbook's conversation, else the home chat */
  to: string
  pinned: boolean
  at?: number
  /** the reader's rights on it, when the list carries them; left out, they are the owner's */
  permissions?: string[]
}

/** May the reader do this to a conversation? ALL covers every right; no list means it is theirs. */
export const mayDo = (row: Pick<RailConversation, 'permissions'>, right: 'EDIT' | 'DELETE') =>
  !row.permissions || row.permissions.includes('ALL') || row.permissions.includes(right)

/**
 * Which playbook each case is about, from the runtime context every message of a
 * playbook's conversation carries; Build with AI's chat, which names none, as 'new'. A case
 * about anything else is not in the map, and opens in the home chat.
 */
export function playbookKeysOf(found: unknown): Record<string, string> {
  const out: Record<string, string> = {}
  type Found = { id?: string; properties?: { additional?: { runtimeContext?: { playbookId?: unknown; intent?: unknown } } } }
  // a find-by-ids answer (`objects`) or the copilot lookup's (`response.object`, by id)
  const f = found as { objects?: Found[]; response?: { object?: Record<string, Found> } } | undefined
  for (const o of f?.objects ?? Object.values(f?.response?.object ?? {})) {
    const context = o.properties?.additional?.runtimeContext
    const key = context?.playbookId
    if (o.id && typeof key === 'string' && key) out[o.id] = key
    // Build with AI's chat names no playbook (there was none yet): it reopens as the create
    // chat, which goes on to the playbook it made
    else if (o.id && context?.intent === 'create_playbook') out[o.id] = 'new'
  }
  return out
}

/**
 * Which request each case is about, from the runtime context a request's "Ask about RQ-…" bar
 * gives its conversation (`legalRequestId`, the request's ROW id). Any other case is not in it.
 */
export function requestIdsOf(found: unknown): Record<string, string> {
  const out: Record<string, string> = {}
  type Found = { id?: string; properties?: { additional?: { runtimeContext?: { legalRequestId?: unknown } } } }
  const f = found as { objects?: Found[]; response?: { object?: Record<string, Found> } } | undefined
  for (const o of f?.objects ?? Object.values(f?.response?.object ?? {})) {
    const id = o.properties?.additional?.runtimeContext?.legalRequestId
    if (o.id && typeof id === 'string' && id) out[o.id] = id
  }
  return out
}

/** The template flows a chat's runtime context names (`templateChat`). */
const TEMPLATE_FLOWS = new Set(['upload', 'extract', 'describe'])

/**
 * Which template chat each case is, as the template chat screen's thread id (LB-1679): a template chat's runtime
 * context names the template it edits (`templateKey` → `tpl-ses-edit-<key>`) or the flow that makes one
 * (`templateChat: upload | extract | describe` → `tpl-ses-<flow>`) (clavia/templates/chat/CONTRACT.md, serverChat.ts
 * runtimeContextOf). Any other case is not in it. The thread ids are serverChat.ts's `editServerChatId` and
 * `serverChatId`, spelt here so this data file does not reach into the Templates screens.
 */
export function templateThreadsOf(found: unknown): Record<string, string> {
  const out: Record<string, string> = {}
  type Found = { id?: string; properties?: { additional?: { runtimeContext?: { templateKey?: unknown; templateChat?: unknown } } } }
  const f = found as { objects?: Found[]; response?: { object?: Record<string, Found> } } | undefined
  for (const o of f?.objects ?? Object.values(f?.response?.object ?? {})) {
    const context = o.properties?.additional?.runtimeContext
    if (!o.id || !context) continue
    if (typeof context.templateKey === 'string' && context.templateKey) out[o.id] = `tpl-ses-edit-${context.templateKey}`
    else if (typeof context.templateChat === 'string' && TEMPLATE_FLOWS.has(context.templateChat)) out[o.id] = `tpl-ses-${context.templateChat}`
  }
  return out
}

/** The home chat's address for one conversation. */
export const caseChatPath = (caseId: string) => `/chat/c/${caseId}`

/**
 * Where a conversation opens (chat-thread.r.a-history-row-opens-where-its-conversation-lives): a playbook's beside its
 * playbook, on that conversation (`/chat/pb-ses-<key>?case=…`); a template's on the template chat screen, on that
 * conversation, with its template beside it (`/chat/tpl-ses-…?case=…`, LB-1679); any other in the home chat
 * (`/chat/c/<caseId>`).
 */
export const caseRoute = (caseId: string, playbookKey: string | undefined, templateThread?: string) =>
  playbookKey ? `/chat/pb-ses-${playbookKey}?case=${caseId}` : templateThread ? `/chat/${templateThread}?case=${caseId}` : caseChatPath(caseId)

/** One list's rows, in the order the list came: title, when, and where each opens. */
export function railRowsOf(cases: ChatCase[], keys: Record<string, string>, pinned: boolean, templates: Record<string, string> = {}): RailConversation[] {
  return cases.map((c) => ({
    caseId: c.caseId,
    title: caseTitle(c.summary) || 'Untitled',
    to: caseRoute(c.caseId, keys[c.caseId], templates[c.caseId]),
    pinned,
    at: caseMovedAt(c),
    ...(Array.isArray(c.userPermissions) ? { permissions: c.userPermissions } : {}),
  }))
}

/** The playbook each of these cases is about, read once the ids settle. */
export function usePlaybookKeys(caseIds: string[], ready = true) {
  // sorted, so the same cases are the same query
  const ids = useMemo(() => [...new Set(caseIds)].sort(), [caseIds])
  // through the copilot lookup, as useChatCase: the entity API answers 204 for these
  const { byType } = useCaseAutomations()
  const automationId = byType[CASE_AUTOMATION.lookup] ?? ''
  const request = useMemo(() => callAutomation(automationId, { ...caseLookupParameters(''), keys: ids }), [automationId, ids])
  const { data, isLoading } = useExecuteWorkflowNode(request, {
    query: { enabled: ready && ids.length > 0 && !!automationId, placeholderData: keepPreviousData },
  })
  const keys = useMemo(() => playbookKeysOf(data), [data])
  const requests = useMemo(() => requestIdsOf(data), [data])
  const templates = useMemo(() => templateThreadsOf(data), [data])
  return { keys, requests, templates, isLoading: ids.length > 0 && !!automationId && isLoading }
}

/** The request one conversation is about (its ROW id), from the same lookup; none for any other. */
export function useCaseRequestId(caseId: string | undefined): string | undefined {
  const ids = useMemo(() => (caseId ? [caseId] : []), [caseId])
  return usePlaybookKeys(ids).requests[caseId ?? '']
}

/**
 * The person's conversations with the agent for the rail: pinned in a list of their own,
 * then every other one, newest last message first.
 */
export function useAgentConversations() {
  const pinned = usePinnedCases()
  const recent = useRecentCases()
  // Read once both lists are in. Reading after each list landed changed the ids twice on
  // every load, and each new query started empty, so every row vanished and came back
  // twice. A later change (a pin, a new conversation) keeps the rows it had until the new
  // read lands.
  const settled = !pinned.isLoading && !recent.isLoading
  const ids = useMemo(() => [...pinned.cases, ...recent.cases].map((c) => c.caseId), [pinned.cases, recent.cases])
  const { keys, templates, isLoading: keysLoading } = usePlaybookKeys(ids, settled)
  return useMemo(
    () => ({
      pinned: railRowsOf(pinned.cases, keys, true, templates),
      recent: railRowsOf(recent.cases, keys, false, templates),
      hasMore: recent.hasMore,
      // nothing to show yet: not "no chats"
      loading: !settled || keysLoading,
      failed: recent.isError,
    }),
    [keys, templates, pinned.cases, recent.cases, recent.hasMore, settled, keysLoading, recent.isError],
  )
}

/**
 * One of the History page's lists, a page at a time: its pinned list in one page, or its
 * Recents 30 at a time, the next page read when the person scrolls near the end. A new sort
 * or search is a new list, read from its first page.
 */
export function useHistoryCases(input: { pinned: boolean; sort: HistorySort; search: string }) {
  const { byType, isLoading: configLoading } = useCaseAutomations()
  const automationId = byType[CASE_AUTOMATION.list] ?? ''
  const { pinned, sort, search } = input
  const first = useMemo(() => callAutomation(automationId, historyListParameters({ pinned, sort, search })), [automationId, pinned, sort, search])
  const { data, isPending, isFetching, isError, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    // the key carries the request, so a write's re-read (useChatCaseActions) finds it
    queryKey: [HISTORY_QUERY, first],
    // where each tag's read goes on from (LISTED_SOURCES' order); null once that read is done
    initialPageParam: LISTED_SOURCES.map(() => 0) as (number | null)[],
    // `meta` is the provider's (apiDomain, the app's headers): a direct call does not inherit it
    queryFn: async ({ pageParam, signal, meta }) => {
      const read = (chatSource: string | undefined, offset: number) =>
        executeWorkflowNode(callAutomation(automationId, historyListParameters({ pinned, sort, search, offset, chatSource })), { meta }, signal)
      const answers = await Promise.all(LISTED_SOURCES.map((source, i) => (pageParam[i] == null ? undefined : read(source, pageParam[i]))))
      const lists = answers.map((a) => (a === undefined ? [] : casesOf(a)))
      // a page is the first HISTORY_PAGE of the merged reads (the pinned list is one page of all)
      const { cases, taken } = mergeCaseLists(lists, HISTORY_ORDER[sort], pinned ? Infinity : HISTORY_PAGE)
      const next = pageParam.map((offset, i) => {
        if (offset == null) return null
        // rows read but not shown this time are read again from here
        const more = hasMoreOf(answers[i]) || taken[i]! < lists[i]!.length
        return more ? offset + taken[i]! : null
      })
      return { cases, next }
    },
    getNextPageParam: (last) => (pinned || last.next.every((o) => o == null) ? undefined : last.next),
    enabled: !!automationId,
    refetchOnWindowFocus: true,
    // a new search keeps the rows on screen until its answer lands
    placeholderData: keepPreviousData,
  })
  const cases = useMemo(() => {
    const seen = new Set<string>()
    return (data?.pages ?? []).flatMap((p) => p.cases).filter((c) => !seen.has(c.caseId) && !!seen.add(c.caseId))
  }, [data])
  return {
    cases,
    loading: configLoading || (!!automationId && isPending),
    // the workspace has no case list to read: nothing to show, and not "no chats"
    unavailable: !configLoading && !automationId,
    searching: isFetching && !isFetchingNextPage,
    failed: isError,
    loadMore: () => {
      if (hasNextPage && !isFetchingNextPage) void fetchNextPage()
    },
    loadingMore: isFetchingNextPage,
  }
}
