// Ask Clavia about ONE existing request — the other half of the Clavia Intake agent's job,
// which `/assistant` deliberately does not serve (see the note at the top of
// AssistantScreen.tsx). Address: /intake/<RQ-…>/ask
//
// WHY THE QUESTION COMES FIRST, AND THE CHAT SECOND.
//
// `<Copilot chatId>` wants a case id at mount. Creating a case wants a first message. Those
// two facts decide the whole shape of this screen: it asks for the question, creates the
// case with it, and only then mounts the chat.
//
// The alternative was to create the case up front with a synthetic opener ("Tell me about
// RQ-1112") so the chat could mount immediately. That is worse, and not only cosmetically:
// the agent would answer the opener we invented, the person would then have to ask their
// real question as a second message, and the first exchange in every conversation would be
// words nobody typed. Asking first costs one screen and makes the person's own question the
// thing the agent answers.
//
// Once `caseId` is in hand the copilot owns the conversation — further messages go through
// its own composer, down the same path `/assistant` uses, and this screen does nothing more.
// The case keeps `runtimeContext.legalRequestId` for its whole life, so every later turn is
// still scoped to this request.
//
// `:requestId` here is the `RQ-` NUMBER, matching /intake/:requestId, because this is a
// screen a lawyer navigates to from the request page. `useRequest` resolves it to the row,
// and the row's `id` is what the agent needs — never the number.

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { Copilot } from '@unifyapps/app-builder-sdk/copilot'
// The copilot block ships its own stylesheet; without this the chat mounts unstyled. Same
// separate export AssistantScreen imports — see its note.
import '@unifyapps/app-builder-sdk/copilot.css'
import { failureMessage, useRequest, useStartRequestChat } from '@/data'

/** The same agent `/assistant` mounts. Unprefixed is correct — see AssistantScreen. */
const AGENT_ID = 'legal_intake_agent'

/** Every state of this screen is drawn in the same frame, so it does not jump on submit. */
const Frame = ({ children }: { children: ReactNode }) => (
  <div className="flex h-full min-h-0 flex-col">{children}</div>
)

/**
 * The states before a chat exists are one narrow column.
 *
 * Deliberately NOT `.rqb-page` — that class is a 620px card with its own padding and
 * shadow, and pairing it with width/padding utilities means two rules fighting over the
 * same properties with the cascade deciding. The text classes inside are clavia's; only
 * the box is Tailwind's.
 */
const Column = ({ children }: { children: ReactNode }) => (
  <div className="mx-auto w-full max-w-[640px] px-8 py-10">{children}</div>
)

export default function AskAboutRequest() {
  const { requestId } = useParams()
  const { data: found, loading, error: readError } = useRequest(requestId)
  const r = found?.[0]

  // THE URL IS THE STATE, and it has to be, because a copilot case is created BY sending
  // its first message — so anything that re-mounts this screen with a question still in the
  // query string creates a SECOND case, a second billed agent turn, and silently abandons
  // the conversation the person was having.
  //
  // A ref guard does not cover that: it only survives a re-render, not a reload. Measured —
  // with `?q=` left in the URL, one reload created one new case, every time.
  //
  // So the two parameters are a handover and a resume:
  //   ?q=…     a question to ask, from the request page's ask bar. Consumed once.
  //   ?case=…  a conversation that already exists. Reload-safe; this is what the URL holds
  //            for the rest of the visit, so refreshing resumes the thread instead of
  //            starting a new one.
  const [searchParams, setSearchParams] = useSearchParams()
  const handedOver = searchParams.get('q')?.trim() ?? ''
  const resuming = searchParams.get('case')?.trim() ?? ''

  const [question, setQuestion] = useState(handedOver)
  const [caseId, setCaseId] = useState<string | null>(resuming || null)
  const [failed, setFailed] = useState<string | null>(null)
  const { startRequestChat, isPending, isLoadingConfig, isConfigured } = useStartRequestChat()

  /** The one place a case is created, shared by the composer and the `?q=` hand-off. */
  const startWith = useCallback(
    async (text: string, rowId: string) => {
      setFailed(null)
      try {
        // The ROW id, never `request_key`. `runtimeContext.legalRequestId` is matched
        // against the legal_request row, and an `RQ-` number finds nothing — the agent
        // would then answer about no request at all, which reads as a working chat giving
        // wrong answers.
        const id = await startRequestChat({ legalRequestId: rowId, message: text })
        setCaseId(id)
        // Swap the question out of the URL for the conversation, replacing rather than
        // pushing so Back still returns to the request rather than to a spent `?q=`.
        setSearchParams({ case: id }, { replace: true })
      } catch (failure) {
        // The real sentence, not a generic one: `failureMessage` prefers the platform's
        // human-readable payload message over the raw `[UAFetchError] … : [id]` log line.
        // `question` is left alone so a retry does not make them type it again.
        setFailed(
          failureMessage(failure, 'The conversation could not be started. Try asking again.'),
        )
      }
    },
    [startRequestChat, setSearchParams],
  )

  // Starts the handed-over question once. The ref covers a re-render — the config query
  // settling re-renders this before the request is in flight, so `isPending` alone would
  // not hold — and `resuming` covers a reload, since by then the URL names a case instead
  // of a question.
  const sent = useRef(false)
  useEffect(() => {
    if (sent.current || resuming || !handedOver || !r || caseId || isLoadingConfig || !isConfigured)
      return
    sent.current = true
    void startWith(handedOver, r.id)
  }, [handedOver, resuming, r, caseId, isLoadingConfig, isConfigured, startWith])

  // A question handed over from the ask bar goes straight to the chat's own layout: the
  // header the chat will have, the question as the first message, and a pending line until
  // the case exists and the copilot takes over in the same frame. Showing the ask form (or
  // a bare loading line) first made the page flash a different screen before the chat.
  // The form is kept for arriving with no question, and for a start that failed.
  if (handedOver && !resuming && !caseId && !failed && !readError && (loading || r)) {
    return (
      <Frame>
        <div className="flex items-center gap-2 px-6 pt-5">
          <Link className="mx-link" to={`/intake/${r?.request_key ?? requestId ?? ''}`}>
            ← {r?.request_key ?? requestId}
          </Link>
          {r && (
            <>
              <span className="mt-sep">·</span>
              <span className="rqp-from">{r.title ?? 'Untitled request'}</span>
            </>
          )}
        </div>
        <div className="mx-auto flex w-full max-w-[760px] flex-1 flex-col gap-3 px-6 py-8" aria-live="polite">
          <div className="max-w-[80%] self-end rounded-2xl bg-[#F1EFEB] px-4 py-2.5 text-[14px] leading-relaxed text-[#1A1A18]">
            {handedOver}
          </div>
          <p className="rqp-from self-start">
            {!isLoadingConfig && !isConfigured
              ? 'The assistant is not configured on this tenant, so this question cannot be asked yet.'
              : `Clavia is reading ${r?.request_key ?? requestId}…`}
          </p>
        </div>
      </Frame>
    )
  }

  if (loading) {
    return (
      <Frame>
        <Column>
          <p className="pb-empty mx-alt">Loading the request…</p>
        </Column>
      </Frame>
    )
  }
  if (readError) {
    return (
      <Frame>
        <Column>
          <p className="pb-empty mx-alt">
            This request could not be loaded, so there is nothing to ask about yet.
          </p>
        </Column>
      </Frame>
    )
  }
  // A number that resolves to no row: name the number, since that is what they navigated on.
  if (!r) {
    return (
      <Frame>
        <Column>
          <p className="pb-empty mx-alt">
            There is no request numbered “{requestId ?? 'no number'}”.
          </p>
          <Link className="mx-link" to="/intake">
            Back to Intake
          </Link>
        </Column>
      </Frame>
    )
  }

  // The chat, once the case exists. These four props are AssistantScreen's, deliberately
  // unchanged, and each one is load-bearing there for a reason that applies here too:
  //
  //   size="lg"              the wider layout; a question about a request gets the same room
  //   colorScheme="light"    NOT `system`. On a dark-mode machine `system` gives the copilot
  //                          root dark TEXT tokens with no dark BACKGROUND, and Clavia is a
  //                          hard-light app — every agent word comes out white on white,
  //                          contrast 1:1, an apparently empty chat.
  //   allowAttachments={false}   attaching leads the agent to `add_document`, which needs
  //                          the Doc API orbit does not serve (LB-76)
  //   showMessageActions={false} Retry is dead — `retry_response_automation` is empty on
  //                          this tenant's AI_AGENT copilot config
  //
  // If any of those change, change them in both places: a reader who finds them disagreeing
  // has no way to tell which one is deliberate.
  if (caseId) {
    return (
      <Frame>
        <div className="flex items-center gap-2 px-6 pt-5">
          <Link className="mx-link" to={`/intake/${r.request_key}`}>
            ← {r.request_key}
          </Link>
          <span className="mt-sep">·</span>
          <span className="rqp-from">{r.title ?? 'Untitled request'}</span>
        </div>
        {/* The copilot fills its container and `className` keeps AssistantScreen's
            `h-full min-h-0`, so it needs a container that is already the right height —
            `h-full` against the Frame itself would be the WHOLE frame and the breadcrumb
            above would push the composer off the bottom. `flex-1 min-h-0` is what leaves
            the thread room to scroll. */}
        <div className="min-h-0 flex-1">
          <Copilot
            agentId={AGENT_ID}
            // The case we created, carrying `runtimeContext.legalRequestId`. This is the
            // whole point: with it the agent knows which request every turn is about.
            chatId={caseId}
            size="lg"
            colorScheme="light"
            allowAttachments={false}
            showMessageActions={false}
            className="h-full min-h-0"
          />
        </div>
      </Frame>
    )
  }

  const ask = async () => {
    const text = question.trim()
    if (!text || isPending) return
    await startWith(text, r.id)
  }

  return (
    <Frame>
      <Column>
        <Link className="mx-link" to={`/intake/${r.request_key}`}>
          ← {r.request_key}
        </Link>
        <h1 className="rqb-title mt-3">{r.title ?? 'Untitled request'}</h1>
        <p className="rqcv-note">
          Clavia answers from this request — what was asked for, its documents and its
          history. The first thing you ask starts the conversation.
        </p>
        <h2 className="rqv-h mt-6">What would you like to ask about {r.request_key}?</h2>
        <div className="mt-ask">
          <input
            className="mt-ask-in"
            autoFocus
            placeholder={`Ask about ${r.request_key}…`}
            value={question}
            disabled={isPending}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') void ask()
            }}
          />
        </div>
        <div className="flex items-center gap-3">
          <button
            className="pb-btn pb-btn--primary"
            type="button"
            // Disabled while the case is being created, so a second Enter cannot open a
            // second conversation; and while the copilot config is still being read, since
            // until it lands there is no automation to call.
            disabled={isPending || isLoadingConfig || !question.trim()}
            onClick={() => void ask()}
          >
            {isPending ? 'Starting the conversation…' : 'Ask Clavia'}
          </button>
          {isPending && (
            <span className="rqp-from">Opening a conversation about {r.request_key}…</span>
          )}
        </div>
        {/* A tenant with no copilot config cannot chat at all, and the failure is otherwise
            silent — the button would just never work. Say so instead. */}
        {!isConfigured && !isLoadingConfig && (
          <p className="pb-empty mx-alt mt-4">
            The assistant is not configured on this tenant, so a conversation about this
            request cannot be started yet.
          </p>
        )}
        {failed && (
          <p className="pb-empty mx-alt mt-4" role="alert">
            {failed} You can edit the question above and ask again.
          </p>
        )}
      </Column>
    </Frame>
  )
}
