import { describe, expect, it } from 'vitest';

import type { ClauseCardModel } from '@/ask/clauseCard/cardModel';
import { cardClauseId, engineClauseFor } from '@/ask/clauseCard/clauseDiff';
import { runAskTool } from '@/documentHost/web/askTools';

import { sampleDoc, TERM, TERM_NEW } from '../../dev/fakeDocs';
import { googleDocsHostFrom } from '../../googleDocsHost';
import { GOOGLE_ASK_TOOLS, googleAskDocAccess } from '../googleAskAccess';

// An edit Ask Clavia proposes, applied on the Google Doc (LB-1077). The card's Apply goes through
// the host's apply, as ClauseCard makes it (engineClauseFor + host.apply), so on the Google host it
// lands as a Google suggestion in the signed-in person's name, and Undo takes it back.

/** A card for one proposal, as the Ask tab draws it: the clause as the document reads it, and the new wording. */
const cardFor = (now: string, proposed: string): ClauseCardModel => ({
  messageId: 'msg-term',
  subject: 'Term 2 → 5 years',
  originalText: now,
  findings: ['Five years matches the playbook.'],
  options: [{ strength: 'moderate', wording: proposed, isDeletion: false }],
  whatItDoes: [],
  watchItems: [],
  actions: [],
});

describe('a proposed edit, applied on the Google Doc', () => {
  it('the proposal passes the tools’ check, and Apply writes it as a Google suggestion through host.apply', async () => {
    const doc = sampleDoc();
    const docs = doc.transport();
    const host = googleDocsHostFrom(docs);
    const proposed = await runAskTool('propose_doc_edits', { edits: [{ old_text: TERM, new_text: TERM_NEW }] }, googleAskDocAccess(docs, host), GOOGLE_ASK_TOOLS);
    expect(proposed.success).toBe(true);

    const card = cardFor(TERM, TERM_NEW);
    const outcome = await host.apply({ clause: engineClauseFor(card, card.options[0]), records: {}, mode: 'tracked' });
    expect(outcome.code).toBe('done');
    const record = outcome.records[cardClauseId(card.messageId)];
    expect(record.tracked).toBe(true);
    // a suggestion, not a plain edit: the old words struck, the new ones in, both by the signed-in person
    expect(doc.markup()[8]).toBe('The obligations in this Agreement last for [-two (2)-][+five (5)+] years from the Effective Date.');
    expect(doc.pendingSuggestions().filter((suggestion) => suggestion.author === 'Ana Lawyer')).toHaveLength(2);

    const undone = await host.undo({ clause: engineClauseFor(card, card.options[0]), records: outcome.records });
    expect(undone.code).toBe('reverted');
    expect(doc.paragraphs()).toContain(TERM);
    expect(doc.pendingSuggestions().filter((suggestion) => suggestion.author === 'Ana Lawyer')).toHaveLength(0);
  });

  it('after Apply, the tools read the person’s own suggestion as a pending change by them', async () => {
    const doc = sampleDoc();
    const docs = doc.transport();
    const host = googleDocsHostFrom(docs);
    const card = cardFor(TERM, TERM_NEW);
    await host.apply({ clause: engineClauseFor(card, card.options[0]), records: {}, mode: 'tracked' });
    const overview = await runAskTool('get_doc_overview', {}, googleAskDocAccess(docs, host), GOOGLE_ASK_TOOLS);
    const changes = (overview as { result: { trackedChanges: { author: string; type: string; text: string }[] } }).result.trackedChanges;
    expect(changes).toEqual(expect.arrayContaining([
      expect.objectContaining({ author: 'Ana Lawyer', type: 'Deleted', text: 'two (2)' }),
      expect.objectContaining({ author: 'Ana Lawyer', type: 'Added', text: 'five (5)' }),
    ]));
  });
});
