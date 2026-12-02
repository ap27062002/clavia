import type { DocumentHost } from '@/documentHost/types'

// The few words that name the document's host (LB-1077). The Word pane and a request's document
// keep their sentences as they were; the Google Docs sidebar names Google Docs instead, and calls
// a tracked change a suggestion, as Google does.

export type HostKind = DocumentHost['kind']

/** The host's name in a sentence: "Check it in Word", "Check it in Google Docs". */
export const hostName = (kind: HostKind | undefined): string => (kind === 'google' ? 'Google Docs' : 'Word')

/** A sentence written for Word, in the host's words. Only the Google host changes it. */
export function inHost(sentence: string, kind: HostKind | undefined): string {
  if (kind !== 'google') return sentence
  return sentence
    .replace(/\bWord\b/g, 'Google Docs')
    .replace(/\btracked changes\b/g, 'suggestions')
    .replace(/\btracked change\b/g, 'suggestion')
}
