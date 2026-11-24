// Clavia in Slack and Gmail: the channel deployments a legal admin makes from Deployments in the
// account menu (screen.deployments).
//
// Book: legal-intake-settings.connect-slack, legal-intake-settings.connect-gmail-mailbox,
// legal-intake-settings.disconnect-channel, and screen.deployments in
// prd/screens/part-9-settings.md. The flow is the backend team's note "Clavia channel deployment
// from the app" (2026-11-21).
//
// ── THE ONE NAMED EXCEPTION TO "NO PLATFORM ENTITY API" (./index.ts header) ──
//
// The deployment record (`ai_agent_deployment`) is a PLATFORM entity, not this app's storage:
// it is what ties Clavia, a connection and its trigger automation together, and the platform's
// own Deploy screen writes the same record. There is no storage binding for it and there cannot
// be one. So this file, and only this file, reads and writes it through the SDK's plain entity
// functions (searchEntities, createEntity, updateEntity). The backend team ran each call below
// from the app session as a Legal Admin on QA (2026-11-21) — deploy, the record create and
// update, unpause, the status read, the webhook URL and the automation delete. Nothing else in
// the app may follow this example.
//
// ── THE CONNECT FLOW (connectChannel) ──
//
//   0. the connection is made first: Slack's from the bot and user tokens pasted on the page
//      (createTokenConnection), Gmail's in the platform's connect popup (Google sign-in needs it)
//   1. test the connection just made (a bad token is only caught here)
//   2. deploy: the channel's template becomes Clavia's trigger automation, left PAUSED
//   3. save the deployment record; if that fails, the automation is deleted again
//   4. unpause: saving the record does not switch the trigger on
//   5. read the automation's status
//   6. Slack only: read the webhook URL the admin pastes into the Slack app
//
// One deployment per channel: a live record for the channel blocks a second deploy.
import { createEntity, findEntityById, searchEntities, updateEntity } from '@unifyapps/app-builder-sdk/hooks/object'
import { useQueries, useQuery } from '@tanstack/react-query'

import { appHeaders } from './appHeaders'
import { lookupAnswer } from './composerPlatform'
import { readConnectionRows } from './ownConnection'

const API_BASE = import.meta.env.VITE_ENTITY_API_BASE || ''
const FETCH_CREDENTIALS: RequestCredentials = API_BASE ? 'include' : 'same-origin'

export const CLAVIA_AGENT_ID = 'clavia_agent'
/** "Latest Version": the latest published Clavia, following each publish (backend, 2026-11-21) */
export const CLAVIA_AGENT_VERSION = '-1'
export const DEPLOYMENT_ENTITY = 'ai_agent_deployment'

export type ChannelKey = 'slack' | 'gmail'
export const CHANNEL_KEYS: readonly ChannelKey[] = ['slack', 'gmail']

export interface ChannelConfig {
  key: ChannelKey
  label: string
  /** the record's name, and the connection's name in the connect popup */
  recordName: string
  appName: string
  resourceName: string
  templateId: string
  triggerResourceName: string
  /** the connect popup's authentication: Slack's bot and user tokens, Google's sign-in */
  authType: 'TOKEN' | 'OAUTH'
  inputs: Record<string, unknown>
  /** Slack posts to a webhook URL the admin pastes; Gmail is polled and has nothing to paste */
  webhook: boolean
}

export const CHANNELS: Record<ChannelKey, ChannelConfig> = {
  slack: {
    key: 'slack',
    label: 'Slack',
    recordName: 'Clavia Slack',
    appName: 'slack',
    resourceName: 'slack',
    templateId: '68077571d61fec2d352637ec',
    triggerResourceName: 'slack_on_new_message',
    authType: 'TOKEN',
    // the four options of the platform's own Slack inputs, all on and not shown (an open PM question)
    inputs: { shouldReplyInThread: true, showThoughtsAsEmoji: true, deleteChainOfThoughts: true, citation: true },
    webhook: true,
  },
  gmail: {
    key: 'gmail',
    label: 'Gmail',
    recordName: 'Clavia Gmail',
    appName: 'gmail',
    resourceName: 'gmail',
    templateId: '67e52f48fabd27453c6c3451',
    triggerResourceName: 'gmail_on_new_email_polling',
    authType: 'OAUTH',
    // no `from` filter (an open PM question)
    inputs: {},
    webhook: false,
  },
}

// ─── the record ───────────────────────────────────────────────────────────

/** One channel's deployment record, as this app reads it. */
export interface ChannelDeployment {
  id: string
  channel: ChannelKey
  connectionId: string
  automationId: string
  isDeployed: boolean
  /** when the record was last changed (epoch ms), 0 when the platform did not say */
  updatedAt?: number
  /** every property the record holds, so an update sends them all back */
  properties: Record<string, unknown>
}

/** The record the platform's Deploy screen writes, for one channel (backend note, call 2). */
export function buildDeploymentRecord(channel: ChannelKey, connectionId: string, automationId: string) {
  const c = CHANNELS[channel]
  return {
    entityType: DEPLOYMENT_ENTITY,
    properties: {
      name: c.recordName,
      aiAgentId: CLAVIA_AGENT_ID,
      type: 'CHANNEL',
      strategy: 'FULL_DEPLOYMENT',
      agentVersion: CLAVIA_AGENT_VERSION,
      isDeployed: true,
      trigger: {
        type: 'EVENT',
        context: { appName: c.appName, resourceName: c.resourceName, connectionId },
        triggerAutomationId: automationId,
        triggerResourceName: c.triggerResourceName,
        inputs: { ...c.inputs },
      },
    },
  }
}

const isRecord = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const str = (v: unknown) => (typeof v === 'string' ? v : '')
const time = (v: unknown): number => {
  if (typeof v === 'number' && Number.isFinite(v)) return v
  if (typeof v === 'string') {
    const n = Number(v)
    if (Number.isFinite(n) && v.trim() !== '') return n
    const d = Date.parse(v)
    if (Number.isFinite(d)) return d
  }
  return 0
}

/** One `ai_agent_deployment` entity, read as a Clavia channel deployment; anything else is undefined. */
export function readDeployment(entity: unknown): ChannelDeployment | undefined {
  if (!isRecord(entity) || typeof entity.id !== 'string') return undefined
  const p = isRecord(entity.properties) ? entity.properties : {}
  if (p.aiAgentId !== CLAVIA_AGENT_ID) return undefined
  const trigger = isRecord(p.trigger) ? p.trigger : {}
  const context = isRecord(trigger.context) ? trigger.context : {}
  const channel = CHANNEL_KEYS.find((k) => CHANNELS[k].appName === context.appName)
  if (!channel) return undefined
  return {
    id: entity.id,
    channel,
    connectionId: str(context.connectionId),
    automationId: str(trigger.triggerAutomationId),
    isDeployed: p.isDeployed === true,
    updatedAt: time(entity.modifiedTime) || time(entity.createdTime),
    properties: p,
  }
}

/** The deployment each channel shows: the first deployed record for it. A paused-by-Disconnect
 *  record (isDeployed false) is not shown, so the channel offers Connect again. */
export function deploymentsByChannel(records: readonly ChannelDeployment[]): Partial<Record<ChannelKey, ChannelDeployment>> {
  const out: Partial<Record<ChannelKey, ChannelDeployment>> = {}
  for (const r of records) if (r.isDeployed && !out[r.channel]) out[r.channel] = r
  return out
}

/**
 * The record each channel can be turned back on from: with no deployed record for the channel,
 * the one turned off (isDeployed false) most recently. A channel with a deployed record has none,
 * so "one live per channel" is untouched.
 */
export function offDeploymentsByChannel(records: readonly ChannelDeployment[]): Partial<Record<ChannelKey, ChannelDeployment>> {
  const live = deploymentsByChannel(records)
  const out: Partial<Record<ChannelKey, ChannelDeployment>> = {}
  for (const r of records) {
    if (r.isDeployed || live[r.channel]) continue
    const seen = out[r.channel]
    if (!seen || (r.updatedAt ?? 0) >= (seen.updatedAt ?? 0)) out[r.channel] = r
  }
  return out
}

/** `off`: the channel was turned off with its switch and can be turned back on (resumeChannel). */
export type ChannelState = 'not-connected' | 'off' | 'live' | 'paused' | 'failed'

/**
 * What a channel shows (screen.deployments.state): not connected with no deployed record; live
 * while its automation runs; paused while it is paused; failed for any other status, or when
 * the status could not be read (`null`).
 */
export function channelState(record: ChannelDeployment | undefined, status: string | null | undefined): ChannelState {
  if (!record || !record.isDeployed) return 'not-connected'
  if (status === 'DEPLOYED') return 'live'
  if (status === 'PAUSED') return 'paused'
  return 'failed'
}

// ─── the platform calls ───────────────────────────────────────────────────

async function call(method: 'GET' | 'POST', path: string, body?: unknown): Promise<string> {
  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers: { ...(body === undefined ? {} : { 'Content-Type': 'application/json' }), ...appHeaders() },
    credentials: FETCH_CREDENTIALS,
    ...(body === undefined ? {} : { body: JSON.stringify(body) }),
  })
  if (!response.ok) {
    // the platform says why in its body ({message, errorCode}); keep it so a refusal can be told apart
    const said = json(await response.text().catch(() => '')) as { message?: unknown } | undefined
    const message = typeof said?.message === 'string' ? said.message : ''
    throw new PlatformCallError(`${path.split('?')[0]} answered ${response.status}${message ? `: ${message}` : ''}`, message, response.status)
  }
  return response.text()
}

/** A platform call that answered an error, with the platform's own words. */
export class PlatformCallError extends Error {
  readonly platformMessage: string
  /** the HTTP status it answered */
  readonly status: number
  constructor(message: string, platformMessage: string, status = 0) {
    super(message)
    this.name = 'PlatformCallError'
    this.platformMessage = platformMessage
    this.status = status
  }
}

/**
 * The platform's own words for a failed call, from our calls or the SDK's (which throw its
 * response body, or an object holding it); '' when it gave none.
 */
export function platformReason(error: unknown): string {
  if (error instanceof PlatformCallError) return error.platformMessage
  const e = error as { message?: unknown; rootCauseMessage?: unknown; response?: { data?: { message?: unknown } }; data?: { message?: unknown } } | null
  const said = e?.rootCauseMessage ?? e?.response?.data?.message ?? e?.data?.message ?? e?.message
  return typeof said === 'string' ? said : ''
}

/** The platform refuses a call the person has no right to make with "does not have any of the required permissions". */
export function isPermissionRefusal(error: unknown): boolean {
  return error instanceof PlatformCallError && /required permissions/i.test(error.platformMessage)
}

const json = (text: string): unknown => {
  try {
    return text ? JSON.parse(text) : undefined
  } catch {
    return text
  }
}

const q = (params: Record<string, string>) => new URLSearchParams(params).toString()

/** The deploy call answers the new automation's id as a plain string, or as a JSON string. */
export function readAutomationId(text: string): string {
  const parsed = json(text.trim())
  if (typeof parsed === 'string') return parsed.trim()
  if (isRecord(parsed) && typeof parsed.id === 'string') return parsed.id
  return text.trim().replace(/^"+|"+$/g, '')
}

export async function testConnection(channel: ChannelKey, connectionId: string): Promise<void> {
  await call('POST', `/api/connection/input/test?${q({ appName: CHANNELS[channel].appName, connectionId })}`, {})
}

export async function deployAutomation(channel: ChannelKey, connectionId: string): Promise<string> {
  const c = CHANNELS[channel]
  const text = await call(
    'POST',
    `/api/ai-agent/deploy/${CLAVIA_AGENT_ID}?${q({ appName: c.appName, connectionId, templateId: c.templateId })}`,
    { inputs: { ...c.inputs } },
  )
  const id = readAutomationId(text)
  if (!id) throw new Error('deploy answered no automation id')
  return id
}

export async function unpauseAutomation(automationId: string): Promise<void> {
  await call('POST', `/api/workflow-definition/${encodeURIComponent(automationId)}/unpause`, {})
}

export async function pauseAutomation(automationId: string): Promise<void> {
  await call('POST', `/api/workflow-definition/${encodeURIComponent(automationId)}/pause`, {})
}

/** The automation's `deploymentState.status`: DEPLOYED or PAUSED, or whatever else it says. */
export async function readAutomationStatus(automationId: string): Promise<string | null> {
  const answer = json(await call('GET', `/api/workflow-definition/${encodeURIComponent(automationId)}`))
  const state = isRecord(answer) && isRecord(answer.deploymentState) ? answer.deploymentState : {}
  return typeof state.status === 'string' ? state.status : null
}

export async function readWebhookUrl(channel: ChannelKey, automationId: string, connectionId: string): Promise<string> {
  const c = CHANNELS[channel]
  const answer = json(
    await call(
      'GET',
      `/api/workflow-builder/webhook-url?${q({ workflowId: automationId, connectionId, resourceName: c.triggerResourceName, appName: c.appName })}`,
    ),
  )
  const url = isRecord(answer) && typeof answer.webhookUrl === 'string' ? answer.webhookUrl : ''
  if (!url) throw new Error('webhook-url answered no URL')
  return url
}

/** The connection a Slack admin's tokens make, as the platform answers it. */
export interface MadeConnection {
  id: string
  name: string
}

/** The connection's id in the platform's answer: the connection itself, or wrapped once. */
export function readConnectionId(answer: unknown): string {
  if (typeof answer === 'string') return answer.trim().replace(/^"+|"+$/g, '')
  if (!isRecord(answer)) return ''
  if (typeof answer.id === 'string' && answer.id) return answer.id
  for (const k of ['connection', 'data', 'result']) {
    const inner = answer[k]
    if (isRecord(inner) && typeof inner.id === 'string' && inner.id) return inner.id
  }
  return ''
}

/**
 * Makes the Slack connection from the bot and user tokens the admin pasted (Deployments, "Add
 * your tokens"), in the page itself: no popup. The tokens go only into this call's body; they
 * are never logged or kept.
 */
export async function createTokenConnection(botToken: string, userToken: string): Promise<MadeConnection> {
  const c = CHANNELS.slack
  const answer = json(
    await call('POST', `/api/connection/input?${q({ appName: c.appName })}`, {
      name: c.recordName,
      authType: 'TOKEN',
      inputs: { botToken, userToken },
    }),
  )
  const id = readConnectionId(answer)
  if (!id) throw new Error('the connection answered no id')
  const name = isRecord(answer) && typeof answer.name === 'string' ? answer.name : c.recordName
  return { id, name }
}

export async function deleteAutomation(automationId: string): Promise<void> {
  await call('POST', `/api/workflow-definition/delete/${encodeURIComponent(automationId)}`, {})
}

/** Clavia's deployment records the signed-in admin can see (a Legal Admin sees only their own). */
export async function findDeployments(): Promise<ChannelDeployment[]> {
  const hits = await searchEntities(DEPLOYMENT_ENTITY, {
    filter: { op: 'AND', values: [{ field: 'properties.aiAgentId', op: 'EQUAL', values: [CLAVIA_AGENT_ID] }] },
    page: { offset: 0, limit: 100 },
  })
  return (hits.objects ?? []).map(readDeployment).filter((d): d is ChannelDeployment => !!d)
}

/**
 * The channel's live deployment, if any: the one that blocks a second deploy. A record whose
 * automation the platform answers 404 for (the automation is gone) does not block, since nothing
 * of it can run. The status is read only when a record is found, so a first connect makes no
 * extra call.
 */
export async function findLiveDeployment(channel: ChannelKey): Promise<ChannelDeployment | undefined> {
  const existing = deploymentsByChannel(await findDeployments())[channel]
  if (!existing?.automationId) return existing
  try {
    await readAutomationStatus(existing.automationId)
  } catch (e) {
    if (e instanceof PlatformCallError && e.status === 404) return undefined
  }
  return existing
}

const warn = (what: string, failure: unknown) => console.warn(`[channelDeploy] ${what}`, failure)

// ─── connect and disconnect ───────────────────────────────────────────────

/** The step a connect is on, for the words under its spinner. */
export type ConnectStep = 'testing' | 'deploying' | 'turning-on'

export const CONNECT_STEP_TEXT: Record<ConnectStep, string> = {
  testing: 'Checking the connection…',
  deploying: 'Deploying Clavia…',
  'turning-on': 'Turning it on…',
}

/** A connect that stopped, with the reason the screen shows. */
export class ChannelDeployError extends Error {
  readonly step: 'exists' | 'connection' | 'test' | 'deploy' | 'record'
  constructor(message: string, step: 'exists' | 'connection' | 'test' | 'deploy' | 'record') {
    super(message)
    this.name = 'ChannelDeployError'
    this.step = step
  }
}

export const CONNECT_FAILED_TEXT = {
  exists: (c: ChannelConfig) => `Clavia is already deployed to ${c.label}. Turn it off first.`,
  connection: () => 'The Slack connection could not be made from these tokens. Check them, then save again.',
  test: (c: ChannelConfig) =>
    c.key === 'slack'
      ? 'Slack did not accept this connection. Check the bot and user tokens, then connect again.'
      : 'Google did not let Clavia read this mailbox. A Google Workspace admin may need to allow the app.',
  deploy: (c: ChannelConfig) => `Clavia could not be deployed to ${c.label}. Nothing was turned on.`,
  noDeployRight: (c: ChannelConfig) =>
    `You don't have the right to deploy Clavia, so ${c.label} was not connected. Ask a platform admin to share Clavia with you with Deploy access.`,
  record: (c: ChannelConfig) => `The ${c.label} deployment could not be saved, so nothing was turned on.`,
} as const

export interface ConnectResult {
  record: ChannelDeployment
  /** DEPLOYED once it runs; anything else is reported as it is (the screen shows Paused or Failed) */
  status: string | null
  /** Slack only, and only when it could be read */
  webhookUrl?: string
}

/**
 * Deploys Clavia to one channel over the connection just made, in the backend note's
 * order (legal-intake-settings.connect-slack, legal-intake-settings.connect-gmail-mailbox). A step
 * that fails before the record is saved leaves nothing running: a failed record save deletes the
 * automation the deploy made. Steps after the save never throw: what they found is reported.
 */
export async function connectChannel(
  channel: ChannelKey,
  connectionId: string,
  onStep: (step: ConnectStep) => void = () => {},
): Promise<ConnectResult> {
  const c = CHANNELS[channel]
  // one deployment per channel: never deploy a second beside a live one
  const existing = await findLiveDeployment(channel)
  if (existing) throw new ChannelDeployError(CONNECT_FAILED_TEXT.exists(c), 'exists')

  onStep('testing')
  try {
    await testConnection(channel, connectionId)
  } catch {
    throw new ChannelDeployError(CONNECT_FAILED_TEXT.test(c), 'test')
  }

  onStep('deploying')
  let automationId: string
  try {
    automationId = await deployAutomation(channel, connectionId)
  } catch (e) {
    throw new ChannelDeployError(isPermissionRefusal(e) ? CONNECT_FAILED_TEXT.noDeployRight(c) : CONNECT_FAILED_TEXT.deploy(c), 'deploy')
  }

  let record: ChannelDeployment | undefined
  try {
    const saved = await createEntity(buildDeploymentRecord(channel, connectionId, automationId))
    record = readDeployment(saved)
  } catch (e) {
    warn('the deployment record could not be saved', e)
    record = undefined
  }
  if (!record) {
    // the save may have landed even though it answered an error: a record pointing at this
    // automation is marked not deployed (best effort), so none is left pointing at nothing
    try {
      const orphan = (await findDeployments()).find((r) => r.automationId === automationId)
      if (orphan) await setDeployed(orphan, false) // its automation is deleted just below
    } catch (e) {
      warn('a record left by the failed save could not be paused', e)
    }
    // nothing may run without its record: the automation the deploy made goes again
    await deleteAutomation(automationId).catch((e: unknown) => warn('the automation could not be deleted', e))
    throw new ChannelDeployError(CONNECT_FAILED_TEXT.record(c), 'record')
  }

  onStep('turning-on')
  // saving the record does not switch the trigger on; the status read below says if it did
  await unpauseAutomation(automationId).catch((e: unknown) => warn('the automation could not be unpaused', e))
  const status = await readAutomationStatus(automationId).catch(() => null)

  let webhookUrl: string | undefined
  if (c.webhook) webhookUrl = await readWebhookUrl(channel, automationId, connectionId).catch(() => undefined)
  return { record, status, webhookUrl }
}

/**
 * Disconnect (legal-intake-settings.disconnect-channel): the record is marked not deployed, which
 * pauses the trigger. The connection, and the record, stay.
 */
export async function disconnectChannel(record: ChannelDeployment): Promise<void> {
  // the record alone does not stop it: on QA (2026-11-23) a record saved isDeployed false left
  // its automation DEPLOYED, still answering. So the automation is paused first, and checked.
  if (record.automationId) {
    await pauseAutomation(record.automationId)
    const status = await readAutomationStatus(record.automationId).catch(() => null)
    if (status !== 'PAUSED') throw new PlatformCallError(`the automation still reads ${status ?? 'unknown'} after pausing`, `Clavia's automation still reads ${status ?? 'unknown'}.`)
  }
  await setDeployed(record, false)
}

/**
 * Marks the record deployed or not. The platform locks a record by its version and refuses an
 * update carrying an older one ("ENTITY … version 0 is stale, current version is 1", seen on QA
 * after a turn-off then a turn-on), so the record is read fresh and sent back whole, with its
 * current version and every property it holds now.
 */
async function setDeployed(record: ChannelDeployment, isDeployed: boolean) {
  const fresh = await findEntityById(DEPLOYMENT_ENTITY, record.id)
  const properties = { ...(isRecord(fresh.properties) ? fresh.properties : record.properties), isDeployed }
  await updateEntity({ ...fresh, id: record.id, entityType: DEPLOYMENT_ENTITY, properties })
  return properties
}

export interface ResumeResult {
  record: ChannelDeployment
  status: string | null
}

/**
 * Turns a channel back on (the header switch, on a record turned off): the same record is marked
 * deployed again, its automation unpaused, and its status read. The automation, the connection
 * and Slack's webhook URL are the same as before. A live deployment of the channel refuses it.
 */
export async function resumeChannel(record: ChannelDeployment): Promise<ResumeResult> {
  const c = CHANNELS[record.channel]
  const existing = await findLiveDeployment(record.channel)
  if (existing && existing.id !== record.id) throw new ChannelDeployError(CONNECT_FAILED_TEXT.exists(c), 'exists')
  const properties = await setDeployed(record, true)
  await unpauseAutomation(record.automationId).catch((e: unknown) => warn('the automation could not be unpaused', e))
  const status = await readAutomationStatus(record.automationId).catch(() => null)
  return { record: { ...record, isDeployed: true, updatedAt: Date.now(), properties }, status }
}

// ─── reads for the screen ─────────────────────────────────────────────────

export const DEPLOYMENTS_KEY = ['channel-deployments'] as const
export const automationStatusKey = (automationId: string) => ['channel-automation-status', automationId] as const
export const webhookUrlKey = (automationId: string) => ['channel-webhook-url', automationId] as const
export const connectionNameKey = (connectionId: string) => ['channel-connection-name', connectionId] as const

export interface ChannelView {
  deployment?: ChannelDeployment
  /** with no deployment, the record turned off most recently, which the switch turns back on */
  off?: ChannelDeployment
  state: ChannelState
  /** the automation's status as read; null when it could not be read */
  status: string | null | undefined
  loading: boolean
  /** the records could not be read: never shown as Not connected */
  error: boolean
}

/** Each channel's deployment and what it shows, read when Deployments is open. */
export function useChannelDeployments(enabled = true): Record<ChannelKey, ChannelView> {
  const records = useQuery({ queryKey: DEPLOYMENTS_KEY, queryFn: findDeployments, enabled })
  const shown = deploymentsByChannel(records.data ?? [])
  const offs = offDeploymentsByChannel(records.data ?? [])
  const statuses = useQueries({
    queries: CHANNEL_KEYS.map((k) => {
      const id = shown[k]?.automationId ?? ''
      return {
        queryKey: automationStatusKey(id),
        queryFn: () => readAutomationStatus(id),
        enabled: enabled && !!id,
      }
    }),
  })
  const out = {} as Record<ChannelKey, ChannelView>
  CHANNEL_KEYS.forEach((k, i) => {
    const deployment = shown[k]
    const status = statuses[i]
    const loading = records.isPending || (!!deployment && status.isPending)
    const off = deployment ? undefined : offs[k]
    out[k] = {
      deployment,
      off,
      state: off ? 'off' : channelState(deployment, status.isError ? null : status.data),
      status: status.isError ? null : status.data,
      loading: enabled && loading && !records.isError,
      error: records.isError,
    }
  })
  return out
}

/** Slack's webhook URL for a live deployment (screen.deployments.slack-request-url). */
export function useWebhookUrl(deployment: ChannelDeployment | undefined) {
  const on = !!deployment && CHANNELS[deployment.channel].webhook
  return useQuery({
    queryKey: webhookUrlKey(deployment?.automationId ?? ''),
    queryFn: () => readWebhookUrl(deployment!.channel, deployment!.automationId, deployment!.connectionId),
    enabled: on,
  })
}

/** A connection's name, read from the platform's CONNECTION lookup; empty when it cannot be read. */
export function useConnectionName(connectionId: string | undefined) {
  return useQuery({
    queryKey: connectionNameKey(connectionId ?? ''),
    enabled: !!connectionId,
    queryFn: async () => {
      const rows = readConnectionRows(
        await lookupAnswer({
          type: 'ByQuery',
          lookupType: 'CONNECTION',
          options: {},
          filter: { op: 'AND', values: [{ field: 'id', op: 'EQUAL', values: [connectionId] }] },
          page: { limit: 1, offset: 0 },
        }),
      )
      const row = rows.find((r) => r.id === connectionId)
      return typeof row?.name === 'string' ? row.name : ''
    },
  })
}
