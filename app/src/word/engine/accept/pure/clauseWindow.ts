import type { ChangeInfo, ClauseWindow, ParaView } from '../types';
import { lcsLength, lcsMatches, tokensAt } from './acceptText';

// a paragraph made of at least this much clause wording counts as a whole
export const WHOLE_PARAGRAPH_SHARE = 0.7;
// more unchanged words than this between two clause words start a new run
const MAX_GAP_WORDS = 6;
// a window stretches to the paragraph edge over at most this many stray words
const EDGE_STRAY_WORDS = 2;

/**
 * The clause's window inside one paragraph. A paragraph that is mostly clause wording counts
 * whole; in a paragraph shared with another clause, only the longest run of clause words.
 * `changeSpans` are [start, end) of the paragraph's own pending changes in its displayed text.
 */
export function clauseWindowOf(
  para: ParaView,
  clause: string[],
  changeSpans: [number, number][],
): ClauseWindow {
  const whole = { start: 0, end: para.display.length, whole: true };
  const tokens = tokensAt(para.display, changeSpans.flat());
  if (!tokens.length) return whole;
  const ratio = (words: string[]) => (words.length ? lcsLength(clause, words) / words.length : 0);
  const share = Math.max(
    ratio(para.currentWords),
    ratio(para.displayWords),
    ratio(para.originalWords),
  );
  if (share >= WHOLE_PARAGRAPH_SHARE) return whole;
  const pairs = lcsMatches(
    clause,
    tokens.map((token) => token.word),
  );
  if (!pairs.length) return { start: 0, end: 0, whole: false };
  const inChange = (tokenIndex: number) =>
    changeSpans.some(
      ([spanStart, spanEnd]) =>
        tokens[tokenIndex].start >= spanStart && tokens[tokenIndex].end <= spanEnd,
    );
  const best = longestRun(
    pairs.map((pair) => pair[1]),
    inChange,
  );
  const firstToken = best[0];
  const lastToken = best[best.length - 1];
  const start = firstToken <= EDGE_STRAY_WORDS ? 0 : tokens[firstToken].start;
  const end =
    tokens.length - 1 - lastToken <= EDGE_STRAY_WORDS ? para.display.length : tokens[lastToken].end;
  return { start, end, whole: start === 0 && end === para.display.length };
}

// changed words between two matches never break a run: they are the edit, not other wording
function longestRun(matched: number[], inChange: (tokenIndex: number) => boolean): number[] {
  const runs: number[][] = [];
  let run = [matched[0]];
  for (let position = 1; position < matched.length; position++) {
    let gap = 0;
    for (let tokenIndex = matched[position - 1] + 1; tokenIndex < matched[position]; tokenIndex++) {
      if (!inChange(tokenIndex)) gap++;
    }
    if (gap > MAX_GAP_WORDS) {
      runs.push(run);
      run = [];
    }
    run.push(matched[position]);
  }
  runs.push(run);
  runs.sort((left, right) => right.length - left.length);
  return runs[0];
}

/** One entry per real change: a change across a paragraph mark is listed by every paragraph it touches. */
export function uniqueChanges<TChange extends ChangeInfo>(changes: TChange[]): TChange[] {
  const seen = new Map<string, TChange>();
  changes.forEach((change) => {
    const id = `${change.key}#${change.cross ? 'x' : `${String(change.para)}:${String(change.off)}`}`;
    if (!change.probe && !seen.has(id)) seen.set(id, change);
  });
  return [...seen.values()];
}

interface TargetArgs<TChange extends ChangeInfo> {
  unique: TChange[];
  windows: Record<number, ClauseWindow>;
  displays: Record<number, string>;
  includeOwn: boolean;
}

/**
 * The changes this clause owns. In the window = overlaps it, or touches it (or a change already
 * in it) with nothing but spaces between; a change past a full stop belongs to the next sentence.
 */
export function selectTargets<TChange extends ChangeInfo>({
  unique,
  windows,
  displays,
  includeOwn,
}: TargetArgs<TChange>): Set<TChange> {
  const blankBetween = (para: number, from: number, to: number) =>
    from <= to && !displays[para].slice(from, to).trim();
  const inWindow = new Set<TChange>();
  unique.forEach((change) => {
    const bounds = windows[change.para];
    const changeEnd = change.off + change.len;
    const isIn = change.cross
      ? change.inSpan
      : (change.off < bounds.end && changeEnd > bounds.start) ||
        blankBetween(change.para, bounds.end, change.off) ||
        blankBetween(change.para, changeEnd, bounds.start);
    if (isIn) inWindow.add(change);
  });
  const touchesOwned = (change: TChange) =>
    unique.some(
      (other) =>
        inWindow.has(other) &&
        !other.cross &&
        other.para === change.para &&
        (blankBetween(change.para, other.off + other.len, change.off) ||
          blankBetween(change.para, change.off + change.len, other.off)),
    );
  for (let grew = true; grew; ) {
    grew = false;
    unique.forEach((change) => {
      if (inWindow.has(change) || change.cross || !touchesOwned(change)) return;
      inWindow.add(change);
      grew = true;
    });
  }
  return new Set(
    unique.filter(
      (change) => inWindow.has(change) && change.inSpan && (includeOwn || !change.mine),
    ),
  );
}

/** Every change NOT ours to touch, counted per key: exactly these must stay pending. */
export function keptCounts<TChange extends ChangeInfo>(
  changes: TChange[],
  isTargetEntry: (change: TChange) => boolean,
): Map<string, number> {
  const keep = new Map<string, number>();
  changes.forEach((change) => {
    if (!change.probe && !isTargetEntry(change)) {
      keep.set(change.key, (keep.get(change.key) ?? 0) + 1);
    }
  });
  return keep;
}

/** Targets still pending beyond what must stay (`left`), and kept changes that went (`lost`). */
export function pendingDiff(now: Map<string, number>, keep: Map<string, number>) {
  const left = new Map<string, number>();
  const lost: string[] = [];
  now.forEach((total, key) => {
    const extra = total - (keep.get(key) ?? 0);
    if (extra > 0) left.set(key, extra);
  });
  keep.forEach((total, key) => {
    if ((now.get(key) ?? 0) < total) lost.push(key);
  });
  return { left, lost };
}

/** A paragraph mark carrying a tracked change: Accept would add, remove or merge paragraphs. */
export function hasParagraphMarkRevision(ooxml: string): boolean {
  const match = String(ooxml).match(/<w:p\b[^>]*>\s*<w:pPr>([\s\S]*?)<\/w:pPr>/);
  return !!match && /<w:(ins|del|moveFrom|moveTo)\b|<w:pPrChange\b/.test(match[1]);
}
