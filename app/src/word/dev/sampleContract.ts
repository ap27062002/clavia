// A made-up mutual NDA for the Word test page. The companies and people do not exist.
//
// It is written to give a vendor NDA playbook something to flag: the counterparty has changed the
// term to ten years (a tracked change), the obligations bind only one side, and there are no
// exclusions from Confidential Information. One counterparty comment sits on the remedies clause.

import type { StartDocument } from './fakeWord/document';

export const COUNTERPARTY = 'Counterparty Legal';
export const READER = 'Dev Reviewer';

const theirs = { author: COUNTERPARTY, date: new Date('2026-10-28T14:05:00Z') };

export function sampleContract(): StartDocument {
  return {
    author: READER,
    url: 'https://fake-word.local/documents/Mutual-NDA-Quillmere-Tallow-Creek.docx',
    title: 'Mutual Non-Disclosure Agreement',
    paragraphs: [
      { style: 'Title', runs: ['MUTUAL NON-DISCLOSURE AGREEMENT'] },
      {
        runs: [
          'This Mutual Non-Disclosure Agreement (the "Agreement") is made on 1 November 2026 between Quillmere Data Systems, Inc., a Delaware corporation ("Quillmere"), and Tallow Creek Freight LLC, an Ohio limited liability company ("Tallow Creek"). Each is a "Party" and together they are the "Parties".',
        ],
      },
      { style: 'Heading 1', runs: ['1. Purpose'] },
      {
        runs: [
          'The Parties wish to discuss a possible software and logistics services arrangement (the "Purpose"). In doing so, Tallow Creek may share information with Quillmere.',
        ],
      },
      { style: 'Heading 1', runs: ['2. Confidential Information'] },
      {
        runs: [
          '"Confidential Information" means all information disclosed by Tallow Creek to Quillmere, in any form and whether or not marked as confidential, including business plans, pricing, customer lists, routes, software and technical data.',
        ],
      },
      { style: 'Heading 1', runs: ['3. Obligations of the Receiving Party'] },
      {
        runs: [
          'Quillmere shall hold all Confidential Information in strict confidence, shall use it only for the Purpose, and shall not disclose it to any third party without the prior written consent of Tallow Creek.',
        ],
      },
      {
        runs: [
          'Quillmere shall protect the Confidential Information with at least the same degree of care it uses for its own most sensitive information, and in no event less than reasonable care.',
        ],
      },
      { style: 'Heading 1', runs: ['4. Exclusions'] },
      {
        runs: [
          'The obligations in this Agreement apply to all Confidential Information without exception, including information that is or later becomes publicly available.',
        ],
      },
      { style: 'Heading 1', runs: ['5. Term'] },
      {
        runs: [
          'This Agreement starts on the date above and continues for ',
          { text: 'three (3)', del: theirs },
          { text: 'ten (10)', ins: theirs },
          ' years. The obligations of confidentiality survive any expiry or termination of this Agreement for a further ',
          { text: 'two (2)', del: theirs },
          { text: 'five (5)', ins: theirs },
          ' years.',
        ],
      },
      { style: 'Heading 1', runs: ['6. Return of Materials'] },
      {
        runs: [
          'On written request from Tallow Creek, Quillmere shall promptly return or destroy all Confidential Information and all copies, and shall confirm this in writing within five (5) business days.',
        ],
      },
      { style: 'Heading 1', runs: ['7. Remedies'] },
      {
        runs: [
          'Quillmere agrees that any breach of this Agreement will cause irreparable harm to Tallow Creek, and that Tallow Creek is entitled to injunctive relief without posting a bond, in addition to all other remedies, including its legal fees.',
        ],
      },
      { style: 'Heading 1', runs: ['8. Governing Law'] },
      {
        runs: [
          'This Agreement is governed by the laws of the State of Ohio, and the Parties submit to the exclusive jurisdiction of the courts in Franklin County, Ohio.',
        ],
      },
      { style: 'Heading 1', runs: ['9. Signatures'] },
      { runs: ['Quillmere Data Systems, Inc.    By: ____________________    Name: ____________________    Title: ____________________'] },
      { runs: ['Tallow Creek Freight LLC    By: ____________________    Name: ____________________    Title: ____________________'] },
    ],
    comments: [
      {
        anchor: 'injunctive relief without posting a bond',
        content: 'We need this as drafted. Our customers expect fast relief if their data leaks.',
        authorName: COUNTERPARTY,
        date: new Date('2026-10-28T14:12:00Z'),
      },
    ],
  };
}
