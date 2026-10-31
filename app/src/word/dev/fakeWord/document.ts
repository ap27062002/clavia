// The fake Word document behind the dev test page (/word/dev) and the tests in ../__tests__.
//
// The text is one list of characters. A '\r' character ends a paragraph, and the list always ends
// with one. Each character can carry a tracked insertion and a tracked deletion, each with its
// author. Comments and the selection hold a start and an end in that list. Every start and end
// that is still in use is kept up to date when characters are added or removed, the way Word keeps
// a range current while the document changes under it.

export interface Revision {
  id: number;
  author: string;
  date: Date;
}

export interface Char {
  ch: string;
  ins?: Revision;
  del?: Revision;
  /** On a '\r' only: the paragraph's style name, e.g. 'Normal' or 'Heading 1'. */
  style?: string;
}

/** A start and an end in the character list. `end` is not part of it. */
export interface Span {
  start: number;
  end: number;
}

export interface CommentReply {
  id: string;
  content: string;
  authorName: string;
  creationDate: Date;
}

export interface CommentData {
  id: string;
  content: string;
  authorName: string;
  creationDate: Date;
  resolved: boolean;
  span: Span;
  replies: CommentReply[];
}

export type TrackMode = 'Off' | 'TrackAll' | 'TrackMineOnly';

/** One tracked change as Word lists it: a run of characters with the same revision. */
export interface ChangeGroup {
  kind: 'ins' | 'del';
  revision: Revision;
  start: number;
  end: number;
  first: Char;
}

export interface StartRun {
  text: string;
  ins?: { author: string; date: Date };
  del?: { author: string; date: Date };
}

export interface StartParagraph {
  style?: string;
  runs: (string | StartRun)[];
}

export interface StartComment {
  /** The comment is anchored to the first place this text appears. */
  anchor: string;
  content: string;
  authorName: string;
  date: Date;
}

export interface StartDocument {
  paragraphs: StartParagraph[];
  comments?: StartComment[];
  /** The name Word stamps on this reader's own changes and comments. */
  author: string;
  url: string;
  title?: string;
}

export class FakeWordError extends Error {
  code: string;
  debugInfo: { code: string; message: string; errorLocation?: string };

  constructor(code: string, message: string, location?: string) {
    super(message);
    this.name = 'RichApi.Error';
    this.code = code;
    this.debugInfo = { code, message, errorLocation: location };
  }
}

export function notSupported(api: string): never {
  throw new FakeWordError('NotImplemented', `FakeWord: ${api} is not supported`, api);
}

const isSpace = (ch: string) => ch === ' ' || ch === '\t' || ch === ' ';

export class FakeDocument {
  chars: Char[] = [];
  comments: CommentData[] = [];
  selection: Span = { start: 0, end: 0 };
  trackingMode: TrackMode = 'Off';
  author: string;
  url: string;
  title: string;
  /** Goes up by one on every change, so a page can tell it must draw again. */
  version = 0;

  private spans = new Set<Span>();
  private listeners = new Set<() => void>();
  private selectionListeners = new Set<() => void>();
  private nextRevision = 1;
  private nextComment = 1;
  private paragraphIds = new WeakMap<Char, string>();
  private nextParagraphId = 1;

  constructor(start: StartDocument) {
    this.author = start.author;
    this.url = start.url;
    this.title = start.title ?? '';
    for (const paragraph of start.paragraphs) {
      for (const run of paragraph.runs) {
        const part = typeof run === 'string' ? { text: run } : run;
        const ins = part.ins ? this.newRevision(part.ins.author, part.ins.date) : undefined;
        const del = part.del ? this.newRevision(part.del.author, part.del.date) : undefined;
        for (const ch of part.text) this.chars.push({ ch, ins, del });
      }
      this.chars.push({ ch: '\r', style: paragraph.style ?? 'Normal' });
    }
    if (!this.chars.length) this.chars.push({ ch: '\r', style: 'Normal' });
    this.spans.add(this.selection);
    for (const comment of start.comments ?? []) {
      const at = this.displayText(0, this.chars.length).indexOf(comment.anchor);
      if (at < 0) throw new Error(`FakeWord: comment anchor "${comment.anchor}" is not in the document`);
      const added = this.addComment(
        { start: at, end: at + comment.anchor.length },
        comment.content,
        comment.authorName,
      );
      added.creationDate = comment.date;
    }
  }

  // ---- listening ---------------------------------------------------------------------------

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  onSelectionChange(listener: () => void) {
    this.selectionListeners.add(listener);
    return () => {
      this.selectionListeners.delete(listener);
    };
  }

  changed() {
    this.version++;
    for (const listener of this.listeners) listener();
  }

  // ---- positions that follow the text ------------------------------------------------------

  /** Keeps this span current from now on, until `forget` is called with it. */
  keep(span: Span): Span {
    this.spans.add(span);
    return span;
  }

  forget(span: Span) {
    if (span !== this.selection) this.spans.delete(span);
  }

  private shiftForInsert(at: number, count: number) {
    for (const span of this.spans) {
      const grows = span.end > at || (span.end === at && span.start < at);
      if (span.start > at) span.start += count;
      if (grows) span.end += count;
    }
  }

  private shiftForRemove(at: number, count: number) {
    const move = (value: number) => (value <= at ? value : value >= at + count ? value - count : at);
    for (const span of this.spans) {
      span.start = move(span.start);
      span.end = move(span.end);
    }
  }

  // ---- paragraphs --------------------------------------------------------------------------

  get length() {
    return this.chars.length;
  }

  paragraphMarks(): Char[] {
    return this.chars.filter((char) => char.ch === '\r');
  }

  /** Where a paragraph starts and where its '\r' sits; throws when the paragraph is gone. */
  paragraphAt(mark: Char): { start: number; mark: number } {
    const at = this.chars.indexOf(mark);
    if (at < 0) throw new FakeWordError('ItemNotFound', 'This paragraph is no longer in the document.');
    let start = at;
    while (start > 0 && this.chars[start - 1].ch !== '\r') start--;
    return { start, mark: at };
  }

  /** The paragraph that holds this position. */
  markAt(position: number): Char {
    let at = Math.min(Math.max(position, 0), this.chars.length - 1);
    while (this.chars[at].ch !== '\r') at++;
    return this.chars[at];
  }

  /** Every paragraph a span touches; an empty span gives the paragraph it sits in. */
  marksIn(span: Span): Char[] {
    if (span.start >= span.end) return [this.markAt(span.start)];
    const marks: Char[] = [];
    let seen = false;
    for (let at = span.start; at < this.chars.length; at++) {
      const char = this.chars[at];
      if (char.ch === '\r') {
        marks.push(char);
        seen = true;
        if (at >= span.end - 1) break;
      } else if (at >= span.end && seen) break;
    }
    return marks;
  }

  paragraphId(mark: Char): string {
    let id = this.paragraphIds.get(mark);
    if (!id) {
      id = `{FAKE-PARA-${String(this.nextParagraphId++).padStart(4, '0')}}`;
      this.paragraphIds.set(mark, id);
    }
    return id;
  }

  // ---- reading text ------------------------------------------------------------------------

  /** Everything shown, struck-through text too. */
  displayText(start: number, end: number): string {
    return this.textOf(start, end, () => true);
  }

  /** The text with every pending change taken. */
  currentText(start: number, end: number): string {
    return this.textOf(start, end, (char) => !char.del);
  }

  /** The text with every pending change refused. */
  originalText(start: number, end: number): string {
    return this.textOf(start, end, (char) => !char.ins);
  }

  private textOf(start: number, end: number, keep: (char: Char) => boolean): string {
    let text = '';
    for (let at = Math.max(0, start); at < Math.min(end, this.chars.length); at++) {
      if (keep(this.chars[at])) text += this.chars[at].ch;
    }
    return text;
  }

  // ---- changing text -----------------------------------------------------------------------

  newRevision(author: string, date = new Date()): Revision {
    return { id: this.nextRevision++, author, date };
  }

  get isTracking() {
    return this.trackingMode !== 'Off';
  }

  /**
   * Puts characters in at a position and answers the span they take. Tracked when `by` names an
   * author. A position after the last '\r' goes in front of it: nothing comes after it.
   */
  insertChars(position: number, chars: Char[], by?: string): Span {
    const at = Math.min(Math.max(position, 0), this.chars.length - 1);
    if (!chars.length) return { start: at, end: at };
    const style = this.markAt(at).style ?? 'Normal';
    const revision = by ? this.newRevision(by) : undefined;
    const placed = chars.map((char) => ({
      ...char,
      ins: char.ins ?? revision,
      style: char.ch === '\r' ? (char.style ?? style) : undefined,
    }));
    this.chars.splice(at, 0, ...placed);
    this.shiftForInsert(at, placed.length);
    return { start: at, end: at + placed.length };
  }

  insertText(position: number, text: string, by?: string, style?: string): Span {
    const chars = [...text.replace(/\r\n|\n/g, '\r')].map((ch) => ({ ch, style }));
    return this.insertChars(position, chars, by);
  }

  /** Takes characters out for good. The last '\r' always stays. */
  removeChars(start: number, end: number) {
    const last = Math.min(end, this.chars.length - 1);
    if (last <= start) return;
    this.chars.splice(start, last - start);
    this.shiftForRemove(start, last - start);
  }

  /**
   * Deletes a span. Tracked, it marks the characters as deleted by `by`, except `by`'s own pending
   * insertions, which simply go (as in Word). Untracked, the characters go.
   */
  deleteChars(start: number, end: number, by?: string) {
    if (!by) {
      this.removeChars(start, end);
      return;
    }
    const revision = this.newRevision(by);
    for (let at = Math.min(end, this.chars.length - 1) - 1; at >= start; at--) {
      const char = this.chars[at];
      if (char.ins && char.ins.author === by && !char.del) this.removeChars(at, at + 1);
      else if (!char.del) char.del = revision;
    }
  }

  /** Who a write made now is tracked as: this reader when Track Changes is on, else nobody. */
  writer(): string | undefined {
    return this.isTracking ? this.author : undefined;
  }

  /** Swaps a span for new text the way Word's insertText 'Replace' does. */
  replaceText(span: Span, text: string, by = this.writer()): Span {
    return this.replaceChars(span, [...text.replace(/\r\n|\n/g, '\r')].map((ch) => ({ ch })), by);
  }

  replaceChars(span: Span, chars: Char[], by = this.writer()): Span {
    const kept = this.keep({ ...span });
    this.deleteChars(kept.start, kept.end, by);
    const at = by ? kept.end : kept.start;
    this.forget(kept);
    return this.insertChars(at, chars, by);
  }

  // ---- tracked changes ---------------------------------------------------------------------

  /** Every pending change, in reading order. A change never runs past the end of a paragraph. */
  changes(): ChangeGroup[] {
    const found: ChangeGroup[] = [];
    for (const kind of ['ins', 'del'] as const) {
      let current: ChangeGroup | undefined;
      this.chars.forEach((char, at) => {
        const revision = char[kind];
        const continues =
          current && revision && revision.id === current.revision.id && current.end === at &&
          this.chars[at - 1].ch !== '\r';
        if (continues && current) current.end = at + 1;
        else if (revision) {
          current = { kind, revision, start: at, end: at + 1, first: char };
          found.push(current);
        } else current = undefined;
      });
    }
    return found.sort((left, right) => left.start - right.start || (left.kind === 'ins' ? -1 : 1));
  }

  changesIn(span: Span): ChangeGroup[] {
    return this.changes().filter((change) => overlaps(change, span));
  }

  /** The change that starts at `first`, as it is now; undefined once it is accepted or rejected. */
  liveChange(kind: 'ins' | 'del', revisionId: number, first: Char): ChangeGroup | undefined {
    const start = this.chars.indexOf(first);
    if (start < 0 || first[kind]?.id !== revisionId) return undefined;
    let end = start + 1;
    while (
      end < this.chars.length &&
      this.chars[end][kind]?.id === revisionId &&
      this.chars[end - 1].ch !== '\r'
    ) {
      end++;
    }
    return { kind, revision: first[kind]!, start, end, first };
  }

  /** Accepting an insertion keeps its text; accepting a deletion takes the text out. */
  acceptChange(change: ChangeGroup) {
    if (change.kind === 'ins') {
      for (let at = change.start; at < change.end; at++) {
        if (this.chars[at].ins?.id === change.revision.id) delete this.chars[at].ins;
      }
    } else this.removeChars(change.start, change.end);
  }

  /** Rejecting an insertion takes its text out; rejecting a deletion keeps the text. */
  rejectChange(change: ChangeGroup) {
    if (change.kind === 'ins') this.removeChars(change.start, change.end);
    else {
      for (let at = change.start; at < change.end; at++) {
        if (this.chars[at].del?.id === change.revision.id) delete this.chars[at].del;
      }
    }
  }

  // ---- comments ----------------------------------------------------------------------------

  addComment(span: Span, content: string, authorName = this.author): CommentData {
    const comment: CommentData = {
      id: `{FAKE-COMMENT-${this.nextComment++}}`,
      content,
      authorName,
      creationDate: new Date(),
      resolved: false,
      span: this.keep({ ...span }),
      replies: [],
    };
    this.comments.push(comment);
    return comment;
  }

  deleteComment(comment: CommentData) {
    this.comments = this.comments.filter((entry) => entry !== comment);
    this.forget(comment.span);
  }

  commentsIn(span: Span): CommentData[] {
    return this.comments.filter((comment) => touches(comment.span, span));
  }

  // ---- selection ---------------------------------------------------------------------------

  setSelection(span: Span) {
    const end = Math.min(Math.max(span.end, span.start), this.chars.length - 1);
    this.selection.start = Math.min(Math.max(span.start, 0), end);
    this.selection.end = end;
    this.changed();
    // Word tells the add-in after the fact, never inside the call that moved the selection
    setTimeout(() => {
      for (const listener of this.selectionListeners) listener();
    }, 0);
  }

  // ---- words and searching -----------------------------------------------------------------

  /** Word's getTextRanges: pieces of each paragraph, each ending after one of `marks`. */
  textPieces(span: Span, marks: string[], trimSpacing: boolean): Span[] {
    const pieces: Span[] = [];
    let start = span.start;
    const close = (end: number) => {
      let from = start;
      let to = end;
      if (trimSpacing) {
        while (from < to && isSpace(this.chars[from].ch)) from++;
        while (to > from && isSpace(this.chars[to - 1].ch)) to--;
      }
      if (to > from) pieces.push({ start: from, end: to });
    };
    for (let at = span.start; at < Math.min(span.end, this.chars.length); at++) {
      const ch = this.chars[at].ch;
      if (ch === '\r') {
        close(at);
        start = at + 1;
      } else if (marks.includes(ch)) {
        close(at + 1);
        start = at + 1;
      }
    }
    if (start < span.end) close(Math.min(span.end, this.chars.length));
    return pieces;
  }

  /** Word's search inside a span: one paragraph at a time, over the text as shown. */
  search(span: Span, needle: string, options: SearchOptions): Span[] {
    const pattern = searchPattern(needle, options);
    const found: Span[] = [];
    for (const mark of this.marksIn(span)) {
      const paragraph = this.paragraphAt(mark);
      const from = Math.max(paragraph.start, span.start);
      const to = Math.min(paragraph.mark, span.end);
      if (to <= from) continue;
      const text = this.displayText(from, to);
      for (const match of text.matchAll(pattern)) {
        if (!match[0].length) continue;
        found.push({ start: from + match.index, end: from + match.index + match[0].length });
      }
    }
    return found;
  }
}

export interface SearchOptions {
  matchCase?: boolean;
  ignoreSpace?: boolean;
  ignorePunct?: boolean;
  matchWholeWord?: boolean;
  matchPrefix?: boolean;
  matchSuffix?: boolean;
  matchWildcards?: boolean;
}

// Word's own limit; a longer needle is refused, as Word refuses it
const SEARCH_LIMIT = 255;

function searchPattern(needle: string, options: SearchOptions): RegExp {
  if (needle.length > SEARCH_LIMIT) {
    throw new FakeWordError('SearchStringInvalidOrTooLong', 'The search string is too long.');
  }
  if (!needle) throw new FakeWordError('InvalidArgument', 'The search string is empty.');
  if (options.matchWildcards) notSupported('search with matchWildcards');
  if (options.ignorePunct) notSupported('search with ignorePunct');
  if (needle.includes('^')) notSupported(`search for a Word special code (^) in "${needle}"`);
  const escape = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  let source = options.ignoreSpace
    ? [...needle].filter((ch) => !/\s/.test(ch)).map(escape).join('\\s*')
    : escape(needle);
  if (options.matchWholeWord || options.matchPrefix) source = `(?<![\\p{L}\\p{N}])${source}`;
  if (options.matchWholeWord || options.matchSuffix) source = `${source}(?![\\p{L}\\p{N}])`;
  return new RegExp(source, options.matchCase ? 'gu' : 'giu');
}

export function overlaps(left: Span, right: Span): boolean {
  if (right.start === right.end) return left.start <= right.start && right.start < left.end;
  return left.start < right.end && left.end > right.start;
}

/** Overlap, or an empty span sitting inside or at an edge of the other. */
export function touches(left: Span, right: Span): boolean {
  if (left.start === left.end) return left.start >= right.start && left.start <= right.end;
  if (right.start === right.end) return right.start >= left.start && right.start <= left.end;
  return left.start < right.end && left.end > right.start;
}

/** Word's LocationRelation of `left` to `right`. */
export function compareSpans(left: Span, right: Span): string {
  if (left.start === right.start && left.end === right.end) return 'Equal';
  if (left.start <= right.start && left.end >= right.end) {
    if (left.start === right.start) return 'ContainsStart';
    return left.end === right.end ? 'ContainsEnd' : 'Contains';
  }
  if (right.start <= left.start && right.end >= left.end) {
    if (left.start === right.start) return 'InsideStart';
    return left.end === right.end ? 'InsideEnd' : 'Inside';
  }
  if (left.end <= right.start) return left.end === right.start ? 'AdjacentBefore' : 'Before';
  if (left.start >= right.end) return left.start === right.end ? 'AdjacentAfter' : 'After';
  return left.start < right.start ? 'OverlapsBefore' : 'OverlapsAfter';
}
