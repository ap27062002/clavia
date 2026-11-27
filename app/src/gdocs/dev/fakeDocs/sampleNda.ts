import { FakeGoogleDoc, type FakeDocSpec } from './fakeDoc';

// A made-up mutual NDA as a Google Doc, for the tests: a numbered list two levels deep (Google
// gives the pattern, the engine counts), a table, a header, a second tab, curly quotes and an
// emoji (two UTF-16 code units), and one pending suggestion of the other side's. Sample data, not a rule.

export const NORTHWIND = 'Northwind Counsel';

export const TERM = 'The obligations in this Agreement last for two (2) years from the Effective Date.';
export const TERM_NEW = 'The obligations in this Agreement last for five (5) years from the Effective Date.';
export const USE = 'The Receiving Party uses the information only to evaluate the Purpose.';
export const LAW = 'This Agreement is governed by the laws of the State of New York.';
export const PURPOSE_A = 'Supplier may use the samples only to evaluate a possible supply agreement.';
export const QUOTED = 'The “Confidential Information” includes every 📎 attachment shared under this Agreement.';

export function sampleSpec(): FakeDocSpec {
  return {
    title: 'Northwind NDA',
    user: 'Ana Lawyer',
    suggestionAuthors: { 'theirs.1': NORTHWIND },
    tabs: [
      {
        id: 't.main',
        title: 'Agreement',
        header: ['Mutual Non-Disclosure Agreement – Confidential'],
        lists: {
          'kix.sections': [
            { glyphType: 'DECIMAL', glyphFormat: '%0.', startNumber: 1 },
            { glyphType: 'DECIMAL', glyphFormat: '%0.%1.', startNumber: 1 },
            { glyphType: 'ALPHA', glyphFormat: '(%2)', startNumber: 1 },
          ],
        },
        blocks: [
          { text: 'Mutual Non-Disclosure Agreement', style: 'TITLE' },
          { text: 'Definitions', list: { id: 'kix.sections' }, style: 'HEADING_1' },
          { text: QUOTED, list: { id: 'kix.sections', level: 1 } },
          { text: 'Obligations', list: { id: 'kix.sections' }, style: 'HEADING_1' },
          { text: USE, list: { id: 'kix.sections', level: 1 } },
          {
            runs: [
              { text: 'The Receiving Party returns all copies within ' },
              { text: 'thirty (30)', deletedBy: 'theirs.1' },
              { text: 'sixty (60)', insertedBy: 'theirs.1' },
              { text: ' days of a written request.' },
            ],
            list: { id: 'kix.sections', level: 1 },
          },
          { text: 'It may keep one archival copy.', list: { id: 'kix.sections', level: 2 } },
          { text: 'Term', list: { id: 'kix.sections' }, style: 'HEADING_1' },
          { runs: [{ text: 'The obligations in this Agreement ' }, { text: 'last', style: { bold: true } }, { text: ' for two (2) years from the Effective Date.' }], list: { id: 'kix.sections', level: 1 } },
          { text: 'Governing Law', list: { id: 'kix.sections' }, style: 'HEADING_1' },
          { table: [['Governing law', LAW], ['Signed by', 'Sam Okafor']] },
          'Each party signs below.',
        ],
      },
      {
        id: 't.scheduleA',
        title: 'Schedule A',
        blocks: [{ text: 'Purpose', style: 'HEADING_2' }, PURPOSE_A],
      },
    ],
  };
}

export const sampleDoc = (spec: FakeDocSpec = sampleSpec()) => new FakeGoogleDoc(spec);
