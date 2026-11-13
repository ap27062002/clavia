// Brings the agent's own playbook (its `e_playbook` record, named in a reply's canvas) into
// ours with `LB | playbook.import_from_eb`, when a reply ends or its playbook card is clicked.
// A playbook's chat mounts it on that playbook. A chat that has none yet mounts it on
// NEW_PLAYBOOK: Build with AI's chat, and New Chat, where a playbook asked for in plain words
// would otherwise stay the agent's copy only, in the copilot's own canvas, never in
// Playbooks and with no Publish (LB-633). There the import makes the playbook and the chat
// moves onto that playbook's chat, the same conversation, with the playbook docked beside it.
import { useCallback, useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useCopilotActions, useCopilotStatus, type CopilotActions } from '@unifyapps/app-builder-sdk/copilot'
import { CopilotConfigType, useCopilotConfig } from '@unifyapps/app-builder-sdk/hooks/copilot'
import { ENTITY, failureMessage, isOwner, useAllPlaybooks, useEditPlaybook, useImportPlaybooksFromEb, usePlaybook, usePlaybookEdit, useRefresh, useSavePlaybookChatId, useSignedInUser } from '@/data'
import { useReadConversation } from '@/data/copilotCase'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { playbookArtifact, playbookIncomingArtifact } from '@/clavia/artifact/getArtifactState'
import { CanvasType } from '@/clavia/artifact/types'
import { NEW_PLAYBOOK, pbThreadId } from '@/clavia/playbooks/playbookChat'
import { livePlaybookEditor } from '@/clavia/playbooks/livePlaybookEditor'
import { agentPlaybookOf, descriptionToKeep, lastAsk } from '@/clavia/playbooks/agentPlaybook'

const real = (chatId: string | undefined) => (chatId && chatId !== 'new' ? chatId : undefined)
/**
 * The copilot's own canvas, open on a playbook: the image in its HEADER is the platform's
 * playbook image. Only the header: a canvas that merely lists playbooks keeps its own. Should
 * the copilot ever draw its canvas otherwise, nothing matches, and the canvas shows as it
 * always did; nothing is hidden that is not closed (clavia.css uses the same selector).
 */
const COPILOT_PLAYBOOK_CANVAS = '.copilot-canvas-floating-wrapper > div > div > .border-b img[src*="/enterprise-search/playbook-artifact"]'
/**
 * The copilot canvas's own close button: an icon button in its header whose glyph is an X of
 * this path. Clicking it is what a person's click does, so the canvas closes the copilot's own
 * way. Used where the SDK action closeCanvas is missing (a build without our SDK patch, such as
 * the platform's publish).
 */
const CANVAS_CLOSE_GLYPH = 'M20 4 4 20M4 4l16 16'

/** Closes the copilot's canvas on a playbook by its own X; false when there is none to click. */
function clickCanvasClose(root: HTMLElement | null | undefined): boolean {
  const canvas = root?.querySelector(COPILOT_PLAYBOOK_CANVAS)?.closest('.copilot-canvas-floating-wrapper')
  const button = canvas
    ? [...canvas.querySelectorAll<HTMLButtonElement>('button')].find((b) => b.querySelector(`svg path[d="${CANVAS_CLOSE_GLYPH}"]`))
    : undefined
  if (!button) return false
  button.click()
  return true
}

const sigOf = (a: ReturnType<typeof agentPlaybookOf>) => (a ? `${a.entityId}:${a.at}` : '')

/**
 * Brings the agent's playbook into ours when a reply ends, and refreshes the docked editor.
 * Build with AI's chat has no playbook of ours yet: the import makes one and the chat moves
 * onto it, which docks it beside the conversation.
 */
export default function ImportAgentPlaybook({
  playbookKey,
  mountedOn,
  generating,
  openCard,
  onReply: wanted = 'move',
  root,
}: {
  playbookKey: string
  /** the conversation the copilot was mounted on, known before the copilot reports it */
  mountedOn: string | undefined
  generating: boolean
  openCard: React.MutableRefObject<(() => void) | undefined>
  /**
   * A chat with no playbook of its own (NEW_PLAYBOOK) only: what a reply that ends with the
   * agent's playbook does once it is ours (LB-633).
   * - `move`: the conversation moves onto that playbook's chat (Build with AI's chat).
   * - `dock`: the playbook docks beside this chat, which stays where it is (New Chat), so
   *   nothing remounts; a later change asked for here, newer than our last save, updates it.
   * - `toast`: the chat stays beside its request, and a toast offers the playbook (a chat about
   *   a request); a click on the playbook card moves onto the playbook's chat.
   */
  onReply?: 'move' | 'dock' | 'toast'
  /**
   * The chat's own box, where the copilot draws its canvas. Given, the copilot's canvas on the
   * agent's playbook is closed the moment it opens, never left as the place to work on it; in
   * New Chat our playbook's frame stands in its place until the import lands (LB-633).
   */
  root?: React.RefObject<HTMLElement | null>
}) {
  const isNew = playbookKey === NEW_PLAYBOOK
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const openArtifact = useArtifactStore((s) => s.openArtifact)
  const { chatId: status } = useCopilotStatus()
  // Closes the copilot's own canvas on the agent's copy (LB-633). closeCanvas is the SDK patch's
  // (patches/@unifyapps%2Fapp-builder-sdk@0.10.3.patch); a build without the patch (the
  // platform's publish) has none, and the canvas's own X is clicked instead (clickCanvasClose).
  // Should neither be there, the canvas shows as it always did, and New Chat moves onto the
  // playbook's chat as Build with AI's does, rather than dock beside a canvas it cannot close.
  const { closeCanvas } = useCopilotActions() as Omit<CopilotActions, 'closeCanvas'> & { closeCanvas?: () => void }
  const cannotClose = useRef(false)
  const closeNow = useCallback(() => {
    if (closeCanvas) {
      closeCanvas()
      return true
    }
    return clickCanvasClose(root?.current)
  }, [closeCanvas, root])
  const onReply = wanted
  // the chat has moved onto the playbook's chat: the playbook docks there, over the stand-in
  const moved = useRef(false)
  /** takes the stand-in away when no playbook of ours is coming to replace it */
  const dropIncoming = useCallback(() => {
    if (moved.current) return
    const { open, close } = useArtifactStore.getState()
    if (open?.artifact.type === CanvasType.PlaybookIncoming) close()
  }, [])
  const chatId = real(status) ?? real(mountedOn)
  const { playbook, reread } = usePlaybook(isNew ? undefined : playbookKey)
  const { playbooks: allPlaybooks, loading: playbooksLoading } = useAllPlaybooks()
  const refresh = useRefresh()
  // only the link to the agent's playbook is still written straight onto the row: the edit
  // automation has no op for it (source_eb_playbook_id)
  const editPlaybook = useEditPlaybook(isNew ? undefined : playbookKey)
  const { edit } = usePlaybookEdit()
  const { importFromEb } = useImportPlaybooksFromEb()
  const readConversation = useReadConversation()

  // the canvas standing when this page opened: one different from it arrived since
  const opened = useRef<string | null>(null)
  const done = useRef('')
  const latest = useRef({ playbook, allPlaybooks })
  latest.current = { playbook, allPlaybooks }

  const into = useCallback(
    (key: string) => {
      moved.current = true
      navigate(`/chat/${pbThreadId(key)}${chatId ? `?case=${chatId}` : ''}`, { replace: true })
    },
    [navigate, chatId],
  )

  // The chat a playbook docked here was built in is kept on the playbook, as the playbook's own
  // chat keeps it (obj-lb-playbook.save-chat-id), so its Edit with chat opens this conversation
  // again. The owner's only, and only while the playbook keeps none; once per playbook here.
  const session = useSignedInUser()
  const me = session.userId != null ? String(session.userId) : undefined
  const { saveChatId } = useSavePlaybookChatId()
  const keptFor = useRef(new Set<string>())
  const keepChat = useCallback(
    (key: string) => {
      if (!chatId || keptFor.current.has(key)) return
      const row = latest.current.allPlaybooks.find((p) => p.playbook_key === key)
      // a playbook just made is not read yet: the import made it for whoever is signed in
      if (row && (row.chat_id?.trim() || !isOwner(row, me))) return
      keptFor.current.add(key)
      saveChatId({ playbookKey: key, chatId })
        .then(() => refresh(ENTITY.playbook))
        // not shown: the playbook is fine; the next dock or reopen tries again
        .catch(() => keptFor.current.delete(key))
    },
    [chatId, me, saveChatId, refresh],
  )

  // the playbook beside this chat, which stays where it is: no remount, no reload (LB-633)
  const dock = useCallback(
    (key: string) => {
      closeNow()
      openArtifact(playbookArtifact(key), { route: window.location.pathname })
      keepChat(key)
    },
    [closeNow, openArtifact, keepChat],
  )

  const bringIn = useCallback(
    async (agent: NonNullable<ReturnType<typeof agentPlaybookOf>>, ask = '', mode: 'move' | 'dock' | 'toast' = 'move') => {
      const once = sigOf(agent)
      if (done.current === once) return
      const { playbook: pb, allPlaybooks: all } = latest.current
      const askedHere = opened.current !== null && once !== opened.current
      if (isNew) {
        // a playbook already made from this record (a create chat reopened, a second reply)
        // is followed, never imported again over edits since
        const made = all.find((p) => p.source_eb_playbook_id === agent.entityId)
        done.current = once
        if (made && mode === 'move') return into(made.playbook_key)
        // a chat that stays where it is brings a later change of the agent's in too, but only
        // one asked for here and newer than our last save, never over edits made since
        if (made && !(askedHere && agent.at > (made.updated_at ?? 0))) return mode === 'dock' ? dock(made.playbook_key) : undefined
        // the sheet's edits go first, so the import's read of the row holds them
        if (made) await livePlaybookEditor(made.playbook_key)?.flush()
      } else {
        if (!pb) return
        // asked for since this page opened, or built while nobody was watching and newer
        // than our last save, so it never goes over edits made after it
        if (!askedHere && !(agent.at > (pb.updated_at ?? 0))) return
        done.current = once
      }
      try {
        // the sheet's edits go first, so the row read again below holds them
        const editor = isNew ? null : livePlaybookEditor(playbookKey)
        if (editor) await editor.flush()
        const draft = editor?.get()
        // the description before the turn: the import writes the agent's own over it (PB-01)
        const before = isNew ? undefined : (draft?.description ?? pb?.description)
        if (!isNew && pb && pb.source_eb_playbook_id !== agent.entityId) {
          // only the link to the agent's playbook is this write's own; the rest is the row
          // as stored now (obj-lb-playbook.r.a-write-changes-only-what-was-edited)
          await editPlaybook({ source_eb_playbook_id: agent.entityId })
        }
        const result = await importFromEb({ artifactIds: [agent.artifactId] })
        const landed = result?.imported?.[0]
        if (!landed) {
          toast(`Clavia's playbook could not be brought in${result?.skipped?.[0]?.reason ? ` (${result.skipped[0].reason.replace(/_/g, ' ')})` : ''}.`)
          return
        }
        if (!isNew && landed.playbook_key === playbookKey) {
          // the description as the import left it, read again; only the description is written
          const fresh = await reread()
          const keep = fresh ? descriptionToKeep(before, fresh.description, ask) : null
          if (keep != null) await edit({ playbook_key: playbookKey, op: 'set_description', description: keep })
        }
        await refresh(ENTITY.playbook, ENTITY.playbookClause, ENTITY.playbookVersion)
        // tagged elsewhere already, or a new playbook: follow the playbook the import wrote into.
        // Otherwise show it again beside the chat, closed since or never docked (LB-218)
        if (landed.playbook_key !== playbookKey) {
          if (mode === 'move' || (mode === 'dock' && cannotClose.current)) into(landed.playbook_key)
          else if (mode === 'dock') dock(landed.playbook_key)
          else {
            closeNow()
            toast(`${landed.name || "Clavia's playbook"} is ${landed.updated ? 'updated' : 'saved'} in Playbooks.`, { action: { label: 'Open', onClick: () => into(landed.playbook_key) } })
          }
        } else openArtifact(playbookArtifact(playbookKey), { route: pathname })
      } catch (e) {
        // not retried on the next refresh: the next canvas the agent sends is
        toast(failureMessage(e, "Clavia's playbook could not be brought in."))
      }
    },
    [isNew, playbookKey, into, dock, editPlaybook, edit, importFromEb, refresh, openArtifact, pathname, reread, closeNow],
  )

  // A click on the reply's playbook card (LB-217): this chat's playbook, beside the chat. A
  // create chat follows the playbook the agent built, brought in first if it is not yet ours.
  openCard.current = () => {
    if (!isNew) return openArtifact(playbookArtifact(playbookKey), { route: pathname })
    // one at a time: a second click before the first import lands would import it again
    if (!chatId || opening.current) return
    opening.current = true
    void readConversation(chatId)
      .then((got) => {
        const agent = got ? agentPlaybookOf(got.messages) : undefined
        if (!agent) return toast("Clavia's playbook is not saved yet. Try again in a moment.")
        const made = latest.current.allPlaybooks.find((p) => p.source_eb_playbook_id === agent.entityId)
        if (made) return onReply === 'dock' ? dock(made.playbook_key) : into(made.playbook_key)
        done.current = ''
        return bringIn(agent, '', onReply === 'dock' ? 'dock' : 'move')
      })
      .catch(() => toast("Clavia's playbook could not be opened."))
      .finally(() => {
        opening.current = false
      })
  }

  // the canvas standing when this page opened. Read once the copilot's config can read a
  // conversation, and again when a reply starts if that read did not land (the reply's own
  // canvas is not written yet then). Left unknown, nothing counts as asked for here.
  const { isLoading: configLoading } = useCopilotConfig(CopilotConfigType.AIAgent)
  const reading = useRef(false)
  const noteOpened = useCallback(
    (thenBringIn: boolean) => {
      if (opened.current !== null || reading.current) return
      if (!chatId) {
        opened.current = ''
        return
      }
      reading.current = true
      void readConversation(chatId)
        .then((got) => {
          if (!got) return
          const agent = agentPlaybookOf(got.messages)
          opened.current = sigOf(agent)
          // built while nobody was watching: brought in only when newer than our last save
          if (thenBringIn && agent && !isNew) void bringIn(agent, lastAsk(got.messages))
          if (thenBringIn && agent && isNew && onReply !== 'toast') setOpenedAgent(agent.entityId)
        })
        .catch(() => {})
        .finally(() => {
          reading.current = false
        })
    },
    [chatId, isNew, onReply, readConversation, bringIn],
  )
  // a create chat reopened (the history rail, a link): on to the playbook it already made, so
  // that playbook docks beside it; one not yet ours waits for a click on its card
  const [openedAgent, setOpenedAgent] = useState<string>()
  useEffect(() => {
    if (!isNew || !openedAgent) return
    const made = allPlaybooks.find((p) => p.source_eb_playbook_id === openedAgent)
    if (made) (onReply === 'dock' ? dock : into)(made.playbook_key)
  }, [isNew, openedAgent, allPlaybooks, into, dock, onReply])
  useEffect(() => {
    if (configLoading || (!isNew && !playbook) || (isNew && playbooksLoading)) return
    noteOpened(true)
  }, [configLoading, isNew, playbook, playbooksLoading, noteOpened])

  // when a reply ends: what the agent wrote, read back and brought in. The read-back outlives
  // re-renders (an import changes the callbacks), so it reads the latest through refs and
  // stops only when this chat goes.
  const was = useRef(false)
  const opening = useRef(false)
  // the chat and playbook on screen: a read-back started for another one stops
  const here = useRef('')
  here.current = `${chatId}|${playbookKey}`
  const now = useRef({ bringIn, readConversation, onReply })
  now.current = { bringIn, readConversation, onReply }
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  useEffect(() => {
    const started = !was.current && generating
    const ended = was.current && !generating
    was.current = generating
    if (started) noteOpened(false)
    if (!ended) return
    if (!isNew) void refresh(ENTITY.playbook, ENTITY.playbookClause, ENTITY.playbookVersion)
    if (!chatId) return
    // The reply's canvas can be written a moment after the reply ends: read until the
    // conversation is done and its newest canvas is not the one already here, a few times,
    // then bring in what is there (LB-218: a v2 read too early came back as v1 and was dropped)
    const mine = `${chatId}|${playbookKey}`
    const readBack = (tries: number) => {
      void now.current
        .readConversation(chatId)
        .then((got) => {
          if (!alive.current || here.current !== mine) return
          const agent = got ? agentPlaybookOf(got.messages) : undefined
          // still writing: worth the full wait. The same canvas as before is most often a reply
          // with none of its own (text only), so it is looked at once more, not four times
          const writing = !got || got.generating
          const same = !agent || sigOf(agent) === opened.current || sigOf(agent) === done.current
          if ((writing && tries < 4) || (same && tries < 1)) {
            setTimeout(() => readBack(tries + 1), 1200 * (tries + 1))
            return
          }
          if (!agent) return dropIncoming()
          void now.current.bringIn(agent, got ? lastAsk(got.messages) : '', now.current.onReply).finally(dropIncoming)
        })
        .catch(dropIncoming)
    }
    readBack(0)
  }, [generating, chatId, isNew, playbookKey, refresh, noteOpened, dropIncoming])

  // The copilot opens its own canvas on the agent's playbook as the reply streams in, long
  // before the reply ends and the import can run. It is closed as it opens (clavia.css hides it
  // until then, so it never flashes); in a chat that moves onto the playbook, our playbook's
  // frame stands in its place meanwhile, and in a chat about a request the request stays.
  const closing = useRef({ closeNow, onReply })
  closing.current = { closeNow, onReply }
  useEffect(() => {
    const el = root?.current
    if (!el) return
    // clavia.css keeps the canvas from being drawn while this closes it
    el.dataset.lbCloseCanvas = ''
    let seen = false
    let frame = 0
    const look = () => {
      frame = 0
      const open = !!el.querySelector(COPILOT_PLAYBOOK_CANVAS)
      if (open && !seen) {
        if (!closing.current.closeNow()) {
          // nothing closes it: it shows as it always did, and New Chat moves rather than docks
          cannotClose.current = true
          delete el.dataset.lbCloseCanvas
          seen = open
          return
        }
        if (isNew && closing.current.onReply === 'dock' && useArtifactStore.getState().open?.artifact.type !== CanvasType.Playbook) openArtifact(playbookIncomingArtifact(), { route: window.location.pathname })
      }
      seen = open
    }
    // once a frame at most, however many tokens a streaming reply writes in it (as PlaybookCards)
    const watch = new MutationObserver(() => {
      if (!frame) frame = requestAnimationFrame(look)
    })
    watch.observe(el, { childList: true, subtree: true })
    look()
    return () => {
      watch.disconnect()
      cancelAnimationFrame(frame)
      delete el.dataset.lbCloseCanvas
    }
  }, [root, isNew, openArtifact])

  return null
}
