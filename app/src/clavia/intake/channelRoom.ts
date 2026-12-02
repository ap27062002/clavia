// Who else is in the channel a message to the asker goes out to (LB-953).
//
// legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room: before a
// reply to the asker goes out to a channel, legal is shown "how many other people are in that
// channel and their names", and a confirm press is asked "when anybody in the room is outside the
// request's deal team" (pm:answers.md "a count and the names every time, and a confirm that has to
// be pressed when anybody in the room is outside the deal team"). Inside is the asker, the deal
// team and everyone in legal (LB-953, answer 1A).
//
// The room comes from Legal Intake | Channel Room (gated). Send Reply To Channel holds the send
// itself unless the room is all inside, or the call says `roomConfirmed: true`; so the confirm
// asked here is the one press the backend waits for, and every room that would hold (anybody
// outside, more than 50 people, a room that cannot be read) asks for it.

import type { ChannelRoom } from '@/data/automationTypes'

export type { ChannelRoom }

export interface RoomView {
  /** the line above the button, e.g. "14 others in #deal-acme will see this" */
  line: string
  /** everyone else in the room, inside first, each with whether they are outside the request */
  people: { name: string; outside: boolean }[]
  /** a confirm press is needed before it goes out */
  confirm: boolean
  /** the people outside the request, by name, for the confirm */
  outsiders: string[]
  /** what a confirm was given for: a confirm holds only while the room still reads the same */
  key: string
}

/** Whether the request has a channel thread a message to the asker goes out to. */
export function hasChannelThread(thread: Record<string, unknown> | undefined): boolean {
  const app = thread?.app
  return typeof app === 'string' && app.trim() !== ''
}

/** Whether a note's mentions tag the person who asked, which sends it out to their thread. */
export function tagsTheAsker(mentions: readonly { userId?: string }[], submitterUserId: string | undefined): boolean {
  return !!submitterUserId && mentions.some((m) => !!m.userId && String(m.userId) === String(submitterUserId))
}

const clean = (s: unknown) => (typeof s === 'string' ? s.trim() : '')

/**
 * What the composer shows for a room, or null when there is nothing to show (no thread).
 * `me` is the writer's own name: the writer is not one of the "others".
 */
export function roomView(room: ChannelRoom | undefined, me?: string): RoomView | null {
  if (!room) return null
  // `#deal-acme` reads as a name; Channel Room's `Direct message` reads as a kind of thread
  const raw = clean(room.where)
  const where = !raw ? 'the channel' : /^direct message$/i.test(raw) ? 'this direct message' : raw
  // ok with no app: the request was not raised from a channel, so nothing goes out to one
  if (room.ok !== false && !clean(room.app) && !room.known) return null
  if (room.ok === false || !room.known) {
    // The room could not be read. The send is held until confirmed, so say why and ask.
    const why = clean(room.error) || 'Who is in the channel could not be read.'
    return { line: `${why} Anyone in the thread may see this.`, people: [], confirm: true, outsiders: [], key: `unread:${why}` }
  }
  const self = clean(me).toLowerCase()
  const notMe = (n: string) => !!n && n.toLowerCase() !== self
  const inside = (room.inside ?? []).map((p) => clean(p.name)).filter(notMe)
  const outside = (room.outside ?? []).map((p) => clean(p.name) || clean(p.email)).filter(notMe)
  const people = [
    ...inside.map((name) => ({ name, outside: false })),
    ...outside.map((name) => ({ name, outside: true })),
  ]
  // past 50 the list is cut short, so the count is the channel's own total less the writer
  const count = room.more ? Math.max((room.total ?? 0) - 1, people.length) : people.length
  const line = room.more
    ? `${count} others in ${where} will see this. Only the first 50 are named.`
    : `${count} ${count === 1 ? 'other' : 'others'} in ${where} will see this`
  return { line, people, confirm: outside.length > 0 || !!room.more, outsiders: outside, key: `${line}|${outside.join('|')}` }
}

/** The confirm's words: who outside the request will see it. */
export function roomConfirmAsk(view: RoomView, requestKey: string): { title: string; lead: string; action: string } {
  const names = view.outsiders
  const who =
    names.length === 0
      ? 'people who may not be on this request'
      : names.length === 1
        ? names[0]
        : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`
  return {
    title: 'Post where others can see it?',
    lead: names.length
      ? `${who} ${names.length === 1 ? 'is' : 'are'} in the channel and not on ${requestKey}'s deal team or in legal. They will see this message.`
      : `${view.line} It may reach ${who}.`,
    action: 'Post it',
  }
}
