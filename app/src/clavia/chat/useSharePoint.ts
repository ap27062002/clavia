// The signed-in person's SharePoint connection, as the enterprise chat's useConnection reads
// it: their own active connection, then its token and domain through the platform's
// connection-auth automation; and the connect popup when they have none
// (useHandleCreateConnection), on the app's own connect route (LB-478). sharePoint.ts has the rules.
import { useCallback, useEffect, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useExecuteWorkflowNodeMutation } from '@unifyapps/app-builder-sdk/hooks/workflow'
import { unwrap } from '@/data/callable'
import { PLATFORM_AUTOMATION, lookupAnswer, usePlatformAutomation } from '@/data/composerPlatform'
import { useSignedInUser } from '@/data/signedInUser'
import { appBase } from '@/lib/appBase'
import {
  OAUTH_CHANNEL,
  SHAREPOINT_APP_NAME,
  connectUrl,
  findOwnConnection,
  getSharePointBaseUrl,
  ownConnectionsQuery,
  readAccessToken,
  readConnectionCreated,
  readConnectionRows,
  readDomain,
  sharePointRow,
  type ConnectionAuth,
} from '@/data/sharePoint'

// the connect page is the app's own route, so the popup shares the app's host and its session
const appRoot = () => `${window.location.origin}${appBase()}`

/**
 * `enabled`: the menu is open; nothing is read before it opens, as there. `token: false` reads
 * only whether the person has a connection, never its token (Settings › Connectors).
 */
export function useSharePoint(enabled: boolean, { token: withToken = true }: { token?: boolean } = {}) {
  const { userId } = useSignedInUser()
  // as the enterprise chat: the tenant's CONNECTION_AUTH_MORE_DETAILS, else the older one
  const authMore = usePlatformAutomation(PLATFORM_AUTOMATION.connectionAuthMore, enabled && withToken)
  const authOld = usePlatformAutomation(PLATFORM_AUTOMATION.connectionAuth, enabled && withToken && authMore.isFetched && !authMore.data)
  const auth = authMore.data
    ? authMore
    : { data: authOld.data, isFetched: authMore.isFetched && authOld.isFetched, isLoading: authMore.isLoading || authOld.isLoading }
  // one just made in the connect popup, until the lookup finds it
  const [created, setCreated] = useState<{ id: string; name: string }>()

  const connections = useQuery({
    queryKey: ['sharepoint-connection', userId],
    enabled: enabled && !!userId,
    // the CONNECTION lookup answers each connection's fields at the top of the object
    queryFn: async () =>
      (await findOwnConnection(
        async (offset, limit) => readConnectionRows(await lookupAnswer(ownConnectionsQuery(userId!, offset, limit))),
        userId,
      )) ?? null,
  })
  const connection = connections.data ?? created

  // the platform's own automation, called by its id as the enterprise chat calls it
  const { mutateAsync } = useExecuteWorkflowNodeMutation()
  const automationId = auth.data?.automationId
  const creds = useQuery({
    queryKey: ['sharepoint-creds', connection?.id, automationId],
    enabled: enabled && withToken && !!connection?.id && !!auth.data,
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
              parameters: { appName: SHAREPOINT_APP_NAME, connectionId: connection!.id },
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

  // the connect popup; it posts the new connection to its opener, or on the ua-oauth channel
  // when Microsoft's sign-in cut it off from this window
  // one connect at a time: a new click, a closed popup or leaving the screen drops the last
  const stopConnect = useRef<() => void>(() => {})
  const refetchConnections = connections.refetch
  useEffect(() => () => stopConnect.current(), [])
  const connect = useCallback(() => {
    stopConnect.current()
    const popup = window.open(connectUrl(appRoot(), SHAREPOINT_APP_NAME), '_blank', 'width=800,height=800')
    let channel: BroadcastChannel | undefined
    const stop = () => {
      window.removeEventListener('message', onEvent)
      channel?.close()
      clearInterval(watch)
      stopConnect.current = () => {}
    }
    const onEvent = (event: MessageEvent) => {
      if (event.source !== popup && !(event.target instanceof BroadcastChannel)) return
      const created = readConnectionCreated(event.data)
      if (!created) return
      setCreated(created)
      popup?.close()
      stop()
    }
    try {
      channel = new BroadcastChannel(OAUTH_CHANNEL)
      channel.addEventListener('message', onEvent)
    } catch {
      // no channel in this browser; the opener message still arrives
    }
    window.addEventListener('message', onEvent)
    // a popup that reads as closed may only have been cut off by Microsoft's sign-in: the
    // channel keeps listening until the next connect or leaving the screen, and the person's
    // connections are read again in case it connected and its message never arrived
    const watch = setInterval(() => {
      if (popup && !popup.closed) return
      clearInterval(watch)
      window.removeEventListener('message', onEvent)
      void refetchConnections()
    }, 1000)
    stopConnect.current = stop
  }, [refetchConnections])

  const row = sharePointRow({
    authMissing: auth.isFetched && !auth.data,
    // a retry the query holds while the tab is in the background is still loading, never "none"
    loading: auth.isLoading || (connections.isPending && connections.fetchStatus !== 'idle') || (!!connection?.id && creds.isLoading),
    connection: connection ? 'found' : connections.isError ? 'failed' : 'none',
    token,
    baseUrl,
  })

  // whether the person has a connection of their own, read without its token
  const own: 'none' | 'found' | 'failed' = connection ? 'found' : connections.isError ? 'failed' : 'none'
  const ownLoading = !connection && connections.isPending && connections.fetchStatus !== 'idle'

  return { row, baseUrl, refetchToken, connect, own, ownLoading }
}
