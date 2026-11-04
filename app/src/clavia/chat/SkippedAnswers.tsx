// A skipped question reads "Skipped" in the sent answers, as the prototype's recap has it
// (prototype/src/agents-chats.js "answers[i] == null ? 'Skipped'"), not the copilot's
// "[No preference]" (LB-469).
//
// "[No preference]" is the word the copilot sends the agent for an unanswered question, so the
// sent text keeps it; only what the person sees changes. The copilot draws each answer as its
// own node, which its React owns: that node is hidden, and a line of OUR own goes after it.
import { useEffect, type RefObject } from 'react'
import { NO_PREFERENCE } from '@/clavia/chat/agentChat'

/** The copilot's answer cell under one question in a sent answer message. */
const ANSWER = 'p[data-copilot-role="clarification-response"][data-color="text-primary"]'
const OURS = 'lb-skipped'

/** Marks every skipped answer under `root`, and unmarks one whose text has since changed. */
export function markSkipped(root: HTMLElement) {
  // a line of ours whose answer cell the copilot has since redrawn or removed goes too, so a
  // stray "Skipped" never sits under another question
  root.querySelectorAll<HTMLElement>(`.${OURS}`).forEach((line) => {
    const cell = line.previousElementSibling
    if (!cell?.matches(ANSWER) || !cell.hasAttribute('data-lb-skipped')) line.remove()
  })
  root.querySelectorAll<HTMLElement>(ANSWER).forEach((cell) => {
    const skipped = cell.textContent?.trim() === NO_PREFERENCE
    const next = cell.nextElementSibling
    const ours = next?.classList.contains(OURS) ? next : null
    if (skipped && !ours) {
      cell.setAttribute('data-lb-skipped', '')
      const line = document.createElement('p')
      line.className = `${cell.className} ${OURS}`
      line.textContent = 'Skipped'
      cell.after(line)
    } else if (!skipped && ours) {
      cell.removeAttribute('data-lb-skipped')
      ours.remove()
    }
  })
}

export default function SkippedAnswers({ root }: { root: RefObject<HTMLElement | null> }) {
  useEffect(() => {
    const el = root.current
    if (!el) return
    markSkipped(el)
    const watch = new MutationObserver(() => markSkipped(el))
    watch.observe(el, { childList: true, subtree: true, characterData: true })
    return () => watch.disconnect()
  }, [root])
  return null
}
