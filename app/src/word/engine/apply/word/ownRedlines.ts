/// <reference types="office-js" />
import type { ApplyTrace } from '../outcome/trace';
import { type TrackMode, whoAmI } from './authorProbe';

export interface OwnRedlinesArgs {
  context: Word.RequestContext;
  region: Word.Paragraph[];
  /** The reader's Track Changes setting, which the author probe switches and puts back. */
  userTrackMode: TrackMode;
  trace: ApplyTrace;
}

/**
 * Whether the clause already carries this user's own tracked changes: an apply clicked again, where
 * "Apply with comment" adds only the comment. Reads the changes and accepts none: the other side's
 * changes stay as they are (LB-889), so Undo can put the clause back exactly.
 */
export async function hasOwnRedlines(args: OwnRedlinesArgs): Promise<boolean> {
  try {
    const lists = args.region.map((paragraph) => {
      const changes = paragraph.getTrackedChanges();
      changes.load('items/type,items/author');
      return changes;
    });
    await args.context.sync();
    const authors = lists.flatMap((changes) =>
      changes.items.filter((change) => /^(added|deleted)$/i.test(String(change.type))).map((change) => change.author),
    );
    if (!authors.length) return false;
    const me = await whoAmI(args.context, args.region[0], args.userTrackMode);
    return Boolean(me) && authors.includes(me!);
  } catch (error) {
    args.trace.add('ownRedlinesErr', String(error instanceof Error ? error.message : error).slice(0, 60));
    return false;
  }
}
