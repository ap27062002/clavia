// The other fake Word objects: Document, TrackedChange, Comment, Font, Section and the small
// ones around them. Each one answers from the FakeDocument; see base.ts for how loading works.

import { emptyCollection, FakeCollection, type FakeContext, FakeNull, FakeObject } from './base';
import {
  type ChangeGroup,
  type CommentData,
  type CommentReply,
  FakeWordError,
} from './document';
import { FakeBody, FakeRange, type Location, paragraphCollection } from './ranges';

class FakeHeaderBody extends FakeObject {
  _type: string;

  constructor(context: FakeContext, type: string) {
    super(context, 'Body');
    this._type = type;
  }

  override _scalars() {
    return { isNullObject: () => false, text: () => '', type: () => this._type };
  }

  override _navs(): Record<string, () => FakeObject> {
    return {
      paragraphs: () => emptyCollection(this.context, 'ParagraphCollection'),
      fields: () => emptyCollection(this.context, 'FieldCollection'),
      inlinePictures: () => emptyCollection(this.context, 'InlinePictureCollection'),
      tables: () => emptyCollection(this.context, 'TableCollection'),
    };
  }
}

class FakeSection extends FakeObject {
  constructor(context: FakeContext) {
    super(context, 'Section');
  }

  override _scalars() {
    return { isNullObject: () => false };
  }

  override _navs(): Record<string, () => FakeObject> {
    return { body: () => new FakeBody(this.context) };
  }

  // the type (Primary, FirstPage, EvenPages) does not matter: every header and footer is empty
  getHeader() {
    return new FakeHeaderBody(this.context, 'Header')._self;
  }

  getFooter() {
    return new FakeHeaderBody(this.context, 'Footer')._self;
  }
}

export class FakeFont extends FakeObject {
  // Fonts are not modelled: every range reads as the document's one font, and setting a font
  // property is accepted and kept on this object only.
  constructor(context: FakeContext) {
    super(context, 'Font');
  }

  override _scalars() {
    return {
      isNullObject: () => false,
      name: () => 'Calibri',
      size: () => 11,
      bold: () => false,
      italic: () => false,
      underline: () => 'None',
      color: () => '#000000',
      highlightColor: () => null,
      strikeThrough: () => false,
      doubleStrikeThrough: () => false,
      superscript: () => false,
      subscript: () => false,
      smallCaps: () => false,
      allCaps: () => false,
    };
  }

  override _setters() {
    const keep = () => {};
    return Object.fromEntries(Object.keys(this._scalars()).filter((name) => name !== 'isNullObject').map((name) => [name, keep]));
  }
}

export class FakeTrackedChange extends FakeObject {
  _change: ChangeGroup;

  constructor(context: FakeContext, change: ChangeGroup) {
    super(context, 'TrackedChange');
    this._change = change;
  }

  /** This change as it is now, or a host error once it is gone. */
  _live(): ChangeGroup | undefined {
    const { kind, revision, first } = this._change;
    return this._doc.liveChange(kind, revision.id, first);
  }

  override _scalars() {
    const change = this._change;
    return {
      isNullObject: () => false,
      type: () => (change.kind === 'ins' ? 'Added' : 'Deleted'),
      author: () => change.revision.author,
      authorEmail: () => '',
      date: () => change.revision.date,
      text: () => {
        const live = this._live() ?? change;
        return this._doc.displayText(live.start, live.end).replace(/\r/g, '');
      },
    };
  }

  accept() {
    const live = this._live();
    if (!live) this.context.fail(new FakeWordError('ItemNotFound', 'This tracked change is gone.'));
    else this._doc.acceptChange(live);
  }

  reject() {
    const live = this._live();
    if (!live) this.context.fail(new FakeWordError('ItemNotFound', 'This tracked change is gone.'));
    else this._doc.rejectChange(live);
  }

  getRange(location: Location = 'Whole') {
    const live = this._live();
    if (!live) throw new FakeWordError('ItemNotFound', 'This tracked change is gone.');
    return new FakeRange(this.context, this.context.span(live.start, live.end))._self.getRange(location);
  }
}

export class FakeComment extends FakeObject {
  _comment: CommentData;

  constructor(context: FakeContext, comment: CommentData) {
    super(context, 'Comment');
    this._comment = comment;
  }

  override _scalars() {
    const comment = this._comment;
    return {
      isNullObject: () => false,
      id: () => comment.id,
      content: () => comment.content,
      authorName: () => comment.authorName,
      authorEmail: () => '',
      creationDate: () => comment.creationDate,
      resolved: () => comment.resolved,
    };
  }

  override _navs(): Record<string, () => FakeObject> {
    return {
      replies: () =>
        new FakeCollection(this.context, 'CommentReplyCollection', () =>
          this._comment.replies.map((reply) => new FakeCommentReply(this.context, this._comment, reply)),
        ),
    };
  }

  override _setters() {
    return {
      content: (value: string) => {
        this._comment.content = String(value);
      },
      resolved: (value: boolean) => {
        this._comment.resolved = Boolean(value);
      },
    };
  }

  getRange() {
    const span = this._comment.span;
    return new FakeRange(this.context, this.context.span(span.start, span.end))._self;
  }

  delete() {
    if (!this._doc.comments.includes(this._comment)) {
      this.context.fail(new FakeWordError('ItemNotFound', 'This comment is gone.'));
    } else this._doc.deleteComment(this._comment);
  }

  reply(text: string) {
    const reply: CommentReply = {
      id: `${this._comment.id}-reply-${this._comment.replies.length + 1}`,
      content: String(text),
      authorName: this._doc.author,
      creationDate: new Date(),
    };
    this._comment.replies.push(reply);
    return new FakeCommentReply(this.context, this._comment, reply)._self;
  }
}

class FakeCommentReply extends FakeObject {
  _comment: CommentData;
  _reply: CommentReply;

  constructor(context: FakeContext, comment: CommentData, reply: CommentReply) {
    super(context, 'CommentReply');
    this._comment = comment;
    this._reply = reply;
  }

  override _scalars() {
    const reply = this._reply;
    return {
      isNullObject: () => false,
      id: () => reply.id,
      content: () => reply.content,
      authorName: () => reply.authorName,
      authorEmail: () => '',
      creationDate: () => reply.creationDate,
    };
  }

  delete() {
    this._comment.replies = this._comment.replies.filter((entry) => entry !== this._reply);
  }
}

class FakeProperties extends FakeObject {
  constructor(context: FakeContext) {
    super(context, 'DocumentProperties');
  }

  override _scalars() {
    const doc = this._doc;
    return {
      isNullObject: () => false,
      title: () => doc.title,
      author: () => 'Counterparty Legal',
      lastAuthor: () => doc.author,
      creationDate: () => new Date('2026-10-01T09:00:00Z'),
      template: () => 'Normal.dotm',
      subject: () => '',
      keywords: () => '',
      company: () => '',
    };
  }
}

export class FakeWordDocument extends FakeObject {
  constructor(context: FakeContext) {
    super(context, 'Document');
  }

  override _scalars() {
    return {
      isNullObject: () => false,
      changeTrackingMode: () => this._doc.trackingMode,
      saved: () => false,
    };
  }

  override _navs(): Record<string, () => FakeObject> {
    return {
      body: () => new FakeBody(this.context),
      properties: () => new FakeProperties(this.context),
      sections: () =>
        new FakeCollection(this.context, 'SectionCollection', () => [new FakeSection(this.context)]),
    };
  }

  override _setters() {
    return {
      changeTrackingMode: (value: string) => {
        if (value !== 'Off' && value !== 'TrackAll' && value !== 'TrackMineOnly') {
          throw new FakeWordError('InvalidArgument', `"${value}" is not a ChangeTrackingMode.`);
        }
        this._doc.trackingMode = value;
      },
    };
  }

  // Word's paragraph events (WordApi 1.6), for the live sync: a handler is called once after each
  // change to the document's words, as Word calls it after a person's edit or an add-in's
  get onParagraphChanged() {
    return this._event('ParagraphChanged');
  }

  get onParagraphAdded() {
    return this._event('ParagraphAdded');
  }

  get onParagraphDeleted() {
    return this._event('ParagraphDeleted');
  }

  _event(type: string) {
    const doc = this._doc;
    const context = this.context;
    return {
      add(handler: (args: unknown) => unknown) {
        const words = () => doc.displayText(0, doc.length);
        let last = words();
        const stop = doc.subscribe(() => {
          const now = words();
          if (now === last) return;
          last = now;
          setTimeout(() => void handler({ type, source: 'Local', uniqueLocalIds: [] }), 0);
        });
        return { context, remove: stop };
      },
    };
  }

  getSelection() {
    const selection = this._doc.selection;
    return new FakeRange(this.context, this.context.span(selection.start, selection.end))._self;
  }

  getStyles() {
    return new FakeStyleCollection(this.context)._self;
  }
}

export class FakeTrackedChangeCollection extends FakeCollection<FakeTrackedChange> {
  constructor(context: FakeContext, changes: () => ChangeGroup[]) {
    super(context, 'TrackedChangeCollection', () =>
      changes().map((change) => new FakeTrackedChange(context, change)),
    );
  }

  // last to first, so taking one never moves the ones still to come
  acceptAll() {
    for (const change of this._resolve().reverse()) change.accept();
  }

  rejectAll() {
    for (const change of this._resolve().reverse()) change.reject();
  }
}

class FakeStyleCollection extends FakeCollection<FakeObject> {
  // the fake has no style objects: a style looked up by name is a null object
  constructor(context: FakeContext) {
    super(context, 'StyleCollection', () => []);
  }

  getByNameOrNullObject() {
    return new FakeNull(this.context, 'Style')._self;
  }
}
