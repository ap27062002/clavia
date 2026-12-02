import { beforeEach, describe, expect, it } from 'vitest';

import { allCards, readCard, updateCard } from '@/ask/clauseCard/cardStore';
import { cardClauseId, engineClauseFor } from '@/ask/clauseCard/clauseDiff';
import { clearProposalCards, proposalCards } from '@/ask/clauseCard/proposalCards';
import { runAskTool } from '@/documentHost/web/askTools';

import { sampleDoc, TERM } from '../../dev/fakeDocs';
import { googleDocsHostFrom } from '../../googleDocsHost';
import { GOOGLE_ASK_TOOLS, googleAskDocAccess } from '../googleAskAccess';
import { googleTurnContext } from '../googleTurnContext';

// propose_doc_edits in the Google sidebar draws its edits as clause cards (LB-1077,
// google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards): the tool keeps the edits that passed,
// each card's Apply writes a Google suggestion through the host, and <user_reviewed_edits> tells
// the agent what the person did with them, as it tells the card tool's cards.

const PROPOSE = {
  edits: [
    { id: 'term', section: 'Term', old_text: 'two (2) years', new_text: 'five (5) years', reasoning: 'The playbook asks for five.' },
    { id: 'law', change_summary: 'Governing law', old_text: 'State of New York', new_text: 'State of Delaware' },
    { id: 'gone', old_text: 'not in the document', new_text: 'x' },
  ],
};

function setUp() {
  const doc = sampleDoc();
  const docs = doc.transport();
  const host = googleDocsHostFrom(docs);
  const access = googleAskDocAccess(docs, host);
  return { doc, host, access };
}

describe('a proposal in the Google sidebar, as clause cards', () => {
  beforeEach(() => {
    clearProposalCards();
  });

  it('one card per edit that passed, for the words it changes; the same call again adds none', async () => {
    const { access } = setUp();
    const answer = await runAskTool('propose_doc_edits', PROPOSE, access, GOOGLE_ASK_TOOLS, { toolCallId: 'call-1' });
    expect(answer.success).toBe(true);
    const cards = proposalCards();
    expect(cards.map((card) => card.messageId)).toEqual(['proposal:call-1:term', 'proposal:call-1:law']);
    expect(cards[0]).toMatchObject({ subject: 'Term', originalText: 'two (2) years', findings: ['The playbook asks for five.'] });
    expect(cards[0].options).toEqual([{ strength: 'strong', wording: 'five (5) years', isDeletion: false, label: 'Proposed' }]);

    await runAskTool('propose_doc_edits', PROPOSE, access, GOOGLE_ASK_TOOLS, { toolCallId: 'call-1' });
    expect(proposalCards()).toHaveLength(2);
  });

  it('a proposal with nothing that passed draws no card', async () => {
    const { access } = setUp();
    const answer = await runAskTool('propose_doc_edits', { edits: [PROPOSE.edits[2]] }, access, GOOGLE_ASK_TOOLS, { toolCallId: 'call-2' });
    expect(answer.success).toBe(false);
    expect(proposalCards()).toHaveLength(0);
  });

  it('Apply writes the card as a Google suggestion, and the next turn reports it applied, and the other dismissed', async () => {
    const { doc, host, access } = setUp();
    await runAskTool('propose_doc_edits', PROPOSE, access, GOOGLE_ASK_TOOLS, { toolCallId: 'call-3' });
    const [term, law] = proposalCards();
    // as ClauseCard's Apply and Dismiss do
    const outcome = await host.apply({ clause: engineClauseFor(term, term.options[0]), records: readCard(term.messageId).records, mode: 'tracked' });
    expect(outcome.code).toBe('done');
    updateCard(term.messageId, () => ({ records: outcome.records, applied: term.options[0].strength, appliedLabel: term.options[0].label, pending: false, subject: term.subject }));
    updateCard(law.messageId, () => ({ dismissed: true, subject: law.subject }));
    expect(doc.markup()[8]).toBe('The obligations in this Agreement last for [-two (2)-][+five (5)+] years from the Effective Date.');

    const turns = googleTurnContext({ snapshot: access.snapshot, selection: () => '', cards: allCards });
    const reviewed = (await turns.build()).find((block) => block.startsWith('<user_reviewed_edits>')) ?? '';
    expect(reviewed).toContain('- "Term": applied (Proposed)');
    expect(reviewed).toContain('- "Governing law": dismissed');

    // Undo takes the suggestion back
    const undone = await host.undo({ clause: engineClauseFor(term, term.options[0]), records: outcome.records });
    expect(undone.code).toBe('reverted');
    expect(doc.paragraphs()).toContain(TERM);
  });

  it('tells the agent which edits had wordings the card could not show', async () => {
    const { access } = setUp();
    const answer = await runAskTool('propose_doc_edits', {
      edits: [{ id: 'term', old_text: 'two (2) years', new_text: 'five (5) years', alternatives: [{ text: 'three (3) years' }, { text: 'four (4) years' }, { text: 'six (6) years' }] }],
    }, access, GOOGLE_ASK_TOOLS, { toolCallId: 'call-5' });
    expect(answer).toMatchObject({ success: true, result: { dropped_alternatives: [{ id: 'term', dropped: 1 }] } });
    expect(proposalCards()[0].options).toHaveLength(3);
  });

  it('Apply after the paragraph was rewritten is refused, and writes nothing', async () => {
    const { doc, host, access } = setUp();
    await runAskTool('propose_doc_edits', PROPOSE, access, GOOGLE_ASK_TOOLS, { toolCallId: 'call-6' });
    const [term] = proposalCards();
    // someone rewrites the Term paragraph before the person presses Apply
    const rewrite = { ...term, messageId: 'someone-else', originalText: TERM, options: [{ ...term.options[0], wording: 'Either party may end this Agreement on ninety days notice.' }] };
    const first = await host.apply({ clause: engineClauseFor(rewrite, rewrite.options[0]), records: {}, mode: 'untracked' });
    expect(first.code).toBe('done-untracked');
    const before = doc.markup();
    const suggestions = doc.pendingSuggestions().length;
    const outcome = await host.apply({ clause: engineClauseFor(term, term.options[0]), records: {}, mode: 'tracked' });
    expect(outcome.code).not.toBe('done');
    expect(outcome.records[cardClauseId(term.messageId)]?.level).not.toBe('success');
    expect(doc.markup()).toEqual(before);
    expect(doc.pendingSuggestions()).toHaveLength(suggestions);
  });

  // why a card hands Apply the phrase, not its paragraph: two cards in one paragraph, and someone's
  // edit there, each keep the other's words
  it('two cards in one paragraph both land, and neither puts back what the other, or someone else, changed', async () => {
    const { doc, host, access } = setUp();
    await runAskTool('propose_doc_edits', {
      edits: [
        { id: 'years', old_text: 'two (2) years', new_text: 'five (5) years' },
        { id: 'date', old_text: 'from the Effective Date', new_text: 'from the Signing Date' },
      ],
    }, access, GOOGLE_ASK_TOOLS, { toolCallId: 'call-7' });
    const [years, date] = proposalCards();
    // someone else changes the paragraph's opening words before either is applied
    const other = { ...years, messageId: 'someone-else', originalText: 'The obligations in this Agreement', options: [{ ...years.options[0], wording: 'The duties in this Agreement' }] };
    expect((await host.apply({ clause: engineClauseFor(other, other.options[0]), records: {}, mode: 'untracked' })).code).toBe('done-untracked');
    expect((await host.apply({ clause: engineClauseFor(years, years.options[0]), records: {}, mode: 'tracked' })).code).toBe('done');
    expect((await host.apply({ clause: engineClauseFor(date, date.options[0]), records: {}, mode: 'tracked' })).code).toBe('done');
    expect(doc.markup()[8]).toBe('The duties in this Agreement last for [-two (2)-][+five (5)+] years from the [-Effective-][+Signing+] Date.');
  });
});
