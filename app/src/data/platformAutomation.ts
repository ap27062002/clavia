// A platform automation reached by its `platform_automation` row (LB-1554).
//
// The row's id IS a fixed name (`COPILOT_LOOKUP`, `LEGAL_INTAKE_LIST_TEMPLATES` and so on), and the
// automation it stands for is at `properties.automationId`. The row is read once and kept for the
// session; the automation is then called through the callables app with its own parameters. This is
// how the chat's menu (chatCase.ts) and Intake's New Request picker reach theirs.
import { useMemo } from 'react'
import { useFindEntitiesByIds } from '@unifyapps/app-builder-sdk/hooks/object'
import { CALLABLES_CONTEXT } from '@/data/copilotCase'

/** One call to a platform automation, as the callables app takes it. */
export function callAutomation(automationId: string, parameters: Record<string, unknown>) {
  return { context: CALLABLES_CONTEXT, inputs: { automationId, synchronous: true, parameters } }
}

/** Each row's automation id, by the row's id, from a find-by-ids answer; a row with no automation id is left out. */
export function automationIdsOf<T extends string>(found: unknown): Partial<Record<T, string>> {
  const out: Partial<Record<T, string>> = {}
  for (const o of (found as { objects?: { id?: string; properties?: { automationId?: unknown } }[] } | undefined)?.objects ?? []) {
    const id = o.properties?.automationId
    if (o.id && typeof id === 'string' && id) out[o.id as T] = id
  }
  return out
}

/** The automation ids behind these `platform_automation` rows, read once for the session. */
export function usePlatformAutomations<T extends string>(rows: readonly T[]) {
  const key = rows.join(',')
  const ids = useMemo(() => (key ? key.split(',') : []), [key])
  const { data, isLoading, isError, refetch } = useFindEntitiesByIds('platform_automation', { ids }, { query: { staleTime: Infinity } })
  const byType = useMemo(() => automationIdsOf<T>(data), [data])
  return { byType, isLoading, isError, refetch }
}
