import { describe, expect, it } from 'vitest';
import type { ReviewClauseRow } from '@/data/contracts';
import { getReview } from '../reviewBag';
import type { PlaybookRow } from '../livePlaybooks';
import { toReviewClauseFromRow } from '../reviewClauseRows';
import type { PlaybookClause } from '../../types';

const chosenRow: PlaybookRow = {
  id: 'pb_1',
  // the name the reader picked in the list, not the one the review wrote down
  name: 'SaaS subscription agreement (copy)',
  description: 'SaaS terms',
};

const playbookClause = (id: string, title: string): PlaybookClause => ({
  id,
  title,
  startingPosition: '',
  notAcceptable: [],
  fallbacks: [],
});

/** A playbook with more than the run has answered, which is what the pending rows are drawn from. */
const threeClauses = [playbookClause('cl-1', 'Venue'), playbookClause('cl-2', 'Termination'), playbookClause('cl-3', 'Remedies')];

const issue = {
  id: 'e_rc_1',
  clause_key: 'REQ-1-rc-1',
  contract: 'REQ-1',
  n: 1,
  heading: 'Termination',
  text: 'Either party may terminate on thirty days notice.',
  status: 'walkaway',
  summary: 'Thirty days is short of our position.',
  segments: [
    { kind: 'text', text: 'Either party may terminate on ' },
    { kind: 'del', text: 'thirty' },
    { kind: 'ins', text: 'ninety' },
    { kind: 'text', text: ' days notice.' },
  ],
} satisfies ReviewClauseRow;
const scored = [toReviewClauseFromRow(issue)].flatMap((clause) => clause ?? []);

/*
 * Which of the two possible reviews the pane is handed.
 *
 * The case that matters is the RE-RUN: the run empties its clauses as it starts, so nothing but
 * this rule stops the pane drawing yesterday's verdicts over a document being read again.
 */
describe('the review the pane is fed', () => {
  it('is the clauses the run scored, under the name the reader chose', () => {
    const bag = getReview({ clauses: scored, chosenRow, playbookClauses: [playbookClause('cl-1', 'Termination')], playbookId: 'pb_1' });
    expect(bag).toMatchObject({ playbookId: 'pb_1', playbookName: chosenRow.name });
    expect(bag).toHaveProperty('clauses', [expect.objectContaining({ title: 'Termination' })]);
  });

  it('falls back to the playbook itself before any clause has been scored', () => {
    expect(getReview({ clauses: undefined, chosenRow, playbookClauses: threeClauses, playbookId: 'pb_1' })).toEqual({
      playbookId: 'pb_1',
      playbookName: chosenRow.name,
      clauses: [
        { id: 'cl-1', title: 'Venue', position: 'unscored' },
        { id: 'cl-2', title: 'Termination', position: 'unscored' },
        { id: 'cl-3', title: 'Remedies', position: 'unscored' },
      ],
    });
  });

  // the bug: a re-run showed "Gathering edits" over a list of verdicts that were not being gathered
  it('shows the playbook, not the earlier review, while a re-run is in flight', () => {
    expect(getReview({ clauses: [], chosenRow, playbookClauses: threeClauses, playbookId: 'pb_1' })?.clauses).toEqual([
      expect.objectContaining({ title: 'Venue', position: 'unscored' }),
      expect.objectContaining({ title: 'Termination', position: 'unscored' }),
      expect.objectContaining({ title: 'Remedies', position: 'unscored' }),
    ]);
  });

  /*
   * The report: during a run the rows appeared one at a time, the list growing from the top under
   * the reader's pointer with no way to tell a run two clauses in from a finished one. The
   * playbook already says which clauses there are, so the list holds its full height from the
   * first frame and each verdict lands on the row that was waiting for it.
   */
  it('holds the whole playbook, in its own order, while the run is still answering', () => {
    const bag = getReview({
      clauses: scored,
      chosenRow,
      playbookClauses: threeClauses,
      playbookId: 'pb_1',
    });

    expect(bag).toHaveProperty('clauses', [
      expect.objectContaining({ title: 'Venue', position: 'unscored' }),
      expect.objectContaining({ title: 'Termination', position: 'unacceptable' }),
      expect.objectContaining({ title: 'Remedies', position: 'unscored' }),
    ]);
  });

  // the run reads the document too, so it can name a provision the playbook does not list
  it('keeps a scored clause the playbook never listed, after the ones it did', () => {
    const extra = toReviewClauseFromRow({ ...issue, n: 2, heading: 'Assignment', status: 'preferred' });
    const bag = getReview({
      clauses: [...scored, ...(extra ? [extra] : [])],
      chosenRow,
      playbookClauses: threeClauses,
      playbookId: 'pb_1',
    });

    expect(bag).toHaveProperty('clauses', [
      expect.objectContaining({ title: 'Venue' }),
      expect.objectContaining({ title: 'Termination' }),
      expect.objectContaining({ title: 'Remedies' }),
      expect.objectContaining({ title: 'Assignment' }),
    ]);
  });

  /*
   * No run flag gates the join, which is the ChargePoint legal add-in's own rule: its clause list
   * joins the playbook to the streamed results unconditionally. A flag would have to be right, and
   * the request it would be read from dies at the gateway while clauses are still being written —
   * at which point every waiting row would disappear.
   */
  it('still holds the whole playbook with nothing saying a run is in flight', () => {
    const bag = getReview({ clauses: scored, chosenRow, playbookClauses: threeClauses, playbookId: 'pb_1' });

    expect(bag).toHaveProperty('clauses', [
      expect.objectContaining({ title: 'Venue', position: 'unscored' }),
      expect.objectContaining({ title: 'Termination', position: 'unacceptable' }),
      expect.objectContaining({ title: 'Remedies', position: 'unscored' }),
    ]);
  });

  it('has nothing to draw with no playbook chosen', () => {
    expect(
      getReview({ clauses: [], chosenRow: undefined, playbookClauses: [], playbookId: undefined }),
    ).toBeUndefined();
  });
});
