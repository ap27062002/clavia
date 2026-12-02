// New Chat's model picker (LB-1562, Harshal Kotti 2026-12-01), drawn as the chat input prototype's
// (proto:chat-input-v1/chat-input.html `#mdl2` and `#mdlmenu`): "Auto ⌄" at the right of the row
// under the box, opposite "Prompts ⌄". Its menu lists Auto, a divider, then the tenant's enabled
// models, each with its name and a one-line description, the current one ticked. It opens downward
// and right-aligned; where there is no room under it (the docked box) its foot sits just above it.
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { isOutsideMenu } from '@/lib/menuOutside'
import type { ChatModel } from '@/data/chatModels'
import { GI } from './prompts/protoIcons'
import { AUTO, AUTO_TEXT } from '@/data/modelPick'

const AutoMark = () => (
  <span className="mdl-mark mdl-auto" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4.5 7.5h3.2l8.6 9h3.2M4.5 16.5h3.2l2.6-2.7M13.7 10.2l2.6-2.7h3.2M17 5l2.5 2.5L17 10M17 14l2.5 2.5L17 19" />
    </svg>
  </span>
)

/** A model with no icon of its own wears the prototype's plain mark. */
const ModelMark = ({ m }: { m: ChatModel }) =>
  m.iconUrl ? (
    <img className="mdl-mark" src={m.iconUrl} alt="" />
  ) : (
    <span className="mdl-mark mdl-plain" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10Z" />
      </svg>
    </span>
  )

const Tick = () => (
  <svg className="mdl-tick" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 12.5l4.5 4.5L19 7" />
  </svg>
)

export default function ModelPicker({
  models,
  pick,
  onPick,
}: {
  /** the tenant's enabled models; the host draws no picker when there are none */
  models: ChatModel[]
  /** the current pick: AUTO or a model id */
  pick: string
  onPick: (id: string) => void
}) {
  const [open, setOpen] = useState(false)
  const btn = useRef<HTMLButtonElement>(null)
  const menu = useRef<HTMLDivElement>(null)
  const current = models.find((m) => m.id === pick)
  const label = current?.name || AUTO_TEXT.name
  const rows: { id: string; name: string; description?: string; mark: React.ReactNode }[] = [
    { id: AUTO, name: AUTO_TEXT.name, description: AUTO_TEXT.description, mark: <AutoMark /> },
    ...models.map((m) => ({ id: m.id, name: m.name || m.id, description: m.description, mark: <ModelMark m={m} /> })),
  ]

  const close = (refocus: boolean) => {
    setOpen(false)
    if (refocus) btn.current?.focus()
  }

  // placed against the button: under it, right-aligned; where the window is too short it is pinned
  // where it fits and scrolls inside itself, never flipped upward (the prototype's place();
  // chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard)
  useLayoutEffect(() => {
    const m = menu.current
    const a = btn.current
    if (!open || !m || !a) return
    const r = a.getBoundingClientRect()
    m.style.maxHeight = ''
    const h = Math.min(m.scrollHeight, innerHeight - 24)
    let top = r.bottom + 6
    if (top + h > innerHeight - 12) top = Math.max(12, innerHeight - 12 - h)
    m.style.maxHeight = `${Math.round(innerHeight - 12 - top)}px`
    m.style.overflow = 'auto'
    m.style.top = `${Math.round(top)}px`
    m.style.left = `${Math.round(Math.max(12, Math.min(r.right - m.offsetWidth, innerWidth - 12 - m.offsetWidth)))}px`
    // the hand lands on the current row
    m.querySelector<HTMLButtonElement>('[aria-checked="true"]')?.focus({ preventScroll: true })
  }, [open])

  // a press outside closes it; the button toggles it itself
  useEffect(() => {
    if (!open) return
    const down = (e: MouseEvent) => {
      if (isOutsideMenu(e.target as Node, [menu.current, btn.current])) setOpen(false)
    }
    document.addEventListener('mousedown', down)
    return () => document.removeEventListener('mousedown', down)
  }, [open])

  // the standard menu keys, as the + menu: arrows walk the rows, Enter presses one (the row is a
  // button), Escape closes and hands the focus back to the button, Tab leaves and closes
  const keys = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      e.stopPropagation()
      close(true)
      return
    }
    if (e.key === 'Tab') {
      close(false)
      return
    }
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'Home' && e.key !== 'End') return
    e.preventDefault()
    const list = [...e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]')]
    if (!list.length) return
    const n = list.length
    const at = list.indexOf(document.activeElement as HTMLButtonElement)
    const next =
      e.key === 'Home' ? 0 : e.key === 'End' ? n - 1 : at < 0 ? (e.key === 'ArrowDown' ? 0 : n - 1) : (at + (e.key === 'ArrowDown' ? 1 : n - 1)) % n
    list[next]!.focus()
    list[next]!.scrollIntoView?.({ block: 'nearest' })
  }

  return (
    <>
      <button
        ref={btn}
        type="button"
        className={`ask-model${open ? ' on' : ''}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Model: ${label}`}
        onMouseDown={(e) => e.preventDefault()}
        onClick={(e) => {
          e.stopPropagation()
          setOpen((o) => !o)
        }}
        onKeyDown={(e) => {
          if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && !open) {
            e.preventDefault()
            setOpen(true)
          }
        }}
      >
        <span className="ask-model-t">{label}</span>
        <span className="ask-model-cv">
          <GI k="cv" />
        </span>
      </button>
      {open &&
        createPortal(
          <div className="ask-mdlmenu" role="menu" aria-label="Model" ref={menu} onKeyDown={keys} onClick={(e) => e.stopPropagation()}>
            {rows.map((r, i) => (
              <Fragment key={r.id}>
                {i === 1 && <div className="mdl-sep" role="separator" />}
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={r.id === pick}
                  className={`mdl-row${r.id === pick ? ' cur' : ''}`}
                  onClick={() => {
                    onPick(r.id)
                    close(true)
                  }}
                >
                  {r.mark}
                  <span className="mdl-t">
                    <span className="mdl-n">{r.name}</span>
                    {r.description && <small className="mdl-d">{r.description}</small>}
                  </span>
                  <Tick />
                </button>
              </Fragment>
            ))}
          </div>,
          document.querySelector('.cv-app') ?? document.body,
        )}
    </>
  )
}
