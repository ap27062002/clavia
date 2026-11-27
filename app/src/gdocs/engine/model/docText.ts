import { textHash } from '@/word/engine/apply/outcome/trace';

import { bodyParagraphs, type DocModel, type GParagraph } from './readModel';

/**
 * The whole document as the analysis reads it, every tab's body in order, one paragraph a line.
 * Read from a PREVIEW_SUGGESTIONS_ACCEPTED document this is Google's own "accepted" rendering, the
 * nearest Google has to Word's getReviewedText("Current"); from an inline one, the same computed.
 */
export function documentText(model: DocModel): string {
  return bodyParagraphs(model)
    .map((paragraph) => paragraph.current.text)
    .join('\n');
}

/** Each body paragraph's words now and the number Google draws before it, as the Word bridge lists them. */
export function paragraphList(model: DocModel): { text: string; list: string }[] {
  return bodyParagraphs(model).map((paragraph) => ({ text: paragraph.current.text, list: paragraph.list }));
}

/** The words one suggestion adds and strikes, as raw text, over these paragraphs. */
export function suggestionParts(paragraphs: GParagraph[], id: string): { ins: string; del: string } {
  let ins = '';
  let del = '';
  for (const paragraph of paragraphs) {
    for (const unit of [...paragraph.units, paragraph.mark]) {
      if (unit.ins.includes(id)) ins += unit.ch;
      if (unit.del.includes(id)) del += unit.ch;
    }
  }
  return { ins, del };
}

/** A suggestion as a hash of its words: tells "as written" from "someone wrote inside it" [C-05]. */
export function suggestionHash(paragraphs: GParagraph[], id: string): string {
  const parts = suggestionParts(paragraphs, id);
  return `${textHash(parts.ins)}/${textHash(parts.del)}`;
}

/** One pending change as the Word bridge's fallback reader lists it, plus Google's id and tab. */
export interface TrackedChange {
  kind: 'Added' | 'Deleted';
  author: string;
  date: string;
  text: string;
  id: string;
  tabId: string;
}

/**
 * Every pending suggestion of the body, a part for the words it adds and one for those it strikes.
 * Who made it and when come from Document.suggestions[] (headPost), which Google may not fill
 * (the spike's check 6): then they are '', and the analysis reads the change without a name.
 */
export function trackedChanges(model: DocModel): TrackedChange[] {
  const parts = new Map<string, TrackedChange>();
  const order: string[] = [];
  for (const paragraph of bodyParagraphs(model)) {
    for (const unit of [...paragraph.units, paragraph.mark]) {
      for (const [kind, ids] of [['Added', unit.ins], ['Deleted', unit.del]] as const) {
        for (const id of ids) {
          const key = `${id}\u0000${kind}`;
          let part = parts.get(key);
          if (!part) {
            const head = model.threads.get(id)?.headPost;
            part = { kind, author: head?.author?.displayName ?? '', date: head?.createTime ?? '', text: '', id, tabId: paragraph.tabId };
            parts.set(key, part);
            order.push(key);
          }
          part.text += unit.ch;
        }
      }
    }
  }
  return order.map((key) => parts.get(key) as TrackedChange).map((part) => ({ ...part, text: part.text.replace(/\n/g, ' ').trim() }));
}
