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

export function runWord<TResult>(
  batch: (context: Word.RequestContext) => Promise<TResult>,
): Promise<TResult> {
  const word = getWord();
  if (!word) return Promise.reject(new Error('Word is not available in this window'));
  return word.run(batch);
}
