// Add from SharePoint, as the enterprise chat's composer does it
// (request-2026-10-31-composer-plus-menu; www carbon MessageInput AddAttachment:
// useConnection, SharePointMenuItem, SharePointPickerModal, sharePointFiles,
// normalizeSharePointTenant):
//
// - the signed-in person's own active `microsoft_sharepoint` connection is found, and its
//   token read through the platform's connection-auth automation;
// - no connection: the row reads "Connect SharePoint" and opens the platform's connect
//   page in a popup, served on the app's own routes (LB-478); a connection whose domain is
//   not a SharePoint tenant: the row is greyed;
// - a connection the platform gives no token for: the row is greyed "SharePoint isn’t
//   available", never "Connect SharePoint", so no click makes another connection (LB-478);
// - otherwise Microsoft's file picker (v8) opens on that tenant, and each picked file's
//   details are read, checked like a local pick, downloaded and attached.
//
// Pure, so every rule is asserted in ./sharePoint.test.ts.

export const SHAREPOINT_APP_NAME = 'microsoft_sharepoint'

/** The enterprise chat's words (common:Actions.*, common:SharePointPicker.*). */
export const SHAREPOINT_TEXT = {
  add: 'Add from SharePoint',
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

// ─── the connection ───────────────────────────────────────────────────────

const isRecord = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)

/**
 * One row of the platform's CONNECTION lookup. Its fields sit at the top of each object,
 * not under `properties` as an ENTITY lookup's do (LB-478).
 */
export interface ConnectionRow {
  id?: unknown
  name?: unknown
  appName?: unknown
  active?: unknown
  ownerUserId?: unknown
}

/** The rows of a CONNECTION lookup's answer, read where the platform puts them. */
export function readConnectionRows(answer: unknown): ConnectionRow[] {
  const objects = (answer as { response?: { objects?: unknown } } | null)?.response?.objects
  return Array.isArray(objects) ? objects.filter(isRecord) : []
}

export const CONNECTION_PAGE_SIZE = 50
/** A stop for a lookup that keeps answering full pages: 1,000 rows. */
export const CONNECTION_MAX_PAGES = 20

/**
 * One page of the signed-in person's own active SharePoint connections, as useConnection's
 * filter asks for them (oUId = the user, appName, active). The lookup matches `oUId` only
 * as a number: the user id as text finds nothing, so a numeric id is sent as a number.
 */
export function ownConnectionsQuery(userId: string, offset: number, limit = CONNECTION_PAGE_SIZE) {
  return {
    type: 'ByQuery',
    lookupType: 'CONNECTION',
    options: {},
    filter: {
      op: 'AND',
      values: [
        { field: 'oUId', op: 'EQUAL', values: [/^\d+$/.test(userId) ? Number(userId) : userId] },
        { field: 'appName', op: 'EQUAL', values: [SHAREPOINT_APP_NAME] },
        { field: 'active', op: 'EQUAL', values: [true] },
      ],
    },
    page: { limit, offset },
  }
}

/**
 * The signed-in person's own active SharePoint connection, as useConnection's filter picks
 * it (oUId = the user, appName, active). A connection someone else owns is never theirs,
 * even when it is shared with them.
 */
export function ownConnection(rows: readonly ConnectionRow[], userId: string | undefined) {
  if (!userId) return undefined
  const row = rows.find(
    (r) =>
      r.appName === SHAREPOINT_APP_NAME &&
      r.active === true &&
      r.ownerUserId != null &&
      String(r.ownerUserId) === userId &&
      typeof r.id === 'string',
  )
  return row ? { id: row.id as string, name: typeof row.name === 'string' ? row.name : '' } : undefined
}

/**
 * Reads page after page until the person's own connection turns up or a page comes back
 * short, so it is found however many connections the tenant holds. Each row is checked
 * again here, so a lookup that ignored the owner filter still never hands back someone
 * else's connection.
 */
export async function findOwnConnection(
  readPage: (offset: number, limit: number) => Promise<readonly ConnectionRow[]>,
  userId: string | undefined,
  limit = CONNECTION_PAGE_SIZE,
) {
  if (!userId) return undefined
  for (let page = 0; page < CONNECTION_MAX_PAGES; page++) {
    const rows = await readPage(page * limit, limit)
    const found = ownConnection(rows, userId)
    if (found || rows.length < limit) return found
  }
  return undefined
}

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
export type SharePointRow = 'hidden' | 'loading' | 'connect' | 'unavailable' | 'misconfigured' | 'add'

/**
 * `connection`: 'none' only when the lookup answered that the person has none; a lookup
 * that failed is 'failed'. Only 'none' offers Connect SharePoint: a connection that exists
 * but yields no token (the platform's auth step answering without credentials), or one we
 * could not look for, is "SharePoint isn’t available", so a click never makes another one.
 */
export function sharePointRow(s: {
  authMissing: boolean
  loading: boolean
  connection: 'none' | 'found' | 'failed'
  token: string | undefined
  baseUrl: string | undefined
}): SharePointRow {
  if (s.authMissing) return 'hidden'
  if (s.loading) return 'loading'
  if (s.connection === 'none') return 'connect'
  if (s.connection === 'failed' || !s.token) return 'unavailable'
  if (!s.baseUrl) return 'misconfigured'
  return 'add'
}

/** The words each drawn row reads. */
export const SHAREPOINT_ROW_TEXT: Record<Exclude<SharePointRow, 'hidden'>, string> = {
  loading: SHAREPOINT_TEXT.add,
  connect: SHAREPOINT_TEXT.connect,
  unavailable: SHAREPOINT_TEXT.unavailable,
  misconfigured: SHAREPOINT_TEXT.misconfigured,
  add: SHAREPOINT_TEXT.add,
}

// ─── connecting ───────────────────────────────────────────────────────────

/** What the platform's connect popup posts to its opener once a connection exists. */
export const CONNECTION_CREATED_EVENT_TYPE = 'UAEvent:ConnectionCreated'
export const OAUTH_CHANNEL = 'ua-oauth'

/**
 * The connect popup for an app: the platform's connect page, which the app serves itself from
 * the SDK at /runtime-auth/new/:appName (App.tsx), so it runs on the app's own host under the
 * person's app session. `appRoot` is the app's origin and mount path, with no trailing slash.
 */
export function connectUrl(appRoot: string, appName: string): string {
  const url = new URL(`${appRoot}/runtime-auth/new/${appName}`)
  url.searchParams.append('runTimeConnection', JSON.stringify({ name: appName, authType: 'OAUTH' }))
  return url.toString()
}

export function readConnectionCreated(data: unknown): { id: string; name: string } | undefined {
  const d = data as { type?: unknown; connection?: { id?: unknown; name?: unknown } } | null
  if (!d || d.type !== CONNECTION_CREATED_EVENT_TYPE || typeof d.connection?.id !== 'string') return undefined
  return { id: d.connection.id, name: typeof d.connection.name === 'string' ? d.connection.name : '' }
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
