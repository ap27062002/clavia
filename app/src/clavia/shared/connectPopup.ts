// The platform's connect popup, and how its answer is heard: it posts the new connection to its
// opener, or on the ua-oauth channel when a provider's sign-in cut it off from this window. The
// opener message is sent with target origin `*`, so only a message from OUR popup, on the app's
// own origin (the connect page is the app's own route), is taken: any other window could post the
// same shape. A channel message is taken only while this listener runs, and never one naming
// another app. Shared by a person's own Outlook (useOwnConnection, LB-478) and Clavia's Slack and
// Gmail channels (screen.deployments).
import { OAUTH_CHANNEL, readConnectionAppName, readConnectionCreated } from '@/data/ownConnection'

export interface MadeConnection {
  id: string
  name: string
}

/**
 * Listens for the connection `popup` makes. `onMade` runs once, then the popup is closed and the
 * listening stops. When the popup reads as closed, the window message stops being heard and
 * `onClosed` runs, but the channel keeps listening (a sign-in may only have cut the popup off)
 * until the returned stop is called. `appName`, when given, drops a message whose connection
 * names another app; a message that names no app is still taken.
 */
export function listenForConnection(
  popup: Window | null,
  onMade: (made: MadeConnection) => void,
  onClosed: () => void = () => {},
  appName?: string,
): () => void {
  let channel: BroadcastChannel | undefined
  let done = false
  const stop = () => {
    done = true
    window.removeEventListener('message', onWindowMessage)
    channel?.close()
    clearInterval(watch)
  }
  function take(data: unknown) {
    if (done) return
    const made = readConnectionCreated(data)
    if (!made) return
    const app = readConnectionAppName(data)
    if (appName && app && app !== appName) return
    popup?.close()
    stop()
    onMade(made)
  }
  function onWindowMessage(event: MessageEvent) {
    if (!popup || event.source !== popup || event.origin !== window.location.origin) return
    take(event.data)
  }
  const onChannelMessage = (event: MessageEvent) => take(event.data)
  try {
    channel = new BroadcastChannel(OAUTH_CHANNEL)
    channel.addEventListener('message', onChannelMessage)
  } catch {
    // no channel in this browser; the opener message still arrives
  }
  window.addEventListener('message', onWindowMessage)
  const watch = setInterval(() => {
    if (popup && !popup.closed) return
    clearInterval(watch)
    window.removeEventListener('message', onWindowMessage)
    onClosed()
  }, 1000)
  return stop
}
