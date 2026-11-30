// @vitest-environment happy-dom
// The copilot box with pills inside the text (prototype/chat-input-v1 #ta, LB-1562): it draws its
// value, reads typing back, puts a pill where the @query was, takes a pill whole on Backspace and
// pastes plain text only. Offsets are plain text, a pill counting as its `@<label>`.
import { act, createElement, createRef, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import RichInput, { type RichInputHandle } from './RichInput'
import { plainText } from './richDoc'
import { caretOffset, readDoc, renderDoc, setCaret } from './richDom'
import type { Doc, Mention } from './types'

const nda: Mention = { kind: 'playbook', id: 'pb1', label: 'NDA' }
const grace: Mention = { kind: 'person', id: 'u1', label: 'Grace Hopper' }

let root: Root
let host: HTMLElement
let changes: Doc[]
let keys: string[]
const handle = createRef<RichInputHandle>()

function Harness({ start }: { start: Doc }) {
  const [doc, setDoc] = useState<Doc>(start)
  return createElement(RichInput, {
    ref: handle,
    value: doc,
    placeholder: 'Ask anything',
    ariaLabel: 'Ask',
    onKeyDown: (e: { key: string }) => void keys.push(e.key),
    onChange: (d: Doc) => {
      changes.push(d)
      setDoc(d)
    },
  })
}

const box = () => document.querySelector<HTMLDivElement>('[role="textbox"]')!

async function mount(start: Doc = []) {
  await act(async () => root.render(createElement(Harness, { start })))
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  changes = []
  keys = []
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('RichInput', () => {
  it('draws an empty box with its placeholder, and a value with its pills', async () => {
    await mount()
    expect(box().getAttribute('data-ph')).toBe('Ask anything')
    expect(box().getAttribute('aria-multiline')).toBe('true')
    expect(box().childNodes.length).toBe(0)
    await act(async () => root.render(createElement(Harness, { key: 'b', start: [{ t: 'text', v: 'ask ' }, { t: 'mention', m: grace }] })))
    const pill = box().querySelector<HTMLElement>('.ri-pill')!
    expect(pill.getAttribute('contenteditable')).toBe('false')
    expect(pill.dataset).toMatchObject({ kind: 'person', id: 'u1', label: 'Grace Hopper' })
    expect(pill.querySelector('.ri-pill-t')!.textContent).toBe('Grace Hopper')
    expect(pill.querySelector('.ri-pill-av')!.textContent).toBe('GH')
    expect(handle.current!.value).toBe('ask @Grace Hopper')
  })

  it('reads typing back on input', async () => {
    await mount()
    box().appendChild(document.createTextNode('hello'))
    await act(async () => box().dispatchEvent(new Event('input', { bubbles: true })))
    expect(changes.at(-1)).toEqual([{ t: 'text', v: 'hello' }])
  })

  it('empties a box left with only a stray <br>, so the placeholder shows', async () => {
    await mount()
    box().appendChild(document.createElement('br'))
    await act(async () => box().dispatchEvent(new Event('input', { bubbles: true })))
    expect(box().innerHTML).toBe('')
    expect(changes.at(-1)).toEqual([])
  })

  it('puts a pill where the @query was, the caret after its space', async () => {
    await mount([{ t: 'text', v: 'see @nd' }])
    await act(async () => handle.current!.focus())
    await act(async () => handle.current!.insertMention(nda, 4, 7))
    expect(plainText(changes.at(-1)!)).toBe('see @NDA ')
    expect(box().querySelectorAll('.ri-pill').length).toBe(1)
    expect(box().querySelector('.ri-pill-ic svg')).not.toBeNull()
    expect(handle.current!.caret()).toBe(9)
    expect(caretOffset(box())).toBe(9)
  })

  it('puts several pills at once, two of one name as two, the caret after them before any frame', async () => {
    const tpl: Mention = { kind: 'template', id: 't1', label: 'NDA' }
    await mount([{ t: 'text', v: 'a b' }])
    await act(async () => handle.current!.focus())
    act(() => handle.current!.insertMentions([nda, tpl], 2, 2))
    // no frame has run: a word inserted now lands after the pills, never before them
    expect(caretOffset(box())).toBe(2 + 5 + 5)
    expect(changes.at(-1)).toEqual([{ t: 'text', v: 'a ' }, { t: 'mention', m: nda }, { t: 'text', v: ' ' }, { t: 'mention', m: tpl }, { t: 'text', v: ' b' }])
  })

  it('keeps @label typed by hand as text, without redrawing under the caret', async () => {
    await mount([{ t: 'mention', m: nda }, { t: 'text', v: ' ' }])
    const typed = box().childNodes[1] as Text
    typed.data = ' @NDA'
    await act(async () => box().dispatchEvent(new Event('input', { bubbles: true })))
    expect(changes.at(-1)).toEqual([{ t: 'mention', m: nda }, { t: 'text', v: ' @NDA' }])
    expect(box().querySelectorAll('.ri-pill').length).toBe(1)
    expect(box().childNodes[1]).toBe(typed)
  })

  it('leaves a key inside an IME composition to the IME, never the parent', async () => {
    await mount([{ t: 'text', v: 'ab' }])
    await act(async () => handle.current!.focusEnd())
    await act(async () => box().dispatchEvent(new Event('compositionstart', { bubbles: true })))
    await act(async () => box().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })))
    expect(keys).toEqual([])
    await act(async () => box().dispatchEvent(new Event('compositionend', { bubbles: true })))
    await act(async () => box().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true })))
    expect(keys).toEqual(['Enter'])
  })

  it('takes a pill whole on Backspace', async () => {
    await mount([{ t: 'text', v: 'a ' }, { t: 'mention', m: nda }, { t: 'text', v: 'b' }])
    await act(async () => handle.current!.focus())
    await act(async () => handle.current!.setCaret(6))
    const ev = new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true, cancelable: true })
    await act(async () => box().dispatchEvent(ev))
    expect(ev.defaultPrevented).toBe(true)
    expect(changes.at(-1)).toEqual([{ t: 'text', v: 'a b' }])
    expect(box().querySelector('.ri-pill')).toBeNull()
    expect(handle.current!.caret()).toBe(2)
  })

  it('leaves Backspace to the browser away from a pill', async () => {
    await mount([{ t: 'text', v: 'abc' }])
    await act(async () => handle.current!.focus())
    await act(async () => handle.current!.setCaret(2))
    const ev = new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true, cancelable: true })
    await act(async () => box().dispatchEvent(ev))
    expect(ev.defaultPrevented).toBe(false)
  })

  it('pastes plain text only, at the caret', async () => {
    await mount([{ t: 'text', v: 'ab' }])
    await act(async () => handle.current!.focus())
    await act(async () => handle.current!.setCaret(1))
    const ev = new Event('paste', { bubbles: true, cancelable: true }) as Event & { clipboardData: unknown }
    ev.clipboardData = { getData: (k: string) => (k === 'text/plain' ? 'X\r\nY' : '<b>X</b>') }
    await act(async () => box().dispatchEvent(ev))
    expect(ev.defaultPrevented).toBe(true)
    expect(changes.at(-1)).toEqual([{ t: 'text', v: 'aX\nYb' }])
    expect(box().querySelector('b')).toBeNull()
    expect(handle.current!.caret()).toBe(4)
  })

  it('makes a newline on Shift+Enter, and lets the parent take Enter first', async () => {
    await mount([{ t: 'text', v: 'ab' }])
    await act(async () => handle.current!.focusEnd())
    await act(async () => box().dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', shiftKey: true, bubbles: true, cancelable: true })))
    expect(changes.at(-1)).toEqual([{ t: 'text', v: 'ab\n' }])
    expect(handle.current!.caret()).toBe(3)
  })

  it('keeps a selection asked for while unfocused, as a textarea does', async () => {
    await mount([{ t: 'text', v: 'hello' }])
    handle.current!.setSelectionRange(1, 3)
    expect([handle.current!.selectionStart, handle.current!.selectionEnd]).toEqual([1, 3])
    await act(async () => handle.current!.focus())
    expect([handle.current!.selectionStart, handle.current!.selectionEnd]).toEqual([1, 3])
  })

  it('inserts text at an offset, for dictation', async () => {
    await mount([{ t: 'mention', m: nda }, { t: 'text', v: ' b' }])
    await act(async () => handle.current!.insertText('X', 4))
    expect(plainText(changes.at(-1)!)).toBe('@NDAX b')
  })

  it('blocks a dropped file from landing in the text', async () => {
    await mount()
    const over = new Event('dragover', { bubbles: true, cancelable: true }) as Event & { dataTransfer: unknown }
    over.dataTransfer = { types: ['Files'] }
    const drop = new Event('drop', { bubbles: true, cancelable: true }) as Event & { dataTransfer: unknown }
    drop.dataTransfer = { types: ['Files'] }
    await act(async () => {
      box().dispatchEvent(over)
      box().dispatchEvent(drop)
    })
    expect(over.defaultPrevented).toBe(true)
    expect(drop.defaultPrevented).toBe(true)
  })
})

describe('richDom', () => {
  const icon = () => '<svg></svg>'
  it('reads the browser shapes: <div> lines, <br>, no-break and zero-width spaces', () => {
    const el = document.createElement('div')
    el.innerHTML = 'one<div>two x</div><div><br></div><div>th​ree<br></div>'
    expect(readDoc(el)).toEqual([{ t: 'text', v: 'one\ntwo x\n\nthree' }])
  })
  it('maps offsets both ways across pills and lines', () => {
    const el = document.createElement('div')
    document.body.appendChild(el)
    renderDoc(el, [{ t: 'text', v: 'a\n' }, { t: 'mention', m: nda }, { t: 'text', v: 'bc' }], icon)
    expect(plainText(readDoc(el))).toBe('a\n@NDAbc')
    for (const o of [0, 1, 2, 6, 7, 8]) {
      setCaret(el, o)
      expect(caretOffset(el)).toBe(o)
    }
    // inside a pill snaps to its end
    setCaret(el, 4)
    expect(caretOffset(el)).toBe(6)
  })
  it('keeps a trailing newline readable', () => {
    const el = document.createElement('div')
    renderDoc(el, [{ t: 'text', v: 'a\n' }], icon)
    expect(readDoc(el)).toEqual([{ t: 'text', v: 'a\n' }])
  })
})
