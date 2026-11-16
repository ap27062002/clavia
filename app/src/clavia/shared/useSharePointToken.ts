// The organization's SharePoint access token and domain (dec.2026-11-16.connector-levels), for
// the chat composer's Add from SharePoint (LB-478) and the Repository's Upload › SharePoint
// (LB-731). Read through `LB | SharePoint connection token`, which finds the organization's one
// SharePoint connection itself: the browser never names a connection, so it cannot ask for
// anyone else's. It answers in the shape the platform's connection-auth automation answers
// (`accessToken`, `connectionDetails.userInput.domain`), which sharePoint.ts reads.
import { useCallback } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { unwrap } from '@/data/callable'
import { SHAREPOINT_APP_NAME, getSharePointBaseUrl, readAccessToken, readDomain, type ConnectionAuth } from '@/data/sharePoint'

/** `LB | SharePoint connection token` on orbit (linked to the Legal Brain solution). */
export const ORGANIZATION_SHAREPOINT_TOKEN_AUTOMATION = '6af8d0daefdf627c6509a730'

/**
 * `enabled`: read only while the caller actually needs the token (the chat's menu is open with
 * the organization connected, or the Repository's Upload menu is) so nothing is read before then.
 */
export function useSharePointToken(enabled: boolean) {
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const creds = useQuery({
    queryKey: ['sharepoint-organization-creds'],
    enabled,
    staleTime: 0,
    retry: 1,
    queryFn: async () =>
      unwrap<ConnectionAuth & { success?: boolean }>(
        await mutateAsync({
          data: {
            id: 'getConnectionDetails',
            context: { appName: 'callables', resourceName: 'callables_call_automation' },
            inputs: {
              automationId: ORGANIZATION_SHAREPOINT_TOKEN_AUTOMATION,
              synchronous: true,
              parameters: { appName: SHAREPOINT_APP_NAME },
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
    loading: enabled && creds.isPending && creds.fetchStatus !== 'idle',
    failed: creds.isError,
    token,
    baseUrl,
    refetchToken,
  }
}
