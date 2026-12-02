// Using a prompt from the library: it fills the box, and its first [placeholder] is selected so the
// next keystroke replaces it; a prompt with none leaves the caret at its end
// (chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder).
import { useCallback, type RefObject } from 'react'
import type { TextBox } from '@/clavia/chat/input/textBox'
import { firstPlaceholder } from '@/data/prompts'

export function usePromptFill(box: RefObject<TextBox | null>, setText: (t: string) => void) {
  return useCallback(
    (body: string) => {
      setText(body)
      // after React has put the words in the box
      requestAnimationFrame(() => {
        const b = box.current
        if (!b) return
        const at = firstPlaceholder(body) ?? { from: body.length, to: body.length }
        b.focus()
        b.setSelectionRange(at.from, at.to)
      })
    },
    [box, setText],
  )
}
