import { wordKeys } from '../text/tokens';
import type { Trace } from './trace';
import { debugLog, traceStep } from './trace';
import type { UndoTexts } from './types';
import { collapse, lcsLenCapped, squashKey } from './undoText';

// [P1] Word on the web stamps each change to the ms and one apply spans <100 ms; 0 grouped
// nothing, a 2-minute window swallowed the attorney's own edits a minute earlier.
export const SAME_RUN_MS = 2000;

// Word stamps to the minute, so the session start gets 3 minutes of slack.
const SESSION_SLACK_MS = 180000;

/** One tracked change in the clause, as read from Word; `when` is NaN without a usable date. */
export interface ChangeInfo {
  type: string;
  text: string;
  author: string;
  when: number;
}

export interface TimeWindow {
  t0: number;
  t1: number;
}

/** Indexes into the changes passed in: what to reject, format changes first ([P15]). */
export interface Collected {
  ours: number[];
  formatOurs: number[];
  runWindow: TimeWindow | null;
  /**
   * Bare paragraph marks of mine from this session, where the proposal adds paragraphs: kept out
   * of `ours`. Rejecting one joins its paragraph to the next, so it is rejected only where the next
   * paragraph is left empty (NEW 3: rejecting it glued a clause added after to the one before).
   */
  bareMarks: number[];
}

interface Candidate {
  position: number;
  fits: boolean;
  strong: boolean;
  when: number;
  /** a paragraph mark alone, inserted where the proposal adds paragraphs */
  bare?: boolean;
}

interface TimeGroup extends TimeWindow {
  count: number;
  strong: boolean;
}

// a clock with no seconds in any of its stamps cannot place two edits inside the same minute
const MINUTE_MS = 60000;
const isMinuteClock = (cands: Candidate[]) =>
  cands.length > 0 && cands.every((cand) => cand.when % MINUTE_MS === 0);

export function sessionStartOnWordClock(origin: number, wordNow: number, browserNow: number) {
  return origin + (wordNow - browserNow) - SESSION_SLACK_MS;
}

const lineCount = (text: string) => String(text || '').split(/\r\n?|\n/).filter((line) => line.trim()).length;

const isForeign = (author: string, me: string | null) => Boolean(me && author && author !== me);
const ratio = (words: string[], reference: string[]) =>
  lcsLenCapped(words, reference) / words.length;

/**
 * [P11] A change belongs to the clause by its WORDS: an insertion of PROPOSED words or a deletion
 * of ORIGINAL words. A change with no words (the apply swapping a full stop for a comma) fits and
 * is left to the timestamp. [P13] "strong" = words on only ONE side of the proposal, the apply's
 * own signature, which a hand edit rarely carries.
 */
export function classifyChange(change: ChangeInfo, texts: UndoTexts, position: number): Candidate {
  const isInsert = /added/i.test(change.type);
  const origKeys = wordKeys(texts.originalText);
  const propKeys = wordKeys(texts.updatedText);
  const words = wordKeys(collapse(change.text));
  const reference = isInsert ? propKeys : origKeys;
  const other = isInsert ? origKeys : propKeys;
  const hasText = Boolean(squashKey(collapse(change.text)));
  // [LB-632] a paragraph mark alone, inserted where the proposal has more paragraphs than the
  // original: the apply's own new paragraph, left to the timestamp like a change with no words
  const newParagraph =
    isInsert && !hasText && lineCount(texts.updatedText) > lineCount(texts.originalText);
  const fits =
    newParagraph ||
    (hasText && (words.length === 0 || (reference.length > 0 && ratio(words, reference) >= 0.6)));
  const strong = fits && words.length > 0 && (other.length === 0 || ratio(words, other) < 0.6);
  return { position, fits, strong, when: change.when, ...(newParagraph ? { bare: true } : {}) };
}

/** Changes sorted by time; one within SAME_RUN_MS of the previous joins its group. */
export function groupByTime(fitting: Pick<Candidate, 'when' | 'strong'>[]): TimeGroup[] {
  const groups: TimeGroup[] = [];
  [...fitting]
    .sort((left, right) => left.when - right.when)
    .forEach((cand) => {
      const last = groups[groups.length - 1];
      if (last && cand.when - last.t1 <= SAME_RUN_MS) {
        last.count++;
        last.t1 = cand.when;
        last.strong = last.strong || cand.strong;
      } else groups.push({ t0: cand.when, t1: cand.when, count: 1, strong: cand.strong });
    });
  return groups;
}

/**
 * [P13] The apply is the newest batch carrying the proposal's own wording - NOT simply the newest
 * batch, or an edit made between Apply and Undo would be the one reverted.
 */
export function pickRun(groups: TimeGroup[]): TimeGroup {
  for (let index = groups.length - 1; index >= 0; index--) {
    if (groups[index].strong) return groups[index];
  }
  return groups[groups.length - 1];
}

interface CollectArgs {
  changes: ChangeInfo[];
  texts: UndoTexts;
  me: string | null;
  sessionStart: number | null;
}

/** STEP 8: which of my redlines in the clause the apply wrote. */
export function collectOurs(
  { changes, texts, me, sessionStart }: CollectArgs,
  hasDate: boolean,
  trace: Trace,
): Collected {
  const cands: Candidate[] = [];
  const formats: Candidate[] = [];
  changes.forEach((change, position) => {
    if (isForeign(change.author, me)) return;
    if (/^formatted$/i.test(change.type)) {
      formats.push({ position, fits: false, strong: false, when: change.when });
    } else if (/^(added|deleted)$/i.test(change.type)) {
      cands.push(classifyChange(change, texts, position));
    }
  });
  const inSession = (cand: Candidate) =>
    sessionStart === null || Number.isNaN(cand.when) || cand.when >= sessionStart;
  const bareMarks = cands.filter((cand) => cand.bare && inSession(cand)).map((cand) => cand.position);
  if (bareMarks.length) traceStep(trace, 'bareMarks', bareMarks.length);
  const isBare = (cand: Candidate) => cand.bare === true;
  const fitAll = cands.filter((cand) => cand.fits && !isBare(cand));
  // [P8][P13] never reject a redline made before this pane session, even if nothing else fits
  const fitting = fitAll.filter(inSession);
  if (!fitting.length && fitAll.length) traceStep(trace, 'session', 'stale-skipped');
  const timed = hasDate && fitting.length > 0 && fitting.every((cand) => !Number.isNaN(cand.when));
  if (!timed) {
    // [P16] with no usable date nothing separates the apply from a hand edit of mine that happens
    // to reuse the proposal's words, so only the apply's own signature may be rejected
    const strong = fitting.filter((cand) => cand.strong);
    traceStep(trace, 'run', strong.length === fitting.length ? 'no-dates' : 'no-dates-strong');
    return { ours: strong.map((cand) => cand.position), formatOurs: [], runWindow: null, bareMarks };
  }
  const groups = groupByTime(fitting);
  const run = pickRun(groups);
  traceStep(trace, 'run', {
    groups: groups.length,
    picked: new Date(run.t1).toISOString(),
    changes: run.count,
  });
  // [P1] batch membership is the timestamp alone: the apply deleting the comma that ended the
  // quoted sentence fails the text test, and leaving it made the clause look restored
  const within = (cand: Candidate, window: TimeWindow) =>
    !Number.isNaN(cand.when) && cand.when >= window.t0 && cand.when <= window.t1;
  // [P16] Word desktop stamps a revision to the MINUTE, so the window then covers everything the
  // attorney typed in that minute too: only changes that read like the apply's work may be swept
  const coarse = isMinuteClock(fitting);
  if (coarse) traceStep(trace, 'clock', 'minute');
  const sweep = coarse ? fitting : cands.filter((cand) => !isBare(cand));
  const ours = sweep.filter((cand) => within(cand, run)).map((cand) => cand.position);
  const runWindow = { t0: run.t0 - SAME_RUN_MS, t1: run.t1 + SAME_RUN_MS };
  const formatOurs = formats.filter((cand) => within(cand, runWindow)).map((cand) => cand.position);
  if (formatOurs.length) traceStep(trace, 'fmtOurs', formatOurs.length);
  debugLog(
    'redlines of ours:',
    cands.length,
    '| fitting:',
    fitting.length,
    '| in the apply run:',
    ours.length,
  );
  return { ours, formatOurs, runWindow, bareMarks };
}
