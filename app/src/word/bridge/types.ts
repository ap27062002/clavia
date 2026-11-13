export interface BridgeResult {
  ok: boolean;
  error: string | null;
  data: unknown;
  /**
   * The document never answered, so `ok: false` means "not known" rather than "refused" — Word is
   * slow on a large file and the edit may still land, which is why silence must not roll a card back.
   */
  unanswered?: boolean;
}

export interface PlaybookBridge {
  /** True only once the Word tool bundle has loaded in this window. */
  available: boolean;
  /** Puts the cursor on this text in the document and scrolls it into view. */
  goto: (text: string) => Promise<BridgeResult>;
  /**
   * Swaps one wording for another as a tracked change — the surgical kind, so Word shows a
   * word-level revision rather than a whole-paragraph delete and insert.
   *
   * `oldText` must be the document's own current wording. The edit tool refuses an ambiguous match
   * rather than guessing which paragraph was meant, and that refusal arrives here as `ok: false`
   * with the reason — a wrong clause rewritten silently is worse than a replacement that declines.
   */
  replace: (oldText: string, newText: string) => Promise<BridgeResult>;
  /**
   * The same swap, with revision marking turned OFF for the duration.
   *
   * Separate from `replace` rather than a flag on it, because the two are different promises to a
   * reader of the contract: one leaves a revision the other side can see and accept, the other
   * leaves the document reading as though it always said this. The menu row that asks for it says
   * so in those words, and nothing else in the pane can reach it.
   */
  replaceUntracked: (oldText: string, newText: string) => Promise<BridgeResult>;
  /**
   * Anchors a Word comment to the passage `anchorText` names.
   *
   * A comment, not an edit: the document's own wording is untouched and what is added is visible
   * to anyone who opens the file. That is why nothing here carries the composer's internal /
   * counterparty distinction — Word has no counterpart for it, and honouring it silently would be
   * telling a reader something private that is not.
   */
  comment: (anchorText: string, text: string) => Promise<BridgeResult>;
  /** The whole document as plain text, for anything that has to reason over it. */
  documentText: () => Promise<BridgeResult>;
  /** The document's pending revisions, for an analysis that weighs what the other side changed. */
  trackedChanges: () => Promise<BridgeResult>;
  /** Each paragraph's words and the number Word draws before it: `data` is `{ paragraphs }`. */
  paragraphs?: () => Promise<BridgeResult>;
}
