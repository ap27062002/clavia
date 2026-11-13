// Where an Ask tab keeps its open conversation, so a reload or a tab switch comes back to it.
//
// The Word pane keeps ONE chat, for the document it was had in (LB-759). Apoorva Ankit on the
// ticket: "there should not be chat per document, there should be user sessions" and "session means
// until the user is working in that document, a reload should not kill the session". So the chat is
// kept with the document's url: a reload in that document brings it back, and opening any other
// document (or coming back to this one after another) starts a new chat. Word on the web opens the
// next document in the same browser tab, and session storage belongs to the tab, so before this the
// one kept chat reopened in the next document and the agent answered about the wrong contract.

/** The Word pane's one kept chat: `{ for: <document url>, chat: <chat id> }`. */
export const WORD_CHAT_KEY = 'word-pane-chat'

/** The key every document shared before LB-759, holding a bare chat id. Cleared on load. */
export const OLD_WORD_CHAT_KEY = 'word-pane-chat-id'

/** The copilot reports a chat that has no message yet as `"new"`; that is no chat. */
export function realChatId(chatId: string | undefined): string | undefined {
  return chatId && chatId !== 'new' ? chatId : undefined
}

/**
 * The chat of a document with no url (never saved), held for the life of this pane's page: it
 * survives a switch between Playbook and Ask, and is gone when Word loads the pane again, so it
 * can never be reopened in a different document. A reload of such a document starts a new chat:
 * with no url, it cannot be told apart from another document.
 */
let unsavedChatId: string | undefined

function storage(): Storage | undefined {
  try {
    return window.sessionStorage
  } catch {
    return undefined
  }
}

/** The kept chat, if it was had in this document. */
function readKept(key: string, chatFor: string): string | undefined {
  try {
    const kept = JSON.parse(storage()?.getItem(key) ?? 'null') as { for?: unknown; chat?: unknown } | null
    return kept && kept.for === chatFor && typeof kept.chat === 'string' ? realChatId(kept.chat) : undefined
  } catch {
    return undefined
  }
}

/**
 * The conversation kept under `key`. With `chatFor` (the Word pane): only the chat had in that
 * document, and '' (a document with no url) is the in-memory one. Without it (a request document's
 * side pane, whose key already names the document): the bare id kept there.
 */
export function readSavedChatId(key: string, chatFor?: string): string | undefined {
  if (chatFor === '') return realChatId(unsavedChatId)
  if (chatFor !== undefined) return readKept(key, chatFor)
  try {
    return realChatId(storage()?.getItem(key) || undefined)
  } catch {
    return undefined
  }
}

/** Keeps `chatId` under `key` (for the document `chatFor`, when given), or forgets it. */
export function saveChatId(chatId: string | undefined, key: string, chatFor?: string) {
  if (chatFor === '') {
    unsavedChatId = chatId
    return
  }
  try {
    const store = storage()
    if (!chatId) store?.removeItem(key)
    else store?.setItem(key, chatFor === undefined ? chatId : JSON.stringify({ for: chatFor, chat: chatId }))
  } catch {
    // storage blocked: the chat still works, it just is not restored
  }
}

/**
 * On the Word pane's load: the kept chat stays only if it was had in the document now open (a
 * reload); any other is dropped, so working in another document starts a new session. The key
 * from before LB-759 goes too.
 */
export function keepOnlyThisDocumentsChat(key: string, chatFor: string) {
  saveChatId(undefined, OLD_WORD_CHAT_KEY)
  if (chatFor && readKept(key, chatFor)) return
  saveChatId(undefined, key)
}
