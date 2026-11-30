import { describe, expect, it } from 'vitest'
import { hasChannelThread, roomConfirmAsk, roomView, tagsTheAsker } from './channelRoom'

// legal-activity.legal-intake-add-note.r.a-reply-to-a-channel-shows-who-is-in-the-room (LB-953)

const names = (n: number, prefix: string) => Array.from({ length: n }, (_, i) => ({ name: `${prefix} ${i + 1}`, why: 'deal team' }))

describe('who is in the room, above Post it to the request', () => {
  // legal-activity.legal-intake-add-note.x.a-room-with-an-outsider
  it('a room with an outsider shows the count and the names, and asks for a confirm', () => {
    const view = roomView(
      {
        ok: true,
        known: true,
        app: 'slack',
        where: '#deal-acme',
        total: 15,
        inside: [{ name: 'Sam', why: 'legal' }, { name: 'Priya', why: 'asker' }, ...names(12, 'Team')],
        outside: [{ name: 'Ken', email: 'ken@consult.example' }],
      },
      'Sam',
    )!
    expect(view.line).toBe('14 others in #deal-acme will see this')
    expect(view.people).toHaveLength(14)
    expect(view.people.map((p) => p.name)).not.toContain('Sam')
    expect(view.people.find((p) => p.name === 'Ken')?.outside).toBe(true)
    expect(view.confirm).toBe(true)
    expect(view.outsiders).toEqual(['Ken'])
    expect(roomConfirmAsk(view, 'RQ-2140').lead).toBe(
      "Ken is in the channel and not on RQ-2140's deal team or in legal. They will see this message.",
    )
  })

  // legal-activity.legal-intake-add-note.x.a-room-of-the-deal-team
  it('a room of the deal team shows the count and the names, and asks for no confirm', () => {
    const view = roomView(
      { ok: true, known: true, app: 'slack', where: '#deal-acme', total: 4, inside: [{ name: 'Sam' }, ...names(3, 'Team')], outside: [] },
      'Sam',
    )!
    expect(view.line).toBe('3 others in #deal-acme will see this')
    expect(view.people.map((p) => p.name)).toEqual(['Team 1', 'Team 2', 'Team 3'])
    expect(view.confirm).toBe(false)
  })

  it('one other is singular', () => {
    expect(roomView({ ok: true, known: true, app: 'slack', where: 'Direct message', total: 1, inside: [{ name: 'Priya', why: 'asker' }] })!.line).toBe(
      '1 other in this direct message will see this',
    )
  })

  it('more than 50 people asks for a confirm, as the send holds', () => {
    const view = roomView({ ok: true, known: true, app: 'slack', where: '#all', total: 80, inside: names(50, 'P'), outside: [], more: true }, 'Sam')!
    expect(view.line).toBe('79 others in #all will see this. Only the first 50 are named.')
    expect(view.confirm).toBe(true)
  })

  it('a room that cannot be read says why and asks for a confirm', () => {
    const view = roomView({ ok: true, known: false, app: 'outlook', error: 'Who is in the room is not built for outlook yet.' })!
    expect(view.line).toBe('Who is in the room is not built for outlook yet. Anyone in the thread may see this.')
    expect(view.confirm).toBe(true)
  })

  it('a refused read says why and asks for a confirm', () => {
    const view = roomView({ ok: false, known: false, error: 'Only legal can see who is in the room.' })!
    expect(view.confirm).toBe(true)
    expect(view.line).toContain('Only legal can see who is in the room.')
  })

  it('a request with no channel thread shows nothing', () => {
    expect(roomView({ ok: true, known: false, app: '', error: 'This request was not raised from a channel.' })).toBeNull()
    expect(roomView(undefined)).toBeNull()
  })
})

describe('a confirm holds only for the room it was given for', () => {
  it('a new outsider changes the key, the same room keeps it', () => {
    const base = { ok: true, known: true, app: 'slack', where: '#deal-acme', inside: [{ name: 'Priya' }] }
    const one = roomView({ ...base, outside: [{ name: 'Ken' }] })!
    const same = roomView({ ...base, outside: [{ name: 'Ken' }] })!
    const two = roomView({ ...base, outside: [{ name: 'Ken' }, { name: 'Lia' }] })!
    expect(same.key).toBe(one.key)
    expect(two.key).not.toBe(one.key)
  })
})

describe('when the room is read', () => {
  it('a request with a thread app has a channel thread', () => {
    expect(hasChannelThread({ app: 'slack', channel: 'C1' })).toBe(true)
    expect(hasChannelThread({ app: '' })).toBe(false)
    expect(hasChannelThread(undefined)).toBe(false)
  })
  it('a note tags the asker only when a mention is the submitter', () => {
    expect(tagsTheAsker([{ userId: '101' }], '101')).toBe(true)
    expect(tagsTheAsker([{ userId: '202' }], '101')).toBe(false)
    expect(tagsTheAsker([{ userId: '101' }], undefined)).toBe(false)
  })
})
