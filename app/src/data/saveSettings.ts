// Saves one Settings › General field through `Legal Intake | Save Settings` (LB-629). The
// automation, not the browser, decides who may: the company name (the settings row,
// legal_intake_settings key default) only a legal admin; the profile fields (the person's own
// ai_agent_user_setting row) anyone signed in, for themselves. A refusal throws its own sentence.
import { useCallback } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { internals, unwrap } from './callable'
import { SAVE_SETTINGS } from './callables'
import { ENTITY } from './bindings'

/** The settings fields the automation saves. `templateEditMode` (`word` or `clavia`) is the company's, a legal
 *  admin's alone, and Word only while SharePoint is connected (LB-1545, legal-intake-settings.set-template-edit-mode). */
export type SettingsField = 'company' | 'fullName' | 'alias' | 'instructions' | 'templateEditMode'

const isSettingsRead = (key: readonly unknown[]) =>
  JSON.stringify(key).includes(`"object_type":"${ENTITY.legalIntakeSettings}"`)

export function saveSettingsRequest(field: SettingsField, value: string) {
  return {
    id: SAVE_SETTINGS.id,
    context: SAVE_SETTINGS.context,
    inputs: { ...SAVE_SETTINGS.storedInputs, parameters: { __internals__: internals(), field, value } },
  }
}

/** Saves the field, then reads the settings row again so every screen shows the new value. */
export function useSaveSettingsField() {
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const queryClient = useQueryClient()
  return useCallback(
    async (field: SettingsField, value: string) => {
      unwrap(await mutateAsync({ data: saveSettingsRequest(field, value) }), 'The setting was not saved.')
      await queryClient.invalidateQueries({ predicate: (q) => isSettingsRead(q.queryKey) })
    },
    [mutateAsync, queryClient],
  )
}
