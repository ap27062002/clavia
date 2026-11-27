import { textHash } from '@/word/engine/apply/outcome/trace';
import { squash } from '@/word/engine/text/normalize';

import type { DocModel, GParagraph } from './model/readModel';
import type { SavedRun } from './requests/build';
import type { Where } from './requests/build';
import type { SavedRestore } from './types';

// The copy a restore writes back. Google gives no OOXML, so this is the clause's words and each
// run's text style: paragraph styles, images and the other side's suggestions cannot be kept,
// so a clause holding any of them gets no copy and no restore.

/** The clause's words and text style, or undefined when it holds what a copy cannot keep. */
export function savedRunsOf(region: GParagraph[]): SavedRun[] | undefined {
  const runs: SavedRun[] = [];
  const units = region.flatMap((paragraph, at) => (at < region.length - 1 ? [...paragraph.units, paragraph.mark] : paragraph.units));
  for (const unit of units) {
    if (unit.object || unit.ins.length || unit.del.length) return undefined;
    const style = unit.style ?? {};
    const last = runs[runs.length - 1];
    if (last && JSON.stringify(last.style) === JSON.stringify(style)) last.text += unit.ch;
    else runs.push({ text: unit.ch, style });
  }
  return runs;
}

/** The words now in [start, end) of one tab and segment, every suggestion read as accepted. */
export function wordsIn(model: DocModel, where: Where, start: number, end: number): string {
  let out = '';
  for (const paragraph of model.paragraphs) {
    if (paragraph.tabId !== where.tabId || paragraph.segmentId !== where.segmentId) continue;
    for (const unit of [...paragraph.units, paragraph.mark]) {
      if (unit.at >= start && unit.at < end && !unit.object && !unit.del.length) out += unit.ch;
    }
  }
  return out;
}

/** Whether [start, end) holds a suggestion or anything a restore would write over unseen. */
export function holdsSuggestions(model: DocModel, where: Where, start: number, end: number): boolean {
  return model.paragraphs.some(
    (paragraph) =>
      paragraph.tabId === where.tabId &&
      paragraph.segmentId === where.segmentId &&
      [...paragraph.units, paragraph.mark].some(
        (unit) => unit.at >= start && unit.at < end && (unit.ins.length > 0 || unit.del.length > 0 || unit.object),
      ),
  );
}

export const wordsHash = (text: string) => textHash(squash(text));

/** The copy an apply keeps, when its flag is on and the clause can be copied. */
export function makeRestore(args: {
  region: GParagraph[];
  inserted: number;
  deleted: number;
  expectedAfter: string;
}): SavedRestore | undefined {
  const runs = savedRunsOf(args.region);
  if (!runs) return undefined;
  const start = args.region[0].start;
  const rawLength = runs.reduce((sum, run) => sum + run.text.length, 0);
  return {
    start,
    end: start + rawLength + args.inserted - args.deleted,
    afterHash: wordsHash(args.expectedAfter),
    runs,
  };
}
