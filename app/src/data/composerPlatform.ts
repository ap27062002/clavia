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

/** One skill the "/" menu offers: its record id (sent with the message), its name and description. */
export interface AgentSkill {
  id: string
  name: string
  description: string
}

type SkillAnswer = {
  response?: { objects?: { id?: string; properties?: Record<string, unknown> }[]; hasMore?: boolean }
}

/** The page the skill list is read in; the read goes on until the platform says there is no more. */
export const SKILL_PAGE = 50

/**
 * The skills an agent offers people, as the platform's own skill library reads them (LB-870,
 * chat-thread.ask.r.slash-opens-the-skill-library): the agent's skill records (e_skill_ai_agent)
 * whose accessibleTo names it and that are not marked hidden, which the signed-in person may read.
 * Every page is read, so the list never stops silently at a page's end. A failed read is an error,
 * so the menu can say so; an agent with no skills is an empty list.
 */
export async function readAgentSkills(agentId: string): Promise<AgentSkill[]> {
  const out: AgentSkill[] = []
  for (let offset = 0; ; offset += SKILL_PAGE) {
    const answer = (await lookupAnswer({
      type: 'ByQuery',
      lookupType: 'ENTITY',
      options: { entity_type: 'e_skill_ai_agent' },
      filter: {
        op: 'AND',
        values: [
          { field: 'properties_accessibleTo', op: 'IN', values: [`ai_agent/${agentId}`] },
          {
            op: 'OR',
            values: [
              { field: 'properties_isHidden', op: 'NOT_EQUAL', values: [true] },
              { field: 'properties_isHidden', op: 'MISSING' },
            ],
          },
        ],
      },
      page: { limit: SKILL_PAGE, offset },
    })) as SkillAnswer
    const rows = answer.response?.objects ?? []
    for (const r of rows) {
      const name = r.properties?.name
      if (typeof r.id === 'string' && typeof name === 'string' && name) {
        const d = r.properties?.description
        out.push({ id: r.id, name, description: typeof d === 'string' ? d : '' })
      }
    }
    if (!answer.response?.hasMore || rows.length < SKILL_PAGE) break
  }
  return out
}

/** The skills an agent offers, read once per agent; `undefined` agent reads nothing. */
export function useAgentSkills(agentId: string | undefined) {
  return useQuery({
    queryKey: ['agent-skills', agentId],
    enabled: !!agentId,
    staleTime: 5 * 60_000,
    retry: 1,
    queryFn: () => readAgentSkills(agentId!),
  })
}
