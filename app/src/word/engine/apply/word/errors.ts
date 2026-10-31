// Word rejects with OfficeExtension.Error ({ code, message }); anything can reach a catch, so the
// fields are read without trusting the shape.
function field(error: unknown, name: 'code' | 'message'): string | undefined {
  if (typeof error !== 'object' || error === null || !(name in error)) return undefined;
  const value: unknown = Reflect.get(error, name);
  return value === undefined || value === null || value === '' ? undefined : String(value);
}

export function errorMessage(error: unknown): string {
  return field(error, 'message') ?? String(error);
}

/** The message plus Word's code, e.g. 'Access denied (AccessDenied)'; read-only detection reads it. */
export function errorWithCode(error: unknown): string {
  const code = field(error, 'code');
  return code ? `${errorMessage(error)} (${code})` : errorMessage(error);
}

/** Code then message, the way the comment-blocked test reads it. */
export function codeAndMessage(error: unknown): string {
  return `${String(field(error, 'code'))} ${String(field(error, 'message'))}`;
}
