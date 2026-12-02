// A playbook's conversation with the Clavia agent (/chat/pb-ses-<key>), drawn by the platform's
// own copilot — `<CopilotProvider>` and `<CopilotChat>`, the same block New Chat uses — with
// the playbook docked on the right (ThreadScreen opens it in the artifact store).
//
// Nothing of the conversation is drawn here: the turns, thoughts, question cards, follow-ups
// and composer are the copilot's. This file owns only what the copilot cannot know:
//
//   * WHICH CONVERSATION. Opened with `?case=`, that one. Opened bare (from the list, a link,
//     the history rail), this playbook's latest, found by the playbook every message names in
//     its runtime context. Build with AI's chat (/chat/pb-ses-new) starts a new one.
//   * WHAT THE AGENT IS LOOKING AT. `runtimeContext` names the playbook and carries it as it
//     reads now, edits by hand included, so the agent works from it rather than its own last
//     copy. The copilot sends the latest value with each message.
//   * THE BRIEF. Build with AI lands here with its brief in the route's state; it is sent once,
//     as the person, the moment the copilot's composer is on screen.
//   * THE IMPORT. The agent saves what it builds as its own `e_playbook` record, named in its
//     reply's canvas (`previewDetails.canvas.props.pageInputs`). `LB | playbook.import_from_eb`
//     copies that record into ours, found by `source_eb_playbook_id`, so the docked editor
//     shows it. The copilot does not hand its messages out, so when a reply ends the
//     conversation is read back and its newest canvas is what gets imported. An import runs
//     only for a canvas that arrived after this page opened, or one newer than our last save,
//     so a conversation reopened later never writes an older agent copy over edits since.
//
// The copilot is mounted `size="sm"`: the narrow layout with no canvas of its own. `lg` would
// open the platform's playbook viewer on the agent's record beside the chat, a second editor
// next to ours, editing a record that is not the one Legal Brain keeps.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { CopilotChat, CopilotProvider, useCopilotActions, useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import type { CopilotProps } from '@unifyapps/app-builder-sdk/copilot'
import '@unifyapps/app-builder-sdk/copilot.css'
import { CopilotConfigType, useCopilotConfig } from '@unifyapps/app-builder-sdk/hooks/copilot'
import { ENTITY, isLegalAdmin, isOwner, usePlaybook, usePlaybookClauses, usePlaybookVersions, useRefresh, useSavePlaybookChatId, useSignedInUser } from '@/data'
import { useReadConversation } from '@/data/copilotCase'
import type { ComposerExtra } from '@/data/composerAttachments'
import { composerSendParams } from '@/data/modelPick'
import { useRecentCases, useRereadCaseLists, type CaseListTag } from '@/data/chatCase'
import { CLAVIA_AGENT_ID, CLAVIA_COPILOT } from '@/clavia/assistant/agent'
import CopilotDock from '@/clavia/chat/CopilotDock'
import { CONVERSATION_PLACEHOLDER } from '@/clavia/chat/chatStart'
import CaseChatHeader from '@/clavia/chat/CaseChatHeader'
import ClaviaAvatars from '@/clavia/chat/ClaviaAvatars'
import SkippedAnswers from '@/clavia/chat/SkippedAnswers'
import PlaybookCards from '@/clavia/chat/PlaybookCards'
import { useGeneratingChange } from '@/clavia/chat/generatingChange'
import { NEW_PLAYBOOK, chatIdToSave, chatsToTry, greetsOnOpen, pbLatestVersion, pickPlaybookChat, type ReadChat } from '@/clavia/playbooks/playbookChat'
import { GREETING_SLOTS, GreetsContext } from '@/clavia/playbooks/PlaybookChatGreeting'
import ImportAgentPlaybook from '@/clavia/playbooks/ImportAgentPlaybook'
import { toPlaybook } from '@/clavia/playbooks/playbookModel'
import { CURRENT_PLAYBOOK_NOTE, playbookForAgent } from '@/clavia/playbooks/agentPlaybook'
import PageLoader from '@/clavia/shared/PageLoader'
import { useGateHoldsMainArea } from '@/clavia/playbooks/gateMainArea'
import type { ChatCapabilities } from '@/data/chatShare'

/** what a Legal Admin may do in someone else's playbook chat: work in it, never delete, rename or share it (LB-997) */
const ADMIN_IN_PLAYBOOK_CHAT: ChatCapabilities = { canSend: true, canComment: true, canEdit: false, canDelete: false, canShare: false }
import { GUARD_TIMEOUT_MS, useAccessCheckTimedOut, useGiveUpAfter } from '@/clavia/shared/useGiveUpAfter'

/** The conversation a playbook was last worked in, kept per browser and per person so a reopen reads none. Per person
 * because two people on one browser each have their own chat, and one person's would refuse the other (LB-997 rv3.01). */
const caseMemory = (playbookKey: string, userId: unknown) => (userId != null ? `${playbookKey}.${String(userId)}` : playbookKey)
// keep in step with playbookCaseMemory.ts, which forgets a deleted chat here (LB-1171)
const CASE_KEY = (memory: string) => `lb.playbookCase.${memory}`
function knownCase(memory: string) {
  try {
    return localStorage.getItem(CASE_KEY(memory)) ?? undefined
  } catch {
    return undefined
  }
}
function rememberCase(memory: string, caseId: string) {
  try {
    localStorage.setItem(CASE_KEY(memory), caseId)
  } catch {
    // storage blocked: the next open looks it up again
  }
}
function forgetCase(memory: string) {
  try {
    localStorage.removeItem(CASE_KEY(memory))
  } catch {
    // storage blocked: nothing was kept
  }
}

/** The tag a playbook's chat puts on its conversations: none (its copilot sends no `chatSource`).
 *  Keep this in step with the copilot below: if it ever sends a `chatSource`, a reply would
 *  re-read the wrong lists and the rail would stop showing the conversation move up. */
const PLAYBOOK_CHAT_TAG: CaseListTag = { chatSource: undefined }

const real = (chatId: string | undefined) => (chatId && chatId !== 'new' ? chatId : undefined)

/**
 * How long the lookup below may take before it gives up and trusts what is already known
 * directly (`stored`, or this browser's own memory) rather than keep waiting on a list read, a
 * config read or a conversation read that may never settle for this particular viewer (LB-913
 * round 3, found on QA: a Commenter by link on the playbook's own stored chat saw the chat area
 * spin forever). Shorter than `GUARD_TIMEOUT_MS` (`useGiveUpAfter`, used on `stillResolving`
 * below — which chat to open, a choice that may safely fall back to a known-safe default), so
 * this resolves to the right chat FIRST — giving up here still means opening the playbook's real
 * stored chat, not a blank new one. The chat body's own `hiding`, below, is a different guard:
 * an access check, which must FAIL CLOSED and never uses `useGiveUpAfter` (LB-913 round 4).
 */
const LOOKUP_TIMEOUT_MS = 5000

/**
 * This playbook's latest conversation: `undefined` while looking, `null` when it has none.
 * The one the playbook keeps (`chat_id`, obj-lb-playbook.save-chat-id), else the one this
 * browser remembers, each read first so a deleted one is passed over; otherwise the newest few
 * conversations are read for the playbook their runtime context names (the list rows may not
 * carry it), or for the chat that built it (`sourceId`, LB-527: see `pickPlaybookChat`).
 * `stored` is `undefined` until the playbook row has been read, and the look waits for it.
 */
function useLatestCase(playbookKey: string, memory: string, skip: boolean, stored: string | null | undefined, sourceId: string | undefined): string | null | undefined {
  // a playbook's chat is never New Chat's: only the untagged conversations can be it
  const { cases, isLoading } = useRecentCases(20, { newChat: false })
  const readConversation = useReadConversation()
  // a conversation can only be read once the copilot's config names the automation that reads it
  const { isLoading: configLoading } = useCopilotConfig(CopilotConfigType.AIAgent)
  const [found, setFound] = useState<string | null | undefined>(skip ? null : undefined)
  const looked = useRef(skip)
  // unmount only: the list and the copilot config reload while the conversations are read,
  // and dropping the answer on that would leave this looking for ever
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  // The guard that must always resolve: whatever step above is stuck (the list, the config, or
  // a conversation read that never settles), this still gives up in favour of the chat the
  // playbook already has stored — never a blank page that then creates a second, untracked chat.
  useEffect(() => {
    if (skip) return
    const timer = setTimeout(() => {
      if (!alive.current) return
      looked.current = true
      setFound((f) => (f === undefined ? (stored || knownCase(memory) || null) : f))
    }, LOOKUP_TIMEOUT_MS)
    return () => clearTimeout(timer)
  }, [skip, stored, memory])
  useEffect(() => {
    if (looked.current || isLoading || configLoading || stored === undefined) return
    looked.current = true
    const tagged = cases.find((c) => c.additional?.runtimeContext?.playbookId === playbookKey)
    // kept on the playbook, or remembered from the last visit: each read itself, as the cached
    // list can trail a conversation made moments ago, and a deleted one reads back as nothing
    const known = knownCase(memory)
    const first = chatsToTry(stored ?? undefined, known)
    const newest = cases.filter((c) => !first.includes(c.caseId)).slice(0, 12)
    const ids = [...first, ...(tagged ? [] : newest.map((c) => c.caseId))]
    if (tagged && !first.length) return setFound(tagged.caseId)
    void Promise.all(
      ids.map((id) => readConversation(id).then((read): ReadChat => ({ read }), (): ReadChat => ({ failed: true }))),
    ).then((reads) => {
      const chat = pickPlaybookChat(ids, reads, playbookKey, sourceId, first.length)
      if (!alive.current) return
      if (known && !chat) forgetCase(memory)
      // the fallback above may have already resolved this (LOOKUP_TIMEOUT_MS passed before this
      // read did); a late answer here never overwrites it, right or not — the chat is already
      // open, and swapping it under the person mid-read would remount the copilot and drop
      // whatever they are doing in it
      setFound((f) => (f === undefined ? (chat ?? tagged?.caseId ?? null) : f))
    })
  }, [cases, isLoading, configLoading, playbookKey, memory, readConversation, stored, sourceId])
  return found
}

export default function PlaybookAgentThread({ playbookKey }: { playbookKey: string }) {
  const navigate = useNavigate()
  const { pathname, state, key: navKey } = useLocation()
  const [params] = useSearchParams()
  const isNew = playbookKey === NEW_PLAYBOOK
  // Build with AI's brief, or Send to Clavia's, sent once by the copilot below. One already sent
  // (a reload keeps the route's state) is no brief: the page opens the playbook's chat as usual
  // rather than a new empty one. Read once per navigation, never again once it has been sent.
  const unsent = useMemo(() => !wasSent(navKey), [navKey])
  const brief = unsent ? (state as { brief?: string } | null)?.brief : undefined
  // the files, tagged resources and skills the Create Playbook box sent with it
  const briefExtra = unsent ? (state as { extra?: ComposerExtra } | null)?.extra : undefined
  const asked = params.get('case') ?? undefined
  // the playbook's own chat id, read from its row (null once read with none)
  const { playbook: row, loading: rowLoading } = usePlaybook(isNew ? undefined : playbookKey)
  // A Legal Admin is let into the chat kept on every playbook to edit there, without being shared on it
  // (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-23, LB-997): the app grants
  // them sending in it on top of whatever the chat's own sharing gives. The chat stays the owner's (only the owner
  // saves `chat_id`), and the Admin never deletes, renames or shares it. The grant is for that one chat only: any
  // other chat (a `?case=` typed into the address, one this browser remembers) is opened on its own sharing.
  const viewer = useSignedInUser()
  const stored = isNew ? null : rowLoading ? undefined : (row?.chat_id?.trim() || null)
  const adminMayWorkIn = !isNew && !!row && !isOwner(row, viewer.userId) && isLegalAdmin(viewer) ? stored : undefined
  const memory = caseMemory(playbookKey, viewer.userId)
  const latest = useLatestCase(playbookKey, memory, isNew || !!asked || !!brief, stored, row?.source_eb_playbook_id?.trim() || undefined)

  // The conversation the copilot is mounted on. The copilot reads `chatId` once, when it
  // mounts, so another conversation is a fresh mount. The id a new conversation gets is
  // written to the address too, and that must NOT remount it (the reply streaming in would
  // go): `live` is the conversation the mounted copilot is on, and only a `?case=` naming a
  // different one (a link, the history rail) moves it.
  const [mounted, setMounted] = useState(() => asked)
  const live = useRef<string | undefined>(asked)
  useEffect(() => {
    if (asked && asked !== live.current) {
      live.current = asked
      setMounted(asked)
    }
  }, [asked])
  // Shown at once, never a blank page while the lookup runs: the conversation remembered from
  // the last visit, else a new one. The lookup then corrects it, unless a conversation has
  // started here meanwhile (`live`): moving off it would drop the reply streaming in.
  const [found, setFound] = useState<string | null | undefined>(() =>
    isNew || asked || brief ? undefined : knownCase(memory),
  )
  const remembered = useRef(found)
  useEffect(() => {
    if (latest === undefined || live.current) return
    setFound(latest)
  }, [latest])
  // The chat kept on the playbook wins over the one this browser remembers, as the lookup tries it first: once the
  // row names it, a remembered other chat shown meanwhile is swapped for it, unless a new chat has started here.
  useEffect(() => {
    if (!stored || !remembered.current || asked || mounted || found === stored || found !== remembered.current) return
    if (live.current && live.current !== remembered.current) return
    live.current = undefined
    setFound(stored)
  }, [stored, asked, mounted, found])
  const chatId = mounted ?? found ?? undefined
  // Nothing is known here yet (this browser has nothing in `lb.playbookCase`, so `found` is
  // still `undefined`), nothing is already live, and the authoritative lookup for this
  // playbook's actual chat has not answered either. Mounting the copilot on `chatId: undefined`
  // here would show a brand-new, empty chat — and typing into it right away, before the lookup
  // resolves, creates a real, untracked case instead of resuming the one this playbook (or
  // another editor, on another device) already has stored (QA 17 Nov: a second chat appeared on
  // a playbook that already kept a `chat_id`, from a browser with no local memory of it yet).
  // `useGiveUpAfter` keeps this bounded: whatever the lookup is waiting on, a viewer is never
  // left looking at "Opening this chat…" forever (LB-913 round 3, found on QA: a non-owner saw
  // the chat area spin indefinitely).
  const rawStillResolving = chatId === undefined && !live.current && latest === undefined
  const stillResolving = useGiveUpAfter(rawStillResolving)
  // the loader drawn in the conversation's place, while the chat is looked up (LB-1418)
  useGateHoldsMainArea(stillResolving)

  // the conversation the copilot reports it is on: its first message has made it, or it was
  // opened on one. Kept on the playbook once, by its owner, while the playbook keeps none
  // (obj-lb-playbook.save-chat-id), so Edit with chat opens it on any device.
  const [reported, setReported] = useState<string>()
  const onChat = useCallback(
    (id: string) => {
      live.current = id
      setReported(id)
      if (!isNew) rememberCase(memory, id)
      if (params.get('case') !== id) navigate(`${pathname}?case=${id}`, { replace: true, state: null })
    },
    [isNew, memory, params, pathname, navigate],
  )
  const session = useSignedInUser()
  const me = session.userId != null ? String(session.userId) : undefined
  const { saveChatId } = useSavePlaybookChatId()
  const refresh = useRefresh()
  const savedChat = useRef('')
  useEffect(() => {
    if (isNew || rowLoading) return
    const id = chatIdToSave(reported, row, !!row && isOwner(row, me))
    const once = `${playbookKey}|${id}`
    if (!id || savedChat.current === once) return
    savedChat.current = once
    saveChatId({ playbookKey, chatId: id })
      .then(() => refresh(ENTITY.playbook))
      // not shown: the chat itself is fine, and this browser still remembers it
      // (lb.playbookCase); the next open of the chat tries again
      .catch(() => undefined)
  }, [isNew, rowLoading, reported, row, me, playbookKey, saveChatId, refresh])

  if (stillResolving) return <PageLoader label="Opening this chat…" />

  return (
    <GreetsContext.Provider value={greetsOnOpen({ isNew, chatId, brief, latest })}>
      <PlaybookCopilot
        key={chatId ?? 'new'}
        playbookKey={playbookKey}
        chatId={chatId}
        // Build with AI's brief starts a new chat; a comment thread's Send to Clavia lands on the
        // chat already open here (the same route, so this page stays mounted on it) and goes into
        // it — dropped there before, so the button seemed to do nothing (Slack, 20 Nov)
        brief={brief}
        briefExtra={briefExtra}
        briefKey={navKey}
        onChat={onChat}
        grant={adminMayWorkIn && chatId === adminMayWorkIn ? ADMIN_IN_PLAYBOOK_CHAT : undefined}
        onGone={() => {
          if (isNew) return navigate('/playbooks')
          forgetCase(memory)
          navigate(`/playbooks/${playbookKey}`)
        }}
      />
    </GreetsContext.Provider>
  )
}

function PlaybookCopilot({
  playbookKey,
  chatId,
  brief,
  briefExtra,
  briefKey,
  onChat,
  onGone,
  grant,
}: {
  /** a Legal Admin's grant in this playbook's chat (LB-997) */
  grant?: ChatCapabilities
  playbookKey: string
  chatId: string | undefined
  brief: string | undefined
  briefExtra: ComposerExtra | undefined
  /** the navigation that brought the brief: each one is sent once, a second Send to Clavia too */
  briefKey: string
  onChat: (chatId: string) => void
  onGone: () => void
}) {
  const isNew = playbookKey === NEW_PLAYBOOK
  const { playbook } = usePlaybook(isNew ? undefined : playbookKey)
  const { clauses } = usePlaybookClauses(isNew ? undefined : playbookKey)
  const { versions } = usePlaybookVersions(isNew ? undefined : playbookKey)
  // the version the docked playbook's v-tag shows. The reply's card names the agent's own copy's
  // version, which counts the agent's saves, not ours (PB-07: "v1" beside a playbook at v2)
  // no person words: pbLatestVersion reads only the version numbers, never the owner or an author
  const version = playbook ? pbLatestVersion(toPlaybook(playbook, [], versions, () => '')) : undefined
  // An archived playbook takes no change, and this chat is how one is asked for (LB-1359)
  const archived = !isNew && playbook?.status === 'archived'
  const reread = useRereadCaseLists()
  const [canSend, setCanSend] = useState(true)
  const [generating, setGenerating] = useState(false)
  // What the box's place says, when the composer goes: an archived playbook first, else a person
  // the chat lets read but not write (LB-1359). Read here and in this order, so a Commenter on an
  // archived playbook reads the archived line.
  const shut = archived ? ARCHIVED_CHAT : !canSend ? COMMENTER_CHAT : undefined
  // only when a reply starts or ends: the copilot calls this after every render (see generatingChange).
  // A playbook's conversation carries no tag, so only the untagged reads can have moved: the
  // New Chat reads are left alone, and each list is read again once, not once per tag.
  const onGeneratingChange = useGeneratingChange((on) => {
    setGenerating(on)
    if (!on) void reread(PLAYBOOK_CHAT_TAG)
  })
  const host = useRef<HTMLDivElement>(null)
  // what a click on the reply's playbook card does, set by ImportAgentPlaybook
  const openCard = useRef<() => void>(undefined)
  // whether this chat's own turns should stay off screen while its access is still loading, or
  // once it has come back denied and CaseChatHeader's own redirect has not landed yet
  // (chat-thread.r.only-the-starter-may-read-it). FAILS CLOSED: `hiding` is never forced to
  // `false` by a timeout (LB-913 round 4, found by the coordinator's grid — `useGiveUpAfter` used
  // here would have shown a stranger's conversation if the access check ever genuinely hung,
  // undoing PR #774's protection). Once the check has taken too long, the error below shows
  // instead, with Retry; the conversation and composer stay hidden throughout, never revealed on
  // a guess. `retryTick`, bumped by Retry, remounts `CaseChatHeader` (its `key`) for a fresh
  // attempt, and restarts this timeout's own clock (`useAccessCheckTimedOut`'s `resetKey`).
  const [rawHiding, setHiding] = useState(!!chatId)
  const [retryTick, setRetryTick] = useState(0)
  const checkTimedOut = useAccessCheckTimedOut(rawHiding, GUARD_TIMEOUT_MS, retryTick)
  const hiding = rawHiding
  const accessCheckFailed = rawHiding && checkTimedOut
  // the loader, and the page that says the chat could not be checked, are drawn in the
  // conversation's place: on a narrow window they keep the main area (LB-1418)
  useGateHoldsMainArea(hiding)
  const retryAccessCheck = () => {
    setHiding(true)
    setRetryTick((n) => n + 1)
  }

  // A create chat names no playbook: there is none yet; its intent tags the conversation so
  // the history rail can bring it back. Otherwise the playbook, as its records read now — the
  // editor saves what is typed shortly after typing stops.
  const runtimeContext = isNew
    ? { intent: 'create_playbook' }
    : {
        playbookId: playbookKey,
        playbookName: playbook?.name || 'Untitled playbook',
        // no person words: playbookForAgent sends only the name, description and clauses
        ...(playbook
          ? { currentPlaybook: playbookForAgent(toPlaybook(playbook, clauses, [], () => '')), currentPlaybookNote: CURRENT_PLAYBOOK_NOTE }
          : {}),
      }

  return (
    <div className="flex h-full min-h-0 flex-col">
      <CopilotProvider
        agentId={CLAVIA_AGENT_ID}
        chatId={chatId}
        {...CLAVIA_COPILOT}
        size="sm"
        // copy, like and dislike under each reply, as the Word add-in's copilot has them
        // (LB-229); Retry stays off (CLAVIA_COPILOT says why). Dictation is the dock's.
        showMessageActions
        addOns={PLAYBOOK_ADDONS}
        // Edit with chat's empty screen; Build with AI's chat opens on its brief
        slots={isNew ? undefined : GREETING_SLOTS}
        // an existing playbook's chat says Write a message…, like every conversation's box (LB-563)
        placeholder={isNew ? 'Describe the playbook you need…' : CONVERSATION_PLACEHOLDER}
        runtimeContext={runtimeContext}
        className="cv-copilot flex h-full min-h-0 flex-col"
      >
        <CaseChatHeader
          key={retryTick}
          resumeId={chatId}
          grant={grant}
          onCanSend={setCanSend}
          onGone={onGone}
          onHide={setHiding}
          // the header's quick link (LB-1152): Open <the playbook's name>, the same control the
          // main chat's header draws, bringing the playbook back beside the chat at its latest
          // version once it has one. Build with AI's chat names Clavia's playbook, the one the
          // agent has built, and the link brings that in first, as the reply card does
          quickLink={{
            name: isNew ? "Clavia's playbook" : playbook?.name || 'Untitled playbook',
            open: () => openCard.current?.(),
          }}
          // "Outputs and files" (LB-229): the playbook this chat works on, opened beside it; Build
          // with AI's, the one Clavia has built, brought in first
          outputs={[
            {
              label: isNew ? "Clavia's playbook" : `${playbook?.name || 'Untitled playbook'} · Playbook`,
              open: () => openCard.current?.(),
            },
          ]}
        />
        {/* the chat stays hidden while its access is checked: the ring and words in its place (LB-571) */}
        {hiding && !accessCheckFailed && <PageLoader label="Opening this chat…" />}
        <div ref={host} className="cv-copilot-chat relative min-h-0 flex-1" data-can-send={String(canSend)} data-own-composer="true" hidden={hiding}>
          <ClaviaAvatars root={host} />
          <SkippedAnswers root={host} />
          <PlaybookCards root={host} onOpen={() => openCard.current?.()} version={version} />
          <CopilotChat onGeneratingResponseChange={onGeneratingChange} />
        </div>
        {/* the access check took too long: fails CLOSED — never the conversation, never a
            guess — with the one way out being to try the check again (LB-913 round 4) */}
        {accessCheckFailed && (
          <div className="pb-blocked" role="alert">
            <h2 className="pb-blocked-t">{ACCESS_CHECK_FAILED}</h2>
            <p className="pb-blocked-p">Who may read this chat could not be confirmed in time. Nothing is shown until it can be.</p>
            <button className="btn btn--primary" type="button" onClick={retryAccessCheck}>
              Retry
            </button>
          </div>
        )}
        {/* our composer, with the + menu, dictation and the model picker (LB-229); none for a
            person the chat lets read but not write, and none while access is still being
            checked, unknown, or could not be checked (fails closed, same as the body above).
            An archived playbook takes no change, so its chat says so in the box's place and
            offers no message at all (chat-thread.playbook-thread.r.an-archived-playbooks-chat-takes-no-message,
            LB-1359) — the shape the templates' chat already uses. A person the chat lets read but
            not write (a Commenter) is told why in the same place
            (chat-thread.playbook-thread.r.a-commenter-reads-and-cannot-send, the templates
            sibling's words). Both follow the composer they replace, down to the access check
            that hides it (`hidden={!canSend || hiding}` below): while that check is still
            running, or has failed closed, the box's place says nothing rather than claim
            `hiding` on an answer nobody has (fi. code.3). */}
        {shut && !hiding ? (
          <div className="thread-dock lb-copilot-dock">
            <div className="pb-shut" role="status">
              {shut}
            </div>
          </div>
        ) : (
          <CopilotDock placeholder={isNew ? 'Describe the playbook you need…' : CONVERSATION_PLACEHOLDER} hidden={!canSend || hiding} />
        )}
        {/* the brief goes only where there is a box to take it: an archived playbook's chat has
            none (LB-1359), and the copilot's own input panel is only hidden by CSS, so SendOnce
            would still find its textarea and send — the one route the shut box leaves open. A
            person the chat lets read but not write has no box either, so theirs does not go. */}
        {!archived && canSend && brief ? <SendOnce key={briefKey} sentKey={briefKey} text={brief} extra={briefExtra} host={host} /> : null}
        <Report onChat={onChat} />
        <ImportAgentPlaybook playbookKey={playbookKey} mountedOn={chatId} generating={generating} openCard={openCard} />
      </CopilotProvider>
    </div>
  )
}

/** The reply actions: copy, like, dislike. Nothing else the copilot offers. */
/** What the access-check failure above says (LB-913 round 4): fails closed, never a guess —
 *  the exact line the coordinator's grid asked for. */
const ACCESS_CHECK_FAILED = 'This chat could not be checked.'
/** What an archived playbook's chat says in its box's place (LB-1359): the same sentence the
 *  templates' chat uses for an archived template, and the playbook cannot be changed until it is
 *  restored to a draft (obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only). */
const ARCHIVED_CHAT = 'This playbook is archived. Restore it to a draft to change it.'
/** What the chat of a person who may read but not send says in its box's place (LB-1359):
 *  the templates' sibling's words (legal-template.start-editing-with-chat.t.commenter-box). */
const COMMENTER_CHAT = 'You can comment on this playbook but not change it.'

const PLAYBOOK_ADDONS: CopilotProps['addOns'] = {
  responseActions: {
    actions: [
      { enabled: true, id: 'copy', type: 'copy' },
      { enabled: true, id: 'like', type: 'like' },
      { enabled: true, id: 'dislike', type: 'dislike' },
      { enabled: false, id: 'voiceOutput', type: 'voiceOutput' },
      { enabled: false, id: 'citations', type: 'citations' },
      { enabled: false, id: 'exportToDocs', type: 'exportToDocs' },
    ],
    appearance: { justifyContent: 'flex-start' },
  },
}
const SENT_BRIEFS = 'lb.sentBriefs'
/** whether this navigation's brief has gone already (this tab's session; a reload keeps it) */
function wasSent(key: string): boolean {
  try {
    return (JSON.parse(sessionStorage.getItem(SENT_BRIEFS) || '[]') as string[]).includes(key)
  } catch {
    return false
  }
}
function markSent(key: string) {
  try {
    const keys = (JSON.parse(sessionStorage.getItem(SENT_BRIEFS) || '[]') as string[]).filter((k) => k !== key)
    sessionStorage.setItem(SENT_BRIEFS, JSON.stringify([...keys, key].slice(-20)))
  } catch {
    // no storage: a reload may send it again, as before
  }
}

/**
 * Sends the brief once, as the person, the moment the chat can take it.
 * `useCopilotActions().sendMessage` is a silent no-op until `<CopilotChat />` has mounted, and
 * nothing reports that moment; its composer being on screen is the sign (AskAboutRequest's
 * AskOnce waits the same way).
 */
function SendOnce({
  sentKey,
  text,
  extra,
  host,
}: {
  /** the navigation that carried the brief: a reload keeps its state, and must not send it again */
  sentKey: string
  text: string
  extra: ComposerExtra | undefined
  host: React.RefObject<HTMLDivElement | null>
}) {
  const { sendMessage } = useCopilotActions()
  const sent = useRef(wasSent(sentKey))
  useEffect(() => {
    if (sent.current) return
    let tries = 0
    const t = setInterval(() => {
      const ready = !!host.current?.querySelector('textarea, [contenteditable="true"]')
      if (sent.current || !ready) {
        if (++tries > 200) clearInterval(t)
        return
      }
      sent.current = true
      markSent(sentKey)
      clearInterval(t)
      // a message attachment is the copilot's own FileType for a finished upload; skills and tagged
      // resources ride as CopilotDock's send carries them (chat-thread.tag-in-an-ask), and the
      // ticked tools and any model pick ride the same way (LB-1764): this send builds its own
      // message, so without that a Web search or Deep research tick never reached the agent
      const caseParams = composerSendParams(extra).createCaseParams
      sendMessage({
        message: text,
        ...(extra?.attachments?.length ? { attachments: extra.attachments } : {}),
        ...(extra?.skillIds?.length ? { skillIds: extra.skillIds } : {}),
        ...(extra?.mentions?.length ? { referenceMentions: extra.mentions } : {}),
        ...(caseParams ? { createCaseParams: caseParams } : {}),
      } as Parameters<typeof sendMessage>[0])
    }, 30)
    return () => clearInterval(t)
  }, [sentKey, text, extra, host, sendMessage])
  return null
}

/**
 * The conversation's id, once the first message has made one (`new` is not one). Said once per
 * id, never again because `onChat` changed: it changes with the address, and a rail click to
 * another chat would have this copilot, still mounted, say its own chat again and send the
 * address back to it, the next copilot then sending it forward, for ever (LB-624).
 */
function Report({ onChat }: { onChat: (chatId: string) => void }) {
  const { chatId } = useCopilotStatus()
  const id = real(chatId)
  const report = useRef(onChat)
  report.current = onChat
  useEffect(() => {
    if (id) report.current(id)
  }, [id])
  return null
}
