// New Chat: the Clavia agent, through the platform's own copilot. The copilot draws its
// own greeting and ask box above an empty thread, so the home adds nothing around it.
// At /chat/c/<caseId> it is the same chat resumed on that conversation, which is where
// History opens a conversation that is about no playbook.
//
// A Submit with AI conversation reopened from History is a request chat, not a plain one:
// it opens as Submit with AI does, with the request beside it, the button that brings the
// request back, the cost and "Write a message…" (LB-345, LB-350). It is known by the draft
// it built, which carries its id.
//
// A conversation New Chat starts moves to its own address, /chat/c/<caseId>, as soon as its
// first message has made it, on the same copilot. So New Chat, pressed there or anywhere,
// opens an empty chat again instead of leaving the first message on screen (LB-485).
import { Suspense, useCallback, useRef, useState } from 'react'
import { lazyWithReload } from '@/lib/lazyWithReload'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { NEW_CHAT_SOURCE } from '@/clavia/assistant/agent'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { homeChatKey, useNewChat } from '@/clavia/home/newChat'
import PageLoader from '@/clavia/shared/PageLoader'
import { useDraftForChat } from '@/data'
import { caseChatPath } from '@/data/chatCase'

// Lazy for the same reason as /assistant: `<Copilot>` is large, and only this screen
// needs it on first load.
const ClaviaCopilot = lazyWithReload(() => import('@/clavia/assistant/ClaviaCopilot'))
const AssistantScreen = lazyWithReload(() => import('@/clavia/assistant/AssistantScreen'))

export default function HomeScreen() {
  const { caseId } = useParams()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const presses = useNewChat((s) => s.presses)
  // the conversation the copilot mounted at / has started: at its own address it keeps that
  // mount, because a remount would drop the reply streaming in
  const [born, setBorn] = useState<string>()
  // moves on every arrival at / from a conversation, so the copilot there is a fresh one
  const [arrivals, setArrivals] = useState(0)
  const [seen, setSeen] = useState(caseId)
  if (seen !== caseId) {
    setSeen(caseId)
    if (!caseId) setArrivals((n) => n + 1)
    if (caseId !== born) setBorn(undefined)
  }
  const own = !!caseId && caseId === born
  const at = useRef(caseId)
  at.current = caseId
  const onStart = useCallback(
    (id: string) => {
      setBorn(id)
      if (at.current === id) return
      const to = caseChatPath(id)
      // a panel opened from the first reply belongs to the conversation, not to the address it had
      useArtifactStore.setState((s) => (s.open && s.open.route === pathname ? { open: { ...s.open, route: to } } : s))
      navigate(to, { replace: true })
    },
    [navigate, pathname],
  )
  const { data: drafts, loading } = useDraftForChat(own ? undefined : caseId)
  // only the loader until the draft read answers: drawing the plain chat first would flash
  // the wrong header and placeholder, then remount the copilot
  if (caseId && !own && loading) return <PageLoader label="Opening the chat…" />
  if (caseId && !own && drafts?.length) {
    return (
      <Suspense fallback={<PageLoader label="Opening the chat…" />}>
        <AssistantScreen key={caseId} chatId={caseId} />
      </Suspense>
    )
  }
  return (
    <Suspense fallback={<PageLoader label="Opening the chat…" />}>
      {/* keyed by the conversation: the copilot reads `chatId` when it mounts, so another
          conversation, or New Chat after one, is a fresh mount. The one this mount started
          keeps its key and its `chatId` left out, at its own address too. */}
      <ClaviaCopilot
        key={homeChatKey({ caseId, born, fresh: `${presses}.${arrivals}` })}
        chatId={own ? undefined : caseId}
        placeholder="Ask anything, or hand over a piece of work…"
        chatSource={NEW_CHAT_SOURCE}
        header
        onStart={onStart}
      />
    </Suspense>
  )
}
