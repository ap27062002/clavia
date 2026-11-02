import { beforeEach, describe, expect, it, vi } from 'vitest';
import { WORD_ACTIONS } from '../../bridge/wordActions';
import { acceptChanges, undoAccept } from '../../engine/accept/acceptChanges';
import { applyClause } from '../../engine/apply/applyClause';
import type { ClauseRecords, EngineClause } from '../../engine/types';
import { undoApply } from '../../engine/undo/undoApply';
import type { FakeDocument } from '../fakeWord';
import { FakeBody } from '../fakeWord/ranges';
import { COUNTERPARTY, READER } from '../sampleContract';
import { currentParagraphs, freshDocument, installExecuteOfficeJs, paragraphWith } from './helpers';

// The REAL Word engine (apply, undo, accept, undo accept) and bridge, run against the fake Word.

const REMEDIES =
  'Quillmere agrees that any breach of this Agreement will cause irreparable harm to Tallow Creek, and that Tallow Creek is entitled to injunctive relief without posting a bond, in addition to all other remedies, including its legal fees.';
const REMEDIES_NEW =
  'Quillmere agrees that any breach of this Agreement may cause irreparable harm to Tallow Creek, and that Tallow Creek may seek injunctive relief, in addition to all other remedies.';

const remediesClause: EngineClause = {
  id: 'clause-remedies',
  title: 'Remedies',
  diffHtml: REMEDIES,
  proposedText: REMEDIES_NEW,
  rationale: 'Our playbook does not allow fee shifting or relief without a bond.',
  recommendation: 'counter',
};

const TERM_NOW =
  'This Agreement starts on the date above and continues for ten (10) years. The obligations of confidentiality survive any expiry or termination of this Agreement for a further five (5) years.';

const termClause = (recommendation: string): EngineClause => ({
  id: 'clause-term',
  title: 'Term',
  diffHtml: TERM_NOW,
  proposedText: TERM_NOW,
  recommendation,
});

let doc: FakeDocument;
let records: ClauseRecords;

beforeEach(() => {
  doc = freshDocument();
  records = {};
});

function changesBy(author: string) {
  return doc.changes().filter((change) => change.revision.author === author);
}

describe('the Word engine on the fake document', () => {
  it('reads the document text through the bridge', async () => {
    installExecuteOfficeJs();
    const result = await WORD_ACTIONS.documentText();
    expect(result.ok).toBe(true);
    const { text } = result.data as { text: string };
    expect(text.startsWith('MUTUAL NON-DISCLOSURE AGREEMENT\r')).toBe(true);
    // the document as it stands ("No Markup"): the counterparty's pending deletions are not read
    expect(text).toContain(TERM_NOW);
    expect(text).not.toContain('three (3)');
    expect(text).not.toContain('two (2)');
  });

  it('reads the text with its markup on a Word too old for getReviewedText', async () => {
    installExecuteOfficeJs();
    const requirements = (window as unknown as { Office: typeof Office }).Office.context.requirements;
    const missing = vi
      .spyOn(requirements, 'isSetSupported')
      .mockImplementation((name: string, version?: string) => !(name === 'WordApi' && version === '1.4'));
    try {
      const result = await WORD_ACTIONS.documentText();
      expect(result.ok).toBe(true);
      // body.text shows struck text too, as Word's does
      expect((result.data as { text: string }).text).toContain('three (3)ten (10)');
    } finally {
      missing.mockRestore();
    }
  });

  it('lists the counterparty tracked changes through the bridge', async () => {
    installExecuteOfficeJs();
    const result = await WORD_ACTIONS.trackedChanges();
    const { changes } = result.data as { changes: { kind: string; author: string; text: string }[] };
    expect(changes.map((change) => `${change.kind}:${change.text}`)).toEqual([
      'Deleted:three (3)',
      'Added:ten (10)',
      'Deleted:two (2)',
      'Added:five (5)',
    ]);
    expect(new Set(changes.map((change) => change.author))).toEqual(new Set([COUNTERPARTY]));
  });

  it('applies a clause as tracked changes, then undoes it', async () => {
    const applied = await applyClause({ clause: remediesClause, records, mode: 'tracked' });
    expect(applied.code).toBe('done');
    expect(paragraphWith(doc, 'Quillmere agrees')).toBe(REMEDIES_NEW);
    // the original wording is still there, struck through by this reader
    expect(changesBy(READER).length).toBeGreaterThan(0);
    expect(doc.trackingMode).toBe('Off');

    const undone = await undoApply({ clause: remediesClause, records: applied.records });
    expect(undone.level).not.toBe('error');
    expect(paragraphWith(doc, 'Quillmere agrees')).toBe(REMEDIES);
    expect(changesBy(READER)).toEqual([]);
  });

  // N1: putting back what the counterparty struck must keep their tracked changes, not accept
  // their deletion and leave "ten (10three (3) years" in the markup with "three (3)" gone
  it('applies a clause as tracked changes over the counterparty tracked changes, keeping theirs', async () => {
    const TERM_OURS =
      'This Agreement starts on the date above and continues for three (3) years. The obligations of confidentiality survive any expiry or termination of this Agreement for a further two (2) years.';
    const clause: EngineClause = {
      id: 'clause-term-ours',
      title: 'Term',
      diffHtml: TERM_NOW,
      proposedText: TERM_OURS,
      recommendation: 'counter',
    };
    const applied = await applyClause({ clause, records, mode: 'tracked' });
    expect(applied.code).toBe('done');
    expect(paragraphWith(doc, 'continues for')).toBe(TERM_OURS);
    // their changes are all still there, their deletions included
    const theirs = changesBy(COUNTERPARTY);
    expect(theirs.filter((change) => change.kind === 'del').map((change) => doc.displayText(change.start, change.end))).toEqual([
      'three (3)',
      'two (2)',
    ]);
    expect(changesBy(READER).length).toBeGreaterThan(0);
    // the markup reads: their struck "three (3)", their whole "ten (10)" struck by us, our whole
    // "three (3)" -- no ")" of theirs left standing and glued to our insertion
    const markup = doc.displayText(0, doc.length).split('\r').find((text) => text.includes('continues for'));
    expect(markup).toContain('continues for three (3)ten (10)three (3) years');
    expect(markup).toContain('for a further two (2)five (5)two (2) years');
    const ours = changesBy(READER).map((change) => `${change.kind}:${doc.displayText(change.start, change.end)}`);
    expect(ours).toEqual(['del:ten (10)', 'ins:three (3)', 'del:five (5)', 'ins:two (2)']);
    // every counterparty insertion is a whole number, none a bare ")" outside our redline
    const theirInserts = theirs.filter((change) => change.kind === 'ins').map((change) => doc.displayText(change.start, change.end));
    expect(theirInserts).toEqual(['ten (10)', 'five (5)']);
  });

  it('applies a clause without tracking', async () => {
    const applied = await applyClause({ clause: remediesClause, records, mode: 'untracked' });
    expect(applied.code).toBe('done-untracked');
    expect(paragraphWith(doc, 'Quillmere agrees')).toBe(REMEDIES_NEW);
    expect(changesBy(READER)).toEqual([]);
  });

  it('applies a clause with a comment, and the undo takes the comment away', async () => {
    const applied = await applyClause({
      clause: remediesClause,
      records,
      mode: 'tracked+comment',
      commentText: 'Changed to match our playbook.',
    });
    expect(applied.level).toBe('success');
    expect(doc.comments.map((comment) => comment.content)).toContain('Changed to match our playbook.');

    await undoApply({ clause: remediesClause, records: applied.records });
    expect(doc.comments.map((comment) => comment.content)).not.toContain('Changed to match our playbook.');
    // the counterparty's own comment is never touched
    expect(doc.comments.map((comment) => comment.authorName)).toEqual([COUNTERPARTY]);
  });

  it('accepts the counterparty changes in a clause, and undoes the accept', async () => {
    const accepted = await acceptChanges({ clause: termClause('accept'), records });
    expect(accepted.level).toBe('success');
    expect(changesBy(COUNTERPARTY)).toEqual([]);
    expect(paragraphWith(doc, 'continues for')).toBe(TERM_NOW);

    const undone = await undoAccept({ clause: termClause('accept'), records: accepted.records });
    expect(undone.level).not.toBe('error');
    expect(changesBy(COUNTERPARTY).map((change) => change.kind)).toEqual(['del', 'ins', 'del', 'ins']);
  });

  it('rejects the counterparty changes in a clause', async () => {
    const rejected = await acceptChanges({ clause: termClause('reject'), records });
    expect(rejected.level).toBe('success');
    expect(changesBy(COUNTERPARTY)).toEqual([]);
    expect(paragraphWith(doc, 'continues for')).toContain('three (3) years');
    expect(paragraphWith(doc, 'continues for')).toContain('two (2) years');
  });

  it('goes to a clause: the selection moves onto it', async () => {
    installExecuteOfficeJs();
    const result = await WORD_ACTIONS.goto(REMEDIES);
    expect(result.ok).toBe(true);
    const { start, end } = doc.selection;
    expect(doc.currentText(start, end)).toContain('injunctive relief without posting a bond');
  });

  it('replaces wording without tracking and leaves Track Changes as it was', async () => {
    installExecuteOfficeJs();
    doc.trackingMode = 'TrackAll';
    const result = await WORD_ACTIONS.replaceUntracked('State of Ohio', 'State of New York');
    expect(result.ok).toBe(true);
    expect(currentParagraphs(doc).join('\n')).toContain('laws of the State of New York');
    expect(changesBy(READER)).toEqual([]);
    expect(doc.trackingMode).toBe('TrackAll');
  });

  it('puts a comment on a passage through the bridge', async () => {
    installExecuteOfficeJs();
    const result = await WORD_ACTIONS.comment('exclusive jurisdiction', 'We prefer Delaware.');
    expect(result.ok).toBe(true);
    const comment = doc.comments.find((entry) => entry.content === 'We prefer Delaware.');
    expect(comment && doc.displayText(comment.span.start, comment.span.end)).toBe('exclusive jurisdiction');
  });
});
