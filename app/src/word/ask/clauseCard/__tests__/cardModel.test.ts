import type { CopilotMessage } from '@unifyapps/app-builder-sdk/hooks/copilot'
import { describe, expect, it } from 'vitest'

import { cardsIn, isClauseCardMessage, isDeletionNote, mergeCards, reasoningFor, toClauseCard } from '../cardModel'
import { cardClauseId, engineClauseFor, optionRedline } from '../clauseDiff'
// a Doc Suggestions message as the fetch-conversation automation returned it, case id blanked
import sample from './docSuggestionsMessage.json'

const message = sample as unknown as CopilotMessage
const ORIGINAL = sample.interfaceDetails.pageInputs.original_clause_text

const withInputs = (pageInputs: Record<string, unknown>, extra: Partial<CopilotMessage> = {}): CopilotMessage => ({
  ...message,
  ...extra,
  interfaceDetails: { ...sample.interfaceDetails, pageInputs: { ...sample.interfaceDetails.pageInputs, ...pageInputs } },
})

describe('which messages are cards', () => {
  it('takes a message pointing at the Doc Suggestions page, by slug or by page id', () => {
    expect(isClauseCardMessage(message)).toBe(true)
    expect(isClauseCardMessage({ ...message, interfaceDetails: { pageId: 'e_6ad0b181e9bc1433da9bd5e8' } })).toBe(true)
    expect(isClauseCardMessage({ ...message, interfaceDetails: { slug: 'doc-suggestions' } })).toBe(true)
  })

  it('leaves prose and other interface pages alone', () => {
    expect(isClauseCardMessage({ messageId: 'm1', messageType: 'Bot', text: 'Hi' } as CopilotMessage)).toBe(false)
    expect(isClauseCardMessage({ ...message, interfaceDetails: { slug: 'tool-approval', pageId: 'e_other' } })).toBe(false)
  })

  it('picks the cards out of a conversation, oldest first', () => {
    const later = { ...message, messageId: 'm-later', createdTime: 20 }
    const earlier = { ...message, messageId: 'm-earlier', createdTime: 10 }
    const prose = { messageId: 'm-text', messageType: 'Bot', text: 'Verdict', createdTime: 5 } as CopilotMessage
    expect(cardsIn([later, prose, earlier]).map((card) => card.messageId)).toEqual(['m-earlier', 'm-later'])
  })
})

describe('message to card', () => {
  const card = toClauseCard(message)

  it('reads the subject, the clause and the findings', () => {
    expect(card?.messageId).toBe('e_6ae66c3133185c43abc6df9b')
    expect(card?.subject).toBe('Remedies (Section 7)')
    expect(card?.type).toBe('analysis')
    expect(card?.operation).toBe('replacement')
    expect(card?.originalText).toBe(ORIGINAL)
    expect(card?.findings).toHaveLength(1)
    expect(card?.findings[0]).toMatch(/^Hits all four Red Lines/)
  })

  it('gives the three strengths in switch order, and reads Strong as a deletion', () => {
    expect(card?.options.map((option) => option.strength)).toEqual(['strong', 'moderate', 'light'])
    const [strong, moderate, light] = card?.options ?? []
    expect(strong).toMatchObject({ isDeletion: true, wording: '' })
    expect(moderate.isDeletion).toBe(false)
    expect(moderate.wording).toMatch(/^Each party acknowledges/)
    expect(light.wording).toMatch(/subject to the court's discretion/)
  })

  it('never carries the server diffHtml', () => {
    expect(JSON.stringify(card)).not.toContain('diffHtml')
  })

  it('reads the optional fields when present and leaves them out when not', () => {
    expect(card).not.toHaveProperty('risk')
    expect(card?.whatItDoes).toEqual([])
    const full = toClauseCard(
      withInputs({
        risk: 'high',
        confidence: 0.82,
        basis: 'Playbook Red Lines',
        what_it_does: 'Makes remedies one-sided',
        actions: [{ label: 'Lead with Strong' }, 'Never accept the draft'],
        options: [{ strength: 'Moderate', updated_clause: 'New words.', description: 'Mutual and bonded.' }],
      }),
    )
    expect(full).toMatchObject({ risk: 'high', confidence: '0.82', basis: 'Playbook Red Lines' })
    expect(full?.whatItDoes).toEqual(['Makes remedies one-sided'])
    expect(full?.actions).toEqual(['Lead with Strong', 'Never accept the draft'])
    expect(full?.options).toEqual([{ strength: 'moderate', wording: 'New words.', isDeletion: false, description: 'Mutual and bonded.' }])
  })

  it('drops options with no strength it knows, and duplicates', () => {
    const odd = toClauseCard(
      withInputs({
        options: [
          { strength: 'extreme', updated_clause: 'x' },
          { strength: 'moderate', updated_clause: 'first' },
          { strength: 'moderate', updated_clause: 'second' },
        ],
      }),
    )
    expect(odd?.options).toEqual([{ strength: 'moderate', wording: 'first', isDeletion: false }])
  })

  it('reads an option with no wording as a deletion, as the agent sent Strong live', () => {
    const empty = toClauseCard(withInputs({ options: [{ strength: 'strong', updated_clause: '' }, { strength: 'light' }] }))
    expect(empty?.options).toEqual([
      { strength: 'strong', wording: '', isDeletion: true },
      { strength: 'light', wording: '', isDeletion: true },
    ])
  })

  it('is nothing for a message with no inputs', () => {
    expect(toClauseCard({ ...message, interfaceDetails: { slug: 'doc-suggestions' } })).toBeUndefined()
  })
})

describe('the Reasoning section', () => {
  const full = toClauseCard(
    withInputs({
      findings: ['Hits two Red Lines.'],
      assessment: 'One-sided',
      risk: 'high',
      confidence: 0.82,
      response: 'Push back',
      match: 'partial',
      matched_provision: 'Remedies 7.1',
      basis: 'Playbook Red Lines',
      jurisdiction_note: 'Delaware law',
      what_it_does: ['Makes remedies one-sided', 'Waives the bond'],
      watch_items: 'Injunctions',
      actions: [{ label: 'Lead with Strong' }],
      options: [{ strength: 'strong', updated_clause: 'New words.', description: 'Adds the 48-hour window.' }],
    }),
  )!

  it('keeps every field the card used to show, in reading order, the chosen wording first', () => {
    expect(reasoningFor(full, full.options[0])).toEqual([
      'Adds the 48-hour window.',
      'Hits two Red Lines.',
      'Assessment: One-sided',
      'Risk: high',
      'Confidence: 0.82',
      'Response: Push back',
      'Match: partial',
      'Matched provision: Remedies 7.1',
      'Basis: Playbook Red Lines',
      'Jurisdiction: Delaware law',
      'What it does: Makes remedies one-sided',
      'Waives the bond',
      'Watch for: Injunctions',
      'Next steps: Lead with Strong',
    ])
  })

  it('leaves out what the agent did not send, and the wording note when none is picked', () => {
    const card = toClauseCard(message)!
    const paragraphs = reasoningFor(card)
    expect(paragraphs).toEqual(card.findings)
    expect(paragraphs.join(' ')).not.toMatch(/Risk:|What it does:|undefined/)
  })

  it('is empty for a card with nothing to explain', () => {
    const bare = toClauseCard(withInputs({ findings: [], options: [{ strength: 'light', updated_clause: 'x' }] }))!
    expect(reasoningFor(bare, bare.options[0])).toEqual([])
  })
})

describe('deletion notes', () => {
  it('reads a wholly bracketed note about deleting as a deletion', () => {
    expect(isDeletionNote('[Section 7 (Remedies) deleted in its entirety. No remedies provision.]')).toBe(true)
    expect(isDeletionNote('  [Delete this clause.]  ')).toBe(true)
  })

  it('keeps clause text that only contains brackets', () => {
    expect(isDeletionNote('[Party A] may terminate on notice.')).toBe(false)
    expect(isDeletionNote('Either party may delete [Confidential Information] on request.')).toBe(false)
    expect(isDeletionNote('[Reserved.]')).toBe(false)
  })
})

describe('the diff pieces', () => {
  const card = toClauseCard(message)!
  const [strong, moderate, light] = card.options

  it('strikes the whole clause for a deletion and never shows the note', () => {
    expect(optionRedline(ORIGINAL, strong)).toEqual([{ text: ORIGINAL, change: 'deleted' }])
  })

  it('rebuilds both wordings from the spans of a replacement', () => {
    for (const option of [moderate, light]) {
      const spans = optionRedline(ORIGINAL, option)
      const side = (drop: 'inserted' | 'deleted') => spans.filter((span) => span.change !== drop).map((span) => span.text).join('')
      expect(side('inserted')).toBe(ORIGINAL)
      expect(side('deleted')).toBe(option.wording)
    }
  })

  it('keeps shared words plain', () => {
    const spans = optionRedline('The party may sue.', { strength: 'light', wording: 'The party may not sue.', isDeletion: false })
    expect(spans).toEqual([{ text: 'The party may ' }, { text: 'not ', change: 'inserted' }, { text: 'sue.' }])
  })
})

describe('the engine clause', () => {
  const card = toClauseCard(message)!
  const [strong, moderate] = card.options

  it('locates by the original clause and writes the option wording', () => {
    expect(engineClauseFor(card, moderate)).toMatchObject({
      id: cardClauseId(card.messageId),
      title: 'Remedies (Section 7)',
      diffHtml: '',
      clauseText: ORIGINAL,
      proposedText: moderate.wording,
    })
    expect(engineClauseFor(card, moderate)).not.toHaveProperty('editedText')
  })

  it('hands a deletion over as an empty edit, never the bracket note', () => {
    const clause = engineClauseFor(card, strong)
    expect(clause.editedText).toBe('')
    expect(clause).not.toHaveProperty('proposedText')
    expect(JSON.stringify(clause)).not.toContain('deleted in its entirety')
  })
})

describe('merging reads', () => {
  const a = toClauseCard({ ...message, messageId: 'a' })!
  const b = toClauseCard({ ...message, messageId: 'b' })!

  it('keeps cards from earlier pages and adds new ones after', () => {
    expect(mergeCards([a], [b]).map((card) => card.messageId)).toEqual(['a', 'b'])
  })

  it('answers the same list when a read changes nothing', () => {
    const had = [a, b]
    expect(mergeCards(had, [toClauseCard({ ...message, messageId: 'a' })!])).toBe(had)
  })
})
