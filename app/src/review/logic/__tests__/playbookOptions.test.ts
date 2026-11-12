import { describe, expect, it } from 'vitest';

import type { Clause } from '@/clavia/data/playbooks';
import type { ReviewClauseRow } from '@/data/contracts';

import { openOnStartingPosition, withPlaybookOptions, withPlaybookOptionsAll } from '../playbookOptions';
import { chooseOption, type ReviewClause, toReviewedClause } from '../reviewClauses';
import { toReviewClausesFromRows } from '../reviewClauseRows';
import { toPlaybookClause } from '../storedPlaybook';
import review from './fixtures/wordReviewClauses.json';

// LB-247: a yellow or red clause the analysis wrote no wording for proposes the playbook's own
// drafted wordings, so it still gets a suggestion card.

const rows = review.clauses as unknown as ReviewClauseRow[];
const clauses = toReviewClausesFromRows(rows);
const byTitle = (title: string) => clauses.find((clause) => clause.title === title)!;

const playbookClause = (over: Partial<Clause> = {}) =>
  toPlaybookClause({
    id: 'playbook-saas-payment',
    topic: 'Payment',
    section: 'Commercial',
    covers: '',
    preferred: '30 days.',
    walkaway: 'More than 45 days.',
    preferred_language: 'Fees are payable within thirty (30) days of the invoice date.',
    walkaway_language: '',
    fallbacks: [
      { text: '45 days.', language: 'Fees are payable within forty-five (45) days of the invoice date.' },
      { text: '40 days.', language: '' },
      { text: '60 days with interest.', language: 'Fees are payable within sixty (60) days of the invoice date.' },
    ],
    ...over,
  });

describe("a clause with no wording of its own, given the playbook's", () => {
  it('is a fallback the analysis wrote no options for, so it had no card', () => {
    expect(byTitle('Payment terms')).toMatchObject({
      position: 'fallback',
      playbookClauseKey: 'playbook-saas-payment',
      options: [],
      hideSuggestion: true,
    });
  });

  it('offers the starting position first, then each drafted fallback by its own number, leaving out the one the document already reads', () => {
    const filled = withPlaybookOptions(byTitle('Payment terms'), [playbookClause()]);
    expect(filled.hideSuggestion).toBe(false);
    expect(filled.optionId).toBe('playbook-0');
    expect(filled.options).toEqual([
      {
        id: 'playbook-0',
        position: 'preferred',
        label: 'Starting position',
        wording: 'Fees are payable within thirty (30) days of the invoice date.',
      },
      {
        id: 'playbook-1',
        position: 'fallback',
        label: 'Fallback 3',
        wording: 'Fees are payable within sixty (60) days of the invoice date.',
      },
    ]);
  });

  it('diffs the chosen wording against the clause as it reads', () => {
    const drawn = toReviewedClause(withPlaybookOptions(byTitle('Payment terms'), [playbookClause()]));
    const redline = drawn.detail?.suggestion?.redline ?? [];
    expect(redline.filter((span) => span.change === 'deleted').map((span) => span.text.trim())).toEqual([
      'forty-five (45)',
    ]);
    expect(redline.filter((span) => span.change === 'inserted').map((span) => span.text.trim())).toEqual([
      'thirty (30)',
    ]);
    expect(drawn.detail?.suggestion?.positions?.map((option) => option.label)).toEqual([
      'Starting Position',
      'Fallback 3',
    ]);
  });

  it("matches the playbook clause by the row's key, else by title", () => {
    const byKey = withPlaybookOptions(byTitle('Payment terms'), [playbookClause({ topic: 'Another name' })]);
    expect(byKey.options).toHaveLength(2);
    const { playbookClauseKey: _key, ...unkeyed } = byTitle('Payment terms');
    const byName = withPlaybookOptions(unkeyed, [playbookClause({ id: 'other', topic: ' payment TERMS ' })]);
    expect(byName.options).toHaveLength(2);
    expect(withPlaybookOptions(unkeyed, [playbookClause({ id: 'other' })]).hideSuggestion).toBe(true);
  });

  it('keeps hiding the card when the playbook drafted no wording either', () => {
    const undrafted = playbookClause({
      preferred_language: ' ',
      fallbacks: [{ text: '45 days.', language: '' }],
    });
    expect(undrafted.wordings).toBeUndefined();
    expect(withPlaybookOptions(byTitle('Payment terms'), [undrafted])).toBe(byTitle('Payment terms'));
  });

  it('leaves alone a clause that has its own options, matches, or cannot be applied', () => {
    const playbook = [playbookClause()];
    for (const clause of clauses.filter((candidate) => candidate.title !== 'Payment terms')) {
      expect(withPlaybookOptions(clause, playbook)).toBe(clause);
    }
    expect(withPlaybookOptions({ ...byTitle('Payment terms'), position: 'unscored' }, playbook).options).toEqual([]);
  });

  it('gives back the same list when there is no playbook to read', () => {
    expect(withPlaybookOptionsAll(clauses, [])).toBe(clauses);
    expect(withPlaybookOptionsAll(undefined, [playbookClause()])).toBeUndefined();
  });
});

// LB-263: the reference add-in's picker reads Starting Position, Fallback 1 … Fallback N. A
// clause the analysis gave one wording of its own (55% of the yellow and red rows on UAT, 4 Nov)
// had no picker; it now offers the playbook's places beside its own.
describe("a clause with a wording of its own, given the playbook's beside it", () => {
  const own = (over: Partial<ReviewClause> = {}): ReviewClause => ({
    id: 'rc-1',
    title: 'Payment terms',
    position: 'fallback',
    clauseText: 'Fees are payable within forty-five (45) days of the invoice date.',
    playbookClauseKey: 'playbook-saas-payment',
    options: [
      {
        id: 'suggested',
        key: 'suggested',
        position: 'preferred',
        label: 'Preferred',
        wording: 'Fees are payable within thirty (30) days of receipt of a correct invoice.',
      },
    ],
    optionId: 'suggested',
    hideSuggestion: false,
    ...over,
  });

  it("keeps the analysis's wording shown, and adds the playbook's fallbacks in the picker's order", () => {
    const filled = withPlaybookOptions(own(), [playbookClause()]);
    expect(filled.optionId).toBe('suggested');
    const labels = toReviewedClause(filled).detail?.suggestion?.positions?.map((option) => option.label);
    // its own takes the starting place; the document already reads Fallback 1; Fallback 2 has no
    // drafting, so it offers the position as the playbook writes it
    expect(labels).toEqual(['Starting Position', 'Fallback 2', 'Fallback 3']);
  });

  it("adds the playbook's starting position when the analysis's own wording is a fallback", () => {
    const filled = withPlaybookOptions(
      own({ options: [{ id: 'f', key: 'fallback', position: 'fallback', label: 'Fallback', wording: 'Within fifty (50) days.' }], optionId: 'f' }),
      [playbookClause()],
    );
    // LB-608: the card opens on the playbook's Starting Position; the analysis's fallback stays on offer
    expect(filled.options.find((option) => option.id === filled.optionId)?.position).toBe('preferred');
    expect(filled.options.some((option) => option.id === 'f')).toBe(true);
    expect(toReviewedClause(filled).detail?.suggestion?.positions?.map((option) => option.label)).toEqual([
      'Starting Position',
      'Fallback 1',
      'Fallback 2',
      'Fallback 3',
    ]);
  });

  it('never offers the same wording twice, and gives back the clause itself when it adds nothing', () => {
    const same = own({
      options: [
        { id: 's', key: 'starting', position: 'preferred', label: 'Starting position', wording: 'Fees are payable within thirty (30) days of the invoice date.' },
        { id: 'f2', key: 'fallback_2', position: 'fallback', label: 'Fallback 2', wording: '40 days.' },
        { id: 'f3', key: 'fallback_3', position: 'fallback', label: 'Fallback 3', wording: 'Fees are payable within sixty (60) days of the invoice date.' },
      ],
      optionId: 's',
    });
    expect(withPlaybookOptions(same, [playbookClause()])).toBe(same);
  });

  it('leaves a green clause as it was', () => {
    const green = own({ position: 'preferred' });
    expect(withPlaybookOptions(green, [playbookClause()])).toBe(green);
  });
});

// LB-263, after #353: QA still saw no picker on any card. Every clause of the playbook QA ran
// ("Mutual NDA Negotiation Playbook", imported from Enterprise Brain) has empty
// `starting_drafting` and `fallback_N_drafting`, and its published snapshot leaves them out, so
// drafted language alone gave the picker nothing to add. The analysis also keys its one option
// `suggested` and says where it lands only in its label, so a fallback read as the starting
// position.
describe('a playbook with positions but no drafted language', () => {
  const undrafted = () =>
    toPlaybookClause({
      id: 'cl_rD210',
      topic: 'Scope of Confidential Information',
      section: 'Confidential Information Definition',
      covers: '',
      preferred: 'Confidential Information means information clearly marked as confidential.',
      walkaway: 'Every communication is confidential.',
      preferred_language: '',
      walkaway_language: '',
      fallbacks: [
        { text: 'Oral disclosures count when confirmed in writing within 15 days.', language: '' },
        { text: 'Oral disclosures count when confirmed in writing within 30 days.', language: '' },
      ],
    });
  const analysed = (label: string) =>
    toReviewClausesFromRows([
      {
        n: 1,
        heading: 'Scope of Confidential Information',
        text: 'Confidential Information means all information disclosed by either party.',
        status: 'fallback',
        playbook_clause: 'eb-mutual-nda-cl_rD210',
        segments: [
          { text: 'Confidential Information means ' },
          { kind: 'del', text: 'all information' },
          { kind: 'ins', text: 'information clearly marked as confidential' },
          { text: ' disclosed by either party.' },
        ],
        options: [
          {
            key: 'suggested',
            label,
            text: 'Confidential Information means information clearly marked as confidential disclosed by either party.',
          },
        ],
      } as unknown as ReviewClauseRow,
    ])[0];

  it('drafts no wording, but still has every place to offer, by its own number', () => {
    const clause = undrafted();
    expect(clause.wordings).toBeUndefined();
    expect(clause.places?.map((place) => [place.label, place.wording])).toEqual([
      ['Starting position', 'Confidential Information means information clearly marked as confidential.'],
      ['Fallback 1', 'Oral disclosures count when confirmed in writing within 15 days.'],
      ['Fallback 2', 'Oral disclosures count when confirmed in writing within 30 days.'],
    ]);
  });

  it("reads the analysis's one option by its label: a Fallback is a fallback, a Preferred the starting position", () => {
    expect(analysed('Fallback').options.map((option) => option.position)).toEqual(['fallback']);
    expect(analysed('Preferred').options.map((option) => option.position)).toEqual(['preferred']);
    expect(analysed('Fallback 2').options.map((option) => option.position)).toEqual(['fallback']);
  });

  it('gives a card with one analysis wording the picker: Starting Position, Fallback 1, Fallback 2', () => {
    const filled = withPlaybookOptions(analysed('Fallback'), [undrafted()]);
    const suggestion = toReviewedClause(filled).detail?.suggestion;
    expect(suggestion?.positions?.map((option) => option.label)).toEqual([
      'Starting Position',
      'Fallback 1',
      'Fallback 2',
    ]);
    // LB-608: the card opens on Starting Position; the analysis's own wording keeps its place
    expect(suggestion?.positions?.find((option) => option.id === suggestion.optionId)?.label).toBe('Starting Position');
    expect(suggestion?.positions?.find((option) => option.id === 'option-0')?.label).toBe('Fallback 1');
  });

  it("offers the playbook's fallbacks beside a starting-position suggestion", () => {
    const filled = withPlaybookOptions(analysed('Preferred'), [undrafted()]);
    expect(toReviewedClause(filled).detail?.suggestion?.positions?.map((option) => option.label)).toEqual([
      'Starting Position',
      'Fallback 1',
      'Fallback 2',
    ]);
    expect(filled.optionId).toBe('option-0');
  });

  it('leaves a clause with no wording of its own as it was: only drafted language fills an empty card (LB-247)', () => {
    const empty: ReviewClause = { ...analysed('Fallback'), options: [], hideSuggestion: true };
    expect(withPlaybookOptions(empty, [undrafted()])).toBe(empty);
  });
});

// LB-608: every card opens on Starting Position, and the wording Clavia suggested stays one click away
describe('a suggestion card opens on the starting position (LB-608)', () => {
  const fallbackFirst = (extra: Partial<ReviewClause> = {}): ReviewClause => ({
    id: 'term',
    title: 'Term',
    position: 'fallback',
    clauseText: 'This Agreement lasts ten years.',
    options: [
      { id: 'f1', position: 'fallback', label: 'Fallback 1', wording: 'This Agreement lasts three years.' },
      { id: 'sp', position: 'preferred', label: 'Starting Position', wording: 'This Agreement lasts two years.' },
    ],
    optionId: 'f1',
    hideSuggestion: false,
    ...extra,
  });

  it("opens on the analysis's own Starting Position when the analysis put a fallback first", () => {
    expect(openOnStartingPosition(fallbackFirst()).optionId).toBe('sp');
    expect(withPlaybookOptions(fallbackFirst(), []).optionId).toBe('sp');
  });

  it('keeps the wording the person picked', () => {
    const picked = chooseOption(withPlaybookOptions(fallbackFirst(), []), 'f1');
    expect(picked.optionPicked).toBe(true);
    expect(withPlaybookOptions(picked, []).optionId).toBe('f1');
  });

  it('opens as before when no Starting Position is on offer', () => {
    const noStart = fallbackFirst({ options: [fallbackFirst().options[0]!] });
    expect(withPlaybookOptions(noStart, [])).toBe(noStart);
  });

  it('leaves a green clause alone', () => {
    const green = fallbackFirst({ position: 'preferred', hideSuggestion: true });
    expect(withPlaybookOptions(green, [])).toBe(green);
  });
});
