// What the fake Word hands over for Office.context.document.getFileAsync: not a real .docx, but a
// small JSON "file" of its paragraphs (as Word shows them, deleted words included) and comments,
// which the Word test page's fake Clavia (../fakeClavia.ts) reads back. Enough to run the add-in's
// live sync (src/word/live) end to end without Word or the platform.

import type { FakeDocument } from './document';

export interface FakeFile {
  fakeDocx: 1;
  paragraphs: string[];
  comments: {
    id: string;
    author: string;
    text: string;
    quote: string;
    resolved: boolean;
    replies: { author: string; text: string }[];
  }[];
}

export function fakeFileOf(doc: FakeDocument): FakeFile {
  return {
    fakeDocx: 1,
    paragraphs: doc.paragraphMarks().map((mark) => {
      const where = doc.paragraphAt(mark);
      return doc.displayText(where.start, where.mark);
    }),
    comments: doc.comments.map((c) => ({
      id: c.id,
      author: c.authorName,
      text: c.content,
      quote: doc.displayText(c.span.start, c.span.end),
      resolved: c.resolved,
      replies: c.replies.map((r) => ({ author: r.authorName, text: r.content })),
    })),
  };
}

export function fakeFileBytes(doc: FakeDocument): Uint8Array {
  return new TextEncoder().encode(JSON.stringify(fakeFileOf(doc)));
}

/** The fake file back from the base64 the add-in sent, or null when it is not one. */
export function readFakeFile(base64: string): FakeFile | null {
  try {
    const bin = atob(base64);
    const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
    const file = JSON.parse(new TextDecoder().decode(bytes)) as FakeFile;
    return file && file.fakeDocx === 1 && Array.isArray(file.paragraphs) ? file : null;
  } catch {
    return null;
  }
}
