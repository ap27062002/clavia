// Naming somebody in a comment on a document (LB-162): who the list offers, and what is sent.
//
// The picker in the comments pane is LB-96's parts wired to a different list of people, so what
// is worth testing is the join: that the list is the people on the request who can actually be
// reached, and that the reconciliation still holds when the words are edited after a pick —
// which is the case that silently sends a mention of somebody the comment does not name.

import { describe, expect, it } from 'vitest'
import { mentionableMembers } from '@/clavia/intake/commentMentions'
import { insertMention, keptMentions, mentionRows, scanMention } from '@/clavia/intake/mentions'

const members = [
  { platform_user_id: 'u-grace', full_name: 'Grace Coleman', email: 'grace@lumen.io' },
  { platform_user_id: 'u-priya', full_name: 'Priya Shah', email: 'priya@lumen.io' },
  { platform_user_id: 'u-layla', full_name: 'Layla Mansour', email: 'layla@gulf.ae' },
  // on the request, and unreachable: no platform user id
  { full_name: 'Omar Haddad', email: 'omar@gulf.ae' },
  // reachable, and named only by its key
  { platform_user_id: 'u-key', member_key: 'elena-petrova' },
]

describe('mentionableMembers (LB-162)', () => {
  it('offers the people on the request who have a platform user id', () => {
    expect(mentionableMembers(members).map((p) => p.id)).toEqual(['u-grace', 'u-priya', 'u-layla', 'u-key'])
  })

  it('leaves out a member with no platform user id, because nothing could be stored for them', () => {
    expect(mentionableMembers(members).some((p) => p.name === 'Omar Haddad')).toBe(false)
  })

  it('falls back to the member key when a reachable row has no full name', () => {
    expect(mentionableMembers(members).find((p) => p.id === 'u-key')?.name).toBe('elena-petrova')
  })

  it('leaves out a row with an id and no name at all: there is nothing to write in the words', () => {
    expect(mentionableMembers([{ platform_user_id: 'u-x' }])).toEqual([])
  })

  it('treats a blank id as no id, rather than storing an empty one', () => {
    expect(mentionableMembers([{ platform_user_id: '   ', full_name: 'Blank' }])).toEqual([])
  })

  it('trims the id, because that is what is stored and compared against', () => {
    expect(mentionableMembers([{ platform_user_id: ' u-p ', full_name: 'Padded' }])[0]!.id).toBe('u-p')
  })
})

describe('the comment composer’s list', () => {
  const people = mentionableMembers(members)

  it('leaves the signed-in person out: naming yourself tells nobody anything', () => {
    const rows = mentionRows(people, { meId: 'u-grace' })
    expect(rows.some((p) => p.id === 'u-grace')).toBe(false)
  })

  it('narrows on what has been typed after the at sign', () => {
    const at = scanMention('that is settled, @pri', 21)
    const rows = mentionRows(people, { meId: 'u-grace', query: at!.query })
    expect(rows.map((p) => p.name)).toEqual(['Priya Shah'])
  })

  it('finds somebody by a half-typed email, and still writes only their name', () => {
    const rows = mentionRows(people, { query: 'layla@gulf' })
    expect(rows.map((p) => p.name)).toEqual(['Layla Mansour'])
    const at = scanMention('@layla@gulf', 11)
    // the second at sign closed the token, which is the honest read — the list was opened by
    // what came before it
    expect(at).toBeNull()
  })
})

describe('what a comment sends (reconciliation)', () => {
  const people = mentionableMembers(members)
  const grace = people.find((p) => p.id === 'u-grace')!
  const priya = people.find((p) => p.id === 'u-priya')!

  /** Pick somebody into the words the way the composer does, from the token under the caret. */
  const pick = (text: string, caret: number, name: string) => {
    const at = scanMention(text, caret)
    expect(at).not.toBeNull()
    return insertMention(text, at!, name)
  }

  it('sends the person picked, with the id and the name together', () => {
    const w = pick('@gra', 4, 'Grace Coleman')
    expect(w.value).toBe('@Grace Coleman ')
    expect(keptMentions(w.value, [grace])).toEqual([{ userId: 'u-grace', name: 'Grace Coleman' }])
  })

  it('puts the caret after the name, so the sentence carries on', () => {
    const w = pick('can @gra', 8, 'Grace Coleman')
    expect(w.value).toBe('can @Grace Coleman ')
    expect(w.caret).toBe(w.value.length)
  })

  it('DROPS somebody picked and then deleted out of the words', () => {
    const w = pick('@gra', 4, 'Grace Coleman')
    const edited = w.value.replace('@Grace Coleman ', '')
    expect(keptMentions(edited, [grace])).toEqual([])
  })

  it('keeps the one still named when another is deleted', () => {
    const first = pick('@gra', 4, 'Grace Coleman')
    const second = pick(`${first.value}and @pri`, first.value.length + 8, 'Priya Shah')
    expect(keptMentions(second.value, [grace, priya])).toHaveLength(2)
    const edited = second.value.replace('@Grace Coleman ', '')
    expect(keptMentions(edited, [grace, priya])).toEqual([{ userId: 'u-priya', name: 'Priya Shah' }])
  })

  it('sends one mention when the same person is named twice', () => {
    const text = '@Priya Shah and again @Priya Shah'
    expect(keptMentions(text, [priya, priya])).toEqual([{ userId: 'u-priya', name: 'Priya Shah' }])
  })

  it('reads in the order the sentence does, not the order they were picked', () => {
    const text = '@Priya Shah then @Grace Coleman'
    expect(keptMentions(text, [grace, priya]).map((m) => m.name)).toEqual(['Priya Shah', 'Grace Coleman'])
  })

  it('sends nothing for a name typed by hand that nobody picked', () => {
    // the composer sends `keptMentions(text, picked)`, and `picked` is empty
    expect(keptMentions('@Grace Coleman please look', [])).toEqual([])
  })

  it('is the empty list, never a list of empties, when the words name nobody', () => {
    const sent = keptMentions('no names here', [grace, priya])
    expect(sent).toEqual([])
    // which is what the pane turns into "send no `mentions` key at all"
    expect(sent.length ? sent : undefined).toBeUndefined()
  })
})
