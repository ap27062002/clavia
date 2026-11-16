// The platform's connect pages, served on the app's own routes (LB-478). Since 2026-11-16 only
// Outlook is connected from the app (Settings › Connectors' Connect, dec.2026-11-16.connector-levels):
// its popup opens /runtime-auth/new/:appName here rather than on the platform's host, where the
// person has no session; the SDK draws the platform's own form for the connector, and the
// provider returns the popup to /complete/oauth/:oauthId, which creates the connection and
// reports it to the opener (useOwnConnection) as UAEvent:ConnectionCreated.
// The SDK draws the form as it is; .cv-connect on its root only re-points the palette to
// Clavia's colours (clavia.css).
import { useParams } from 'react-router-dom'
import { CompleteOAuthPage, RuntimeConnectionPage } from '@unifyapps/app-builder-sdk-connections/connections'
import '@unifyapps/app-builder-sdk-connections/copilot.css'

const PALETTE_CLASS = 'cv-connect'

export function RuntimeConnectionRoute() {
  const { appName = '' } = useParams()
  return <RuntimeConnectionPage appName={appName} className={PALETTE_CLASS} colorScheme="light" />
}

export function CompleteOAuthRoute() {
  const { oauthId = '' } = useParams()
  return <CompleteOAuthPage oauthId={oauthId} className={PALETTE_CLASS} colorScheme="light" />
}
