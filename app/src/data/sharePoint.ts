// Add from SharePoint, as the enterprise chat's composer does it
// (request-2026-10-31-composer-plus-menu; www carbon MessageInput AddAttachment:
// SharePointMenuItem, SharePointPickerModal, sharePointFiles, normalizeSharePointTenant), on the
// ORGANIZATION's SharePoint connection (dec.2026-11-16.connector-levels):
//
// - whether the organization's connection exists and is active is read by
//   `LB | Organization connection status`, and its token by `LB | SharePoint connection token`;
//   no person has, or makes, a SharePoint connection of their own;
// - connected, or still being read: the row reads "SharePoint", as Google Drive, OneDrive and
//   Dropbox read their names (dec.2026-11-29.the-add-menu-holds-the-pms-list);
// - not connected: the row reads "Connect SharePoint" and opens Settings › Connectors on the
//   SharePoint row, which says to ask the admin; no connect page is offered anywhere;
// - a connection the platform gives no token for, or a status that could not be read: the row
//   is greyed "SharePoint isn’t available"; a domain that is not a SharePoint tenant: greyed;
// - otherwise Microsoft's file picker (v8) opens on that tenant, and each picked file's
//   details are read, checked like a local pick, downloaded and attached.
//
// Pure, so every rule is asserted in ./sharePoint.test.ts.

export const SHAREPOINT_APP_NAME = 'microsoft_sharepoint'

/** The enterprise chat's words (common:Actions.*, common:SharePointPicker.*). */
export const SHAREPOINT_TEXT = {
  /** the picker's own title (the dialog and its frame) */
  add: 'Add from SharePoint',
  /** the Add menu row, named as its siblings are (dec.2026-11-29.the-add-menu-holds-the-pms-list) */
  row: 'SharePoint',
  connect: 'Connect SharePoint',
  unavailable: 'SharePoint isn’t available',
  importing: 'Adding files from SharePoint…',
  misconfigured: 'SharePoint connection is misconfigured',
  downloadFailed: (fileName: string) => `Couldn’t download ${fileName} from SharePoint.`,
  unusableItem: (fileName: string) => `${fileName} can’t be attached from SharePoint.`,
  timeout: 'SharePoint didn’t respond. Try again in a moment.',
  signInFailed: 'Couldn’t sign in to SharePoint. Try again.',
  uploadFailed: 'Upload failed, please try again',
} as const

// ─── the token ────────────────────────────────────────────────────────────

const isRecord = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)

export type ConnectionAuth = {
  accessToken?: string
  connectionDetails?: {
    credentials?: { credentials?: { access_token?: string } }
    userInput?: { domain?: string }
  }
}

/** The newer auth automation answers the token on top; the older one only inside. */
export const readAccessToken = (auth: ConnectionAuth | undefined) =>
  auth?.accessToken ?? auth?.connectionDetails?.credentials?.credentials?.access_token

export const readDomain = (auth: ConnectionAuth | undefined) => auth?.connectionDetails?.userInput?.domain

const SHAREPOINT_TENANT_PATTERN = /^[a-z0-9-]+$/i

/**
 * "contoso", "contoso.sharepoint.com" and "https://contoso.sharepoint.com/" all mean the
 * tenant "contoso"; anything else is refused, so the token only ever goes to that tenant.
 */
export function normalizeSharePointTenant(domain: string): string | undefined {
  const tenant = domain
    .replace(/^https:\/\//i, '')
    .replace(/\/$/, '')
    .replace(/\.sharepoint\.com$/i, '')
  return SHAREPOINT_TENANT_PATTERN.test(tenant) ? tenant : undefined
}

export const getSharePointBaseUrl = (domain: string | undefined) => {
  const tenant = domain ? normalizeSharePointTenant(domain) : undefined
  return tenant ? `https://${tenant}.sharepoint.com` : undefined
}

/** The menu row the connection's state calls for (SharePointMenuItem). */
export type SharePointRow = 'loading' | 'connect' | 'unavailable' | 'misconfigured' | 'add'

/**
 * `organization`: what `LB | Organization connection status` answered for SharePoint;
 * 'not-connected' only when it answered no. Only then is Connect SharePoint offered, and it
 * opens Settings › Connectors, never a connect page. A connection that yields no token, or a
 * status we could not read, is "SharePoint isn’t available".
 */
export function sharePointRow(s: {
  loading: boolean
  organization: 'connected' | 'not-connected' | 'failed'
  token: string | undefined
  baseUrl: string | undefined
}): SharePointRow {
  if (s.loading) return 'loading'
  if (s.organization === 'not-connected') return 'connect'
  if (s.organization === 'failed' || !s.token) return 'unavailable'
  if (!s.baseUrl) return 'misconfigured'
  return 'add'
}

/** The words each drawn row reads. */
export const SHAREPOINT_ROW_TEXT: Record<SharePointRow, string> = {
  loading: SHAREPOINT_TEXT.row,
  connect: SHAREPOINT_TEXT.connect,
  unavailable: SHAREPOINT_TEXT.unavailable,
  misconfigured: SHAREPOINT_TEXT.misconfigured,
  add: SHAREPOINT_TEXT.row,
}

// ─── the picker (Microsoft file picker v8) ────────────────────────────────

export const PICKER_CHANNEL_ID = 'ua-sharepoint-picker'
export const PICKER_FRAME_NAME = 'ua-sharepoint-picker-frame'
export const PICKER_LOAD_TIMEOUT_MS = 30_000

/** The picker's address on a tenant, with the options it opens with. `mode`: 'files' (the chat
 *  composer, LB-478) or 'all', files and folders together (the Repository's add-from-connection,
 *  LB-731: a picked folder's own PDF, DOC and DOCX are taken, one level in). */
export function pickerUrl(baseUrl: string, origin: string, multiple: boolean, maximumCount: number, mode: 'files' | 'all' = 'files'): string {
  const options = {
    sdk: '8.0',
    entry: { sharePoint: {} },
    authentication: {},
    messaging: { origin, channelId: PICKER_CHANNEL_ID },
    selection: multiple ? { mode: 'multiple', maximumCount } : { mode: 'single' },
    // hide the OneDrive tabs (My files, Recent)
    typesAndSources: { mode, pivots: { oneDrive: false, recent: false } },
  }
  return `${baseUrl}/_layouts/15/FilePicker.aspx?${new URLSearchParams({ filePicker: JSON.stringify(options) })}`
}

export const getHostname = (url: string | undefined) => {
  try {
    return url ? new URL(url).hostname : undefined
  } catch {
    return undefined
  }
}

/** The token is handed only to the tenant's own site and its OneDrive. */
export function tokenFor(resource: string | undefined, baseUrl: string, token: string): string {
  const tenantHost = new URL(baseUrl).hostname
  const oneDriveHost = tenantHost.replace('.sharepoint.com', '-my.sharepoint.com')
  const host = getHostname(resource)
  return host === tenantHost || host === oneDriveHost ? token : ''
}

// ─── picked files ─────────────────────────────────────────────────────────

/** What the picker returns for each picked file; Microsoft guarantees these fields. */
export type PickedItem = {
  id: string
  name?: string
  parentReference: { driveId: string }
  '@sharePoint.endpoint': string
}

export type PickedFileMetadata = {
  name: string
  size: number
  mimeType?: string
  downloadUrl: string
  lastModified: number
}

export class SharePointImportError extends Error {
  readonly failure: 'unusableItem' | 'downloadFailed'
  readonly fileName: string
  constructor(failure: 'unusableItem' | 'downloadFailed', fileName = '') {
    super(failure === 'unusableItem' ? SHAREPOINT_TEXT.unusableItem(fileName) : SHAREPOINT_TEXT.downloadFailed(fileName))
    this.name = 'SharePointImportError'
    this.failure = failure
    this.fileName = fileName
  }
}

/** The driveItem SharePoint answers; undefined when it lacks what an upload needs. */
export function readDriveItem(data: unknown): PickedFileMetadata | undefined {
  if (!isRecord(data)) return undefined
  const { name, size, file, lastModifiedDateTime } = data
  // SharePoint's v2.0 API names the pre-authenticated link @content.downloadUrl
  const downloadUrl = data['@content.downloadUrl']
  if (typeof name !== 'string' || typeof size !== 'number' || typeof downloadUrl !== 'string') return undefined
  const lastModified = typeof lastModifiedDateTime === 'string' ? Date.parse(lastModifiedDateTime) : Number.NaN
  return {
    name,
    size,
    downloadUrl,
    mimeType: isRecord(file) && typeof file.mimeType === 'string' ? file.mimeType : undefined,
    lastModified: Number.isNaN(lastModified) ? Date.now() : lastModified,
  }
}

export const driveItemUrl = (item: PickedItem) =>
  `${item['@sharePoint.endpoint']}/drives/${item.parentReference.driveId}/items/${item.id}`

/**
 * A picked file's details, read with the connection's token. A plain fetch on purpose: it
 * goes to the customer's SharePoint, so no API header of ours may ride along, and any extra
 * header would trigger a CORS preflight SharePoint rejects.
 */
export async function fetchPickedItemMetadata(item: PickedItem, accessToken: string, signal: AbortSignal) {
  const fileName = item.name ?? item.id
  const response = await fetch(driveItemUrl(item), { headers: { authorization: `Bearer ${accessToken}` }, signal })
  if (!response.ok) throw new SharePointImportError('downloadFailed', fileName)
  const metadata = readDriveItem(await response.json())
  if (!metadata) throw new SharePointImportError('unusableItem', fileName)
  return metadata
}

/** The file bytes, from the short-lived pre-authenticated link. */
export async function downloadFile(metadata: PickedFileMetadata, signal: AbortSignal) {
  const content = await fetch(metadata.downloadUrl, { signal })
  if (!content.ok) throw new SharePointImportError('downloadFailed', metadata.name)
  return new File([await content.blob()], metadata.name, { type: metadata.mimeType, lastModified: metadata.lastModified })
}

export const fulfilled = <T,>(results: PromiseSettledResult<T>[]) =>
  results.flatMap((r) => (r.status === 'fulfilled' ? [r.value] : []))

/**
 * One picked item, read the same way as `fetchPickedItemMetadata`, but telling a folder apart
 * from a file instead of treating it as unusable (the Repository's add-from-connection, LB-731:
 * a picked folder is opened one level in, `fetchFolderChildren`, rather than refused).
 */
export async function fetchPickedItem(
  item: PickedItem,
  accessToken: string,
  signal: AbortSignal,
): Promise<{ kind: 'file'; meta: PickedFileMetadata } | { kind: 'folder' } | { kind: 'other' }> {
  const fileName = item.name ?? item.id
  const response = await fetch(driveItemUrl(item), { headers: { authorization: `Bearer ${accessToken}` }, signal })
  if (!response.ok) throw new SharePointImportError('downloadFailed', fileName)
  const data = await response.json()
  if (isRecord(data) && isRecord(data.folder)) return { kind: 'folder' }
  const meta = readDriveItem(data)
  return meta ? { kind: 'file', meta } : { kind: 'other' }
}

/**
 * A picked folder's immediate children, one level only: a folder inside it is not entered
 * (legal-repository-import.add-from-connection.r.what-a-folders-other-files-show). Each child
 * comes back in the same shape `readDriveItem` reads, so a nested folder or any other
 * unreadable child simply fails that read and is counted apart by the caller.
 */
export async function fetchFolderChildren(item: PickedItem, accessToken: string, signal: AbortSignal): Promise<unknown[]> {
  const fileName = item.name ?? item.id
  const response = await fetch(`${driveItemUrl(item)}/children`, { headers: { authorization: `Bearer ${accessToken}` }, signal })
  if (!response.ok) throw new SharePointImportError('downloadFailed', fileName)
  const data = await response.json()
  const value = isRecord(data) ? data.value : undefined
  return Array.isArray(value) ? value : []
}
