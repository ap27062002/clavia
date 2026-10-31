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
})
