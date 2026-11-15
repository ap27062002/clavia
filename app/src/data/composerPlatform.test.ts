import { afterEach, describe, expect, it, vi } from 'vitest'

import { readAgentSkills, SKILL_PAGE } from './composerPlatform'

// New Chat's "/" lists the agent's own skills (LB-870, chat-thread.ask.r.slash-opens-the-skill-library)
type Row = { id?: string; properties?: Record<string, unknown> }
const answer = (objects: Row[], hasMore = false) => ({ ok: true, json: async () => ({ response: { objects, hasMore } }) })

afterEach(() => vi.unstubAllGlobals())

describe('readAgentSkills', () => {
  it('asks for the agent’s skill records that are not hidden, and keeps id, name and description', async () => {
    const fetch = vi.fn().mockResolvedValue(
      answer([
        { id: 's1', properties: { name: 'nda-review', description: 'Reviews an NDA.' } },
        { id: 's2', properties: { name: 'redline' } },
        { id: 's3', properties: {} }, // no name: not offered
      ]),
    )
    vi.stubGlobal('fetch', fetch)
    expect(await readAgentSkills('clavia_agent')).toEqual([
      { id: 's1', name: 'nda-review', description: 'Reviews an NDA.' },
      { id: 's2', name: 'redline', description: '' },
    ])
    const body = JSON.parse(fetch.mock.calls[0][1].body)
    expect(body.options.entity_type).toBe('e_skill_ai_agent')
    expect(body.filter.values[0]).toEqual({ field: 'properties_accessibleTo', op: 'IN', values: ['ai_agent/clavia_agent'] })
    expect(body.filter.values[1].values).toEqual([
      { field: 'properties_isHidden', op: 'NOT_EQUAL', values: [true] },
      { field: 'properties_isHidden', op: 'MISSING' },
    ])
  })

  it('reads every page, so a long list is never cut at a page end', async () => {
    const page = (from: number, n: number) =>
      Array.from({ length: n }, (_, i) => ({ id: `s${from + i}`, properties: { name: `skill-${from + i}` } }))
    const fetch = vi
      .fn()
      .mockResolvedValueOnce(answer(page(0, SKILL_PAGE), true))
      .mockResolvedValueOnce(answer(page(SKILL_PAGE, 3)))
    vi.stubGlobal('fetch', fetch)
    const skills = await readAgentSkills('clavia_agent')
    expect(skills).toHaveLength(SKILL_PAGE + 3)
    expect(JSON.parse(fetch.mock.calls[1][1].body).page).toEqual({ limit: SKILL_PAGE, offset: SKILL_PAGE })
  })

  it('a failed read is an error, so the menu can say the skills could not be loaded', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }))
    await expect(readAgentSkills('clavia_agent')).rejects.toThrow()
  })
})
