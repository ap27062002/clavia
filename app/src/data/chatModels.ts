// The models New Chat's model picker offers (LB-1562): the tenant's enabled models, read as the Word
// pane's picker reads them (data/wordAsk.ts): `enterprise_search_global_config`
// copilot.shared.modelSelector.enabledModelIds, then those rows of `ai_agent_llm_model`.
import { useCallback, useEffect, useMemo, useSyncExternalStore } from 'react'
import { useData } from '@/lib/data'
import { useSignedInUser } from '@/data/signedInUser'
import { AUTO, isStaleModelPick, readModelPick, resolveModelPick, writeModelPick } from '@/data/modelPick'

const GLOBAL_CONFIG = 'enterprise_search_global_config'
const MODEL_OBJECT = 'ai_agent_llm_model'

/** A model the person may pick: a flat `ai_agent_llm_model` row. */
export interface ChatModel {
  id: string
  name?: string
  description?: string
  iconUrl?: string
}

interface GlobalConfigRow {
  id: string
  copilot?: { shared?: { modelSelector?: { enabledModelIds?: string[] } } }
}

export interface ChatModels {
  /** the enabled models in the order the tenant lists them; empty when none or the read failed */
  models: ChatModel[]
  loading: boolean
  /** the config or the model rows could not be read */
  failed: boolean
}

export function useChatModels(enabled = true): ChatModels {
  const config = useData<GlobalConfigRow[]>('chatModelConfig', 'storage', {
    object: enabled ? GLOBAL_CONFIG : '',
    limit: 1,
  })
  const ids = config.data?.[0]?.copilot?.shared?.modelSelector?.enabledModelIds
  const key = (ids ?? []).join(',')
  const where = useMemo(
    () => (key ? [{ property: 'id', filter: { operator: 'IN' as const, value: key.split(',') } }] : []),
    [key],
  )
  const rows = useData<ChatModel[]>('chatModels', 'storage', {
    object: key ? MODEL_OBJECT : '',
    where,
    limit: 50,
  })
  return useMemo(() => {
    const order = key ? key.split(',') : []
    const byId = new Map((rows.data ?? []).map((m) => [m.id, m]))
    return {
      // a failed read offers nothing, so the picker stays hidden and messages go with Auto
      models: config.error || rows.error ? [] : order.flatMap((id) => (byId.has(id) ? [byId.get(id)!] : [])),
      loading: enabled && (config.loading || (!!key && rows.loading)),
      failed: !!(config.error || rows.error),
    }
  }, [key, rows.data, rows.error, rows.loading, config.error, config.loading, enabled])
}

// the pick made on this page, per person, shared by the box that shows it and the copilot that sends
// it; before any pick, the one remembered in this browser
const chosen = new Map<string, string>()
const listeners = new Set<() => void>()
const subscribe = (fn: () => void) => {
  listeners.add(fn)
  return () => void listeners.delete(fn)
}

export interface ChatModelPick extends ChatModels {
  /** whether the picker is drawn: loaded, with at least one enabled model */
  show: boolean
  /** AUTO, or an enabled model's id */
  pick: string
  setPick: (id: string) => void
}

/** New Chat's model pick (LB-1562): Auto unless the person picked a model the tenant still enables. */
export function useChatModelPick(enabled = true): ChatModelPick {
  const { models, loading, failed } = useChatModels(enabled)
  const userId = useSignedInUser().userId
  const made = useSyncExternalStore(subscribe, () => (userId ? chosen.get(userId) : undefined))
  const ids = useMemo(() => models.map((m) => m.id), [models])
  const kept = made ?? readModelPick(userId)
  const pick = useMemo(() => resolveModelPick(kept, ids), [kept, ids])
  // a kept model the workspace no longer offers is cleared, once a list was read without it
  const stale = enabled && isStaleModelPick(kept, ids, { loading, failed })
  useEffect(() => {
    if (!stale || !userId) return
    chosen.delete(userId)
    writeModelPick(userId, AUTO)
    listeners.forEach((fn) => fn())
  }, [stale, userId])
  const setPick = useCallback(
    (id: string) => {
      if (!userId) return
      chosen.set(userId, id)
      writeModelPick(userId, id)
      listeners.forEach((fn) => fn())
    },
    [userId],
  )
  return { models, loading, failed, show: enabled && !loading && models.length > 0, pick, setPick }
}
