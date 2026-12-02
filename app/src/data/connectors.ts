// Settings › Connectors (feat.settings-app.scope.connectors): what each row shows.
//
// Since 2026-11-16 (dec.2026-11-16.connector-levels):
// - SharePoint and DocuSign are the organization's: one connection each, set by an admin on the
//   platform. Whether it exists and is active is read by `LB | Organization connection status`,
//   which answers only yes or no. Not connected: the row asks the person to have their admin set
//   it up, for an admin too. No button: nobody connects them from the app.
// - Since 2026-12-01 (dec.2026-12-01.the-drives-are-the-organizations-connections), Google Drive,
//   OneDrive and Dropbox are the organization's too, read and drawn exactly as SharePoint is; New
//   Chat's + menu reads and copies them through that one connection (cloudDrives.ts).
// - Outlook is the person's own: their own active connection, read through the platform's
//   CONNECTION lookup (ownConnection.ts). None: a Connect button that opens the platform's
//   connect page for Outlook on the app's own route (LB-478's /runtime-auth/new/:appName).
//
// Pure, so every rule is asserted in ./connectors.test.ts.
import type { AutomationOutcome } from './callable'
import type { OwnConnectionState } from './ownConnection'

export type OrganizationConnectorKey = 'sharepoint' | 'googleDrive' | 'oneDrive' | 'dropbox' | 'docusign'
export type ConnectorKey = 'outlook' | OrganizationConnectorKey

/** What one row shows on the right, and the line under its name. */
export type ConnectorState = 'loading' | 'connected' | 'ask-admin' | 'connect' | 'failed'

export const CONNECTOR_TEXT = {
  connected: 'Connected',
  notConnected: 'Not connected',
  askAdmin: 'Ask your admin to set this up.',
  connect: 'Connect',
  checking: 'Checking…',
  /** Connect while the Microsoft sign-in window is open (proto:src/settings.js "Waiting for"), LB-571 */
  waitingMicrosoft: 'Waiting for Microsoft…',
  failed: 'Couldn’t check this connection. Try again later.',
} as const

/** The rows, in the order they show. */
export const CONNECTORS: readonly { key: ConnectorKey; name: string; icon: string; level: 'organization' | 'person' }[] = [
  { key: 'outlook', name: 'Outlook', icon: 'microsoft-outlook', level: 'person' },
  { key: 'sharepoint', name: 'SharePoint', icon: 'microsoft-sharepoint', level: 'organization' },
  { key: 'googleDrive', name: 'Google Drive', icon: 'google-drive', level: 'organization' },
  { key: 'oneDrive', name: 'OneDrive', icon: 'onedrive', level: 'organization' },
  { key: 'dropbox', name: 'Dropbox', icon: 'dropbox', level: 'organization' },
  { key: 'docusign', name: 'DocuSign', icon: 'docusign', level: 'organization' },
]

/** What `LB | Organization connection status` answers. Any `outlook` it still sends is ignored. */
export type OrganizationStatus = AutomationOutcome & {
  docusign?: boolean
  sharepoint?: boolean
  googleDrive?: boolean
  oneDrive?: boolean
  dropbox?: boolean
}

/**
 * An organization row. Only a `true` from the automation is connected; an answer that says
 * nothing about the connector, or a refused call, is never drawn as connected.
 */
export function organizationState(
  key: OrganizationConnectorKey,
  read: { loading: boolean; failed: boolean; answer: OrganizationStatus | undefined },
): ConnectorState {
  if (read.loading) return 'loading'
  if (read.failed || !read.answer || read.answer.success === false) return 'failed'
  return read.answer[key] === true ? 'connected' : 'ask-admin'
}

/**
 * The Outlook row, the person's own. Connect is offered only when the lookup answered that the
 * person has none, so a lookup that failed never leads to a second connection.
 */
export function personState(own: OwnConnectionState): ConnectorState {
  if (own === 'loading') return 'loading'
  if (own === 'found') return 'connected'
  if (own === 'none') return 'connect'
  return 'failed'
}
