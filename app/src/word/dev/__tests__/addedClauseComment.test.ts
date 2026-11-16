import { describe, expect, it } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { toAddEngineClause } from '@/review/logic/reviewClauses';
import type { ReviewClause } from '@/review/types';

import { applyClause } from '../../engine/apply/applyClause';
import { FakeDocument, installFakeWord } from '../fakeWord';

// NEW 1 (QA, real Word on the web, 16 Nov): Add with comment on "Term and Survival" (Add after 3)
// put the comment thread on section 3's own text, the paragraph it follows. The thread goes on the
// new words (legal-document.apply-suggestion.r.the-comment-is-a-thread).

const missing = { id: 'term', title: 'Term and Survival', position: 'missing', options: [] } as unknown as ReviewClause;
const AFTER = 'The Receiving Party may disclose information when a court orders it.';

function open(atEnd: boolean) {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/nda.docx',
    paragraphs: [
      { runs: ['3. Compelled Disclosure'] },
      { runs: [AFTER] },
      ...(atEnd ? [] : [{ runs: ['5. Remedies'] }, { runs: ['Damages are not enough.'] }]),
    ],
  });
  installFakeWord(globalThis, doc);
  return doc;
}

const commented = (doc: FakeDocument) =>
  doc.comments.map((comment) => doc.currentText(comment.span.start, comment.span.end).replace(/\r/g, '¶'));

describe('Add with comment puts the thread on what was added (NEW 1)', () => {
  it.each([
    ['in the middle', false],
    ['at the end of the document', true],
  ])('%s', async (_where, atEnd) => {
    const doc = open(atEnd);
    const text = '4. Term and Survival\nThis Agreement lasts two years from the Effective Date.';
    const added = await applyClause({
      clause: toAddEngineClause(missing, AFTER, text, 1),
      records: {},
      mode: 'tracked+comment',
      commentText: 'Per playbook.',
    });
    expect(added.code).toBe('done');
    const [thread] = commented(doc);
    expect(commented(doc)).toHaveLength(1);
    expect(thread).toContain('Term and Survival');
    expect(thread).toContain('two years');
    expect(thread).not.toContain('court orders');
  });

  it('a comment added later to an added clause goes on the clause too', async () => {
    const doc = open(false);
    const text = 'This Agreement lasts two years from the Effective Date.';
    const engine = toAddEngineClause(missing, AFTER, text, 1);
    const added = await applyClause({ clause: engine, records: {}, mode: 'tracked' });
    expect(added.code).toBe('done');
    const comment = await applyClause({ clause: engine, records: added.records, mode: 'tracked+comment', commentText: 'Per playbook.', commentOnly: true } as never);
    expect(['comment-only', 'done']).toContain(comment.code);
    expect(commented(doc)).toHaveLength(1);
    expect(commented(doc)[0]).toContain('two years');
    expect(commented(doc)[0]).not.toContain('court orders');
  });
});
