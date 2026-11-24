// The signed-in person's own connection to an app on the platform, as the enterprise chat's
// useConnection reads it, and the platform's connect page that makes one (LB-478).
//
// Since 2026-11-16 only Outlook is a person's own (dec.2026-11-16.connector-levels): Settings ›
// Connectors offers Connect for it. Since 2026-11-17 Email with Outlook stays on without one, and
// a click offers Connect in a snackbar instead (dec.2026-11-17.outlook-not-connected-snackbar).
// SharePoint and DocuSign are the organization's and are never connected from the app.
//
// Pure, so every rule is asserted in ./ownConnection.test.ts.

export const OUTLOOK_APP_NAME = 'microsoft_outlook'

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
 * One page of the signed-in person's own active connections to `appName`, as useConnection's
 * filter asks for them (oUId = the user, appName, active). The lookup matches `oUId` only
 * as a number: the user id as text finds nothing, so a numeric id is sent as a number.
 */
export function ownConnectionsQuery(appName: string, userId: string, offset: number, limit = CONNECTION_PAGE_SIZE) {
  return {
    type: 'ByQuery',
    lookupType: 'CONNECTION',
    options: {},
    filter: {
      op: 'AND',
      values: [
        { field: 'oUId', op: 'EQUAL', values: [/^\d+$/.test(userId) ? Number(userId) : userId] },
        { field: 'appName', op: 'EQUAL', values: [appName] },
        { field: 'active', op: 'EQUAL', values: [true] },
      ],
    },
    page: { limit, offset },
  }
}

/**
 * The signed-in person's own active connection to `appName`. A connection someone else owns
 * is never theirs, even when it is shared with them.
 */
export function ownConnection(rows: readonly ConnectionRow[], appName: string, userId: string | undefined) {
  if (!userId) return undefined
  const row = rows.find(
    (r) =>
      r.appName === appName &&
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
  appName: string,
  userId: string | undefined,
  limit = CONNECTION_PAGE_SIZE,
) {
  if (!userId) return undefined
  for (let page = 0; page < CONNECTION_MAX_PAGES; page++) {
    const rows = await readPage(page * limit, limit)
    const found = ownConnection(rows, appName, userId)
    if (found || rows.length < limit) return found
  }
  return undefined
}

/** Whether the person has a connection of their own: 'none' only when the lookup answered so. */
export type OwnConnectionState = 'loading' | 'found' | 'none' | 'failed'

// ─── connecting ───────────────────────────────────────────────────────────

/** What the platform's connect popup posts to its opener once a connection exists. */
export const CONNECTION_CREATED_EVENT_TYPE = 'UAEvent:ConnectionCreated'
export const OAUTH_CHANNEL = 'ua-oauth'

/**
 * The connect popup for an app: the platform's connect page, which the app serves itself from
 * the SDK at /runtime-auth/new/:appName (App.tsx), so it runs on the app's own host under the
 * person's app session. `appRoot` is the app's origin and mount path, with no trailing slash.
 * `connection` names the new connection and its authentication: a person's own Outlook signs in
 * (OAUTH); Clavia's Slack channel takes the Slack app's tokens (TOKEN, screen.deployments).
 */
export function connectUrl(
  appRoot: string,
  appName: string,
  connection: { name: string; authType: string } = { name: appName, authType: 'OAUTH' },
): string {
  const url = new URL(`${appRoot}/runtime-auth/new/${appName}`)
  url.searchParams.append('runTimeConnection', JSON.stringify({ name: connection.name, authType: connection.authType }))
  return url.toString()
}

export function readConnectionCreated(data: unknown): { id: string; name: string } | undefined {
  const d = data as { type?: unknown; connection?: { id?: unknown; name?: unknown } } | null
  if (!d || d.type !== CONNECTION_CREATED_EVENT_TYPE || typeof d.connection?.id !== 'string') return undefined
  return { id: d.connection.id, name: typeof d.connection.name === 'string' ? d.connection.name : '' }
}

/**
 * The app a ConnectionCreated message names for its connection (`connection.appName`, else
 * `connection.app`), or undefined when it names none. The platform's message is not known to
 * carry one, so a message without it is still taken.
 */
export function readConnectionAppName(data: unknown): string | undefined {
  const c = (data as { connection?: { appName?: unknown; app?: unknown } } | null)?.connection
  if (!c || typeof c !== 'object') return undefined
  if (typeof c.appName === 'string' && c.appName) return c.appName
  if (typeof c.app === 'string' && c.app) return c.app
  return undefined
}

// ─── Email with Outlook ───────────────────────────────────────────────────

/** What the Email with Outlook button and its snackbar say (legal-email.create.r.off-without-an-own-outlook-connection). */
export const EMAIL_OUTLOOK_TEXT = {
  label: 'Email with Outlook',
  checking: 'Checking your Outlook connection…',
  failed: 'Couldn’t check your Outlook connection. Try again later.',
  /** the snackbar a click shows while the person has no Outlook connection of their own */
  notConnectedToast: 'Outlook isn’t connected.',
  connect: 'Connect',
  /** Create refused with outlook-not-connected: the connection went away after the button turned on */
  notConnected: 'Connect Outlook in Settings first. Nothing was sent.',
} as const

/**
 * What the Email with Outlook modal says for a refused Create. `outlook-not-connected` has the
 * app's own words (the automation's cannot be changed); every other refusal keeps the server's.
 */
export function emailRefusalText(res: { code?: string; error?: string } | undefined, fallback: string): string {
  if (res?.code === 'outlook-not-connected') return EMAIL_OUTLOOK_TEXT.notConnected
  return res?.error || fallback
}

/** What a click on Email with Outlook does: open its modal, or offer Connect in a snackbar. */
export type EmailOutlookClick = 'open' | 'offer-connect'

/**
 * The Email with Outlook button: on, and opening its modal, once the lookup found the person's own
 * active Outlook connection; on, and offering Connect, when the lookup answered they have none;
 * off with a reason while it is read and when it could not be read.
 */
export function emailOutlookButton(own: OwnConnectionState): { disabled: boolean; tip: string; click: EmailOutlookClick } {
  if (own === 'found') return { disabled: false, tip: EMAIL_OUTLOOK_TEXT.label, click: 'open' }
  if (own === 'none') return { disabled: false, tip: EMAIL_OUTLOOK_TEXT.label, click: 'offer-connect' }
  if (own === 'loading') return { disabled: true, tip: EMAIL_OUTLOOK_TEXT.checking, click: 'open' }
  return { disabled: true, tip: EMAIL_OUTLOOK_TEXT.failed, click: 'open' }
}
