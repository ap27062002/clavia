// A turn in a playbook's conversation, end to end apart from the records.
//
// This is LB-169's regression, and it is about WHERE the turn reads and writes,
// so a test of the pure change-planner alone would not have caught it: the old
// turn planned the change correctly and then applied it to a seeded copy that no
// screen reads, for the five demo playbooks, and did literally nothing for every
// playbook this app creates. So the editor is stood in for here, and what is
// asserted is that the turn went through it — and that it SAYS so when there is
// none, rather than going quiet.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { useChatStore } from '@/clavia/chat/chatStore'
import type { BotMessage } from '@/clavia/chat/types'
import type { Clause, Playbook } from '@/clavia/data/playbooks'
import { livePlaybookEditor, registerPlaybookEditor } from '@/clavia/playbooks/livePlaybookEditor'
import { PB_CLOSED, PB_SAVED } from '@/clavia/playbooks/playbookChat'
import { blankClause } from '@/clavia/playbooks/playbookModel'

/** A key in the shape `newPlaybookKey` mints — the one the old turn could not find. */
const KEY = 'playbook-7k2m9x'

const playbook = (): Playbook => ({
  id: KEY,
  name: 'Reseller agreement',
  description: '',
  status: 'live',
  owner: 'Roger Bennett',
  updated: '2026-10-01T10:00:00Z',
  updatedAt: Date.parse('2026-10-01T10:00:00Z'),
  version: 3,
  published: 0,
  versions: [
    { name: 'Clause review', when: 'Yesterday, 09:12', by: 'Roger Bennett', number: 3, createdAt: Date.parse('2026-09-30T09:12:00Z'), snap: { name: '', description: '', clauses: [] } },
  ],
  clauses: [
    {
      id: `${KEY}-liability`,
      topic: 'Limitation of liability',
      section: 'Risk allocation',
      covers: 'Caps and carve-outs',
      preferred: 'Mutual cap at 12 months of fees.',
      walkaway: 'Unlimited liability.',
      preferred_language: '',
      fallbacks: [{ text: 'Up to 24 months of fees.', language: '' }],
    },
  ],
})

/** The editor the panel lends the turn, with the records swapped for a variable. */
function standInEditor(options: { failWith?: string } = {}) {
  const state = { draft: playbook(), flushes: 0 }
  const unregister = registerPlaybookEditor(KEY, {
    get: () => state.draft,
    change: (fn) => {
      const next = structuredClone(state.draft)
      fn(next)
      state.draft = next
    },
    flush: async () => {
      state.flushes += 1
      return options.failWith ?? null
    },
    newClause: (section): Clause => blankClause(`${KEY}-newkey`, section),
  })
  return { state, unregister }
}

/** The thread's last bot message, once the turn has played out. */
async function turn(prompt: string) {
  const pb = playbook()
  const id = useChatStore.getState().playbookThread(pb)
  useChatStore.getState().ask(id, prompt)
  await vi.advanceTimersByTimeAsync(4000)
  const messages = useChatStore.getState().threads.find((t) => t.id === id)!.messages
  return messages[messages.length - 1] as BotMessage
}

describe('a turn in a playbook conversation', () => {
  const threads = useChatStore.getState().threads
  let undo: (() => void) | null = null

  beforeEach(() => {
    vi.useFakeTimers()
    useChatStore.setState({ threads })
  })

  afterEach(() => {
    vi.useRealTimers()
    undo?.()
    undo = null
  })

  it('opens on a playbook this app created, which used to return no thread at all', () => {
    const id = useChatStore.getState().playbookThread(playbook())
    expect(id).toBe(`pb-ses-${KEY}`)
    const thread = useChatStore.getState().threads.find((t) => t.id === id)!
    expect(thread.title).toBe('Reseller agreement')
    const opening = thread.messages[1] as BotMessage
    // the REAL clauses, read from the playbook it was handed
    expect(opening.steps[0]!.count).toBe('1 clause')
    expect(opening.text).toContain('1 clause in 1 section')
    expect(opening.text).toContain('v3 is the one reviews use')
    expect(opening.artifact?.sub).toBe('Playbook · v3')
  })

  it('writes the change through the editor and only claims it once it is saved', async () => {
    const stand = standInEditor()
    undo = stand.unregister
    const message = await turn('Make limitation of liability a hard line, with no fallback')

    expect(stand.state.draft.clauses[0]!.fallbacks).toEqual([])
    expect(stand.state.draft.clauses[0]!.walkaway).toMatch(/no fallback/)
    expect(stand.state.flushes).toBe(1)
    expect(message.steps[0]!.count).toBe('saved')
    expect(message.steps[0]!.running).toBe(false)
    expect(message.text).toContain('is now a hard line')
    expect(message.text).toContain(PB_SAVED)
    // no version was taken, so nothing says one was
    expect(message.text).not.toMatch(/\bnew version\b/)
    expect(message.artifact?.sub).toBe('Playbook · changed since v3')
  })

  it('says a refused save was refused instead of reporting it as done', async () => {
    const stand = standInEditor({ failWith: 'This change could not be saved.' })
    undo = stand.unregister
    const message = await turn('Add a second fallback to limitation of liability')

    expect(message.steps[0]!.count).toBe('not saved')
    expect(message.text).toContain('This change could not be saved.')
    expect(message.text).toContain('not in the records')
    expect(message.text).not.toContain(PB_SAVED)
  })

  it('says it cannot change a playbook that is not open, rather than nothing', async () => {
    const message = await turn('Make limitation of liability a hard line, with no fallback')

    expect(message.thinking).toBe(false)
    expect(message.text).toBe(PB_CLOSED)
    expect(message.steps).toEqual([])
  })

  it('still says which clause it could not place', async () => {
    const stand = standInEditor()
    undo = stand.unregister
    const message = await turn('Tidy this up a bit')

    expect(stand.state.flushes).toBe(0)
    expect(message.text).toMatch(/could not tell which clause/)
    expect(message.suggest?.length).toBeGreaterThan(0)
  })
})

// Closing the playbook while a turn is in flight (review finding on LB-169).
//
// The turn takes its handle once and then awaits a flush, so the panel can be closed
// underneath one that is already running. A handle that kept writing would put the change
// into the draft of an editor nothing renders — lost, with the conversation reporting it
// saved. That is the same silent loss this ticket is about, one step further along.
describe('an editor that goes away mid-turn', () => {
  it('refuses out loud instead of writing into a draft nobody renders', async () => {
    const writes: string[] = []
    const undo = registerPlaybookEditor('playbook-zz1', {
      get: () => ({ id: 'playbook-zz1', name: 'ZZ', clauses: [] }) as never,
      change: () => writes.push('change'),
      flush: async () => null,
      newClause: (s) => ({ id: 'c1', section: s }) as never,
    })

    const handle = livePlaybookEditor('playbook-zz1')!
    expect(handle).not.toBeNull()

    // the panel unmounts while the turn holds its handle
    undo()

    handle.change(() => {})
    expect(writes).toEqual([])
    expect(handle.get()).toBeUndefined()
    await expect(handle.flush()).resolves.toMatch(/closed before this change could be saved/i)
  })

  it('a remount is reachable, and the old unmount does not clear it', () => {
    const undoOld = registerPlaybookEditor('playbook-zz2', { get: () => undefined, change: () => {}, flush: async () => null, newClause: () => ({}) as never })
    const fresh = { get: () => ({ id: 'playbook-zz2' }) as never, change: () => {}, flush: async () => null, newClause: () => ({}) as never }
    registerPlaybookEditor('playbook-zz2', fresh)
    // the old editor's unmount runs AFTER the new one registered
    undoOld()
    expect(livePlaybookEditor('playbook-zz2')).not.toBeNull()
    expect(livePlaybookEditor('playbook-zz2')!.get()).toEqual({ id: 'playbook-zz2' })
  })
})
