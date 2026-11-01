// The signed-in person's SharePoint connection, as the enterprise chat's useConnection reads
// it: their own active connection, then its token and domain through the platform's
// connection-auth automation; and the connect popup when they have none
// (useHandleCreateConnection). sharePoint.ts has the rules.
import { useCallback, useEffect, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useCallable } from '@/data/callable'
import { GET_CONNECTION_TOKEN } from '@/data/callables'
import { PLATFORM_AUTOMATION, lookup, usePlatformAutomation } from '@/data/composerPlatform'
import { useSignedInUser } from '@/data/signedInUser'
import {
  OAUTH_CHANNEL,
  SHAREPOINT_APP_NAME,
  connectUrl,
  getSharePointBaseUrl,
  ownConnection,
  readAccessToken,
  readConnectionCreated,
  readDomain,
  sharePointRow,
  type ConnectionAuth,
} from '@/data/sharePoint'

const platformOrigin = () => import.meta.env.VITE_PLATFORM_ORIGIN || window.location.origin

/** `enabled`: the menu is open; nothing is read before it opens, as there. */
export function useSharePoint(enabled: boolean) {
  const { userId } = useSignedInUser()
  const auth = usePlatformAutomation(PLATFORM_AUTOMATION.connectionAuth, enabled)
  // one just made in the connect popup, until the lookup finds it
  const [created, setCreated] = useState<{ id: string; name: string }>()

  const connections = useQuery({
    queryKey: ['sharepoint-connection', userId],
    enabled: enabled && !!userId,
    queryFn: async () =>
      ownConnection(
        await lookup({
          type: 'ByQuery',
          lookupType: 'CONNECTION',
          options: {},
          filter: {
            op: 'AND',
            values: [
              { field: 'appName', op: 'EQUAL', values: [SHAREPOINT_APP_NAME] },
              { field: 'active', op: 'EQUAL', values: [true] },
            ],
          },
          page: { limit: 50, offset: 0 },
        }),
        userId,
      ) ?? null,
  })
  const connection = connections.data ?? created

  const { call } = useCallable<ConnectionAuth & { success?: boolean }>(GET_CONNECTION_TOKEN, 'SharePoint could not be reached.')
  const creds = useQuery({
    queryKey: ['sharepoint-creds', connection?.id],
    enabled: enabled && !!connection?.id && !!auth.data,
    staleTime: 0,
    queryFn: () => call({ appName: SHAREPOINT_APP_NAME, connectionId: connection!.id }),
  })

  const token = readAccessToken(creds.data)
  const baseUrl = getSharePointBaseUrl(readDomain(creds.data))
  const refetchToken = useCallback(async () => readAccessToken((await creds.refetch()).data), [creds])

  // the platform's connect popup; it posts the new connection to its opener, or on the
  // ua-oauth channel when it shares this origin
  // one connect at a time: a new click, a closed popup or leaving the screen drops the last
  const stopConnect = useRef<() => void>(() => {})
  useEffect(() => () => stopConnect.current(), [])
  const connect = useCallback(() => {
    stopConnect.current()
    const popup = window.open(connectUrl(platformOrigin(), SHAREPOINT_APP_NAME), '_blank', 'width=800,height=800')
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
    // a popup closed without connecting leaves nothing listening
    const watch = setInterval(() => {
      if (!popup || popup.closed) stop()
    }, 1000)
    stopConnect.current = stop
  }, [])

  const row = sharePointRow({
    authMissing: auth.isFetched && !auth.data,
    loading: auth.isLoading || connections.isLoading || (!!connection?.id && creds.isLoading),
    token,
    baseUrl,
  })

  return { row, baseUrl, refetchToken, connect }
}
