// Area F — a template flow's chat on screen: it seeds the conversation in the chat store (so History lists it),
// plays each turn the canned engine returns (the working steps one by one, then the reply and one card per
// template), keeps the card that waits, and opens the template beside the chat.
// The engine is api/chat.ts; nothing here decides behaviour.
import { create } from 'zustand'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { templateArtifact } from '@/clavia/artifact/getArtifactState'
import { useChatStore } from '@/clavia/chat/chatStore'
import type { BotMessage, ChatArtifact, Message, Thread, UserMessage } from '@/clavia/chat/types'
import { findTemplate, useTemplateStore } from '@/clavia/data/templateStore'
import type { Template } from '@/clavia/data/templates'
import { TemplateError } from '@/clavia/templates/api/_shared'
import { isTemplateAsk, startDescribing, type ChatFile, type ChatTurn, type TemplateCard } from '@/clavia/templates/api/chat'
import { can, viewerNow } from '@/clavia/templates/who'

/** Every template flow's chat id starts so; ThreadScreen hands these to TemplateChatThread. */
export const TPL_CHAT = 'tpl-chat-'
export const isTemplateChat = (id: string | undefined) => !!id?.startsWith(TPL_CHAT)
export const newTemplateChatId = () => `${TPL_CHAT}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`
/** The chat a template with no conversation opens: linked to the template by its first message. */
export const editChatIdFor = (t: Template) => t.chatId ?? `${TPL_CHAT}edit-${t.id}`

interface TplChatState {
  /** the card waiting in each chat */
  cards: Record<string, TemplateCard | undefined>
  /** a turn is running in the chat */
  busy: Record<string, boolean>
  /** the template a chat works on, beside it */
  beside: Record<string, string | undefined>
}
export const useTplChat = create<TplChatState>(() => ({ cards: {}, busy: {}, beside: {} }))
const setIn = <K extends keyof TplChatState>(key: K, chatId: string, value: TplChatState[K][string]) =>
  useTplChat.setState((s) => ({ [key]: { ...s[key], [chatId]: value } }) as Partial<TplChatState>)

/* ------------------------------------------------------------------ the thread in the chat store */

const patchThread = (chatId: string, fn: (t: Thread) => Thread) => useChatStore.setState((s) => ({ threads: s.threads.map((t) => (t.id === chatId ? fn(t) : t)) }))
const push = (chatId: string, m: Message) => patchThread(chatId, (t) => ({ ...t, messages: [...t.messages, m] }))
const patchLast = (chatId: string, fn: (m: BotMessage) => BotMessage) =>
  patchThread(chatId, (t) => {
    const at = t.messages.length - 1
    const m = t.messages[at]
    if (!m || m.role !== 'bot') return t
    return { ...t, messages: t.messages.map((x, i) => (i === at ? fn(m) : x)) }
  })

/** Seeds a template chat (History lists it). The title is not the ask's words: it becomes the template's name. */
export function seedTemplateChat(chatId: string, title: string, first?: UserMessage) {
  useChatStore.getState().seed({ id: chatId, title, meta: 'now', messages: first ? [first] : [] })
}

/** A template card in a reply (kinds: ChatArtifact 'template'): its name and "Template · <status>". */
export function templateCardOf(t: Template): ChatArtifact {
  const status = t.status === 'published' ? 'Published' : t.status === 'archived' ? 'Archived' : 'Draft'
  return { kind: 'template', name: t.name, sub: `Template · ${status}`, href: `/templates/${t.id}` }
}

/** Opens a template beside the chat (canvas), lighting a paragraph when the turn names one. */
export function openBeside(chatId: string, templateId: string, lit?: string) {
  setIn('beside', chatId, templateId)
  const route = `/chat/${chatId}`
  if (typeof window !== 'undefined' && window.location.pathname !== route) return
  const a = useArtifactStore.getState()
  a.openArtifact(templateArtifact(templateId), { route })
  if (lit) a.setFlash(lit)
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
/** How long each working step shows as running (0 in tests). */
let STEP_MS = 260
export const setStepMs = (ms: number) => void (STEP_MS = ms)

/** Plays one turn: the steps one by one, then the reply, the template cards and the card that waits. */
async function play(chatId: string, turn: ChatTurn) {
  for (const st of turn.steps) {
    patchLast(chatId, (m) => ({ ...m, steps: [...m.steps, { ...st, running: true }] }))
    if (STEP_MS) await wait(STEP_MS)
    patchLast(chatId, (m) => ({ ...m, steps: m.steps.map((x, i) => (i === m.steps.length - 1 ? { ...x, running: false } : x)) }))
  }
  const s = useTemplateStore.getState()
  const cards = turn.made.map((id) => findTemplate(s, id)).filter((t): t is Template => !!t).map(templateCardOf)
  patchLast(chatId, (m) => ({ ...m, text: turn.text || ' ', thinking: false, artifact: cards[0], more: cards.slice(1), suggest: turn.suggest?.length ? turn.suggest : undefined }))
  setIn('cards', chatId, turn.card)
  // the chat takes the name of the first template it made (proof: History lists the chat titled by the template)
  if (cards[0]) patchThread(chatId, (t) => (/^(New template|Upload templates|Extract templates)$/.test(t.title) ? { ...t, title: cards[0]!.name } : t))
  if (turn.open) openBeside(chatId, turn.open, turn.lit)
}

/**
 * A template ask typed as New Chat's first message ("make a template for a mutual NDA") runs Describe: the chat
 * that message starts is a template flow's chat, its first message the person's words with their files as chips,
 * and the template it makes opens beside it (legal-template.start-describing.r.new-chat-and-turn-it-into-a-template-run-the-same-flow).
 * Returns false when it is no template ask, or the person may not describe one: the ordinary chat answers then.
 * CANNED: the real agent reads the ask in New Chat itself; this is the front end's stand-in until it does.
 */
// PM: only New Chat's first message is read for a template ask; later in a conversation the agent answers it
export function describeFromNewChat(text: string, fileNames: string[], go: (route: string) => void): boolean {
  if (!isTemplateAsk(text) || !can('describe', undefined, viewerNow())) return false
  const id = newTemplateChatId()
  const files: ChatFile[] = fileNames.map((name) => ({ name, source: 'computer' }))
  seedTemplateChat(id, 'New template', { role: 'user', text: text.trim(), ...(files.length ? { files: files.map((f) => ({ name: f.name })) } : {}) })
  go(`/chat/${id}`)
  void runTurn(id, async () => (await startDescribing(text.trim(), files, { chatId: id })).turn)
  return true
}

/** Runs one turn of the engine in the chat: a thinking reply, then what it returns, or its refusal in words. */
export async function runTurn(chatId: string, call: () => Promise<ChatTurn>, user?: UserMessage) {
  if (user) {
    push(chatId, user)
    // the person's own message lands first, so the thread follows it down
    if (STEP_MS) await wait(40)
  }
  // a template flow's reply draws the design's steps line (conv.template-drafting.r.working-steps-name-what-and-the-result)
  push(chatId, { role: 'bot', steps: [], text: '', thinking: true, trace: 'template' })
  setIn('busy', chatId, true)
  const before = useTplChat.getState().cards[chatId]
  setIn('cards', chatId, undefined)
  try {
    await play(chatId, await call())
  } catch (e) {
    // a refusal is said in the book's words; nothing changed (e.g. "This template has been deleted.")
    const words = e instanceof TemplateError ? e.message : 'Something went wrong. Nothing was changed. Try again.'
    patchLast(chatId, (m) => ({ ...m, text: words, thinking: false }))
    setIn('cards', chatId, before)
  } finally {
    setIn('busy', chatId, false)
  }
}
