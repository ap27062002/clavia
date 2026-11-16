// The contract between the pane and the Word engines. An engine never reads React state: it is
// handed the clause and the records so far, and answers the outcome and the records to keep.

export type EngineLevel = 'success' | 'info' | 'warning' | 'error';

/** One clause as the engines need it. */
export interface EngineClause {
  id: string;
  title: string;
  /**
   * The analysis's redline of the shown wording: red removes, blue adds. Dropping the blue gives
   * the clause as the DOCUMENT reads it, the only verbatim copy the engines can locate it by.
   */
  diffHtml: string;
  /** The analysis's reading of the clause: a fallback locator only, often a paraphrase. */
  clauseText?: string;
  /** The proposal: the chosen position's wording. */
  proposedText?: string;
  /**
   * The whole document as the playbook run read it, when the pane still holds it. A clause whose
   * paragraph no longer reads as it did then changed since the run (typed in, a change accepted, or
   * applied to first), and the apply is refused rather than writing over it
   * (legal-document.apply-suggestion.r.a-changed-clause-is-refused).
   */
  documentAtRun?: string;
  /**
   * Where the clause starts, as a paragraph's place in the document, when the pane knows it: the
   * paragraph a missing clause is added after (LB-895, LB-896). A paragraph there that reads as the
   * clause wins over a copy, or a look-alike, elsewhere.
   */
  paragraphIndex?: number;
  /**
   * The apply only adds paragraphs after the clause's paragraph and writes nothing into it: a
   * missing clause's add (B2.10b). A plan that would change that paragraph is refused.
   */
  addsAfter?: boolean;
  /**
   * With `addsAfter`, the place of the paragraph whose style and font the first added paragraph
   * takes: the section heading a new section's heading follows. Unset, it reads as the paragraph
   * it was added after.
   */
  headingFrom?: number;
  /** The reader's own edit of the proposal; wins over it, and '' means delete the clause. */
  editedText?: string;
  /** The analysis's reason, the default comment for "Apply with comment". */
  rationale?: string;
  /** accept | reject | counter | not_available, as the analysis wrote it. */
  recommendation?: string;
}

/**
 * What an apply, undo or accept left behind for one clause. The apply's entry is keyed by the
 * clause id, an accept's by `accept:<id>`, so an undo of one never touches the other.
 */
export interface ClauseRecord {
  status: string;
  level: EngineLevel;
  code: string;
  reason: string;
  diag: string;
  /** Extra fields an engine keeps for its own undo (paragraph, srcHash, commentText, after-state). */
  [detail: string]: unknown;
}

export type ClauseRecords = Record<string, ClauseRecord>;

export interface EngineOutcome {
  /** Which message to show; the pane turns it into words. */
  code: string;
  level: EngineLevel;
  /** The records to keep from now on: the input with this clause's entry written or cleared. */
  records: ClauseRecords;
}

export type ApplyMode = 'tracked' | 'untracked' | 'tracked+comment' | 'untracked+comment';

export const acceptRecordKey = (clauseId: string) => `accept:${clauseId}`;

/**
 * Whether a records key belongs to an accept rather than to an apply. Read wherever the records are
 * walked as a whole, so the prefix is spelled once: an accept's entry has its own code vocabulary,
 * and anything reading it as an apply's answers about the wrong write.
 */
export const isAcceptRecordKey = (key: string) => key.startsWith(acceptRecordKey(''));
