// Clavia in Slack and Gmail (legal-intake-settings.connect-slack, legal-intake-settings.connect-gmail-mailbox,
// legal-intake-settings.disconnect-channel): the record the app saves, how a record is read, what
// each channel shows, and the connect flow's order against the platform. Only the platform is
// mocked: fetch, and the SDK's entity functions.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const calls: string[] = []
const sdk = {
  searchEntities: vi.fn(),
  createEntity: vi.fn(),
  updateEntity: vi.fn(),
  findEntityById: vi.fn(),
}
vi.mock('@unifyapps/app-builder-sdk/hooks/object', () => ({
  findEntityById: (...a: unknown[]) => {
    calls.push('find')
    return sdk.findEntityById(...a)
  },
  searchEntities: (...a: unknown[]) => {
    calls.push('search')
    return sdk.searchEntities(...a)
  },
  createEntity: (...a: unknown[]) => {
    calls.push('create')
    return sdk.createEntity(...a)
  },
  updateEntity: (...a: unknown[]) => {
    calls.push('update')
    return sdk.updateEntity(...a)
  },
}))

const {
  CHANNELS,
  ChannelDeployError,
  buildDeploymentRecord,
  channelState,
  connectChannel,
  createTokenConnection,
  deploymentsByChannel,
  disconnectChannel,
  offDeploymentsByChannel,
  readAutomationId,
  readConnectionId,
  readDeployment,
  resumeChannel,
} = await import('./channelDeploy')

type Answer = { status?: number; body?: unknown }
let answers: Record<string, Answer>
const fetchSeen: { method: string; url: string; body?: unknown }[] = []

const stepOf = (url: string) => {
  if (url.startsWith('/api/connection/input/test')) return 'test'
  if (url.startsWith('/api/connection/input')) return 'create-connection'
  if (url.startsWith('/api/ai-agent/deploy/')) return 'deploy'
  if (/\/unpause$/.test(url)) return 'unpause'
  if (/\/pause$/.test(url)) return 'pause'
  if (url.startsWith('/api/workflow-definition/delete/')) return 'delete-automation'
  if (url.startsWith('/api/workflow-definition/')) return 'status'
  if (url.startsWith('/api/workflow-builder/webhook-url')) return 'webhook'
  return url
}

beforeEach(() => {
  calls.length = 0
  fetchSeen.length = 0
  sdk.searchEntities.mockReset().mockResolvedValue({ objects: [] })
  sdk.createEntity.mockReset().mockImplementation(async (e: { properties: unknown; entityType: string }) => ({ ...e, id: 'rec-1' }))
  sdk.updateEntity.mockReset().mockImplementation(async (e: unknown) => e)
  // the record as the platform holds it now: one update further on than the list read
  sdk.findEntityById.mockReset().mockImplementation(async (_type: string, id: string) => ({ ...liveSlackEntity, id, version: 1 }))
  answers = {
    test: { body: { success: true } },
    deploy: { body: 'auto-1' },
    unpause: { body: {} },
    pause: { body: {} },
    status: { body: { id: 'auto-1', deploymentState: { status: 'DEPLOYED' } } },
    webhook: { body: { webhookUrl: 'https://hooks.example.com/slack/1' } },
    'delete-automation': { body: true },
    'create-connection': { body: { id: 'conn-new', name: 'Clavia Slack', appName: 'slack' } },
  }
  vi.stubGlobal(
    'fetch',
    vi.fn(async (url: string, init: RequestInit) => {
      const step = stepOf(url)
      calls.push(step)
      fetchSeen.push({ method: init.method ?? 'GET', url, body: init.body ? JSON.parse(String(init.body)) : undefined })
      const a = answers[step] ?? { status: 404 }
      const status = a.status ?? 200
      return new Response(typeof a.body === 'string' ? a.body : JSON.stringify(a.body ?? null), { status })
    }),
  )
})
afterEach(() => vi.unstubAllGlobals())

const liveSlackEntity = {
  id: 'rec-9',
  entityType: 'ai_agent_deployment',
  properties: {
    name: 'Clavia Slack',
    aiAgentId: 'clavia_agent',
    isDeployed: true,
    trigger: { context: { appName: 'slack', resourceName: 'slack', connectionId: 'conn-9' }, triggerAutomationId: 'auto-9' },
  },
}

describe('the deployment record (backend note, call 2)', () => {
  it('Slack: the four inputs on, its trigger, its template resource', () => {
    expect(buildDeploymentRecord('slack', 'conn-1', 'auto-1')).toEqual({
      entityType: 'ai_agent_deployment',
      properties: {
        name: 'Clavia Slack',
        aiAgentId: 'clavia_agent',
        type: 'CHANNEL',
        strategy: 'FULL_DEPLOYMENT',
        agentVersion: '-1',
        isDeployed: true,
        trigger: {
          type: 'EVENT',
          context: { appName: 'slack', resourceName: 'slack', connectionId: 'conn-1' },
          triggerAutomationId: 'auto-1',
          triggerResourceName: 'slack_on_new_message',
          inputs: { shouldReplyInThread: true, showThoughtsAsEmoji: true, deleteChainOfThoughts: true, citation: true },
        },
      },
    })
  })

  it('Gmail: no inputs, the polling trigger', () => {
    const r = buildDeploymentRecord('gmail', 'conn-2', 'auto-2')
    expect(r.properties.name).toBe('Clavia Gmail')
    expect(r.properties.trigger).toEqual({
      type: 'EVENT',
      context: { appName: 'gmail', resourceName: 'gmail', connectionId: 'conn-2' },
      triggerAutomationId: 'auto-2',
      triggerResourceName: 'gmail_on_new_email_polling',
      inputs: {},
    })
  })

  it('a built record reads back as the same deployment', () => {
    const d = readDeployment({ ...buildDeploymentRecord('gmail', 'c', 'a'), id: 'r' })
    expect(d).toMatchObject({ id: 'r', channel: 'gmail', connectionId: 'c', automationId: 'a', isDeployed: true })
  })
})

describe('readDeployment', () => {
  it('reads a Clavia Slack record', () => {
    expect(readDeployment(liveSlackEntity)).toMatchObject({ id: 'rec-9', channel: 'slack', connectionId: 'conn-9', automationId: 'auto-9', isDeployed: true })
  })
  it('another agent, an unknown app, no id or nothing at all is not a Clavia channel', () => {
    expect(readDeployment({ ...liveSlackEntity, properties: { ...liveSlackEntity.properties, aiAgentId: 'other' } })).toBeUndefined()
    expect(
      readDeployment({ ...liveSlackEntity, properties: { ...liveSlackEntity.properties, trigger: { context: { appName: 'microsoft_teams' } } } }),
    ).toBeUndefined()
    expect(readDeployment({ ...liveSlackEntity, id: undefined })).toBeUndefined()
    expect(readDeployment(null)).toBeUndefined()
  })
  it('isDeployed is true only when the record says true', () => {
    expect(readDeployment({ ...liveSlackEntity, properties: { ...liveSlackEntity.properties, isDeployed: 'true' } })?.isDeployed).toBe(false)
  })
})

describe('deploymentsByChannel: the first deployed record of each channel is shown', () => {
  it('skips a disconnected record and keeps the first live one', () => {
    const off = { ...readDeployment(liveSlackEntity)!, id: 'off', isDeployed: false }
    const a = { ...readDeployment(liveSlackEntity)!, id: 'a' }
    const b = { ...readDeployment(liveSlackEntity)!, id: 'b' }
    expect(deploymentsByChannel([off, a, b]).slack?.id).toBe('a')
    expect(deploymentsByChannel([off]).slack).toBeUndefined()
  })
})

describe('offDeploymentsByChannel: the record a switch turns back on', () => {
  const base = readDeployment(liveSlackEntity)!
  it('with no live record, the one turned off last', () => {
    const old = { ...base, id: 'old', isDeployed: false, updatedAt: 100 }
    const last = { ...base, id: 'last', isDeployed: false, updatedAt: 300 }
    const mid = { ...base, id: 'mid', isDeployed: false, updatedAt: 200 }
    expect(offDeploymentsByChannel([old, last, mid]).slack?.id).toBe('last')
    // the live record still wins for deploymentsByChannel, untouched
    expect(deploymentsByChannel([old, last, mid]).slack).toBeUndefined()
  })
  it('a channel with a live record has none', () => {
    const offRec = { ...base, id: 'off', isDeployed: false, updatedAt: 999 }
    expect(offDeploymentsByChannel([offRec, base]).slack).toBeUndefined()
    expect(deploymentsByChannel([offRec, base]).slack?.id).toBe('rec-9')
  })
  it('reads the record’s modifiedTime, then its createdTime', () => {
    expect(readDeployment({ ...liveSlackEntity, modifiedTime: 5, createdTime: 1 })?.updatedAt).toBe(5)
    expect(readDeployment({ ...liveSlackEntity, createdTime: '1970-01-01T00:00:01Z' })?.updatedAt).toBe(1000)
    expect(readDeployment(liveSlackEntity)?.updatedAt).toBe(0)
  })
})

describe('channelState (screen.deployments.state)', () => {
  const rec = readDeployment(liveSlackEntity)!
  it('no record, or a disconnected one, is not connected', () => {
    expect(channelState(undefined, 'DEPLOYED')).toBe('not-connected')
    expect(channelState({ ...rec, isDeployed: false }, 'DEPLOYED')).toBe('not-connected')
  })
  it('DEPLOYED is live, PAUSED is paused, anything else or an unread status is failed', () => {
    expect(channelState(rec, 'DEPLOYED')).toBe('live')
    expect(channelState(rec, 'PAUSED')).toBe('paused')
    expect(channelState(rec, 'FAILED')).toBe('failed')
    expect(channelState(rec, null)).toBe('failed')
  })
})

describe('readAutomationId: deploy answers a plain string', () => {
  it('bare, quoted, or an object with an id', () => {
    expect(readAutomationId('abc123')).toBe('abc123')
    expect(readAutomationId('"abc123"')).toBe('abc123')
    expect(readAutomationId('{"id":"abc123"}')).toBe('abc123')
  })
})

describe('connectChannel', () => {
  it('Slack: test, deploy, save the record, unpause, read the status, read the webhook URL — in that order', async () => {
    const steps: string[] = []
    const done = await connectChannel('slack', 'conn-1', (s) => steps.push(s))
    expect(calls).toEqual(['search', 'test', 'deploy', 'create', 'unpause', 'status', 'webhook'])
    expect(steps).toEqual(['testing', 'deploying', 'turning-on'])
    expect(done).toMatchObject({ status: 'DEPLOYED', webhookUrl: 'https://hooks.example.com/slack/1' })
    expect(done.record).toMatchObject({ id: 'rec-1', channel: 'slack', connectionId: 'conn-1', automationId: 'auto-1' })
    expect(sdk.createEntity).toHaveBeenCalledWith(buildDeploymentRecord('slack', 'conn-1', 'auto-1'))

    const deploy = fetchSeen.find((f) => stepOf(f.url) === 'deploy')!
    expect(deploy.method).toBe('POST')
    const u = new URL(deploy.url, 'https://x')
    expect(u.pathname).toBe('/api/ai-agent/deploy/clavia_agent')
    expect(Object.fromEntries(u.searchParams)).toEqual({ appName: 'slack', connectionId: 'conn-1', templateId: CHANNELS.slack.templateId })
    expect(deploy.body).toEqual({ inputs: CHANNELS.slack.inputs })
    expect(fetchSeen.find((f) => stepOf(f.url) === 'unpause')!.url).toBe('/api/workflow-definition/auto-1/unpause')
    const hook = new URL(fetchSeen.find((f) => stepOf(f.url) === 'webhook')!.url, 'https://x')
    expect(Object.fromEntries(hook.searchParams)).toEqual({
      workflowId: 'auto-1',
      connectionId: 'conn-1',
      resourceName: 'slack_on_new_message',
      appName: 'slack',
    })
  })

  it('Gmail: the same order with no webhook URL', async () => {
    answers.deploy = { body: '"auto-g"' }
    const done = await connectChannel('gmail', 'conn-g')
    expect(calls).toEqual(['search', 'test', 'deploy', 'create', 'unpause', 'status'])
    expect(done.webhookUrl).toBeUndefined()
    expect(done.record.automationId).toBe('auto-g')
  })

  it('a record that cannot be saved deletes the automation the deploy made, and says so', async () => {
    sdk.createEntity.mockRejectedValue(new Error('500'))
    await expect(connectChannel('slack', 'conn-1')).rejects.toMatchObject({ step: 'record', message: expect.stringContaining('could not be saved') })
    // it looks for a record the failed save may still have left, finds none, and deletes the automation
    expect(calls).toEqual(['search', 'test', 'deploy', 'create', 'search', 'delete-automation'])
    expect(fetchSeen.at(-1)!.url).toBe('/api/workflow-definition/delete/auto-1')
    expect(sdk.updateEntity).not.toHaveBeenCalled()
  })

  it('a save that answered an error but left a record: that record is paused, then the automation deleted', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const left = {
      id: 'rec-orphan',
      entityType: 'ai_agent_deployment',
      properties: buildDeploymentRecord('slack', 'conn-1', 'auto-1').properties,
    }
    // the first search (the live check) finds nothing; the one after the failed save finds the orphan
    sdk.searchEntities.mockResolvedValueOnce({ objects: [] }).mockResolvedValueOnce({ objects: [liveSlackEntity, left] })
    sdk.createEntity.mockRejectedValue(new Error('timeout'))
    sdk.findEntityById.mockResolvedValue({ ...left, version: 0 })
    await expect(connectChannel('slack', 'conn-1')).rejects.toMatchObject({ step: 'record' })
    expect(calls).toEqual(['search', 'test', 'deploy', 'create', 'search', 'find', 'update', 'delete-automation'])
    expect(sdk.updateEntity).toHaveBeenCalledTimes(1)
    expect(sdk.updateEntity).toHaveBeenCalledWith({
      id: 'rec-orphan',
      entityType: 'ai_agent_deployment',
      version: 0,
      properties: { ...left.properties, isDeployed: false },
    })
    expect(fetchSeen.at(-1)!.url).toBe('/api/workflow-definition/delete/auto-1')
    expect(warn).toHaveBeenCalled()
    warn.mockRestore()
  })

  it('a failed unpause is reported in the console, and the status read says what it found', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    answers.unpause = { status: 500, body: { message: 'nope' } }
    answers.status = { body: { deploymentState: { status: 'PAUSED' } } }
    const done = await connectChannel('gmail', 'conn-g')
    expect(done.status).toBe('PAUSED')
    expect(warn).toHaveBeenCalledWith('[channelDeploy] the automation could not be unpaused', expect.anything())
    warn.mockRestore()
  })

  it('a connection that fails its test deploys nothing', async () => {
    answers.test = { status: 500, body: { message: 'Failed to execute request' } }
    const err = await connectChannel('slack', 'conn-bad').catch((e: unknown) => e)
    expect(err).toBeInstanceOf(ChannelDeployError)
    expect((err as InstanceType<typeof ChannelDeployError>).step).toBe('test')
    expect((err as Error).message).toContain('Slack did not accept this connection')
    expect(calls).toEqual(['search', 'test'])
    expect(sdk.createEntity).not.toHaveBeenCalled()
  })

  it('a deploy the platform refuses for want of DEPLOY says so, and saves nothing', async () => {
    // the answer QA gave a Legal Admin not yet shared on clavia_agent (2026-11-21)
    answers.deploy = {
      status: 500,
      body: { errorCode: 5011, message: 'User does not have any of the required permissions: [DEPLOY] on entity: clavia_agent' },
    }
    const err = await connectChannel('slack', 'conn-1').catch((e: unknown) => e)
    expect((err as InstanceType<typeof ChannelDeployError>).step).toBe('deploy')
    expect((err as Error).message).toContain("You don't have the right to deploy Clavia")
    expect(calls).toEqual(['search', 'test', 'deploy'])
    expect(sdk.createEntity).not.toHaveBeenCalled()
  })

  it('any other deploy failure keeps the plain message', async () => {
    answers.deploy = { status: 500, body: { message: 'Template not found' } }
    const err = await connectChannel('slack', 'conn-1').catch((e: unknown) => e)
    expect((err as Error).message).toContain('could not be deployed to Slack')
  })

  it('a live deployment for the channel blocks a second one', async () => {
    sdk.searchEntities.mockResolvedValue({ objects: [liveSlackEntity] })
    await expect(connectChannel('slack', 'conn-2')).rejects.toMatchObject({ step: 'exists' })
    expect(calls).toEqual(['search', 'status'])
  })

  it('a record whose automation is gone (404) does not block a new deploy', async () => {
    sdk.searchEntities.mockResolvedValue({ objects: [liveSlackEntity] })
    answers.status = { status: 404, body: { message: 'Workflow not found' } }
    await connectChannel('slack', 'conn-2').catch(() => {})
    expect(calls.slice(0, 4)).toEqual(['search', 'status', 'test', 'deploy'])
  })

  it('a live Slack deployment does not block Gmail', async () => {
    sdk.searchEntities.mockResolvedValue({ objects: [liveSlackEntity] })
    await connectChannel('gmail', 'conn-g')
    expect(calls).toContain('deploy')
  })

  it('a status still PAUSED after unpause is reported, not thrown', async () => {
    answers.status = { body: { deploymentState: { status: 'PAUSED' } } }
    const done = await connectChannel('gmail', 'conn-g')
    expect(done.status).toBe('PAUSED')
    expect(channelState(done.record, done.status)).toBe('paused')
  })
})

describe('disconnectChannel (legal-intake-settings.disconnect-channel)', () => {
  it('marks the record not deployed and sends every property back; nothing is deleted', async () => {
    const rec = readDeployment(liveSlackEntity)!
    answers.status = { body: { deploymentState: { status: 'PAUSED' } } }
    await disconnectChannel(rec)
    expect(calls).toEqual(['pause', 'status', 'find', 'update'])
    expect(sdk.findEntityById).toHaveBeenCalledWith('ai_agent_deployment', 'rec-9')
    expect(sdk.updateEntity).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 'rec-9',
        entityType: 'ai_agent_deployment',
        version: 1,
        properties: { ...liveSlackEntity.properties, isDeployed: false },
      }),
    )
    expect(fetchSeen.map((f) => f.url)).toEqual(['/api/workflow-definition/auto-9/pause', '/api/workflow-definition/auto-9'])
  })

  it('an automation still DEPLOYED after the pause is an error, and the record is left on (QA: the record alone never stopped it)', async () => {
    answers.status = { body: { deploymentState: { status: 'DEPLOYED' } } }
    await expect(disconnectChannel(readDeployment(liveSlackEntity)!)).rejects.toThrow('still reads DEPLOYED')
    expect(sdk.updateEntity).not.toHaveBeenCalled()
  })

  it('a refused pause is an error, and the record is left on', async () => {
    answers.pause = { status: 500, body: { message: 'User does not have any of the required permissions: [DEPLOY]' } }
    await expect(disconnectChannel(readDeployment(liveSlackEntity)!)).rejects.toThrow()
    expect(sdk.updateEntity).not.toHaveBeenCalled()
  })
})

describe('createTokenConnection (Slack: Add your tokens)', () => {
  it('posts the TOKEN connection with both tokens, and reads its id', async () => {
    const made = await createTokenConnection('xoxb-1', 'xoxp-2')
    expect(made).toEqual({ id: 'conn-new', name: 'Clavia Slack' })
    expect(fetchSeen).toEqual([
      {
        method: 'POST',
        url: '/api/connection/input?appName=slack',
        body: { name: 'Clavia Slack', authType: 'TOKEN', inputs: { botToken: 'xoxb-1', userToken: 'xoxp-2' } },
      },
    ])
  })
  it('an answer with no id is an error', async () => {
    answers['create-connection'] = { body: { name: 'x' } }
    await expect(createTokenConnection('xoxb-1', 'xoxp-2')).rejects.toThrow('no id')
  })
  it('a refusal is an error', async () => {
    answers['create-connection'] = { status: 400, body: { message: 'invalid' } }
    await expect(createTokenConnection('xoxb-1', 'xoxp-2')).rejects.toThrow()
  })
  it('readConnectionId: the connection, wrapped once, or a plain string', () => {
    expect(readConnectionId({ id: 'a' })).toBe('a')
    expect(readConnectionId({ connection: { id: 'b' } })).toBe('b')
    expect(readConnectionId({ data: { id: 'c' } })).toBe('c')
    expect(readConnectionId('"d"')).toBe('d')
    expect(readConnectionId(null)).toBe('')
  })
})

describe('resumeChannel (the head switch turned back on)', () => {
  const offRec = { ...readDeployment(liveSlackEntity)!, isDeployed: false, properties: { ...liveSlackEntity.properties, isDeployed: false } }

  it('marks the same record deployed, unpauses its automation, then reads its status — in that order', async () => {
    const done = await resumeChannel(offRec)
    expect(calls).toEqual(['search', 'find', 'update', 'unpause', 'status'])
    expect(sdk.updateEntity).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 'rec-9',
        entityType: 'ai_agent_deployment',
        properties: { ...liveSlackEntity.properties, isDeployed: true },
      }),
    )
    expect(fetchSeen.map((f) => f.url)).toEqual(['/api/workflow-definition/auto-9/unpause', '/api/workflow-definition/auto-9'])
    expect(done.status).toBe('DEPLOYED')
    expect(done.record).toMatchObject({ id: 'rec-9', isDeployed: true, automationId: 'auto-9', connectionId: 'conn-9' })
    expect(sdk.createEntity).not.toHaveBeenCalled()
  })

  it('another live record for the channel refuses it, and nothing is changed', async () => {
    sdk.searchEntities.mockResolvedValue({ objects: [{ ...liveSlackEntity, id: 'rec-other' }] })
    await expect(resumeChannel(offRec)).rejects.toMatchObject({ step: 'exists' })
    expect(sdk.updateEntity).not.toHaveBeenCalled()
  })

  it('a turn-off then a turn-on sends the version the platform holds now, not the one read before (QA: "version 0 is stale, current version is 1")', async () => {
    // the list was read at version 0; turning it off moved the record to version 1
    await resumeChannel({ ...offRec, properties: { ...offRec.properties } })
    const sent = sdk.updateEntity.mock.calls[0][0] as { version?: number; properties: { isDeployed: boolean } }
    expect(sent.version).toBe(1)
    expect(sent.properties.isDeployed).toBe(true)
  })

  it('a status still PAUSED is reported, not thrown', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    answers.unpause = { status: 500, body: {} }
    answers.status = { body: { deploymentState: { status: 'PAUSED' } } }
    const done = await resumeChannel(offRec)
    expect(done.status).toBe('PAUSED')
    warn.mockRestore()
  })
})
