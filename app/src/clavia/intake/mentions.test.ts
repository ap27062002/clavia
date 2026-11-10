import { describe, expect, it } from 'vitest'
import {
  commentNamed,
  dealTeamAsk,
  dealTeamRefusal,
  editMentions,
  insertMention,
  keptMentions,
  mentionCaret,
  mentionGate,
  mentionParts,
  mentionRows,
  namesList,
  MENTION_MAX,
  outsideDealTeam,
  replyMentions,
  scanMention,
} from '@/clavia/intake/mentions'

const users = [
  { id: 'u-zoe', name: 'Zoe Park', email: 'zoe.park@lumen.io' },
  { id: 'u-ana', name: 'Ana Beltran', email: 'ana@lumen.io' },
  { id: 'u-me', name: 'Marcus Lee', email: 'marcus@lumen.io' },
  { id: 'u-ana2', name: 'Ana Beltran-Cruz', email: 'anabc@lumen.io' },
]

describe('scanMention (LB-96)', () => {
  it('opens on an at sign at the start of the text', () => {
    expect(scanMention('@', 1)).toEqual({ from: 0, query: '' })
  })

  it('opens on an at sign at the start of a word, and reads what follows it', () => {
    expect(scanMention('can you look at @zo', 19)).toEqual({ from: 16, query: 'zo' })
  })

  it('does not open inside a word, so an email address is just typing', () => {
    expect(scanMention('write to zoe.park@lumen.io', 25)).toBeNull()
  })

  it('closes on a space, so the list does not hang about after a name is in', () => {
    expect(scanMention('@Zoe Park ', 10)).toBeNull()
  })

  it('closes on a second at sign', () => {
    expect(scanMention('@zoe@', 5)).toBeNull()
  })

  it('gives up once more than MENTION_MAX characters are typed', () => {
    const long = 'a'.repeat(MENTION_MAX + 1)
    expect(scanMention(`@${long}`, long.length + 1)).toBeNull()
  })

  it('reads the token the caret is in, not one later in the text', () => {
    expect(scanMention('@zo and @an', 3)).toEqual({ from: 0, query: 'zo' })
  })

  it('is null when the caret is before any at sign', () => {
    expect(scanMention('hello @zo', 3)).toBeNull()
  })
})

describe('insertMention (LB-96)', () => {
  it('writes the name over the token and leaves the caret past the space', () => {
    const value = 'can you look at @zo'
    const got = insertMention(value, scanMention(value, 19)!, 'Zoe Park')
    expect(got).toEqual({ value: 'can you look at @Zoe Park ', caret: 26 })
  })

  it('keeps what was already after the caret', () => {
    const value = '@zo clause 7'
    const got = insertMention(value, { from: 0, query: 'zo' }, 'Zoe Park')
    expect(got.value).toBe('@Zoe Park  clause 7')
  })

  it('works from a bare at sign with nothing typed', () => {
    expect(insertMention('@', { from: 0, query: '' }, 'Ana Beltran')).toEqual({
      value: '@Ana Beltran ',
      caret: 13,
    })
  })
})

describe('mentionRows (LB-96)', () => {
  it('offers everybody by name and leaves you out', () => {
    expect(mentionRows(users, { meId: 'u-me' }).map((u) => u.name)).toEqual([
      'Ana Beltran',
      'Ana Beltran-Cruz',
      'Zoe Park',
    ])
  })

  it('narrows on what is typed, ignoring case', () => {
    expect(mentionRows(users, { meId: 'u-me', query: 'zo' }).map((u) => u.id)).toEqual(['u-zoe'])
  })

  it('matches an email too, so a half-typed address finds somebody', () => {
    expect(mentionRows(users, { query: 'anabc' }).map((u) => u.id)).toEqual(['u-ana2'])
  })

  it('drops anybody with no id or no name, who could not be stored as a mention', () => {
    const rows = mentionRows([...users, { id: '', name: 'Nobody' }, { id: 'u-x', name: '' }])
    expect(rows.map((u) => u.id)).toEqual(['u-ana', 'u-ana2', 'u-me', 'u-zoe'])
  })
})

describe('keptMentions (LB-96)', () => {
  const zoe = users[0]!
  const ana = users[1]!

  it('sends a picked person whose name is still in the words', () => {
    expect(keptMentions('@Zoe Park can you look at clause 7', [zoe])).toEqual([
      { userId: 'u-zoe', name: 'Zoe Park' },
    ])
  })

  it('drops a picked person edited back out of the sentence', () => {
    expect(keptMentions('can you look at clause 7', [zoe])).toEqual([])
  })

  it('reads in the order the sentence names them, not the order they were picked', () => {
    expect(keptMentions('@Ana Beltran and @Zoe Park, thoughts?', [zoe, ana]).map((m) => m.userId)).toEqual([
      'u-ana',
      'u-zoe',
    ])
  })

  it('counts one person named twice as one mention', () => {
    expect(keptMentions('@Zoe Park — @Zoe Park again', [zoe, zoe])).toEqual([
      { userId: 'u-zoe', name: 'Zoe Park' },
    ])
  })

  it('accepts a name the sentence ends on, and one followed by punctuation', () => {
    expect(keptMentions('over to @Zoe Park', [zoe])).toHaveLength(1)
    expect(keptMentions('over to @Zoe Park.', [zoe])).toHaveLength(1)
  })

  it('does not count a name that is only the start of a longer one', () => {
    const anaCruz = users[3]!
    expect(keptMentions('@Ana Beltran-Cruz please review', [ana])).toEqual([])
    expect(keptMentions('@Ana Beltran-Cruz please review', [anaCruz])).toEqual([
      { userId: 'u-ana2', name: 'Ana Beltran-Cruz' },
    ])
  })
})

describe('mentionParts (LB-96)', () => {
  it('leaves a line with no mentions as one run of words', () => {
    expect(mentionParts('Exclusivity is the main issue.')).toEqual([{ text: 'Exclusivity is the main issue.' }])
  })

  it('splits the stored name out of the words', () => {
    expect(mentionParts('@Zoe Park can you look at clause 7', [{ name: 'Zoe Park' }])).toEqual([
      { text: '@Zoe Park', at: true },
      { text: ' can you look at clause 7' },
    ])
  })

  it('marks a mention in the middle of a sentence', () => {
    expect(mentionParts('over to @Zoe Park now', [{ name: 'Zoe Park' }])).toEqual([
      { text: 'over to ' },
      { text: '@Zoe Park', at: true },
      { text: ' now' },
    ])
  })

  it('marks every stored name, in the order they appear', () => {
    expect(
      mentionParts('@Ana Beltran and @Zoe Park', [{ name: 'Zoe Park' }, { name: 'Ana Beltran' }]).filter(
        (p) => p.at,
      ),
    ).toEqual([{ text: '@Ana Beltran', at: true }, { text: '@Zoe Park', at: true }])
  })

  it('prefers the longer name, so a namesake is not drawn short', () => {
    expect(
      mentionParts('@Ana Beltran-Cruz please review', [{ name: 'Ana Beltran' }, { name: 'Ana Beltran-Cruz' }]),
    ).toEqual([{ text: '@Ana Beltran-Cruz', at: true }, { text: ' please review' }])
  })

  it('leaves a hand-typed name that stored no id as plain words', () => {
    expect(mentionParts('@Hermione take a look', [{ name: 'Zoe Park' }])).toEqual([
      { text: '@Hermione take a look' },
    ])
  })

  it('ignores a stored mention with no name', () => {
    expect(mentionParts('@Zoe Park hello', [{ name: '  ' }, {}])).toEqual([{ text: '@Zoe Park hello' }])
  })

  it('gives nothing back for an empty line', () => {
    expect(mentionParts('', [{ name: 'Zoe Park' }])).toEqual([])
  })
})

describe('mentionCaret (LB-162)', () => {
  it('is the end of the token, which is where the caret means to be', () => {
    const at = scanMention('can you look at @zo', 19)!
    expect(mentionCaret(at)).toBe(19)
  })

  it('is just past the at sign when nothing has been typed after it', () => {
    const at = scanMention('ask @', 5)!
    expect(mentionCaret(at)).toBe(5)
  })

  it('does NOT follow the box’s caret to the end of the text', () => {
    // What the at sign BUTTON leaves behind: the value grew, and a controlled textarea parks
    // the DOM caret at the end for a frame. The token still says where the list belongs.
    const value = 'ask @ about the indemnity'
    const at = scanMention(value, 5)!
    expect(mentionCaret(at)).toBe(5)
    expect(mentionCaret(at)).not.toBe(value.length)
  })

  it('agrees with where insertMention reads the token from', () => {
    const value = 'ping @an'
    const at = scanMention(value, value.length)!
    // the characters the pick is about are exactly [from, mentionCaret)
    expect(value.slice(at.from, mentionCaret(at))).toBe('@an')
  })
})

describe('mentionGate (LB-430)', () => {
  const request = {
    submitter_user_id: 'u-roger',
    assignee_user_id: 'u-grace',
    deal_team: [{ user_id: 'u-mei' }, { email: 'old@lumen.io' }],
  }
  const priya = { userId: 'u-priya', name: 'Priya', email: 'priya@lumen.io' }

  it('lets a line naming only the deal team through, for anyone', () => {
    const named = [
      { userId: 'u-mei', name: 'Mei' },
      { userId: 'u-roger', name: 'Roger' },
      { userId: 'u-grace', name: 'Grace' },
    ]
    expect(mentionGate(named, request, { legal: true })).toEqual({ kind: 'post' })
    expect(mentionGate(named, request, { legal: false })).toEqual({ kind: 'post' })
  })

  it('matches a stakeholder saved with only an email, in any case', () => {
    expect(outsideDealTeam([{ userId: 'u-old', name: 'Old', email: 'OLD@lumen.io' }], request)).toEqual([])
  })

  it('offers a Legal writer the add for each person outside the deal team', () => {
    const named = [{ userId: 'u-mei', name: 'Mei' }, priya]
    expect(mentionGate(named, request, { legal: true })).toEqual({ kind: 'offer', outside: [priya] })
  })

  it('refuses a Non-Legal writer the tag', () => {
    expect(mentionGate([priya], request, { legal: false })).toEqual({ kind: 'refuse', outside: [priya] })
  })

  it('treats a request with no deal team as everyone outside', () => {
    expect(outsideDealTeam([priya], {})).toEqual([priya])
  })
})

describe('namesList (LB-430)', () => {
  it('names one, two and three people as a sentence does', () => {
    expect(namesList([{ name: 'Priya' }])).toBe('Priya')
    expect(namesList([{ name: 'Priya' }, { name: 'Dev' }])).toBe('Priya and Dev')
    expect(namesList([{ name: 'Priya' }, { name: 'Dev' }, { name: 'Mei' }])).toBe('Priya, Dev and Mei')
  })
})

describe('editMentions (LB-434)', () => {
  const roger = { id: 'u-roger', name: 'Roger Lim' }
  const mei = { id: 'u-mei', name: 'Mei Tan' }

  it('sends a person named by the edit', () => {
    expect(editMentions('Please check this @Roger Lim', [], [roger])).toEqual([{ userId: 'u-roger', name: 'Roger Lim' }])
  })

  it('keeps sending a name the comment already holds while it stays in the words', () => {
    expect(editMentions('@Mei Tan and @Roger Lim, see this', [{ user_id: 'u-mei', name: 'Mei Tan' }], [roger])).toEqual([
      { userId: 'u-mei', name: 'Mei Tan' },
      { userId: 'u-roger', name: 'Roger Lim' },
    ])
  })

  it('does not send a stored name the edit took out (the backend keeps them anyway)', () => {
    expect(editMentions('Reworded, nobody named', [{ user_id: 'u-mei', name: 'Mei Tan' }], [])).toEqual([])
  })

  it('does not send somebody picked and then deleted from the words', () => {
    expect(editMentions('Just words', [], [roger])).toEqual([])
  })

  it('sends one mention for a person both stored and picked again', () => {
    expect(editMentions('@Mei Tan', [{ user_id: 'u-mei', name: 'Mei Tan' }], [mei])).toEqual([{ userId: 'u-mei', name: 'Mei Tan' }])
  })

  it('skips a stored mention that has no id', () => {
    expect(editMentions('@Old Name', [{ name: 'Old Name' }], [])).toEqual([])
  })
})

// legal-comment.r.a-tag-in-legals-reply-is-a-mention (LB-523): what a reply sends as `mentions`
describe('replyMentions', () => {
  const tagged = [{ userId: 'u-mei', name: 'Mei' }]
  it("sends a Legal writer's tags with the reply", () => {
    expect(replyMentions(tagged, { legal: true })).toEqual(tagged)
  })
  it("sends no key for a Non-Legal writer's tags, which Change Comment drops", () => {
    expect(replyMentions(tagged, { legal: false })).toBeUndefined()
  })
  it('sends no key when nobody is tagged', () => {
    expect(replyMentions([], { legal: true })).toBeUndefined()
  })
})

// legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them (LB-523)
describe('commentNamed and the deal-team step for comments', () => {
  const users = [
    { id: 'u-priya', name: 'Priya', email: 'priya@lumen.io' },
    { id: 'u-old', name: 'Old', email: 'old@lumen.io' },
  ]
  const request = { submitter_user_id: 'u-roger', deal_team: [{ user_id: 'u-mei' }, { email: 'old@lumen.io' }] }
  const priya = { userId: 'u-priya', name: 'Priya' }

  it('asks about the tagged and the person handed the thread, once each, with their email', () => {
    expect(commentNamed([priya, { userId: 'u-mei', name: 'Mei' }], priya, users, { legal: true })).toEqual([
      { userId: 'u-priya', name: 'Priya', email: 'priya@lumen.io' },
      { userId: 'u-mei', name: 'Mei', email: undefined },
    ])
  })
  it("asks only about a Non-Legal writer's hand-over, since their tags are not stored", () => {
    expect(commentNamed([priya], null, users, { legal: false })).toEqual([])
    expect(commentNamed([], priya, users, { legal: false })).toEqual([{ ...priya, email: 'priya@lumen.io' }])
  })
  it('offers legal the add for a tag off the deal team, and lets a stakeholder saved by email through', () => {
    const named = commentNamed([priya, { userId: 'u-old', name: 'Old' }], null, users, { legal: true })
    expect(mentionGate(named, request, { legal: true })).toEqual({
      kind: 'offer',
      outside: [{ userId: 'u-priya', name: 'Priya', email: 'priya@lumen.io' }],
    })
  })
  it("never asks about handing a thread back to its author, who is legal", () => {
    expect(commentNamed([], { userId: 'u-ana', name: 'Ana' }, users, { legal: false }, 'u-ana')).toEqual([])
    expect(commentNamed([{ userId: 'u-ana', name: 'Ana' }], null, users, { legal: true }, 'u-ana')).toEqual([
      { userId: 'u-ana', name: 'Ana', email: undefined },
    ])
  })
  it('refuses a Non-Legal writer who hands the thread to someone off the deal team', () => {
    expect(mentionGate(commentNamed([], priya, users, { legal: false }), request, { legal: false }).kind).toBe('refuse')
  })
  it("words the step as the note box does, and an assignment's own way", () => {
    expect(dealTeamAsk([{ name: 'Priya' }], 'RQ-9')).toEqual({
      title: 'Add to the deal team?',
      lead: 'Priya is not on the deal team of RQ-9. Add them so they can read and reply. The tag lands once they are on it.',
      action: 'Add and post',
    })
    expect(dealTeamAsk([{ name: 'Priya' }, { name: 'Dev' }], 'RQ-9', 'assign')).toEqual({
      title: 'Add to the deal team?',
      lead: 'Priya and Dev are not on the deal team of RQ-9. Add them so they can read and reply. The thread is theirs once they are on it.',
      action: 'Add and assign',
    })
    expect(dealTeamRefusal([{ name: 'Priya' }])).toBe('Priya is not on the deal team, so they cannot be tagged here.')
  })
})
