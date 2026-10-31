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
import { keepPreviousData, useQueryClient } from '@tanstack/react-query'
import { getFindEntitiesByIdsQueryKey, useFindEntitiesByIds } from '@unifyapps/app-builder-sdk/hooks/object'
import {
  getExecuteWorkflowNodeQueryKey,
  throwIfAutomationFailed,
  useExecuteWorkflowNode,
  useExecuteWorkflowNodeMutation,
} from '@unifyapps/app-builder-sdk/hooks/workflow'
import { CLAVIA_AGENT_ID } from '@/clavia/assistant/agent'
import { CALLABLES_CONTEXT } from '@/data/copilotCase'

/** The platform automations a conversation's menu calls, by their `platform_automation` id. */
export const CASE_AUTOMATION = {
  pin: 'AI_AGENT_CREATE_PIN_RECORD',
  unpin: 'AI_AGENT_DELETE_PIN_RECORD',
  update: 'COPILOT_UPDATE_RECORD_BY_ID',
  remove: 'COPILOT_DELETE_RECORD_BY_ID',
  list: 'AI_COPILOT_FETCH_CASE_LIST',
} as const
type CaseAutomation = (typeof CASE_AUTOMATION)[keyof typeof CASE_AUTOMATION]

const CASE_OBJECT = 'service_hub_case'

/** One call to a platform automation, as the callables app takes it. */
export function callAutomation(automationId: string, parameters: Record<string, unknown>) {
  return { context: CALLABLES_CONTEXT, inputs: { automationId, synchronous: true, parameters } }
}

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
 * The person's conversations with the agent, newest change first. `pinned` asks for the
 * pinned ones only, and the rest leave them out, as the enterprise chat's two sidebar lists do.
 */
export function caseListParameters(input: { pinned: boolean; limit?: number; aiAgentId?: string }) {
  return {
    copilotType: 'AI_AGENT',
    page: { offset: 0, limit: input.limit ?? (input.pinned ? 100 : 20) },
    isArchived: false,
    isBookmarked: input.pinned,
    aiAgentId: input.aiAgentId ?? CLAVIA_AGENT_ID,
    ...(input.pinned ? { SortBy: { field: 'cTm', order: 'DESC' } } : { excludePinSpace: true, excludePinAgent: true }),
  }
}

/** One row of the case list. */
export interface ChatCase {
  caseId: string
  /** the conversation's name: `summary` is the subject the list hands back */
  summary?: string
  content?: string
  cost?: number
  createdTime?: number
  modifiedTime?: number
  isBookMarked?: boolean
  additional?: { runtimeContext?: Record<string, unknown> }
}

/** The list rows sit at `response.cases`; anything else is an empty list, not a failure. */
export function casesOf(envelope: unknown): ChatCase[] {
  const cases = (envelope as { response?: { cases?: unknown } } | undefined)?.response?.cases
  return Array.isArray(cases) ? (cases.filter((c) => typeof (c as ChatCase)?.caseId === 'string') as ChatCase[]) : []
}

/** The ids of every platform automation above, read once for the session. */
export function useCaseAutomations() {
  const ids = useMemo(() => Object.values(CASE_AUTOMATION), [])
  const { data, isLoading } = useFindEntitiesByIds('platform_automation', { ids }, { query: { staleTime: Infinity } })
  const byType = useMemo(() => {
    const out: Partial<Record<CaseAutomation, string>> = {}
    for (const o of (data as { objects?: { id?: string; properties?: { automationId?: unknown } }[] } | undefined)?.objects ?? []) {
      const id = o.properties?.automationId
      if (o.id && typeof id === 'string') out[o.id as CaseAutomation] = id
    }
    return out
  }, [data])
  return { byType, isLoading }
}

/** One conversation's own record: its name, what it has cost, whether it is archived. */
export interface ChatCaseRecord {
  subject?: string
  cost?: number
  archived: boolean
}

/** The case record's fields this app reads, from wherever the platform keeps them. */
export function caseRecordOf(found: unknown): ChatCaseRecord | undefined {
  const o = (found as { objects?: { properties?: Record<string, unknown> }[] } | undefined)?.objects?.[0]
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
  const { data, refetch } = useFindEntitiesByIds(CASE_OBJECT, { ids: caseId ? [caseId] : [] }, { query: { enabled: !!caseId } })
  const record = useMemo(() => caseRecordOf(data), [data])
  return { record, refetch }
}

/** The person's pinned conversations with the agent. Shared by every screen that asks. */
export function usePinnedCases() {
  const { byType } = useCaseAutomations()
  const automationId = byType[CASE_AUTOMATION.list] ?? ''
  const request = useMemo(() => callAutomation(automationId, caseListParameters({ pinned: true })), [automationId])
  const { data, isLoading, refetch } = useExecuteWorkflowNode(request, { query: { enabled: !!automationId } })
  const cases = useMemo(() => casesOf(data), [data])
  return { cases, isLoading: isLoading || !automationId, refetch }
}

/** The person's other conversations with the agent: not pinned, not archived, newest first. */
export function useRecentCases(limit = 20) {
  const { byType } = useCaseAutomations()
  const automationId = byType[CASE_AUTOMATION.list] ?? ''
  const request = useMemo(() => callAutomation(automationId, caseListParameters({ pinned: false, limit })), [automationId, limit])
  const { data, isLoading } = useExecuteWorkflowNode(request, { query: { enabled: !!automationId } })
  const cases = useMemo(() => casesOf(data), [data])
  return { cases, isLoading: isLoading || !automationId }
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
    async (type: CaseAutomation, parameters: Record<string, unknown>) => {
      const automationId = byType[type]
      if (!automationId) throw new Error('This workspace does not offer that for conversations yet.')
      throwIfAutomationFailed(await mutateAsync({ data: callAutomation(automationId, parameters) }))
      // read the case lists again, and only those, so the sidebar and the menu's Pin / Unpin
      // agree with what was just written
      const list = byType[CASE_AUTOMATION.list]
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: [getExecuteWorkflowNodeQueryKey()[0]],
          predicate: (q) => (q.queryKey[1] as { inputs?: { automationId?: string } } | undefined)?.inputs?.automationId === list,
        }),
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
      remove: (caseId: string) => run(CASE_AUTOMATION.remove, deleteParameters(caseId)),
    }),
    [byType, run],
  )
}

/** One conversation in the rail, with the screen it opens on. */
export interface RailConversation {
  caseId: string
  title: string
  /** the playbook the conversation is about: it opens beside it */
  playbookKey: string
  pinned: boolean
  at?: number
}

/**
 * Which playbook each case is about, from the runtime context every message of a
 * playbook's conversation carries; Build with AI's chat, which names none, as 'new'. A case
 * about anything else has no screen of its own here yet, so it is left out rather than opened
 * on the wrong one.
 */
export function playbookKeysOf(found: unknown): Record<string, string> {
  const out: Record<string, string> = {}
  for (const o of (found as { objects?: { id?: string; properties?: { additional?: { runtimeContext?: { playbookId?: unknown; intent?: unknown } } } }[] } | undefined)?.objects ?? []) {
    const context = o.properties?.additional?.runtimeContext
    const key = context?.playbookId
    if (o.id && typeof key === 'string' && key) out[o.id] = key
    // Build with AI's chat names no playbook (there was none yet): it reopens as the create
    // chat, which goes on to the playbook it made
    else if (o.id && context?.intent === 'create_playbook') out[o.id] = 'new'
  }
  return out
}

/** The person's conversations with the agent for the rail: pinned first, then the latest. */
export function useAgentConversations() {
  const pinned = usePinnedCases()
  const recent = useRecentCases()
  // Read once both lists are in, sorted so the same cases are the same query. Reading after
  // each list landed changed the ids twice on every load, and each new query started empty,
  // so every row vanished and came back twice. A later change (a pin, a new conversation)
  // keeps showing the rows it had until the new read lands.
  const settled = !pinned.isLoading && !recent.isLoading
  const ids = useMemo(
    () => [...new Set([...pinned.cases, ...recent.cases].map((c) => c.caseId))].sort(),
    [pinned.cases, recent.cases],
  )
  const { data } = useFindEntitiesByIds(
    CASE_OBJECT,
    { ids },
    { query: { enabled: settled && ids.length > 0, placeholderData: keepPreviousData } },
  )
  const keys = useMemo(() => playbookKeysOf(data), [data])
  return useMemo(() => {
    const row = (c: ChatCase, isPinned: boolean): RailConversation[] => {
      const playbookKey = keys[c.caseId]
      if (!playbookKey) return []
      return [{ caseId: c.caseId, title: c.summary || c.content || 'Untitled chat', playbookKey, pinned: isPinned, at: c.modifiedTime ?? c.createdTime }]
    }
    return {
      pinned: pinned.cases.flatMap((c) => row(c, true)),
      recent: recent.cases.flatMap((c) => row(c, false)),
    }
  }, [keys, pinned.cases, recent.cases])
}
