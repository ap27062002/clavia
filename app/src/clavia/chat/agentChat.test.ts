import { describe, expect, it } from 'vitest'
import type { CopilotMessage } from '@unifyapps/app-builder-sdk/hooks/copilot'
import {
  citeMarkers,
  clarificationText,
  followupsOf,
  isAwaitingUser,
  isStreamingMessage,
  parseClarificationText,
  pendingClarifications,
} from './agentChat'

const msg = (over: Partial<CopilotMessage> & Record<string, unknown>): CopilotMessage => ({ messageId: 'm', messageType: 'Bot', ...over }) as CopilotMessage
const ASK = [
  { question: 'Which side?', options: ['Buyer', 'Vendor'] },
  { question: 'Which terms?', options: ['Term', 'Remedies', 'Law'], multiple: true },
  { question: 'Anything else?' },
]

describe('pendingClarifications', () => {
  it('reads the questions off the last message that is not an activity row', () => {
    const all = [msg({ messageId: 'a', additional: { clarifications: ASK } }), msg({ messageId: 'b', additional: { internalMessageType: 'Activity' } })]
    expect(pendingClarifications(all)).toEqual({ messageId: 'a', questions: ASK })
  })
  it('is gone once anything follows the questions', () => {
    expect(pendingClarifications([msg({ additional: { clarifications: ASK } }), msg({ messageId: 'u', messageType: 'Fan' })])).toBeUndefined()
  })
  it('leaves canvas-mode questions to the page', () => {
    expect(pendingClarifications([msg({ additional: { clarifications: ASK, displayMode: 'canvas' } })])).toBeUndefined()
  })
})

describe('clarificationText and parseClarificationText', () => {
  const answers = [
    { selectedOptions: ['Vendor'], customAnswer: '', isSkipped: false },
    { selectedOptions: ['Term', 'Law'], customAnswer: ' and residuals ', isSkipped: false },
    { selectedOptions: [], customAnswer: '', isSkipped: true },
  ]
  it('writes the block’s Q/A answer, with [No preference] for a skipped question', () => {
    expect(clarificationText(ASK, answers)).toBe(
      'Q: Which side?\nA: Vendor\n\nQ: Which terms?\nA: Term, Law, and residuals\n\nQ: Anything else?\nA: [No preference]',
    )
  })
  it('counts an unanswered question as no preference', () => {
    expect(clarificationText([ASK[0]!], [])).toBe('Q: Which side?\nA: [No preference]')
  })
  it('reads the answer back into pairs', () => {
    expect(parseClarificationText(clarificationText(ASK, answers))).toEqual([
      { question: 'Which side?', answer: 'Vendor' },
      { question: 'Which terms?', answer: 'Term, Law, and residuals' },
      { question: 'Anything else?', answer: '[No preference]' },
    ])
  })
  it('does not parse ordinary text', () => {
    expect(parseClarificationText('Make it balanced')).toBeUndefined()
  })
})

describe('isAwaitingUser', () => {
  it('is true on a question card, past trailing thoughts', () => {
    expect(isAwaitingUser([msg({ additional: { clarifications: ASK } }), msg({ isThought: true })])).toBe(true)
  })
  it('is true on an interactive interface', () => {
    expect(isAwaitingUser([msg({ interfaceDetails: { interfaceId: 'i', whitelistInteractions: true } })])).toBe(true)
  })
  it('is false on a plain reply', () => {
    expect(isAwaitingUser([msg({ text: 'Done' })])).toBe(false)
  })
})

describe('small readers', () => {
  it('reads follow-ups', () => {
    expect(followupsOf(msg({ additional: { followups: ['Add fallbacks', '', 3] } }))).toEqual(['Add fallbacks'])
  })
  it('takes streamingInProgress as a boolean or a string', () => {
    expect(isStreamingMessage(msg({ additional: { streamingInProgress: 'true' } }))).toBe(true)
    expect(isStreamingMessage(msg({ additional: { streamingInProgress: 'false' } }))).toBe(false)
  })
  it('turns $$[1,2]$$ markers into [n] chips', () => {
    expect(citeMarkers('Per the policy $$[1, 2]$$.')).toBe('Per the policy [1][2].')
  })
})
