// What the chat box's + menu asks the platform, as the enterprise chat's composer asks it
// (request-2026-10-31-composer-plus-menu):
//
// - which of its tools the agent offers: the agent's standard-action records
//   (e_action_ai_agent, isStandardAction) — useAgentStandardToolRecords;
// - whether a platform automation is deployed on this tenant: Enhance prompt shows only when
//   FETCH_ENHANCED_PROMPT is, Add from SharePoint only when CONNECTION_AUTH_MORE_DETAILS is;
// - Enhance prompt itself: that automation, called with { aiAgentId, message }, answers
//   { success, enhancedMessage } (useEnhancePrompt.ts).
import { useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { CALLABLES_CONTEXT } from './copilotCase'

const API_BASE = import.meta.env.VITE_ENTITY_API_BASE || ''
const FETCH_CREDENTIALS: RequestCredentials = API_BASE ? 'include' : 'same-origin'

type LookupAnswer = { response?: { objects?: { properties?: Record<string, unknown> }[] } }

async function lookup(body: unknown): Promise<Record<string, unknown>[]> {
  const response = await fetch(`${API_BASE}/api/lookup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: FETCH_CREDENTIALS,
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error('The platform could not be read.')
  const answer = (await response.json()) as LookupAnswer
  return (answer.response?.objects ?? []).map((o) => o.properties ?? {})
}

/** The platform automations the + menu depends on. */
export const PLATFORM_AUTOMATION = {
  enhancePrompt: 'FETCH_ENHANCED_PROMPT',
  sharePointAuth: 'CONNECTION_AUTH_MORE_DETAILS',
} as const

/** A platform automation deployed on this tenant, or null when there is none. */
export function usePlatformAutomation(type: string, enabled = true) {
  return useQuery({
    queryKey: ['platform-automation', type],
    enabled,
    staleTime: Infinity,
    queryFn: async () => {
      const [found] = await lookup({
        type: 'ByQuery',
        lookupType: 'ENTITY',
        options: { entity_type: 'platform_automation' },
        filter: { op: 'EQUAL', field: 'properties_type', values: [type] },
      })
      const id = found?.automationId
      return typeof id === 'string' && id ? { automationId: id } : null
    },
  })
}

/** The agent's standard-action records, name → enabled; undefined while being read. */
export function useAgentStandardTools(agentId: string | undefined) {
  const { data } = useQuery({
    queryKey: ['agent-standard-tools', agentId],
    enabled: !!agentId,
    staleTime: 5 * 60_000,
    queryFn: async () => {
      const rows = await lookup({
        type: 'ByQuery',
        lookupType: 'ENTITY',
        options: { entity_type: 'e_action_ai_agent' },
        filter: {
          op: 'AND',
          values: [
            { field: 'properties_aiAgentId', op: 'EQUAL', values: [agentId] },
            { field: 'properties_isStandardAction', op: 'EQUAL', values: [true] },
          ],
        },
        page: { limit: 50, offset: 0 },
      })
      const records: Record<string, boolean> = {}
      for (const r of rows) if (typeof r.name === 'string') records[r.name] = r.enabled !== false
      return records
    },
  })
  return data
}

type EnhanceAnswer = { success?: boolean; enhancedMessage?: string; response?: { success?: boolean; enhancedMessage?: string } }

/** The enhanced prompt from an automation's answer, or undefined when it gave none. */
export function enhancedOf(answer: unknown): string | undefined {
  const a = answer as EnhanceAnswer | undefined
  const r = a?.response ?? a
  return r?.success && typeof r.enhancedMessage === 'string' && r.enhancedMessage.trim() ? r.enhancedMessage : undefined
}

/**
 * Enhance prompt: offered only when the tenant has the automation; rewrites the typed prompt
 * for the agent. Throws "Couldn't enhance the prompt" when it gives nothing back.
 */
export function useEnhancePrompt(agentId: string | undefined) {
  const { data: automation } = usePlatformAutomation(PLATFORM_AUTOMATION.enhancePrompt, !!agentId)
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const enhance = useCallback(
    async (message: string) => {
      if (!automation || !agentId) throw new Error("Couldn't enhance the prompt")
      const answer = await mutateAsync({
        data: {
          context: CALLABLES_CONTEXT,
          inputs: { automationId: automation.automationId, synchronous: true, parameters: { aiAgentId: agentId, message } },
        },
      })
      const out = enhancedOf(answer)
      if (!out) throw new Error("Couldn't enhance the prompt")
      return out
    },
    [automation, agentId, mutateAsync],
  )
  return { available: !!automation && !!agentId, enhance }
}
