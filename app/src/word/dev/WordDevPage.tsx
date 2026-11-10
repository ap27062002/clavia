// The Word test page, /word/dev, in dev builds only (see App.tsx). It lets you try the whole Word
// pane in a normal browser tab: a fake Word document on the left, the real pane on the right.
//
// Both are in this one window, with no iframe, so the pane, the Word engine and the hosted word.js
// tools all reach the same fake `window.Word`. The real office.js is not loaded here (index.html
// skips it on this page); the fake is put in place first, and then the word.js tools load.
//
// The document lives in memory. Reload the page to start again from the sample contract.

import { useEffect, useState, useSyncExternalStore } from 'react'

import { WordPaneScreen } from '@/word/WordPane'
import { useWordLiveSync } from '@/word/live/useWordLiveSync'
import { DocumentView } from './DocumentView'
import { FakeClavia } from './fakeClavia'
import { FakeDocument, installFakeWord } from './fakeWord'
import { fakeFileOf } from './fakeWord/file'
import { LiveSyncPanel } from './LiveSyncPanel'
import { COUNTERPARTY, READER, sampleContract } from './sampleContract'

const doc = new FakeDocument(sampleContract())
installFakeWord(window, doc)
// the request page the live sync keeps in step with the fake document (LB-535, LB-433)
const clavia = new FakeClavia(fakeFileOf(doc).paragraphs, { pageUser: 'Ana Ortiz', wordUser: READER })
// for poking at them from the browser console
Object.assign(window, { __fakeWordDocument: doc, __fakeClavia: clavia })

type ToolsState = 'loading' | 'ready' | 'failed' | 'no-loader'

/** Loads the word.js tools once, after the fake is in place. */
function useWordTools(): ToolsState {
  const [state, setState] = useState<ToolsState>(() => (hasTools() ? 'ready' : 'loading'))
  useEffect(() => {
    if (hasTools()) return
    const load = (window as { __wordLoadTools?: () => void }).__wordLoadTools
    if (!load) {
      setState('no-loader')
      return
    }
    if (!document.querySelector('script[src*="ms-addIns/tools"]')) load()
    const script = document.querySelector<HTMLScriptElement>('script[src*="ms-addIns/tools"]')
    script?.addEventListener('error', () => setState('failed'))
    const timer = window.setInterval(() => {
      if (!hasTools()) return
      window.clearInterval(timer)
      setState('ready')
    }, 300)
    return () => window.clearInterval(timer)
  }, [])
  return state
}

function hasTools() {
  const tools = (window as { WORD_TOOLS?: unknown[] }).WORD_TOOLS
  return Array.isArray(tools) && tools.length > 0
}

const TOOLS_LABEL: Record<ToolsState, string> = {
  loading: 'Word tools loading…',
  ready: 'Word tools ready',
  failed: 'Word tools failed to load (word.js)',
  'no-loader': 'Reload this page to load the Word tools',
}

export default function WordDevPage() {
  useSyncExternalStore(doc.subscribe, () => doc.version)
  const tools = useWordTools()
  const [isPlaybook, setIsPlaybook] = useState(false)
  const [typingAs, setTypingAs] = useState(READER)
  const tracking = doc.trackingMode !== 'Off'
  // the add-in's live sync, talking to the fake Clavia instead of the platform
  const liveSync = useWordLiveSync({ call: clavia.call })

  return (
    <div className="flex h-dvh min-h-0 flex-col bg-neutral-100 text-sm text-neutral-900">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-neutral-300 bg-white px-4 py-2">
        <h1 className="font-semibold">Word test page</h1>
        <span className="text-neutral-600">A fake Word document. Nothing here reaches a real file.</span>
        <div className="ml-auto flex flex-wrap items-center gap-3">
          <button
            type="button"
            aria-pressed={tracking}
            onClick={() => {
              doc.trackingMode = tracking ? 'Off' : 'TrackAll'
              doc.changed()
            }}
            className="rounded border border-neutral-300 px-2 py-1 aria-pressed:border-sky-600 aria-pressed:bg-sky-50"
          >
            Track changes: {tracking ? 'on' : 'off'}
          </button>
          <label className="flex items-center gap-1">
            Type as
            <select
              value={typingAs}
              onChange={(event) => setTypingAs(event.target.value)}
              className="rounded border border-neutral-300 px-1 py-1"
            >
              <option value={READER}>{READER} (you)</option>
              <option value={COUNTERPARTY}>{COUNTERPARTY}</option>
            </select>
          </label>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="rounded border border-neutral-300 px-2 py-1"
          >
            Reset document
          </button>
          <span className={tools === 'failed' ? 'text-red-700' : 'text-neutral-600'}>{TOOLS_LABEL[tools]}</span>
        </div>
      </header>
      <div className="flex min-h-0 flex-1">
        <main className="min-w-0 flex-1 overflow-auto">
          <DocumentView doc={doc} typingAs={typingAs} />
        </main>
        <section className="flex w-[360px] shrink-0 flex-col border-l border-neutral-300 bg-white" aria-label="Word pane">
          {/* the pane's own tab bar switches Ask and Playbook; here it flips state, in Word the address */}
          <div className="word-pane relative flex min-h-0 flex-1 flex-col">
            <WordPaneScreen key={String(isPlaybook)} isPlaybook={isPlaybook} onSwitch={setIsPlaybook} />
          </div>
        </section>
        <LiveSyncPanel clavia={clavia} state={liveSync} />
      </div>
    </div>
  )
}
