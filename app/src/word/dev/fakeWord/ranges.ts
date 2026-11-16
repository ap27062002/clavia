// The fake Word range objects: Range, Paragraph and Body. They share Word's range methods (read,
// search, insert, delete, select, compare) through one base class. See base.ts for how loading works.

import { ClientResult, emptyCollection, FakeCollection, type FakeContext, FakeNull, FakeObject } from './base';
import {
  type Char,
  compareSpans,
  FakeWordError,
  notSupported,
  type SearchOptions,
  type Span,
} from './document';
import { FakeComment, FakeFont, FakeTrackedChangeCollection } from './objects';
import { readOoxml, writeOoxml } from './ooxml';

export type Location = 'Whole' | 'Start' | 'End' | 'Before' | 'After' | 'Content' | 'Replace';

// the style names Word reports as built in; anything else reads as 'Other'
const BUILT_IN_STYLES: Record<string, string> = {
  Normal: 'Normal',
  Title: 'Title',
  Subtitle: 'Subtitle',
  'Heading 1': 'Heading1',
  'Heading 2': 'Heading2',
  'Heading 3': 'Heading3',
  'Heading 4': 'Heading4',
  'Heading 5': 'Heading5',
  'Heading 6': 'Heading6',
  'List Bullet': 'ListBullet',
  'List Number': 'ListNumber',
  'List Paragraph': 'ListParagraph',
};

const outlineLevelOf = (style: string) => {
  const heading = /^Heading (\d)$/.exec(style);
  return heading ? Number(heading[1]) : 10; // 10 is Word's "body text"
};

function insertLocation(location: unknown, allowed: Location[], where: string): Location {
  const value = String(location ?? '') as Location;
  if (!allowed.includes(value)) {
    throw new FakeWordError('InvalidArgument', `${where}: the location "${String(location)}" is not valid here.`);
  }
  return value;
}

/** Ranges, paragraphs and the body share most of Word's range methods. */
abstract class FakeRangeLike extends FakeObject {
  abstract _spanOf(): Span;

  /** Where getRange(location) points for this kind of object. */
  _locate(location: Location): Span {
    const span = this._spanOf();
    if (location === 'Start' || location === 'Before') return { start: span.start, end: span.start };
    if (location === 'End' || location === 'After') return { start: span.end, end: span.end };
    return { ...span };
  }

  /** Where insertText(location) writes. */
  _insertPoint(location: Location): number {
    const span = this._spanOf();
    return location === 'Start' || location === 'Before' ? span.start : span.end;
  }

  _range(span: Span) {
    return new FakeRange(this.context, this.context.span(span.start, span.end))._self;
  }

  override _scalars() {
    const doc = this._doc;
    const span = () => this._spanOf();
    const firstMark = () => doc.markAt(span().start);
    return {
      isNullObject: () => false,
      text: () => doc.displayText(span().start, span().end),
      style: () => firstMark().style ?? 'Normal',
      styleBuiltIn: () => BUILT_IN_STYLES[firstMark().style ?? 'Normal'] ?? 'Other',
    };
  }

  override _navs(): Record<string, () => FakeObject> {
    return {
      paragraphs: () => paragraphCollection(this.context, () => this._doc.marksIn(this._spanOf())),
      font: () => new FakeFont(this.context),
      parentBody: () => new FakeBody(this.context),
      parentBodyOrNullObject: () => new FakeBody(this.context),
      parentTableOrNullObject: () => new FakeNull(this.context, 'Table'),
      parentTableCellOrNullObject: () => new FakeNull(this.context, 'TableCell'),
      parentContentControlOrNullObject: () => new FakeNull(this.context, 'ContentControl'),
      inlinePictures: () => emptyCollection(this.context, 'InlinePictureCollection'),
      contentControls: () => emptyCollection(this.context, 'ContentControlCollection'),
      tables: () => emptyCollection(this.context, 'TableCollection'),
      fields: () => emptyCollection(this.context, 'FieldCollection'),
      footnotes: () => emptyCollection(this.context, 'NoteItemCollection'),
      endnotes: () => emptyCollection(this.context, 'NoteItemCollection'),
      lists: () => emptyCollection(this.context, 'ListCollection'),
    };
  }

  getRange(location: Location = 'Whole') {
    return this._range(this._locate(insertLocation(location, ['Whole', 'Start', 'End', 'Before', 'After', 'Content'], `${this._kind}.getRange`)));
  }

  getReviewedText(version: string = 'Current') {
    const span = this._spanOf();
    if (version !== 'Current' && version !== 'Original') {
      throw new FakeWordError('InvalidArgument', `getReviewedText: "${version}" is not Current or Original.`);
    }
    const text =
      version === 'Current'
        ? this._doc.currentText(span.start, span.end)
        : this._doc.originalText(span.start, span.end);
    return new ClientResult(this.context, text);
  }

  getTrackedChanges() {
    return new FakeTrackedChangeCollection(this.context, () => this._doc.changesIn(this._spanOf()))._self;
  }

  getComments() {
    return new FakeCollection(this.context, 'CommentCollection', () =>
      this._doc.commentsIn(this._spanOf()).map((comment) => new FakeComment(this.context, comment)),
    )._self;
  }

  insertComment(text: string) {
    const comment = this._doc.addComment(this._spanOf(), String(text));
    return new FakeComment(this.context, comment)._self;
  }

  getTextRanges(marks: string[], trimSpacing = true) {
    if (!Array.isArray(marks) || marks.some((mark) => typeof mark !== 'string' || mark.length !== 1)) {
      notSupported(`getTextRanges(${JSON.stringify(marks)}) (only single-character marks)`);
    }
    const pieces = this._doc.textPieces(this._spanOf(), marks, trimSpacing);
    return rangeCollection(this.context, pieces);
  }

  search(needle: string, options: SearchOptions = {}) {
    const found = this._doc.search(this._spanOf(), String(needle), options);
    return rangeCollection(this.context, found);
  }

  insertText(text: string, location: Location) {
    const where = insertLocation(location, ['Replace', 'Start', 'End', 'Before', 'After'], `${this._kind}.insertText`);
    const doc = this._doc;
    const written =
      where === 'Replace'
        ? doc.replaceText(this._replaceSpan(), String(text))
        : doc.insertText(this._insertPoint(where), String(text), doc.writer());
    return this._range(written);
  }

  /** The part insertText / insertOoxml 'Replace' writes over. */
  _replaceSpan(): Span {
    return this._spanOf();
  }

  insertParagraph(text: string, location: Location) {
    const where = insertLocation(location, ['Before', 'After', 'Start', 'End'], `${this._kind}.insertParagraph`);
    const doc = this._doc;
    const marks = doc.marksIn(this._spanOf());
    const anchor = where === 'Before' || where === 'Start' ? marks[0] : marks[marks.length - 1];
    const paragraph = doc.paragraphAt(anchor);
    const style = anchor.style;
    // As Word on the web does (LB-895): with Track Changes on, only the new paragraph MARK is
    // tracked; the words insertParagraph writes go in as plain text. insertText tracks them.
    const words = String(text);
    let firstChar: number;
    if (where === 'Before' || where === 'Start') {
      firstChar = doc.insertText(paragraph.start, '\r', doc.writer(), style).start;
      if (words) doc.insertText(firstChar, words, undefined, style);
    } else {
      // As Word on the web does, anywhere in the document (probed in Script Lab, 16 Nov): the new
      // mark is the paragraph's OWN, shown as inserted ("Added" with no text, listed on it), and the
      // new paragraph keeps the paragraph's old mark; the paragraph keeps its handle. A paragraph
      // that ends in an insertion of the same author takes the new mark into that insertion, as
      // Word joins them: a second paragraph added after an added one lists no bare mark of its own.
      const at = doc.insertText(paragraph.mark, '\r', doc.writer(), style).start;
      const inserted = doc.chars[at]!;
      const own = doc.chars[at + 1]!;
      doc.chars[at] = own;
      doc.chars[at + 1] = inserted;
      const before = doc.chars[at - 1];
      const joins = before && before.ch !== '\r' && before.ins && !before.del && before.ins.author === inserted.ins?.author;
      [own.ins, inserted.ins] = [joins ? before.ins : inserted.ins, own.ins];
      firstChar = at + 1;
      if (words) doc.insertText(firstChar, words, undefined, style);
    }
    return new FakeParagraph(this.context, doc.markAt(firstChar))._self;
  }

  insertOoxml(ooxml: string, location: Location) {
    const where = insertLocation(location, ['Replace', 'Start', 'End', 'Before', 'After'], `${this._kind}.insertOoxml`);
    const doc = this._doc;
    const chars = readOoxml(doc, String(ooxml));
    const written =
      where === 'Replace'
        ? doc.replaceChars(this._replaceSpan(), chars)
        : doc.insertChars(this._insertPoint(where), chars, doc.writer());
    return this._range(written);
  }

  getOoxml() {
    return new ClientResult(this.context, writeOoxml(this._doc, this._spanOf()));
  }

  getHtml() {
    return notSupported(`${this._kind}.getHtml`);
  }

  delete() {
    const span = this._spanOf();
    this._doc.deleteChars(span.start, span.end, this._doc.writer());
  }

  select(mode?: string) {
    const span = this._spanOf();
    if (mode === 'Start') this._doc.setSelection({ start: span.start, end: span.start });
    else if (mode === 'End') this._doc.setSelection({ start: span.end, end: span.end });
    else this._doc.setSelection(span);
  }

  getBookmarks() {
    return new ClientResult<string[]>(this.context, []);
  }

  expandTo(other: { _spanOf: () => Span }) {
    const left = this._spanOf();
    const right = other._spanOf();
    return this._range({ start: Math.min(left.start, right.start), end: Math.max(left.end, right.end) });
  }

  _overlap(other: { _spanOf: () => Span }): Span | undefined {
    const left = this._spanOf();
    const right = other._spanOf();
    const start = Math.max(left.start, right.start);
    const end = Math.min(left.end, right.end);
    return start <= end ? { start, end } : undefined;
  }

  intersectWith(other: { _spanOf: () => Span }) {
    const overlap = this._overlap(other);
    if (!overlap) throw new FakeWordError('ItemNotFound', 'The ranges do not overlap.');
    return this._range(overlap);
  }

  intersectWithOrNullObject(other: { _spanOf: () => Span }) {
    const overlap = this._overlap(other);
    return overlap ? this._range(overlap) : new FakeNull(this.context, 'Range')._self;
  }

  compareLocationWith(other: { _spanOf: () => Span }) {
    return new ClientResult(this.context, compareSpans(this._spanOf(), other._spanOf()));
  }
}

export class FakeRange extends FakeRangeLike {
  _span: Span;
  /** A paragraph's 'Whole' range: Word on the web lists none of its tracked changes (LB-895). */
  _listsNoChanges = false;

  constructor(context: FakeContext, span: Span) {
    super(context, 'Range');
    this._span = span;
  }

  override getTrackedChanges() {
    if (!this._listsNoChanges) return super.getTrackedChanges();
    return new FakeTrackedChangeCollection(this.context, () => [])._self;
  }

  _spanOf(): Span {
    return this._span;
  }

  override _scalars() {
    const span = this._span;
    return {
      ...super._scalars(),
      isEmpty: () => span.start === span.end,
      hyperlink: () => '',
    };
  }
}

export class FakeParagraph extends FakeRangeLike {
  _mark: Char;

  constructor(context: FakeContext, mark: Char) {
    super(context, 'Paragraph');
    this._mark = mark;
  }

  /** The paragraph without its '\r'. */
  _spanOf(): Span {
    const where = this._doc.paragraphAt(this._mark);
    return { start: where.start, end: where.mark };
  }

  override _locate(location: Location): Span {
    const span = this._spanOf();
    // Whole keeps the paragraph mark, Content leaves it out; End is after the mark
    if (location === 'Whole') return { start: span.start, end: span.end + 1 };
    if (location === 'End' || location === 'After') return { start: span.end + 1, end: span.end + 1 };
    return super._locate(location);
  }

  override delete() {
    const span = this._locate('Whole');
    this._doc.deleteChars(span.start, span.end, this._doc.writer());
  }

  // As Word on the web does (LB-895, probed in Script Lab): paragraph.getTrackedChanges() lists the
  // paragraph's changes, its own mark included (a paragraph added after it marks that as inserted),
  // but paragraph.getRange('Whole').getTrackedChanges() lists none
  override getTrackedChanges() {
    return new FakeTrackedChangeCollection(this.context, () => this._doc.changesIn(this._locate('Whole')))._self;
  }

  override getRange(location: Location = 'Whole') {
    const range = super.getRange(location);
    if (location === 'Whole') (range as unknown as FakeRange)._listsNoChanges = true;
    return range;
  }

  override _scalars() {
    const doc = this._doc;
    const style = () => this._mark.style ?? 'Normal';
    return {
      ...super._scalars(),
      // a real paragraph answers false, as Word's does: getNextOrNullObject reads it (NEW 3)
      isNullObject: () => false,
      text: () => {
        const span = this._spanOf();
        return doc.displayText(span.start, span.end);
      },
      style,
      styleBuiltIn: () => BUILT_IN_STYLES[style()] ?? 'Other',
      outlineLevel: () => outlineLevelOf(style()),
      isListItem: () => false,
      tableNestingLevel: () => 0,
      uniqueLocalId: () => doc.paragraphId(this._mark),
      isLastParagraph: () => this._mark === doc.chars[doc.length - 1],
      alignment: () => 'Left',
      lineSpacing: () => 12,
      leftIndent: () => 0,
      rightIndent: () => 0,
      firstLineIndent: () => 0,
      spaceAfter: () => 8,
      spaceBefore: () => 0,
    };
  }

  override _navs(): Record<string, () => FakeObject> {
    return {
      ...super._navs(),
      listItemOrNullObject: () => new FakeNull(this.context, 'ListItem'),
      listOrNullObject: () => new FakeNull(this.context, 'List'),
    };
  }

  override _setters() {
    return {
      style: (value: string) => {
        this._mark.style = String(value);
      },
      styleBuiltIn: (value: string) => {
        const name = Object.keys(BUILT_IN_STYLES).find((key) => BUILT_IN_STYLES[key] === value);
        if (!name) notSupported(`setting Paragraph.styleBuiltIn to "${value}"`);
        this._mark.style = name;
      },
      // alignment is not modelled: it is taken and kept on this object only, as a font is
      alignment: (value: string) => {
        if (!['Left', 'Centered', 'Right', 'Justified'].includes(String(value))) {
          throw new FakeWordError('InvalidArgument', `"${value}" is not an Alignment.`);
        }
      },
    };
  }

  _sibling(step: 1 | -1) {
    const marks = this._doc.paragraphMarks();
    return marks[marks.indexOf(this._mark) + step];
  }

  getNext() {
    const next = this._sibling(1);
    if (!next) throw new FakeWordError('ItemNotFound', 'This is the last paragraph.');
    return new FakeParagraph(this.context, next)._self;
  }

  getNextOrNullObject() {
    const next = this._sibling(1);
    return next ? new FakeParagraph(this.context, next)._self : new FakeNull(this.context, 'Paragraph')._self;
  }

  getPrevious() {
    const previous = this._sibling(-1);
    if (!previous) throw new FakeWordError('ItemNotFound', 'This is the first paragraph.');
    return new FakeParagraph(this.context, previous)._self;
  }

  getPreviousOrNullObject() {
    const previous = this._sibling(-1);
    return previous
      ? new FakeParagraph(this.context, previous)._self
      : new FakeNull(this.context, 'Paragraph')._self;
  }
}

export class FakeBody extends FakeRangeLike {
  constructor(context: FakeContext) {
    super(context, 'Body');
  }

  /** The whole document, without the last paragraph mark. */
  _spanOf(): Span {
    return { start: 0, end: this._doc.length - 1 };
  }

  override _locate(location: Location): Span {
    if (location === 'Whole') return { start: 0, end: this._doc.length };
    return super._locate(location);
  }

  override _scalars() {
    const doc = this._doc;
    return {
      ...super._scalars(),
      // paragraphs joined by '\r', as Word's body.text reads
      text: () => doc.displayText(0, doc.length - 1),
      type: () => 'MainDoc',
    };
  }

  override _navs(): Record<string, () => FakeObject> {
    const navs = super._navs();
    return {
      ...navs,
      paragraphs: () => paragraphCollection(this.context, () => this._doc.paragraphMarks()),
      parentBodyOrNullObject: () => new FakeNull(this.context, 'Body'),
      shapes: () => notSupported('Body.shapes (WordApiDesktop)'),
    };
  }
}

/** The empty header and footer of the one section. */
export function paragraphCollection(context: FakeContext, marks: () => Char[]) {
  return new FakeCollection(context, 'ParagraphCollection', () =>
    marks().map((mark) => new FakeParagraph(context, mark)),
  );
}

function rangeCollection(context: FakeContext, spans: Span[]) {
  return new FakeCollection(context, 'RangeCollection', () =>
    spans.map((span) => new FakeRange(context, context.span(span.start, span.end))),
  )._self;
}
