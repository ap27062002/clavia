import type {
  BatchUpdateResponse,
  DocsDocument,
  DocsRequest,
  GetOptions,
  Range,
  WriteControl,
} from '../engine/docsApi';

/**
 * The four calls the engine and the bridge make into the open Google Doc. In the sidebar they go
 * by postMessage to the add-on's sidebar page, which runs them through google.script.run
 * (postMessageTransport.ts); the test page and the tests use the in-memory `dev/fakeDocs`.
 */
export interface DocsTransport {
  /** `documents.get` of the open document. */
  get: (options: GetOptions) => Promise<DocsDocument>;
  /** `documents.batchUpdate`: every request applies, in order, or none does. */
  batchUpdate: (requests: DocsRequest[], writeControl?: WriteControl) => Promise<BatchUpdateResponse>;
  /** Puts Google Docs' selection on this range (DocumentApp, as the spike does it). */
  select: (range: Range) => Promise<void>;
  /**
   * The words selected in the document now, '' for none. Google sends an add-on no event when the
   * selection moves, so the host asks this on a timer.
   */
  selectionText: () => Promise<string>;
}

/**
 * A refusal or failure from Google, as a transport throws it. `status` is the HTTP status Google
 * answered (400 bad request, 403 no access); `unanswered` means the call never came back, so a
 * write may or may not have landed.
 */
export class DocsError extends Error {
  readonly status: number | undefined;
  readonly unanswered: boolean;

  constructor(message: string, options: { status?: number; unanswered?: boolean } = {}) {
    super(message);
    this.name = 'DocsError';
    this.status = options.status;
    this.unanswered = options.unanswered ?? false;
  }
}

export const isDocsError = (error: unknown): error is DocsError => error instanceof DocsError;
