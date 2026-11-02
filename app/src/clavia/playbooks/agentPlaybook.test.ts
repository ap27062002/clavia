import { describe, expect, it } from 'vitest'
import type { CopilotMessage } from '@unifyapps/app-builder-sdk/hooks/copilot'
import { agentPlaybookOf, descriptionToKeep, lastAsk, playbookForAgent } from './agentPlaybook'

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

  it('hands the agent the description too, when there is one', () => {
    const text = playbookForAgent({ name: 'NDA', description: 'Use for mutual NDAs.', clauses: [] })
    expect(text).toBe(['# NDA', '', 'Description: Use for mutual NDAs.'].join('\n'))
  })

  it('reads what the person asked last, by time', () => {
    const all = [
      msg({ messageType: 'Fan', text: 'later ask', createdTime: 9 }),
      msg({ messageType: 'Bot', text: 'reply', createdTime: 10 }),
      msg({ messageType: 'Fan', text: 'first ask', createdTime: 2 }),
    ]
    expect(lastAsk(all)).toBe('later ask')
    expect(lastAsk([msg({ messageType: 'Bot', text: 'hi' })])).toBe('')
  })
})

// PB-01: asked only to add a clause, the import replaced the description with the agent's own
describe('the description after the agent playbook is brought in', () => {
  const mine = 'Test playbook for end-to-end checks. Use for mutual NDAs.'
  const agents = 'Negotiation positions, red lines and fallbacks for this playbook.'
  const ask = 'Add a clause called Return of Information: starting position is return or destroy within 30 days of request.'

  it('keeps the description the playbook had when the person did not ask about it', () => {
    expect(descriptionToKeep(mine, agents, ask)).toBe(mine)
    expect(descriptionToKeep(mine, '', ask)).toBe(mine)
  })

  it('lets the import stand when it kept the description, or there was none to keep', () => {
    expect(descriptionToKeep(mine, ` ${mine} `, ask)).toBeNull()
    expect(descriptionToKeep('', agents, ask)).toBeNull()
    expect(descriptionToKeep(undefined, agents, ask)).toBeNull()
  })

  it('lets the import stand when the person asked to change the description', () => {
    expect(descriptionToKeep(mine, 'For one-way NDAs.', 'Change the description to: For one-way NDAs.')).toBeNull()
    expect(descriptionToKeep(mine, 'Short.', 'make the summary shorter')).toBeNull()
  })
})
