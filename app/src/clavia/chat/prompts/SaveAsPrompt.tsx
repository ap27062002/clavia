// Save as prompt on the first-turn bar, after Improve prompt (proto:chat-input-v1/chat-input.html
// "Save as prompt"). It shows only once the box holds 20 characters or more. It hides again when those
// words are already a prompt in the library, and it never shows on the docked bar. The first time it
// appears, its tooltip shows by itself for two seconds. Pointing at any other bar button hides that
// tooltip. A click opens the prompt window (PromptEditor) as New prompt, with the box's words in it
// and the caret in the body. The window has the sharing screens: Only me, Restricted, Everyone.
// One Save writes the words, the scope and the people together (LB | Prompt Save).
//
// The book does not have this control yet (feature-chat-composer q.chat-composer-bar-labels): Composer
// should draw it only once a slice puts it in the book.
import { useEffect, useRef, useState } from 'react'
import { usePromptList, type Prompt } from '@/data/prompts'
import PromptEditor from './PromptEditor'
import { usePromptAccess } from './usePromptAccess'
import { SAVE_AS_PROMPT_LABEL, SAVE_AS_PROMPT_MIN_CHARS, TIP_DELAY_MS, TIP_SHOW_MS, inLibrary, saveAsPromptShown, tipStep } from './savePromptRules'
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
  const long = text.trim().length >= SAVE_AS_PROMPT_MIN_CHARS
  // the library's first page (the same one Prompts opens with), read once the words are long enough
  const lib = usePromptList('', allowed && long && !docked)
  const [savedBody, setSavedBody] = useState<string | null>(null)
  const [editing, setEditing] = useState<string | null>(null)
  const [tip, setTip] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const known = inLibrary(text, [...lib.pinned, ...lib.rest, ...(savedBody ? [{ body: savedBody }] : [])])
  const on = saveAsPromptShown({ text, docked, allowed, known })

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
