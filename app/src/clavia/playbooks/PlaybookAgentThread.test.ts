import { describe, expect, it } from 'vitest'
import type { CopilotMessage } from '@unifyapps/app-builder-sdk/hooks/copilot'
import { agentPlaybookOf, toMessages } from './PlaybookAgentThread'

const msg = (m: Partial<CopilotMessage> & Record<string, unknown>) => m as unknown as CopilotMessage
const canvas = (at: number) =>
  msg({
    messageType: 'Bot',
    text: '',
    createdTime: at,
    previewDetails: {
      canvas: {
        type: 'playbook_viewer',
        props: { pageInputs: { artifactId: 'e_art', data: { entityType: 'e_playbook', entityId: 'e_pb' } } },
      },
    },
  })
const card = { kind: 'playbook' as const, name: 'NDA', sub: 'Playbook · Version 1', href: '/playbooks/x' }

describe('the agent playbook thread', () => {
  it('reads the agent playbook record and the artifact from a reply canvas', () => {
    expect(agentPlaybookOf([msg({ messageType: 'Bot', text: 'hi' }), canvas(5)])).toEqual({ artifactId: 'e_art', entityId: 'e_pb', at: 5 })
    expect(agentPlaybookOf([msg({ messageType: 'Bot', text: 'hi' })])).toBeUndefined()
  })

  it('puts the card on the reply of the turn that built the playbook, not on a question back', () => {
    const out = toMessages(
      [
        msg({ messageType: 'Fan', text: 'brief' }),
        msg({ messageType: 'Bot', text: 'Which side?' }),
        msg({ messageType: 'Fan', text: 'Neutral' }),
        canvas(9),
        msg({ messageType: 'Bot', text: 'Built it.' }),
      ],
      false,
      undefined,
      card,
    )
    const bots = out.filter((m) => m.role === 'bot')
    expect(bots.map((b) => b.text)).toEqual(['Which side?', 'Built it.'])
    expect(bots[0]!.artifact).toBeUndefined()
    expect(bots[1]!.artifact).toEqual(card)
  })

  it('puts a card on every reply that built or changed the playbook', () => {
    const out = toMessages(
      [
        msg({ messageType: 'Fan', text: 'brief' }),
        canvas(3),
        msg({ messageType: 'Bot', text: 'Built it.' }),
        msg({ messageType: 'Fan', text: 'Add a term clause' }),
        canvas(7),
        msg({ messageType: 'Bot', text: 'Added.' }),
        msg({ messageType: 'Fan', text: 'Thanks' }),
        msg({ messageType: 'Bot', text: 'Any time.' }),
      ],
      false,
      undefined,
      card,
    )
    const bots = out.filter((m) => m.role === 'bot')
    expect(bots.map((b) => !!b.artifact)).toEqual([true, true, false])
  })

  it('shows no card while there is no playbook of ours yet', () => {
    const out = toMessages([msg({ messageType: 'Fan', text: 'brief' }), canvas(3), msg({ messageType: 'Bot', text: 'Built it.' })], false, undefined, undefined)
    expect(out.some((m) => m.role === 'bot' && m.artifact)).toBe(false)
  })

  it("shows the files a send carried on its message until the platform's copy has them", () => {
    const files = [{ name: 'a.pdf', url: '/f/a', fileType: 'pdf' }]
    const sentFiles = new Map([['\u200B', [{ files, at: 10 }]]])
    const out = toMessages([msg({ messageType: 'Fan', text: '\u200B', isOptimistic: true, messageId: 'local-1' })], true, undefined, undefined, { sentFiles })
    expect(out[0]).toMatchObject({ role: 'user', text: '', files })
    const stored = toMessages([msg({ messageType: 'Fan', text: 'hi', createdTime: 20, attachments: [{ name: 'b.png', url: '/f/b' }] })], false, undefined, undefined, { sentFiles: new Map([['hi', [{ files, at: 10 }]]]) })
    expect(stored[0]).toMatchObject({ files: [{ name: 'b.png', url: '/f/b' }] })
  })

  it('gives two sends with the same text each their own files', () => {
    const one = [{ name: 'a.pdf', url: '/f/a', fileType: 'pdf' }]
    const two = [{ name: 'b.pdf', url: '/f/b', fileType: 'pdf' }]
    const sentFiles = new Map([['\u200B', [{ files: one, at: 100_000 }, { files: two, at: 200_000 }]]])
    const out = toMessages(
      [
        msg({ messageType: 'Fan', text: 'older', createdTime: 50_000 }),
        msg({ messageType: 'Fan', text: '\u200B', createdTime: 100_500, messageId: 'm1' }),
        msg({ messageType: 'Fan', text: '\u200B', isOptimistic: true, messageId: 'local-2' }),
      ],
      true,
      undefined,
      undefined,
      { sentFiles },
    )
    const users = out.filter((m) => m.role === 'user')
    expect(users[1]).toMatchObject({ files: one })
    expect(users[2]).toMatchObject({ files: two })
  })
})
