import { describe, expect, it } from 'vitest';
import { wordKeys } from '../../text/tokens';
import { pickAnchor } from '../locate/anchor';
import { clauseParagraphs } from '../locate/region';
import { pieceSplit } from '../locate/score';
import type { Trace } from '../trace';
import type { ParaKeys, UndoTexts } from '../types';
import { squashKey } from '../undoText';

function para(index: number, display: string, current = display): ParaKeys {
  return { index, current, keysD: wordKeys(display), keysC: wordKeys(current) };
}

function texts(originalText: string, updatedText: string): UndoTexts {
  return {
    originalText,
    updatedText,
    origSq: squashKey(originalText),
    propSq: squashKey(updatedText),
  };
}

const THREE_YEARS =
  'The obligations of confidentiality shall survive for three (3) years after termination.';
const FIVE_YEARS =
  'The obligations of confidentiality shall survive for five (5) years after termination.';

describe('undo locate: the same wording in two places', () => {
  // section 6 untouched, section 10 applied: display still shows the struck words, Current does not
  const paras = [
    para(0, `6. Term. ${THREE_YEARS}`),
    para(1, '7. Notices. All notices shall be in writing and delivered by hand.'),
    para(
      2,
      '10. Term. The obligations of confidentiality shall survive for three (3) five (5) years after termination.',
      `10. Term. ${FIVE_YEARS}`,
    ),
  ];

  it('prefers the copy that now reads like PROPOSED', () => {
    const trace: Trace = [];
    const pick = pickAnchor({ paras, texts: texts(THREE_YEARS, FIVE_YEARS), title: '', trace });
    expect(pick?.tied.map((cand) => cand.index)).toEqual([2]);
    expect(trace).toContain('appliedCopy=2');
  });

  it('leaves both copies tied when the proposal reads like the original', () => {
    const untouched = [
      para(0, `6. Term. ${THREE_YEARS}`),
      para(1, 'Other text here.'),
      para(2, `10. Term. ${THREE_YEARS}`),
    ];
    const pick = pickAnchor({
      paras: untouched,
      texts: texts(THREE_YEARS, THREE_YEARS),
      title: '',
      trace: [],
    });
    expect(pick?.tied.map((cand) => cand.index)).toEqual([0, 2]);
  });

  it('breaks a tie by the heading that carries the clause title', () => {
    const headed = [
      para(0, 'Confidentiality'),
      para(1, THREE_YEARS),
      para(2, 'Insurance'),
      para(3, THREE_YEARS),
    ];
    const pick = pickAnchor({
      paras: headed,
      texts: texts(THREE_YEARS, THREE_YEARS),
      title: 'Insurance',
      trace: [],
    });
    expect(pick?.tied.map((cand) => cand.index)).toEqual([3]);
  });

  it('reports nothing when the wording is not in the document', () => {
    const pick = pickAnchor({
      paras,
      texts: texts('Completely unrelated payment wording here.', ''),
      title: '',
      trace: [],
    });
    expect(pick).toBeUndefined();
  });
});

describe('undo locate: which paragraphs are the clause', () => {
  const original =
    'Each party shall keep the Confidential Information secret and shall not disclose it to any third party.';
  const added =
    '(c) The receiving Party will notify the disclosing Party promptly of any unauthorised disclosure.';
  const paras = [
    para(0, '9. Governing law. This Agreement is governed by the laws of England.'),
    para(1, `10. Confidentiality. ${original}`),
    para(2, added),
    para(3, '11. Termination. Either party may terminate this Agreement on thirty days notice.'),
  ];

  it('keeps a paragraph the apply added from the proposal and leaves the neighbours out', () => {
    const clauseTexts = texts(original, `${original}\n${added}`);
    const pick = pickAnchor({ paras, texts: clauseTexts, title: '', trace: [] });
    expect(pick).toBeDefined();
    if (!pick) return;
    expect(clauseParagraphs(paras, pick, pick.tied[0].index, clauseTexts)).toEqual([1, 2]);
  });

  it('leaves the next clause out when the proposal adds nothing', () => {
    const clauseTexts = texts(original, original.replace('secret', 'strictly confidential'));
    const pick = pickAnchor({ paras, texts: clauseTexts, title: '', trace: [] });
    if (!pick) throw new Error('clause not located');
    expect(clauseParagraphs(paras, pick, pick.tied[0].index, clauseTexts)).toEqual([1]);
  });

  it('finds a clause the document splits over several paragraphs as one window', () => {
    const split = [
      para(0, 'Return of materials. On termination the receiving party shall promptly'),
      para(1, ''),
      para(
        2,
        'return or destroy all Confidential Information and certify the destruction in writing',
      ),
      para(3, 'Unrelated closing words about the governing law of the agreement.'),
    ];
    const whole =
      'Return of materials. On termination the receiving party shall promptly return or destroy all Confidential Information and certify the destruction in writing';
    const clauseTexts = texts(whole, whole);
    const pick = pickAnchor({ paras: split, texts: clauseTexts, title: '', trace: [] });
    if (!pick) throw new Error('clause not located');
    expect(clauseParagraphs(split, pick, pick.tied[0].index, clauseTexts)).toEqual([0, 2]);
  });
});

describe('pieceSplit', () => {
  it('splits at sentence ends and glues pieces under six words to a neighbour', () => {
    expect(
      pieceSplit(
        'Short one. The supplier shall deliver all goods on time. It shall also invoice monthly for every delivery made.',
      ),
    ).toEqual([
      'Short one. The supplier shall deliver all goods on time.',
      'It shall also invoice monthly for every delivery made.',
    ]);
  });
});
