// The one link from this page to the add-on's sidebar page that framed it (LB-1077). Made once per
// page (signIn/sidebarSignIn.ts, sidebarConnection), so the pane, the sign-in screen and the
// token's first send share it. Only once a LISTED sidebar says hello does the token the add-on
// keeps (or the page's own copy) go on calls to the platform, until the platform refuses it with a
// 401: then it is dropped and the add-on asked to forget it. With no hello, no token is sent.

import { useEffect, useState } from 'react'

import type { DocsTransport } from './bridge/transport'
import type { SidebarConnection } from './bridge/postMessageTransport'
import { forgetSidebarToken, sendTokenOnPlatformCalls, sidebarConnection, tokenInFrame } from './signIn/sidebarSignIn'

export { sidebarConnection }

export type SidebarState =
  | { status: 'connecting' }
  /** The sidebar answered: the document can be read and written through it. */
  | { status: 'ready'; connection: SidebarConnection; transport: DocsTransport }
  /** No sidebar answered: a plain browser tab, or a frame that is not the add-on's. */
  | { status: 'no-sidebar' }

/**
 * Sends the add-on's token on every platform call; when the platform answers 401 to it, stops
 * sending it and asks the add-on to forget it, so the next open shows the sign-in screen.
 */
export function installSidebarToken(
  connection: Pick<SidebarConnection, 'clearToken'>,
  token: string | null,
  win: Parameters<typeof sendTokenOnPlatformCalls>[1] = window,
): void {
  sendTokenOnPlatformCalls(token, win, () => {
    void forgetSidebarToken(connection)
  })
}

export function useSidebar(): SidebarState {
  const [state, setState] = useState<SidebarState>(() => (sidebarConnection() ? { status: 'connecting' } : { status: 'no-sidebar' }))
  useEffect(() => {
    const connection = sidebarConnection()
    if (!connection) return
    let live = true
    void connection.hello.then((hello) => {
      if (!live) return
      if (!hello) {
        setState({ status: 'no-sidebar' })
        return
      }
      // the add-on keeps none (the sign-in happened before it could be told): the page's own copy
      // stands, and the add-on is given it for next time; an add-on with none never wipes it
      const kept = hello.token ?? tokenInFrame()
      if (kept && !hello.token) void connection.saveToken(kept).catch(() => undefined)
      installSidebarToken(connection, kept)
      setState({ status: 'ready', connection, transport: connection.transport })
    })
    return () => {
      live = false
    }
  }, [])
  return state
}
