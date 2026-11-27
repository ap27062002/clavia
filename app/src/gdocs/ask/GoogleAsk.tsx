// The Ask Clavia tab of the Google Docs sidebar (LB-1077): the Word pane's Ask screen, the same
// copilot on the same agent, on the open Google Doc. As on a request document, the agent reads the
// document and proposes edits through the document tools this tab hands its copilot while it is
// open (./googleAskAccess.ts); Apply on a proposal's card goes through the Google host, which
// writes a Google suggestion in the person's name. It never changes the document itself.

import { useEffect, useState } from 'react'
import { LoaderCircle } from 'lucide-react'

import type { AskPlace } from '@/ask/AskScreen'
import { allCards } from '@/ask/clauseCard/cardStore'
import { keepOnlyThisDocumentsChat } from '@/ask/savedChat'
import { useDocumentHost } from '@/documentHost/context'
import { startClientTools } from '@/documentHost/web/clientTools'
import { lazyWithReload } from '@/lib/lazyWithReload'

import type { DocsTransport } from '../bridge/transport'
import { INLINE } from '../engine/apply'
import { GOOGLE_ASK_TOOLS, googleAskDocAccess } from './googleAskAccess'
import googleDocsPrompt from './googleDocsPrompt.txt?raw'
import { googleTurnContext } from './googleTurnContext'

// lazy: the copilot brings the platform's block runtime (see App.tsx)
const AskScreen = lazyWithReload(() => import('@/ask/AskScreen'))

/** The sidebar's chats: one tag, as the Word pane's 'EXTENSION', so the history drawer lists them. */
export const GOOGLE_CHAT_SOURCE = 'GOOGLE_DOCS'
/** Where the sidebar keeps its open chat for a reload or a tab switch. */
export const GOOGLE_CHAT_KEY = 'gdocs-pane-chat'

const today = () => {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${pad(d.getDate())}-${pad(d.getMonth() + 1)}-${String(d.getFullYear())}`
}

/**
 * The prompt as the agent gets it: its source notes (`<!-- ... -->`, which say which Word section
 * each part came from) taken out, and the blank lines they leave folded.
 */
export function googleDocsPromptText(): string {
  return googleDocsPrompt
    .replace(/<!--[\s\S]*?-->\n?/g, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

/** The context a new chat on this Google Doc starts with. */
export function googleDocsContext(title: string): string {
  // one pass, and replacer functions, so a title holding "$&" or "{{today}}" is taken as it is
  const values: Record<string, string> = { title: title.replace(/"/g, "'"), today: today() }
  return googleDocsPromptText().replace(/\{\{(title|today)\}\}/g, (_, key: string) => values[key])
}

/**
 * The sidebar's place for the Google Doc at `url`: as the Word pane's, one kept chat, for the
 * document it was had in, so a reload keeps it and another document starts a new one.
 */
export function googlePlace(doc: { url: string; title: string }): AskPlace {
  return {
    chatSource: GOOGLE_CHAT_SOURCE,
    chatIdKey: GOOGLE_CHAT_KEY,
    chatFor: doc.url,
    context: () => googleDocsContext(doc.title),
  }
}

/** The open Google Doc's address and name, read once; '' when the sidebar has no document. */
function useGooglePlace(docs: DocsTransport | undefined): AskPlace | null {
  const [place, setPlace] = useState<AskPlace | null>(null)
  useEffect(() => {
    let live = true
    const settle = (doc: { url: string; title: string }) => {
      if (!live) return
      keepOnlyThisDocumentsChat(GOOGLE_CHAT_KEY, doc.url)
      setPlace(googlePlace(doc))
    }
    if (!docs) settle({ url: '', title: 'Google Doc' })
    else {
      docs.get(INLINE).then(
        (document) =>
          settle({
            url: document.documentId ? `https://docs.google.com/document/d/${document.documentId}/edit` : '',
            title: document.title || 'Google Doc',
          }),
        () => settle({ url: '', title: 'Google Doc' }),
      )
    }
    return () => {
      live = false
    }
  }, [docs])
  return place
}

export default function GoogleAsk({ transport }: { transport: DocsTransport | undefined }) {
  const host = useDocumentHost()
  // the document tools, for this tab's copilot only, while the tab is open, and word.js's context
  // channel: the private blocks each turn carries (<doc_state>, <user_selection>, <user_changes>,
  // <user_reviewed_edits>), built from the Google read and the clause cards' Apply and Dismiss
  useEffect(() => {
    const access = googleAskDocAccess(transport, host)
    const turns = googleTurnContext({ snapshot: access.snapshot, selection: access.selection, cards: allCards })
    const stop = startClientTools(access, GOOGLE_ASK_TOOLS, { context: turns.build })
    return () => {
      stop()
      access.stop()
    }
  }, [transport, host])
  const place = useGooglePlace(transport)
  if (!place) {
    return (
      <div className="flex h-full flex-1 items-center justify-center text-muted-foreground">
        <LoaderCircle className="size-5 animate-spin" aria-label="Loading" />
      </div>
    )
  }
  return <AskScreen place={place} />
}
