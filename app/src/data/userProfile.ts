// The signed-in person's profile on Settings › General (LB-629): their full name, the name
// Clavia calls them, and the standing instructions for every chat.
//
// It is the enterprise chat app's own record, `ai_agent_user_setting`, one row per person whose
// id is the platform user id. The enterprise chat reads it the same way (its `fetchProfile`)
// and saves one field at a time when a box loses focus (its `upsertUserProfileDetails`); here the
// save goes through `Legal Intake | Save Settings`. A name set in either app shows in both.
import { useCallback, useMemo } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { unwrap } from '@/data/callable'
import { saveSettingsRequest } from '@/data/saveSettings'
import { useSignedInUser } from '@/data/signedInUser'
import { useData } from '@/lib/data'

export const USER_SETTING_OBJECT = 'ai_agent_user_setting'

export type ProfileField = 'fullName' | 'alias' | 'instructions'

export interface UserProfile {
  fullName: string
  /** what Clavia calls the person — the enterprise chat's "alias" */
  alias: string
  instructions: string
}

interface UserSettingRow {
  id: string
  fullName?: unknown
  alias?: unknown
  instructions?: unknown
}

const text = (v: unknown) => (typeof v === 'string' ? v : '')

/**
 * The profile as the enterprise chat's `fetchProfile` makes it: a blank name, or no row at
 * all, falls back to the person's platform name, and the instructions to none.
 */
export function profileOf(row: UserSettingRow | undefined, platformName: string): UserProfile {
  return {
    fullName: text(row?.fullName).trim() || platformName,
    alias: text(row?.alias).trim() || platformName,
    instructions: text(row?.instructions),
  }
}

/** The person's own row: its id is their platform user id. */
export function useUserProfile() {
  const me = useSignedInUser()
  const where = useMemo(() => [{ property: 'id', filter: { operator: 'EQUAL' as const, value: me.userId ?? '' } }], [me.userId])
  const { data, loading, error } = useData<UserSettingRow[]>('user-profile', 'storage', {
    object: me.userId ? USER_SETTING_OBJECT : '',
    where,
    limit: 1,
  })
  const row = data?.[0]
  const profile = useMemo(() => profileOf(row, me.name?.trim() ?? ''), [row, me.name])
  return { profile, exists: !!row, loading: loading || me.loading, error }
}

const isProfileRead = (key: readonly unknown[]) =>
  JSON.stringify(key).includes(`"object_type":"${USER_SETTING_OBJECT}"`)

/**
 * Saves one field of the person's own row through `Legal Intake | Save Settings`, which makes
 * the row on the first save and only ever writes the signed-in person's own (its id is their
 * user id, set on the server). A refusal throws the automation's own sentence.
 */
export function useSaveProfileField() {
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const queryClient = useQueryClient()
  return useCallback(
    async (field: ProfileField, value: string) => {
      unwrap(
        await mutateAsync({ data: saveSettingsRequest(field, value) }),
        'Your change was not saved. Try again.',
      )
      await queryClient.invalidateQueries({ predicate: (q) => isProfileRead(q.queryKey) })
    },
    [mutateAsync, queryClient],
  )
}
