// [P4] The trace carries ids, counts and indexes only: clause wording never reaches it or the console.
const UNDO_DEBUG = false;

export type Trace = string[];

export function traceStep(trace: Trace, stage: string, data: unknown) {
  trace.push(`${stage}=${typeof data === 'string' ? data : JSON.stringify(data)}`);
  debugLog('[DIAG]', stage, data);
}

export function debugLog(...args: unknown[]) {
  // eslint-disable-next-line no-console -- off unless a developer flips UNDO_DEBUG
  if (UNDO_DEBUG) console.log('[UNDO]', ...args);
}

export function errorText(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
