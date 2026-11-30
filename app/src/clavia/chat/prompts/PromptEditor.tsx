// The one window that creates and edits a prompt (chat-thread.use-the-prompt-library, LB-1439),
// 560px wide and taller on its sharing screens. A borderless title line (left blank, the server
// names the prompt after its first sentence), the body, and the AI helper — "Write with AI" while
// the body is empty, "Edit with AI" once it has words. Cmd+Return saves; Escape steps back one
// screen at a time; the button reads Create or Save.
//
// Sharing changes this same window rather than stacking another (r.a-shared-prompt-is-shared-to-
// use-and-never-to-edit): main → who can use it → the people screen, and back in that order. The
// draft lives here, above every screen, so stepping back and forth never loses it, and Only me
// keeps the Restricted list. One Save writes the words, the scope and the people together.
import { useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'sonner'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'
import Ring from '@/clavia/shared/Ring'
import { failureMessage, useCallable } from '@/data/callable'
import { LB_PROMPT_LIST } from '@/data/callables'
import {
  NOBODY_YET,
  SCOPE_LABEL,
  accessSummary,
  promptEvent,
  refusalOf,
  toPrompt,
  usePromptWrites,
  useWriteWithAi,
  type Prompt,
  type PromptScope,
} from '@/data/prompts'
import { usePeoplePicker, useUserNames } from '@/data/users'
import { usePromptAccess } from './usePromptAccess'
import { PIcon, type PromptIconKey } from './icons'

type Screen = 'main' | 'share' | 'people'

const BODY_MAX = 20000
const LAND_MS = 600
const calm = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

export default function PromptEditor({
  prompt,
  startBody = '',
  onClose,
}: {
  /** the prompt being edited; none to create one */
  prompt?: Prompt
  /** words a new prompt opens with (the save offer's message) */
  startBody?: string
  onClose: () => void
}) {
  const { me } = usePromptAccess()
  const writes = usePromptWrites()
  const ai = useWriteWithAi()
  const creating = !prompt
  const [screen, setScreen] = useState<Screen>('main')
  const [base, setBase] = useState(prompt)
  const [name, setName] = useState(prompt?.name ?? '')
  const [body, setBody] = useState(prompt?.body ?? startBody)
  // a house prompt's scope is the firm's; the person's copy starts at Only me
  const [scope, setScope] = useState<PromptScope>(prompt?.isOwner ? prompt.scope : 'ME')
  const [people, setPeople] = useState<string[]>(prompt?.isOwner ? (prompt.people ?? []) : [])
  const [picked, setPicked] = useState(new Map<string, string>())
  const [ask, setAsk] = useState('')
  const [shake, setShake] = useState(0)
  const [landed, setLanded] = useState(false)
  const [saving, setSaving] = useState(false)
  const [problem, setProblem] = useState<{ text: string; conflict?: boolean } | null>(null)
  const bodyEl = useRef<HTMLTextAreaElement>(null)
  const askEl = useRef<HTMLInputElement>(null)

  const known = useUserNames(people)
  const nameOf = (id: string) => picked.get(id) ?? known.names.get(id) ?? (known.loading ? '…' : 'Unknown user')
  const shown = people.map((id) => ({ id, name: nameOf(id) }))
  const summary = accessSummary(scope, shown, me.workspace)
  const empty = !body.trim()

  const nudge = () => setShake((n) => n + 1)
  const land = () => {
    if (calm()) return
    setLanded(true)
    setTimeout(() => setLanded(false), LAND_MS)
  }

  const runAi = async () => {
    if (ai.working) return
    const words = ask.trim()
    // a request it cannot handle shakes and says nothing
    if (!words) {
      nudge()
      askEl.current?.focus()
      return
    }
    try {
      const text = await ai.run(empty ? { mode: 'write', text: words } : { mode: 'edit', text: words, body })
      if (!text) {
        nudge()
        return
      }
      setBody(text.slice(0, BODY_MAX))
      setAsk('')
      land()
      requestAnimationFrame(() => {
        bodyEl.current?.focus()
        bodyEl.current?.setSelectionRange(0, 0)
        if (bodyEl.current) bodyEl.current.scrollTop = 0
      })
    } catch (e) {
      toast.error(failureMessage(e, 'The prompt could not be written.'))
    }
  }

  const save = async () => {
    if (saving || ai.working) return
    if (empty) {
      setScreen('main')
      setProblem({ text: 'A prompt needs some words.' })
      requestAnimationFrame(() => bodyEl.current?.focus())
      return
    }
    setSaving(true)
    setProblem(null)
    try {
      const saved = await writes.save({
        id: base?.id ?? '',
        name: name.trim(),
        body: body.trim(),
        scope,
        people,
        // the updatedAt the List gave; a house prompt has no copy of the person's to be stale
        ...(base?.isOwner ? { expectedUpdatedAt: String(base.updatedAt) } : {}),
      })
      promptEvent('prompt_saved', { created: creating, scope })
      toast(creating ? `Created “${saved}”` : `Saved “${saved}”`)
      onClose()
    } catch (e) {
      const why = refusalOf(e)
      setScreen('main')
      setProblem({ text: failureMessage(e, 'The prompt could not be saved.'), conflict: why === 'CONFLICT' })
    } finally {
      setSaving(false)
    }
  }

  // a CONFLICT offers the latest: the stored words, scope and people replace the draft
  const list = useCallable<{ success?: boolean; message?: string; pinned?: unknown[]; rest?: unknown[] }, { search: string; cursor: string; limit: number }>(
    LB_PROMPT_LIST,
    'The latest could not be loaded.',
  )
  const [reloading, setReloading] = useState(false)
  const reload = async () => {
    if (!base) return
    setReloading(true)
    try {
      const a = await list.call({ search: base.name, cursor: '', limit: 200 })
      const fresh = [...(a.pinned ?? []), ...(a.rest ?? [])].map(toPrompt).find((p) => p?.id === base.id)
      if (!fresh) {
        toast('That prompt is no longer in your library.')
        onClose()
        return
      }
      setBase(fresh)
      setName(fresh.name)
      setBody(fresh.body)
      setScope(fresh.scope)
      setPeople(fresh.people ?? [])
      setProblem(null)
    } catch (e) {
      toast.error(failureMessage(e, 'The latest could not be loaded.'))
    } finally {
      setReloading(false)
    }
  }

  const back = () => setScreen((s) => (s === 'people' ? 'share' : 'main'))
  const keys = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault()
      void save()
    }
  }

  const title = creating ? 'New prompt' : 'Edit prompt'
  return (
    <ClaviaDialog
      label={screen === 'main' ? title : screen === 'share' ? 'Who can use it' : 'Choose who can use it'}
      className={`prw${screen !== 'main' ? ' is-sharing' : ''}`}
      busy={saving}
      onClose={onClose}
      onEscape={(close) => (screen === 'main' ? close() : back())}
    >
      {(close) => (
        <div className="prw-in" onKeyDown={keys}>
          {screen === 'main' ? (
            <>
              <header className="prw-head">
                <input
                  className="prw-title"
                  type="text"
                  aria-label="Prompt name"
                  placeholder="Untitled prompt"
                  maxLength={200}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  // a new prompt starts at its name; an offered one already has its words
                  // eslint-disable-next-line jsx-a11y/no-autofocus
                  autoFocus
                />
                <CloseX onClick={close} />
              </header>
              <textarea
                ref={bodyEl}
                className={`prw-body${landed ? ' is-landed' : ''}`}
                aria-label="Prompt"
                placeholder="Write the prompt. Put anything to fill in each time in [square brackets]."
                maxLength={BODY_MAX}
                value={body}
                readOnly={ai.working}
                aria-busy={ai.working || undefined}
                onChange={(e) => {
                  setBody(e.target.value)
                  if (problem && !problem.conflict) setProblem(null)
                }}
              />
              <div className="prw-ai">
                <input
                  ref={askEl}
                  className="prw-ai-q"
                  type="text"
                  aria-label={empty ? 'Describe the prompt to write' : 'Say what to change'}
                  placeholder={empty ? 'Describe the prompt you want, e.g. check indemnity caps in SaaS deals' : 'Say what to change, e.g. make it shorter'}
                  value={ask}
                  disabled={ai.working}
                  onChange={(e) => setAsk(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey) {
                      e.preventDefault()
                      void runAi()
                    }
                  }}
                />
                <button
                  key={`ai-${shake}`}
                  type="button"
                  className={`prw-ai-btn${ai.working ? ' is-working' : ''}${shake ? ' is-nudged' : ''}`}
                  aria-busy={ai.working || undefined}
                  onClick={() => void runAi()}
                >
                  {ai.working ? <Ring label="Writing" /> : <PIcon k="spark" />}
                  {ai.working ? 'Writing…' : empty ? 'Write with AI' : 'Edit with AI'}
                </button>
              </div>
              <button type="button" className="prw-share-row" onClick={() => setScreen('share')}>
                <PIcon k={SCOPE_ICON[scope]} />
                <span className="prw-share-main">
                  <span className="prw-share-scope">{scopeLabel(scope, me.workspace)}</span>
                  <span className="prw-share-sum">{summary}</span>
                </span>
                <PIcon k="chevron" />
              </button>
              {problem && (
                <p className="prw-problem" role="alert">
                  <span>{problem.text}</span>
                  {problem.conflict && (
                    <button type="button" className="prl-link" disabled={reloading} onClick={() => void reload()}>
                      {reloading ? 'Loading…' : 'Load the latest'}
                    </button>
                  )}
                </p>
              )}
              <footer className="prw-foot">
                <button className="pb-btn" type="button" disabled={saving} onClick={close}>
                  Cancel
                </button>
                <button className="pb-btn pb-btn--primary" type="button" disabled={saving || ai.working} onClick={() => void save()}>
                  {saving ? 'Saving…' : creating ? 'Create' : 'Save'}
                </button>
              </footer>
            </>
          ) : screen === 'share' ? (
            <>
              <SubHead title="Who can use it" onBack={back} />
              <div className="prw-scopes" role="radiogroup" aria-label="Who can use it">
                {(['ME', 'RESTRICTED', 'EVERYONE'] as const).map((s) => (
                  <button
                    key={s}
                    type="button"
                    role="radio"
                    aria-checked={scope === s}
                    className={`prw-scope${scope === s ? ' on' : ''}`}
                    onClick={() => {
                      setScope(s)
                      if (s === 'RESTRICTED') setScreen('people')
                    }}
                  >
                    <PIcon k={SCOPE_ICON[s]} />
                    <span className="prw-share-main">
                      <span className="prw-share-scope">{scopeLabel(s, me.workspace)}</span>
                      <span className="prw-share-sum">{SCOPE_HINT[s]}</span>
                    </span>
                    {s === 'RESTRICTED' && scope === 'RESTRICTED' ? <PIcon k="chevron" /> : <span className="prw-tick">{scope === s && <PIcon k="tick" />}</span>}
                  </button>
                ))}
              </div>
              <p className="prw-note">Shared prompts are shared to use. Nobody else can change them, and there is no link to them.</p>
              <SharingFoot summary={summary} onDone={() => setScreen('main')} />
            </>
          ) : (
            <>
              <SubHead title="Restricted" onBack={back} />
              <PeoplePicker
                exclude={[me.userId ?? '', ...people]}
                onAdd={(u) => {
                  setPicked((m) => new Map(m).set(u.id, u.name))
                  setPeople((ps) => (ps.includes(u.id) ? ps : [...ps, u.id]))
                }}
              />
              <div className="prw-sec">Who has access</div>
              <div className="prw-access">
                <div className="prw-person">
                  <span className="prw-person-name">{me.name || 'You'}</span>
                  <span className="prw-role">Owner</span>
                </div>
                {shown.map((p) => (
                  <div className="prw-person" key={p.id}>
                    <span className="prw-person-name">{p.name}</span>
                    <span className="prw-role">Can use</span>
                    <button
                      type="button"
                      className="prl-act prw-remove"
                      aria-label={`Remove ${p.name}`}
                      title="Remove"
                      onClick={() => setPeople((ps) => ps.filter((x) => x !== p.id))}
                    >
                      <PIcon k="x" />
                    </button>
                  </div>
                ))}
                {!shown.length && <div className="prw-empty">{NOBODY_YET}</div>}
              </div>
              <SharingFoot summary={summary} onDone={() => setScreen('main')} />
            </>
          )}
        </div>
      )}
    </ClaviaDialog>
  )
}

const SCOPE_ICON: Record<PromptScope, PromptIconKey> = { ME: 'lock', RESTRICTED: 'people', EVERYONE: 'globe' }
const SCOPE_HINT: Record<PromptScope, string> = {
  ME: 'Only you can see and use it',
  RESTRICTED: 'The people you choose can use it',
  EVERYONE: 'Everyone in the workspace can use it',
}
const scopeLabel = (s: PromptScope, workspace?: string) => (s === 'EVERYONE' && workspace?.trim() ? `Everyone at ${workspace.trim()}` : SCOPE_LABEL[s])

function SubHead({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <header className="prw-head prw-subhead">
      <button className="pb-icon-btn" type="button" aria-label="Back" title="Back" onClick={onBack}>
        <PIcon k="back" />
      </button>
      <h2 className="pb-dlg-t">{title}</h2>
    </header>
  )
}

function SharingFoot({ summary, onDone }: { summary: string; onDone: () => void }) {
  return (
    <footer className="prw-foot prw-foot--sharing">
      <span className="prw-running" aria-live="polite">
        {summary}
      </span>
      <button className="pb-btn" type="button" onClick={onDone}>
        Done
      </button>
    </footer>
  )
}

/** Add people: the app's users the search finds, the ones already on the list left out. */
function PeoplePicker({ exclude, onAdd }: { exclude: string[]; onAdd: (u: { id: string; name: string }) => void }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [act, setAct] = useState(0)
  const ex = useMemo(() => exclude.filter(Boolean), [exclude])
  const found = usePeoplePicker(q, ex, open)
  useEffect(() => setAct(0), [q])
  const add = (u: { id: string; name: string }) => {
    onAdd(u)
    setQ('')
  }
  return (
    <div className="prw-add">
      <input
        className="prw-add-q"
        type="search"
        placeholder="Add people by name or email"
        aria-label="Add people"
        // the people screen opens to add someone
        // eslint-disable-next-line jsx-a11y/no-autofocus
        autoFocus
        value={q}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 120)}
        onChange={(e) => {
          setQ(e.target.value)
          setOpen(true)
        }}
        onKeyDown={(e) => {
          const n = found.people.length
          if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && n) {
            e.preventDefault()
            setAct((a) => (a + (e.key === 'ArrowDown' ? 1 : n - 1)) % n)
          } else if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey && found.people[act]) {
            e.preventDefault()
            add(found.people[act]!)
          }
        }}
      />
      {open && (
        <div className="prw-sugg" role="listbox" aria-label="People">
          {found.loading ? (
            <div className="prw-sugg-state">
              <Ring label="Searching" /> Searching…
            </div>
          ) : found.error ? (
            <div className="prw-sugg-state" role="alert">
              Couldn’t load people. Try again in a moment.
            </div>
          ) : !found.people.length ? (
            <div className="prw-sugg-state">{q.trim() ? `No one matches “${q.trim()}”.` : 'No one else to add.'}</div>
          ) : (
            found.people.map((u, i) => (
              <button
                key={u.id}
                type="button"
                role="option"
                aria-selected={i === act}
                className={`prw-sugg-row${i === act ? ' act' : ''}`}
                onMouseMove={() => i !== act && setAct(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => add(u)}
              >
                <span className="prw-person-name">{u.name}</span>
                {u.subtitle && <span className="prw-sugg-sub">{u.subtitle}</span>}
              </button>
            ))
          )}
        </div>
      )}
    </div>
  )
}
