// What the chat box's + menu asks the platform, as the enterprise chat's composer asks it
// (request-2026-10-31-composer-plus-menu):
//
// - which of its tools the agent offers: the agent's standard-action records
//   (e_action_ai_agent, isStandardAction) — useAgentStandardToolRecords;
// - whether a platform automation is deployed on this tenant: Add from SharePoint shows only
//   when the connection-auth automation is (useConnection.ts).
import { useMemo } from 'react'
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

/** The three capabilities a Create row makes through, as the platform's own action records name them. */
export const CREATE_TOOLS = ['createDocxOrPdf', 'createPPTX', 'createExcel'] as const

/**
 * Which kinds the answering agent can make, name → on: the agent's own standard-action records
 * (`e_action_ai_agent`, `isStandardAction`), the same read the + menu's tools come from, one record
 * per capability (`createDocxOrPdf`, `createPPTX`, `createExcel`). New Chat's Create rows show only
 * for the kinds that agent has switched on (LB-1750,
 * chat-thread.attach-context.r.the-add-menu-ends-with-a-create-section). `undefined` while the read
 * is in flight and when it fails, so the menu keeps every row rather than hiding them all for a read
 * that did not land.
 */
export function useAgentCreateTools(agentId: string | undefined) {
  const records = useAgentStandardTools(agentId)
  return useMemo(() => {
    if (!records) return undefined
    const out: Record<string, boolean> = {}
    for (const name of CREATE_TOOLS) if (name in records) out[name] = records[name] === true
    return out
  }, [records])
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
