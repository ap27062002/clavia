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
  goto: (text: string, options?: GotoOptions) => Promise<BridgeResult>;
  /** The whole document as plain text, for anything that has to reason over it. */
  documentText: () => Promise<BridgeResult>;
  /** The document's pending revisions, for an analysis that weighs what the other side changed. */
  trackedChanges: () => Promise<BridgeResult>;
  /** Each paragraph's words and the number Word draws before it: `data` is `{ paragraphs }`. */
  paragraphs?: () => Promise<BridgeResult>;
  /** Selects the paragraph at this place (from 0, as `paragraphs` lists them) and scrolls to it. */
  selectParagraph?: (index: number) => Promise<BridgeResult>;
}

/** How strict `goto` is about what counts as the text found. */
export interface GotoOptions {
  /**
   * Only a paragraph holding most of the words counts: for a clause chip, whose clause may be gone
   * since Clavia named it, so that nothing is selected rather than something else (B5.5).
   */
  strict?: boolean;
}
