// The Word test page's third column: a fake request page (fakeClavia.ts) that the add-in's live
// sync (src/word/live) keeps in step with the fake Word document, as it does with real Clavia
// (LB-535 text, LB-433 comments). Edit the page and save: the fake Word gets it within ~2-4 s,
// tracked. Type in the fake Word: the page gets it within a few seconds. The comment buttons do
// what Clavia's comments pane does; Word's comment changes come back the same way.

import { useState, useSyncExternalStore } from 'react'

import type { LiveSyncState } from '@/word/live/loop'
import type { FakeClavia } from './fakeClavia'

const STATE_LINE = (s: LiveSyncState) =>
  s.k === 'live' ? `Live with ${s.documentId}` : s.k === 'starting' ? 'Starting…' : s.k === 'off' ? `Off: ${s.why}` : `Trouble: ${s.why}`

export function LiveSyncPanel({ clavia, state }: { clavia: FakeClavia; state: LiveSyncState }) {
  useSyncExternalStore(clavia.subscribe, () => clavia.version)
  // what is typed in the page box, until Save page; null: show the page as it stands
  const [draft, setDraft] = useState<string | null>(null)
  const [quote, setQuote] = useState('')
  const [text, setText] = useState('')
  const [replyTo, setReplyTo] = useState<Record<string, string>>({})
  const pageText = draft ?? clavia.page.join('\n')

  return (
    <section className="flex w-[380px] shrink-0 flex-col gap-3 overflow-auto border-l border-neutral-300 bg-white p-3" aria-label="Fake Clavia page">
      <div>
        <h2 className="font-semibold">Fake Clavia request page</h2>
        <p className="text-neutral-600" data-testid="live-sync-state">
          Live sync: {STATE_LINE(state)}
        </p>
      </div>

      <label className="flex flex-col gap-1">
        <span className="text-neutral-600">The page, one paragraph per line. Mark tracked words {'{+like this+}'} or {'{-like this-}'}.</span>
        <textarea
          aria-label="Page paragraphs"
          value={pageText}
          onChange={(event) => setDraft(event.target.value)}
          rows={12}
          className="rounded border border-neutral-300 p-2 font-mono text-xs"
        />
      </label>
      <div className="flex gap-2">
        <button
          type="button"
          disabled={draft === null}
          onClick={() => {
            if (draft === null) return
            clavia.setPage(draft.split('\n'))
            setDraft(null)
          }}
          className="rounded border border-neutral-300 px-2 py-1 disabled:opacity-50"
        >
          Save page
        </button>
        <button type="button" disabled={draft === null} onClick={() => setDraft(null)} className="rounded border border-neutral-300 px-2 py-1 disabled:opacity-50">
          Discard
        </button>
        <button type="button" onClick={() => clavia.answerBusy(2)} className="ml-auto rounded border border-neutral-300 px-2 py-1">
          Next 2 applies busy
        </button>
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="font-semibold">Comments on the page</h3>
        {clavia.threads.length === 0 && <p className="text-neutral-600">None yet.</p>}
        {clavia.threads.map((t) => (
          <div key={t.id} className="rounded border border-neutral-200 p-2" data-testid={`thread-${t.id}`}>
            <div className="text-xs text-neutral-600">
              {t.id} · {t.author} · on “{t.quote.slice(0, 40)}” · {t.removed ? 'deleting' : t.resolved ? 'resolved' : 'open'}
              {t.wordId ? ` · Word ${t.wordId}` : ' · not in Word yet'}
            </div>
            <div>{t.text}</div>
            {t.replies.map((r, i) => (
              <div key={i} className="ml-3 text-neutral-700">
                ↳ {r.author}: {r.text}
              </div>
            ))}
            {!t.removed && (
              <div className="mt-1 flex flex-wrap gap-1">
                <button type="button" onClick={() => clavia.setResolved(t.id, !t.resolved)} className="rounded border border-neutral-300 px-1">
                  {t.resolved ? 'Reopen' : 'Resolve'}
                </button>
                <button type="button" onClick={() => clavia.remove(t.id)} className="rounded border border-neutral-300 px-1">
                  Delete
                </button>
                <input
                  aria-label={`Reply to ${t.id}`}
                  value={replyTo[t.id] ?? ''}
                  onChange={(event) => setReplyTo({ ...replyTo, [t.id]: event.target.value })}
                  placeholder="Reply"
                  className="min-w-0 flex-1 rounded border border-neutral-300 px-1"
                />
                <button
                  type="button"
                  disabled={!replyTo[t.id]?.trim()}
                  onClick={() => {
                    clavia.reply(t.id, replyTo[t.id].trim())
                    setReplyTo({ ...replyTo, [t.id]: '' })
                  }}
                  className="rounded border border-neutral-300 px-1 disabled:opacity-50"
                >
                  Reply
                </button>
              </div>
            )}
          </div>
        ))}
        <div className="flex flex-col gap-1 rounded border border-dashed border-neutral-300 p-2">
          <input aria-label="Words to comment on" value={quote} onChange={(e) => setQuote(e.target.value)} placeholder="Words to comment on (as in the document)" className="rounded border border-neutral-300 px-1" />
          <input aria-label="Comment" value={text} onChange={(e) => setText(e.target.value)} placeholder="Comment" className="rounded border border-neutral-300 px-1" />
          <button
            type="button"
            disabled={!quote.trim() || !text.trim()}
            onClick={() => {
              clavia.addThread(quote.trim(), text.trim())
              setQuote('')
              setText('')
            }}
            className="self-start rounded border border-neutral-300 px-2 py-1 disabled:opacity-50"
          >
            Add comment
          </button>
        </div>
      </div>

      <div>
        <h3 className="font-semibold">Calls</h3>
        <ol className="font-mono text-xs text-neutral-700" aria-label="Live sync calls">
          {clavia.log.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ol>
      </div>
    </section>
  )
}
