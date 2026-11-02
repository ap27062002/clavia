import { describe, expect, it } from 'vitest';
import { isAgreedChange } from '../plan/agreed';
import { resolveInputs, resolveMode } from '../plan/inputs';
import { diffOps, matchQuoteStyle } from '../plan/ops';
import { planClause, written } from './helpers/planClause';

describe('resolveInputs', () => {
  it('reads the document wording from the redline without blue and the proposal without red', () => {
    const inputs = resolveInputs({
      id: 'governing-law',
      title: 'Governing Law',
      diffHtml:
        'law of <span style="color:#B91C1C">Arizona</span><span style="color:#2563EB">Texas</span>.',
    });
    expect(inputs).toMatchObject({
      originalText: 'law of Arizona.',
      updatedText: 'law of Texas.',
      source: 'diff',
    });
  });

  it('takes the proposal when the redline has no marked spans, and the edit over both', () => {
    const base = {
      id: 'x',
      title: 'X',
      diffHtml: 'law of Arizona.',
      proposedText: 'law of Texas.',
    };
    expect(resolveInputs(base)).toMatchObject({ updatedText: 'law of Texas.', source: 'proposal' });
    expect(resolveInputs({ ...base, editedText: '' })).toMatchObject({
      updatedText: '',
      hasEdit: true,
      source: 'edit',
    });
  });
});

describe('resolveMode', () => {
  it('reads tracking and comment from the mode, and the comment text in precedence order', () => {
    expect(resolveMode('untracked+comment', undefined, 'Matches playbook')).toEqual({
      track: false,
      wantComment: true,
      commentText: 'Matches playbook',
    });
    expect(resolveMode('tracked', '  Texas law  per playbook ', 'ignored')).toMatchObject({
      track: true,
      wantComment: false,
      commentText: 'Texas law per playbook',
    });
    expect(resolveMode('tracked+comment', 'null', undefined).commentText).toBe(
      'Revised to reflect our position on this clause.',
    );
  });
});

describe('diffOps', () => {
  it('replaces only the changed word', () => {
    const before = 'State of Arizona, without';
    const { ops, expectedAfter } = diffOps({
      before,
      after: 'State of New York, without',
      originalText: before,
    });
    expect(ops).toEqual([{ from: 9, to: 16, text: 'New York' }]);
    expect(expectedAfter).toBe('State of New York, without');
  });

  it("merges edits split by punctuation or one short word: 'one (1) year' is ONE redline", () => {
    const before = 'for one (1) year after';
    const { ops } = diffOps({ before, after: 'for two (2) years after', originalText: before });
    expect(ops).toEqual([{ from: 4, to: 16, text: 'two (2) years' }]);
  });

  // the counterparty's "ten (10)" put back to "three (3)": the ")" both share goes with the edit,
  // or our insertion "three (3" ends glued to their ")" and the word has two authors
  it("takes a bracket's closing ')' into the edit that opens it: 'ten (10)' -> 'three (3)'", () => {
    const before = 'continues for ten (10) years.';
    const { ops, expectedAfter } = diffOps({
      before,
      after: 'continues for three (3) years.',
      originalText: before,
    });
    expect(ops).toEqual([{ from: 14, to: 22, text: 'three (3)' }]);
    expect(before.slice(14, 22)).toBe('ten (10)');
    expect(expectedAfter).toBe('continues for three (3) years.');
  });

  it('takes a full-width closing bracket into the edit too', () => {
    const before = 'continues for ten（10） years.';
    const { ops, expectedAfter } = diffOps({ before, after: 'continues for three（3） years.', originalText: before });
    expect(ops).toHaveLength(1);
    expect(before.slice(ops[0].from, ops[0].to)).toBe('ten（10）');
    expect(ops[0].text).toBe('three（3）');
    expect(expectedAfter).toBe('continues for three（3） years.');
  });

  it("takes a bracket's opening '(' into an edit that closes it, and leaves a kept pair alone", () => {
    const before = 'within (10) days';
    const closing = diffOps({ before, after: 'within (15 days)', originalText: before });
    expect(closing.ops[0]).toEqual({ from: 7, to: 11, text: '(15' });
    expect(closing.expectedAfter).toBe('within (15 days)');
    // only the number changes: the redline stays the number, the brackets are not struck
    const inner = diffOps({ before, after: 'within (15) days', originalText: before });
    expect(inner.ops).toEqual([{ from: 8, to: 10, text: '15' }]);
  });

  it('does not take punctuation after a bracket, nor a ")" an edit did not open', () => {
    const before = 'for ten (10). Then';
    const { ops } = diffOps({ before, after: 'for three (3). Then', originalText: before });
    expect(ops).toEqual([{ from: 4, to: 12, text: 'three (3)' }]);
  });

  it('drops whitespace-only edits and folds a new line break when no paragraph is added', () => {
    const before = 'shall return\nall materials';
    expect(
      diffOps({ before, after: 'shall return all materials', originalText: before }).ops,
    ).toEqual([]);
  });

  it('never types a bare section label the agent original already had', () => {
    const before = 'Return. Upon request';
    const { ops } = diffOps({
      before,
      after: '21. Return. Upon request',
      originalText: '21. Return. Upon request',
    });
    expect(ops).toEqual([]);
  });
});

describe('matchQuoteStyle', () => {
  it('writes curly quotes into a curly document and straight into a straight one', () => {
    expect(matchQuoteStyle('the “Purpose”', 'the "Purpose" and the Party\'s')).toBe(
      'the “Purpose” and the Party’s',
    );
    expect(matchQuoteStyle('the "Purpose"', 'the “Purpose”')).toBe('the "Purpose"');
  });
});

describe('planning a clause', () => {
  it("writes 'law of Texas.' over 'law of Arizona.' as one word replacement", () => {
    const planned = planClause({
      paragraphs: ['This Agreement is governed by the law of Arizona.'],
      original: 'governed by the law of Arizona.',
      updated: 'governed by the law of Texas.',
    });
    if (planned.kind !== 'planned') throw new Error(planned.kind);
    expect(planned.edits.ops).toEqual([{ from: 41, to: 48, text: 'Texas' }]);
    expect(written(planned)).toBe('This Agreement is governed by the law of Texas.');
  });

  it('never types a section label Word numbers itself (8.)', () => {
    const planned = planClause({
      paragraphs: [
        'Recipient shall protect the information received under this Agreement.',
        'Return/Destruction. Upon written request Recipient shall promptly return all materials.',
      ],
      original:
        'Recipient shall protect the information received under this Agreement.8. Return/Destruction. Upon written request Recipient shall promptly return all materials.',
      updated:
        'Recipient shall protect the information received under this Agreement.8. Return/Destruction. Upon written request Recipient shall promptly return or destroy all materials.',
    });
    if (planned.kind !== 'planned') throw new Error(planned.kind);
    expect(planned.edits.ops.map((op) => op.text)).toEqual(['or destroy ']);
    expect(written(planned)).not.toMatch(/8\./);
  });

  it("never types context the agent included from outside the clause ('WHEREAS:8.')", () => {
    const planned = planClause({
      paragraphs: [
        'Counterparty is entering into this Agreement to evaluate a possible transaction.',
      ],
      original:
        'WHEREAS:8. Counterparty is entering into this Agreement to evaluate a possible transaction.',
      updated:
        'WHEREAS:8. Counterparty is entering into this Agreement to assess a possible transaction.',
    });
    if (planned.kind !== 'planned') throw new Error(planned.kind);
    expect(planned.edits.ops.map((op) => op.text)).toEqual(['assess']);
    expect(planned.trace.toString()).toContain('context=WHEREAS:8.');
  });

  it('writes nothing when the new wording is already in the document [C-06]', () => {
    const planned = planClause({
      paragraphs: [
        'Recipient shall not be required to purge its archives, provided that they remain confidential.',
      ],
      original: 'Recipient shall not be required to purge its archives.',
      updated:
        'Recipient shall not be required to purge its archives, provided that they remain confidential.',
    });
    if (planned.kind !== 'planned') throw new Error(planned.kind);
    expect(planned.edits.ops).toEqual([]);
    expect(planned.trace.toString()).toContain('already=yes');
  });

  it('still writes the change on a first apply', () => {
    const planned = planClause({
      paragraphs: ['Recipient shall not be required to purge its archives.'],
      original: 'Recipient shall not be required to purge its archives.',
      updated:
        'Recipient shall not be required to purge its archives, provided that they remain confidential.',
    });
    if (planned.kind !== 'planned') throw new Error(planned.kind);
    expect(planned.trace.toString()).not.toContain('already=yes');
    expect(written(planned)).toBe(
      'Recipient shall not be required to purge its archives, provided that they remain confidential.',
    );
  });
});

describe('isAgreedChange (STEP 8b)', () => {
  const before = 'shall return all materials within ten days';
  const plan = {
    before,
    spanS: 0,
    spanE: before.length,
    ops: [{ from: 35, to: 38, text: 'thirty' }],
  };
  const change = (text: string, prefix: string, isInsertion = true) => ({
    isInsertion,
    text,
    prefix,
    paraStart: 0,
    paraLength: before.length,
  });

  it('accepts a counterparty insertion the proposal keeps untouched', () => {
    expect(isAgreedChange(change('all', 'shall return '), plan)).toBe(true);
  });

  it('leaves an insertion our edit overlaps', () => {
    expect(isAgreedChange(change('ten', 'shall return all materials within '), plan)).toBe(false);
  });

  it('accepts a deletion the proposal does not put back, and leaves one it restores', () => {
    expect(isAgreedChange(change('promptly', 'shall ', false), plan)).toBe(true);
    const restoring = { ...plan, ops: [{ from: 6, to: 6, text: 'promptly ' }] };
    expect(isAgreedChange(change('promptly', 'shall ', false), restoring)).toBe(false);
  });

  // the counterparty struck "three (3)" and inserted "ten (10)"; our edit puts "three (3)" back,
  // which the diff writes as "ten (10" -> "three (3" with the shared ")" left standing
  it('leaves a deletion the proposal puts back even when the edit stops short of its punctuation', () => {
    const current = 'continues for ten (10) years';
    const termPlan = {
      before: current,
      spanS: 0,
      spanE: current.length,
      ops: [{ from: 14, to: 21, text: 'three (3' }],
    };
    const deletion = {
      isInsertion: false,
      text: 'three (3)',
      prefix: 'continues for ',
      paraStart: 0,
      paraLength: current.length,
    };
    expect(isAgreedChange(deletion, termPlan)).toBe(false);
    // a different number is not "putting back": that deletion is still agreed
    const other = { ...termPlan, ops: [{ from: 14, to: 21, text: 'twelve (12' }] };
    expect(isAgreedChange(deletion, other)).toBe(true);
  });
});
