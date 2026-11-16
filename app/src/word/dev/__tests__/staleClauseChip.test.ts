import { describe, expect, it } from 'vitest';

import '../../engine/accept/__tests__/helpers/fakeWindow';

import { goToClause } from '@/ask/clauseCitations';

import { WORD_ACTIONS } from '../../bridge/wordActions';
import { FakeDocument, installFakeWord } from '../fakeWord';
import { installExecuteOfficeJs } from './helpers';

// B5.5 (QA, real Word on the web, Tyson): 16.1 Jurisdiction was deleted, then Clavia's earlier
// "Jurisdiction" chip was clicked, and 22.1 General Provisions was selected in its place.
// legal-document.ask-in-pane.r.a-named-clause-is-a-chip: a chip whose clause is no longer in the
// document says so when clicked and selects nothing.

const JURISDICTION = 'Each party irrevocably submits to the exclusive jurisdiction of the state and federal courts of Delaware for any dispute arising out of this Agreement.';
const GENERAL = 'General Provisions. This Agreement is the entire agreement between the parties, and no waiver of any dispute or right under this Agreement is valid unless in writing and signed by each party.';

function open(withJurisdiction: boolean) {
  const doc = new FakeDocument({
    author: 'Dev Reviewer',
    url: 'https://fake-word.local/documents/tyson.docx',
    paragraphs: [
      { runs: ['16. Governing Law'] },
      ...(withJurisdiction ? [{ runs: [`16.1 ${JURISDICTION}`] }] : []),
      { runs: ['22. Miscellaneous'] },
      { runs: [`22.1 ${GENERAL}`] },
    ],
  });
  installFakeWord(globalThis, doc);
  installExecuteOfficeJs();
  return doc;
}

const href = `#clause:${encodeURIComponent(JURISDICTION)}`;
const selected = (doc: FakeDocument) => doc.currentText(doc.selection.start, doc.selection.end);
const strictGoto = (text: string) => WORD_ACTIONS.goto(text, { strict: true });

describe('a clause chip whose clause is gone (B5.5)', () => {
  it('selects nothing and says it was not found, where it used to select 22.1', async () => {
    const doc = open(false);
    // the old, loose look found 22.1: the bug
    await WORD_ACTIONS.goto(JURISDICTION);
    expect(selected(doc)).toContain('General Provisions');

    const fresh = open(false);
    const found = await goToClause(strictGoto, href, 'Jurisdiction');
    expect(found).toBe(false);
    expect(selected(fresh)).toBe('');
  });

  it('still selects the clause while it is there', async () => {
    const doc = open(true);
    expect(await goToClause(strictGoto, href, 'Jurisdiction')).toBe(true);
    expect(selected(doc)).toContain('irrevocably submits');
  });

  it('still selects a clause with a few words changed since', async () => {
    const doc = new FakeDocument({
      author: 'Dev Reviewer',
      url: 'https://fake-word.local/documents/tyson.docx',
      paragraphs: [{ runs: ['16. Governing Law'] }, { runs: [`16.1 ${JURISDICTION.replace('Delaware', 'New York')}`] }],
    });
    installFakeWord(globalThis, doc);
    installExecuteOfficeJs();
    expect(await goToClause(strictGoto, href, 'Jurisdiction')).toBe(true);
    expect(selected(doc)).toContain('New York');
  });
});
