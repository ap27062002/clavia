// Deployments (screen.deployments): where a legal admin puts Clavia into Slack and Gmail. The
// channels down the left and the open one beside it, drawn as the Clavia settings design's
// Deployments view (its sizes, radii and colours live in deployments.css, every class dp-).
//
// Book: legal-intake-settings.connect-slack, legal-intake-settings.connect-gmail-mailbox,
// legal-intake-settings.disconnect-channel. Slack's connection is made on the page from the
// pasted bot and user tokens; Gmail's in the platform's connect popup (Google's sign-in needs
// it). ./channelDeploy.ts does the rest. As the design draws it, Slack's head has a switch (a record
// turned off shows nothing below the head; on shows the steps) and Gmail's head has Connect, or
// Connected with Disconnect. A channel with no connection at all shows Not connected and its set-up
// whatever the switch is (dec.2026-11-29.slack-not-connected-shows-its-steps, LB-1227). Turning off
// marks the record not deployed; turning back on resumes it
// (resumeChannel). Not drawn, as each waits on a PM question:
// the design's "Choose how people reach Clavia" step
// (q.legal-intake-settings-slack-doorways-switchable) and Always CC
// (screen.deployments.gmail-always-cc).
//
// Slack's steps 1, 2 and 4 ("I've installed it", "I've created the app", "I've added the URL") are
// this browser's own progress and nothing is saved for them; step 3 is done once a deployment
// exists. The design's fifth step is not drawn (above), so the progress counts four.
import Ring from '@/clavia/shared/Ring'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import ClaviaConfirm from '@/clavia/shared/ClaviaConfirm'
import { listenForConnection } from '@/clavia/shared/connectPopup'
import { useDeploymentsModal } from '@/clavia/settings/deploymentsStore'
import { useSettingsModal } from '@/clavia/settings/settingsStore'
import { appBase } from '@/lib/appBase'
import { connectUrl } from '@/data/ownConnection'
import { useSignedInUser } from '@/data/signedInUser'
import {
  CHANNEL_KEYS,
  CHANNELS,
  CONNECT_FAILED_TEXT,
  CONNECT_STEP_TEXT,
  ChannelDeployError,
  DEPLOYMENTS_KEY,
  automationStatusKey,
  connectChannel,
  connectionNameKey,
  createTokenConnection,
  deploymentsByChannel,
  disconnectChannel,
  findLiveDeployment,
  platformReason,
  resumeChannel,
  useChannelDeployments,
  useConnectionName,
  useWebhookUrl,
  webhookUrlKey,
  type ChannelDeployment,
  type ChannelKey,
  type ChannelState,
  type ChannelView,
  type ConnectStep,
} from '@/data/channelDeploy'
import './deployments.css'

// "Read the setup guide": the design links no guide yet, so it opens Slack's apps page
export const SLACK_APPS_URL = 'https://api.slack.com/apps'

export const DEPLOY_TEXT = {
  title: 'Deployments',
  close: 'Close deployments',
  blurb: {
    slack: 'Let your team send requests to Clavia from Slack.',
    gmail: 'Clavia picks up intake requests sent to your team inbox in Gmail.',
  },
  switchLabel: (label: string) => `Enable ${label}`,
  connect: 'Connect',
  connectLabel: (label: string) => `Connect ${label}`,
  connectedWord: 'Connected',
  disconnect: 'Disconnect',
  state: { 'not-connected': 'Not connected', off: 'Off', live: 'Connected', paused: 'Paused', failed: 'Failed' } satisfies Record<ChannelState, string>,
  loading: 'Loading…',
  readFailed: 'Couldn’t read the deployments. Close Deployments and open it again.',
  waiting: 'Finish connecting in the window that opened.',
  savingTokens: 'Saving the tokens…',
  turningOn: 'Turning Clavia on…',
  turningOff: 'Turning Clavia off…',
  popupBlocked: 'The connection window was blocked. Allow pop-ups for this site and try again.',
  setUpSlack: 'Set up Slack',
  progress: (done: number, of: number) => `${done} of ${of} done`,
  edit: 'Edit',
  slackLive: 'Clavia is live in Slack',
  step1: {
    title: 'Download the Clavia app',
    desc: 'Install it from Settings › Get App & Extension.',
    open: 'Open Get App & Extension',
    next: 'I’ve installed it',
  },
  step2: {
    title: 'Create an app in your Slack workspace',
    desc: 'Follow the setup guide to create the Clavia app in Slack and install it to your workspace.',
    guide: 'Read the setup guide',
    next: 'I’ve created the app',
  },
  step3: {
    title: 'Add your tokens',
    desc: 'Paste the bot token and user token from the Slack app you created.',
    bot: 'Bot token',
    botHint: 'Starts with xoxb-. Found under OAuth & Permissions in your Slack app.',
    botWrong: 'The bot token should start with xoxb-',
    user: 'User token',
    userHint: 'Starts with xoxp-. Found on the same page.',
    userWrong: 'The user token should start with xoxp-',
    save: 'Save tokens',
  },
  step4: {
    title: 'Add the webhook URL under Events',
    desc: 'Clavia created a webhook URL from your tokens. Add it under Events in your Slack app so Slack can send messages to Clavia.',
    hint: 'In your Slack app, go to Events, turn on events and paste this as the Request URL.',
    next: 'I’ve added the URL',
  },
  gmailOff: 'Connect Gmail to set the intake inbox.',
  inbox: 'Intake inbox',
  inboxSub: 'Requests sent here are picked up by Clavia',
  inboxUnknown: 'The connected mailbox',
  paused: (label: string) => `Clavia isn’t answering in ${label}.`,
  failed: (label: string) => `Clavia couldn’t be turned on in ${label}.`,
  failedReason: (status: string | null | undefined) =>
    status ? `Its automation reports ${status}.` : 'Its automation’s status couldn’t be read.',
  webhookLabel: 'Webhook URL',
  webhookReading: 'Reading the webhook URL…',
  webhookFailed: 'Couldn’t read the webhook URL. Close Deployments and open it again.',
  copy: 'Copy',
  copiedWord: 'Copied',
  copyLabel: 'Copy Webhook URL',
  copyFailed: 'Couldn’t copy. Select the URL and copy it yourself.',
  turnOff: 'Turn off',
  turnOffTitle: (label: string) => `Turn Clavia off in ${label}?`,
  turnOffLead: {
    slack: 'Clavia stops answering in Slack. The connection is kept and you can turn it back on.',
    gmail: 'Clavia stops picking up requests sent to the intake inbox. The connection is kept and you can turn it back on.',
  },
  turnedOff: (label: string) => `Clavia is off in ${label}`,
  turnOffFailed: (label: string) => `Couldn’t turn Clavia off in ${label}. Try again.`,
  turnOnFailed: (label: string) => `Couldn’t turn Clavia back on in ${label}. Try again.`,
  connected: (label: string) => `Clavia is live in ${label}`,
  connectedPaused: (label: string) => `Clavia was deployed to ${label}, but it isn’t answering yet.`,
} as const

/** A failure's words, with the platform's own reason after them when it gave one. */
const withReason = (said: string, error: unknown) => {
  const reason = platformReason(error)
  return reason ? `${said} The platform said: ${reason}` : said
}

const appRoot = () => `${window.location.origin}${appBase()}`


// ─── this browser's Slack progress (steps 1, 2 and 4) ──────────────────────

export const SLACK_PROGRESS_KEY = 'clavia.deployments.slack-progress'
/** the progress is each signed-in person's own, in this browser */
export const slackProgressKey = (userId: string) => `${SLACK_PROGRESS_KEY}:${userId}`
interface SlackProgress {
  /** step 1: the person said they installed the Clavia app */
  installed: boolean
  /** step 2: the person said they created the Slack app */
  created: boolean
  /** step 4: the deployment whose request URL the person said they added */
  addedFor: string | null
}
const NO_PROGRESS: SlackProgress = { installed: false, created: false, addedFor: null }

function readProgress(userId: string | undefined): SlackProgress {
  if (!userId) return NO_PROGRESS
  try {
    const raw = window.localStorage.getItem(slackProgressKey(userId))
    if (!raw) return NO_PROGRESS
    const p = JSON.parse(raw) as Partial<SlackProgress>
    return {
      installed: p.installed === true,
      created: p.created === true,
      addedFor: typeof p.addedFor === 'string' ? p.addedFor : null,
    }
  } catch {
    return NO_PROGRESS
  }
}
function writeProgress(userId: string | undefined, p: SlackProgress) {
  // with no signed-in person yet, the progress lasts while the screen is open
  if (!userId) return
  try {
    window.localStorage.setItem(slackProgressKey(userId), JSON.stringify(p))
  } catch {
    // a private window or blocked storage: the progress lasts while the screen is open
  }
}

// ─── small parts ──────────────────────────────────────────────────────────

const Check = ({ size = 14, width = 2 }: { size?: number; width?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6L9 17l-5-5" />
  </svg>
)
const ChatIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.4A8 8 0 1 1 21 12z" />
  </svg>
)
const MailIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2.5" />
    <path d="M3.5 7l8.5 6 8.5-6" />
  </svg>
)
const OutArrow = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
)
const CopyIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
  </svg>
)
const TILE_ICON: Record<ChannelKey, () => ReactNode> = { slack: ChatIcon, gmail: MailIcon }

// the app's ring (LB-571), decorative: the words beside it are what the status line announces
const Spin = () => <Ring />
const BusyLine = ({ text }: { text: string }) => (
  <div className="dp-busy" role="status" aria-live="polite">
    <Spin />
    <span>{text}</span>
  </div>
)

/** The design's on/off switch in a channel's head: a 32 by 18 track with a 14px knob. */
function Switch({ on, label, disabled, onClick }: { on: boolean; label: string; disabled: boolean; onClick: () => void }) {
  return (
    <button
      className={`dp-switch${on ? ' is-on' : ''}`}
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
    >
      <span className="dp-knob" aria-hidden="true" />
    </button>
  )
}

/** A connect on its way: checking, waiting for Gmail's popup, saving Slack's tokens, then each step of the deploy. */
type BusyStep = 'checking' | 'popup' | 'saving' | ConnectStep
/** the steps the dialog may be closed during: closing cancels them, as nothing has been made yet */
const cancellable = (step: BusyStep) => step === 'checking' || step === 'popup'
const busyText = (step: BusyStep) =>
  step === 'checking'
    ? DEPLOY_TEXT.loading
    : step === 'popup'
      ? DEPLOY_TEXT.waiting
      : step === 'saving'
        ? DEPLOY_TEXT.savingTokens
        : CONNECT_STEP_TEXT[step]
type Busy = { channel: ChannelKey; step: BusyStep }
/** the head's switch on its way: a record turned off, or turned back on */
type Switching = { channel: ChannelKey; to: 'on' | 'off' }

export default function DeploymentsModal() {
  const { channel, open, close } = useDeploymentsModal()
  const views = useChannelDeployments(!!channel)
  const queryClient = useQueryClient()
  const { userId } = useSignedInUser()
  const [busy, setBusy] = useState<Busy | null>(null)
  const [switching, setSwitching] = useState<Switching | null>(null)
  const [errors, setErrors] = useState<Partial<Record<ChannelKey, string>>>({})
  const [asking, setAsking] = useState<ChannelDeployment | null>(null)
  const [progress, setProgress] = useState<SlackProgress>(() => readProgress(userId))
  // another person signed in on this browser reads their own progress
  useEffect(() => setProgress(readProgress(userId)), [userId])
  // Slack with no deployment: the switch shows its steps or hides them; null follows the
  // progress, so steps already begun are shown
  const [slackOpen, setSlackOpen] = useState<boolean | null>(null)
  const [focusSteps, setFocusSteps] = useState(0)

  // one connect at a time; leaving the screen, or closing Deployments, stops listening for the
  // popup and closes it. `run` counts connects, so a connect that was cancelled does nothing more.
  const stopListening = useRef<() => void>(() => {})
  const popupRef = useRef<Window | null>(null)
  const run = useRef(0)
  const cancelConnect = () => {
    run.current++
    stopListening.current()
    stopListening.current = () => {}
    popupRef.current?.close()
    popupRef.current = null
  }
  useEffect(() => () => cancelConnect(), [])
  useEffect(() => {
    if (channel) return
    cancelConnect()
    setBusy(null)
  }, [channel])

  if (!channel) return null

  const setError = (key: ChannelKey, message: string | undefined) => setErrors((e) => ({ ...e, [key]: message }))
  const saveProgress = (p: SlackProgress) => {
    setProgress(p)
    writeProgress(userId, p)
  }

  /** Writes the deployments list in the cache, after any read in flight is cancelled so it cannot
   *  overwrite this; with no list cached yet, the list is read again instead. */
  const writeDeployments = async (update: (old: ChannelDeployment[]) => ChannelDeployment[]) => {
    await queryClient.cancelQueries({ queryKey: DEPLOYMENTS_KEY })
    const old = queryClient.getQueryData<ChannelDeployment[]>(DEPLOYMENTS_KEY)
    if (old === undefined) void queryClient.invalidateQueries({ queryKey: DEPLOYMENTS_KEY })
    else queryClient.setQueryData<ChannelDeployment[]>(DEPLOYMENTS_KEY, update(old))
  }

  const refuseExisting = (key: ChannelKey) => {
    setBusy(null)
    const message = CONNECT_FAILED_TEXT.exists(CHANNELS[key])
    setError(key, message)
    toast.error(message)
    void queryClient.invalidateQueries({ queryKey: DEPLOYMENTS_KEY })
  }
  /** one deployment per channel: the list already read refuses at once */
  const liveInCache = (key: ChannelKey) => {
    const cached = queryClient.getQueryData<ChannelDeployment[]>(DEPLOYMENTS_KEY)
    return !!cached && !!deploymentsByChannel(cached)[key]
  }

  const runConnect = async (key: ChannelKey, connectionId: string, connectionName: string, token: number) => {
    const c = CHANNELS[key]
    popupRef.current = null
    setBusy({ channel: key, step: 'testing' })
    try {
      const done = await connectChannel(key, connectionId, (step) => {
        if (run.current === token) setBusy({ channel: key, step })
      })
      // the search behind the list may not have caught up yet: the record just saved is shown now
      await writeDeployments((old) => [...old.filter((r) => r.id !== done.record.id), done.record])
      queryClient.setQueryData(automationStatusKey(done.record.automationId), done.status)
      if (done.webhookUrl) queryClient.setQueryData(webhookUrlKey(done.record.automationId), done.webhookUrl)
      if (connectionName) queryClient.setQueryData(connectionNameKey(connectionId), connectionName)
      if (done.status === 'DEPLOYED') toast.success(DEPLOY_TEXT.connected(c.label))
      else toast.error(DEPLOY_TEXT.connectedPaused(c.label))
    } catch (e) {
      const message = e instanceof ChannelDeployError ? e.message : DEPLOY_TEXT.failed(c.label)
      setError(key, message)
      toast.error(message)
    } finally {
      if (run.current === token) setBusy(null)
    }
  }

  /** Gmail: the platform's connect popup, which Google's sign-in needs. */
  const connectInPopup = (key: ChannelKey) => {
    const c = CHANNELS[key]
    // a new connect drops the last one, and closes its popup
    cancelConnect()
    const token = run.current
    setError(key, undefined)
    if (liveInCache(key)) {
      refuseExisting(key)
      return
    }
    // the popup opens in the click itself: opened after an await, Safari blocks it
    const popup = window.open(connectUrl(appRoot(), c.appName, { name: c.recordName, authType: c.authType }), '_blank', 'width=800,height=800')
    if (!popup) {
      setBusy(null)
      setError(key, DEPLOY_TEXT.popupBlocked)
      toast.error(DEPLOY_TEXT.popupBlocked)
      return
    }
    popupRef.current = popup
    setBusy({ channel: key, step: 'popup' })
    // a fresh read beside it closes the popup before anything is typed when another tab or
    // admin deployed meanwhile (connectChannel checks once more before deploying)
    void findLiveDeployment(key).then(
      (existing) => {
        if (run.current !== token || !existing) return
        cancelConnect()
        refuseExisting(key)
      },
      () => {
        // unread: connectChannel's own check still stands before any deploy
      },
    )
    // a popup that reads as closed may only have been cut off by Google's sign-in: the channel
    // keeps listening until the next connect, closing Deployments or leaving the screen
    stopListening.current = listenForConnection(
      popup,
      (made) => void runConnect(key, made.id, made.name, token),
      () => setBusy((b) => (b?.channel === key && b.step === 'popup' ? null : b)),
      c.appName,
    )
  }

  /** Slack: the connection is made on the page from the pasted tokens, then deployed. The promise
   *  settles once the connection call has answered, so the form can drop the tokens. */
  const saveSlackTokens = async (botToken: string, userToken: string) => {
    const key: ChannelKey = 'slack'
    cancelConnect()
    const token = run.current
    setError(key, undefined)
    if (liveInCache(key)) {
      refuseExisting(key)
      return
    }
    setBusy({ channel: key, step: 'saving' })
    let made: { id: string; name: string }
    try {
      // a fresh read first, so no connection is made beside a live deployment
      const existing = await findLiveDeployment(key).catch(() => undefined)
      if (run.current !== token) return
      if (existing) {
        refuseExisting(key)
        return
      }
      made = await createTokenConnection(botToken, userToken)
    } catch {
      if (run.current === token) {
        setBusy(null)
        const message = CONNECT_FAILED_TEXT.connection()
        setError(key, message)
        toast.error(message)
      }
      return
    }
    if (run.current !== token) return
    void runConnect(key, made.id, made.name, token)
  }

  const turnOff = async (record: ChannelDeployment) => {
    const c = CHANNELS[record.channel]
    setSwitching({ channel: record.channel, to: 'off' })
    setError(record.channel, undefined)
    try {
      await disconnectChannel(record)
      await writeDeployments((old) =>
        old.map((r) =>
          r.id === record.id ? { ...r, isDeployed: false, updatedAt: Date.now(), properties: { ...r.properties, isDeployed: false } } : r,
        ),
      )
      toast.success(DEPLOY_TEXT.turnedOff(c.label))
    } catch (e) {
      console.warn('[channelDeploy] turning off failed', e)
      const message = withReason(DEPLOY_TEXT.turnOffFailed(c.label), e)
      setError(record.channel, message)
      toast.error(message)
    } finally {
      setSwitching(null)
    }
  }

  const turnOn = async (record: ChannelDeployment) => {
    const c = CHANNELS[record.channel]
    setSwitching({ channel: record.channel, to: 'on' })
    setError(record.channel, undefined)
    try {
      const done = await resumeChannel(record)
      await writeDeployments((old) => [...old.filter((r) => r.id !== done.record.id), done.record])
      queryClient.setQueryData(automationStatusKey(done.record.automationId), done.status)
      if (done.status === 'DEPLOYED') toast.success(DEPLOY_TEXT.connected(c.label))
      else toast.error(DEPLOY_TEXT.connectedPaused(c.label))
    } catch (e) {
      if (!(e instanceof ChannelDeployError)) console.warn('[channelDeploy] turning on failed', e)
      const message = e instanceof ChannelDeployError ? e.message : withReason(DEPLOY_TEXT.turnOnFailed(c.label), e)
      setError(record.channel, message)
      toast.error(message)
      void queryClient.invalidateQueries({ queryKey: DEPLOYMENTS_KEY })
    } finally {
      setSwitching(null)
    }
  }

  const c = CHANNELS[channel]
  const view = views[channel]
  const Icon = TILE_ICON[channel]
  const myBusy = busy?.channel === channel ? busy.step : null
  const mySwitching = switching?.channel === channel ? switching.to : null
  // one connect, turn-on or turn-off at a time, for either channel
  const anyRunning = !!busy || !!switching
  // while a deploy step runs, the dialog stays open; while checking or waiting on the popup, closing cancels
  const holdOpen = (!!busy && !cancellable(busy.step)) || !!switching
  const ready = !view.loading && !view.error
  // Slack with no record: the steps are shown once begun (and while a connect runs, below)
  const slackShown = slackOpen ?? (progress.installed || progress.created)

  // Slack's switch: on while Clavia is deployed, or while the steps of a first set-up are shown;
  // a record turned off is off, and turning it on resumes that record
  const switchOn = !!view.deployment || (!view.off && (slackShown || !!myBusy))
  const onSwitch = () => {
    if (view.deployment) {
      setAsking(view.deployment)
      return
    }
    if (view.off) {
      void turnOn(view.off)
      return
    }
    if (slackShown) setSlackOpen(false)
    else {
      setSlackOpen(true)
      setFocusSteps((n) => n + 1)
    }
  }

  const openGetApp = () => {
    close()
    useSettingsModal.getState().open('get-app')
  }

  let body: ReactNode
  if (view.error) {
    body = (
      <p className="dp-error" role="alert">
        {DEPLOY_TEXT.readFailed}
      </p>
    )
  } else if (view.loading) {
    body = <BusyLine text={DEPLOY_TEXT.loading} />
  } else if (mySwitching) {
    body = <BusyLine text={mySwitching === 'on' ? DEPLOY_TEXT.turningOn : DEPLOY_TEXT.turningOff} />
  } else if (channel === 'slack') {
    // the design: Slack switched off shows nothing below its head. Slack with no connection at all
    // shows its set-up whatever the switch (dec.2026-11-29.slack-not-connected-shows-its-steps, LB-1227)
    const showSetUp = switchOn || view.state === 'not-connected'
    body = !showSetUp ? null : !myBusy && view.deployment && (view.state === 'paused' || view.state === 'failed') ? (
      <StateBanner view={view} label={c.label} />
    ) : (
      <SlackSteps
            view={view}
            progress={progress}
            onProgress={saveProgress}
            busy={myBusy}
            held={anyRunning}
            focus={focusSteps}
            onOpenGetApp={openGetApp}
        onSaveTokens={saveSlackTokens}
      />
    )
  } else if (myBusy) {
    body = <BusyLine text={busyText(myBusy)} />
  } else if (view.deployment) {
    body = (
      <>
        <GmailInbox deployment={view.deployment} />
        {(view.state === 'paused' || view.state === 'failed') && <StateBanner view={view} label={c.label} />}
      </>
    )
  } else {
    body = (
      <div className="dp-offnote">
        <p>{DEPLOY_TEXT.gmailOff}</p>
      </div>
    )
  }

  // Gmail's head: Connect while off (a record turned off is resumed, else the connect popup opens
  // in this click); Connected with Disconnect, which asks first, while it has a deployment
  let headControl: ReactNode = null
  if (!ready) headControl = null
  else if (channel === 'slack') {
    // Slack with no connection reads Not connected here too, beside its switch (LB-1227)
    headControl = (
      <div className="dp-head-acts">
        {view.state === 'not-connected' && <span className="dp-not-connected">{DEPLOY_TEXT.state['not-connected']}</span>}
        <Switch on={switchOn} label={DEPLOY_TEXT.switchLabel(c.label)} disabled={anyRunning} onClick={onSwitch} />
      </div>
    )
  } else if (view.deployment) {
    const record = view.deployment
    headControl = (
      <div className="dp-head-acts">
        <span className="dp-connected">
          <Check />
          {DEPLOY_TEXT.connectedWord}
        </span>
        <button className="dp-btn dp-btn--muted" type="button" disabled={anyRunning} onClick={() => setAsking(record)}>
          {DEPLOY_TEXT.disconnect}
        </button>
      </div>
    )
  } else {
    const turnedOff = view.off
    headControl = (
      <button
        className="dp-btn"
        type="button"
        aria-label={DEPLOY_TEXT.connectLabel(c.label)}
        disabled={anyRunning}
        onClick={() => (turnedOff ? void turnOn(turnedOff) : connectInPopup('gmail'))}
      >
        {DEPLOY_TEXT.connect}
      </button>
    )
  }

  return (
    <>
      <ClaviaDialog label={DEPLOY_TEXT.title} className="dp-dlg" dimClassName="dp-dim" busy={holdOpen} onClose={close}>
        {(fade) => (
          <>
            <aside className="dp-side">
              <p className="dp-side-t">{DEPLOY_TEXT.title}</p>
              <nav className="dp-nav" aria-label="Channels">
                {CHANNEL_KEYS.map((key) => {
                  const v = views[key]
                  const on = key === channel
                  // a channel with no connection at all says so on its entry (LB-1227); a turned-off one does not
                  const word = v.loading || v.error || v.state === 'off' ? '' : DEPLOY_TEXT.state[v.state]
                  return (
                    <button
                      key={key}
                      type="button"
                      // eslint-disable-next-line jsx-a11y/no-autofocus
                      autoFocus={on}
                      className={`dp-tab${on ? ' is-on' : ''}`}
                      aria-current={on ? 'page' : undefined}
                      onClick={() => open(key)}
                    >
                      <span className={`dp-tile dp-tile--${key}`} aria-hidden="true" />
                      <span className="dp-tab-n">{CHANNELS[key].label}</span>
                      {v.loading ? <Ring /> : word && <span className={`dp-dot is-${v.state}`} role="img" title={word} aria-label={word} />}
                    </button>
                  )
                })}
              </nav>
            </aside>
            <section className="dp-main" aria-label={c.label}>
              <button className="dp-x" type="button" aria-label={DEPLOY_TEXT.close} onClick={fade}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
              <div className="dp-col">
                <div className="dp-head">
                  <span className={`dp-tile dp-tile--${channel} dp-tile--lg`} aria-hidden="true">
                    <Icon />
                  </span>
                  <div className="dp-head-t">
                    <h2 className="dp-name">{c.label}</h2>
                    <p className="dp-blurb">{DEPLOY_TEXT.blurb[channel]}</p>
                  </div>
                  {headControl}
                </div>
                {body}
                {errors[channel] && (
                  <p className="dp-error" role="alert">
                    {errors[channel]}
                  </p>
                )}
              </div>
            </section>
          </>
        )}
      </ClaviaDialog>
      {asking && (
        <ClaviaConfirm
          title={DEPLOY_TEXT.turnOffTitle(CHANNELS[asking.channel].label)}
          lead={DEPLOY_TEXT.turnOffLead[asking.channel]}
          action={DEPLOY_TEXT.turnOff}
          tone="danger"
          disabled={!!switching}
          onConfirm={() => void turnOff(asking)}
          onClose={() => setAsking(null)}
        />
      )}
    </>
  )
}

/** A deployment that is not answering: paused, or failed with its automation's status. */
const StateBanner = ({ view, label }: { view: ChannelView; label: string }) => (
  <div className={`dp-banner is-${view.state}`} role="status">
    <span>
      <b>{view.state === 'paused' ? DEPLOY_TEXT.paused(label) : DEPLOY_TEXT.failed(label)}</b>
      {view.state === 'failed' && ` ${DEPLOY_TEXT.failedReason(view.status)}`}
    </span>
  </div>
)

// ─── Slack: the design's stepper ──────────────────────────────────────────

type StepKind = 'done' | 'current' | 'todo'
type StepNo = 1 | 2 | 3 | 4

function Step({
  n,
  kind,
  title,
  desc,
  onEdit,
  children,
}: {
  n: number
  kind: StepKind
  title: string
  desc: ReactNode
  onEdit?: () => void
  children?: ReactNode
}) {
  return (
    <li className={`dp-step is-${kind}`} aria-current={kind === 'current' ? 'step' : undefined}>
      <div className="dp-step-rail">
        <span className="dp-step-c" aria-hidden="true">
          {kind === 'done' ? <Check size={12} width={2.2} /> : n}
        </span>
      </div>
      <div className="dp-step-b">
        <div className="dp-step-h">
          <span className="dp-step-t">
            {title}
            {kind === 'done' && <span className="dp-sr"> (done)</span>}
          </span>
          {kind === 'done' && onEdit && (
            <button className="dp-edit" type="button" aria-label={`${DEPLOY_TEXT.edit}: ${title}`} onClick={onEdit}>
              {DEPLOY_TEXT.edit}
            </button>
          )}
        </div>
        <span className="dp-step-d">{desc}</span>
        {kind === 'current' && children}
      </div>
    </li>
  )
}

function SlackSteps({
  view,
  progress,
  onProgress,
  busy,
  held,
  focus,
  onOpenGetApp,
  onSaveTokens,
}: {
  view: ChannelView
  progress: SlackProgress
  onProgress: (p: SlackProgress) => void
  busy: BusyStep | null
  /** a connect, turn-on or turn-off is on its way: Save tokens waits */
  held: boolean
  /** counts the switch turning the steps on: each one moves the focus to the current step */
  focus: number
  onOpenGetApp: () => void
  onSaveTokens: (botToken: string, userToken: string) => Promise<void>
}) {
  // a done step opened again with Edit (step 1, 2 or 4); null follows the progress
  const [reopened, setReopened] = useState<1 | 2 | 4 | null>(null)
  const listRef = useRef<HTMLOListElement>(null)
  useEffect(() => {
    if (!focus) return
    const step = listRef.current?.querySelector('.dp-step.is-current')
    step?.querySelector<HTMLElement>('button:not([disabled]), input, a[href]')?.focus()
  }, [focus])
  const save = (p: SlackProgress) => {
    onProgress(p)
    setReopened(null)
  }

  // a deployment, on or turned off, means the tokens were added
  const record = view.deployment ?? view.off
  const installed = !!record || progress.installed
  const created = !!record || progress.created
  const tokens = !!record
  const added = !!record && progress.addedFor === record.id
  const doneCount = Number(installed) + Number(created) + Number(tokens) + Number(added)

  let current: StepNo | null = !installed ? 1 : !created ? 2 : !tokens ? 3 : !added ? 4 : null
  if (busy) current = 3
  else if (reopened) current = reopened
  const kind = (n: StepNo, done: boolean): StepKind => (current === n ? 'current' : done ? 'done' : 'todo')

  return (
    <div className="dp-steps-wrap">
      <div className="dp-steps-h">
        <span className="dp-steps-t">{DEPLOY_TEXT.setUpSlack}</span>
        <span className="dp-progress">{DEPLOY_TEXT.progress(doneCount, 4)}</span>
      </div>
      {doneCount === 4 && view.state === 'live' && (
        <div className="dp-live" role="status">
          <Check />
          {DEPLOY_TEXT.slackLive}
        </div>
      )}
      <ol className="dp-steps" ref={listRef}>
        <Step n={1} kind={kind(1, installed)} title={DEPLOY_TEXT.step1.title} desc={DEPLOY_TEXT.step1.desc} onEdit={() => setReopened(1)}>
          <div className="dp-acts">
            <button className="dp-btn" type="button" onClick={onOpenGetApp}>
              {DEPLOY_TEXT.step1.open}
            </button>
            <button className="dp-primary" type="button" onClick={() => save({ ...progress, installed: true })}>
              {DEPLOY_TEXT.step1.next}
            </button>
          </div>
        </Step>
        <Step n={2} kind={kind(2, created)} title={DEPLOY_TEXT.step2.title} desc={DEPLOY_TEXT.step2.desc} onEdit={() => setReopened(2)}>
          <div className="dp-acts">
            <a className="dp-btn" href={SLACK_APPS_URL} target="_blank" rel="noreferrer">
              {DEPLOY_TEXT.step2.guide}
              <OutArrow />
            </a>
            <button className="dp-primary" type="button" onClick={() => save({ ...progress, installed: true, created: true })}>
              {DEPLOY_TEXT.step2.next}
            </button>
          </div>
        </Step>
        <Step n={3} kind={kind(3, tokens)} title={DEPLOY_TEXT.step3.title} desc={DEPLOY_TEXT.step3.desc}>
          {busy ? (
            <div className="dp-acts">
              <BusyLine text={busyText(busy)} />
            </div>
          ) : (
            <TokenForm held={held} onSave={onSaveTokens} />
          )}
        </Step>
        <Step n={4} kind={kind(4, added)} title={DEPLOY_TEXT.step4.title} desc={DEPLOY_TEXT.step4.desc} onEdit={() => setReopened(4)}>
          {record && <RequestUrl deployment={record} onAdded={() => save({ installed: true, created: true, addedFor: record.id })} />}
        </Step>
      </ol>
    </div>
  )
}

/** Step 3: the bot and user tokens. They live only in this form's state, and are dropped once the
 *  connection call has answered, made or not. */
function TokenForm({ held, onSave }: { held: boolean; onSave: (botToken: string, userToken: string) => Promise<void> }) {
  const [bot, setBot] = useState('')
  const [user, setUser] = useState('')
  const [tried, setTried] = useState(false)
  const [sending, setSending] = useState(false)
  const b = bot.trim()
  const u = user.trim()
  // each box is checked on its own: two wrong tokens show two messages, each under its own box
  const botWrong = !!b && !b.startsWith('xoxb-')
  const userWrong = !!u && !u.startsWith('xoxp-')
  const wrong = botWrong || userWrong
  const filled = !!b && !!u
  const save = async () => {
    if (wrong) {
      setTried(true)
      return
    }
    setSending(true)
    try {
      await onSave(b, u)
    } finally {
      setBot('')
      setUser('')
      setTried(false)
      setSending(false)
    }
  }
  const field = (id: string, label: string, value: string, set: (v: string) => void, placeholder: string, hint: string, error: string) => {
    const bad = tried && !!error
    return (
      <div className="dp-field">
        <label className="dp-label" htmlFor={id}>
          {label}
        </label>
        <input
          id={id}
          className="dp-input dp-input--plain"
          type="password"
          autoComplete="off"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          placeholder={placeholder}
          value={value}
          aria-invalid={bad || undefined}
          aria-describedby={bad ? `${id}-hint ${id}-error` : `${id}-hint`}
          onChange={(e) => {
            set(e.target.value)
            setTried(false)
          }}
        />
        <span className="dp-hint" id={`${id}-hint`}>
          {hint}
        </span>
        {bad && (
          <p className="dp-error" role="alert" id={`${id}-error`}>
            {error}
          </p>
        )}
      </div>
    )
  }
  return (
    <form
      className="dp-tokens"
      autoComplete="off"
      onSubmit={(e) => {
        e.preventDefault()
        if (filled && !held && !sending) void save()
      }}
    >
      {field('dp-bot-token', DEPLOY_TEXT.step3.bot, bot, setBot, 'xoxb-…', DEPLOY_TEXT.step3.botHint, botWrong ? DEPLOY_TEXT.step3.botWrong : '')}
      {field('dp-user-token', DEPLOY_TEXT.step3.user, user, setUser, 'xoxp-…', DEPLOY_TEXT.step3.userHint, userWrong ? DEPLOY_TEXT.step3.userWrong : '')}
      <div className="dp-acts dp-acts--tight">
        <button className="dp-primary" type="submit" disabled={!filled || held || sending}>
          {DEPLOY_TEXT.step3.save}
        </button>
      </div>
    </form>
  )
}

/** Step 4: the deployment's webhook URL, with the design's Copy (it reads Copied for a moment). */
function RequestUrl({ deployment, onAdded }: { deployment: ChannelDeployment; onAdded: () => void }) {
  const webhook = useWebhookUrl(deployment)
  const [copied, setCopied] = useState(false)
  const copiedTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(copiedTimer.current), [])
  const copy = async (url: string) => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      clearTimeout(copiedTimer.current)
      copiedTimer.current = setTimeout(() => setCopied(false), 1600)
    } catch {
      toast.error(DEPLOY_TEXT.copyFailed)
    }
  }
  return (
    <div className="dp-stepx">
      <div className="dp-field">
        <label className="dp-label" htmlFor="dp-webhook-url">
          {DEPLOY_TEXT.webhookLabel}
        </label>
        {webhook.data ? (
          <div className="dp-url">
            <input id="dp-webhook-url" className="dp-input dp-input--url" type="text" readOnly value={webhook.data} onFocus={(e) => e.currentTarget.select()} />
            <button className="dp-btn dp-btn--copy" type="button" aria-label={DEPLOY_TEXT.copyLabel} onClick={() => void copy(webhook.data)}>
              <CopyIcon />
              {copied ? DEPLOY_TEXT.copiedWord : DEPLOY_TEXT.copy}
            </button>
          </div>
        ) : webhook.isError ? (
          <p className="dp-error" role="alert">
            {DEPLOY_TEXT.webhookFailed}
          </p>
        ) : (
          <BusyLine text={DEPLOY_TEXT.webhookReading} />
        )}
        <span className="dp-hint">{DEPLOY_TEXT.step4.hint}</span>
      </div>
      <div className="dp-acts dp-acts--tight">
        <button className="dp-primary" type="button" onClick={onAdded}>
          {DEPLOY_TEXT.step4.next}
        </button>
      </div>
    </div>
  )
}

// ─── Gmail: the design's mail panel ───────────────────────────────────────

function GmailInbox({ deployment }: { deployment: ChannelDeployment }) {
  const name = useConnectionName(deployment.connectionId)
  return (
    <div className="dp-mail">
      <div className="dp-mail-row">
        <div className="dp-mail-t">
          <span className="dp-mail-n">{DEPLOY_TEXT.inbox}</span>
          <span className="dp-mail-s">{DEPLOY_TEXT.inboxSub}</span>
        </div>
        <span className="dp-chip-val" title={name.data || undefined}>
          {name.isLoading ? <Ring label={DEPLOY_TEXT.loading} /> : name.data || DEPLOY_TEXT.inboxUnknown}
        </span>
      </div>
    </div>
  )
}
