// The copilot box: a contenteditable that behaves like a textarea, so a mention can be a real pill
// inside the text, as the chat input prototype's #ta does (prototype/chat-input-v1/chat-input.html,
// LB-1562). Shift+Enter is a newline, paste is plain text, a dropped file never lands in the text,
// Backspace after a pill takes the whole pill, an emptied box is truly empty so the placeholder
// shows, and the height grows smoothly from one line (30px) to 168px (the PM's cap, LB-920) and then
// scrolls inside itself.
//
// It is controlled, but the DOM stays the source of truth while the person types: the box draws
// `value` only when it reads differently from what is already there (compared by `wireText`), so
// typing never loses the caret, and it never redraws in the middle of an IME composition.
// Every offset is a plain-text offset (a pill counts as its `@<label>`), so the handle is a TextBox.
import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  type ClipboardEvent,
  type DragEvent,
  type FocusEvent,
  type KeyboardEvent,
  type MouseEvent,
} from 'react'

import { mentionIconHtml } from './kindMarks'
import { expandRange, fromPlain, insertMentionsAt, pillBefore, plainText, replaceRange, wireText } from './richDoc'
import { caretOffset, domLength, readDoc, rectAtOffset, renderDoc, selectionOffsets, setSelection } from './richDom'
import type { TextBox } from './textBox'
import type { Doc, Mention, Offset } from './types'

import './rich-input.css'

export interface RichInputProps {
  value: Doc
  onChange: (doc: Doc) => void
  placeholder?: string
  ariaLabel?: string
  autoFocus?: boolean
  readOnly?: boolean
  /** something is working on the box's words (Improve Prompt), told to screen readers */
  busy?: boolean
  /** px; the box scrolls inside itself past this (default 168) */
  maxHeight?: number
  /** px (default 30: one 26px line and the 4px under it, dec.2026-11-29.new-chat-box-holds-one-line) */
  minHeight?: number
  className?: string
  /** called first; when it calls preventDefault the box does nothing more with the key */
  onKeyDown?: (e: KeyboardEvent<HTMLDivElement>) => void
  /** the caret after each input, click and caret move, for the @ scan */
  onCaret?: (offset: Offset) => void
  onFocus?: (e: FocusEvent<HTMLDivElement>) => void
  onBlur?: (e: FocusEvent<HTMLDivElement>) => void
  onClick?: (e: MouseEvent<HTMLDivElement>) => void
  /** what a pill shows before its label; a person's initials or the kind's mark by default */
  iconHtml?: (m: Mention) => string
}

/** The box's handle: a TextBox in plain-text offsets, plus the edits only a box with pills can make. */
export interface RichInputHandle extends TextBox {
  focusEnd(): void
  caret(): Offset
  setCaret(o: Offset): void
  /** put the pill where [from, to) is (the typed `@query`), with one space after it, the caret after that space */
  insertMention(m: Mention, from: Offset, to: Offset): void
  /** the same for several pills, each with its own space; at once, so a key pressed next lands after them */
  insertMentions(ms: readonly Mention[], from: Offset, to: Offset): void
  /** insert plain text at `at`, or over the selection when left out; the caret lands after it */
  insertText(s: string, at?: Offset): void
}

const ZW_G = /[​﻿]/g

const RichInput = forwardRef<RichInputHandle, RichInputProps>(function RichInput(
  {
    value,
    onChange,
    placeholder,
    ariaLabel,
    autoFocus,
    readOnly,
    busy,
    maxHeight = 168,
    minHeight = 30,
    className,
    onKeyDown,
    onCaret,
    onFocus,
    onBlur,
    onClick,
    iconHtml,
  },
  ref,
) {
  const elRef = useRef<HTMLDivElement>(null)
  // the wire of what the DOM holds since the box last drew or read it
  const lastWire = useRef('')
  const composing = useRef(false)
  // the selection the box keeps while it has no focus, as a textarea does
  const savedSel = useRef<[Offset, Offset] | null>(null)
  // a selection asked for while unfocused, put back when the box takes focus
  const pendingSel = useRef<[Offset, Offset] | null>(null)

  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const iconCount = useRef(0)
  const icon = useCallback(
    (m: Mention) => (iconHtml ? iconHtml(m) : mentionIconHtml(m, `ri${uid}-${iconCount.current++}`)),
    [iconHtml, uid],
  )

  const props = useRef({ onChange, onCaret, minHeight, maxHeight })
  props.current = { onChange, onCaret, minHeight, maxHeight }

  const focused = () => {
    const el = elRef.current
    return !!el && el.ownerDocument.activeElement === el
  }

  // the prototype's state(): measure the natural height, then ease from the old height to it
  const grow = useCallback(() => {
    const el = elRef.current
    if (!el) return
    const { minHeight: lo, maxHeight: hi } = props.current
    const prev = el.getBoundingClientRect().height
    el.style.transition = 'none'
    el.style.height = 'auto'
    const target = Math.min(hi, Math.max(lo, el.scrollHeight))
    el.style.height = prev + 'px'
    void el.offsetHeight
    el.style.transition = ''
    el.style.height = target + 'px'
    el.style.overflowY = el.scrollHeight > hi ? 'auto' : 'hidden'
  }, [])

  const placeSel = useCallback((a: Offset, b: Offset) => {
    const el = elRef.current
    if (!el) return
    savedSel.current = [a, b]
    if (focused()) {
      pendingSel.current = null
      setSelection(el, a, b)
    } else pendingSel.current = [a, b]
  }, [])

  const currentSel = useCallback((): [Offset, Offset] => {
    const el = elRef.current
    if (!el) return [0, 0]
    if (focused()) {
      const s = selectionOffsets(el)
      if (s) return s
    }
    const len = domLength(el)
    const s = pendingSel.current ?? savedSel.current ?? [len, len]
    return [Math.min(s[0], len), Math.min(s[1], len)]
  }, [])

  /** Draw a doc the box made itself, put the caret, and tell the parent. */
  const commit = useCallback(
    (doc: Doc, caret: Offset) => {
      const el = elRef.current
      if (!el) return
      renderDoc(el, doc, icon)
      lastWire.current = wireText(doc)
      placeSel(caret, caret)
      grow()
      props.current.onChange(doc)
      props.current.onCaret?.(caret)
    },
    [grow, icon, placeSel],
  )

  // the DOM changed under the person's hands: read it back
  const handleInput = useCallback(() => {
    const el = elRef.current
    if (!el || composing.current) return
    // nothing but a stray <br> or zero-width space left: empty it, so the placeholder shows
    if (!el.querySelector('.ri-pill') && !(el.textContent ?? '').replace(ZW_G, '')) el.innerHTML = ''
    const doc = readDoc(el)
    lastWire.current = wireText(doc)
    grow()
    props.current.onChange(doc)
    props.current.onCaret?.(caretOffset(el))
  }, [grow])

  // plain text at the selection, through the browser's own edit when it has one so Undo keeps it
  const insertPlain = useCallback(
    (text: string) => {
      const el = elRef.current
      if (!el) return
      let done = false
      try {
        done = typeof el.ownerDocument.execCommand === 'function' && el.ownerDocument.execCommand('insertText', false, text)
      } catch {
        done = false
      }
      if (done) return // the browser fires input, and handleInput reads it
      const doc = readDoc(el)
      const [a0, b0] = currentSel()
      const [a] = expandRange(doc, a0, b0)
      commit(replaceRange(doc, a0, b0, fromPlain(text)), a + text.length)
    },
    [commit, currentSel],
  )

  // draw `value` when it is not what the box already holds
  useLayoutEffect(() => {
    const el = elRef.current
    if (!el || composing.current) return
    const w = wireText(value)
    if (w === lastWire.current && w === wireText(readDoc(el))) return
    if (w !== wireText(readDoc(el))) {
      renderDoc(el, value, icon)
      // a value set from outside (a send, Improve Prompt) puts the caret at the end, as focusEnd does
      const len = plainText(value).length
      savedSel.current = [len, len]
      if (focused()) setSelection(el, len, len)
    }
    lastWire.current = w
    grow()
  }, [value, icon, grow])

  // keep the selection a textarea would remember while the box has no focus; a caret moved by a
  // click or an arrow key is told too, so an open @ menu follows it
  useEffect(() => {
    const el = elRef.current
    if (!el) return
    const doc = el.ownerDocument
    const onSel = () => {
      if (doc.activeElement !== el) return
      const s = selectionOffsets(el)
      if (!s) return
      savedSel.current = s
      if (s[0] === s[1] && !composing.current) props.current.onCaret?.(s[0])
    }
    doc.addEventListener('selectionchange', onSel)
    return () => doc.removeEventListener('selectionchange', onSel)
  }, [])

  useEffect(() => {
    if (autoFocus) elRef.current?.focus()
  }, [autoFocus])

  useImperativeHandle(
    ref,
    (): RichInputHandle => ({
      get value() {
        return elRef.current ? plainText(readDoc(elRef.current)) : ''
      },
      get selectionStart() {
        return currentSel()[0]
      },
      get selectionEnd() {
        return currentSel()[1]
      },
      setSelectionRange: (a, b) => placeSel(Math.min(a, b), Math.max(a, b)),
      focus: (options) => {
        const el = elRef.current
        if (!el) return
        el.focus(options)
        // a contenteditable forgets its caret on blur; put back the one a textarea would keep
        const sel = el.ownerDocument.getSelection()
        const inside = !!sel && sel.rangeCount > 0 && el.contains(sel.getRangeAt(0).startContainer)
        if (pendingSel.current || !inside) {
          const s = pendingSel.current ?? savedSel.current ?? [domLength(el), domLength(el)]
          pendingSel.current = null
          setSelection(el, s[0], s[1])
          savedSel.current = s
        }
      },
      get el() {
        return elRef.current as HTMLElement
      },
      rectAt: (o) => (elRef.current ? rectAtOffset(elRef.current, o) : null),
      focusEnd() {
        const el = elRef.current
        if (!el) return
        const len = domLength(el)
        pendingSel.current = [len, len]
        this.focus({ preventScroll: true })
      },
      caret: () => currentSel()[0],
      setCaret: (o) => placeSel(o, o),
      insertMention(m, from, to) {
        this.insertMentions([m], from, to)
      },
      insertMentions: (ms, from, to) => {
        const el = elRef.current
        if (!el || !ms.length) return
        const r = insertMentionsAt(readDoc(el), from, to, ms)
        commit(r.doc, r.caret)
      },
      insertText: (s, at) => {
        const el = elRef.current
        if (!el) return
        const doc = readDoc(el)
        const [a0, b0] = at == null ? currentSel() : [at, at]
        const [a] = expandRange(doc, a0, b0)
        commit(replaceRange(doc, a0, b0, fromPlain(s)), a + s.length)
      },
    }),
    [commit, currentSel, placeSel],
  )

  const keyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    // a key inside an IME composition (Enter taking a candidate) is the IME's, never the parent's:
    // it would send, and compositionend would then put the sent words back
    if (composing.current || e.nativeEvent.isComposing) return
    onKeyDown?.(e)
    if (e.defaultPrevented || readOnly) return
    if (e.key === 'Enter' && e.shiftKey) {
      e.preventDefault()
      insertPlain('\n')
      return
    }
    if (e.key === 'Backspace' && !e.altKey && !e.metaKey && !e.ctrlKey) {
      const el = elRef.current
      const s = el && selectionOffsets(el)
      if (!el || !s || s[0] !== s[1]) return
      const doc = readDoc(el)
      const p = pillBefore(doc, s[0])
      if (!p) return
      e.preventDefault()
      commit(replaceRange(doc, p.from, p.to, []), p.from)
    }
  }

  const paste = (e: ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (readOnly) return
    const text = e.clipboardData.getData('text/plain').replace(/\r\n?/g, '\n')
    if (text) insertPlain(text)
  }

  // a file dragged over the box is the attachment drop's, never text; let it bubble to that
  const hasFiles = (e: DragEvent) => Array.from(e.dataTransfer?.types ?? []).includes('Files')
  const dragOver = (e: DragEvent<HTMLDivElement>) => {
    if (hasFiles(e)) e.preventDefault()
  }
  // nothing dropped lands in the text, as the prototype's box
  const drop = (e: DragEvent<HTMLDivElement>) => e.preventDefault()

  const focus = (e: FocusEvent<HTMLDivElement>) => {
    const el = elRef.current
    if (el && pendingSel.current) {
      const [a, b] = pendingSel.current
      pendingSel.current = null
      setSelection(el, a, b)
    }
    onFocus?.(e)
  }

  const click = (e: MouseEvent<HTMLDivElement>) => {
    onClick?.(e)
    const el = elRef.current
    if (el) onCaret?.(caretOffset(el))
  }

  return (
    <div
      ref={elRef}
      className={className ? `ri-box ${className}` : 'ri-box'}
      role="textbox"
      aria-multiline="true"
      aria-label={ariaLabel}
      aria-placeholder={placeholder}
      aria-readonly={readOnly || undefined}
      aria-busy={busy || undefined}
      data-ph={placeholder}
      contentEditable={!readOnly}
      suppressContentEditableWarning
      style={{ minHeight, maxHeight }}
      onInput={handleInput}
      onKeyDown={keyDown}
      onPaste={paste}
      onDragOver={dragOver}
      onDrop={drop}
      onCompositionStart={() => {
        composing.current = true
      }}
      onCompositionEnd={() => {
        composing.current = false
        handleInput()
      }}
      onMouseDown={() => {
        // a click places its own caret
        pendingSel.current = null
      }}
      onFocus={focus}
      onBlur={(e) => {
        // selectionchange lands after the focus has gone, so the caret is read here, while the
        // selection is still the box's; a window opened from the bar puts its picks there
        const s = selectionOffsets(e.currentTarget)
        if (s) savedSel.current = s
        onBlur?.(e)
      }}
      onClick={click}
    />
  )
})

export default RichInput
