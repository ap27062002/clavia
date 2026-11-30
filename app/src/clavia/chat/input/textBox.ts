// What Composer asks of its text box, whichever box it draws: the plain <textarea> every other
// screen keeps, or the copilot box's RichInput, whose pills sit inside the text. Both speak in
// plain-text offsets (a pill counts as its `@<label>`), so the @ scan, dictation, Improve Prompt's
// undo and the caret moves read the same either way, as the prototype's #ta does for its textarea
// code (prototype/chat-input-v1, LB-1562).

export interface TextBox {
  readonly value: string
  readonly selectionStart: number
  readonly selectionEnd: number
  setSelectionRange(from: number, to: number): void
  focus(options?: FocusOptions): void
  /** the drawn element, for layout reads (menu placement, the dictation mirror) */
  readonly el: HTMLElement
  /** where a plain-text offset sits on screen, for the @ menu */
  rectAt(offset: number): { top: number; left: number; height: number } | null
}

/** A <textarea> as a TextBox; its caret rectangle is measured on a hidden copy. */
export function textareaBox(el: HTMLTextAreaElement, caretRect: (el: HTMLTextAreaElement, at: number) => { top: number; left: number; line: number }): TextBox {
  return {
    get value() {
      return el.value
    },
    get selectionStart() {
      return el.selectionStart
    },
    get selectionEnd() {
      return el.selectionEnd
    },
    setSelectionRange: (a, b) => el.setSelectionRange(a, b),
    focus: (o) => el.focus(o),
    el,
    rectAt: (at) => {
      const p = caretRect(el, at)
      const r = el.getBoundingClientRect()
      return { top: r.top + p.top, left: r.left + p.left, height: p.line }
    },
  }
}
