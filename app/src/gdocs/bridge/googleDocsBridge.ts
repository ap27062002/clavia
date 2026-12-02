import type { BridgeResult, GotoOptions, PlaybookBridge } from '@/word/bridge/types';
import { lcsLen } from '@/word/engine/text/lcs';
import { wordKeys } from '@/word/engine/text/tokens';

import { INLINE } from '../engine/apply';
import { documentText, paragraphList, trackedChanges } from '../engine/model/docText';
import { type DocModel, type GParagraph, readModel } from '../engine/model/readModel';
import { rangeAt } from '../engine/requests/build';
import { classifyFailure, errorText } from '../engine/errors';
import type { DocsTransport } from './transport';

// The Word bridge's reads and moves (word/bridge/wordActions.ts) over the open Google Doc: the
// same answers in the same shapes, so the host and the analysis read either the same way.

const ACCEPTED = { includeTabsContent: true, suggestionsViewMode: 'PREVIEW_SUGGESTIONS_ACCEPTED' } as const;

const ok = (data: unknown): BridgeResult => ({ ok: true, error: null, data });

function failure(error: unknown): BridgeResult {
  return { ok: false, error: errorText(error), data: null, ...(classifyFailure(error) === 'unanswered' ? { unanswered: true } : {}) };
}

// what `strict` asks a paragraph to hold of the words looked for (wordActions.ts, B5.5)
const STRICT_SHARE = 0.6;

/**
 * The paragraphs a text is in, by the Word locator's rule (word/bridge/locatorBody.ts, which is a
 * script for Word and cannot run here): the paragraph holding most of its words in order, grown
 * over the neighbours still mostly made of them.
 */
export function findText(model: DocModel, text: string, options: GotoOptions = {}): { first: number; last: number } | 'too-short' | 'not-found' {
  const needle = wordKeys(text);
  if (needle.length < 3) return 'too-short';
  const wanted = new Set(needle);
  const keys = model.paragraphs.map((paragraph) => wordKeys(paragraph.current.text));
  let best: { at: number; hit: number; fit: number } | undefined;
  keys.forEach((words, at) => {
    if (words.filter((word) => wanted.has(word)).length < Math.min(3, needle.length)) return;
    const hit = lcsLen(needle, words);
    const fit = hit / Math.max(1, words.length);
    if (!best || hit > best.hit || (hit === best.hit && fit > best.fit)) best = { at, hit, fit };
  });
  const needed = Math.max(Math.min(5, Math.ceil(needle.length * 0.3)), options.strict ? Math.ceil(needle.length * STRICT_SHARE) : 0);
  if (!best || best.hit < needed) return 'not-found';
  const share = (words: string[]) => (words.length ? words.filter((word) => wanted.has(word)).length / words.length : 0);
  const same = (at: number) => {
    const here = model.paragraphs[best?.at ?? 0];
    const there = model.paragraphs[at];
    return there.tabId === here.tabId && there.segmentId === here.segmentId && there.cell === here.cell;
  };
  let first = best.at;
  let last = best.at;
  while (first > 0 && same(first - 1) && keys[first - 1].length && share(keys[first - 1]) >= 0.6) first--;
  while (last < keys.length - 1 && same(last + 1) && keys[last + 1].length && share(keys[last + 1]) >= 0.6) last++;
  return { first, last };
}

/** The range of whole paragraphs, without the last one's paragraph mark. */
const rangeOf = (first: GParagraph, last: GParagraph) =>
  rangeAt({ tabId: first.tabId, ...(first.segmentId ? { segmentId: first.segmentId } : {}) }, first.start, Math.max(first.start, last.mark.at));

/** The open Google Doc as a PlaybookBridge, over a transport. */
export function googleDocsBridge(docs: DocsTransport | undefined): PlaybookBridge & { selectionText: () => Promise<string> } {
  const read = async () => readModel(await (docs as DocsTransport).get(INLINE));
  const guarded = (body: () => Promise<BridgeResult>) => async (): Promise<BridgeResult> => {
    if (!docs) return { ok: false, error: 'Google Docs is not available', data: null };
    try {
      return await body();
    } catch (error) {
      return failure(error);
    }
  };
  return {
    available: Boolean(docs),
    // Google's own "suggestions accepted" rendering: no struck words in the text the analysis reads
    documentText: guarded(async () => {
      const text = documentText(readModel(await (docs as DocsTransport).get(ACCEPTED)));
      return ok({ text, length: text.length });
    }),
    trackedChanges: guarded(async () => ok({ changes: trackedChanges(await read()) })),
    // the inline read, so a paragraph's place is the one the engine counts (clause.paragraphIndex)
    paragraphs: guarded(async () => ok({ paragraphs: paragraphList(await read()) })),
    goto: (text: string, options: GotoOptions = {}) =>
      guarded(async () => {
        if (!text) return { ok: false, error: 'no text to look for', data: null };
        const model = await read();
        const hit = findText(model, text, options);
        if (typeof hit === 'string') return { ok: false, error: `that clause was not found in the document (${hit})`, data: { status: hit } };
        // the add-on selects in a tab's body only (Code.gs claviaSelect): a header's or a footer's
        // indexes count from its own start, so its words would select body words at those indexes.
        // Refused, never moved to the body paragraph that matches next best
        if (model.paragraphs[hit.first].place !== 'body') {
          return { ok: false, error: `that clause is in the document's ${model.paragraphs[hit.first].place}, which Go to cannot select`, data: { status: 'not-in-body' } };
        }
        await (docs as DocsTransport).select(rangeOf(model.paragraphs[hit.first], model.paragraphs[hit.last]));
        return ok({ status: 'located', ...hit });
      })(),
    selectParagraph: (index: number) =>
      guarded(async () => {
        if (!Number.isInteger(index) || index < 0) return { ok: false, error: 'no paragraph to go to', data: null };
        const paragraph = (await read()).paragraphs[index];
        if (!paragraph || paragraph.place !== 'body') return { ok: false, error: 'that paragraph is no longer in the document', data: { status: 'not-found' } };
        await (docs as DocsTransport).select(rangeOf(paragraph, paragraph));
        return ok({ status: 'located' });
      })(),
    selectionText: async () => (docs ? docs.selectionText() : ''),
  };
}
