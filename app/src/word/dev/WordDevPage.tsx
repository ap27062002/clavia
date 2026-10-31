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
import { DocumentView } from './DocumentView'
import { FakeDocument, installFakeWord } from './fakeWord'
import { COUNTERPARTY, READER, sampleContract } from './sampleContract'

const doc = new FakeDocument(sampleContract())
installFakeWord(window, doc)
// for poking at it from the browser console
Object.assign(window, { __fakeWordDocument: doc })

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
          {/* The real pane has no tab bar (/word and /word/playbook are separate pages in Word).
              This switch exists only on the test page. */}
          <div className="flex border-b border-neutral-200" role="tablist">
            {[
              { label: 'Ask', playbook: false },
              { label: 'Playbook', playbook: true },
            ].map((tab) => (
              <button
                key={tab.label}
                type="button"
                role="tab"
                aria-selected={isPlaybook === tab.playbook}
                onClick={() => setIsPlaybook(tab.playbook)}
                className="flex-1 border-b-2 border-transparent py-2 aria-selected:border-neutral-900 aria-selected:font-semibold"
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="word-pane relative flex min-h-0 flex-1 flex-col">
            <WordPaneScreen key={String(isPlaybook)} isPlaybook={isPlaybook} />
          </div>
        </section>
      </div>
    </div>
  )
}
