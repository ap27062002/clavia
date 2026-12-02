// The Google Docs test page, /gdocs/dev, in dev builds only (see App.tsx). The whole sidebar flow
// in a normal browser tab with no Google: an in-memory Google Doc on the left (dev/fakeDocs, the
// same fake the engine's tests run on), and the real pane on the right at Google's sidebar width,
// 300 px. The pane talks to the fake through the fake's own DocsTransport, in place of the
// sidebar's postMessage one (bridge/postMessageTransport.ts, tested on a fake sidebar page).
//
// The playbook run is the real one, through the dev server's proxy to the platform, as on the
// Word test page: sign in first (the dev server sends you to /login). "Sample run" swaps the
// review for two made-up clause cards on the same host (SampleRun.tsx), for trying Apply and Undo
// with no platform; /gdocs/dev?run=sample opens on it. The tab bar switches between Ask Clavia
// and the playbook review with state, as the Word test page does; Ask needs the platform copilot
// (the dev server's proxy), and /gdocs/dev?tab=playbook opens on the review. The document lives in
// memory: Reset starts again from the sample NDA.

import { useEffect, useState, useSyncExternalStore } from 'react'

import type { DocsTransport } from '../bridge/transport'
import { GoogleDocsPaneFrame, GoogleDocsPaneScreen } from '../GoogleDocsPane'
import { type FakeGoogleDoc, sampleDoc } from './fakeDocs'
import SampleRun from './SampleRun'

/** Someone else in the document, to accept the pane's suggestions as Google Docs would. */
const OTHER_READER = 'Northwind Counsel'

/** A fake doc whose every change tells the page to draw again. */
function watched(doc: FakeGoogleDoc) {
  let version = 0
  const listeners = new Set<() => void>()
  const changed = () => {
    version += 1
    for (const listener of listeners) listener()
  }
  const inner = doc.transport()
  const transport: DocsTransport = {
    get: inner.get,
    selectionText: inner.selectionText,
    batchUpdate: async (requests, writeControl) => {
      const answer = await inner.batchUpdate(requests, writeControl)
      changed()
      return answer
    },
    select: async (range) => {
      await inner.select(range)
      changed()
    },
  }
  return {
    doc,
    transport,
    changed,
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    version: () => version,
  }
}

type Watched = ReturnType<typeof watched>

function start(): Watched {
  return watched(sampleDoc())
}

export default function GoogleDocsDevPage() {
  const [sample, setSample] = useState(() => new URLSearchParams(window.location.search).get('run') === 'sample')
  // Ask first, as /gdocs; the review first when asked for, or for the sample run
  const [playbook, setPlaybook] = useState(() => {
    const query = new URLSearchParams(window.location.search)
    return query.get('tab') === 'playbook' || query.get('run') === 'sample'
  })
  // Reset document makes a fresh fake doc, and the pane starts again on it
  const [run, setRun] = useState(0)
  const [live, setLive] = useState(start)
  useSyncExternalStore(live.subscribe, live.version)
  const { doc } = live
  // for poking at it from the browser console. Set here, not in `start`: StrictMode calls a state
  // initializer twice and keeps one, so `start` would name a doc the page does not show.
  useEffect(() => {
    Object.assign(window, { __fakeGoogleDoc: doc })
  }, [doc])

  const acceptAsOther = () => {
    const mine = doc.pendingSuggestions().filter((suggestion) => suggestion.author === doc.user)
    if (!mine.length) return
    doc.batchUpdate(
      mine.map((suggestion) => ({ acceptSuggestion: { suggestionId: suggestion.id } })),
      undefined,
      OTHER_READER,
    )
    live.changed()
  }

  return (
    <div className="flex h-dvh min-h-0 flex-col bg-neutral-100 text-sm text-neutral-900">
      <header className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-neutral-300 bg-white px-4 py-2">
        <h1 className="font-semibold">Google Docs test page</h1>
        <span className="text-neutral-600">An in-memory Google Doc. Nothing here reaches Google.</span>
        <div className="ml-auto flex flex-wrap items-center gap-3">
          <button type="button" onClick={acceptAsOther} className="rounded border border-neutral-300 px-2 py-1">
            Accept {doc.user}’s suggestions in Docs
          </button>
          <button
            type="button"
            aria-pressed={sample}
            onClick={() => {
              setSample((on) => !on)
              setPlaybook(true)
            }}
            className="rounded border border-neutral-300 px-2 py-1 aria-pressed:border-sky-600 aria-pressed:bg-sky-50"
          >
            Sample run: {sample ? 'on' : 'off'}
          </button>
          <button type="button" onClick={() => {
              setLive(start())
              setRun((value) => value + 1)
            }} className="rounded border border-neutral-300 px-2 py-1">
            Reset document
          </button>
        </div>
      </header>
      <div className="flex min-h-0 flex-1">
        <main className="min-w-0 flex-1 overflow-auto p-6" aria-label="Google Doc">
          <FakeDocView live={live} />
        </main>
        <section className="flex w-[300px] shrink-0 flex-col border-l border-neutral-300 bg-white" aria-label="Clavia sidebar">
          <GoogleDocsPaneFrame embedded key={`${String(run)}-${String(sample)}`}>
            <GoogleDocsPaneScreen transport={live.transport} isPlaybook={playbook} onSwitch={setPlaybook}>
              {sample ? <SampleRun /> : undefined}
            </GoogleDocsPaneScreen>
          </GoogleDocsPaneFrame>
        </section>
      </div>
    </div>
  )
}

/** The fake doc as a reader sees it: struck and inserted words marked, suggestions and comments listed. */
function FakeDocView({ live }: { live: Watched }) {
  const { doc } = live
  const suggestions = doc.pendingSuggestions()
  const comments = doc.comments()
  return (
    <article className="mx-auto max-w-[720px] rounded border border-neutral-300 bg-white p-8 font-serif leading-relaxed shadow-sm">
      <h2 className="mb-4 text-lg font-semibold">{doc.title}</h2>
      {doc.markup().map((line, index) => (
        <p
          // a line's position is its identity in this read-only view
          key={index}
          className="mb-2 cursor-text"
          title="Click to select this paragraph in the fake document"
          onClick={() => {
            const words = line.replace(/\[-[\s\S]*?-\]/g, '').replace(/\[\+|\+\]/g, '')
            if (words) doc.selectWords(words)
            live.changed()
          }}
        >
          <MarkedLine line={line} />
        </p>
      ))}
      <hr className="my-6 border-neutral-200" />
      <section className="font-sans text-xs text-neutral-700" aria-label="Suggestions and comments">
        <h3 className="mb-1 font-semibold">Pending suggestions ({suggestions.length})</h3>
        <ul className="mb-3 list-disc pl-5">
          {suggestions.map((suggestion) => (
            <li key={suggestion.id}>
              {suggestion.id} by {suggestion.author}
            </li>
          ))}
        </ul>
        <h3 className="mb-1 font-semibold">Comments ({comments.length})</h3>
        <ul className="mb-3 list-disc pl-5">
          {comments.map((comment) => (
            <li key={comment.id}>
              {comment.author}: “{comment.content}” on “{comment.on}”
            </li>
          ))}
        </ul>
        <p>Selection: {doc.selection ? `${String(doc.selection.startIndex)}–${String(doc.selection.endIndex)} in ${doc.selection.tabId ?? 'tab 1'}` : 'none'}</p>
      </section>
    </article>
  )
}

/** [-struck-] in red with a line through, [+inserted+] in green underlined, as Google shows a suggestion. */
function MarkedLine({ line }: { line: string }) {
  const parts = line.split(/(\[-[\s\S]*?-\]|\[\+[\s\S]*?\+\])/g).filter(Boolean)
  return (
    <>
      {parts.map((part, index) =>
        part.startsWith('[-') ? (
          <del key={index} className="text-red-700">
            {part.slice(2, -2)}
          </del>
        ) : part.startsWith('[+') ? (
          <ins key={index} className="text-green-700 underline">
            {part.slice(2, -2)}
          </ins>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  )
}
