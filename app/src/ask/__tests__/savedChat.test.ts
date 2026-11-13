// LB-759: the Word pane keeps one chat, for the document it was had in. Apoorva Ankit: "session
// means until the user is working in that document, a reload should not kill the session". Word
// on the web opens the next document in the same browser tab, and session storage belongs to the
// tab, so a single kept chat reopened in the next document and the agent answered about the wrong
// contract.
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import { OLD_WORD_CHAT_KEY, WORD_CHAT_KEY, keepOnlyThisDocumentsChat, readSavedChatId, saveChatId } from '../savedChat'

const TYSON = 'https://cority.sharepoint.com/Shared Documents/QA_Cority_SaaS_MSA_v2.1_Redlines.docx'
const EMPLIFY = 'https://cority.sharepoint.com/Shared Documents/QA_Emplify_SaaS_DPA_BAA_Executed.docx'

/** One browser tab's session storage, shared by every document opened in that tab. */
function fakeTab() {
  const store = new Map<string, string>()
  return {
    store,
    sessionStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
    },
  }
}

/** What the Word pane does when it loads for a document: drop any other document's chat, then read. */
function loadPaneFor(url: string) {
  keepOnlyThisDocumentsChat(WORD_CHAT_KEY, url)
  return readSavedChatId(WORD_CHAT_KEY, url)
}

describe('the Word pane keeps one chat, for the document it was had in (LB-759)', () => {
  let tab: ReturnType<typeof fakeTab>
  const g = globalThis as unknown as { window?: unknown }
  const had = g.window

  beforeEach(() => {
    tab = fakeTab()
    g.window = { sessionStorage: tab.sessionStorage }
    saveChatId(undefined, WORD_CHAT_KEY, '')
  })
  afterEach(() => {
    g.window = had
  })

  it('a reload in the same document keeps its chat', () => {
    saveChatId('chat-tyson', WORD_CHAT_KEY, TYSON)
    expect(loadPaneFor(TYSON)).toBe('chat-tyson')
  })

  it('the next document opened in the same tab starts a new chat', () => {
    saveChatId('chat-tyson', WORD_CHAT_KEY, TYSON)
    expect(loadPaneFor(EMPLIFY)).toBeUndefined()
  })

  it('coming back to the first document after another one starts a new chat too', () => {
    saveChatId('chat-tyson', WORD_CHAT_KEY, TYSON)
    expect(loadPaneFor(EMPLIFY)).toBeUndefined()
    saveChatId('chat-emplify', WORD_CHAT_KEY, EMPLIFY)
    // only one chat is ever kept, the open document's
    expect(tab.store.size).toBe(1)
    expect(loadPaneFor(TYSON)).toBeUndefined()
    // and loading another document drops it
    expect(tab.store.size).toBe(0)
  })

  it('drops the bare id every document shared before LB-759', () => {
    tab.store.set(OLD_WORD_CHAT_KEY, 'chat-from-before')
    expect(loadPaneFor(EMPLIFY)).toBeUndefined()
    expect(tab.store.has(OLD_WORD_CHAT_KEY)).toBe(false)
  })

  it('keeps an unsaved document’s chat in memory only, never in the tab’s storage', () => {
    saveChatId('chat-unsaved', WORD_CHAT_KEY, '')
    expect(tab.store.size).toBe(0)
    // a switch between Playbook and Ask (same page) comes back to it
    expect(readSavedChatId(WORD_CHAT_KEY, '')).toBe('chat-unsaved')
    saveChatId(undefined, WORD_CHAT_KEY, '')
    expect(readSavedChatId(WORD_CHAT_KEY, '')).toBeUndefined()
  })

  it('New Chat forgets the kept chat', () => {
    saveChatId('chat-tyson', WORD_CHAT_KEY, TYSON)
    saveChatId(undefined, WORD_CHAT_KEY, TYSON)
    expect(loadPaneFor(TYSON)).toBeUndefined()
  })

  it('treats the copilot’s "new" as no chat', () => {
    saveChatId('new', WORD_CHAT_KEY, TYSON)
    expect(loadPaneFor(TYSON)).toBeUndefined()
  })

  it('leaves a request document’s side pane as it was: a bare id under its own key', () => {
    saveChatId('chat-doc1', 'request-doc-chat:e_doc1')
    expect(tab.store.get('request-doc-chat:e_doc1')).toBe('chat-doc1')
    expect(readSavedChatId('request-doc-chat:e_doc1')).toBe('chat-doc1')
  })
})
