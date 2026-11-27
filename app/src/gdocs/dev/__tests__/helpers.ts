// Shared set-up for the fake Google Docs tests: a fresh sample NDA and the clause cards that point at it.

import type { EngineClause } from '@/word/engine/types';

import { FakeGoogleDoc, sampleDoc, TERM, TERM_NEW } from '../fakeDocs';

export interface Open {
  doc: FakeGoogleDoc;
  docs: ReturnType<FakeGoogleDoc['transport']>;
}

export function open(doc: FakeGoogleDoc = sampleDoc()): Open {
  return { doc, docs: doc.transport() };
}

/** A card whose proposal rewrites one clause: the redline is the clause as the document reads it. */
export const card = (id: string, title: string, now: string, proposed: string, extra: Partial<EngineClause> = {}): EngineClause => ({
  id,
  title,
  diffHtml: now,
  clauseText: now,
  proposedText: proposed,
  recommendation: 'counter',
  ...extra,
});

export const term = (extra: Partial<EngineClause> = {}) => card('term', 'Term', TERM, TERM_NEW, extra);

/** Everything a reader sees: the marked-up body, the pending suggestions by author, the comments. */
export const looksOf = (doc: FakeGoogleDoc) => ({
  markup: doc.markup(),
  suggestions: doc.pendingSuggestions().map((suggestion) => suggestion.author),
  comments: doc.comments().map((comment) => `${comment.content}@${comment.on}`),
});
