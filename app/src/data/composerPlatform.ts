// What the chat box's + menu asks the platform, as the enterprise chat's composer asks it
// (request-2026-10-31-composer-plus-menu):
//
// - which of its tools the agent offers: the agent's standard-action records
//   (e_action_ai_agent, isStandardAction) — useAgentStandardToolRecords;
// - whether a platform automation is deployed on this tenant: Add from SharePoint shows only
//   when the connection-auth automation is (useConnection.ts).
import { useQuery } from '@tanstack/react-query'

const API_BASE = import.meta.env.VITE_ENTITY_API_BASE || ''
const FETCH_CREDENTIALS: RequestCredentials = API_BASE ? 'include' : 'same-origin'

type LookupAnswer = { response?: { objects?: { properties?: Record<string, unknown> }[] } }

/** The platform's lookup answer as it comes. */
export async function lookupAnswer(body: unknown): Promise<unknown> {
  const response = await fetch(`${API_BASE}/api/lookup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: FETCH_CREDENTIALS,
    body: JSON.stringify(body),
  })
  if (!response.ok) throw new Error('The platform could not be read.')
  return response.json()
}

/** An ENTITY lookup's rows: each record's fields, which sit under `properties`. */
export async function lookup(body: unknown): Promise<Record<string, unknown>[]> {
  const answer = (await lookupAnswer(body)) as LookupAnswer
  return (answer.response?.objects ?? []).map((o) => o.properties ?? {})
}

/** The platform automations the + menu depends on. */
export const PLATFORM_AUTOMATION = {
  // the enterprise chat asks CONNECTION_AUTH_MORE_DETAILS for SharePoint; this tenant has
  // only CONNECTION_AUTH_DETAILS, whose answer readAccessToken also reads, and the app's
  // GET_CONNECTION_TOKEN data source calls that one
  connectionAuth: 'CONNECTION_AUTH_DETAILS',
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
