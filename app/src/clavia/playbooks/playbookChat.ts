// A playbook's own conversation (the reference's pbSession, pbSummary,
// pbSuggest, PB_ASKS and playbookTurn): what it says when the playbook opens
// beside it, what it suggests, and the plain kinds of change it can make.
//
// NOTHING HERE TAKES A VERSION, AND THE WORDING SAYS SO.
// The reference's turn bumped an in-memory version on every change. A version is
// a stored row here, and the only thing that writes one is the publish
// automation — which also puts the playbook live, which nobody asked for by
// saying "make governing law a hard line". So a turn makes the change as
// unpublished work and says to publish it, which is what the Publish button
// beside the chat then offers.
import type { CopilotMessage } from '@unifyapps/app-builder-sdk/hooks/copilot'
import type { Clause, Playbook } from '@/clavia/data/playbooks'
import { agentPlaybookOf } from '@/clavia/playbooks/agentPlaybook'
import { canAddFallback } from '@/clavia/playbooks/playbookModel'

export const pbThreadId = (pbId: string) => `pb-ses-${pbId}`
export const pbIdOfThread = (threadId: string) => (threadId.startsWith('pb-ses-') ? threadId.slice(7) : null)
/**
 * Build with AI's chat, before there is a playbook (/chat/pb-ses-new): the enterprise chat
 * makes no record until the agent builds one, so this chat has no playbook key yet. No real
 * key is "new" — `newPlaybookKey` makes "playbook-…" and the import "eb-…".
 */
export const NEW_PLAYBOOK = 'new'

/**
 * Edit with chat greets only a chat that is really new (LB-576): not Build with AI's, which
 * opens on its brief; not one with a conversation; and not before the look for an earlier chat
 * has ended (`latest` is `undefined` until then, `null` when it found none).
 */
export function greetsOnOpen(s: { isNew: boolean; chatId: string | undefined; brief: string | undefined; latest: string | null | undefined }): boolean {
  return !s.isNew && !s.chatId && !s.brief && s.latest === null
}

/**
 * The chats a playbook's chat tries first, best first: the one the playbook keeps
 * (obj-lb-playbook.save-chat-id, the same for every editor on every device), then the one this
 * browser remembers (`lb.playbookCase.<key>`, from before the playbook kept one). Each is read
 * before it is opened, so a deleted one falls through to the next.
 */
export function chatsToTry(stored: string | undefined, remembered: string | undefined): string[] {
  const out: string[] = []
  for (const id of [stored, remembered]) {
    const v = id?.trim()
    if (v && v !== 'new' && !out.includes(v)) out.push(v)
  }
  return out
}

/** One conversation as the playbook's chat lookup read it: what it holds, or that the read failed. */
export type ReadChat = { read: { messages: CopilotMessage[]; runtimeContext?: { playbookId?: string } } | undefined } | { failed: true }

/**
 * Which of the conversations read is this playbook's chat (LB-527), or null for none. `ids` and
 * `reads` are in the same order, the `kept` first ones being the chats tried first (`chatsToTry`).
 *
 * - A conversation with messages is this playbook's when its runtime context names the
 *   playbook, OR when the agent's newest playbook in it is the one this playbook was imported
 *   from (`sourceId`, its `source_eb_playbook_id`). The second is the chat that BUILT the
 *   playbook: it ran as Build with AI's chat, before the playbook had a key, so its context names
 *   none, and it was only ever linked if the person was still on it when the reply ended.
 * - A kept chat whose read FAILED is kept, not passed over: a read that did not come back is not
 *   a deleted chat, and passing it over opened a new chat beside the one the playbook has.
 */
export function pickPlaybookChat(ids: string[], reads: ReadChat[], playbookKey: string, sourceId: string | undefined, kept: number): string | null {
  for (let i = 0; i < ids.length; i++) {
    const r = reads[i]
    if (!r) continue
    if ('failed' in r) {
      if (i < kept) return ids[i]!
      continue
    }
    const got = r.read
    if (!got?.messages.length) continue
    if (got.runtimeContext?.playbookId === playbookKey) return ids[i]!
    if (sourceId && agentPlaybookOf(got.messages)?.entityId === sourceId) return ids[i]!
  }
  return null
}

/**
 * Does a URL case belong to this playbook, for the fallback grant on `/chat/pb-ses-<key>?case=…`
 * (LB-913, decided by Sujal, 17 Nov: ONE CHAT PER PLAYBOOK — the playbook keeps one chat, but a
 * playbook that already has several, from before that, still lets a share on any of them in).
 *
 * Both must hold:
 * - SAME OWNER as the playbook. A grant on someone else's chat never opens a playbook it is not
 *   on, whatever that chat is about.
 * - ABOUT THIS PLAYBOOK, read the same way `pickPlaybookChat` reads it: its runtime context
 *   names the playbook, or — the chat that built it, which named none because the playbook had
 *   no key yet — the agent's newest playbook in it is the one this playbook was imported from
 *   (`sourceId`). An empty conversation (no messages read back) never matches: a brand-new,
 *   unrelated chat someone could otherwise pair with the key by guesswork.
 *
 * Owner match alone is never enough on its own: two playbooks by the same owner, or a stray
 * personal chat that happens to be shared, would otherwise cross-admit.
 */
export function fallbackCaseMatches(args: {
  caseOwnerId: string | undefined
  playbookOwnerId: string | undefined
  playbookKey: string
  sourceId: string | undefined
  conversation: ReadChat | undefined
}): boolean {
  const owner = args.caseOwnerId?.trim()
  const playbookOwner = args.playbookOwnerId?.trim()
  if (!owner || !playbookOwner || owner !== playbookOwner) return false
  const r = args.conversation
  if (!r || 'failed' in r) return false
  const got = r.read
  if (!got?.messages.length) return false
  if (got.runtimeContext?.playbookId === args.playbookKey) return true
  return !!args.sourceId && agentPlaybookOf(got.messages)?.entityId === args.sourceId
}

/**
 * The chat id to store on the playbook now, or undefined for none. Only a real chat, only by
 * the owner (the automation refuses anyone else), and only while the playbook keeps none: the
 * first id stored stays (obj-lb-playbook.save-chat-id.r.two-first-chats-at-once). The same call
 * stores the chat a browser only remembered, the first time its owner opens it.
 */
export function chatIdToSave(chatId: string | undefined, row: { chat_id?: string } | undefined, isOwner: boolean): string | undefined {
  const id = chatId?.trim()
  if (!id || id === 'new' || !row || !isOwner) return undefined
  if (row.chat_id?.trim()) return undefined
  return id
}

/** A name from the brief: its first clause, at most six words (playbooks.js draftName). */
export function draftName(text: string) {
  const head = text.split(/\s+(?:where|in which|for when|when|that|with)\s+|[.,;:\n]/i)[0]!.trim()
  const words = head.split(/\s+/).filter(Boolean).slice(0, 6).join(' ')
  return words ? words[0]!.toUpperCase() + words.slice(1) : ''
}

const sections = (pb: Playbook) => new Set(pb.clauses.map((c) => c.section || 'General'))

/** The version number the panel's v-tag shows: the newest row's, never an index + 1. */
export const pbLatestVersion = (pb: Playbook) => {
  const versions = pb.versions ?? []
  return versions[versions.length - 1]?.number ?? pb.version
}

export function pbSummary(pb: Playbook) {
  const n = pb.clauses.length
  const hard = pb.clauses.filter((c) => !c.fallbacks.length).length
  const two = pb.clauses.filter((c) => c.fallbacks.length > 1).length
  const secs = sections(pb).size
  const v = `v${pbLatestVersion(pb)}`
  // `published` is an INDEX into the history, so the number is read off the row
  // it points at — a history numbered with a gap would otherwise name the wrong one
  const publishedNumber = pb.published != null ? (pb.versions ?? [])[pb.published]?.number : undefined
  const pub = publishedNumber != null ? `v${publishedNumber} is the one reviews use` : 'nothing is published yet'
  return (
    `It is open beside this chat — ${n} ${n === 1 ? 'clause' : 'clauses'} in ${secs} ${secs === 1 ? 'section' : 'sections'}. ` +
    (hard ? `${hard} hold one line with nothing to concede` : 'Every clause has somewhere to move to') +
    (two ? `, and ${two} have more than one fallback.` : '.') +
    `\n\nYou are on ${v}; ${pub}. Tell me what to change and I will change it in the playbook — then publish it when it is ready and every new review uses it.`
  )
}

// the clause a playbook of this kind is most often missing
const MISSING: Record<string, string> = {
  nda: 'non-solicitation of employees',
  dpa: 'AI training on personal data',
  services: 'change requests',
  supplier: 'business continuity',
}

export function pbSuggest(pb: Playbook) {
  const out: string[] = []
  const firm = pb.clauses.find((c) => /governing|law|venue|liab/i.test(c.topic) && c.fallbacks.length) ?? pb.clauses.find((c) => c.fallbacks.length)
  if (firm) out.push(`Make ${firm.topic} a hard line, with no fallback`)
  const term = pb.clauses.find((c) => /\bterm\b|duration/i.test(c.topic))
  if (term) out.push(`Change ${term.topic} to a shorter 2-year window`)
  else {
    const one = pb.clauses.find((c) => c.fallbacks.length === 1)
    if (one) out.push(`Add a second fallback to ${one.topic}`)
  }
  out.push(`Add a clause covering ${MISSING[pb.id] ?? 'AI and the use of customer data'}`)
  return out
}

const words = (s: string) => s.toLowerCase().match(/[a-z]{4,}/g) ?? []
function clauseIn(pb: Playbook, text: string) {
  const ask = new Set(words(text))
  let best: Clause | null = null
  let score = 0
  for (const c of pb.clauses) {
    const hit = words(c.topic).filter((w) => ask.has(w)).length
    if (hit > score) {
      best = c
      score = hit
    }
  }
  return best
}
const cap = (s: string) => (s ? s[0]!.toUpperCase() + s.slice(1) : s)
const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten']

/* which section a new clause belongs in, from what it is about */
const SECTION_HINTS: [RegExp, RegExp][] = [
  [/secur|breach|incident|encrypt|certif|personnel/i, /secur/i],
  [/subprocessor|transfer|residen|locali|government|cross-border/i, /subprocessor|transfer/i],
  [/audit|complian|regulat|assist|request|record|\bai\b|training|impact/i, /complian|assist/i],
  [/liab|indemn|fine|penalt|insur|cap\b/i, /liab|risk/i],
  [/fee|pay|pric|term\b|renew|terminat/i, /commercial|term/i],
  [/law|venue|assign|notice|preceden/i, /general|preceden/i],
]
function guessSection(pb: Playbook, topic: string) {
  const names = [...sections(pb)]
  for (const [about, sec] of SECTION_HINTS) {
    if (about.test(topic)) {
      const hit = names.find((n) => sec.test(n))
      if (hit) return hit
    }
  }
  return names[names.length - 1] ?? 'General'
}

/** A change worked out from the ask: what it does, what the version is called, what to say. */
export interface PbChange {
  clauseId: string
  name: string
  change: (pb: Playbook) => void
  say: string
}

const at = (pb: Playbook, id: string) => pb.clauses.find((c) => c.id === id)!

/**
 * An empty clause keyed for the playbook being changed.
 *
 * Handed in rather than made here, because a clause's id IS its stored
 * `clause_key` and the object forms that key `<playbook_key>-<token>`. A clause
 * keyed any other way saves fine and then the playbook automations stop seeing
 * it, so only the editor — which knows the key — may mint one.
 */
export type NewClause = (section: string) => Clause

const ASKS: { test: (q: string) => boolean; run: (pb: Playbook, q: string, newClause: NewClause) => PbChange | null }[] = [
  {
    // a hard line
    test: (q) => /hard (red )?line|no fallback|non-?negotiable|red line/.test(q),
    run: (pb, q) => {
      const c = clauseIn(pb, q) ?? pb.clauses.find((x) => x.fallbacks.length)
      if (!c) return null
      return {
        clauseId: c.id,
        name: `Made ${c.topic} a hard line`,
        change: (p) => {
          const x = at(p, c.id)
          x.walkaway = `Anything short of our starting position on ${c.topic.toLowerCase()}. There is no fallback: escalate rather than concede.`
          x.fallbacks = []
        },
        say: `${c.topic} is now a hard line — the fallbacks are gone, and Not acceptable says to escalate rather than concede.`,
      }
    },
  },
  {
    // a shorter term
    test: (q) => /(\d+|one|two|three|four|five)[- ]year/.test(q),
    run: (pb, q) => {
      const c = clauseIn(pb, q) ?? pb.clauses.find((x) => /\bterm\b|duration/i.test(x.topic))
      if (!c) return null
      const m = /(\d+|one|two|three|four|five)[- ]year/.exec(q)!
      const n = isNaN(Number(m[1])) ? NUM.indexOf(m[1]!) : Number(m[1])
      return {
        clauseId: c.id,
        name: `${c.topic}: ${n} years`,
        change: (p) => {
          at(p, c.id).preferred = `Obligations last ${NUM[n] ?? n} (${n}) years from each disclosure, and trade secrets stay protected for as long as they remain trade secrets.`
        },
        say: `${c.topic} now starts at ${n} years. I left Not acceptable and the fallbacks alone — tell me if the floor should move with it.`,
      }
    },
  },
  {
    // another fallback
    test: (q) => /fallback/.test(q),
    run: (pb, q) => {
      const c = clauseIn(pb, q) ?? pb.clauses[0]
      // a clause holds four fallbacks; a fifth would show here and never be saved (the edit
      // automation refuses fallback_5), so it is not added
      if (!c || !canAddFallback(c)) return null
      return {
        clauseId: c.id,
        name: `Added a fallback to ${c.topic}`,
        change: (p) => {
          at(p, c.id).fallbacks.push({
            text: `As a last step before walking away: accept the counterparty's position on ${c.topic.toLowerCase()} if it is mutual and capped, with Legal sign-off.`,
            language: '',
          })
        },
        say: `${c.topic} has a new last fallback — mutual, capped, and only with Legal's sign-off. It sits after the others, so it is the last thing you concede.`,
      }
    },
  },
  {
    // a new clause
    test: (q) => /\b(add|new)\b.*\b(clause|rule|position)\b/.test(q),
    run: (pb, q, newClause) => {
      const m = /(?:covering|for|on|about|around)\s+(?:the\s+)?(.+?)[.?!]?$/.exec(q)
      const subject = (m ? m[1]! : 'a new subject').replace(/\s+as a (standalone|separate) clause$/, '')
      const topic = cap(subject)
      const section = guessSection(pb, subject)
      const blank = newClause(section)
      return {
        clauseId: blank.id,
        name: `Added ${topic}`,
        change: (p) => {
          const c: Clause = {
            ...blank,
            topic,
            covers: `Anything on ${subject}`,
            preferred: `${topic} on our standard terms: mutual, limited to what the agreement needs, and written into the agreement rather than a side letter.`,
            walkaway: `Terms on ${subject} that apply to us but not to them, or that sit outside the liability cap.`,
            fallbacks: [{ text: `${topic} on the counterparty's wording, if it is mutual and Legal has reviewed it.`, language: '' }],
          }
          // after the last clause of its section, so sections stay whole
          let last = -1
          p.clauses.forEach((x, i) => {
            if (x.section === section) last = i
          })
          if (last < 0) p.clauses.push(c)
          else p.clauses.splice(last + 1, 0, c)
        },
        say: `Added ${topic} under ${section}, with a starting position, what we will not accept, and one fallback. Read it before it goes live — it is a first draft.`,
      }
    },
  },
]

export function pbChangeFor(pb: Playbook, prompt: string, newClause: NewClause): PbChange | null {
  const q = prompt.toLowerCase()
  return ASKS.find((a) => a.test(q))?.run(pb, q, newClause) ?? null
}

export const PB_MISS =
  'I could not tell which clause that is about. Name the clause and the position — Starting Position, Not acceptable, or a fallback — and I will make the change in the playbook.'

/** What follows a change that landed: it is real, and it is not live yet. */
export const PB_SAVED =
  'It is saved in the playbook. Reviews keep using the published version until you press Publish.'

/**
 * No playbook to change: it is not open beside the chat, or it is still being
 * read. The wording covers both, because from here the two look the same — and
 * saying either beats the silence that was LB-169.
 */
export const PB_CLOSED =
  'The playbook is not open beside this chat yet, so there is nothing for me to change. Give it a moment, or open it from Playbooks and press Edit with chat.'

/** What it says when the save was refused: the text is on screen, not in the records. */
export const pbSaveFailed = (failure: string) =>
  `${failure} The change is in the playbook beside this chat but not in the records — edit it there to try again.`
