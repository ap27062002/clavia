// LB-618, batch 1: what the Word engines do when Word is slow, busy or fails part way. Run on the
// fake Word with the real engines; the failures are made on purpose (./failingWord.ts).
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { APPLY_MESSAGES } from '../../unapplied/unapplied';
import { applyClause } from '../../engine/apply/applyClause';
import { runWord, setWordTimeout } from '../../engine/office';
import type { EngineClause } from '../../engine/types';
import { undoApply } from '../../engine/undo/undoApply';
import type { FakeDocument } from '../fakeWord';
import { FakeWordDocument } from '../fakeWord/objects';
import { failAtSync, hostError, timeout } from './failingWord';
import { freshDocument, paragraphWith } from './helpers';

const REMEDIES =
  'Quillmere agrees that any breach of this Agreement will cause irreparable harm to Tallow Creek, and that Tallow Creek is entitled to injunctive relief without posting a bond, in addition to all other remedies, including its legal fees.';
const REMEDIES_NEW =
  'Quillmere agrees that any breach of this Agreement may cause irreparable harm to Tallow Creek, and that Tallow Creek may seek injunctive relief, in addition to all other remedies.';
const TERM_NOW =
  'This Agreement starts on the date above and continues for ten (10) years. The obligations of confidentiality survive any expiry or termination of this Agreement for a further five (5) years.';
// keeps the counterparty's ten and five (so those are accepted) and changes the start
const TERM_KEEPS_THEIRS =
  'This Agreement starts on the signing date and continues for ten (10) years. The obligations of confidentiality survive any expiry or termination of this Agreement for a further five (5) years.';

const remedies: EngineClause = { id: 'remedies', title: 'Remedies', diffHtml: REMEDIES, proposedText: REMEDIES_NEW, recommendation: 'counter' };
const term: EngineClause = { id: 'term', title: 'Term', diffHtml: TERM_NOW, proposedText: TERM_KEEPS_THEIRS, recommendation: 'counter' };

// codes whose sentence tells the reader the document did not change
const SAYS_UNCHANGED = Object.entries(APPLY_MESSAGES)
  .filter(([, words]) => /unchanged|nothing (was|in the document) changed|so nothing was changed/i.test(words))
  .map(([code]) => code);

const fingerprint = (doc: FakeDocument) =>
  JSON.stringify({
    markup: doc.displayText(0, doc.length),
    changes: doc.changes().map((c) => `${c.revision.author}:${c.kind}:${doc.displayText(c.start, c.end)}`),
    comments: doc.comments.map((c) => c.content),
  });

let doc: FakeDocument;
beforeEach(() => {
  doc = freshDocument();
});
afterEach(() => {
  setWordTimeout(60_000);
});

describe('one Word batch at a time (LB-618 #4)', () => {
  it('a second batch waits until the first one has finished', async () => {
    const steps: string[] = [];
    const first = runWord(async (context) => {
      steps.push('first starts');
      await context.sync();
      await context.sync();
      steps.push('first ends');
    });
    const second = runWord(async (context) => {
      steps.push('second starts');
      await context.sync();
      steps.push('second ends');
    });
    await Promise.all([first, second]);
    expect(steps).toEqual(['first starts', 'first ends', 'second starts', 'second ends']);
  });

  it('a batch that fails does not hold up the next one', async () => {
    await expect(runWord(async () => Promise.reject(hostError()))).rejects.toThrow('GeneralException');
    await expect(runWord(async () => 'next')).resolves.toBe('next');
  });
});

describe('a time limit on every Word batch (LB-618 #15)', () => {
  it('a batch Word never answers fails after the limit, and the next batch still runs', async () => {
    setWordTimeout(50);
    failAtSync(1, 'hang');
    await expect(runWord(async (context) => context.sync())).rejects.toMatchObject({ code: 'WordTimeout' });
    await expect(runWord(async () => 'next')).resolves.toBe('next');
  });

  it('an Apply Word never answers says it may have changed the clause, never "unchanged"', async () => {
    for (let k = 1; k <= 12; k++) {
      doc = freshDocument();
      setWordTimeout(50);
      const syncs = failAtSync(k, 'hang');
      const out = await timeout(applyClause({ clause: remedies, records: {}, mode: 'tracked' }), 1000);
      if (out !== 'TIMEOUT' && syncs() < k) break;
      expect(out, `hang at sync ${k}`).not.toBe('TIMEOUT');
      if (out === 'TIMEOUT') return;
      expect(out.code, `hang at sync ${k}`).toBe('unconfirmed');
    }
  });

  it('an Undo Word never answers comes back, and does not say it undid', async () => {
    const applied = await applyClause({ clause: remedies, records: {}, mode: 'tracked' });
    setWordTimeout(50);
    failAtSync(3, 'hang');
    const out = await timeout(undoApply({ clause: remedies, records: applied.records }), 1000);
    expect(out).not.toBe('TIMEOUT');
    if (out === 'TIMEOUT') return;
    expect(out.code).toBe('unsafe');
    // the clause still counts as applied, so Undo stays on the card
    expect(out.records.remedies).toBeDefined();
  });
});

describe('the reader’s Track Changes setting (LB-618 #6)', () => {
  function failTrackModeReads(times: number) {
    const proto = FakeWordDocument.prototype as unknown as { _scalars: () => Record<string, () => unknown> };
    const real = proto._scalars;
    let left = times;
    proto._scalars = function (this: unknown) {
      const scalars = real.call(this);
      return {
        ...scalars,
        changeTrackingMode: () => {
          if (left > 0) {
            left--;
            throw hostError();
          }
          return scalars.changeTrackingMode();
        },
      };
    };
    return () => {
      proto._scalars = real;
    };
  }

  it('a read that fails once is tried again, and the setting is put back', async () => {
    doc.trackingMode = 'Off';
    const restore = failTrackModeReads(1);
    try {
      const out = await applyClause({ clause: remedies, records: {}, mode: 'tracked' });
      expect(out.code).toBe('done');
      expect(doc.trackingMode).toBe('Off');
    } finally {
      restore();
    }
  });

  for (const [mode, setting] of [
    ['tracked', 'Off'],
    ['untracked', 'TrackAll'],
  ] as const) {
    it(`a ${mode} Apply refuses, and changes nothing, when Word never says (Track Changes ${setting})`, async () => {
      doc.trackingMode = setting;
      const before = fingerprint(doc);
      const restore = failTrackModeReads(100);
      try {
        const out = await applyClause({ clause: remedies, records: {}, mode });
        expect(out.code).toBe('track-unknown');
        expect(out.level).toBe('error');
        expect(fingerprint(doc)).toBe(before);
        expect(doc.trackingMode).toBe(setting);
      } finally {
        restore();
      }
    });
  }
  it('an Undo refuses, and changes nothing, when Word never says', async () => {
    const applied = await applyClause({ clause: remedies, records: {}, mode: 'tracked' });
    const before = fingerprint(doc);
    const restore = failTrackModeReads(100);
    try {
      const out = await undoApply({ clause: remedies, records: applied.records });
      expect(out.code).toBe('error');
      expect(fingerprint(doc)).toBe(before);
      expect(doc.trackingMode).toBe('Off');
    } finally {
      restore();
    }
  });

  for (const [mode, setting] of [
    ['tracked', 'Off'],
    ['untracked', 'TrackAll'],
  ] as const) {
    it(`a ${mode} Apply puts Track Changes back (${setting}) wherever Word fails`, async () => {
      for (const way of ['after', 'before', 'hang'] as const) {
        for (let k = 1; k <= 30; k++) {
          doc = freshDocument();
          doc.trackingMode = setting;
          setWordTimeout(50);
          const syncs = failAtSync(k, way);
          const out = await timeout(applyClause({ clause: term, records: {}, mode }), 1000);
          expect(out, `${way} at sync ${k}`).not.toBe('TIMEOUT');
          if (syncs() < k) break;
          expect(doc.trackingMode, `${way} at sync ${k}`).toBe(setting);
        }
      }
    });
  }
});

describe('no "unchanged" after the document changed (LB-618 #7, #13)', () => {
  it('an Apply that stops after accepting the other side’s changes never says the document is unchanged', async () => {
    // without a failure, the counterparty's ten and five are accepted and the start is rewritten
    const clean = await applyClause({ clause: term, records: {}, mode: 'tracked' });
    expect(clean.code).toBe('done');
    expect(paragraphWith(doc, 'signing date')).toBe(TERM_KEEPS_THEIRS);
    for (const way of ['after', 'before'] as const) {
      for (let k = 1; k <= 30; k++) {
        doc = freshDocument();
        const before = fingerprint(doc);
        const syncs = failAtSync(k, way);
        const out = await applyClause({ clause: term, records: {}, mode: 'tracked' });
        if (syncs() < k) break;
        if (fingerprint(doc) !== before) {
          expect(SAYS_UNCHANGED, `fail ${way} sync ${k}: ${out.code}`).not.toContain(out.code);
        }
      }
    }
  });

  it('an Apply whose read-back fails is not shown as done', async () => {
    let last = 0;
    // how many syncs a clean apply takes: the read-back is the last
    {
      const count = failAtSync(1000, 'after');
      await applyClause({ clause: remedies, records: {}, mode: 'tracked' });
      last = count();
    }
    doc = freshDocument();
    failAtSync(last, 'after');
    const out = await applyClause({ clause: remedies, records: {}, mode: 'tracked' });
    expect(paragraphWith(doc, 'Quillmere agrees')).toBe(REMEDIES_NEW);
    expect(out.code).toBe('unconfirmed');
  });
});
