/// <reference types="office-js" />
import { beforeEach, describe, expect, it, vi } from 'vitest';

// LB-844: Apply wrote the change into the document, and the card still said it failed. These
// drive STEPS 11-12 against a fake Word document: the writes themselves are stubbed, the read-back
// and the failure probe are real.

interface FakeDoc {
  texts: string[];
  paras: FakeParagraph[];
}

interface FakeRange {
  at: number;
  /** a range's own start, as Word's Range.getRange('Start'): the read back starts from it (LB-632) */
  getRange: () => FakeRange;
  expandTo: (other: { at: number }) => { paragraphs: { items: FakeParagraph[]; load: () => void } };
}

interface FakeParagraph {
  at: number;
  getReviewedText: () => { readonly value: string };
  getRange: () => FakeRange;
}

function paragraph(doc: FakeDoc, at: number): FakeParagraph {
  return {
    at,
    getReviewedText: () => ({
      get value() {
        return doc.texts[at];
      },
    }),
    getRange: () => rangeAt(doc, at),
  };
}

function rangeAt(doc: FakeDoc, at: number): FakeRange {
  return {
    at,
    getRange: () => rangeAt(doc, at),
    expandTo: (other) => ({
      paragraphs: { items: doc.paras.slice(at, other.at + 1), load: () => undefined },
    }),
  };
}

function fakeDoc(texts: string[]): FakeDoc {
  const doc: FakeDoc = { texts: [...texts], paras: [] };
  doc.paras = texts.map((_text, at) => paragraph(doc, at));
  return doc;
}

/** What the stubbed write does to the document, and whether the next sync then fails. */
const write = vi.hoisted(() => ({
  apply: (_doc: unknown) => undefined as unknown,
  doc: undefined as unknown,
}));

vi.mock('../word/writePlan', () => ({
  queueWrites: () => {
    const lastNew = write.apply(write.doc) as FakeParagraph | undefined;
    return { lastNew: new Map(lastNew ? [[0, lastNew]] : []), firstNew: new Map(), fontJobs: [] };
  },
  fixFonts: () => Promise.resolve(0),
}));

const { writeAndVerify } = await import('../run/writePhase');
const { ApplyTrace } = await import('../outcome/trace');
const { codeFor } = await import('../outcome/codeFor');
const { applyCardStateFor } = await import('../../../unapplied/unapplied');
type RunContext = import('../run/runContext').RunContext;

/** A sync that fails on the given calls (1-based), the way Word rejects a batch. */
function contextWith(failOn: number[]) {
  let calls = 0;
  return {
    document: { changeTrackingMode: 'Off', load: () => undefined },
    sync: vi.fn(() => {
      calls += 1;
      return failOn.includes(calls)
        ? Promise.reject(Object.assign(new Error('An internal error has occurred.'), { code: 'GeneralException' }))
        : Promise.resolve();
    }),
  };
}

function setup(opts: {
  before: string;
  expectedAfter: string;
  failOn: number[];
  /** The write: what it does to the document; answers the new paragraph it added, if any. */
  apply: (doc: FakeDoc) => FakeParagraph | undefined;
}) {
  const doc = fakeDoc([opts.before]);
  write.doc = doc;
  write.apply = opts.apply as (doc: unknown) => unknown;
  const context = contextWith(opts.failOn);
  const run = {
    context,
    clause: { id: 'c1', title: 'Term', diffHtml: '' },
    records: {},
    inputs: { originalText: opts.before, updatedText: opts.expectedAfter, hasEdit: false, rawUpdated: opts.expectedAfter, source: 'diff' },
    mode: { track: true, wantComment: false, commentText: '' },
    state: { trace: new ApplyTrace(), accepted: 0, commentText: '' },
    canReview: true,
    canListChanges: true,
    userTrackMode: 'Off',
  } as unknown as RunContext;
  const docParagraph = { index: 0, display: opts.before, current: opts.before, keysD: [], keysC: [] };
  const args = {
    located: {
      lines: {},
      span: { spanS: 0, spanE: opts.before.length, before: opts.before, region: [docParagraph] },
      region: [doc.paras[0]],
      lastInDoc: undefined,
    },
    edits: { ops: [{ from: 0, to: opts.before.length, text: 'x' }], expectedAfter: opts.expectedAfter },
    word: { target: { paragraphs: [doc.paras[0]], words: [], hits: [] }, finalPlan: [{ para: 0, from: 0, to: 1, text: 'x' }] },
  } as unknown as Parameters<typeof writeAndVerify>[1];
  return { doc, run, args, context };
}

/** A write that rewrites the clause and adds one paragraph after it, as the proposal says. */
const rewriteAndAdd = (doc: FakeDoc) => {
  doc.texts[0] = 'The term is two years.';
  doc.texts.push('Either party may renew it.');
  const added = paragraph(doc, 1);
  doc.paras.push(added);
  return added;
};

const cardFor = (result: Awaited<ReturnType<typeof writeAndVerify>>) => applyCardStateFor(codeFor(result));

// sync calls in STEP 11: 1 Track Changes on, 2 the write, 3 the reader's setting put back; STEP 12: 4, 5
describe('LB-844: an apply whose write landed never ends on an error card', () => {
  beforeEach(() => {
    write.apply = () => undefined;
  });

  it('a failure putting Track Changes back AFTER the write is not a rejected write', async () => {
    const { run, args } = setup({
      before: 'The term is one year.',
      expectedAfter: 'The term is two years.\nEither party may renew it.',
      failOn: [3],
      apply: rewriteAndAdd,
    });
    const result = await writeAndVerify(run, args);
    expect(result.status).toBe('verified');
    expect(cardFor(result)).toBeUndefined();
    // the setting is put back from a batch of its own once this one is done
    expect(run.state.trackModeLeft).toBe(true);
  });

  it('a write Word reported as failed but that landed whole, new paragraph included, reads as applied', async () => {
    const { run, args } = setup({
      before: 'The term is one year.',
      expectedAfter: 'The term is two years.\nEither party may renew it.',
      failOn: [2],
      apply: rewriteAndAdd,
    });
    const result = await writeAndVerify(run, args);
    expect(result.status).toBe('applied');
    expect(cardFor(result)).toBeUndefined();
  });

  it('the failure probe ignores the invisible characters the read-back ignores', async () => {
    const { run, args } = setup({
      before: 'The term is one year.',
      // a soft hyphen in the proposal Word does not report back
      expectedAfter: 'The term is two­years.',
      failOn: [2],
      apply: (doc) => {
        doc.texts[0] = 'The term is twoyears.';
        return undefined;
      },
    });
    const result = await writeAndVerify(run, args);
    expect(result.status).toBe('applied');
    expect(cardFor(result)).toBeUndefined();
  });

  it('a write Word rejected that left the clause as it was still fails', async () => {
    const { run, args } = setup({
      before: 'The term is one year.',
      expectedAfter: 'The term is two years.',
      failOn: [2],
      apply: () => undefined,
    });
    const result = await writeAndVerify(run, args);
    expect(result.status).toBe('error');
    expect(cardFor(result)).toBe('failed');
  });

  it('new paragraphs that landed while the clause still reads as before are never "nothing written"', async () => {
    const { run, args } = setup({
      before: 'The term is one year.',
      expectedAfter: 'The term is two years.\nEither party may renew it.',
      failOn: [2],
      apply: (doc) => {
        doc.texts.push('Either party may renew it.');
        const added = paragraph(doc, 1);
        doc.paras.push(added);
        return added;
      },
    });
    const result = await writeAndVerify(run, args);
    expect(result.status).toBe('unsafe');
    expect(cardFor(result)).toBe('may-have-changed');
  });

  it('a write that landed only in part still says the document may have changed', async () => {
    const { run, args } = setup({
      before: 'The term is one year.',
      expectedAfter: 'The term is two years.',
      failOn: [2],
      apply: (doc) => {
        doc.texts[0] = 'The term is two year.';
        return undefined;
      },
    });
    const result = await writeAndVerify(run, args);
    expect(cardFor(result)).toBe('may-have-changed');
  });

  it('a clean apply still verifies, and a read-back that differs is still a mismatch', async () => {
    const ok = setup({
      before: 'The term is one year.',
      expectedAfter: 'The term is two years.',
      failOn: [],
      apply: (doc) => {
        doc.texts[0] = 'The term is two years.';
        return undefined;
      },
    });
    expect((await writeAndVerify(ok.run, ok.args)).status).toBe('verified');
    expect(ok.run.state.trackModeLeft).toBeUndefined();
    const off = setup({
      before: 'The term is one year.',
      expectedAfter: 'The term is two years.',
      failOn: [],
      apply: (doc) => {
        doc.texts[0] = 'The term is three years.';
        return undefined;
      },
    });
    expect((await writeAndVerify(off.run, off.args)).status).toBe('verification-failed');
  });
});
