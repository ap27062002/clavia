// The prompt window's pure words and rules, every string as proto:chat-input-v1/chat-input.html
// writes it ("function openEditor(p,body)"), so the window can be tested without drawing it.
import type { PromptScope } from '@/data/prompts'

/** The window's title on each of its three screens. */
export function windowTitle(screen: 'main' | 'who' | 'ppl', creating: boolean): string {
  if (screen === 'who') return 'Who can use this prompt?'
  if (screen === 'ppl') return 'Restricted'
  return creating ? 'New prompt' : 'Edit prompt'
}

/** A scope's name: the share button, and the first line of its choice. */
export function scopeName(s: PromptScope, workspace?: string): string {
  if (s === 'ME') return 'Only me'
  if (s === 'RESTRICTED') return 'Restricted'
  return `Everyone at ${workspace?.trim() || 'the workspace'}`
}

/** Each choice's second line on "Who can use this prompt?"; Restricted's names its people once it has some. */
export const SCOPE_HINT: Record<PromptScope, string> = {
  ME: 'Nobody else can see it',
  RESTRICTED: 'Only the people you choose',
  EVERYONE: 'Anyone signed in to your workspace',
}

/** Restricted with nobody on it (proto "Nobody yet — choose who"). */
export const NOBODY_YET_PROTO = 'Nobody yet — choose who'

/** Who it reaches, by first name: "You and Matt", "You, Matt and Grace", "You, Matt, Grace and 3 more". */
export function peopleLine(people: readonly { name: string }[]): string {
  const n = people.map((p) => p.name.trim().split(/\s+/)[0] || p.name)
  if (!n.length) return 'Only you'
  if (n.length === 1) return `You and ${n[0]}`
  if (n.length <= 3) return `You, ${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}`
  return `You, ${n.slice(0, 2).join(', ')} and ${n.length - 2} more`
}

/** The Restricted choice's second line. */
export function restrictedLine(people: readonly { name: string }[]): string {
  return people.length ? peopleLine(people) : SCOPE_HINT.RESTRICTED
}

/** The share button's tooltip: who can see it now. */
export function shareSummary(scope: PromptScope, people: readonly { name: string }[]): string {
  if (scope === 'ME') return SCOPE_HINT.ME
  if (scope === 'EVERYONE') return SCOPE_HINT.EVERYONE
  return people.length ? peopleLine(people) : NOBODY_YET_PROTO
}

/** The share button's words: the scope, and for Restricted how many people are on it. */
export function shareButtonLabel(scope: PromptScope, count: number, workspace?: string): string {
  return `${scopeName(scope, workspace)}${scope === 'RESTRICTED' && count ? ` · ${count}` : ''}`
}

/** The Who has access list's line while Restricted names nobody. */
export const ONLY_YOU_FOR_NOW = 'Only you can use this prompt for now. Add the people who should have it.'

/** The round badge on a person's row: the first letters of their first and last names. */
export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return '?'
  const first = parts[0]!.charAt(0)
  const last = parts.length > 1 ? parts[parts.length - 1]!.charAt(0) : ''
  return (first + last).toUpperCase()
}


/** The AI pill's words: writing a new body, or changing the one there. */
export function aiWords(hasBody: boolean): { button: string; placeholder: string; done: string } {
  return hasBody
    ? { button: 'Edit with AI', placeholder: 'What should change?', done: 'Prompt updated' }
    : { button: 'Write with AI', placeholder: 'What should this prompt do?', done: 'Prompt written' }
}

/** The toast after a save. */
export const savedToast = (creating: boolean) => (creating ? 'Prompt created.' : 'Prompt saved.')
