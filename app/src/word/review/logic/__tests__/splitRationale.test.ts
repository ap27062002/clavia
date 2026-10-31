import { describe, expect, it } from 'vitest';
import { splitRationale } from '../reviewClauses';

describe('splitRationale', () => {
  it('leaves an unbroken paragraph as one summary, which is what the pane drew before', () => {
    const prose =
      'The clause fixes exclusive venue in the courts of the county where the Discloser is headquartered, which forces ChargePoint to litigate far from Santa Clara.';

    expect(splitRationale(prose)).toEqual({ summary: prose });
  });

  it('reads a blank line as the break between the summary and its reasons', () => {
    expect(
      splitRationale('This clause crosses our walk-away line.\n\nThe term at issue is here.'),
    ).toEqual({
      summary: 'This clause crosses our walk-away line.',
      reasons: [{ text: 'The term at issue is here.' }],
    });
  });

  it('reads bullet markers the model wrote, and keeps the words without them', () => {
    const written =
      'Why this fails:\n- Refunds prepaid fees\n• No cure period\n* Terminates at will';

    expect(splitRationale(written)).toEqual({
      summary: 'Why this fails:',
      reasons: [
        { text: 'Refunds prepaid fees' },
        { text: 'No cure period' },
        { text: 'Terminates at will' },
      ],
    });
  });

  it('reads a numbered list the same way, in either punctuation', () => {
    expect(splitRationale('Three problems.\n1. Venue\n2) Governing law')).toEqual({
      summary: 'Three problems.',
      reasons: [{ text: 'Venue' }, { text: 'Governing law' }],
    });
  });

  /*
   * The frames print a numbered marker beside the first reason. Nothing in the analysis payload
   * says which run of the document a reason points at, so minting one here would be the pane
   * claiming a reference it cannot support.
   */
  it('never invents a citation', () => {
    const { reasons } = splitRationale('Summary.\n- A reason.\n- Another.');

    expect(reasons?.every((reason) => reason.citation === undefined)).toBe(true);
  });

  it('survives the ragged whitespace a model actually emits', () => {
    expect(splitRationale('  Summary.  \n\n\n   -   A reason.   \n\n')).toEqual({
      summary: 'Summary.',
      reasons: [{ text: 'A reason.' }],
    });
  });

  it('keeps a rationale that is nothing but whitespace from becoming an empty summary', () => {
    expect(splitRationale('   \n  \n ')).toEqual({ summary: '' });
  });
});
