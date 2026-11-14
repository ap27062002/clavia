// LB-618: the Word scripts, run case by case on the fake Word. Each case RECORDS what happened
// (the outcome code, the words in the clause, every tracked change with its author, the comments,
// Track Changes after the run) and a verdict against what the reader is told. Nothing here fails
// the build: the report is written to LB618_OUT (a JSON file) for the review notes.
import { writeFileSync } from 'node:fs';
import { afterAll, beforeEach, describe, it, vi } from 'vitest';

const flags = vi.hoisted(() => ({ unknownAuthor: false }));
vi.mock('../../engine/undo/probes', async (importOriginal) => {
  const real = await importOriginal<typeof import('../../engine/undo/probes')>();
  return {
    ...real,
    probeAuthor: async (...args: Parameters<typeof real.probeAuthor>) =>
      flags.unknownAuthor ? null : real.probeAuthor(...args),
  };
});

import { APPLY_MESSAGES } from '../../unapplied/unapplied';
import { applyClause } from '../../engine/apply/applyClause';
import type { ApplyMode, ClauseRecords, EngineClause, EngineOutcome } from '../../engine/types';
import { undoApply } from '../../engine/undo/undoApply';
import { setWordTimeout } from '../../engine/office';
import { officePort } from '../../live/officePort';
import { type FailWay, failAtSync, hostError, timeout } from './failingWord';
import { paragraphKey } from '../../live/plan';
import type { AddinEdit } from '../../live/protocol';
import { FakeDocument, installFakeWord } from '../fakeWord';
import type { StartDocument, StartParagraph, StartRun } from '../fakeWord/document';
import { COUNTERPARTY, READER, sampleContract } from '../sampleContract';
import '../../engine/accept/__tests__/helpers/fakeWindow';

// ---- the report ---------------------------------------------------------------------------

type Verdict = 'ok' | 'BUG' | 'note';
interface Row {
  id: string;
  group: string;
  title: string;
  finding: string;
  verdict: Verdict;
  observed: string;
}
const rows: Row[] = [];
function record(row: Row) {
  rows.push(row);
}
afterAll(() => {
  const out = process.env.LB618_OUT;
  if (out) writeFileSync(out, JSON.stringify(rows, null, 1));
});

// ---- the documents --------------------------------------------------------------------------

const THEM = { author: COUNTERPARTY, date: new Date('2026-10-28T14:05:00Z') };
const ME_BEFORE = { author: READER, date: new Date('2026-10-20T10:00:00Z') };
const THIRD = { author: 'Outside Counsel', date: new Date('2026-10-29T09:00:00Z') };

const REMEDIES =
  'Quillmere agrees that any breach of this Agreement will cause irreparable harm to Tallow Creek, and that Tallow Creek is entitled to injunctive relief without posting a bond, in addition to all other remedies, including its legal fees.';
const REMEDIES_NEW =
  'Quillmere agrees that any breach of this Agreement may cause irreparable harm to Tallow Creek, and that Tallow Creek may seek injunctive relief, in addition to all other remedies.';
const TERM_NOW =
  'This Agreement starts on the date above and continues for ten (10) years. The obligations of confidentiality survive any expiry or termination of this Agreement for a further five (5) years.';
const TERM_OURS =
  'This Agreement starts on the date above and continues for three (3) years. The obligations of confidentiality survive any expiry or termination of this Agreement for a further two (2) years.';

/** D3: tracked changes on tracked changes, three authors, in the Term clause. */
function nestedDoc(): StartDocument {
  const start = sampleContract();
  const term: StartParagraph = {
    runs: [
      'This Agreement starts on the date above and continues for ',
      { text: 'three (3)', del: THEM },
      // their insertion, which I struck before this pane opened
      { text: 'ten (10)', ins: THEM, del: ME_BEFORE },
      { text: 'seven (7)', ins: ME_BEFORE },
      ' years. The obligations of confidentiality survive any expiry or termination of this Agreement for a further ',
      // my insertion, which they struck
      { text: 'two (2)', ins: ME_BEFORE, del: THEM },
      { text: 'five (5)', ins: THIRD },
      ' years.',
    ],
  };
  const at = start.paragraphs.findIndex((p) => p.runs.some((r) => typeof r === 'string' && r.startsWith('This Agreement starts')));
  start.paragraphs[at] = term;
  return start;
}
const NESTED_NOW =
  'This Agreement starts on the date above and continues for seven (7) years. The obligations of confidentiality survive any expiry or termination of this Agreement for a further five (5) years.';

/** D4: a long contract, the sample repeated, with tracked changes and comments all through. */
function largeDoc(copies: number): StartDocument {
  const start = sampleContract();
  const paragraphs: StartParagraph[] = [];
  for (let i = 0; i < copies; i++) {
    for (const p of start.paragraphs.slice(1)) {
      paragraphs.push({
        ...p,
        runs: p.runs.map((run): string | StartRun =>
          typeof run === 'string' ? `${run.replace(/\.$/, '')} (copy ${i + 1}).` : run,
        ),
      });
    }
  }
  paragraphs.push({ runs: [REMEDIES] });
  return { ...start, paragraphs };
}

/** D7: a document never saved: Office gives no url. */
function unsavedDoc(): StartDocument {
  return { ...sampleContract(), url: '' };
}

let doc: FakeDocument;
function open(start: StartDocument) {
  doc = new FakeDocument(start);
  installFakeWord(globalThis, doc);
  window.localStorage.clear();
  flags.unknownAuthor = false;
  return doc;
}
beforeEach(() => open(sampleContract()));

// ---- what the document looks like --------------------------------------------------------------

function paragraphs() {
  return doc.currentText(0, doc.length - 1).split('\r');
}
function paragraphWith(words: string) {
  return paragraphs().find((text) => text.includes(words)) ?? '(gone)';
}
function changes() {
  return doc.changes().map((c) => `${c.revision.author}:${c.kind}:${doc.displayText(c.start, c.end)}`);
}
function changesBy(author: string) {
  return changes().filter((c) => c.startsWith(`${author}:`));
}
function comments() {
  return doc.comments.map((c) => `${c.authorName}:${c.content}`);
}
/** Everything a reader could see change: the markup, every change with its author, the comments. */
function fingerprint() {
  return JSON.stringify({ markup: doc.displayText(0, doc.length), changes: changes(), comments: comments() });
}

const clause = (id: string, now: string, proposed: string, rationale = 'Our playbook position.'): EngineClause => ({
  id,
  title: id,
  diffHtml: now,
  proposedText: proposed,
  rationale,
  recommendation: 'counter',
});
const remedies = clause('remedies', REMEDIES, REMEDIES_NEW);
const term = clause('term', TERM_NOW, TERM_OURS);

const apply = (c: EngineClause, mode: ApplyMode, records: ClauseRecords = {}, commentText?: string) =>
  applyClause({ clause: c, records, mode, commentText });

const short = (o: EngineOutcome) => `${o.code}/${o.level}`;

// codes whose message tells the reader the document did not change
const SAYS_UNCHANGED = new Set(
  Object.entries(APPLY_MESSAGES)
    .filter(([, words]) => /unchanged|nothing (was|in the document) changed|nothing else was needed|so nothing was changed/i.test(words))
    .map(([code]) => code),
);

// ---- A. modes x Track Changes ------------------------------------------------------------------

describe('A. each Apply mode, with Track Changes off / mine / all before', () => {
  const modes: ApplyMode[] = ['tracked', 'tracked+comment', 'untracked'];
  const settings = ['Off', 'TrackMineOnly', 'TrackAll'] as const;
  let n = 0;
  for (const setting of settings) {
    for (const mode of modes) {
      const id = `A${++n}`;
      it(id, async () => {
        doc.trackingMode = setting;
        const out = await apply(remedies, mode, {}, mode.includes('comment') ? 'Per playbook.' : undefined);
        const text = paragraphWith('Quillmere agrees');
        const mine = changesBy(READER);
        const wrote = text === REMEDIES_NEW;
        const trackedOk = mode === 'untracked' ? mine.length === 0 : mine.length > 0;
        const commentOk = !mode.includes('comment') || comments().some((c) => c.includes('Per playbook.'));
        const restored = doc.trackingMode === setting;
        const ok = wrote && trackedOk && commentOk && restored;
        record({
          id,
          group: 'A',
          title: `${mode}, Track Changes ${setting} before`,
          finding: '#5',
          verdict: ok ? 'ok' : 'BUG',
          observed: `${short(out)}; text ${wrote ? 'as proposed' : 'NOT as proposed'}; my changes ${mine.length}; comment ${commentOk}; Track Changes after ${doc.trackingMode}`,
        });
      });
    }
  }
  it('A10 apply all: three clauses one after another, mixed modes', async () => {
    let records: ClauseRecords = {};
    const outs: string[] = [];
    for (const [c, mode] of [
      [remedies, 'tracked'],
      [term, 'untracked'],
      [clause('law', 'This Agreement is governed by the laws of the State of Ohio, and the Parties submit to the exclusive jurisdiction of the courts in Franklin County, Ohio.', 'This Agreement is governed by the laws of the State of Delaware, and the Parties submit to the exclusive jurisdiction of the courts in New Castle County, Delaware.'), 'tracked+comment'],
    ] as const) {
      const out = await apply(c, mode, records, mode.includes('comment') ? 'Delaware law.' : undefined);
      records = out.records;
      outs.push(`${c.id}:${short(out)}`);
    }
    const ok = paragraphWith('Quillmere agrees') === REMEDIES_NEW && paragraphWith('continues for') === TERM_OURS && paragraphWith('governed by').includes('Delaware');
    record({ id: 'A10', group: 'A', title: 'Apply all, mixed modes', finding: '-', verdict: ok ? 'ok' : 'BUG', observed: outs.join(', ') });
  });
});

// ---- B. tracked changes on tracked changes ------------------------------------------------------

describe('B. Apply over tracked changes', () => {
  for (const mode of ['tracked', 'untracked'] as const) {
    it(`B over counterparty changes, ${mode}`, async () => {
      const theirsBefore = changesBy(COUNTERPARTY);
      const out = await apply(term, mode);
      const theirsAfter = changesBy(COUNTERPARTY);
      const kept = JSON.stringify(theirsBefore) === JSON.stringify(theirsAfter);
      record({
        id: mode === 'tracked' ? 'B1' : 'B11',
        group: 'B',
        title: `${mode} Apply on a clause with the other side's tracked insert + delete`,
        finding: '#2',
        verdict: kept ? 'ok' : mode === 'untracked' ? 'BUG' : 'BUG',
        observed: `${short(out)}; theirs before [${theirsBefore.join(' | ')}]; after [${theirsAfter.join(' | ') || 'none'}]; text "${paragraphWith('continues for').slice(55, 90)}…"; no warning shown: ${out.level === 'success'}`,
      });
    });
  }

  for (const mode of ['tracked', 'untracked'] as const) {
    it(`B nested, ${mode}`, async () => {
      open(nestedDoc());
      const before = changes();
      const c = clause('nested', NESTED_NOW, TERM_OURS);
      const out = await apply(c, mode);
      const after = changes();
      const others = (list: string[]) => list.filter((x) => !x.startsWith(`${READER}:`));
      const othersKept = JSON.stringify(others(before)) === JSON.stringify(others(after));
      const text = paragraphWith('continues for');
      record({
        id: mode === 'tracked' ? 'B5' : 'B6',
        group: 'B',
        title: `${mode} Apply on tracked-on-tracked (my delete in their insert, their delete in my insert, 3 authors)`,
        finding: '#2',
        verdict: text === TERM_OURS && othersKept ? 'ok' : 'BUG',
        observed: `${short(out)}; text ${text === TERM_OURS ? 'as proposed' : `"${text}"`}; others' changes before [${others(before).join(' | ')}] after [${others(after).join(' | ') || 'none'}]; my earlier changes before ${before.length - others(before).length} after ${after.length - others(after).length}`,
      });
    });
  }

  it('B13 apply the same clause twice', async () => {
    const first = await apply(remedies, 'tracked');
    const second = await apply(remedies, 'tracked', first.records);
    const text = paragraphWith('Quillmere agrees');
    record({ id: 'B13', group: 'B', title: 'Apply the same clause twice', finding: '-', verdict: text === REMEDIES_NEW ? 'ok' : 'BUG', observed: `${short(first)} then ${short(second)}; text ${text === REMEDIES_NEW ? 'as proposed' : `"${text}"`}` });
  });

  it('B14 apply, the other side edits (tracked), apply again', async () => {
    const first = await apply(remedies, 'tracked');
    // the counterparty adds a word inside the applied text
    const at = doc.displayText(0, doc.length).indexOf('may seek');
    doc.insertText(at, 'promptly ', COUNTERPARTY);
    const second = await apply(remedies, 'tracked', first.records);
    record({ id: 'B14', group: 'B', title: 'Apply, counterparty edits the applied text, Apply again', finding: '-', verdict: 'note', observed: `${short(first)} then ${short(second)}; their changes ${changesBy(COUNTERPARTY).filter((c) => c.includes('promptly')).length ? 'kept' : 'LOST'}; text "${paragraphWith('Quillmere agrees').slice(80, 140)}…"` });
  });
});

// ---- C. Undo ------------------------------------------------------------------------------------

describe('C. Undo', () => {
  for (const mode of ['tracked', 'tracked+comment', 'untracked'] as const) {
    it(`C1 ${mode}`, async () => {
      const before = fingerprint();
      const out = await apply(term, mode, {}, mode.includes('comment') ? 'Shorter term.' : undefined);
      const undone = await undoApply({ clause: term, records: out.records });
      const back = fingerprint() === before;
      record({
        id: `C1-${mode}`,
        group: 'C',
        title: `Undo after ${mode} Apply on a clause with counterparty changes`,
        finding: mode === 'untracked' ? '#2' : '-',
        verdict: back ? 'ok' : undone.level === 'success' ? 'BUG' : 'note',
        observed: `apply ${short(out)}; undo ${undone.code}/${undone.level}; document back as it was: ${back}; counterparty changes now [${changesBy(COUNTERPARTY).join(' | ') || 'none'}]`,
      });
    });
  }

  it('C3 Undo when the Word user name is unknown', async () => {
    const before = changesBy(COUNTERPARTY);
    const out = await apply(term, 'tracked');
    window.localStorage.clear();
    flags.unknownAuthor = true;
    const undone = await undoApply({ clause: term, records: out.records });
    const after = changesBy(COUNTERPARTY);
    const kept = JSON.stringify(before) === JSON.stringify(after);
    record({
      id: 'C3',
      group: 'C',
      title: 'Undo with the Word user unknown (author cache empty, probe gives nothing)',
      finding: '#7',
      verdict: kept ? 'ok' : 'BUG',
      observed: `undo ${undone.code}/${undone.level}; counterparty before [${before.join(' | ')}] after [${after.join(' | ') || 'none'}]`,
    });
  });

  it('C3b Undo, user unknown, on tracked-on-tracked', async () => {
    open(nestedDoc());
    const c = clause('nested', NESTED_NOW, TERM_OURS);
    const others = () => changes().filter((x) => !x.startsWith(`${READER}:`));
    const before = others();
    const out = await apply(c, 'tracked');
    window.localStorage.clear();
    flags.unknownAuthor = true;
    const undone = await undoApply({ clause: c, records: out.records });
    const after = others();
    record({ id: 'C3b', group: 'C', title: 'Undo with user unknown, three authors in the clause', finding: '#7', verdict: JSON.stringify(before) === JSON.stringify(after) ? 'ok' : 'BUG', observed: `apply ${short(out)}; undo ${undone.code}/${undone.level}; others before [${before.join(' | ')}] after [${after.join(' | ') || 'none'}]` });
  });

  it('C4 Undo after the user edited the applied text by hand', async () => {
    const out = await apply(remedies, 'tracked');
    const at = doc.displayText(0, doc.length).indexOf('may seek');
    doc.insertText(at, 'immediately ', undefined);
    const undone = await undoApply({ clause: remedies, records: out.records });
    record({ id: 'C4', group: 'C', title: 'Undo after a hand edit inside the applied text', finding: '-', verdict: 'note', observed: `undo ${undone.code}/${undone.level}; text "${paragraphWith('Quillmere agrees').slice(60, 160)}…"; hand edit ${paragraphWith('Quillmere agrees').includes('immediately') ? 'kept' : 'LOST'}` });
  });

  for (const how of ['accept', 'reject'] as const) {
    it(`C5/6 Undo after the user ${how}ed my change in Word`, async () => {
      const out = await apply(remedies, 'tracked');
      for (const change of doc.changes().filter((c) => c.revision.author === READER).reverse()) {
        const live = doc.liveChange(change.kind, change.revision.id, change.first);
        if (live && how === 'accept') doc.acceptChange(live);
        else if (live) doc.rejectChange(live);
      }
      const textBefore = paragraphWith('Quillmere agrees');
      const undone = await undoApply({ clause: remedies, records: out.records });
      const textAfter = paragraphWith('Quillmere agrees');
      record({ id: how === 'accept' ? 'C5' : 'C6', group: 'C', title: `Undo after the user ${how}ed the applied change in Word`, finding: '-', verdict: 'note', observed: `undo ${undone.code}/${undone.level}; text changed by undo: ${textBefore !== textAfter}; now ${textAfter === REMEDIES ? 'original' : textAfter === REMEDIES_NEW ? 'proposed' : 'mixed'}` });
    });
  }

  it('C7 Undo a comment-only apply', async () => {
    const first = await apply(remedies, 'tracked');
    const commented = await apply(remedies, 'tracked+comment', first.records, 'Late comment.');
    const undone = await undoApply({ clause: remedies, records: commented.records });
    record({ id: 'C7', group: 'C', title: 'Undo after a comment added to an applied clause', finding: '-', verdict: comments().some((c) => c.includes('Late comment.')) ? 'note' : 'ok', observed: `comment ${short(commented)}; undo ${undone.code}/${undone.level}; late comment still there: ${comments().some((c) => c.includes('Late comment.'))}; text ${paragraphWith('Quillmere agrees') === REMEDIES ? 'original' : 'proposed'}` });
  });
});

// ---- D. comments ----------------------------------------------------------------------------------

describe('D. comments', () => {
  it('D2 comment on a clause with counterparty changes', async () => {
    const out = await apply(term, 'tracked+comment', {}, 'Term too long.');
    record({ id: 'D2', group: 'D', title: 'Apply + comment on a clause with counterparty changes', finding: '-', verdict: comments().some((c) => c.includes('Term too long.')) ? 'ok' : 'BUG', observed: `${short(out)}; comments [${comments().join(' | ')}]` });
  });
  it('D3 comment target text deleted before Comment', async () => {
    const first = await apply(remedies, 'tracked');
    // the reader deletes the whole clause by hand (untracked)
    const start = doc.currentText(0, doc.length).indexOf('Quillmere agrees that');
    const paraText = paragraphWith('Quillmere agrees');
    const display = doc.displayText(0, doc.length);
    const dStart = display.indexOf('Quillmere agrees that');
    const dEnd = display.indexOf('\r', dStart);
    doc.deleteChars(dStart, dEnd, undefined);
    const out = await apply(remedies, 'tracked+comment', first.records, 'Where did it go?');
    const landed = comments().some((c) => c.includes('Where did it go?'));
    record({ id: 'D3', group: 'D', title: 'Comment after the clause was deleted by hand', finding: '#8', verdict: !landed && out.level === 'success' ? 'BUG' : 'ok', observed: `${short(out)}; comment landed ${landed}; (clause was "${paraText.slice(0, 30)}…" at ${start})` });
  });
  it('D4 target wording appears twice', async () => {
    const start = sampleContract();
    start.paragraphs.push({ runs: [REMEDIES] });
    open(start);
    const out = await apply(remedies, 'tracked+comment', {}, 'Twice?');
    record({ id: 'D4', group: 'D', title: 'Clause wording appears twice in the document', finding: '-', verdict: out.code === 'ambiguous' ? 'ok' : 'note', observed: `${short(out)}; copies now as proposed: ${paragraphs().filter((p) => p === REMEDIES_NEW).length}` });
  });
  it('D6/D7 long comment with quotes, emoji and RTL', async () => {
    const text = `${'Long reason. '.repeat(300)}"quoted" — ‘smart’ 😀 שלום עליכם`;
    const out = await apply(remedies, 'tracked+comment', {}, text);
    const landed = doc.comments.find((c) => c.authorName === READER);
    record({ id: 'D6', group: 'D', title: 'Comment of 4,000 chars with quotes, emoji, RTL', finding: '-', verdict: landed?.content === text ? 'ok' : 'BUG', observed: `${short(out)}; comment kept whole: ${landed?.content === text} (${landed?.content.length ?? 0} of ${text.length})` });
  });
});

// ---- E. at the same time ----------------------------------------------------------------------------

describe('E. two runs at the same time (no lock)', () => {
  it('E1 double click Apply', async () => {
    const [a, b] = await Promise.all([apply(remedies, 'tracked'), apply(remedies, 'tracked')]);
    const text = paragraphWith('Quillmere agrees');
    record({ id: 'E1', group: 'E', title: 'Double-click Apply (same clause twice at once)', finding: '#3', verdict: text === REMEDIES_NEW ? 'ok' : 'BUG', observed: `${short(a)} + ${short(b)}; text ${text === REMEDIES_NEW ? 'as proposed' : `"${text}"`}; my changes ${changesBy(READER).length}` });
  });
  it('E2 two clauses at once', async () => {
    const [a, b] = await Promise.all([apply(remedies, 'tracked'), apply(term, 'tracked')]);
    const ok = paragraphWith('Quillmere agrees') === REMEDIES_NEW && paragraphWith('continues for') === TERM_OURS;
    record({ id: 'E2', group: 'E', title: 'Apply on two cards at once', finding: '#3', verdict: ok ? 'ok' : 'BUG', observed: `${short(a)} + ${short(b)}; Track Changes after ${doc.trackingMode}` });
  });
  it('E3 tracked and untracked at once, Track Changes on', async () => {
    doc.trackingMode = 'TrackAll';
    const [a, b] = await Promise.all([apply(remedies, 'untracked'), apply(term, 'tracked')]);
    record({ id: 'E3', group: 'E', title: 'Untracked Apply and tracked Apply at once, Track Changes on before', finding: '#3 #5', verdict: doc.trackingMode === 'TrackAll' && changesBy(READER).every((c) => !c.includes('Quillmere')) ? 'ok' : 'BUG', observed: `${short(a)} + ${short(b)}; Track Changes after ${doc.trackingMode} (was TrackAll); untracked clause has my tracked marks: ${changes().some((c) => c.startsWith(READER) && /may (cause|seek)/.test(c))}` });
  });
  it('E4 Apply and Undo at once', async () => {
    const first = await apply(remedies, 'tracked');
    const [u, a] = await Promise.all([undoApply({ clause: remedies, records: first.records }), apply(term, 'tracked', first.records)]);
    record({ id: 'E4', group: 'E', title: 'Undo one clause while another applies', finding: '#3', verdict: paragraphWith('Quillmere agrees') === REMEDIES && paragraphWith('continues for') === TERM_OURS ? 'ok' : 'BUG', observed: `undo ${u.code}/${u.level} + apply ${short(a)}` });
  });
  it('E6 Apply while live sync writes the same clause', async () => {
    const edit: AddinEdit = {
      kind: 'replace',
      after: { text: '7. Remedies', key: paragraphKey('7. Remedies') },
      before: { text: '8. Governing Law', key: paragraphKey('8. Governing Law') },
      wordWas: [REMEDIES],
      paragraphs: [{ style: 'Normal', runs: [{ t: 'Remedies as agreed on the web page.' }] }],
    };
    const [a, s] = await Promise.all([apply(remedies, 'tracked'), officePort.writeEdit(edit, { typing: false })]);
    record({ id: 'E6', group: 'E', title: 'Apply and live sync write the same paragraph at once', finding: '#3', verdict: 'note', observed: `apply ${short(a)}; sync ${s}; paragraph now "${paragraphs()[paragraphs().indexOf('7. Remedies') + 1]?.slice(0, 80)}"` });
  });
});

// ---- F. the document changed under the pane ----------------------------------------------------------

describe('F. the document changed since the scan', () => {
  it('F1 a hand edit in the clause', async () => {
    const at = doc.displayText(0, doc.length).indexOf('irreparable harm');
    doc.insertText(at, 'serious and ', undefined);
    const out = await apply(remedies, 'tracked');
    record({ id: 'F1', group: 'F', title: 'Clause edited by hand between scan and Apply', finding: '#8', verdict: 'note', observed: `${short(out)}; hand edit ${paragraphWith('Quillmere agrees').includes('serious and') ? 'kept' : 'LOST'}` });
  });
  it('F2 clause deleted', async () => {
    const display = doc.displayText(0, doc.length);
    const s = display.indexOf('Quillmere agrees that');
    doc.deleteChars(s, display.indexOf('\r', s), undefined);
    const out = await apply(remedies, 'tracked');
    record({ id: 'F2', group: 'F', title: 'Clause deleted between scan and Apply', finding: '#8', verdict: out.level === 'success' ? 'BUG' : 'ok', observed: short(out) });
  });
  it('F4/F5 accept all / reject all in Word before Apply', async () => {
    for (const change of doc.changes().reverse()) {
      const live = doc.liveChange(change.kind, change.revision.id, change.first);
      if (live) doc.acceptChange(live);
    }
    const out = await apply(term, 'tracked');
    record({ id: 'F4', group: 'F', title: 'All changes accepted in Word between scan and Apply', finding: '-', verdict: paragraphWith('continues for') === TERM_OURS ? 'ok' : 'BUG', observed: short(out) });
  });
  it('F7 WordApi 1.4 missing: shown as applied without reading back', async () => {
    const requirements = (window as unknown as { Office: typeof Office }).Office.context.requirements;
    const spy = vi.spyOn(requirements, 'isSetSupported').mockImplementation((name: string, version?: string) => !(name === 'WordApi' && (version === '1.4' || version === '1.6')));
    try {
      const out = await apply(remedies, 'tracked');
      record({ id: 'F7', group: 'F', title: 'Older Word (no getReviewedText): success without read-back', finding: '#8', verdict: 'note', observed: `${short(out)}; text ${paragraphWith('Quillmere agrees') === REMEDIES_NEW ? 'as proposed' : 'NOT as proposed'}` });
    } finally {
      spy.mockRestore();
    }
  });
});

// ---- H, I. size and kind of document ----------------------------------------------------------------

describe('H/I. documents', () => {
  for (const copies of [10, 50, 150]) {
    it(`H large ${copies}`, async () => {
      open(largeDoc(copies));
      const t = performance.now();
      const out = await apply(clause('last', REMEDIES, REMEDIES_NEW), 'tracked');
      const ms = Math.round(performance.now() - t);
      record({ id: `H-${copies}`, group: 'H', title: `${copies} copies of the NDA (${paragraphs().length} paragraphs, ${changes().length} tracked changes)`, finding: '#4', verdict: 'note', observed: `${short(out)} in ${ms} ms (fake Word: no real round trips)` });
    }, 30_000);
  }
  it('I1 unsaved document', async () => {
    open(unsavedDoc());
    const out = await apply(remedies, 'tracked');
    const undone = await undoApply({ clause: remedies, records: out.records });
    record({ id: 'I1', group: 'I', title: 'Never-saved document (no url): Apply then Undo', finding: '#7', verdict: paragraphWith('Quillmere agrees') === REMEDIES ? 'ok' : 'BUG', observed: `apply ${short(out)}; undo ${undone.code}/${undone.level}` });
  });
  it('I3 read-only document', async () => {
    const office = (window as unknown as { Office: { context: { document: { mode?: string } } } }).Office;
    const d = office.context.document as { mode?: string };
    const had = Object.getOwnPropertyDescriptor(d, 'mode');
    Object.defineProperty(d, 'mode', { configurable: true, get: () => 'readOnly' });
    try {
      const out = await apply(remedies, 'tracked');
      record({ id: 'I3', group: 'I', title: 'Read-only document', finding: '-', verdict: out.code === 'read-only' && paragraphWith('Quillmere agrees') === REMEDIES ? 'ok' : 'BUG', observed: short(out) });
    } finally {
      if (had) Object.defineProperty(d, 'mode', had);
      else delete d.mode;
    }
  });
});

// ---- J. live sync ---------------------------------------------------------------------------------------

describe('J. live sync', () => {
  const termEdit = (runs: AddinEdit['paragraphs'][number]['runs']): AddinEdit => ({
    kind: 'replace',
    after: { text: '5. Term', key: paragraphKey('5. Term') },
    before: { text: '6. Return of Materials', key: paragraphKey('6. Return of Materials') },
    wordWas: [doc.displayText(0, doc.length).split('\r').find((p) => p.includes('continues for'))!],
    paragraphs: [{ style: 'Normal', runs }],
  });
  it('J2/J3 a web edit lands on a paragraph with the counterparty changes', async () => {
    const before = changesBy(COUNTERPARTY);
    const r = await officePort.writeEdit(
      termEdit([
        { t: 'This Agreement starts on the date above and continues for ' },
        { t: 'three (3)', mark: 'del', by: COUNTERPARTY },
        { t: 'ten (10)', mark: 'ins', by: COUNTERPARTY },
        { t: ' years, and the web page added these words.' },
      ]),
      { typing: false },
    );
    record({ id: 'J3', group: 'J', title: 'Web edit on a paragraph with counterparty tracked changes', finding: '#1', verdict: changesBy(COUNTERPARTY).length ? 'ok' : 'BUG', observed: `sync ${r}; counterparty changes before [${before.join(' | ')}] after [${changesBy(COUNTERPARTY).join(' | ') || 'none'}]; now under ${READER}: [${changesBy(READER).join(' | ')}]` });
  });
  it('J5 web edit on tracked-on-tracked', async () => {
    open(nestedDoc());
    const before = changes();
    const r = await officePort.writeEdit(termEdit([{ t: NESTED_NOW }]), { typing: false });
    record({ id: 'J5', group: 'J', title: 'Web edit (plain) over a tracked-on-tracked paragraph', finding: '#1', verdict: 'note', observed: `sync ${r}; changes before ${before.length} [${before.join(' | ')}]; after ${changes().length} [${changes().join(' | ') || 'none'}]; Track Changes ${doc.trackingMode}` });
  });
  it('J6 comment target gone', async () => {
    const before = comments();
    const display = doc.displayText(0, doc.length);
    const s = display.indexOf('injunctive relief without posting');
    doc.deleteChars(s, s + 'injunctive relief without posting a bond'.length, undefined);
    const read = await officePort.readComments();
    record({ id: 'J6', group: 'J', title: 'Counterparty comment whose words were deleted', finding: '#8', verdict: 'note', observed: `comments before ${before.length}; read back ${JSON.stringify(read?.map((c) => ({ quote: c.quote })))}` });
  });
});

// ---- K. Word fails part way: every sync, three ways -----------------------------------------------------

describe('K. Word fails at each step', () => {
  // a stuck batch holds the one-at-a-time turn until the time limit frees it
  beforeEach(() => setWordTimeout(100));
  afterAll(() => setWordTimeout(60_000));

  const cases: { name: string; start: () => StartDocument; c: EngineClause; mode: ApplyMode; setting: 'Off' | 'TrackAll' }[] = [
    { name: 'tracked, clean clause', start: sampleContract, c: remedies, mode: 'tracked', setting: 'Off' },
    { name: 'tracked, counterparty clause', start: sampleContract, c: term, mode: 'tracked', setting: 'Off' },
    { name: 'untracked, counterparty clause, Track Changes on', start: sampleContract, c: term, mode: 'untracked', setting: 'TrackAll' },
    { name: 'tracked+comment, clean clause', start: sampleContract, c: remedies, mode: 'tracked+comment', setting: 'Off' },
    { name: 'tracked, tracked-on-tracked', start: nestedDoc, c: clause('nested', NESTED_NOW, TERM_OURS), mode: 'tracked', setting: 'Off' },
  ];
  for (const kase of cases) {
    for (const way of ['after', 'before', 'hang'] as FailWay[]) {
      it(`K apply ${kase.name}, fail ${way}`, async () => {
        const lines: string[] = [];
        let bugs = 0;
        for (let k = 1; k <= 60; k++) {
          open(kase.start());
          doc.trackingMode = kase.setting;
          const before = fingerprint();
          const syncs = failAtSync(k, way);
          const out = await timeout(apply(kase.c, kase.mode, {}, kase.mode.includes('comment') ? 'C' : undefined), 1000);
          if (out !== 'TIMEOUT' && syncs() < k) break; // the run finished before step k
          const changed = fingerprint() !== before;
          const restored = doc.trackingMode === kase.setting;
          const problems: string[] = [];
          if (out === 'TIMEOUT') problems.push('#8 never answers');
          else {
            if (changed && SAYS_UNCHANGED.has(out.code)) problems.push(`#6 says "${out.code}" (unchanged) but the document changed`);
            if (!changed && out.level === 'success') problems.push('#8 says success but nothing changed');
          }
          if (!restored) problems.push(`#5 Track Changes left ${doc.trackingMode} (was ${kase.setting})`);
          if (problems.length) bugs++;
          lines.push(`sync ${k}: ${out === 'TIMEOUT' ? 'TIMEOUT' : short(out)}${changed ? ', doc changed' : ''}${problems.length ? ` → ${problems.join('; ')}` : ''}`);
        }
        record({
          id: `K-${kase.name}-${way}`,
          group: 'K',
          title: `Apply (${kase.name}): Word fails ${way === 'hang' ? 'by never answering' : `${way} doing its work`} at each sync`,
          finding: '#5 #6 #8',
          verdict: bugs ? 'BUG' : 'ok',
          observed: `${lines.length} failure points, ${bugs} wrong. ${lines.filter((l) => l.includes('→')).slice(0, 6).join(' / ') || lines.join(' / ')}`,
        });
      });
    }
  }

  for (const way of ['after', 'before'] as FailWay[]) {
    it(`K undo, fail ${way}`, async () => {
      const lines: string[] = [];
      let bugs = 0;
      for (let k = 1; k <= 60; k++) {
        open(sampleContract());
        const applied = await apply(term, 'tracked');
        const before = fingerprint();
        const syncs = failAtSync(k, way);
        const out = await timeout(undoApply({ clause: term, records: applied.records }), 1000);
        if (out !== 'TIMEOUT' && syncs() < k) break;
        const changed = fingerprint() !== before;
        const problems: string[] = [];
        if (out === 'TIMEOUT') problems.push('never answers');
        else if (changed && out.level === 'error') problems.push(`says ${out.code}/error but the document changed`);
        else if (!changed && out.level === 'success') problems.push('says success but nothing changed');
        if (doc.trackingMode !== 'Off') problems.push(`Track Changes left ${doc.trackingMode}`);
        if (problems.length) bugs++;
        lines.push(`sync ${k}: ${out === 'TIMEOUT' ? 'TIMEOUT' : `${out.code}/${out.level}`}${changed ? ', doc changed' : ''}${problems.length ? ` → ${problems.join('; ')}` : ''}`);
      }
      record({ id: `K-undo-${way}`, group: 'K', title: `Undo: Word fails ${way} doing its work at each sync`, finding: '#6 #8', verdict: bugs ? 'BUG' : 'ok', observed: `${lines.length} failure points, ${bugs} wrong. ${lines.filter((l) => l.includes('→')).slice(0, 6).join(' / ')}` });
    });
  }

  it('K1 Track Changes cannot be read', async () => {
    doc.trackingMode = 'Off';
    const proto = Object.getPrototypeOf(new (await import('../fakeWord/objects')).FakeWordDocument(new (await import('../fakeWord/base')).FakeContext(doc)));
    const real = proto._scalars;
    let first = true;
    proto._scalars = function (this: unknown) {
      const s = real.call(this);
      return {
        ...s,
        changeTrackingMode: () => {
          if (first) {
            first = false;
            throw hostError();
          }
          return s.changeTrackingMode();
        },
      };
    };
    try {
      const out = await apply(remedies, 'tracked');
      record({ id: 'K1', group: 'K', title: 'Track Changes read fails once at the start of a tracked Apply', finding: '#5', verdict: doc.trackingMode === 'Off' ? 'ok' : 'BUG', observed: `${short(out)}; Track Changes after ${doc.trackingMode} (user had Off): every keystroke after this is tracked` });
    } finally {
      proto._scalars = real;
    }
  });
});
