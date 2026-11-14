/// <reference types="office-js" />

// The add-in's loader puts office.js on the page; nothing here loads it, because a second copy
// throws "Cannot redefine property: context". Read through these, never the bare globals, so a
// window without Word (the builder, a plain tab) answers "unavailable" instead of throwing.

export function getWord(): typeof Word | undefined {
  return typeof window === 'undefined' ? undefined : (window as { Word?: typeof Word }).Word;
}

export function isApiSupported(version: string): boolean {
  const office =
    typeof window === 'undefined' ? undefined : (window as { Office?: typeof Office }).Office;
  return Boolean(office?.context?.requirements?.isSetSupported('WordApi', version));
}

export function officeDocument(): Office.Document | undefined {
  try {
    return (window as { Office?: typeof Office }).Office?.context?.document;
  } catch {
    return undefined;
  }
}

/** The document's URL: keys the saved copies and the author cache to this document. */
export function readDocKey(): string {
  try {
    return String(officeDocument()?.url || '');
  } catch {
    return '';
  }
}

// [LB-618] How long one Word batch may take before the pane stops waiting. Word on the web with
// co-authoring can leave a sync unanswered for good, and the card spun forever. Generous, so a
// slow but working batch on a long contract is not cut off.
let wordTimeoutMs = 60_000;

/** For tests: a shorter limit. */
export function setWordTimeout(ms: number) {
  wordTimeoutMs = ms;
}

/** Word did not answer in time. What it did, if anything, is not known. */
export class WordTimeoutError extends Error {
  readonly code = 'WordTimeout';

  constructor(ms: number) {
    super(`Word did not answer within ${Math.round(ms / 1000)} s`);
    this.name = 'WordTimeoutError';
  }
}

export function isWordTimeout(error: unknown): error is WordTimeoutError {
  return error instanceof WordTimeoutError;
}

// [LB-618] one batch at a time. Two Applies, or an Apply and the live sync, each switch Track
// Changes and write; run side by side, one could write in the other's tracking mode and put the
// reader's setting back wrong. A batch that times out frees the turn, so one stuck batch cannot
// hold up every later one.
let turn: Promise<unknown> = Promise.resolve();

function withTimeout<TResult>(work: Promise<TResult>): Promise<TResult> {
  const ms = wordTimeoutMs;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new WordTimeoutError(ms)), ms);
  });
  return Promise.race([work, late]).finally(() => clearTimeout(timer));
}

/** Runs one Word batch, after any batch already running, with a time limit. Never call it from inside a batch. */
export function runWord<TResult>(
  batch: (context: Word.RequestContext) => Promise<TResult>,
): Promise<TResult> {
  const word = getWord();
  if (!word) return Promise.reject(new Error('Word is not available in this window'));
  const mine = turn.then(() => withTimeout(word.run(batch)));
  turn = mine.catch(() => undefined);
  return mine;
}
