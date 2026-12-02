// @vitest-environment happy-dom
// Deployments (screen.deployments): Slack's four steps lead to Save tokens, which makes the
// connection on the page; Slack's head has the design's switch (off shows nothing below the head,
// turning live Slack off asks first, on turns a record back on); Gmail's head has Connect, or
// Connected with Disconnect, and no switch; live Slack shows its webhook URL with Copy (screen.deployments.slack-request-url);
// and only a legal admin, where this tenant's switch is on (LB-1048), has the Deployments row in
// the account menu (screen.rail.account-deployments). The reads and the deploy calls are mocked.
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { ChannelDeployment, ChannelKey, ChannelView } from '@/data/channelDeploy'

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const views = vi.fn<() => Record<ChannelKey, ChannelView>>()
const webhook = vi.fn<() => { data?: string; isError: boolean }>()
const liveFor = vi.fn<(key: ChannelKey) => Promise<ChannelDeployment | undefined>>()
const connect = vi.fn<(key: ChannelKey, connectionId: string, onStep?: (s: string) => void) => Promise<unknown>>()
const resume = vi.fn<(r: ChannelDeployment) => Promise<unknown>>()
const pause = vi.fn<(r: ChannelDeployment) => Promise<void>>()
vi.mock('@/data/channelDeploy', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/data/channelDeploy')>()),
  useChannelDeployments: () => views(),
  useWebhookUrl: () => webhook(),
  useConnectionName: () => ({ data: 'legal@example.com' }),
  findLiveDeployment: (key: ChannelKey) => liveFor(key),
  connectChannel: (key: ChannelKey, id: string, onStep?: (s: string) => void) => connect(key, id, onStep),
  resumeChannel: (r: ChannelDeployment) => resume(r),
  disconnectChannel: (r: ChannelDeployment) => pause(r),
}))
const admin = vi.fn<() => boolean>()
vi.mock('@/data/members', () => ({ isLegalAdmin: () => admin() }))
const switchOn = vi.fn<() => boolean>()
vi.mock('@/data/featureSwitches', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/data/featureSwitches')>()),
  useDeploymentsSwitch: () => switchOn(),
}))
vi.mock('@/data/signedInUser', () => ({ useSignedInUser: () => ({ userId: '7', roleIds: [] }) }))
vi.mock('@unifyapps/app-builder-sdk/hooks/auth', () => ({ useLogout: () => ({ mutate: vi.fn() }) }))
vi.mock('@/clavia/settings/SettingsModal', () => ({ default: () => null }))
vi.mock('@/clavia/playbooks/pendingDelete', () => ({ runPendingDeletes: async () => {} }))
vi.mock('@/clavia/unsavedWork', () => ({ saveAllUnsavedWork: async () => true }))

const { default: DeploymentsModal } = await import('./DeploymentsModal')
const { useDeploymentsModal } = await import('./deploymentsStore')
const { RailUser } = await import('@/clavia/RailUser')
const { useSettingsModal } = await import('./settingsStore')

const off: ChannelView = { state: 'not-connected', status: undefined, loading: false, error: false }
const slackRecord: ChannelDeployment = {
  id: 'rec-1',
  channel: 'slack',
  connectionId: 'conn-1',
  automationId: 'auto-1',
  isDeployed: true,
  properties: {},
}

let root: Root
let host: HTMLElement
const client = new QueryClient()
const render = (el: ReturnType<typeof createElement>) =>
  act(() => root.render(createElement(QueryClientProvider, { client }, el)))

beforeEach(() => {
  // the app's root, where ClaviaDialog puts itself (else the first .cv-app, which may be a menu)
  host = document.createElement('div')
  host.className = 'cv-app'
  document.body.appendChild(host)
  root = createRoot(host)
  webhook.mockReturnValue({ isError: false })
  liveFor.mockReset().mockResolvedValue(undefined)
  connect.mockReset().mockResolvedValue({ record: slackRecord, status: 'DEPLOYED', webhookUrl: 'https://hooks.example.com/slack/1' })
  resume.mockReset().mockResolvedValue({ record: slackRecord, status: 'DEPLOYED' })
  pause.mockReset().mockResolvedValue(undefined)
})
afterEach(() => {
  vi.restoreAllMocks()
  act(() => root.unmount())
  host.remove()
  document.body.innerHTML = ''
  useDeploymentsModal.getState().close()
  useSettingsModal.getState().close()
  vi.unstubAllGlobals()
})

const buttonNamed = (name: string) =>
  [...document.body.querySelectorAll('button')].find((b) => b.textContent === name || b.getAttribute('aria-label') === name)
const click = (name: string) => act(() => buttonNamed(name)!.click())
const stepTitles = () => [...document.body.querySelectorAll('.dp-step')].map((li) => [li.querySelector('.dp-step-t')!.textContent, li.className])
const live: ChannelView = { deployment: slackRecord, state: 'live', status: 'DEPLOYED', loading: false, error: false }

const switchFor = (label: string) => document.body.querySelector<HTMLButtonElement>(`[role="switch"][aria-label="Enable ${label}"]`)!
/** the channel list's entry for a channel: its tile, its name and its state mark */
const slackTab = () => [...document.body.querySelectorAll('.dp-tab')].find((t) => t.textContent === 'Slack')!
const connectGmail = () => buttonNamed('Connect Gmail')!
const gmailLive: ChannelView = { ...live, deployment: { ...slackRecord, channel: 'gmail' } }
const offGmail: ChannelView = { off: { ...slackRecord, channel: 'gmail', isDeployed: false }, state: 'off', status: undefined, loading: false, error: false }
/** nothing below the head: no steps, no off-note, no banner */
const nothingBelowHead = () => {
  const col = document.body.querySelector('.dp-col')!
  expect([...col.children].map((el) => el.className)).toEqual(['dp-head'])
}
const input = (label: string) => {
  const l = [...document.body.querySelectorAll('label')].find((x) => x.textContent === label)!
  return document.getElementById(l.htmlFor) as HTMLInputElement
}
/** types into a React input: the native setter, then an input event */
const type = (el: HTMLInputElement, value: string) =>
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(el, value)
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
const offSlack: ChannelView = { off: { ...slackRecord, isDeployed: false }, state: 'off', status: undefined, loading: false, error: false }

describe('Deployments (screen.deployments)', () => {
  beforeEach(() => window.localStorage.clear())

  it('Slack with nothing set up: the entry and panel read Not connected, and the four steps show without the switch', () => {
    views.mockReturnValue({ slack: off, gmail: off })
    useDeploymentsModal.getState().open('slack')
    render(createElement(DeploymentsModal))
    const sw = switchFor('Slack')
    // the switch is off, and it is not what shows the steps (dec.2026-11-29.slack-not-connected-shows-its-steps, LB-1227)
    expect(sw.getAttribute('aria-checked')).toBe('false')
    expect(slackTab().querySelector('.dp-dot')!.getAttribute('aria-label')).toBe('Not connected')
    expect(document.body.querySelector('.dp-not-connected')!.textContent).toBe('Not connected')
    // no Connected word and no web address while Slack has no connection
    expect(document.body.querySelector('.dp-connected')).toBeNull()
    expect(document.body.querySelector('.dp-live')).toBeNull()
    expect(document.body.querySelector('#dp-webhook-url')).toBeNull()
    expect(document.body.textContent).toContain('0 of 4 done')
    expect(stepTitles()).toEqual([
      ['Download the Clavia app', 'dp-step is-current'],
      ['Create an app in your Slack workspace', 'dp-step is-todo'],
      ['Add your tokens', 'dp-step is-todo'],
      ['Add the webhook URL under Events', 'dp-step is-todo'],
    ])
    // no switch press moved the focus: the steps are shown by the state, not by the switch
    expect(document.activeElement?.textContent).toBe('Slack')
    expect(document.body.textContent).toContain('Install it from Settings › Get App & Extension.')

    click('I’ve installed it')
    expect(document.body.textContent).toContain('1 of 4 done')
    const guide = document.body.querySelector<HTMLAnchorElement>('a.dp-btn')!
    expect(guide.textContent).toBe('Read the setup guide')
    expect(guide.href).toBe('https://api.slack.com/apps')
    expect(guide.target).toBe('_blank')
    expect(document.body.textContent).toContain('Follow the setup guide to create the Clavia app in Slack and install it to your workspace.')
    // the design has no scope list
    expect(document.body.querySelector('details')).toBeNull()
    expect(document.body.textContent).not.toContain('app_mentions:read')

    click('I’ve created the app')
    expect(document.body.textContent).toContain('2 of 4 done')
    // the switch no longer decides: Slack with no connection keeps its steps either way (LB-1227)
    act(() => switchFor('Slack').click())
    expect(switchFor('Slack').getAttribute('aria-checked')).toBe('false')
    expect(stepTitles()[2]).toEqual(['Add your tokens', 'dp-step is-current'])
    act(() => switchFor('Slack').click())
    expect(switchFor('Slack').getAttribute('aria-checked')).toBe('true')
    expect(stepTitles()[2]).toEqual(['Add your tokens', 'dp-step is-current'])
    expect(buttonNamed('Edit: Download the Clavia app')).toBeTruthy()
    expect(buttonNamed('Edit: Create an app in your Slack workspace')).toBeTruthy()
    // remembered for the signed-in person only, in this browser
    expect(JSON.parse(window.localStorage.getItem('clavia.deployments.slack-progress:7')!)).toEqual({ installed: true, created: true, addedFor: null })
    expect(window.localStorage.getItem('clavia.deployments.slack-progress')).toBeNull()
  })

  it('Open Get App & Extension opens Settings on its Get App tab', () => {
    views.mockReturnValue({ slack: off, gmail: off })
    useDeploymentsModal.getState().open('slack')
    render(createElement(DeploymentsModal))
    act(() => switchFor('Slack').click())
    click('Open Get App & Extension')
    expect(useSettingsModal.getState().tab).toBe('get-app')
    expect(useDeploymentsModal.getState().channel).toBeNull()
  })

  const toTokens = () => {
    window.localStorage.setItem('clavia.deployments.slack-progress:7', JSON.stringify({ installed: true, created: true, addedFor: null }))
    views.mockReturnValue({ slack: off, gmail: off })
    useDeploymentsModal.getState().open('slack')
    render(createElement(DeploymentsModal))
    // steps already begun are shown at once
    expect(stepTitles()[2]).toEqual(['Add your tokens', 'dp-step is-current'])
  }

  it('Save tokens waits for both tokens, and a wrong start says the design’s words', () => {
    toTokens()
    const save = buttonNamed('Save tokens')!
    expect(save.disabled).toBe(true)
    const bot = input('Bot token')
    const user = input('User token')
    expect(bot.type).toBe('password')
    expect(bot.autocomplete).toBe('off')
    expect(bot.getAttribute('spellcheck')).toBe('false')
    expect(bot.placeholder).toBe('xoxb-…')
    expect(user.placeholder).toBe('xoxp-…')
    expect(document.body.textContent).toContain('Starts with xoxb-. Found under OAuth & Permissions in your Slack app.')
    expect(document.body.textContent).toContain('Starts with xoxp-. Found on the same page.')
    type(bot, 'xoxb-1')
    expect(buttonNamed('Save tokens')!.disabled).toBe(true)
    type(user, 'xoxa-2')
    expect(buttonNamed('Save tokens')!.disabled).toBe(false)
    click('Save tokens')
    const alerts = () => [...document.body.querySelectorAll('[role="alert"]')].map((a) => a.textContent)
    expect(alerts()).toEqual(['The user token should start with xoxp-'])
    expect(user.closest('.dp-field')!.textContent).toContain('The user token should start with xoxp-')
    expect(user.getAttribute('aria-invalid')).toBe('true')
    expect(bot.getAttribute('aria-invalid')).toBeNull()
    type(bot, 'nope')
    click('Save tokens')
    // both wrong: each box shows its own message under itself
    expect(alerts()).toEqual(['The bot token should start with xoxb-', 'The user token should start with xoxp-'])
    expect(bot.closest('.dp-field')!.textContent).toContain('The bot token should start with xoxb-')
    expect(bot.closest('.dp-field')!.textContent).not.toContain('xoxp-')
    expect(user.closest('.dp-field')!.textContent).toContain('The user token should start with xoxp-')
    expect(bot.getAttribute('aria-invalid')).toBe('true')
    expect(user.getAttribute('aria-invalid')).toBe('true')
    expect(connect).not.toHaveBeenCalled()
  })

  it('Save tokens makes the Slack connection on the page, then deploys over it, and drops the tokens', async () => {
    const sent: { url: string; body: unknown }[] = []
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        sent.push({ url, body: JSON.parse(String(init.body)) })
        return new Response(JSON.stringify({ id: 'conn-new', name: 'Clavia Slack' }), { status: 200 })
      }),
    )
    const open = vi.spyOn(window, 'open')
    toTokens()
    type(input('Bot token'), 'xoxb-secret-bot')
    type(input('User token'), 'xoxp-secret-user')
    await act(async () => buttonNamed('Save tokens')!.click())
    expect(sent).toEqual([
      {
        url: '/api/connection/input?appName=slack',
        body: { name: 'Clavia Slack', authType: 'TOKEN', inputs: { botToken: 'xoxb-secret-bot', userToken: 'xoxp-secret-user' } },
      },
    ])
    expect(connect).toHaveBeenCalledWith('slack', 'conn-new', expect.any(Function))
    // no popup for Slack
    expect(open).not.toHaveBeenCalled()
    // the tokens are nowhere on the page after
    for (const el of document.body.querySelectorAll('input')) expect(el.value).not.toContain('secret')
    expect(document.body.innerHTML).not.toContain('secret')
  })

  it('tokens the platform will not make a connection from say so, and are dropped too', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ message: 'bad' }), { status: 400 })))
    toTokens()
    type(input('Bot token'), 'xoxb-secret-bot')
    type(input('User token'), 'xoxp-secret-user')
    await act(async () => buttonNamed('Save tokens')!.click())
    expect(connect).not.toHaveBeenCalled()
    expect(document.body.querySelector('[role="alert"]')!.textContent).toContain('could not be made from these tokens')
    expect(input('Bot token').value).toBe('')
    expect(input('User token').value).toBe('')
  })

  it('Gmail not connected: no switch, a Connect button and the dashed off-note', () => {
    views.mockReturnValue({ slack: off, gmail: off })
    useDeploymentsModal.getState().open('gmail')
    render(createElement(DeploymentsModal))
    expect(document.body.querySelector('[role="switch"]')).toBeNull()
    expect(connectGmail().textContent).toBe('Connect')
    expect(document.body.querySelector('.dp-offnote')!.textContent).toBe('Connect Gmail to set the intake inbox.')
    expect(buttonNamed('Disconnect')).toBeUndefined()
    expect(document.body.textContent).not.toContain('Intake inbox')
  })

  it('live Slack: the switch is on, the webhook URL with Copy, and all four steps once the URL is added', async () => {
    const writeText = vi.fn(async () => {})
    vi.stubGlobal('navigator', { ...navigator, clipboard: { writeText } })
    views.mockReturnValue({ slack: live, gmail: off })
    webhook.mockReturnValue({ data: 'https://hooks.example.com/slack/conn-1/1', isError: false })
    useDeploymentsModal.getState().open('slack')
    render(createElement(DeploymentsModal))
    expect(switchFor('Slack').getAttribute('aria-checked')).toBe('true')
    expect(document.body.textContent).toContain('3 of 4 done')
    expect(stepTitles()[3]).toEqual(['Add the webhook URL under Events', 'dp-step is-current'])
    expect(document.body.textContent).toContain(
      'Clavia created a webhook URL from your tokens. Add it under Events in your Slack app so Slack can send messages to Clavia.',
    )
    const url = input('Webhook URL')
    expect(url.value).toBe('https://hooks.example.com/slack/conn-1/1')
    expect(url.readOnly).toBe(true)
    expect(document.body.textContent).toContain('In your Slack app, go to Events, turn on events and paste this as the Request URL.')
    expect(document.body.textContent).not.toContain('Every new connection gives a new URL')
    expect(document.body.textContent).not.toContain('Event Subscriptions')
    expect(buttonNamed('Save tokens')).toBeUndefined()
    expect(document.body.textContent).not.toContain('Clavia is live in Slack')
    // Copy writes the URL and reads Copied for a moment, as the design does
    const copy = buttonNamed('Copy Webhook URL')!
    expect(copy.textContent).toBe('Copy')
    await act(async () => copy.click())
    expect(writeText).toHaveBeenCalledWith('https://hooks.example.com/slack/conn-1/1')
    expect(buttonNamed('Copy Webhook URL')!.textContent).toBe('Copied')

    click('I’ve added the URL')
    expect(document.body.textContent).toContain('4 of 4 done')
    expect(document.body.textContent).toContain('Clavia is live in Slack')
    expect(document.body.querySelector('#dp-webhook-url')).toBeNull()
    // Edit opens the request URL again; the tokens step has no Edit
    expect(buttonNamed('Edit: Add your tokens')).toBeUndefined()
    click('Edit: Add the webhook URL under Events')
    expect(input('Webhook URL').value).toBe('https://hooks.example.com/slack/conn-1/1')
  })

  it('turning live Slack off asks first, then marks the record not deployed', async () => {
    views.mockReturnValue({ slack: live, gmail: off })
    useDeploymentsModal.getState().open('slack')
    render(createElement(DeploymentsModal))
    act(() => switchFor('Slack').click())
    const ask = document.body.querySelector('[role="alertdialog"]')!
    expect(ask.textContent).toContain('Turn Clavia off in Slack?')
    expect(ask.textContent).toContain('Clavia stops answering in Slack. The connection is kept and you can turn it back on.')
    expect(pause).not.toHaveBeenCalled()
    await act(async () => buttonNamed('Turn off')!.click())
    expect(pause).toHaveBeenCalledWith(slackRecord)
    expect(resume).not.toHaveBeenCalled()
  })

  it('Slack turned off: the switch is off and turning it on resumes the same record', async () => {
    views.mockReturnValue({ slack: offSlack, gmail: off })
    useDeploymentsModal.getState().open('slack')
    render(createElement(DeploymentsModal))
    expect(switchFor('Slack').getAttribute('aria-checked')).toBe('false')
    // the design: nothing below the head while off
    nothingBelowHead()
    expect(document.body.querySelector('.dp-step')).toBeNull()
    expect(document.body.textContent).not.toContain('Clavia is off in Slack')
    expect(buttonNamed('Save tokens')).toBeUndefined()
    await act(async () => switchFor('Slack').click())
    expect(resume).toHaveBeenCalledWith(offSlack.off)
    expect(connect).not.toHaveBeenCalled()
    expect(document.body.querySelector('[role="alertdialog"]')).toBeNull()
  })

  it('live Gmail shows Connected with Disconnect, and the intake inbox with the connected mailbox', () => {
    views.mockReturnValue({ slack: off, gmail: gmailLive })
    useDeploymentsModal.getState().open('gmail')
    render(createElement(DeploymentsModal))
    expect(document.body.querySelector('[role="switch"]')).toBeNull()
    expect(document.body.querySelector('.dp-connected')!.textContent).toBe('Connected')
    expect(buttonNamed('Connect Gmail')).toBeUndefined()
    expect(document.body.textContent).toContain('Intake inbox')
    expect(document.body.textContent).toContain('legal@example.com')
    expect(document.body.querySelector('.dp-offnote')).toBeNull()
  })

  it('Disconnect on live Gmail asks first, then marks the record not deployed', async () => {
    views.mockReturnValue({ slack: off, gmail: gmailLive })
    useDeploymentsModal.getState().open('gmail')
    render(createElement(DeploymentsModal))
    click('Disconnect')
    expect(document.body.querySelector('[role="alertdialog"]')!.textContent).toContain('Turn Clavia off in Gmail?')
    expect(pause).not.toHaveBeenCalled()
    await act(async () => buttonNamed('Turn off')!.click())
    expect(pause).toHaveBeenCalledWith(gmailLive.deployment)
  })

  it('Gmail turned off: Connect resumes the same record, with no popup', async () => {
    views.mockReturnValue({ slack: off, gmail: offGmail })
    const open = vi.spyOn(window, 'open')
    useDeploymentsModal.getState().open('gmail')
    render(createElement(DeploymentsModal))
    expect(document.body.querySelector('.dp-offnote')!.textContent).toBe('Connect Gmail to set the intake inbox.')
    await act(async () => connectGmail().click())
    expect(resume).toHaveBeenCalledWith(offGmail.off)
    expect(open).not.toHaveBeenCalled()
    expect(connect).not.toHaveBeenCalled()
  })

  it('a paused channel says so, with its switch still on to turn it off', () => {
    views.mockReturnValue({ slack: { deployment: slackRecord, state: 'paused', status: 'PAUSED', loading: false, error: false }, gmail: off })
    useDeploymentsModal.getState().open('slack')
    render(createElement(DeploymentsModal))
    expect(document.body.textContent).toContain('Clavia isn’t answering in Slack.')
    expect(switchFor('Slack').getAttribute('aria-checked')).toBe('true')
    expect(buttonNamed('Save tokens')).toBeUndefined()
    expect(buttonNamed('I’ve added the URL')).toBeUndefined()
  })

  it('the Gmail popup opens in Connect’s click, and closes again when the fresh read finds a live deployment', async () => {
    // the list on screen has not caught up: the fresh read beside the popup finds the live one
    views.mockReturnValue({ slack: off, gmail: off })
    liveFor.mockResolvedValue({ ...slackRecord, channel: 'gmail' })
    const popup = { closed: false, close: vi.fn() } as unknown as Window
    const open = vi.spyOn(window, 'open').mockReturnValue(popup)
    useDeploymentsModal.getState().open('gmail')
    render(createElement(DeploymentsModal))
    await act(async () => connectGmail().click())
    expect(open).toHaveBeenCalledTimes(1)
    expect(liveFor).toHaveBeenCalledWith('gmail')
    expect(popup.close).toHaveBeenCalled()
    expect(document.body.querySelector('[role="alert"]')!.textContent).toBe('Clavia is already deployed to Gmail. Turn it off first.')
  })

  const startGmailConnect = async () => {
    const popup = { closed: false, close: vi.fn() } as unknown as Window
    vi.spyOn(window, 'open').mockReturnValue(popup)
    views.mockReturnValue({ slack: off, gmail: off })
    useDeploymentsModal.getState().open('gmail')
    render(createElement(DeploymentsModal))
    await act(async () => connectGmail().click())
    expect(window.open).toHaveBeenCalledTimes(1)
    expect(document.body.textContent).toContain('Finish connecting in the window that opened.')
    // the waiting line is announced, its spinner is not
    const line = document.body.querySelector('.dp-busy')!
    expect(line.getAttribute('role')).toBe('status')
    expect(line.querySelector('.cv-ring')!.getAttribute('aria-hidden')).toBe('true')
    return popup
  }

  it('while Gmail waits on its popup, Slack’s switch and Save tokens are held', async () => {
    window.localStorage.setItem('clavia.deployments.slack-progress:7', JSON.stringify({ installed: true, created: true, addedFor: null }))
    await startGmailConnect()
    act(() => useDeploymentsModal.getState().open('slack'))
    expect(switchFor('Slack').disabled).toBe(true)
    type(input('Bot token'), 'xoxb-1')
    type(input('User token'), 'xoxp-1')
    expect(buttonNamed('Save tokens')!.disabled).toBe(true)
  })

  it('closing Deployments during the popup step closes the popup and stops listening', async () => {
    const popup = await startGmailConnect()
    act(() => useDeploymentsModal.getState().close())
    expect(popup.close).toHaveBeenCalled()
    expect(document.body.querySelector('[role="dialog"]')).toBeNull()
    // a message from the popup after the close starts nothing
    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', {
          data: { type: 'UAEvent:ConnectionCreated', connection: { id: 'late', name: 'Clavia Gmail' } },
          source: popup as unknown as MessageEventSource,
          origin: window.location.origin,
        }),
      )
    })
    expect(connect).not.toHaveBeenCalled()
    // opened again, nothing is on its way: the switch is free
    act(() => useDeploymentsModal.getState().open('gmail'))
    expect(connectGmail().disabled).toBe(false)
    expect(document.body.textContent).not.toContain('Checking the connection')
  })

  it('a read that failed is never shown as Not connected', () => {
    views.mockReturnValue({ slack: { ...off, error: true }, gmail: { ...off, error: true } })
    useDeploymentsModal.getState().open('slack')
    render(createElement(DeploymentsModal))
    expect(document.body.querySelector('[role="switch"]')).toBeNull()
    expect(buttonNamed('Connect Gmail')).toBeUndefined()
    expect(document.body.textContent).toContain('Couldn’t read the deployments')
  })

  // LB-1227 verify (dec.2026-11-29.slack-not-connected-shows-its-steps)
  describe('Slack with no connection at all', () => {
    beforeEach(() => window.localStorage.clear())

    it('the entry and the panel read Not connected, and the set-up shows without the switch', () => {
      views.mockReturnValue({ slack: off, gmail: off })
      useDeploymentsModal.getState().open('slack')
      render(createElement(DeploymentsModal))
      // the switch was never pressed, and it is not what shows the steps
      expect(switchFor('Slack').getAttribute('aria-checked')).toBe('false')
      expect(slackTab().querySelector('.dp-dot')!.getAttribute('aria-label')).toBe('Not connected')
      expect(document.body.querySelector('.dp-not-connected')!.textContent).toBe('Not connected')
      expect(document.body.textContent).toContain('Set up Slack')
      expect(document.body.textContent).toContain('0 of 4 done')
      expect(stepTitles()).toEqual([
        ['Download the Clavia app', 'dp-step is-current'],
        ['Create an app in your Slack workspace', 'dp-step is-todo'],
        ['Add your tokens', 'dp-step is-todo'],
        ['Add the webhook URL under Events', 'dp-step is-todo'],
      ])
    })

    it('no Connected word and no web address show while Slack has no connection', () => {
      views.mockReturnValue({ slack: off, gmail: off })
      useDeploymentsModal.getState().open('slack')
      render(createElement(DeploymentsModal))
      expect(document.body.querySelector('.dp-connected')).toBeNull()
      expect(document.body.querySelector('.dp-live')).toBeNull()
      expect(document.body.querySelector('#dp-webhook-url')).toBeNull()
      expect(document.body.textContent).not.toContain('Connected')
      expect(document.body.textContent).not.toContain('Clavia is live in Slack')
    })

    it('the steps stay shown whatever the switch is set to', () => {
      window.localStorage.setItem('clavia.deployments.slack-progress:7', JSON.stringify({ installed: true, created: true, addedFor: null }))
      views.mockReturnValue({ slack: off, gmail: off })
      useDeploymentsModal.getState().open('slack')
      render(createElement(DeploymentsModal))
      expect(stepTitles()[2]).toEqual(['Add your tokens', 'dp-step is-current'])
      act(() => switchFor('Slack').click())
      expect(switchFor('Slack').getAttribute('aria-checked')).toBe('false')
      expect(stepTitles()[2]).toEqual(['Add your tokens', 'dp-step is-current'])
      act(() => switchFor('Slack').click())
      expect(switchFor('Slack').getAttribute('aria-checked')).toBe('true')
      expect(stepTitles()[2]).toEqual(['Add your tokens', 'dp-step is-current'])
    })

    it('a record turned off is unchanged: nothing below the head until it is turned back on', () => {
      views.mockReturnValue({ slack: offSlack, gmail: off })
      useDeploymentsModal.getState().open('slack')
      render(createElement(DeploymentsModal))
      expect(switchFor('Slack').getAttribute('aria-checked')).toBe('false')
      expect(document.body.querySelector('.dp-not-connected')).toBeNull()
      expect(document.body.querySelector('.dp-step')).toBeNull()
      nothingBelowHead()
    })
  })
})

describe('the account menu (screen.rail.account-deployments)', () => {
  const openMenu = () => act(() => document.body.querySelector<HTMLButtonElement>('.rail-user')!.click())
  const ways = () => [...document.body.querySelectorAll('.pb-way')].map((w) => w.getAttribute('data-way'))

  it('someone who is not a legal admin has no Deployments row', () => {
    admin.mockReturnValue(false)
    switchOn.mockReturnValue(false)
    views.mockReturnValue({ slack: off, gmail: off })
    render(createElement(RailUser, { name: 'Ann' }))
    openMenu()
    expect(ways()).toEqual(['settings', 'sign-out'])
  })

  it('a legal admin has no Deployments row where the tenant has not turned it on (LB-1048)', () => {
    admin.mockReturnValue(true)
    switchOn.mockReturnValue(false)
    views.mockReturnValue({ slack: off, gmail: off })
    render(createElement(RailUser, { name: 'Omar' }))
    openMenu()
    expect(ways()).toEqual(['settings', 'sign-out'])
  })

  it('someone who is not a legal admin has no Deployments row even where it is turned on', () => {
    admin.mockReturnValue(false)
    switchOn.mockReturnValue(true)
    views.mockReturnValue({ slack: off, gmail: off })
    render(createElement(RailUser, { name: 'Ann' }))
    openMenu()
    expect(ways()).toEqual(['settings', 'sign-out'])
  })

  it('a legal admin has Deployments under Settings, and it opens Deployments', () => {
    admin.mockReturnValue(true)
    switchOn.mockReturnValue(true)
    views.mockReturnValue({ slack: off, gmail: off })
    render(createElement(RailUser, { name: 'Lena' }))
    openMenu()
    expect(ways()).toEqual(['settings', 'deployments', 'sign-out'])
    act(() => document.body.querySelector<HTMLButtonElement>('[data-way="deployments"]')!.click())
    expect(useDeploymentsModal.getState().channel).toBe('slack')
    expect(document.body.querySelector('[role="dialog"][aria-label="Deployments"]')).toBeTruthy()
    expect(switchFor('Slack')).toBeTruthy()
  })
})
