// The signed-in person's own connection to an app, as the enterprise chat's useConnection reads
// it (their own active connection, through the platform's CONNECTION lookup), and the connect
// popup when they have none (useHandleCreateConnection), on the app's own connect route
// (LB-478). Since 2026-11-16 only Outlook is a person's own (dec.2026-11-16.connector-levels):
// Settings › Connectors' Outlook row, and the Email with Outlook buttons, read it.
// ownConnection.ts has the rules.
import { useCallback, useEffect, useRef, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { lookupAnswer } from '@/data/composerPlatform'
import { useSignedInUser } from '@/data/signedInUser'
import { appBase } from '@/lib/appBase'
import {
  OAUTH_CHANNEL,
  connectUrl,
  findOwnConnection,
  ownConnectionsQuery,
  readConnectionCreated,
  readConnectionRows,
  type OwnConnectionState,
} from '@/data/ownConnection'

// the connect page is the app's own route, so the popup shares the app's host and its session
const appRoot = () => `${window.location.origin}${appBase()}`

/** `enabled`: nothing is read until the caller needs it. */
export function useOwnConnection(appName: string, enabled: boolean) {
  const { userId } = useSignedInUser()
  // one just made in the connect popup, until the lookup finds it
  const [created, setCreated] = useState<{ id: string; name: string }>()

  const connections = useQuery({
    queryKey: ['own-connection', appName, userId],
    enabled: enabled && !!userId,
    // the CONNECTION lookup answers each connection's fields at the top of the object
    queryFn: async () =>
      (await findOwnConnection(
        async (offset, limit) => readConnectionRows(await lookupAnswer(ownConnectionsQuery(appName, userId!, offset, limit))),
        appName,
        userId,
      )) ?? null,
  })
  const connection = connections.data ?? created

  // the connect popup; it posts the new connection to its opener, or on the ua-oauth channel
  // when Microsoft's sign-in cut it off from this window
  // one connect at a time: a new click, a closed popup or leaving the screen drops the last
  const stopConnect = useRef<() => void>(() => {})
  const refetchConnections = connections.refetch
  useEffect(() => () => stopConnect.current(), [])
  const connect = useCallback(() => {
    stopConnect.current()
    const popup = window.open(connectUrl(appRoot(), appName), '_blank', 'width=800,height=800')
    let channel: BroadcastChannel | undefined
    const stop = () => {
      window.removeEventListener('message', onEvent)
      channel?.close()
      clearInterval(watch)
      stopConnect.current = () => {}
    }
    const onEvent = (event: MessageEvent) => {
      if (event.source !== popup && !(event.target instanceof BroadcastChannel)) return
      const made = readConnectionCreated(event.data)
      if (!made) return
      setCreated(made)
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
  }, [appName, refetchConnections])

  // a retry the query holds while the tab is in the background is still loading, never "none"
  const own: OwnConnectionState = connection
    ? 'found'
    : connections.isError
      ? 'failed'
      : (connections.isPending && connections.fetchStatus !== 'idle') || (enabled && !userId)
        ? 'loading'
        : connections.isSuccess
          ? 'none'
          : 'loading'

  return { own, connect }
}
