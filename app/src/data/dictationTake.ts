// Dictation as the enterprise chat's composer does it (CopilotInput dictationTake): what is
// said lands where the caret is, as a draft (grey, italic) until the recording ends; typing
// keeps the mic on, and later words land at the new caret; ✕ or Esc drops the words since the
// last keystroke, ✓ or Enter keeps everything and sends nothing. There the box is a rich
// editor; here it is a plain text box, so a take is a range of the text and edits are mapped
// across by what changed.

/** One recording's words in the box: the range they occupy, separators included. */
export interface DictationTake {
  from: number
  to: number
  lastTranscript: string
  clearedTranscript: string
}

/** What is still a draft: every take since the mic started, and what was typed between. */
export interface DraftRange {
  from: number
  to: number
}

export const joinTranscript = (transcript: string | string[]) => (Array.isArray(transcript) ? transcript.join(' ') : transcript).trim()

const toWords = (text: string) => text.split(/\s+/).filter(Boolean)
const toComparableWord = (word: string | undefined) => (word ?? '').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')

/**
 * The words of a transcript not yet cleared. By word count, not exact text: the engine often
 * revises interim words in its final result. A transcript that no longer starts like the
 * cleared one is a new browser session (Chrome restarts long recordings), so none of it was.
 */
export function getTranscriptAfterClear(transcript: string, clearedTranscript: string) {
  const words = toWords(transcript)
  const clearedWords = toWords(clearedTranscript)
  const isSameSession = toComparableWord(words[0]) === toComparableWord(clearedWords[0])
  return (isSameSession ? words.slice(clearedWords.length) : words).join(' ')
}

/**
 * Where speech goes when the mic starts: the caret — or, in a box with text nobody clicked
 * into (caret still at the very start), its end.
 */
export function startDictationTake(text: string, selectionStart: number, selectionEnd: number): DictationTake {
  const untouched = selectionStart === 0 && selectionEnd === 0 && text.length > 0
  const at = untouched ? text.length : selectionEnd
  return { from: at, to: at, lastTranscript: '', clearedTranscript: '' }
}

const isSpace = (c: string | undefined) => c === undefined || /\s/.test(c)

export interface Written {
  text: string
  take: DictationTake
  draft: DraftRange | null
}

/** Puts a take's words in place of what it held, with a space either side where needed. */
export function writeTakeWords(text: string, take: DictationTake, words: string, draft: DraftRange | null): Written {
  const lead = isSpace(text[take.from - 1]) ? '' : ' '
  const trail = isSpace(text[take.to]) ? '' : ' '
  const put = words ? `${lead}${words}${trail}` : ''
  if (!put && take.from === take.to) return { text, take, draft }
  const to = take.from + put.length
  return {
    text: text.slice(0, take.from) + put + text.slice(take.to),
    take: { ...take, to },
    draft: draft ? { from: Math.min(draft.from, take.from), to: draft.to > take.to ? draft.to + to - take.to : to } : null,
  }
}

/** A result from the engine: the session's whole transcript so far. */
export function applyDictationResult(text: string, take: DictationTake, transcript: string | string[], draft: DraftRange | null): Written {
  const full = joinTranscript(transcript)
  const words = getTranscriptAfterClear(full, take.clearedTranscript)
  const written = writeTakeWords(text, take, words, draft)
  return { ...written, take: { ...written.take, lastTranscript: full } }
}

/** Typing ends the take where it stands; later words of the same session skip what was said. */
export const commitDictationTake = (take: DictationTake, at: number): DictationTake => ({
  from: at,
  to: at,
  lastTranscript: take.lastTranscript,
  clearedTranscript: take.lastTranscript,
})

/** A restarted browser session starts from an empty transcript, so nothing of it is skipped. */
export const restartDictationTake = (take: DictationTake): DictationTake => ({ from: take.to, to: take.to, lastTranscript: '', clearedTranscript: '' })

/** ✕ and Esc: the take's words go. */
export function clearDictationTake(text: string, take: DictationTake, draft: DraftRange | null): Written {
  const written = writeTakeWords(text, take, '', draft)
  return { ...written, take: { ...written.take, clearedTranscript: take.lastTranscript } }
}

/**
 * A position in the old text, in the new one: before the change it stays, after it it moves by
 * what was added or taken away, and inside it it goes to the change's start (-1) or end (1).
 */
export function mapPosition(pos: number, before: string, after: string, assoc: -1 | 1): number {
  let p = 0
  const max = Math.min(before.length, after.length)
  while (p < max && before[p] === after[p]) p++
  let s = 0
  while (s < max - p && before[before.length - 1 - s] === after[after.length - 1 - s]) s++
  const oldEnd = before.length - s
  if (pos < p) return pos
  if (pos > oldEnd) return pos + after.length - before.length
  return assoc < 0 ? p : after.length - s
}

/**
 * Text typed while a take is open: the draft is mapped across it, the take ends at the caret
 * so later words land there, and the draft starts again where the caret left it.
 */
export function typedDuringTake(before: string, after: string, caret: number, take: DictationTake, draft: DraftRange | null) {
  const mapped = draft ? { from: mapPosition(draft.from, before, after, -1), to: mapPosition(draft.to, before, after, 1) } : null
  const outside = !mapped || caret < mapped.from || caret > mapped.to
  return { take: commitDictationTake(take, caret), draft: outside ? { from: caret, to: caret } : mapped }
}

/** What the composer shows of a text box holding a draft: the text before, in and after it. */
export function splitAtDraft(text: string, draft: DraftRange | null): [string, string, string] | null {
  if (!draft || draft.from >= draft.to) return null
  return [text.slice(0, draft.from), text.slice(draft.from, draft.to), text.slice(draft.to)]
}
