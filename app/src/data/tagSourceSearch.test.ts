import { describe, expect, it } from 'vitest'

import { parseSearchAnswer, searchParams } from './tagSourceSearch'

// chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out
describe('searchParams', () => {
  it('sends each value in its declared type, and leaves empty ones out', () => {
    expect(searchParams({ query: '  nda ', kinds: ['playbook'], perKind: 50, cursor: 'cGxheWJvb2s6NTA', chatId: 'e_1' })).toEqual({
      query: 'nda',
      kinds: ['playbook'],
      perKind: 50,
      cursor: 'cGxheWJvb2s6NTA',
      chatId: 'e_1',
    })
    expect(searchParams({ query: ' ', kinds: [], perKind: 2 })).toEqual({ perKind: 2 })
  })

  it("keeps perKind inside the automation's 1 to 50", () => {
    expect(searchParams({ perKind: 80 }).perKind).toBe(50)
    expect(searchParams({ perKind: 0.4 }).perKind).toBe(1)
  })
})

describe('parseSearchAnswer', () => {
  it('reads groups in tab order, drops rows with no id or name, and names the failed kinds', () => {
    const a = parseSearchAnswer({
      groups: [
        { kind: 'playbook', total: 79, items: [{ id: 'pb-1', kind: 'playbook', name: 'NDA', subtitle: 'NDA · v1', icon: 'playbook' }, { id: '', name: 'x' }] },
        { kind: 'web', total: 1, items: [{ id: 'web', kind: 'web', name: 'Web search', subtitle: 'Search the open web' }] },
        { kind: 'nonsense', total: 3, items: [] },
      ],
      cursor: '',
      failedKinds: [{ kind: 'artifact', message: 'You cannot open this chat, so its artifacts are not listed.' }, { kind: 'template' }],
    })
    expect(a.groups.map((g) => [g.kind, g.total, g.items.map((i) => i.id)])).toEqual([
      ['web', 1, ['web']],
      ['playbook', 79, ['pb-1']],
    ])
    expect(a.groups[1]!.items[0]).toEqual({ id: 'pb-1', kind: 'playbook', name: 'NDA', subtitle: 'NDA · v1', icon: 'playbook' })
    expect(a.failed).toEqual([
      { kind: 'artifact', message: 'You cannot open this chat, so its artifacts are not listed.' },
      { kind: 'template', message: 'This list could not be read.' },
    ])
    expect(a.cursor).toBeUndefined()
  })

  it("hands on the next page's cursor, and a total never below the rows shown", () => {
    const a = parseSearchAnswer({ groups: [{ kind: 'template', items: [{ id: 't1', name: 'A' }] }], cursor: 'dGVtcGxhdGU6NA' })
    expect(a.cursor).toBe('dGVtcGxhdGU6NA')
    expect(a.groups[0]!.total).toBe(1)
    expect(parseSearchAnswer(undefined)).toEqual({ groups: [], failed: [] })
  })
})
