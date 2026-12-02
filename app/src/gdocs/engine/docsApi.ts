// The part of the Google Docs API (v1) the engine reads and writes, as plain JSON types. Field
// names are Google's, from the `documents` resource and the `documents.batchUpdate` request and
// response references (read 2026-11-26). Only what the engine uses is typed; Google sends more.
//
// Indexes are UTF-16 code units, end exclusive, and are the SUGGESTIONS_INLINE view's: Google
// says only that view gives indexes a following batchUpdate can use (how-tos/suggestions).

export type SuggestionsViewMode =
  | 'SUGGESTIONS_INLINE'
  | 'PREVIEW_SUGGESTIONS_ACCEPTED'
  | 'PREVIEW_WITHOUT_SUGGESTIONS';

export type CommentsViewMode = 'COMMENTS_VIEW_MODE_INCLUDED';

/** The `documents.get` options the engine asks for. */
export interface GetOptions {
  includeTabsContent: true;
  suggestionsViewMode: SuggestionsViewMode;
  commentsViewMode?: CommentsViewMode;
}

/** Bold, italic and the rest; kept as Google sends it, so a restore writes back the same object. */
export type TextStyle = Record<string, unknown>;

export interface TextRun {
  content?: string;
  suggestedInsertionIds?: string[];
  suggestedDeletionIds?: string[];
  textStyle?: TextStyle;
}

export interface ParagraphElement {
  startIndex?: number;
  endIndex?: number;
  textRun?: TextRun;
  /** An image, a footnote mark, a chip: takes index space and has no text the engine reads. */
  [other: string]: unknown;
}

export interface Bullet {
  listId?: string;
  nestingLevel?: number;
}

export interface Paragraph {
  elements?: ParagraphElement[];
  bullet?: Bullet;
  paragraphStyle?: { namedStyleType?: string; [field: string]: unknown };
}

export interface TableCell {
  startIndex?: number;
  endIndex?: number;
  content?: StructuralElement[];
}

export interface TableRow {
  startIndex?: number;
  endIndex?: number;
  tableCells?: TableCell[];
}

export interface Table {
  rows?: number;
  columns?: number;
  tableRows?: TableRow[];
}

export interface StructuralElement {
  startIndex?: number;
  endIndex?: number;
  paragraph?: Paragraph;
  table?: Table;
  tableOfContents?: { content?: StructuralElement[] };
  sectionBreak?: unknown;
}

export interface Body {
  content?: StructuralElement[];
}

export interface NestingLevel {
  /** DECIMAL, ZERO_DECIMAL, ALPHA, UPPER_ALPHA, ROMAN, UPPER_ROMAN, NONE, GLYPH_TYPE_UNSPECIFIED. */
  glyphType?: string;
  /** '%0.' or '%0.%1.': %n is level n's number. Google gives the pattern, never the number. */
  glyphFormat?: string;
  glyphSymbol?: string;
  startNumber?: number;
}

export interface List {
  listProperties?: { nestingLevels?: NestingLevel[] };
}

export interface HeaderOrFooter {
  headerId?: string;
  footerId?: string;
  content?: StructuralElement[];
}

export interface DocumentTab {
  body?: Body;
  lists?: Record<string, List>;
  headers?: Record<string, HeaderOrFooter>;
  footers?: Record<string, HeaderOrFooter>;
  /** Only with comments included (not confirmed: the spike's check 3). */
  commentAnchors?: Record<string, { ranges?: Range[] }>;
}

export interface Tab {
  tabProperties?: { tabId?: string; title?: string; index?: number; nestingLevel?: number };
  documentTab?: DocumentTab;
  childTabs?: Tab[];
}

export interface Author {
  displayName?: string;
  me?: boolean;
}

export interface Post {
  author?: Author;
  createTime?: string;
  content?: string;
}

/** `Document.suggestions[]`. Whether Google fills it on every read is not confirmed (check 6). */
export interface SuggestionThread {
  suggestionId?: string;
  status?: string;
  headPost?: Post;
}

/** `Document.comments[]`, only with comments included. */
export interface CommentThread {
  commentId?: string;
  anchorId?: string;
  headPost?: Post;
}

export interface DocsDocument {
  documentId?: string;
  title?: string;
  revisionId?: string;
  tabs?: Tab[];
  suggestions?: SuggestionThread[];
  comments?: CommentThread[];
}

// ---------- batchUpdate ----------

export interface Location {
  index: number;
  segmentId?: string;
  tabId?: string;
}

export interface Range {
  startIndex: number;
  endIndex: number;
  segmentId?: string;
  tabId?: string;
}

export type DocsRequest =
  | { insertText: { location: Location; text: string } }
  | { deleteContentRange: { range: Range } }
  | { updateTextStyle: { range: Range; textStyle: TextStyle; fields: string } }
  | { updateParagraphStyle: { range: Range; paragraphStyle: Record<string, unknown>; fields: string } }
  | { insertComment: { content: string; range: Range } }
  | { deleteComment: { commentId: string } }
  | { acceptSuggestion: { suggestionId: string } }
  | { rejectSuggestion: { suggestionId: string } }
  | { deleteSuggestion: { suggestionId: string } }
  // never built by the engine; typed so the suggest-mode guard can be proved against it
  | { updateTableColumnProperties: Record<string, unknown> }
  | { deleteHeader: Record<string, unknown> }
  | { deleteFooter: Record<string, unknown> };

export type WriteMode = 'SUGGEST' | 'EDIT';

export interface WriteControl {
  /** 'SUGGEST' writes every request of the batch as a suggestion. Left out, the batch edits. */
  writeMode?: WriteMode;
  /** The batch is refused (400) unless the document is still at this revision. */
  requiredRevisionId?: string;
}

/** One reply per request, in order; most have no fields. */
export interface Reply {
  insertComment?: { commentThread?: { commentId?: string } };
  [other: string]: unknown;
}

export interface SuggestionResponse {
  createdSuggestionIds?: string[];
  acceptedSuggestionIds?: string[];
  rejectedSuggestionIds?: string[];
  deletedSuggestionIds?: string[];
}

export interface BatchUpdateResponse {
  documentId?: string;
  replies?: Reply[];
  writeControl?: WriteControl;
  /** One per request, in order. */
  suggestionResponses?: SuggestionResponse[];
}

/**
 * Requests Google refuses in suggest mode (how-tos/suggestions). The engine builds none of them;
 * the guard is the proof that a SUGGEST batch it sends never holds one.
 */
export const SUGGEST_REFUSED_REQUESTS = new Set([
  'addDocumentTab',
  'createNamedRange',
  'deleteFooter',
  'deleteHeader',
  'deleteNamedRange',
  'deleteTab',
  'updateDocumentTabProperties',
  'updateTableColumnProperties',
]);

/**
 * The most requests one batchUpdate may hold: gdocs-addon/Code.gs (MAX_REQUESTS) refuses more.
 * Keep the two in step. A larger write is refused here before it is sent, never split: a batch is
 * all or nothing, and two batches are not.
 */
export const MAX_BATCH_REQUESTS = 200;

/** Whether every one of these batches fits one write: checked before the first is sent. */
export const fitsOneWrite = (...batches: { length: number }[]) => batches.every((batch) => batch.length <= MAX_BATCH_REQUESTS);

/** The reason an engine gives for a write it did not send because it was too large. */
export const tooLargeReason = (count: number) =>
  `${String(count)} requests; one Google Docs write holds at most ${String(MAX_BATCH_REQUESTS)}, so nothing was written`;

export const requestKind = (request: DocsRequest): string => Object.keys(request)[0] ?? '';
