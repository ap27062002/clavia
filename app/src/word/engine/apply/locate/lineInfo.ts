import { wordKeys } from '../../text/tokens';
import type { DocParagraph, LineInfo } from '../types';
import { rank, scoreLine, scoreWindows } from './score';

export interface Located {
  /** The lines (or sentence pieces) the clause was located by. */
  pieces: string[];
  lineInfo: LineInfo[];
  usedPieces: boolean;
  /** [P14] how far a window starting at a paragraph reaches. */
  winEndOf: Map<number, number>;
}

const isUsable = (info: LineInfo) => info.cands.length > 0 && info.keys.length >= 3;

function scoreLines(lines: string[], paragraphs: DocParagraph[], winEndOf: Map<number, number>) {
  return lines.map((line, n): LineInfo => {
    const keys = wordKeys(line);
    const all = keys.length ? scoreLine(keys, paragraphs).sort(rank) : [];
    let cands = all.filter((candidate) => candidate.cov >= 0.5);
    if (!cands.length && keys.length >= 3) cands = scoreWindows(keys, paragraphs, winEndOf); // [P14]
    return { n, line, keys, cands, all };
  });
}

// pieces fall back to single paragraphs only: each sentence lives in exactly one of them
function scorePieces(pieces: string[], paragraphs: DocParagraph[]) {
  return pieces.map((line, n): LineInfo => {
    const keys = wordKeys(line);
    const all = keys.length ? scoreLine(keys, paragraphs).sort(rank) : [];
    return { n, line, keys, cands: all.filter((candidate) => candidate.cov >= 0.5), all };
  });
}

/**
 * A whole section selected as ONE line with no breaks ('2. Nondisclosure... (a) Each Party...
 * (b) ...') fits no single paragraph, but each sentence does: 'A. B; (c) C.' -> ['A.', 'B;',
 * '(c) C.'], pieces under six words merged into their neighbour.
 */
export function pieceSplit(line: string): string[] {
  const parts = line.split(/(?<=[.;:])\s+(?=[([A-Z0-9"“‘'])/);
  const pieces: string[] = [];
  for (const part of parts) {
    if (pieces.length && wordKeys(pieces[pieces.length - 1]).length < 6) {
      pieces[pieces.length - 1] += ` ${part}`;
    } else pieces.push(part);
  }
  if (pieces.length > 1 && wordKeys(pieces[pieces.length - 1]).length < 6) {
    const last = pieces.pop();
    pieces[pieces.length - 1] += ` ${String(last)}`;
  }
  return pieces;
}

/**
 * Each line scored against every paragraph. Whole lines are tried first, as a full line equal to
 * one paragraph is the strongest evidence there is; sentence pieces only when no line places.
 */
export function locateLines(origLines: string[], paragraphs: DocParagraph[]): Located {
  const winEndOf = new Map<number, number>();
  const lineInfo = scoreLines(origLines, paragraphs, winEndOf);
  if (lineInfo.some(isUsable)) return { pieces: origLines, lineInfo, usedPieces: false, winEndOf };
  const pieces = origLines.flatMap(pieceSplit);
  return { pieces, lineInfo: scorePieces(pieces, paragraphs), usedPieces: true, winEndOf };
}

/** The most informative placed line: longest, best coverage. */
export function pickAnchor(lineInfo: LineInfo[]): LineInfo | undefined {
  const usable = lineInfo.filter(isUsable);
  const pool = usable.length ? usable : lineInfo.filter((info) => info.cands.length > 0);
  pool.sort(
    (left, right) => right.cands[0].cov * right.keys.length - left.cands[0].cov * left.keys.length,
  );
  return pool[0];
}
