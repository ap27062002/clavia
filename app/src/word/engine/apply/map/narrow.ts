import type { Piece } from './pieces';
import type { MappedWord, WordMap } from './wordMap';

/** A search for `text` inside one Word word, so an edit can start or end mid-word. */
export interface NarrowRequest {
  para: number;
  wordIndex: number;
  text: string;
}

interface EdgeNarrow {
  word: MappedWord;
  request: number | null;
}

export interface Narrowing {
  requests: NarrowRequest[];
  starts: Map<Piece, EdgeNarrow>;
  ends: Map<Piece, EdgeNarrow>;
}

function wantNarrow(
  word: MappedWord,
  part: string,
  para: number,
  requests: NarrowRequest[],
): number | null {
  // a word with pending redlines, or an unsearchable part, is widened to the word edge instead
  if (!word.clean || part.length > 200 || /[\^]/.test(part) || !part.trim()) return null;
  requests.push({ para, wordIndex: word.wordIndex, text: part });
  return requests.length - 1;
}

/**
 * Each piece gets its kind, and a boundary falling INSIDE a word ('Arizona|,') asks for a search
 * inside that one word.
 */
export function classifyPieces(pieces: Piece[], map: WordMap, before: string): Narrowing {
  const narrowing: Narrowing = { requests: [], starts: new Map(), ends: new Map() };
  for (const piece of pieces) {
    const words = map.words[piece.para];
    if (!words) {
      piece.kind = 'rewritePara';
      continue;
    }
    if (piece.coversPara && piece.text === '' && !piece.newParas) {
      piece.kind = 'deletePara';
      continue;
    }
    piece.kind = piece.from === piece.to ? 'insert' : 'replace';
    const inside = (pos: number) => words.find((word) => pos > word.from && pos < word.to);
    const startWord = inside(piece.from);
    const endWord = piece.from === piece.to ? undefined : inside(piece.to);
    if (startWord) {
      const part = before.slice(startWord.from, piece.from); // the word part kept before the edit
      narrowing.starts.set(piece, {
        word: startWord,
        request: wantNarrow(startWord, part, piece.para, narrowing.requests),
      });
    }
    if (endWord) {
      const part = before.slice(piece.to, endWord.to); // the word part kept after the edit
      narrowing.ends.set(piece, {
        word: endWord,
        request: wantNarrow(endWord, part, piece.para, narrowing.requests),
      });
    }
  }
  return narrowing;
}

function resolveStart(piece: Piece, edge: EdgeNarrow, hitOnce: boolean[], before: string) {
  if (edge.request !== null && hitOnce[edge.request]) {
    piece.startRequest = edge.request;
    return;
  }
  piece.text = before.slice(edge.word.from, piece.from) + piece.text;
  piece.from = edge.word.from;
  if (piece.kind === 'insert' && piece.to < edge.word.to) {
    piece.text += before.slice(piece.to, edge.word.to);
    piece.to = edge.word.to;
    piece.kind = 'replace';
  }
}

function resolveEnd(piece: Piece, edge: EdgeNarrow, hitOnce: boolean[], before: string) {
  if (edge.request !== null && hitOnce[edge.request]) {
    piece.endRequest = edge.request;
    return;
  }
  piece.text += before.slice(piece.to, edge.word.to);
  piece.to = edge.word.to;
}

/** A unique hit keeps the narrow edge; otherwise the edit widens to the whole word. */
export function resolveNarrowing(
  pieces: Piece[],
  narrowing: Narrowing,
  hitOnce: boolean[],
  before: string,
) {
  for (const piece of pieces) {
    const start = narrowing.starts.get(piece);
    if (start) resolveStart(piece, start, hitOnce, before);
    const end = narrowing.ends.get(piece);
    if (end) resolveEnd(piece, end, hitOnce, before);
  }
}
