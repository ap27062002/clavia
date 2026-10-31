// What the platform's Copilot block decides from an agent's messages, as plain functions,
// so Clavia's own thread behaves the same while it looks like the prototype. Each rule
// names where the block keeps it (app-builder-sdk dist, CopilotBlockExport / index /
// useOpenArtifact).
import type { CopilotMessage } from '@unifyapps/app-builder-sdk/hooks/copilot'

/** One question the agent asked, as `additional.clarifications[]` carries it. */
export interface Clarification {
  question: string
  options?: string[]
  /** more than one option may be picked */
  multiple?: boolean
}

/** What the person did with one question: the block's per-question state. */
export interface ClarificationAnswer {
  selectedOptions: string[]
  customAnswer: string
  isSkipped: boolean
}

export const NO_ANSWER: ClarificationAnswer = { selectedOptions: [], customAnswer: '', isSkipped: false }
/** The block's word for a question left unanswered. */
export const NO_PREFERENCE = '[No preference]'
export const CLARIFICATION_RESPONSE = 'CLARIFICATION_RESPONSE'

type Additional = {
  internalMessageType?: string
  clarifications?: unknown
  followups?: unknown
  activity?: unknown
  displayMode?: string
  streamingInProgress?: unknown
}
const additionalOf = (m: CopilotMessage) => (m.additional ?? {}) as Additional
const typeOf = (m: CopilotMessage) => m.internalType ?? additionalOf(m).internalMessageType

/** An activity row (`internalMessageType: 'Activity'` or `additional.activity`). */
export const isActivity = (m: CopilotMessage) => typeOf(m) === 'Activity' || !!additionalOf(m).activity

/** The block's `isClarificationMessage`. */
export function clarificationsIn(m: CopilotMessage): Clarification[] {
  const c = additionalOf(m).clarifications
  if (!Array.isArray(c)) return []
  return c.filter((q): q is Clarification => !!q && typeof (q as Clarification).question === 'string')
}

/** `streamingInProgress` comes as a boolean, or as the strings "true" / "false". */
export function isStreamingMessage(m: CopilotMessage) {
  const s = m.isStreaming ?? additionalOf(m).streamingInProgress
  return s === true || s === 'true'
}

/**
 * The questions the card shows, and the message they belong to: the last message that is
 * not an activity row. Canvas display mode hands them to the page instead, so none here.
 */
export function pendingClarifications(all: CopilotMessage[]): { messageId: string; questions: Clarification[] } | undefined {
  const last = [...all].reverse().find((m) => !isActivity(m))
  if (!last || additionalOf(last).displayMode === 'canvas') return undefined
  const questions = clarificationsIn(last)
  return questions.length ? { messageId: last.messageId, questions } : undefined
}

/** The card's answer message (`tht`): "Q: …\nA: …" per question, blank line between. */
export function clarificationText(questions: Clarification[], answers: ClarificationAnswer[]): string {
  return questions
    .map((q, i) => {
      const a = answers[i] ?? NO_ANSWER
      const said = [...a.selectedOptions, ...(a.customAnswer.trim() ? [a.customAnswer.trim()] : [])]
      return `Q: ${q.question}\nA: ${a.isSkipped || !said.length ? NO_PREFERENCE : said.join(', ')}`
    })
    .join('\n\n')
}

/**
 * An answer message read back into its pairs (`l$e`): it must start with "Q: "; each "Q: "
 * line opens a pair, the first "A: " starts its answer and later lines continue it.
 * Undefined when it does not parse, and the bubble shows the text as it is.
 */
export function parseClarificationText(text: string): { question: string; answer: string }[] | undefined {
  const t = text.replace(/\r\n?/g, '\n')
  if (!t.startsWith('Q: ')) return undefined
  const out: { question: string; answer: string }[] = []
  let cur: { question: string; answer: string; inAnswer: boolean } | null = null
  for (const line of t.split('\n')) {
    if (line.startsWith('Q: ')) {
      if (cur) out.push({ question: cur.question, answer: cur.answer })
      cur = { question: line.slice(3), answer: '', inAnswer: false }
    } else if (!cur) return undefined
    else if (!cur.inAnswer && line.startsWith('A: ')) {
      cur.answer = line.slice(3)
      cur.inAnswer = true
    } else if (cur.inAnswer) cur.answer += `\n${line}`
    else cur.question += `\n${line}`
  }
  if (cur) out.push({ question: cur.question, answer: cur.answer })
  return out.length ? out.map((p) => ({ question: p.question.trim(), answer: p.answer.trim() })) : undefined
}

export const isClarificationResponse = (m: CopilotMessage) => typeOf(m) === CLARIFICATION_RESPONSE

/** Follow-up prompts on a reply (`additional.followups`). */
export function followupsOf(m: CopilotMessage): string[] {
  const f = additionalOf(m).followups
  return Array.isArray(f) ? f.filter((x): x is string => typeof x === 'string' && !!x.trim()) : []
}

/**
 * Whether the agent has handed the turn back and waits on the person (`getIsAwaitingUserInput`):
 * walking back, a question card means yes; otherwise the first message that is not a
 * thought decides — an interactive embedded interface means yes.
 */
export function isAwaitingUser(all: CopilotMessage[]): boolean {
  for (let i = all.length - 1; i >= 0; i--) {
    const m = all[i]!
    if (clarificationsIn(m).length) return true
    if (m.isThought) continue
    const ui = (m as { interfaceDetails?: { interfaceId?: string; whitelistInteractions?: boolean } }).interfaceDetails
    return !!(ui?.interfaceId && ui.whitelistInteractions)
  }
  return false
}

/** Inline citation markers (`$$[1,2]$$`) as the thread's own `[n]` chips. */
export const citeMarkers = (text: string) => text.replace(/\$\$\[([\d,\s]+)\]\$\$/g, (_, ns: string) => ns.split(',').map((n) => `[${n.trim()}]`).join(''))
