// The Word pane's Ask tab: which agent answers, what the empty chat says, and the model picker.
//
// The wording is Clavia's, as the current ChargePoint add-in shows it (LB-198): "Ask Clavia",
// its subtitle, and the composer's "Ask, or tell Clavia what to do". It is fixed here rather
// than read from `enterprise_search_global_config`, which every app on the tenant shares, so
// another app's greeting cannot leak into this pane. The model picker still reads that record
// (`copilot.instances.msAddins` and `copilot.shared.modelSelector`), as the old add-in did.

import { useMemo } from 'react'

import { useData } from '@/lib/data'
import { CLAVIA_AGENT_ID } from '@/clavia/assistant/agent'

const GLOBAL_CONFIG = 'enterprise_search_global_config'
const MODEL_OBJECT = 'ai_agent_llm_model'

/**
 * The agent that answers in the Word pane: the app's own, `clavia_agent`, the one every Clavia
 * chat uses (LB-197). Its word-add-in skill carries the Word behaviour, and its document-review
 * and clause-guidance skills are the ones ChargePoint's "Ask Clavia" agent uses. The Word tools
 * are not the agent's: the word.js bundle hands them to whichever agent the copilot talks to.
 *
 * It replaced `legal_brain_word_agent`, a copy of QA's `enterprise_search_agent` with no
 * instructions, tools or skills: the ChargePoint add-in's fallback agent, not its Ask Clavia.
 */
const WORD_AGENT_ID = CLAVIA_AGENT_ID

/** What the empty chat and the composer say, word for word as the ChargePoint add-in has them. */
export const WORD_ASK_TEXT = {
  title: 'Ask Clavia',
  subtitle: 'Ask about this contract, or have it flagged and redrafted against the playbook.',
  placeholder: 'Ask, or tell Clavia what to do',
} as const

/** A model the person may pick in the composer (a flat `ai_agent_llm_model` row). */
export interface WordAskModel {
  id: string
  name?: string
  description?: string
  iconUrl?: string
  modelGroup?: string
}

export interface WordAskSettings {
  agentId: string
  /** whether the composer shows the model picker (the old page's `modelSelectorEnabled`, default on) */
  modelSelectorEnabled: boolean
  /** the models the picker offers; it can be empty while the picker is on, as on QA */
  models: WordAskModel[]
  loading: boolean
}

interface GlobalConfigRow {
  id: string
  copilot?: {
    shared?: { modelSelector?: { enabledModelIds?: string[] } }
    instances?: {
      msAddins?: {
        modelSelectorEnabled?: boolean
      }
    }
  }
}

export function useWordAskSettings(): WordAskSettings {
  const config = useData<GlobalConfigRow[]>('wordAskGlobalConfig', 'storage', {
    object: GLOBAL_CONFIG,
    limit: 1,
  })
  const configRow = config.data?.[0]
  const modelSelectorEnabled = configRow?.copilot?.instances?.msAddins?.modelSelectorEnabled !== false
  const modelIds = modelSelectorEnabled ? (configRow?.copilot?.shared?.modelSelector?.enabledModelIds ?? []) : []
  const models = useData<WordAskModel[]>('wordAskModels', 'storage', {
    object: modelIds.length ? MODEL_OBJECT : '',
    where: modelIds.length ? [{ property: 'id', filter: { operator: 'IN', value: modelIds } }] : [],
    limit: 50,
  })

  return useMemo(
    () => ({
      agentId: WORD_AGENT_ID,
      modelSelectorEnabled,
      models: models.data ?? [],
      // the composer reads its actions once, so wait for the config before mounting
      loading: config.loading,
    }),
    [config.loading, modelSelectorEnabled, models.data],
  )
}

