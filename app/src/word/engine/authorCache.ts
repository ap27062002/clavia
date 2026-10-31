// The author name Word stamps on this reader's tracked changes, learned once per pane session by a
// probe insertion. Shared by apply, undo and accept: each tells its own redlines from the other
// party's by this name. A cache keyed to a document is only answered for that same document.

let remembered: { name: string; docKey?: string } | undefined;

export function getRememberedAuthor(docKey?: string): string | undefined {
  if (!remembered) return undefined;
  if (docKey !== undefined && remembered.docKey !== undefined && remembered.docKey !== docKey) {
    return undefined;
  }
  return remembered.name;
}

export function rememberAuthor(name: string, docKey?: string) {
  remembered = { name, docKey };
}
