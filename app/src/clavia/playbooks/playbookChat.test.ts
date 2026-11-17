// What a turn in a playbook's conversation works out from what was asked.
//
// `pbChangeFor` is the pure half of LB-169: it reads a playbook and an ask and
// hands back a mutation. The wiring around it — which playbook it reads and where
// the result is written — is covered by the editor it now borrows. What is worth
// pinning here is that the mutation is applied to the playbook it was HANDED, and
// that a new clause carries the key the editor minted rather than one of its own,
// because a clause keyed any other way saves and then goes unseen.

import { describe, expect, it } from 'vitest'

import type { Clause, Playbook } from '@/clavia/data/playbooks'
import {
  chatIdToSave,
  chatsToTry,
  fallbackCaseMatches,
  greetsOnOpen,
  pbChangeFor,
  pbLatestVersion,
  pickPlaybookChat,
  type ReadChat,
} from '@/clavia/playbooks/playbookChat'
import { blankClause } from '@/clavia/playbooks/playbookModel'

const KEY = 'playbook-7k2m9x'
const MINTED = `${KEY}-abc123`

/** The editor's own clause maker, stubbed so the key is assertable. */
const newClause = (section: string): Clause => blankClause(MINTED, section)

const clause = (over: Partial<Clause> & { id: string }): Clause => ({
  topic: '',
  section: 'General',
  covers: '',
  preferred: '',
  walkaway: '',
  preferred_language: '',
  fallbacks: [],
  ...over,
})

const playbook = (): Playbook => ({
  id: KEY,
  name: 'SaaS subscription agreement',
  description: '',
  status: 'draft',
  owner: 'Roger Bennett',
  updated: '2026-10-01T10:00:00Z',
  version: 2,
  clauses: [
    clause({
      id: `${KEY}-liability`,
      topic: 'Limitation of liability',
      section: 'Risk allocation',
      preferred: 'Mutual cap at 12 months of fees.',
      walkaway: 'Unlimited liability.',
      fallbacks: [{ text: 'Up to 24 months of fees.', language: '' }],
    }),
    clause({
      id: `${KEY}-audit`,
      topic: 'Audit rights',
      section: 'Compliance and assistance',
      preferred: 'One audit a year, on notice.',
      fallbacks: [{ text: 'Two audits a year.', language: '' }],
    }),
    clause({
      id: `${KEY}-term`,
      topic: 'Term and termination',
      section: 'Commercial terms',
      preferred: 'Obligations last five (5) years.',
      fallbacks: [{ text: 'Three years.', language: '' }],
    }),
  ],
})

/** Work out the change and apply it, the way the turn does. */
function apply(prompt: string) {
  const pb = playbook()
  const spec = pbChangeFor(pb, prompt, newClause)
  if (!spec) return null
  spec.change(pb)
  return { pb, spec }
}

const find = (pb: Playbook, id: string) => pb.clauses.find((c) => c.id === id)!

describe('pbChangeFor', () => {
  it('makes a clause a hard line by dropping its fallbacks', () => {
    const result = apply('Make limitation of liability a hard line, with no fallback')
    expect(result).not.toBeNull()
    const changed = find(result!.pb, `${KEY}-liability`)
    expect(changed.fallbacks).toEqual([])
    expect(changed.walkaway).toMatch(/no fallback/)
    expect(result!.spec.clauseId).toBe(`${KEY}-liability`)
  })

  it('moves a term to the number of years that was asked for', () => {
    const changed = find(apply('Change the term to a shorter 2-year window')!.pb, `${KEY}-term`)
    expect(changed.preferred).toContain('two (2) years')
  })

  it('appends a fallback rather than replacing the ones there', () => {
    const changed = find(apply('Add a second fallback to audit rights')!.pb, `${KEY}-audit`)
    expect(changed.fallbacks).toHaveLength(2)
    expect(changed.fallbacks[0]!.text).toBe('Two audits a year.')
    expect(changed.fallbacks[1]!.text).toMatch(/Legal sign-off/)
  })

  it('keys a new clause with the key the editor minted, never one of its own', () => {
    const result = apply('Add a clause covering AI training on personal data')!
    expect(result.spec.clauseId).toBe(MINTED)
    const added = find(result.pb, MINTED)
    // the whole of the bug in one assertion: a clause key the playbook
    // automations read is `<playbook_key>-<token>`
    expect(added.id.startsWith(`${KEY}-`)).toBe(true)
    expect(added.topic).toBe('Ai training on personal data')
    expect(added.fallbacks).toHaveLength(1)
  })

  it('puts a new clause at the end of the section it belongs in', () => {
    const { pb } = apply('Add a clause covering AI training on personal data')!
    expect(pb.clauses.map((c) => c.id)).toEqual([
      `${KEY}-liability`,
      `${KEY}-audit`,
      MINTED,
      `${KEY}-term`,
    ])
    expect(find(pb, MINTED).section).toBe('Compliance and assistance')
  })

  it('answers nothing for an ask it cannot place, so the turn can say so', () => {
    expect(pbChangeFor(playbook(), 'What does this playbook cover?', newClause)).toBeNull()
  })

  it('leaves every other clause alone', () => {
    const { pb } = apply('Make limitation of liability a hard line, with no fallback')!
    expect(find(pb, `${KEY}-audit`)).toEqual(find(playbook(), `${KEY}-audit`))
    expect(find(pb, `${KEY}-term`)).toEqual(find(playbook(), `${KEY}-term`))
  })
})

describe('pbLatestVersion', () => {
  it('reads the newest version row s number, not its position', () => {
    const pb = playbook()
    // a history with a gap: index + 1 would say 2
    pb.versions = [
      { name: 'First draft', when: '', by: '', snap: { name: '', description: '', clauses: [] }, number: 1 },
      { name: 'Clause review', when: '', by: '', snap: { name: '', description: '', clauses: [] }, number: 4 },
    ]
    expect(pbLatestVersion(pb)).toBe(4)
  })

  it('falls back to the row s own version when there is no history', () => {
    expect(pbLatestVersion(playbook())).toBe(2)
  })
})

// LB-311: the playbook keeps its chat (obj-lb-playbook.save-chat-id)
describe('chatsToTry', () => {
  it('the chat the playbook keeps comes first, then the one this browser remembers', () => {
    expect(chatsToTry('c-row', 'c-local')).toEqual(['c-row', 'c-local'])
  })
  it('one id once; a blank or "new" one is no chat', () => {
    expect(chatsToTry('c-1', 'c-1')).toEqual(['c-1'])
    expect(chatsToTry('  ', 'new')).toEqual([])
    expect(chatsToTry(undefined, 'c-local')).toEqual(['c-local'])
  })
})

describe('pickPlaybookChat (LB-527)', () => {
  const said = { messageType: 'Fan', text: 'hi', createdTime: 1 } as never
  const canvas = (entityId: string) =>
    ({
      createdTime: 2,
      previewDetails: { canvas: { type: 'playbook_viewer', props: { pageInputs: { artifactId: 'a-1', data: { entityType: 'e_playbook', entityId } } } } },
    }) as never
  const read = (messages: never[], playbookId?: string): ReadChat => ({ read: { messages, runtimeContext: playbookId ? { playbookId } : {} } })
  const failed: ReadChat = { failed: true }

  it('a chat whose context names the playbook is its chat', () => {
    expect(pickPlaybookChat(['c-1'], [read([said], KEY)], KEY, undefined, 0)).toBe('c-1')
  })
  it('the chat that built the playbook is found by the agent playbook it was imported from', () => {
    // Build with AI's chat names no playbook (it had no key yet) but its reply carries the agent's
    expect(pickPlaybookChat(['c-other', 'c-build'], [read([said], 'playbook-else'), read([said, canvas('eb-1')], 'new')], KEY, 'eb-1', 0)).toBe('c-build')
  })
  it('a chat building another agent playbook is not this one', () => {
    expect(pickPlaybookChat(['c-build'], [read([said, canvas('eb-2')])], KEY, 'eb-1', 0)).toBeNull()
  })
  it('without a source id only the context counts', () => {
    expect(pickPlaybookChat(['c-build'], [read([said, canvas('eb-1')])], KEY, undefined, 0)).toBeNull()
  })
  it('an empty conversation (a deleted chat reads back as nothing) is passed over', () => {
    expect(pickPlaybookChat(['c-kept', 'c-2'], [read([], KEY), read([said], KEY)], KEY, undefined, 1)).toBe('c-2')
  })
  it('a kept chat whose read failed is kept, not swapped for a new chat', () => {
    expect(pickPlaybookChat(['c-kept'], [failed], KEY, undefined, 1)).toBe('c-kept')
  })
  it('a failed read of a merely recent chat is no chat', () => {
    expect(pickPlaybookChat(['c-recent'], [failed], KEY, 'eb-1', 0)).toBeNull()
  })
})

describe('fallbackCaseMatches (LB-913)', () => {
  const said = { messageType: 'Fan', text: 'hi', createdTime: 1 } as never
  const canvas = (entityId: string) =>
    ({
      createdTime: 2,
      previewDetails: { canvas: { type: 'playbook_viewer', props: { pageInputs: { artifactId: 'a-1', data: { entityType: 'e_playbook', entityId } } } } },
    }) as never
  const read = (messages: never[], playbookId?: string): ReadChat => ({ read: { messages, runtimeContext: playbookId ? { playbookId } : {} } })
  const base = { caseOwnerId: '518514', playbookOwnerId: '518514', playbookKey: KEY, sourceId: undefined as string | undefined }

  it('the same owner, and the runtime context names this playbook: matches', () => {
    expect(fallbackCaseMatches({ ...base, conversation: read([said], KEY) })).toBe(true)
  })
  it('a different owner never matches, however the chat reads', () => {
    expect(fallbackCaseMatches({ ...base, caseOwnerId: '518614', conversation: read([said], KEY) })).toBe(false)
  })
  it('the same owner but an unrelated chat (no context, no source match) never matches', () => {
    expect(fallbackCaseMatches({ ...base, conversation: read([said], 'playbook-else') })).toBe(false)
  })
  it('no owner id read yet (still loading) never matches', () => {
    expect(fallbackCaseMatches({ ...base, caseOwnerId: undefined, conversation: read([said], KEY) })).toBe(false)
  })
  it('an empty conversation (no messages read back) never matches, even with the right owner', () => {
    expect(fallbackCaseMatches({ ...base, conversation: read([], KEY) })).toBe(false)
  })
  it('the chat that built the playbook matches by the agent playbook it was imported from', () => {
    expect(fallbackCaseMatches({ ...base, sourceId: 'eb-1', conversation: read([said, canvas('eb-1')], 'new') })).toBe(true)
  })
  it('a chat that built a DIFFERENT agent playbook does not match', () => {
    expect(fallbackCaseMatches({ ...base, sourceId: 'eb-1', conversation: read([said, canvas('eb-2')]) })).toBe(false)
  })
  it('a read that failed never matches', () => {
    expect(fallbackCaseMatches({ ...base, conversation: { failed: true } })).toBe(false)
  })
  it('no conversation read at all never matches', () => {
    expect(fallbackCaseMatches({ ...base, conversation: undefined })).toBe(false)
  })
})

describe('greetsOnOpen (LB-576)', () => {
  const none = { isNew: false, chatId: undefined, brief: undefined, latest: null }

  it('greets a playbook with no earlier chat, once the look has ended', () => {
    expect(greetsOnOpen(none)).toBe(true)
  })

  it('waits while the look runs, so a playbook with a chat never flashes it', () => {
    expect(greetsOnOpen({ ...none, latest: undefined })).toBe(false)
  })

  it('never greets a chat with a conversation', () => {
    expect(greetsOnOpen({ ...none, chatId: 'case-1' })).toBe(false)
  })

  it("never greets Build with AI's chat or a chat opening on a brief", () => {
    expect(greetsOnOpen({ ...none, isNew: true })).toBe(false)
    expect(greetsOnOpen({ ...none, brief: 'an NDA playbook' })).toBe(false)
  })
})

describe('chatIdToSave', () => {
  it('the first turn of the owner on a playbook that keeps no chat stores it', () => {
    expect(chatIdToSave('c-1', { chat_id: '' }, true)).toBe('c-1')
    expect(chatIdToSave('c-1', {}, true)).toBe('c-1')
  })
  it('a playbook that keeps a chat already keeps it: the first stored stays', () => {
    expect(chatIdToSave('c-2', { chat_id: 'c-1' }, true)).toBeUndefined()
  })
  it('nobody but the owner stores it (the automation refuses them)', () => {
    expect(chatIdToSave('c-1', {}, false)).toBeUndefined()
  })
  it('no chat yet, or the row not read yet, stores nothing', () => {
    expect(chatIdToSave(undefined, {}, true)).toBeUndefined()
    expect(chatIdToSave('new', {}, true)).toBeUndefined()
    expect(chatIdToSave('c-1', undefined, true)).toBeUndefined()
  })
})

describe('a fifth fallback is never added from the chat', () => {
  it('a clause with four fallbacks gets none more', () => {
    const full: Clause = { ...blankClause(`${KEY}-full`, 'General'), topic: 'Liability', fallbacks: [1, 2, 3, 4].map((n) => ({ text: `f${n}`, language: '' })) }
    const pb = { id: KEY, name: 'P', description: '', status: 'draft', owner: '', updated: '', clauses: [full] } as unknown as Playbook
    expect(pbChangeFor(pb, 'add another fallback to liability', newClause)).toBeNull()
  })
})
