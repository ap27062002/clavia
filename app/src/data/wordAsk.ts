// The Word pane's Ask tab: which agent answers, and how the empty chat greets the person.
//
// The wording is read the same way the old no-code add-in read it (its global page,
// `updateESConfig`): the platform's `enterprise_search_global_config` record,
// `copilot.instances.msAddins`, laid over the defaults below. The person's name comes from their `ai_agent_user_setting` alias,
// and falls back to their platform name.

import { useMemo } from 'react'

import { useData } from '@/lib/data'
import { useSignedInUser } from '@/data/signedInUser'

const GLOBAL_CONFIG = 'enterprise_search_global_config'
const USER_SETTING = 'ai_agent_user_setting'
const MODEL_OBJECT = 'ai_agent_llm_model'

/**
 * The agent that answers in the Word pane: "Legal Brain Word Assistant" on orbit, made on
 * 2026-10-30 as a copy of QA's `enterprise_search_agent` (the old add-in's agent). Named
 * here, not read from `enterprise_search_global_config`: that record is shared by every app on
 * the tenant, so its agent id is not this app's to rely on.
 */
const WORD_AGENT_ID = 'legal_brain_word_agent'

/** Today's add-in defaults, from the old app's `updateESConfig`. */
const DEFAULTS = {
  inputPlaceholder: 'Ask anything',
  greetingSubtitle: 'How can I help you today?',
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
  placeholder: string
  /** the name in the greeting, set in italics as the old `Hello <i>name</i>` was; '' when unknown */
  greetingName: string
  /** "Hello <name>" — the old greeting title, without its HTML */
  greetingTitle: string
  greetingSubtitle: string
  loading: boolean
}

interface GlobalConfigRow {
  id: string
  copilot?: {
    shared?: { modelSelector?: { enabledModelIds?: string[] } }
    instances?: {
      msAddins?: {
        modelSelectorEnabled?: boolean
        inputPlaceholder?: string
        greetingTitle?: string
        greetingSubtitle?: string
      }
    }
  }
}

interface UserSettingRow {
  id: string
  alias?: string
}

const text = (value: unknown) => (typeof value === 'string' && value.trim() ? value.trim() : undefined)

// The old greeting title held HTML (`Hello <i>alias</i>`). The pane draws its own emphasis.
const plain = (value: string) => value.replace(/<[^>]*>/g, '').trim()

export function useWordAskSettings(): WordAskSettings {
  const user = useSignedInUser()

  const config = useData<GlobalConfigRow[]>('wordAskGlobalConfig', 'storage', {
    object: GLOBAL_CONFIG,
    limit: 1,
  })
  const setting = useData<UserSettingRow[]>('wordAskUserSetting', 'storage', {
    // empty object = no read until the user id is known
    object: user.userId ? USER_SETTING : '',
    where: user.userId ? [{ property: 'id', filter: { operator: 'EQUAL', value: user.userId } }] : [],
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

  return useMemo(() => {
    const instance = configRow?.copilot?.instances?.msAddins
    const name = text(setting.data?.[0]?.alias) ?? text(user.name) ?? ''
    const title = text(instance?.greetingTitle)
    return {
      agentId: WORD_AGENT_ID,
      modelSelectorEnabled,
      models: models.data ?? [],
      placeholder: text(instance?.inputPlaceholder) ?? DEFAULTS.inputPlaceholder,
      greetingName: title ? '' : name,
      greetingTitle: title ? plain(title) : name ? `Hello ${name}` : 'Hello',
      greetingSubtitle: text(instance?.greetingSubtitle) ?? DEFAULTS.greetingSubtitle,
      // the placeholder is read once by the copilot, so wait for the config before mounting
      loading: config.loading,
    }
  }, [configRow, config.loading, modelSelectorEnabled, models.data, setting.data, user.name])
}

