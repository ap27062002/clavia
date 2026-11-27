// An in-memory Google Doc that answers documents.get and documents.batchUpdate the way the Docs
// API is documented to, for the requests the engine sends. Enough to test the engine end to end
// without Google; not a copy of Google. Where Google's behaviour is not documented, the fake picks
// the plain reading and says so here, so a real-document check (the spike's) can prove it:
//
//   - a SUGGEST batch gives each request its own suggestion id (Google may merge an insert and a
//     delete into one "Replace" suggestion; the engine keeps every id it is answered);
//   - deleteSuggestion acts as reject, and only for the suggestion's author;
//   - a suggested text style change is applied as a plain one;
//   - a table takes one index for its start, one per row, one per cell and one for its end.

import { DocsError, type DocsTransport } from '../../bridge/transport';
import {
  type BatchUpdateResponse,
  type Bullet,
  type DocsDocument,
  type DocsRequest,
  type GetOptions,
  type List,
  type NestingLevel,
  type Range,
  type Reply,
  requestKind,
  type StructuralElement,
  SUGGEST_REFUSED_REQUESTS,
  type SuggestionResponse,
  type TextStyle,
  type WriteControl,
} from '../../engine/docsApi';

type UnitKind = 'text' | 'newline' | 'section' | 'table' | 'row' | 'cell' | 'tableEnd' | 'object';

interface ParaProps {
  bullet?: Bullet;
  namedStyleType?: string;
}

interface FUnit {
  kind: UnitKind;
  ch: string;
  ins: string[];
  del: string[];
  style: TextStyle;
  comments: string[];
  /** On a newline: the paragraph it ends. */
  para?: ParaProps;
}

interface Segment {
  id?: string;
  units: FUnit[];
}

interface FTab {
  id: string;
  title: string;
  body: Segment;
  headers: Segment[];
  lists: Record<string, List>;
}

interface State {
  tabs: FTab[];
  revision: number;
  suggestions: Record<string, { author: string; createTime: string }>;
  comments: Record<string, { content: string; author: string }>;
  nextId: number;
}

export interface FakeRun {
  text: string;
  style?: TextStyle;
  /** The id of a pending suggestion that inserts these words (seeded, the other side's). */
  insertedBy?: string;
  /** The id of a pending suggestion that strikes these words. */
  deletedBy?: string;
}

export interface FakeParagraph {
  text?: string;
  runs?: FakeRun[];
  list?: { id: string; level?: number };
  /** namedStyleType: NORMAL_TEXT, HEADING_1 ... */
  style?: string;
  /** An image in the middle of the paragraph's text, after this many characters. */
  imageAt?: number;
}

export type FakeBlock = string | FakeParagraph | { table: (string | FakeParagraph)[][] };

export interface FakeTabSpec {
  id: string;
  title?: string;
  blocks: FakeBlock[];
  header?: (string | FakeParagraph)[];
  lists?: Record<string, NestingLevel[]>;
}

export interface FakeDocSpec {
  title?: string;
  documentId?: string;
  /** The signed-in person the transport acts as. */
  user?: string;
  tabs: FakeTabSpec[];
  /** Who made each seeded suggestion. */
  suggestionAuthors?: Record<string, string>;
}

const clone = <T>(value: T): T => structuredClone(value);
const unit = (kind: UnitKind, ch: string, extra: Partial<FUnit> = {}): FUnit => ({
  kind,
  ch,
  ins: [],
  del: [],
  style: {},
  comments: [],
  ...extra,
});
const isParagraphUnit = (value: FUnit | undefined) =>
  value !== undefined && (value.kind === 'text' || value.kind === 'newline' || value.kind === 'object');

function paragraphUnits(spec: string | FakeParagraph): FUnit[] {
  const paragraph: FakeParagraph = typeof spec === 'string' ? { text: spec } : spec;
  const runs = paragraph.runs ?? [{ text: paragraph.text ?? '' }];
  const out: FUnit[] = [];
  for (const run of runs) {
    for (const ch of run.text.split('')) {
      out.push(
        unit('text', ch, {
          style: clone(run.style ?? {}),
          ins: run.insertedBy ? [run.insertedBy] : [],
          del: run.deletedBy ? [run.deletedBy] : [],
        }),
      );
    }
  }
  if (paragraph.imageAt !== undefined) out.splice(paragraph.imageAt, 0, unit('object', '￼'));
  const para: ParaProps = {
    ...(paragraph.list ? { bullet: { listId: paragraph.list.id, nestingLevel: paragraph.list.level ?? 0 } } : {}),
    ...(paragraph.style ? { namedStyleType: paragraph.style } : {}),
  };
  out.push(unit('newline', '\n', { para }));
  return out;
}

function blockUnits(block: FakeBlock): FUnit[] {
  if (typeof block === 'object' && 'table' in block) {
    const out: FUnit[] = [unit('table', '')];
    for (const row of block.table) {
      out.push(unit('row', ''));
      for (const cell of row) out.push(unit('cell', ''), ...paragraphUnits(cell));
    }
    out.push(unit('tableEnd', ''));
    return out;
  }
  return paragraphUnits(block);
}

type View = GetOptions['suggestionsViewMode'];

function viewOf(units: FUnit[], view: View): FUnit[] {
  if (view === 'SUGGESTIONS_INLINE') return units;
  return units
    .filter((value) => (view === 'PREVIEW_SUGGESTIONS_ACCEPTED' ? value.del.length === 0 : value.ins.length === 0))
    .map((value) => ({ ...value, ins: [], del: [] }));
}

const runKey = (value: FUnit) => JSON.stringify([value.ins, value.del, value.style]);

/** One paragraph, units [from, to] with `to` its newline, as Google's Paragraph element. */
function paragraphElement(units: FUnit[], from: number, to: number): StructuralElement {
  const elements: NonNullable<NonNullable<StructuralElement['paragraph']>['elements']> = [];
  let at = from;
  while (at <= to) {
    const first = units[at];
    if (first.kind === 'object') {
      elements.push({ startIndex: at, endIndex: at + 1, inlineObjectElement: { inlineObjectId: `obj.${String(at)}` } });
      at += 1;
      continue;
    }
    let end = at + 1;
    while (end <= to && units[end].kind !== 'object' && runKey(units[end]) === runKey(first)) end += 1;
    elements.push({
      startIndex: at,
      endIndex: end,
      textRun: {
        content: units
          .slice(at, end)
          .map((value) => value.ch)
          .join(''),
        ...(first.ins.length ? { suggestedInsertionIds: [...first.ins] } : {}),
        ...(first.del.length ? { suggestedDeletionIds: [...first.del] } : {}),
        textStyle: clone(first.style),
      },
    });
    at = end;
  }
  const props = units[to].para ?? {};
  return {
    startIndex: from,
    endIndex: to + 1,
    paragraph: {
      elements,
      ...(props.bullet ? { bullet: clone(props.bullet) } : {}),
      paragraphStyle: { namedStyleType: props.namedStyleType ?? 'NORMAL_TEXT' },
    },
  };
}

/** A segment's units as Google's StructuralElements, from `at` until `stop` says so. */
function contentOf(units: FUnit[], at: { i: number }, stop: (value: FUnit) => boolean): StructuralElement[] {
  const out: StructuralElement[] = [];
  while (at.i < units.length && !stop(units[at.i])) {
    const here = units[at.i];
    if (here.kind === 'section') {
      out.push({ startIndex: at.i, endIndex: at.i + 1, sectionBreak: {} });
      at.i += 1;
    } else if (here.kind === 'table') {
      const start = at.i;
      at.i += 1;
      const tableRows: NonNullable<NonNullable<StructuralElement['table']>['tableRows']> = [];
      while (units[at.i]?.kind === 'row') {
        const rowStart = at.i;
        at.i += 1;
        const tableCells: { startIndex: number; endIndex: number; content: StructuralElement[] }[] = [];
        while (units[at.i]?.kind === 'cell') {
          const cellStart = at.i;
          at.i += 1;
          const content = contentOf(units, at, (value) => value.kind === 'cell' || value.kind === 'row' || value.kind === 'tableEnd');
          tableCells.push({ startIndex: cellStart, endIndex: at.i, content });
        }
        tableRows.push({ startIndex: rowStart, endIndex: at.i, tableCells });
      }
      at.i += 1; // the table's end
      out.push({ startIndex: start, endIndex: at.i, table: { rows: tableRows.length, columns: tableRows[0]?.tableCells?.length ?? 0, tableRows } });
    } else {
      const from = at.i;
      let to = from;
      while (units[to].kind !== 'newline') to += 1;
      out.push(paragraphElement(units, from, to));
      at.i = to + 1;
    }
  }
  return out;
}

/** The fake document, and a transport over it acting as one person. */
export class FakeGoogleDoc {
  private state: State;
  readonly documentId: string;
  readonly title: string;
  /** What the transport's select() was last given. */
  selection: Range | null = null;
  /** Every batchUpdate the fake took, in order, as it was sent. */
  readonly sent: { requests: DocsRequest[]; writeControl?: WriteControl; user: string }[] = [];
  /** For tests: the next call throws this instead of answering. */
  failNext: { on: 'get' | 'batchUpdate'; error: DocsError } | null = null;

  /** The signed-in person the transport acts as. */
  readonly user: string;

  constructor(spec: FakeDocSpec) {
    this.user = spec.user ?? 'Ana Lawyer';
    this.documentId = spec.documentId ?? 'doc-1';
    this.title = spec.title ?? 'Northwind NDA';
    const suggestions: State['suggestions'] = {};
    for (const [id, author] of Object.entries(spec.suggestionAuthors ?? {})) {
      suggestions[id] = { author, createTime: '2026-11-20T10:00:00Z' };
    }
    this.state = {
      tabs: spec.tabs.map((tab) => ({
        id: tab.id,
        title: tab.title ?? tab.id,
        body: { units: [unit('section', ''), ...tab.blocks.flatMap(blockUnits)] },
        headers: tab.header ? [{ id: `kix.header.${tab.id}`, units: tab.header.flatMap(paragraphUnits) }] : [],
        lists: Object.fromEntries(
          Object.entries(tab.lists ?? {}).map(([id, levels]) => [id, { listProperties: { nestingLevels: clone(levels) } }]),
        ),
      })),
      revision: 1,
      suggestions,
      comments: {},
      nextId: 1,
    };
  }

  get revisionId() {
    return `rev-${String(this.state.revision)}`;
  }

  /** A transport acting as this person: the signed-in Google user of the sidebar. */
  transport(user = this.user): DocsTransport {
    return {
      get: async (options) => this.get(options),
      batchUpdate: async (requests, writeControl) => this.batchUpdate(requests, writeControl, user),
      select: async (range) => {
        this.selection = range;
      },
      selectionText: async () => this.selectionText(),
    };
  }

  // ---------- reads ----------

  get(options: GetOptions): DocsDocument {
    if (this.failNext?.on === 'get') {
      const { error } = this.failNext;
      this.failNext = null;
      throw error;
    }
    const view = options.suggestionsViewMode;
    const withComments = options.commentsViewMode === 'COMMENTS_VIEW_MODE_INCLUDED';
    return {
      documentId: this.documentId,
      title: this.title,
      revisionId: this.revisionId,
      tabs: this.state.tabs.map((tab, index) => ({
        tabProperties: { tabId: tab.id, title: tab.title, index },
        documentTab: {
          body: { content: contentOf(viewOf(tab.body.units, view), { i: 0 }, () => false) },
          lists: clone(tab.lists),
          ...(tab.headers.length
            ? {
                headers: Object.fromEntries(
                  tab.headers.map((header) => [
                    header.id,
                    { headerId: header.id, content: contentOf(viewOf(header.units, view), { i: 0 }, () => false) },
                  ]),
                ),
              }
            : {}),
        },
      })),
      ...(view === 'SUGGESTIONS_INLINE'
        ? {
            suggestions: Object.entries(this.state.suggestions)
              .filter(([id]) => this.hasSuggestion(id))
              .map(([id, meta]) => ({ suggestionId: id, headPost: { author: { displayName: meta.author }, createTime: meta.createTime } })),
          }
        : {}),
      ...(withComments
        ? {
            comments: Object.entries(this.state.comments).map(([id, comment]) => ({
              commentId: id,
              anchorId: `anchor.${id}`,
              headPost: { author: { displayName: comment.author }, content: comment.content },
            })),
          }
        : {}),
    };
  }

  private allSegments(state = this.state): Segment[] {
    return state.tabs.flatMap((tab) => [tab.body, ...tab.headers]);
  }

  private hasSuggestion(id: string, state = this.state): boolean {
    return this.allSegments(state).some((segment) => segment.units.some((value) => value.ins.includes(id) || value.del.includes(id)));
  }

  private paragraphTextsOf(units: FUnit[], view: View): string[] {
    const shown = viewOf(units, view).filter((value) => value.kind === 'text' || value.kind === 'newline');
    return shown
      .map((value) => value.ch)
      .join('')
      .split('\n')
      .slice(0, -1);
  }

  /** The body's paragraphs as they read with every suggestion accepted, every tab in order. */
  paragraphs(tabId?: string): string[] {
    return this.state.tabs
      .filter((tab) => !tabId || tab.id === tabId)
      .flatMap((tab) => this.paragraphTextsOf(tab.body.units, 'PREVIEW_SUGGESTIONS_ACCEPTED'));
  }

  /** The body as it read before any suggestion. */
  originalParagraphs(tabId?: string): string[] {
    return this.state.tabs
      .filter((tab) => !tabId || tab.id === tabId)
      .flatMap((tab) => this.paragraphTextsOf(tab.body.units, 'PREVIEW_WITHOUT_SUGGESTIONS'));
  }

  headerParagraphs(tabId: string): string[] {
    const tab = this.state.tabs.find((value) => value.id === tabId);
    return tab?.headers.flatMap((header) => this.paragraphTextsOf(header.units, 'PREVIEW_SUGGESTIONS_ACCEPTED')) ?? [];
  }

  /** The body with every suggestion marked: [-struck-] and [+inserted+], each run once. */
  markup(tabId?: string): string[] {
    return this.state.tabs
      .filter((tab) => !tabId || tab.id === tabId)
      .flatMap((tab) => {
        let out = '';
        let open = '';
        for (const value of tab.body.units) {
          if (value.kind !== 'text' && value.kind !== 'newline') continue;
          const mark = value.del.length ? '-' : value.ins.length ? '+' : '';
          if (mark !== open) {
            if (open) out += `${open}]`;
            if (mark) out += `[${mark}`;
            open = mark;
          }
          out += value.ch;
        }
        if (open) out += `${open}]`;
        return out.split('\n').filter((line, at, all) => at < all.length - 1 || line);
      });
  }

  /** Every pending suggestion id with its author. */
  pendingSuggestions(): { id: string; author: string }[] {
    return Object.entries(this.state.suggestions)
      .filter(([id]) => this.hasSuggestion(id))
      .map(([id, meta]) => ({ id, author: meta.author }));
  }

  /** Every comment with the words it is anchored to now. */
  comments(): { id: string; content: string; author: string; on: string }[] {
    return Object.entries(this.state.comments).map(([id, comment]) => ({
      id,
      ...comment,
      on: this.allSegments()
        .flatMap((segment) => segment.units)
        .filter((value) => value.comments.includes(id) && !value.del.length)
        .map((value) => value.ch)
        .join(''),
    }));
  }

  /** Text styles of the words in the body that read `words`, for a restore's check. */
  styleOf(words: string, tabId?: string): TextStyle | undefined {
    for (const tab of this.state.tabs.filter((value) => !tabId || value.id === tabId)) {
      const shown = tab.body.units.filter((value) => value.kind === 'text' && !value.del.length);
      const text = shown.map((value) => value.ch).join('');
      const at = text.indexOf(words);
      if (at >= 0) return clone(shown[at].style);
    }
    return undefined;
  }

  /** Puts the selection on the first place these words are read, as a person selecting them. */
  selectWords(words: string) {
    for (const tab of this.state.tabs) {
      const units = tab.body.units;
      const text = units.map((value) => (value.kind === 'text' || value.kind === 'newline' ? value.ch : '\u0000')).join('');
      const at = text.indexOf(words);
      if (at >= 0) {
        this.selection = { startIndex: at, endIndex: at + words.length, tabId: tab.id };
        return;
      }
    }
    this.selection = null;
  }

  private selectionText(): string {
    const range = this.selection;
    if (!range) return '';
    const segment = this.segmentAt(this.state, range);
    return segment.units
      .slice(range.startIndex, range.endIndex)
      .filter((value) => value.kind === 'text' && !value.del.length)
      .map((value) => value.ch)
      .join('');
  }

  // ---------- writes ----------

  private segmentAt(state: State, where: { tabId?: string; segmentId?: string }): Segment {
    const tab = where.tabId ? state.tabs.find((value) => value.id === where.tabId) : state.tabs[0];
    if (!tab) throw new DocsError(`Invalid tabId: ${String(where.tabId)}`, { status: 400 });
    if (!where.segmentId) return tab.body;
    const header = tab.headers.find((value) => value.id === where.segmentId);
    if (!header) throw new DocsError(`Invalid segmentId: ${where.segmentId}`, { status: 400 });
    return header;
  }

  batchUpdate(requests: DocsRequest[], writeControl: WriteControl | undefined, user: string): BatchUpdateResponse {
    this.sent.push({ requests: clone(requests), ...(writeControl ? { writeControl: clone(writeControl) } : {}), user });
    if (this.failNext?.on === 'batchUpdate') {
      const { error } = this.failNext;
      this.failNext = null;
      throw error;
    }
    if (writeControl?.requiredRevisionId && writeControl.requiredRevisionId !== this.revisionId) {
      throw new DocsError('The required revision ID does not match the latest revision of the document.', { status: 400 });
    }
    const suggest = writeControl?.writeMode === 'SUGGEST';
    const draft = clone(this.state);
    const made = new Set<string>();
    const replies: Reply[] = [];
    const suggestionResponses: SuggestionResponse[] = [];
    requests.forEach((request, at) => {
      const kind = requestKind(request);
      if (suggest && SUGGEST_REFUSED_REQUESTS.has(kind)) {
        throw new DocsError(`Invalid requests[${String(at)}].${kind}: this request is not supported in suggest mode.`, { status: 400 });
      }
      const id = suggest ? `suggest.${String(draft.nextId++)}` : undefined;
      if (id) {
        draft.suggestions[id] = { author: user, createTime: '2026-11-26T12:00:00Z' };
        made.add(id);
      }
      replies.push(this.applyRequest(draft, request, { id, made, user, at }));
      suggestionResponses.push(id ? { createdSuggestionIds: [id] } : {});
    });
    draft.revision += 1;
    this.state = draft;
    return { documentId: this.documentId, replies, writeControl: { requiredRevisionId: this.revisionId }, suggestionResponses };
  }

  private applyRequest(draft: State, request: DocsRequest, ctx: { id?: string; made: Set<string>; user: string; at: number }): Reply {
    const bad = (why: string) => new DocsError(`Invalid requests[${String(ctx.at)}].${requestKind(request)}: ${why}`, { status: 400 });
    if ('insertText' in request) {
      const { location, text } = request.insertText;
      const segment = this.segmentAt(draft, location);
      const index = location.index;
      if (!isParagraphUnit(segment.units[index])) throw bad('The insertion index must be inside the bounds of an existing paragraph.');
      const before = segment.units[index - 1];
      const style = before?.kind === 'text' ? before.style : segment.units[index].kind === 'text' ? segment.units[index].style : {};
      let end = index;
      while (segment.units[end].kind !== 'newline') end += 1;
      const props = segment.units[end].para ?? {};
      const added = text.split('').map((ch) =>
        ch === '\n'
          ? unit('newline', ch, { para: clone(props), ins: ctx.id ? [ctx.id] : [] })
          : unit('text', ch, { style: clone(style), ins: ctx.id ? [ctx.id] : [] }),
      );
      segment.units.splice(index, 0, ...added);
      return {};
    }
    if ('deleteContentRange' in request) {
      const { range } = request.deleteContentRange;
      const segment = this.segmentAt(draft, range);
      const { startIndex: start, endIndex: end } = range;
      if (start >= end || start < 0 || end > segment.units.length) throw bad('The range is empty or out of bounds.');
      for (let at = start; at < end; at++) {
        const value = segment.units[at];
        if (!isParagraphUnit(value)) throw bad('The range cannot include a table or section boundary.');
        if (value.kind === 'newline' && !isParagraphUnit(segment.units[at + 1])) {
          throw bad('The last newline of a segment or table cell cannot be deleted.');
        }
      }
      if (!ctx.id) {
        segment.units.splice(start, end - start);
        return {};
      }
      const kept: FUnit[] = [];
      segment.units.slice(start, end).forEach((value) => {
        // striking words this same batch suggested takes them out: they were never there
        if (value.ins.some((id) => ctx.made.has(id))) return;
        if (!value.del.includes(ctx.id as string)) value.del.push(ctx.id as string);
        kept.push(value);
      });
      segment.units.splice(start, end - start, ...kept);
      return {};
    }
    if ('acceptSuggestion' in request || 'rejectSuggestion' in request || 'deleteSuggestion' in request) {
      const id =
        'acceptSuggestion' in request
          ? request.acceptSuggestion.suggestionId
          : 'rejectSuggestion' in request
            ? request.rejectSuggestion.suggestionId
            : request.deleteSuggestion.suggestionId;
      if (!this.hasSuggestion(id, draft)) throw bad(`Suggestion ${id} not found.`);
      if ('deleteSuggestion' in request && draft.suggestions[id]?.author !== ctx.user) {
        throw new DocsError('The caller does not have permission: only its author may delete a suggestion.', { status: 403 });
      }
      const accept = 'acceptSuggestion' in request;
      for (const segment of this.allSegments(draft)) {
        segment.units = segment.units.flatMap((value) => {
          if (value.ins.includes(id)) {
            if (!accept) return [];
            return [{ ...value, ins: value.ins.filter((other) => other !== id) }];
          }
          if (value.del.includes(id)) {
            if (accept) return [];
            return [{ ...value, del: value.del.filter((other) => other !== id) }];
          }
          return [value];
        });
      }
      return {};
    }
    if ('insertComment' in request) {
      const { range, content } = request.insertComment;
      const segment = this.segmentAt(draft, range);
      if (range.startIndex >= range.endIndex) throw bad('The comment range is empty.');
      const id = `comment.${String(draft.nextId++)}`;
      for (let at = range.startIndex; at < range.endIndex; at++) segment.units[at]?.comments.push(id);
      draft.comments[id] = { content, author: ctx.user };
      return { insertComment: { commentThread: { commentId: id } } };
    }
    if ('deleteComment' in request) {
      const id = request.deleteComment.commentId;
      if (!draft.comments[id]) throw bad(`Comment ${id} not found.`);
      delete draft.comments[id];
      for (const segment of this.allSegments(draft)) {
        for (const value of segment.units) value.comments = value.comments.filter((other) => other !== id);
      }
      return {};
    }
    if ('updateTextStyle' in request) {
      const { range, textStyle, fields } = request.updateTextStyle;
      const segment = this.segmentAt(draft, range);
      const names = fields === '*' ? Object.keys(textStyle) : fields.split(',').map((name) => name.trim());
      for (let at = range.startIndex; at < range.endIndex; at++) {
        const value = segment.units[at];
        if (value?.kind !== 'text') continue;
        for (const name of names) {
          if (textStyle[name] === undefined) delete value.style[name];
          else value.style[name] = clone(textStyle[name]);
        }
      }
      return {};
    }
    if ('updateParagraphStyle' in request) {
      const { range, paragraphStyle } = request.updateParagraphStyle;
      const segment = this.segmentAt(draft, range);
      let at = range.startIndex;
      while (at < segment.units.length) {
        if (segment.units[at].kind === 'newline') {
          segment.units[at].para = { ...segment.units[at].para, ...(paragraphStyle as ParaProps) };
          if (at >= range.endIndex - 1) break;
        }
        at += 1;
      }
      return {};
    }
    throw bad('this request is not one the fake knows');
  }
}
