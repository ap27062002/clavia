import type { CopyContext, ParaState, ParaText, SavedCopy } from '../types';
import { countOf, normForAccept, sameBag, withoutAuthor } from './acceptText';

export interface ExpectedPara {
  i: number;
  after: ParaState | null;
  current?: string;
  original?: string;
}

/** The paragraphs a saved copy expects to find, each with its after-state when Accept got that far. */
export function expectedParas(copy: SavedCopy): ExpectedPara[] {
  if (copy.restore === 'block' && copy.block) {
    const { block } = copy;
    return Array.isArray(block.after)
      ? block.after.map((after, offset) => ({ i: block.first + offset, after }))
      : [];
  }
  return (copy.paras ?? []).map((para) => ({
    i: para.i,
    after: para.after,
    current: para.current,
    original: para.original,
  }));
}

/**
 * Whether a paragraph still reads as Accept left it. Without an after-state Accept stopped
 * part-way, and then accepting never changes the Current view nor rejecting the Original view.
 */
export function readsAsLeft(para: ParaText, expected: ExpectedPara, mode: string): boolean {
  const same = (left: unknown, right: unknown) => normForAccept(left) === normForAccept(right);
  const { after } = expected;
  if (after) {
    return (
      same(para.display, after.display) &&
      ((after.current ?? null) === null || same(para.current, after.current)) &&
      ((after.original ?? null) === null || same(para.original, after.original))
    );
  }
  return mode === 'reject'
    ? same(para.original, expected.original)
    : same(para.current, expected.current);
}

interface ShiftArgs {
  paras: ParaText[];
  expected: ExpectedPara[];
  mode: string;
  /** when given, a moved clause must have moved with its neighbours */
  ctx?: CopyContext | null;
}

function fitsAt({ paras, expected, mode, ctx }: ShiftArgs, shift: number): boolean {
  const fits = expected.every((item) => {
    const index = item.i + shift;
    return index >= 0 && index < paras.length && readsAsLeft(paras[index], item, mode);
  });
  if (!expected.length || !fits) return false;
  if (!shift || !ctx) return true;
  const same = (left: unknown, right: unknown) => normForAccept(left) === normForAccept(right);
  const beforeIndex = ctx.first + shift - 1;
  const afterIndex = ctx.last + shift + 1;
  if (
    (ctx.before ?? null) !== null &&
    (beforeIndex < 0 || !same(paras[beforeIndex].display, ctx.before))
  ) {
    return false;
  }
  return !(
    (ctx.after ?? null) !== null &&
    (afterIndex >= paras.length || !same(paras[afterIndex].display, ctx.after))
  );
}

/** How far the saved paragraphs moved (nearest first), or null when they no longer read as left. */
export function findShift(args: ShiftArgs): number | null {
  if (fitsAt(args, 0)) return 0;
  if (!args.expected.length) return null;
  const head = args.expected[0];
  const tries: number[] = [];
  args.paras.forEach((para, index) => {
    if (readsAsLeft(para, head, args.mode)) tries.push(index - head.i);
  });
  tries.sort((left, right) => Math.abs(left) - Math.abs(right));
  const found = tries.find((shift) => fitsAt(args, shift));
  return found === undefined ? null : found;
}

/** Empty paragraphs Word on the web added next to inserted OOXML, or null when they are not all found. */
export function extraEmptyParagraphs(
  texts: string[],
  range: { from: number; to: number },
  surplus: number,
  keepEmptyAt: number,
) {
  const extra: number[] = [];
  const last = Math.min(texts.length - 1, range.to + surplus);
  for (let index = Math.max(0, range.from); index <= last && extra.length < surplus; index++) {
    if (index !== keepEmptyAt && !normForAccept(texts[index])) extra.push(index);
  }
  return extra.length === surplus ? extra : null;
}

export interface RestoredRead {
  text: string;
  current: string;
  original: string;
  changes: string[];
  /** undefined when Word could not read them here */
  comments?: string[];
  listString?: string;
}

/** One restored paragraph against its saved copy: wording, change authors, comments, numbering. */
export function judgeRestored(read: RestoredRead, saved: SavedCopy['paras'][number]) {
  const same = (left: unknown, right: unknown) => normForAccept(left) === normForAccept(right);
  const out = { wording: true, author: true, issues: [] as string[], commentsChecked: false };
  if (
    !same(read.text, saved.display) ||
    !same(read.current, saved.current) ||
    !same(read.original, saved.original)
  ) {
    out.wording = false;
  }
  if (!sameBag(read.changes, saved.changes ?? [])) {
    if (sameBag(withoutAuthor(read.changes), withoutAuthor(saved.changes ?? []))) {
      out.author = false;
    } else out.issues.push('Word grouped its tracked changes differently (same wording)');
  }
  if (Array.isArray(saved.comments) && read.comments) {
    if (!sameBag(read.comments, saved.comments)) {
      const missing = saved.comments.length - read.comments.length;
      out.issues.push(
        read.comments.length < saved.comments.length
          ? `${countOf(missing, 'comment')} could not be brought back`
          : 'its comments differ from before',
      );
    }
    out.commentsChecked = true;
  }
  if (
    (saved.list ?? null) !== null &&
    read.listString !== undefined &&
    read.listString !== saved.list
  ) {
    out.issues.push(`its numbering changed ("${saved.list}" is now "${read.listString}")`);
  }
  return out;
}
