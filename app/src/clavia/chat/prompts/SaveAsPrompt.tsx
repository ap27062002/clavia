// Save as prompt on the first-turn bar, after Improve prompt (proto:chat-input-v1/chat-input.html
// "Save as prompt"). It shows only once the box holds 20 characters or more. It hides again when those
// words are already a prompt in the library, and it never shows on the docked bar. The first time it
// appears, its tooltip shows by itself for two seconds. Pointing at any other bar button hides that
// tooltip. A click opens the prompt window (PromptEditor) as New prompt, with the box's words in it
// and the caret in the body. The window has the sharing screens: Only me, Restricted, Everyone.
// One Save writes the words, the scope and the people together (LB | Prompt Save).
//
// Book: feat.chat-composer.scope.save-offer and
// chat-thread.use-the-prompt-library.r.save-as-prompt-shows-once-the-box-holds-enough-words. The
// "already a prompt" check searches the whole library for the box's words, and the button stays
// hidden until that search answers.
import { useEffect, useRef, useState } from 'react'
import { searchParam, usePromptList, type Prompt } from '@/data/prompts'
import PromptEditor from './PromptEditor'
import { usePromptAccess } from './usePromptAccess'
import { SAVE_AS_PROMPT_LABEL, SAVE_AS_PROMPT_MIN_CHARS, SAVE_AS_PROMPT_SEARCH_MS, TIP_DELAY_MS, TIP_SHOW_MS, inLibrary, libraryCheckPending, saveAsPromptShown, tipStep } from './savePromptRules'
import './prompts.css'

export default function SaveAsPrompt({
  text,
  disabled = false,
  docked,
  onSaved,
}: {
  /** the box's words as plain text, a pill read as `@Label` */
  text: string
  /** the box cannot be saved from now (sending, improving); the button stays, greyed */
  disabled?: boolean
  /** the docked (mini) bar under a conversation, where the prototype never draws it */
  docked: boolean
  /** a save landed: the saved prompt, or null when the server's answer carried no id */
  onSaved?: (p: Prompt | null) => void
}) {
  const { allowed } = usePromptAccess()
  // the library searched for the box's words once they rest; the server matches name or body, so a
  // prompt whose body is these words is always in the answer, wherever it sits in the library
  const words = searchParam(text)
  const [searched, setSearched] = useState(words)
  useEffect(() => {
    const t = window.setTimeout(() => setSearched(words), SAVE_AS_PROMPT_SEARCH_MS)
    return () => clearTimeout(t)
  }, [words])
  const lib = usePromptList(searched, allowed && !docked && searched.length >= SAVE_AS_PROMPT_MIN_CHARS)
  const pending = libraryCheckPending({ text, searched, loading: lib.loading, stale: lib.stale })
  const [savedBody, setSavedBody] = useState<string | null>(null)
  const [editing, setEditing] = useState<string | null>(null)
  const [tip, setTip] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const known = inLibrary(text, [...lib.pinned, ...lib.rest, ...(savedBody ? [{ body: savedBody }] : [])])
  // the last draw's state, kept while the person types so the button does not blink per key
  const shown = useRef(false)
  const on = saveAsPromptShown({ text, docked, allowed, known, pending, was: shown.current })
  shown.current = on

  // the tooltip shows by itself once, when the button first appears
  const flash = useRef({ flashed: false, was: false })
  useEffect(() => {
    const s = tipStep({ ...flash.current, on, text })
    flash.current = { flashed: s.flashed, was: on }
    if (!on) {
      setTip(false)
      return
    }
    if (!s.flash) return
    let hide = 0
    const show = window.setTimeout(() => {
      setTip(true)
      hide = window.setTimeout(() => setTip(false), TIP_SHOW_MS)
    }, TIP_DELAY_MS)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
    }
    // the words matter only to reset the once; the effect runs per show/hide
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, text.trim() === ''])

  // pointing at any other bar button hides that tooltip
  useEffect(() => {
    if (!tip) return
    const bar = btn.current?.closest('.askbar')
    if (!bar) return
    const over = (e: Event) => {
      const b = (e.target as Element).closest?.('button')
      if (b && b !== btn.current) setTip(false)
    }
    bar.addEventListener('pointerover', over)
    return () => bar.removeEventListener('pointerover', over)
  }, [tip])

  if ((docked || !allowed) && editing === null) return null
  return (
    <>
      {!docked && allowed && (
        <button
          ref={btn}
          type="button"
          className={`iconbtn ask-savep${on ? ' is-shown' : ''}${tip ? ' is-tip' : ''}`}
          aria-label={SAVE_AS_PROMPT_LABEL}
          data-tip={SAVE_AS_PROMPT_LABEL}
          aria-hidden={!on || undefined}
          tabIndex={on ? 0 : -1}
          disabled={disabled && on}
          onMouseDown={(e) => e.preventDefault()}
          onClick={(e) => {
            e.stopPropagation()
            setTip(false)
            const words = text.trim()
            if (!on || !words) return
            setEditing(words)
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 4.5h10a1 1 0 0 1 1 1v14.2l-6-3.8-6 3.8V5.5a1 1 0 0 1 1-1Z" />
            <path d="M12 8.2v5M9.5 10.7h5" />
          </svg>
        </button>
      )}
      {editing !== null && (
        <PromptEditor
          startBody={editing}
          onSaved={(p) => {
            // these words are a prompt now: the button goes at once, before the library reads again
            setSavedBody(p?.body || editing)
            onSaved?.(p)
          }}
          onClose={() => setEditing(null)}
        />
      )}
    </>
  )
}
