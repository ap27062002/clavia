// Area F — a Templates flow's conversation (Describe, Upload, Extract, Edit with Chat, Rework): the thread as
// every chat draws it (ThreadView), with the card that waits in the composer's place, and the template it works
// on beside it (feat.template-edit-with-chat.scope.open, feat.template-page.scope.beside-the-chat).
//
// The box: a Commenter reads and cannot send; an archived template's box says so and takes nothing
// (legal-template.edit-with-chat-land-the-change.r.an-archived-template-takes-no-change).
import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { CanvasType } from '@/clavia/artifact/types'
import { useChatStore } from '@/clavia/chat/chatStore'
import { ThreadView } from '@/clavia/chat/ThreadScreen'
import { ClaviaQuill } from '@/clavia/Quill'
import { findTemplate, useTemplateStore } from '@/clavia/data/templateStore'
import { answerTemplateCard, sendInTemplateChat, waitingCardOf, type BlanksGroup, type ChatFile, type TemplateCard } from '@/clavia/templates/api/chat'
import BlanksCard from '@/clavia/templates/chat/BlanksCard'
import GroupingCard from '@/clavia/templates/chat/GroupingCard'
import QuestionCard, { answerLines, type CardHandle } from '@/clavia/templates/chat/QuestionCard'
import TemplateAskBox from '@/clavia/templates/chat/TemplateAskBox'
import { TPL_CHAT, TRY_AGAIN, hasFailedTurn, openBeside, retryTurn, runTurn, sayInChat, seedTemplateChat, useTplChat } from '@/clavia/templates/chat/templateChat'
import { useChatRights } from '@/clavia/templates/chat/rights'
import '@/clavia/templates/chat/chat.css'

/** A disabled box in the composer's place, with why. */
const Shut = ({ children }: { children: ReactNode }) => (
  <div className="tc-shut" role="status">
    {children}
  </div>
)

export default function TemplateChatThread({ threadId }: { threadId: string }) {
  const location = useLocation()
  const thread = useChatStore((s) => s.threads.find((t) => t.id === threadId))
  const templates = useTemplateStore((s) => s.templates)
  const busy = useTplChat((s) => !!s.busy[threadId])
  const card: TemplateCard | undefined = useTplChat((s) => s.cards[threadId]) ?? waitingCardOf(threadId)
  const besideOpen = useArtifactStore((s) => (s.open?.artifact.type === CanvasType.Template ? s.open.artifact.props.templateId : undefined))
  const besideKept = useTplChat((s) => s.beside[threadId])
  const cardRef = useRef<CardHandle>(null)

  // the template this chat works on: the one beside it, the one Edit with Chat opened, or the chat's first
  const editOf = threadId.startsWith(`${TPL_CHAT}edit-`) ? threadId.slice(`${TPL_CHAT}edit-`.length) : undefined
  const fromState = (location.state as { beside?: string } | null)?.beside
  const linked = templates.filter((t) => t.chatId === threadId)
  const besideId = besideOpen ?? besideKept ?? fromState ?? editOf ?? linked[0]?.id
  const beside = besideId ? templates.find((t) => t.id === besideId) : undefined
  // who may send here or only read: the server's rights for a template it read, who.ts otherwise (as the page's button)
  const rights = useChatRights(beside && !beside.deleted ? beside : undefined)

  // a template's conversation that was never opened here starts empty, named after the template, with no opening
  // line (feat.template-edit-with-chat.scope.open; proof.tec-a-template-with-no-conversation-gets-an-empty-chat)
  useEffect(() => {
    if (thread) return
    const t = beside && !beside.deleted ? beside : undefined
    if (t) seedTemplateChat(threadId, t.name)
  }, [thread, beside, threadId])

  // the template opens beside its conversation (the Playbook way)
  useLayoutEffect(() => {
    const t = fromState ?? editOf ?? linked[0]?.id
    if (t && findTemplate(useTemplateStore.getState(), t)) openBeside(threadId, t)
    // once, on arrival
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [threadId])

  if (!thread)
    return (
      <div className="view-inner">
        <p className="muted">No conversation here. It may have been deleted.</p>
      </div>
    )

  // a file attached with Add goes with the message, as a chip above it (edit-with-chat-answer-other-asks.r.ask-use-a-files-wording)
  const send = (text: string, files: ChatFile[] = []) => {
    // while Clavia is still working nothing is sent; the words stay in the box (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)
    if (busy) return false
    // Try again after a step that broke runs that work again (chat-turn.r.a-failed-step-offers-try-again)
    if (text === TRY_AGAIN && !files.length && hasFailedTurn(threadId)) return retryTurn(threadId)
    // words typed while the question card is up answer the question on show; "Go with your recommendations" and a
    // file still go to the flow (chat-turn.r.question-card-typing-answers-the-current-question)
    if (card?.type === 'questions' && cardRef.current && !files.length && !/^go with (your|the) recommendations?\.?$/i.test(text.trim())) {
      const reply = cardRef.current.typed(text)
      if (reply) sayInChat(threadId, text, reply)
      return true
    }
    void runTurn(threadId, () => sendInTemplateChat(threadId, text, beside && !beside.deleted ? beside.id : besideId, files), {
      role: 'user',
      text,
      ...(files.length ? { files: files.map((f) => ({ name: f.name })) } : {}),
    })
  }

  // the card rises above the box, as the prototype's question card does (template-new.js tpnPaintQ): the box stays,
  // and what is typed there goes to the card's flow (a typed answer, Skip, Go with your recommendations)
  let above: ReactNode
  let box: ReactNode
  if (card?.type === 'questions')
    above = (
      <QuestionCard
        key={card.questions.map((q) => q.id + q.question).join('|')}
        card={card}
        busy={busy}
        handle={cardRef}
        // the answers go into the thread as the person's message, one line each, "Kind: <answer>"
        // (legal-template.describe-use-the-question-sets.x.questions-one-way-nda's read back)
        onSubmit={(answers) => void runTurn(threadId, () => answerTemplateCard(threadId, { type: 'questions', answers }), { role: 'user', text: answerLines(card, answers) })}
      />
    )
  else if (card?.type === 'grouping')
    above = (
      <GroupingCard
        key={card.title + card.leftOut.length}
        card={card}
        busy={busy}
        onBuild={() => void runTurn(threadId, () => answerTemplateCard(threadId, { type: 'grouping', action: 'build' }), { role: 'user', text: 'Build these' })}
        onBringBack={(file) => void runTurn(threadId, () => answerTemplateCard(threadId, { type: 'grouping', action: 'bring-back', file }), { role: 'user', text: `Use ${file}` })}
      />
    )
  else if (card?.type === 'blanks')
    above = (
      <BlanksCard
        key={card.groups.map((g) => g.id).join('|')}
        groups={card.groups}
        busy={busy}
        onApply={(groups: BlanksGroup[]) => {
          const rows = groups.flatMap((g) => g.rows)
          const on = rows.filter((r) => r.ticked).length
          const off = rows.length - on
          void runTurn(threadId, () => answerTemplateCard(threadId, { type: 'blanks', groups }), { role: 'user', text: `Placeholders: ${on} applied${off ? `, ${off} kept as written` : ''}` })
        }}
      />
    )
  if (beside && !beside.deleted && beside.status === 'archived') box = <Shut>This template is archived. Restore it to a draft to change it.</Shut>
  else if (beside && !beside.deleted && rights.commenter) box = <Shut>You can comment on this template but not change it.</Shut>
  // the template chat's ask box: the words, and Add (+) to attach a file whose wording is used; beside a deleted
  // template it says so and still sends, Clavia answering with no context of it
  // (legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change)
  else box = <TemplateAskBox busy={busy} onSend={send} placeholder={beside?.deleted ? 'This template was deleted.' : undefined} />
  const dock = (
    <>
      {above}
      {box}
    </>
  )

  return (
    <div className="tc-thread">
      {thread.messages.length === 0 && (
        // an empty template chat: the quill and Ask Clavia, no opening line
        <div className="tc-empty" aria-hidden="true">
          <ClaviaQuill tone="paper" className="tc-empty-quill" />
          <div className="tc-empty-t">Ask Clavia</div>
        </div>
      )}
      <ThreadView thread={thread} busy={busy} onAsk={send} onSend={(t) => send(t)} agent={{ generating: busy, onStop: () => {}, dock }} />
    </div>
  )
}
