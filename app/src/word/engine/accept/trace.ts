// console tracing for local debugging only; the trace itself always lands in the record's diag
const ACCEPT_DEBUG = false;

export function debugLog(...parts: unknown[]) {
  if (ACCEPT_DEBUG) console.log('[ACCEPT]', ...parts);
}

export function traceStep(trace: string[], key: string, value: unknown) {
  trace.push(`${key}=${typeof value === 'string' ? value : JSON.stringify(value)}`);
  debugLog('[DIAG]', key, value);
}

export function errorMessage(error: unknown): string | undefined {
  return error instanceof Error ? error.message : undefined;
}
