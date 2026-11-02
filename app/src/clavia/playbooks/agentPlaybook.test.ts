import { describe, expect, it } from 'vitest'
import type { CopilotMessage } from '@unifyapps/app-builder-sdk/hooks/copilot'
import { agentPlaybookOf, playbookForAgent } from './agentPlaybook'

const msg = (m: Partial<CopilotMessage> & Record<string, unknown>) => m as unknown as CopilotMessage
const canvas = (at: number, entityId = 'e_pb') =>
  msg({
    messageType: 'Bot',
    text: '',
    createdTime: at,
    previewDetails: {
      canvas: {
        type: 'playbook_viewer',
        props: { pageInputs: { artifactId: 'e_art', data: { entityType: 'e_playbook', entityId } } },
      },
    },
  })

describe('the agent playbook thread', () => {
  it('reads the agent playbook record and the artifact from a reply canvas', () => {
    expect(agentPlaybookOf([msg({ messageType: 'Bot', text: 'hi' }), canvas(5)])).toEqual({ artifactId: 'e_art', entityId: 'e_pb', at: 5 })
    expect(agentPlaybookOf([msg({ messageType: 'Bot', text: 'hi' })])).toBeUndefined()
  })

  it('takes the newest canvas when the agent saved more than once', () => {
    expect(agentPlaybookOf([canvas(5, 'e_old'), msg({ messageType: 'Fan', text: 'change it' }), canvas(9, 'e_new')])?.entityId).toBe('e_new')
  })

  // LB-218: the conversation is read back newest first, so the newest canvas is the FIRST one
  it('takes the newest canvas when the conversation is read back newest first', () => {
    expect(agentPlaybookOf([canvas(9, 'e_new'), msg({ messageType: 'Fan', text: 'change it' }), canvas(5, 'e_old')])).toEqual({ artifactId: 'e_art', entityId: 'e_new', at: 9 })
  })

  it('hands the agent the playbook as it reads now, sections and fallbacks included', () => {
    const text = playbookForAgent({
      name: 'NDA',
      clauses: [
        { topic: 'Term', section: 'Basics', preferred: '2 years', walkaway: '10 years', fallbacks: [{ text: '3 years' }, { text: '' }] },
      ] as never,
    })
    expect(text).toBe(['# NDA', '', '## Basics', '', '### 1. Term', 'Starting position: 2 years', 'Not acceptable: 10 years', 'Fallback 1: 3 years'].join('\n'))
  })
})
