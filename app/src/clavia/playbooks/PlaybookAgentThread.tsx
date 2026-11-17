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
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { CopilotChat, CopilotProvider, useCopilotActions, useCopilotStatus } from '@unifyapps/app-builder-sdk/copilot'
import type { CopilotProps } from '@unifyapps/app-builder-sdk/copilot'
import '@unifyapps/app-builder-sdk/copilot.css'
import { CopilotConfigType, useCopilotConfig } from '@unifyapps/app-builder-sdk/hooks/copilot'
import { ENTITY, isOwner, usePlaybook, usePlaybookClauses, usePlaybookVersions, useRefresh, useSavePlaybookChatId, useSignedInUser } from '@/data'
import { useReadConversation } from '@/data/copilotCase'
import type { ComposerExtra } from '@/data/composerAttachments'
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

/** The conversation a playbook was last worked in, kept per browser so a reopen reads none. */
const CASE_KEY = (playbookKey: string) => `lb.playbookCase.${playbookKey}`
function knownCase(playbookKey: string) {
  try {
    return localStorage.getItem(CASE_KEY(playbookKey)) ?? undefined
  } catch {
    return undefined
  }
}
function rememberCase(playbookKey: string, caseId: string) {
  try {
    localStorage.setItem(CASE_KEY(playbookKey), caseId)
  } catch {
    // storage blocked: the next open looks it up again
  }
}
function forgetCase(playbookKey: string) {
  try {
    localStorage.removeItem(CASE_KEY(playbookKey))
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
 * This playbook's latest conversation: `undefined` while looking, `null` when it has none.
 * The one the playbook keeps (`chat_id`, obj-lb-playbook.save-chat-id), else the one this
 * browser remembers, each read first so a deleted one is passed over; otherwise the newest few
 * conversations are read for the playbook their runtime context names (the list rows may not
 * carry it), or for the chat that built it (`sourceId`, LB-527: see `pickPlaybookChat`).
 * `stored` is `undefined` until the playbook row has been read, and the look waits for it.
 */
function useLatestCase(playbookKey: string, skip: boolean, stored: string | null | undefined, sourceId: string | undefined): string | null | undefined {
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
  useEffect(() => {
    if (looked.current || isLoading || configLoading || stored === undefined) return
    looked.current = true
    const tagged = cases.find((c) => c.additional?.runtimeContext?.playbookId === playbookKey)
    // kept on the playbook, or remembered from the last visit: each read itself, as the cached
    // list can trail a conversation made moments ago, and a deleted one reads back as nothing
    const known = knownCase(playbookKey)
    const first = chatsToTry(stored ?? undefined, known)
    const newest = cases.filter((c) => !first.includes(c.caseId)).slice(0, 12)
    const ids = [...first, ...(tagged ? [] : newest.map((c) => c.caseId))]
    if (tagged && !first.length) return setFound(tagged.caseId)
    void Promise.all(
      ids.map((id) => readConversation(id).then((read): ReadChat => ({ read }), (): ReadChat => ({ failed: true }))),
    ).then((reads) => {
      const chat = pickPlaybookChat(ids, reads, playbookKey, sourceId, first.length)
      if (!alive.current) return
      if (chat) return setFound(chat)
      if (known) forgetCase(playbookKey)
      setFound(tagged?.caseId ?? null)
    })
  }, [cases, isLoading, configLoading, playbookKey, readConversation, stored, sourceId])
  return found
}

export default function PlaybookAgentThread({ playbookKey }: { playbookKey: string }) {
  const navigate = useNavigate()
  const { pathname, state } = useLocation()
  const [params] = useSearchParams()
  const isNew = playbookKey === NEW_PLAYBOOK
  // Build with AI's brief, sent once by the copilot below
  const brief = (state as { brief?: string } | null)?.brief
  // the files the Create Playbook box sent with it
  const briefFiles = (state as { extra?: ComposerExtra } | null)?.extra?.attachments
  const asked = params.get('case') ?? undefined
  // the playbook's own chat id, read from its row (null once read with none)
  const { playbook: row, loading: rowLoading } = usePlaybook(isNew ? undefined : playbookKey)
  const stored = isNew ? null : rowLoading ? undefined : (row?.chat_id?.trim() || null)
  const latest = useLatestCase(playbookKey, isNew || !!asked || !!brief, stored, row?.source_eb_playbook_id?.trim() || undefined)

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
    isNew || asked || brief ? undefined : knownCase(playbookKey),
  )
  useEffect(() => {
    if (latest === undefined || live.current) return
    setFound(latest)
  }, [latest])
  const chatId = mounted ?? found ?? undefined

  // the conversation the copilot reports it is on: its first message has made it, or it was
  // opened on one. Kept on the playbook once, by its owner, while the playbook keeps none
  // (obj-lb-playbook.save-chat-id), so Edit with chat opens it on any device.
  const [reported, setReported] = useState<string>()
  const onChat = useCallback(
    (id: string) => {
      live.current = id
      setReported(id)
      if (!isNew) rememberCase(playbookKey, id)
      if (params.get('case') !== id) navigate(`${pathname}?case=${id}`, { replace: true, state: null })
    },
    [isNew, playbookKey, params, pathname, navigate],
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

  return (
    <GreetsContext.Provider value={greetsOnOpen({ isNew, chatId, brief, latest })}>
      <PlaybookCopilot
        key={chatId ?? 'new'}
        playbookKey={playbookKey}
        chatId={chatId}
        brief={chatId ? undefined : brief}
        briefFiles={chatId ? undefined : briefFiles}
        onChat={onChat}
        onGone={() => {
          if (isNew) return navigate('/playbooks')
          forgetCase(playbookKey)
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
  briefFiles,
  onChat,
  onGone,
}: {
  playbookKey: string
  chatId: string | undefined
  brief: string | undefined
  briefFiles: ComposerExtra['attachments']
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
  const reread = useRereadCaseLists()
  const [canSend, setCanSend] = useState(true)
  const [generating, setGenerating] = useState(false)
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
  // (chat-thread.r.only-the-starter-may-read-it)
  const [hiding, setHiding] = useState(!!chatId)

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
          onCanSend={setCanSend}
          onGone={onGone}
          onHide={setHiding}
          // "Outputs and files" (LB-229): the playbook this chat works on, opened beside it; Build
          // with AI's, the one Clavia has built, brought in first
          outputs={[
            {
              label: isNew ? "Clavia's playbook" : `${playbook?.name || 'Untitled playbook'} · Playbook`,
              open: () => openCard.current?.(),
            },
          ]}
        />
        <div ref={host} className="cv-copilot-chat relative min-h-0 flex-1" data-can-send={String(canSend)} data-own-composer="true" hidden={hiding}>
          <ClaviaAvatars root={host} />
          <SkippedAnswers root={host} />
          <PlaybookCards root={host} onOpen={() => openCard.current?.()} version={version} />
          <CopilotChat onGeneratingResponseChange={onGeneratingChange} />
        </div>
        {/* our composer, with the + menu, dictation and the model picker (LB-229); none for a
            person the chat lets read but not write */}
        <CopilotDock placeholder={isNew ? 'Describe the playbook you need…' : CONVERSATION_PLACEHOLDER} hidden={!canSend} />
        {brief ? <SendOnce text={brief} files={briefFiles} host={host} /> : null}
        <Report onChat={onChat} />
        <ImportAgentPlaybook playbookKey={playbookKey} mountedOn={chatId} generating={generating} openCard={openCard} />
      </CopilotProvider>
    </div>
  )
}

/** The reply actions: copy, like, dislike. Nothing else the copilot offers. */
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
/**
 * Sends the brief once, as the person, the moment the chat can take it.
 * `useCopilotActions().sendMessage` is a silent no-op until `<CopilotChat />` has mounted, and
 * nothing reports that moment; its composer being on screen is the sign (AskAboutRequest's
 * AskOnce waits the same way).
 */
function SendOnce({
  text,
  files,
  host,
}: {
  text: string
  files: ComposerExtra['attachments']
  host: React.RefObject<HTMLDivElement | null>
}) {
  const { sendMessage } = useCopilotActions()
  const sent = useRef(false)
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
      clearInterval(t)
      // a message attachment is the copilot's own FileType for a finished upload
      sendMessage({ message: text, ...(files?.length ? { attachments: files } : {}) })
    }, 30)
    return () => clearInterval(t)
  }, [text, files, host, sendMessage])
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
