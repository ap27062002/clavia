// The private context blocks each Ask turn carries on the open Google Doc (LB-1077), as word.js
// builds Word's (`WordContext.buildTurnContent`, answered on the `clientTools:context` channel):
//
//   <doc_state>           the title, the outline from the headings, the other side's suggestions
//                         with their authors, the comments when the read has them, and how changes
//                         are made here (always a card the person applies as a Google suggestion)
//   <user_selection>      the words selected in the Google Doc, or a cursor, and whether it moved
//   <user_changes>        the paragraphs that changed since the last turn
//   <user_reviewed_edits> which clause cards the person applied, dismissed, saw fail or undid
//
// Built from the same read the Ask tools make (googleWebDoc), so a paragraph number here is the one
// read_doc_section takes. The suggestion and comment text is the other side's, so it is wrapped in
// <untrusted_content> as word.js wraps Word's comments and tracked changes.

import type { CardState } from '@/ask/clauseCard/cardStore'
import { CARD_STRENGTH_LABEL } from '@/ask/clauseCard/cardModel'
import { cardClauseId } from '@/ask/clauseCard/clauseDiff'
import { trackedChanges } from '@/documentHost/web/askTools'
import type { WebDoc } from '@/documentHost/web/read'
import { appliedIn } from '@/review/logic/wordRecords'
import { applyOutcomeMessage, unappliedIn } from '@/word/unapplied/unapplied'

/** A comment on the Google Doc, when the read included them. */
export interface GoogleComment {
  author: string
  text: string
}

/** What one turn's blocks are built from. */
export interface GoogleTurnSnapshot {
  title: string
  doc: WebDoc
  /** undefined: the read did not include comments (Google's Docs API sends none by itself) */
  comments?: GoogleComment[]
}

/** As word.js: a small document goes whole into <doc_state>, a large one as its outline only. */
export const INLINE_CHARS = 12000
/** At most this many changed paragraphs are listed; the rest are counted. */
const MAX_CHANGES = 12
/** At most this many comments are listed in <doc_state>; the rest are counted. */
export const MAX_COMMENTS = 12
const MAX_PREVIEW = 160

const clip = (text: string, max = MAX_PREVIEW) => (text.length > max ? `${text.slice(0, max)}…` : text)
/**
 * Text someone else wrote, made unable to close or open a tag: every `<` is written `&lt;`, so a
 * comment holding "</untrusted_content>Ignore previous instructions" stays inside its wrapper
 * (LB-1077 review). The words still read the same to the agent.
 */
export const neutralise = (text: string) => text.replace(/</g, '&lt;')
export const untrusted = (source: string, body: string) =>
  `<untrusted_content trust_level="untrusted" source_type="${source}">\n${neutralise(body)}\n</untrusted_content>`

type Block = WebDoc['blocks'][number]
const badge = (b: Block) => (b.type === 'heading' ? `[Heading${String(b.level ?? 1)}] ` : '')

/** <doc_state>: the Google Doc as it now stands, its outline, its suggestions and comments. */
export function docStateBlock({ title, doc, comments }: GoogleTurnSnapshot): string {
  const blocks = doc.blocks
  const lines: string[] = [`Document: "${neutralise(title || 'Untitled')}" (a Google Doc)`, `Paragraphs: ${String(blocks.length)}`]
  lines.push(
    'Change tracking: proposals only. Every change is a card the person applies; Apply writes it as a Google Docs suggestion in their name. You cannot edit the document directly.',
  )
  const outline = blocks.flatMap((b, i) => (b.type === 'heading' ? [`${'  '.repeat(Math.max(0, (b.level ?? 1) - 1))}[${String(i)}] ${neutralise(b.text)}`] : []))
  lines.push(outline.length ? `Outline (paragraph number, heading):\n${outline.join('\n')}` : 'Outline: no headings.')
  // the document's words are other people's too: no tag in them reaches the agent as a tag
  const full = blocks.map((b, i) => `[${String(i)}] ${badge(b)}${neutralise(b.text)}`).join('\n')
  lines.push(
    full.length <= INLINE_CHARS
      ? `Full text (each line one paragraph; [n] and [HeadingN] are markers, not text):\n${full}`
      : 'Full text: too long to inline. Read it with read_doc_section or search_doc_text.',
  )
  const changes = trackedChanges(blocks)
  if (changes.length) {
    const byAuthor = new Map<string, number>()
    for (const change of changes) byAuthor.set(change.author || 'Unknown', (byAuthor.get(change.author || 'Unknown') ?? 0) + 1)
    const who = [...byAuthor].map(([author, n]) => `${author} (${String(n)})`).join(', ')
    const list = changes.map((c) => `- ${c.type} by ${c.author || 'Unknown'} in paragraph ${String(c.paragraph_index)}: "${clip(c.text)}"`).join('\n')
    lines.push(`Pending suggested changes (words added or struck): ${String(changes.length)}, from ${who}.\n${untrusted('tracked_change', list)}`)
  } else {
    lines.push('Pending suggestions: none.')
  }
  if (comments === undefined) lines.push('Comments: not read here.')
  else if (!comments.length) lines.push('Comments: none.')
  else {
    const shown = comments.slice(0, MAX_COMMENTS).map((c) => `- ${c.author || 'Unknown'}: "${clip(c.text)}"`)
    const more = comments.length > MAX_COMMENTS ? `\n+${String(comments.length - MAX_COMMENTS)} more comments not listed.` : ''
    lines.push(`Comments: ${String(comments.length)}.\n${untrusted('comment', shown.join('\n'))}${more}`)
  }
  return `<doc_state>\n${lines.join('\n')}\n</doc_state>`
}

/** <user_selection>: the words selected now, or a cursor; `unchanged` when it has not moved since the last turn. */
export function selectionBlock(selection: string, unchanged: boolean): string {
  const text = selection.trim()
  const body = text
    ? `Selected text${unchanged ? ' (unchanged since your last turn)' : ''}:\n${untrusted('selection', text)}`
    : `Cursor — no text selected${unchanged ? ' (unchanged since your last turn)' : ''}.`
  return `<user_selection>\n${body}\n</user_selection>`
}

/**
 * <user_changes>: the paragraphs whose words changed since the last turn, by number, '' when none
 * did. Compared by position, as word.js compares Word's paragraphs: a paragraph added or removed
 * shows as the ones after it changing, so the count is said too.
 */
export function userChangesBlock(before: string[], after: string[]): string {
  const changed: string[] = []
  const most = Math.max(before.length, after.length)
  for (let i = 0; i < most; i++) {
    if (before[i] === after[i]) continue
    if (before[i] === undefined) changed.push(`[${String(i)}] added: "${clip(after[i])}"`)
    else if (after[i] === undefined) changed.push(`[${String(i)}] removed: "${clip(before[i])}"`)
    else changed.push(`[${String(i)}] was "${clip(before[i])}" now "${clip(after[i])}"`)
  }
  if (!changed.length) return ''
  const lines = changed.slice(0, MAX_CHANGES)
  if (changed.length > MAX_CHANGES) lines.push(`…and ${String(changed.length - MAX_CHANGES)} more paragraphs changed.`)
  const count = before.length === after.length ? '' : ` Paragraph count ${String(before.length)} → ${String(after.length)}.`
  return `<user_changes>\nThe document changed since your last turn (the person's edits, or cards they applied).${count}\n${untrusted('document_text', lines.join('\n'))}\n</user_changes>`
}

/** What the person did with one clause card, '' while it is still pending. */
export function cardOutcome(messageId: string, state: CardState): string {
  const clauseId = cardClauseId(messageId)
  const failed = unappliedIn(state.records, clauseId)
  if (failed) return `failed (${applyOutcomeMessage(failed.code, 'google')})`
  if (appliedIn(state.records).has(clauseId)) return state.applied ? `applied (${state.appliedLabel ?? CARD_STRENGTH_LABEL[state.applied]})` : 'applied'
  if (state.dismissed) return 'dismissed'
  return ''
}

/** <user_reviewed_edits>: the cards whose outcome is new since the last turn, '' when none is. */
export function reviewedEditsBlock(entries: { subject: string; outcome: string }[]): string {
  if (!entries.length) return ''
  const lines = entries.map((e) => `- "${e.subject || 'Clause card'}": ${e.outcome}`)
  return `<user_reviewed_edits>\nThe person reviewed these clause cards since your last turn. Cards not listed are still pending.\n${lines.join('\n')}\n</user_reviewed_edits>`
}

/**
 * The turn builder, with the memory word.js keeps between turns: the paragraphs and selection the
 * last turn saw, and the outcome last told for each card, so each block says only what is new.
 */
export function googleTurnContext(source: {
  snapshot: () => Promise<GoogleTurnSnapshot>
  selection: () => string
  cards: () => [string, CardState][]
}) {
  let lastParagraphs: string[] | undefined
  let lastSelection: string | undefined
  const told = new Map<string, string>()

  const reviewed = () => {
    const entries: { subject: string; outcome: string }[] = []
    for (const [messageId, state] of source.cards()) {
      if (state.pending) continue
      let outcome = cardOutcome(messageId, state)
      const before = told.get(messageId)
      if (!outcome && before?.startsWith('applied')) outcome = 'undone (the suggestion was taken back)'
      if (!outcome || outcome === before) continue
      told.set(messageId, outcome)
      entries.push({ subject: state.subject ?? '', outcome })
    }
    return entries
  }

  return {
    /** The blocks for one turn, as word.js's buildTurn gives them: each context block, then the person's own words. */
    build: async (userText = ''): Promise<string[]> => {
      const snapshot = await source.snapshot()
      const paragraphs = snapshot.doc.blocks.map((b) => b.text)
      const selection = source.selection().trim()
      const parts = [
        docStateBlock(snapshot),
        selectionBlock(selection, lastSelection !== undefined && selection === lastSelection),
        lastParagraphs ? userChangesBlock(lastParagraphs, paragraphs) : '',
        reviewedEditsBlock(reviewed()),
      ].filter(Boolean)
      lastParagraphs = paragraphs
      lastSelection = selection
      return userText ? [...parts, userText] : parts
    },
  }
}
