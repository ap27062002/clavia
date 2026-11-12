import { beforeEach, describe, expect, it } from 'vitest';
import { applyClause } from '../../engine/apply/applyClause';
import type { ClauseRecords, EngineClause } from '../../engine/types';
import { undoApply } from '../../engine/undo/undoApply';
import type { FakeDocument } from '../fakeWord';
import { freshDocument, paragraphWith } from './helpers';

// LB-607: "Add comment" on a clause already applied. The card sends the clause as it was analysed
// (its OLD wording), and the comment used to go through the apply again, which looked the clause
// up by that old wording: after a rewrite it no longer matched, and nothing was written.

const REMEDIES =
  'Quillmere agrees that any breach of this Agreement will cause irreparable harm to Tallow Creek, and that Tallow Creek is entitled to injunctive relief without posting a bond, in addition to all other remedies, including its legal fees.';
// a rewrite, not a word or two: the old wording no longer finds the clause
const REWRITE =
  'Each party may seek equitable relief for a breach of this Agreement, subject to proving its loss before a court of competent jurisdiction.';

const clause: EngineClause = {
  id: 'clause-remedies',
  title: 'Remedies',
  diffHtml: REMEDIES,
  clauseText: REMEDIES,
  proposedText: REWRITE,
  rationale: 'Our playbook does not allow fee shifting or relief without a bond.',
  recommendation: 'counter',
};

let doc: FakeDocument;
let records: ClauseRecords;

beforeEach(() => {
  doc = freshDocument();
  records = {};
});

const commentTexts = () => doc.comments.map((comment) => comment.content);

describe('a comment on a clause already applied (LB-607)', () => {
  for (const mode of ['tracked', 'untracked'] as const) {
    it(`lands after a ${mode} rewrite, and writes no words`, async () => {
      const applied = await applyClause({ clause, records, mode });
      expect(applied.level).toBe('success');
      expect(paragraphWith(doc, 'equitable relief')).toBe(REWRITE);

      const commented = await applyClause({
        clause,
        records: applied.records,
        mode: 'tracked+comment',
        commentText: 'Added after applying.',
      });
      expect(commented.code).toBe('comment-only');
      expect(commented.level).toBe('success');
      expect(commentTexts()).toContain('Added after applying.');
      // the clause still reads exactly as the apply left it
      expect(paragraphWith(doc, 'equitable relief')).toBe(REWRITE);
    });
  }

  it('a clause never applied still applies with its comment, as before', async () => {
    const applied = await applyClause({ clause, records, mode: 'tracked+comment', commentText: 'With the change.' });
    expect(applied.code).toBe('done');
    expect(commentTexts()).toContain('With the change.');
    expect(paragraphWith(doc, 'equitable relief')).toBe(REWRITE);
  });

  it('undo of the clause still works after a late comment', async () => {
    const applied = await applyClause({ clause, records, mode: 'tracked' });
    const commented = await applyClause({
      clause,
      records: applied.records,
      mode: 'tracked+comment',
      commentText: 'Added after applying.',
    });
    // the card keeps the apply's own record when a comment is added later (keepApplyTrace)
    const kept = { ...commented.records, [clause.id]: { ...applied.records[clause.id], commentText: 'Added after applying.' } };
    const undone = await undoApply({ clause, records: kept });
    expect(undone.level).not.toBe('error');
    expect(paragraphWith(doc, 'irreparable harm')).toBe(REMEDIES);
  });
});
