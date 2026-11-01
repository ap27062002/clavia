import { describe, expect, it } from 'vitest';
import { getReview } from '../reviewBag';
import type { StoredReviewClause } from '../reviewRecord';
import { toReviewClause } from '../reviewRecord';
import type { PlaybookRow } from '../toPlaybookRows';

const chosenRow: PlaybookRow = {
  id: 'pb_1',
  artifactId: 'art_1',
  // the list names a clone after its artifact; the analysis, reading the record, writes 'SaaS'
  name: 'SaaS subscription agreement (copy)',
  description: 'SaaS terms',
  sections: [{ id: 'cl-1', title: 'Termination' }],
};

/** A playbook with more than the run has answered, which is what the pending rows are drawn from. */
const threeClauseRow: PlaybookRow = {
  ...chosenRow,
  sections: [
    { id: 'sec-1', title: 'Commercials', clauses: [{ id: 'cl-1', title: 'Venue' }] },
    {
      id: 'sec-2',
      title: 'Exit',
      clauses: [
        { id: 'cl-2', title: 'Termination' },
        { id: 'cl-3', title: 'Remedies' },
      ],
    },
  ],
};

const issue: StoredReviewClause = {
  title: 'Termination',
  clauseText: 'Either party may terminate on thirty days notice.',
  position: 'unacceptable',
  detail: {
    summary: 'Thirty days is short of our position.',
    suggestion: {
      position: 'preferred',
      redline: [{ text: 'Either party may terminate on' }, { text: 'thirty', change: 'deleted' }, { text: 'ninety', change: 'inserted' }, { text: 'days notice.' }],
    },
  },
};
const scored = [toReviewClause(issue)].flatMap((clause) => clause ?? []);

/*
 * Which of the two possible reviews the pane is handed.
 *
 * The case that matters is the RE-RUN: the run empties its clauses as it starts, so nothing but
 * this rule stops the pane drawing yesterday's verdicts over a document being read again.
 */
describe('the review the pane is fed', () => {
  it('is the clauses the run scored, under the name the reader chose', () => {
    const bag = getReview({ clauses: scored, chosenRow, playbookId: 'pb_1' });
    expect(bag).toMatchObject({ playbookId: 'pb_1', playbookName: chosenRow.name });
    expect(bag).toHaveProperty('clauses', [expect.objectContaining({ title: 'Termination' })]);
  });

  it('falls back to the playbook itself before any clause has been scored', () => {
    expect(getReview({ clauses: undefined, chosenRow: threeClauseRow, playbookId: 'pb_1' })).toEqual({
      playbookId: 'pb_1',
      playbookName: threeClauseRow.name,
      clauses: [
        { id: 'cl-1', title: 'Venue', position: 'unscored' },
        { id: 'cl-2', title: 'Termination', position: 'unscored' },
        { id: 'cl-3', title: 'Remedies', position: 'unscored' },
      ],
    });
  });

  // the bug: a re-run showed "Gathering edits" over a list of verdicts that were not being gathered
  it('shows the playbook, not the earlier review, while a re-run is in flight', () => {
    expect(getReview({ clauses: [], chosenRow: threeClauseRow, playbookId: 'pb_1' })?.clauses).toEqual([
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
      chosenRow: threeClauseRow,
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
    const extra = toReviewClause({ title: 'Assignment', position: 'preferred' });
    const bag = getReview({
      clauses: [...scored, ...(extra ? [extra] : [])],
      chosenRow: threeClauseRow,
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
    const bag = getReview({ clauses: scored, chosenRow: threeClauseRow, playbookId: 'pb_1' });

    expect(bag).toHaveProperty('clauses', [
      expect.objectContaining({ title: 'Venue', position: 'unscored' }),
      expect.objectContaining({ title: 'Termination', position: 'unacceptable' }),
      expect.objectContaining({ title: 'Remedies', position: 'unscored' }),
    ]);
  });

  it('has nothing to draw with no playbook chosen', () => {
    expect(
      getReview({ clauses: [], chosenRow: undefined, playbookId: undefined }),
    ).toBeUndefined();
  });
});
