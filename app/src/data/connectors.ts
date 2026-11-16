// Settings › Connectors (feat.settings-app.scope.connectors): what each row shows.
//
// - Outlook and DocuSign are the organization's: one connection each, named on the settings row
//   (legal_intake_settings `outlook.connectionId`, `signing.docusign.connectionId`). Whether it
//   exists and is active is read by `LB | Organization connection status`, which answers only yes
//   or no. Not connected: the row asks the person to have their admin set it up. No button.
// - SharePoint is the person's own: their own active connection, read as Add from SharePoint
//   reads it (useSharePoint). None: a Connect button that opens the same connect page (LB-478).
//
// Pure, so every rule is asserted in ./connectors.test.ts.
import type { AutomationOutcome } from './callable'

export type ConnectorKey = 'outlook' | 'sharepoint' | 'docusign'

/** What one row shows on the right, and the line under its name. */
export type ConnectorState = 'loading' | 'connected' | 'ask-admin' | 'connect' | 'failed'

export const CONNECTOR_TEXT = {
  connected: 'Connected',
  notConnected: 'Not connected',
  askAdmin: 'Ask your admin to set this up.',
  connect: 'Connect',
  checking: 'Checking…',
  failed: 'Couldn’t check this connection. Try again later.',
} as const

/** The rows, in the order they show. */
export const CONNECTORS: readonly { key: ConnectorKey; name: string; icon: string; level: 'organization' | 'person' }[] = [
  { key: 'outlook', name: 'Outlook', icon: 'microsoft-outlook', level: 'organization' },
  { key: 'sharepoint', name: 'SharePoint', icon: 'microsoft-sharepoint', level: 'person' },
  { key: 'docusign', name: 'DocuSign', icon: 'docusign', level: 'organization' },
]

/** What `LB | Organization connection status` answers. */
export type OrganizationStatus = AutomationOutcome & { docusign?: boolean; outlook?: boolean }

/**
 * An organization row. Only a `true` from the automation is connected; an answer that says
 * nothing about the connector, or a refused call, is never drawn as connected.
 */
export function organizationState(
  key: 'outlook' | 'docusign',
  read: { loading: boolean; failed: boolean; answer: OrganizationStatus | undefined },
): ConnectorState {
  if (read.loading) return 'loading'
  if (read.failed || !read.answer || read.answer.success === false) return 'failed'
  return read.answer[key] === true ? 'connected' : 'ask-admin'
}

/**
 * The SharePoint row. `connection` is 'none' only when the lookup answered that the person has
 * none: only then is Connect offered, so a lookup that failed never leads to a second
 * connection (as on the + menu, LB-478).
 */
export function sharePointState(s: { loading: boolean; connection: 'none' | 'found' | 'failed' }): ConnectorState {
  if (s.loading) return 'loading'
  if (s.connection === 'found') return 'connected'
  if (s.connection === 'none') return 'connect'
  return 'failed'
}
