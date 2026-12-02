// The one window that creates and edits a prompt (chat-thread.use-the-prompt-library, LB-1439), drawn
// and worded as the chat input prototype draws it (proto:chat-input-v1/chat-input.html "function
// openEditor(p,body)"). Save as prompt, the save offer, New prompt and Edit in the library all open it.
//
// Main screen: the title (New prompt / Edit prompt), a borderless Name, and the prompt in a rounded box
// with "Write with AI" / "Edit with AI" at its foot. That opens an inline pill that writes or changes
// the body. A grey footer holds the share button (lock, Only me, chevron) at the left, and Cancel and
// Create / Save at the right.
//
// Sharing turns this same window over, rather than stacking another: main → "Who can use this
// prompt?" → "Restricted" (the people screen), with Back in the header and Done in the footer. Escape
// steps back one screen at a time, closes the AI pill first, and closes the people list before that.
// Cmd/Ctrl+Return saves from the main screen. One Save writes the words, the scope and the people
// together (LB | Prompt Save).
import { useContext, useEffect, useMemo, useRef, useState } from 'react'
import { toast } from 'sonner'
import ClaviaDialog, { DialogEscapeOwner } from '@/clavia/shared/ClaviaDialog'
import { useFocusTrap } from '@/clavia/shared/useFocusTrap'
import { reducedMotion } from '@/clavia/chat/motion'
import { failureMessage, useCallable } from '@/data/callable'
import { LB_PROMPT_LIST } from '@/data/callables'
import { promptEvent, refusalOf, toPrompt, usePromptWrites, useWriteWithAi, type Prompt, type PromptScope } from '@/data/prompts'
import { usePeoplePicker, useUserNames } from '@/data/users'
import { usePromptAccess } from './usePromptAccess'
import { GI, type ProtoIconKey } from './protoIcons'
import {
  ONLY_YOU_FOR_NOW,
  SCOPE_HINT,
  aiWords,
  initialsOf,
  restrictedLine,
  savedToast,
  scopeName,
  shareButtonLabel,
  shareSummary,
  windowTitle,
} from './sharing'
import './prompts.css'

type Screen = 'main' | 'who' | 'ppl'

const BODY_MAX = 20000
// the one wash after the words land (composer-plus.css askWash, 1.2s), as the chat box times it
const LAND_MS = 1300
const SCOPE_ICON: Record<PromptScope, ProtoIconKey> = { ME: 'lock', RESTRICTED: 'two', EVERYONE: 'bldg' }

export default function PromptEditor({
  prompt,
  startBody = '',
  onClose,
  onSaved,
  returnTo,
}: {
  /** the prompt being edited; none to create one */
  prompt?: Prompt
  /** words a new prompt opens with (Save as prompt, the save offer) */
  startBody?: string
  onClose: () => void
  /** after a save lands, before the window closes: the saved prompt, or null when the answer had no id */
  onSaved?: (p: Prompt | null) => void
  /** where the focus goes on close when the control that opened the window is gone (a row of a list that shut) */
  returnTo?: React.RefObject<HTMLElement | null>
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
  const [pill, setPill] = useState(false)
  const [ask, setAsk] = useState('')
  const [pillShake, setPillShake] = useState(0)
  const [bodyShake, setBodyShake] = useState(0)
  const [flash, setFlash] = useState(false)
  const [saving, setSaving] = useState(false)
  const [problem, setProblem] = useState<{ text: string; conflict?: boolean } | null>(null)
  const nameEl = useRef<HTMLInputElement>(null)
  const bodyEl = useRef<HTMLTextAreaElement>(null)
  const inEl = useRef<HTMLDivElement>(null)
  // Tab stays in the window on every screen, and the focus goes back to what opened it (LB-1331, LB-1640)
  useFocusTrap(inEl, { returnTo })

  const known = useUserNames(people)
  const nameOf = (id: string) => picked.get(id) ?? known.names.get(id) ?? (known.loading ? '…' : 'Unknown user')
  const shown = people.map((id) => ({ id, name: nameOf(id), email: known.emails.get(id) }))
  const has = !!body.trim()
  const words = aiWords(has)

  // the caret: a new empty prompt starts at its name, anything else in its body; back on main, the body
  const first = useRef(true)
  useEffect(() => {
    if (screen !== 'main') return
    const at = first.current && creating && !startBody ? nameEl.current : bodyEl.current
    first.current = false
    requestAnimationFrame(() => at?.focus())
  }, [screen, creating, startBody])
  // turned over to "Who can use this prompt?": the chosen scope takes the focus, so it never drops to the page
  useEffect(() => {
    if (screen === 'who') inEl.current?.querySelector<HTMLElement>('.prw-opt[aria-checked="true"]')?.focus()
  }, [screen])

  const runAi = async () => {
    if (ai.working) return
    const v = ask.trim()
    if (!v) return setPillShake((n) => n + 1)
    try {
      const text = await ai.run(has ? { mode: 'edit', text: v, body } : { mode: 'write', text: v })
      // a request it cannot handle shakes the pill and says nothing
      if (!text) return setPillShake((n) => n + 1)
      setBody(text.slice(0, BODY_MAX))
      // the written prompt lands under one wash, as the chat box's rewrite does; none with reduced motion
      if (!reducedMotion()) {
        setFlash(true)
        setTimeout(() => setFlash(false), LAND_MS)
      }
      // the Name stays the person's own to type: Write with AI never fills it (Harshal, 2026-11-30)
      toast(words.done)
      setAsk('')
      setPill(false)
    } catch (e) {
      toast.error(failureMessage(e, 'The prompt could not be written.'))
    }
  }

  const save = async () => {
    if (saving || ai.working) return
    if (screen !== 'main') return back()
    // a prompt is saved only with a name (Harshal, 2026-11-30); the button waits for one
    if (!name.trim()) return
    const b = body.trim()
    if (!b) {
      setBodyShake((n) => n + 1)
      bodyEl.current?.focus()
      return
    }
    setSaving(true)
    setProblem(null)
    try {
      const { prompt: stored } = await writes.save({
        id: base?.id ?? '',
        name: name.trim(),
        body: b,
        scope,
        people,
        // the updatedAt the List gave; a house prompt has no copy of the person's to be stale
        ...(base?.isOwner ? { expectedUpdatedAt: String(base.updatedAt) } : {}),
      })
      promptEvent('prompt_saved', { created: creating, scope })
      onSaved?.(stored)
      toast(savedToast(creating))
      onClose()
    } catch (e) {
      setProblem({ text: failureMessage(e, 'The prompt could not be saved.'), conflict: refusalOf(e) === 'CONFLICT' })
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

  const back = () => setScreen((s) => (s === 'ppl' ? 'who' : 'main'))
  const keys = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey) && screen === 'main') {
      e.preventDefault()
      void save()
    }
  }

  const title = windowTitle(screen, creating)
  return (
    <ClaviaDialog
      label={title}
      className={`prw${screen === 'ppl' ? ' is-tall' : ''}`}
      dimClassName="prw-dim"
      busy={saving}
      onClose={onClose}
      onEscape={(close) => {
        if (screen !== 'main') back()
        else if (pill) setPill(false)
        else close()
      }}
    >
      {(close) => (
        <div ref={inEl} className="prw-in" onKeyDown={keys}>
          <header className="prw-h">
            {screen !== 'main' && (
              <button type="button" className="prw-hb prw-bk" aria-label="Back" onClick={back}>
                <GI k="back" />
              </button>
            )}
            <b className="prw-ttl">{title}</b>
            <button type="button" className="prw-hb" aria-label="Close" onClick={close}>
              <GI k="x" />
            </button>
          </header>

          {screen === 'main' && (
            <div className="prw-b">
              <input
                ref={nameEl}
                className="prw-nm"
                type="text"
                aria-label="Name"
                placeholder="Name"
                maxLength={200}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <div key={`bd-${bodyShake}`} className={`prw-bd${bodyShake ? ' is-nudged' : ''}`}>
                <textarea
                  ref={bodyEl}
                  className={flash ? 'is-landed' : ai.working && !reducedMotion() ? 'is-improving' : undefined}
                  aria-label="Prompt"
                  placeholder="Write the prompt. Use [square brackets] for the parts that change each time."
                  maxLength={BODY_MAX}
                  value={body}
                  readOnly={ai.working}
                  onChange={(e) => {
                    setBody(e.target.value)
                    if (problem && !problem.conflict) setProblem(null)
                  }}
                />
                <div className="prw-ai">
                  {ai.working ? (
                    <span className="prw-run" role="status">
                      <span className="prw-qs">
                        <GI k="improve" />
                      </span>
                      Rewriting
                    </span>
                  ) : pill ? (
                    <div key={`pill-${pillShake}`} className={`prw-pill${pillShake ? ' is-nudged' : ''}`}>
                      <input
                        // the pill opens to be typed in
                        // eslint-disable-next-line jsx-a11y/no-autofocus
                        autoFocus
                        aria-label={words.placeholder}
                        placeholder={words.placeholder}
                        value={ask}
                        onChange={(e) => setAsk(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey) {
                            e.preventDefault()
                            void runAi()
                          }
                        }}
                      />
                      <button type="button" className="prw-go" aria-label="Run" onClick={() => void runAi()}>
                        <GI k="up" />
                      </button>
                    </div>
                  ) : (
                    <button type="button" className="prw-aib" onClick={() => setPill(true)}>
                      <GI k="improve" />
                      {words.button}
                    </button>
                  )}
                </div>
                {/* the chat box's own ink (composer-plus.css): the line and its glow sweep while it runs */}
                <span className={`ask-ink${ai.working && !reducedMotion() ? ' on' : ''}`} aria-hidden>
                  <i />
                </span>
              </div>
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
            </div>
          )}

          {screen === 'who' && (
            <div className="prw-b prw-who" role="radiogroup" aria-label="Who can use this prompt?">
              {(['ME', 'RESTRICTED', 'EVERYONE'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  role="radio"
                  aria-checked={scope === s}
                  className={`prw-opt${scope === s ? ' on' : ''}`}
                  onClick={() => {
                    setScope(s)
                    if (s === 'RESTRICTED') setScreen('ppl')
                  }}
                >
                  <GI k={SCOPE_ICON[s]} />
                  <span className="prw-opt-t">
                    <b>{scopeName(s, me.workspace)}</b>
                    <small>{s === 'RESTRICTED' ? restrictedLine(shown) : SCOPE_HINT[s]}</small>
                  </span>
                  {s === 'RESTRICTED' ? (
                    <>
                      {people.length > 0 && <span className="prw-cnt">{people.length}</span>}
                      <span className="prw-cr">
                        <GI k="chevr" />
                      </span>
                    </>
                  ) : (
                    <span className="prw-rd" />
                  )}
                </button>
              ))}
            </div>
          )}

          {screen === 'ppl' && (
            <div className="prw-b prw-ppl">
              <PeoplePicker
                exclude={[me.userId ?? '', ...people]}
                onAdd={(u) => {
                  setPicked((m) => new Map(m).set(u.id, u.name))
                  setPeople((ps) => (ps.includes(u.id) ? ps : [...ps, u.id]))
                  setScope('RESTRICTED')
                }}
              />
              <div className="prw-gh">Who has access</div>
              <div className="prw-acc">
                <div className="prw-pr2">
                  <Who name={me.name ? `${me.name} (you)` : 'You'} initials={initialsOf(me.name || 'You')} email={me.email} />
                  <em>Owner</em>
                </div>
                {shown.map((p) => (
                  <div className="prw-pr2" key={p.id}>
                    <Who name={p.name} initials={initialsOf(p.name)} email={p.email} />
                    <button
                      type="button"
                      className="prw-rm"
                      aria-label={`Remove ${p.name}`}
                      title="Remove"
                      onClick={() => setPeople((ps) => ps.filter((x) => x !== p.id))}
                    >
                      <GI k="x" />
                    </button>
                  </div>
                ))}
                {!shown.length && <p className="prw-only">{ONLY_YOU_FOR_NOW}</p>}
              </div>
            </div>
          )}

          <footer className="prw-f">
            {screen === 'main' ? (
              <>
                <button type="button" className="prw-shr" title={shareSummary(scope, shown)} onClick={() => setScreen('who')}>
                  <GI k={SCOPE_ICON[scope]} />
                  <span>{shareButtonLabel(scope, people.length, me.workspace)}</span>
                  <GI k="cv" />
                </button>
                <button className="prw-cbtn" type="button" disabled={saving} onClick={close}>
                  Cancel
                </button>
              </>
            ) : (
              <span className="prw-sum" />
            )}
            <button className="prw-cbtn pri" type="button" disabled={saving || ai.working || (screen === 'main' && !name.trim())} onClick={() => void save()}>
              {screen !== 'main' ? 'Done' : creating ? 'Create' : 'Save'}
            </button>
          </footer>
        </div>
      )}
    </ClaviaDialog>
  )
}

/** One person: the initials badge, the name, and the email under it when known. */
function Who({ name, initials, email }: { name: string; initials: string; email?: string }) {
  return (
    <>
      <span className="prw-av" aria-hidden="true">
        {initials}
      </span>
      <span className="prw-n">
        <b>{name}</b>
        {email && <small>{email}</small>}
      </span>
    </>
  )
}

/** Add people: the app's users the search finds, the ones already on the list left out. */
function PeoplePicker({ exclude, onAdd }: { exclude: string[]; onAdd: (u: { id: string; name: string }) => void }) {
  const owner = useContext(DialogEscapeOwner)
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const [act, setAct] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const ex = useMemo(() => exclude.filter(Boolean), [exclude])
  const found = usePeoplePicker(q, ex, open)
  useEffect(() => setAct(0), [q])
  useEffect(() => {
    // the people screen opens to add someone
    const t = setTimeout(() => input.current?.focus(), 0)
    return () => clearTimeout(t)
  }, [])
  const add = (u: { id: string; name: string }) => {
    onAdd(u)
    setQ('')
    setOpen(false)
    input.current?.focus()
  }
  const n = found.people.length
  // with nothing typed and nobody to suggest, the list stays shut
  const showList = open && (n > 0 || !!q.trim() || found.loading || !!found.error)
  return (
    <div className="prw-addw">
      <label className="prw-add">
        <GI k="search" />
        <input
          ref={input}
          placeholder="Add people by name or email"
          aria-label="Add people"
          role="combobox"
          aria-expanded={showList}
          aria-autocomplete="list"
          value={q}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          onChange={(e) => {
            setQ(e.target.value)
            setOpen(true)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
              e.preventDefault()
              if (!open) return setOpen(true)
              if (n) setAct((a) => Math.max(0, Math.min(n - 1, a + (e.key === 'ArrowDown' ? 1 : -1))))
            } else if (e.key === 'Enter' && !e.metaKey && !e.ctrlKey && showList && found.people[act]) {
              e.preventDefault()
              e.stopPropagation()
              add(found.people[act]!)
            } else if (e.key === 'Escape' && showList) {
              // the list's Escape: the window waits for the next one (data-own-escape below)
              e.preventDefault()
              setOpen(false)
            }
          }}
        />
      </label>
      {showList && (
        <div className="prw-dd" role="listbox" aria-label="People" data-own-escape={owner ?? undefined} onMouseDown={(e) => e.preventDefault()}>
          {found.loading ? (
            <p className="prw-none3">Searching…</p>
          ) : found.error ? (
            <p className="prw-none3" role="alert">
              Couldn’t load people. Try again in a moment.
            </p>
          ) : !n ? (
            <p className="prw-none3">No one matches “{q.trim()}”</p>
          ) : (
            found.people.map((u, i) => (
              <button
                key={u.id}
                type="button"
                role="option"
                aria-selected={i === act}
                className={`prw-pr2${i === act ? ' k' : ''}`}
                onMouseMove={() => i !== act && setAct(i)}
                onClick={() => add(u)}
              >
                <Who name={u.name} initials={initialsOf(u.name)} email={u.subtitle} />
              </button>
            ))
          )}
        </div>
      )}
    </div>
  )
}
