/// <reference types="office-js" />
import type { ApplyTrace } from '../outcome/trace';
import { type ClausePlan, collapse, isAgreedChange } from '../plan/agreed';
import { type TrackMode, whoAmI } from './authorProbe';

export interface AcceptArgs {
  context: Word.RequestContext;
  region: Word.Paragraph[];
  plan: ClausePlan;
  /** The reader's Track Changes setting, which the author probe switches and puts back. */
  userTrackMode: TrackMode;
  /** Where each region paragraph starts in BEFORE, and its clean length. */
  starts: number[];
  lengths: number[];
  trace: ApplyTrace;
}

export interface AcceptResult {
  accepted: number;
  /** The clause already carries this user's own tracked changes. */
  ownRedlines: boolean;
}

interface Found {
  para: number;
  change: Word.TrackedChange;
}

async function listChanges(
  context: Word.RequestContext,
  region: Word.Paragraph[],
): Promise<Found[]> {
  const lists = region.map((paragraph) => {
    const changes = paragraph.getTrackedChanges();
    changes.load('items/type,items/text,items/author');
    return changes;
  });
  await context.sync();
  return lists.flatMap((changes, para) =>
    changes.items
      .filter((change) => /^(added|deleted)$/i.test(String(change.type)))
      .map((change) => ({ para, change })),
  );
}

async function acceptFound(args: AcceptArgs, found: Found[], me: string): Promise<number> {
  const { context, region, plan, starts, lengths } = args;
  const prefixes = found.map(({ para, change }) =>
    region[para]
      .getRange('Start')
      .expandTo(change.getRange().getRange('Start'))
      .getReviewedText('Current'),
  );
  await context.sync();
  let accepted = 0;
  found.forEach(({ para, change }, at) => {
    if (change.author === me) return;
    const facts = {
      isInsertion: /^added$/i.test(String(change.type)),
      text: collapse(change.text).trim(),
      prefix: collapse(prefixes[at].value),
      paraStart: starts[para],
      paraLength: lengths[para],
    };
    if (!isAgreedChange(facts, plan)) return;
    change.accept();
    accepted++;
  });
  if (accepted) await context.sync();
  return accepted;
}

/**
 * STEP 8b: counterparty changes inside the clause that the proposal keeps exactly are accepted,
 * so they turn black. Never this user's own redlines, formatting changes, or anything outside.
 */
export async function acceptAgreed(args: AcceptArgs): Promise<AcceptResult> {
  const result: AcceptResult = { accepted: 0, ownRedlines: false };
  try {
    const found = await listChanges(args.context, args.region);
    if (!found.length) return result;
    const me = await whoAmI(args.context, args.region[0], args.userTrackMode);
    result.ownRedlines = Boolean(me) && found.some(({ change }) => change.author === me);
    // nothing left to write AND the clause carries YOUR redlines = a re-click on an applied clause:
    // every remaining counterparty change would look agreed, including ones your redline answers
    if (me && !args.plan.ops.length && result.ownRedlines) {
      args.trace.add('accept', 'skipped-reclick');
      return result;
    }
    if (me) result.accepted = await acceptFound(args, found, me);
  } catch (error) {
    args.trace.add(
      'acceptErr',
      String(error instanceof Error ? error.message : error).slice(0, 60),
    );
  }
  if (result.accepted) args.trace.add('accepted', result.accepted);
  return result;
}
