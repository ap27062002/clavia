import { oneLine } from '../../text/normalize';
import type { DocParagraph } from '../types';

// List markers the agent types but Word numbers itself: (a) a) (iv) iv. 1. (2) 3) 1.1 1.1. and
// bullets; never a bare "30 days".
const MARKER_RE =
  /^((?:\(?[a-zA-Z]{1,3}\)|\(?\d{1,3}[.)]|\d{1,3}(?:\.\d{1,3})+\.?|\(?[ivxlcIVXLC]{1,6}[.)]|[•●▪◦·*\-–—])\s+)(?=\S)/;

export interface ClauseLines {
  origLines: string[];
  updLines: string[];
  droppedMarkers: string[];
  /** How many glued words were split back into the two the document has [P16]. */
  unfused: number;
}

interface LinesArgs {
  originalText: string;
  updatedText: string;
  paragraphs: DocParagraph[];
}

function splitLines(text: string): string[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * The clause's lines with markers the document lacks dropped from both sides, so they are never
 * typed: '(a) may retain...' against a document 'may retain...' becomes 'may retain...'.
 */
export function prepareLines({ originalText, updatedText, paragraphs }: LinesArgs): ClauseLines {
  const markerInDoc = (marker: string) => {
    const wanted = oneLine(marker).toLowerCase();
    return paragraphs.some(
      (paragraph) =>
        paragraph.current.toLowerCase().startsWith(wanted) ||
        paragraph.display.toLowerCase().startsWith(wanted),
    );
  };
  const dropped = new Set<string>();
  const origLines = splitLines(originalText).map((line) => {
    const match = MARKER_RE.exec(line);
    if (match && !markerInDoc(match[1])) {
      dropped.add(oneLine(match[1]));
      return line.slice(match[1].length).trim();
    }
    return line;
  });
  let updLines = (updatedText ? splitLines(updatedText) : []).map((line) => {
    const match = MARKER_RE.exec(line);
    return match && dropped.has(oneLine(match[1])) ? line.slice(match[1].length).trim() : line;
  });
  const fused = findFusedWords(origLines, paragraphs);
  if (fused.size) {
    const fix = (line: string) =>
      line
        .split(/(\s+)/)
        .map((part) => fused.get(part) ?? part)
        .join('');
    for (let index = 0; index < origLines.length; index++) origLines[index] = fix(origLines[index]);
    updLines = updLines.map(fix);
  }
  return { origLines, updLines, droppedMarkers: [...dropped], unfused: fused.size };
}

/**
 * [P16] The analysis can glue a heading to its body ('ASSIGNMENTThis') where Word keeps two
 * paragraphs. A word absent from the document whose two halves sit side by side in it is split.
 */
function findFusedWords(origLines: string[], paragraphs: DocParagraph[]): Map<string, string> {
  // [P16b] empty paragraphs (heading, blank line, body) must not break the adjacency test
  const current = paragraphs.map((paragraph) => paragraph.current).filter(Boolean);
  const display = paragraphs.map((paragraph) => paragraph.display).filter(Boolean);
  const docRaw = `${current.join(' ')} ${display.join(' ')}`;
  const docWords = new Set(docRaw.split(/\s+/).filter(Boolean));
  const fused = new Map<string, string>();
  for (const word of origLines.join(' ').split(/\s+/)) {
    if (!word || word.length < 4 || docWords.has(word) || fused.has(word)) continue;
    for (let cut = 2; cut <= word.length - 2; cut++) {
      const head = word.slice(0, cut);
      const tail = word.slice(cut);
      if (docWords.has(head) && docWords.has(tail) && docRaw.includes(`${head} ${tail}`)) {
        fused.set(word, `${head} ${tail}`);
        break;
      }
    }
  }
  return fused;
}
