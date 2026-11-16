// A SharePoint connection's access token, read through the platform's connection-auth
// automation, however the connection id was found: the chat composer's own connection
// (useSharePoint.ts, LB-478), or the Repository's one company connection
// (RepositoryListScreen.tsx, LB-731, dec.2026-11-12.one-company-connection). This hook knows
// only a connection id; who it belongs to is each caller's own business.
import { useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { unwrap } from '@/data/callable'
import { PLATFORM_AUTOMATION, usePlatformAutomation } from '@/data/composerPlatform'
import { SHAREPOINT_APP_NAME, getSharePointBaseUrl, readAccessToken, readDomain, type ConnectionAuth } from '@/data/sharePoint'

/**
 * `enabled`: read only while the caller actually needs the token (the chat's menu is open, or
 * the Repository's picker was asked for) so nothing is read before then. The automation lookup
 * itself does not need a connection id yet; only the token read does.
 */
export function useSharePointToken(connectionId: string | undefined, enabled: boolean) {
  // as the enterprise chat: the tenant's CONNECTION_AUTH_MORE_DETAILS, else the older one
  const authMore = usePlatformAutomation(PLATFORM_AUTOMATION.connectionAuthMore, enabled)
  const authOld = usePlatformAutomation(PLATFORM_AUTOMATION.connectionAuth, enabled && authMore.isFetched && !authMore.data)
  const auth = authMore.data
    ? authMore
    : { data: authOld.data, isFetched: authMore.isFetched && authOld.isFetched, isLoading: authMore.isLoading || authOld.isLoading }

  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const automationId = auth.data?.automationId
  const creds = useQuery({
    queryKey: ['sharepoint-creds', connectionId, automationId],
    enabled: enabled && !!connectionId && !!auth.data,
    staleTime: 0,
    queryFn: async () =>
      unwrap<ConnectionAuth & { success?: boolean }>(
        await mutateAsync({
          data: {
            id: 'getConnectionDetails',
            context: { appName: 'callables', resourceName: 'callables_call_automation' },
            inputs: {
              automationId,
              synchronous: true,
              parameters: { appName: SHAREPOINT_APP_NAME, connectionId: connectionId! },
            },
            options: {},
          },
        }),
        'SharePoint could not be reached.',
      ),
  })

  const token = readAccessToken(creds.data)
  const baseUrl = getSharePointBaseUrl(readDomain(creds.data))
  const refetchToken = useCallback(async () => readAccessToken((await creds.refetch()).data), [creds])

  return {
    /** the connection-auth automation itself is not deployed on this tenant */
    authMissing: auth.isFetched && !auth.data,
    loading: auth.isLoading || (!!connectionId && creds.isLoading),
    token,
    baseUrl,
    refetchToken,
  }
}
