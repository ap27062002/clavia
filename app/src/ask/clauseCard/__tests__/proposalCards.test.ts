import { beforeEach, describe, expect, it } from 'vitest'

import { updateCard } from '@/ask/clauseCard/cardStore'

import {
  addProposalCards,
  claimProposalCards,
  clearProposalCards,
  isProposalCard,
  proposalCard,
  proposalCards,
} from '../proposalCards'

// The edits propose_doc_edits passed, as clause cards (LB-1077,
// google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards).

describe('a proposed edit as a clause card', () => {
  it('hands Apply the edit’s own words, and each wording offered for them', () => {
    const card = proposalCard('call-1', {
      id: 'term',
      section: 'Term',
      old_text: 'two (2) years',
      new_text: 'five (5) years',
      new_text_label: 'Five years',
      alternatives: [{ label: 'Three years', text: 'three (3) years' }],
      reasoning: 'The playbook asks for five.',
    })
    expect(card.messageId).toBe('proposal:call-1:term')
    expect(isProposalCard(card.messageId)).toBe(true)
    expect(card.subject).toBe('Term')
    expect(card.originalText).toBe('two (2) years')
    expect(card.findings).toEqual(['The playbook asks for five.'])
    expect(card.options).toEqual([
      { strength: 'strong', wording: 'five (5) years', isDeletion: false, label: 'Five years' },
      { strength: 'moderate', wording: 'three (3) years', isDeletion: false, label: 'Three years' },
    ])
  })

  it('names a lone wording "Proposed", unnamed alternatives by number, and keeps three at most', () => {
    expect(proposalCard('c', { id: 'a', old_text: 'own costs', new_text: 'shared costs' }).options.map((o) => o.label)).toEqual(['Proposed'])
    const many = proposalCard('c', {
      id: 'b',
      change_summary: 'Costs',
      old_text: 'own costs',
      new_text: 'shared costs',
      alternatives: [{ text: 'half the costs' }, { text: 'no costs' }, { text: 'all costs' }],
    })
    expect(many.subject).toBe('Costs')
    expect(many.options.map((o) => o.label)).toEqual(['Option 1', 'Option 2', 'Option 3'])
  })

  it('cuts a long option name to thirty characters', () => {
    const card = proposalCard('c', { id: 'l', old_text: 'own costs', new_text: 'shared costs', new_text_label: 'A very long label the model wrote for this wording' })
    expect(card.options[0].label).toHaveLength(30)
    expect(card.options[0].label?.endsWith('…')).toBe(true)
  })

  it('an empty new_text deletes the words', () => {
    const card = proposalCard('c', { id: 'd', old_text: ' from the Effective Date', new_text: '' })
    expect(card.options[0]).toMatchObject({ wording: '', isDeletion: true })
    expect(card.subject).toBe('Proposed edit')
  })
})

describe('the proposal cards of the open chat', () => {
  beforeEach(() => {
    clearProposalCards()
  })

  it('the same call answered twice gives its cards once', () => {
    const card = proposalCard('call-1', { id: 'term', old_text: 'two (2) years', new_text: 'five (5) years' })
    addProposalCards([card])
    addProposalCards([card])
    expect(proposalCards()).toHaveLength(1)
  })

  it('the same edit proposed again while its card still waits is not drawn twice; once settled, it may be', () => {
    const edit = { id: 'term', old_text: 'two (2) years', new_text: 'five (5) years' }
    addProposalCards([proposalCard('call-1', edit)])
    addProposalCards([proposalCard('call-2', { ...edit, id: 'term-again' })])
    expect(proposalCards().map((card) => card.messageId)).toEqual(['proposal:call-1:term'])
    // another wording for the same words is a new card
    addProposalCards([proposalCard('call-3', { ...edit, new_text: 'three (3) years' })])
    expect(proposalCards()).toHaveLength(2)
    // dismissed: the same edit proposed again comes back as a card of its own
    updateCard('proposal:call-1:term', () => ({ dismissed: true }))
    addProposalCards([proposalCard('call-4', edit)])
    expect(proposalCards().map((card) => card.messageId)).toContain('proposal:call-4:term')
  })

  it('keeps a first turn’s cards when its chat gets an id, and drops them for another chat or a new one', () => {
    addProposalCards([proposalCard('call-1', { id: 'term', old_text: 'two (2) years', new_text: 'five (5) years' })])
    claimProposalCards(undefined)
    claimProposalCards('chat-a')
    expect(proposalCards()).toHaveLength(1)
    claimProposalCards('chat-a')
    expect(proposalCards()).toHaveLength(1)
    claimProposalCards('chat-b')
    expect(proposalCards()).toHaveLength(0)
    addProposalCards([proposalCard('call-2', { id: 'term', old_text: 'two (2) years', new_text: 'five (5) years' })])
    clearProposalCards()
    expect(proposalCards()).toHaveLength(0)
  })
})
