// Mechanisms built that the PM's answers keep off. Each one is a behaviour the book settles
// against; turning one on is a book change first, never a code-only change.

export interface GdocsFlags {
  /**
   * Undo once someone accepted this pane's suggestion: the apply keeps a copy of the clause, and
   * Undo writes the old words back from it. The PM chose to hide Undo then and say it was accepted
   * (q.google-docs-add-on-undo-suggestion-after-an-accept), so this stays off: Undo answers
   * 'accepted' and writes nothing.
   */
  undoAcceptedApply: boolean;
  /**
   * Undo after Apply without tracking, by writing back the saved words and their text style. The
   * PM chose Undo as the Word pane has it, which offers none there
   * (q.google-docs-add-on-undo-suggestion-same-as-word), so this stays off.
   */
  undoUntracked: boolean;
}

export const GDOCS_FLAGS: GdocsFlags = {
  undoAcceptedApply: false,
  undoUntracked: false,
};

/** For tests: turn flags on for one test, and back. */
export function setGdocsFlags(next: Partial<GdocsFlags>): () => void {
  const before = { ...GDOCS_FLAGS };
  Object.assign(GDOCS_FLAGS, next);
  return () => {
    Object.assign(GDOCS_FLAGS, before);
  };
}
