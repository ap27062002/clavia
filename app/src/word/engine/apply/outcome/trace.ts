/**
 * Everything one apply decided, as the one-line diag the record keeps. Holds decisions, scores
 * and paragraph numbers, never clause wording [C-05].
 */
export class ApplyTrace {
  private readonly entries: string[] = [];

  add(stage: string, data: unknown) {
    this.entries.push(`${stage}=${typeof data === 'string' ? data : JSON.stringify(data)}`);
  }

  toString() {
    return this.entries.join(' | ');
  }
}

/** Length plus a short hash: tells two strings apart without revealing them [C-05, C-07]. */
export function textHash(value: unknown): string {
  const text = String(value ?? '');
  // h*31+c kept modulo 2^32: the same value as the add-in's int32 hash read unsigned
  let hash = 0;
  for (let index = 0; index < text.length; index++) {
    hash = (hash * 31 + text.charCodeAt(index)) % 4294967296;
  }
  return `${String(text.length)}:${hash.toString(36)}`;
}
