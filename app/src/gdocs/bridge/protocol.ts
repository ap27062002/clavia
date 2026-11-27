// The messages between the app's page (in the sidebar's iframe) and the add-on's sidebar page
// (gdocs-addon/Sidebar.html), LB-1077. The sidebar page holds no logic of its own: it relays each
// call to a server function of gdocs-addon/Code.gs through google.script.run, and sends back what
// it answered. Sidebar.html is plain JavaScript, so it repeats these names; keep the two in step.
//
//   app -> sidebar  { channel, kind: 'call', id, op, args }
//   sidebar -> app  { channel, kind: 'reply', id, ok: true, data } | { ..., ok: false, error, status? }
//   sidebar -> app  { channel, kind: 'hello', token }   on load, and again when the app asks
//   app -> sidebar  { channel, kind: 'hello?' }          the app asks for the hello

import { ANY_APPS_SCRIPT_SIDEBAR } from '../config'

export const CHANNEL = 'clavia-gdocs'

/** Every op the sidebar relays, and the Code.gs server function it calls. */
export const OPS = {
  get: 'claviaGet',
  batchUpdate: 'claviaBatchUpdate',
  select: 'claviaSelect',
  selectionText: 'claviaSelectionText',
  saveToken: 'claviaSaveToken',
  clearToken: 'claviaClearToken',
} as const

export type Op = keyof typeof OPS

export interface CallMessage {
  channel: typeof CHANNEL
  kind: 'call'
  id: number
  op: Op
  args: unknown[]
}

export type ReplyMessage =
  | { channel: typeof CHANNEL; kind: 'reply'; id: number; ok: true; data: unknown }
  | { channel: typeof CHANNEL; kind: 'reply'; id: number; ok: false; error: string; status?: number }

export interface HelloMessage {
  channel: typeof CHANNEL
  kind: 'hello'
  /** The Clavia token the add-on keeps for this Google user, or null (sign-in.r.signs-in-as-the-pm-settles). */
  token: string | null
}

/** Any Apps Script sidebar's origin. */
const APPS_SCRIPT_SIDEBAR = /^https:\/\/[a-z0-9-]+-script\.googleusercontent\.com$/

/**
 * True only for one of our own add-on deployments' sidebar origins, listed exactly (../config.ts).
 * Any Apps Script project, an attacker's too, gets a `*-script.googleusercontent.com` origin, so no
 * pattern is trusted, except where the list itself holds ANY_APPS_SCRIPT_SIDEBAR, which config.ts
 * adds on testing hosts only. With an empty list nothing may drive the document.
 */
export const isSidebarOrigin = (origin: string, allowed: readonly string[]): boolean =>
  allowed.includes(origin) || (allowed.includes(ANY_APPS_SCRIPT_SIDEBAR) && APPS_SCRIPT_SIDEBAR.test(origin))

export function isOurs(data: unknown): data is { channel: typeof CHANNEL; kind: string } {
  return typeof data === 'object' && data !== null && (data as { channel?: unknown }).channel === CHANNEL
}
