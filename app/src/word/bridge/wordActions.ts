import { getLocatorBody } from './locatorBody';
import type { BridgeResult, GotoOptions, PlaybookBridge } from './types';
import { runOfficeJs, waitForWord } from './wordTools';

function documentText() {
  // the whole body, never get_doc_overview: on a large document that answers an outline, and the
  // analysis would confidently review the fraction that fitted.
  // The document as it stands, as Word's "No Markup" view shows it: `body.text` keeps the text of
  // every pending tracked DELETION, so a counterparty's "three (3)" -> "ten (10)" read as
  // "three (3)ten (10)" and the analysis called it a drafting error. getReviewedText("Current")
  // (WordApi 1.4) leaves deletions out; an older host reads `body.text`. Support is asked up front, so
  // a real failure (a lost context, a failed sync) still fails the read instead of silently
  // reviewing the text with its deletions.
  return runOfficeJs(
    'var body = context.document.body;\nbody.load("text");\n' +
      'var reviewed = Office.context.requirements.isSetSupported("WordApi", "1.4")\n' +
      '  ? body.getReviewedText("Current")\n  : null;\n' +
      'await context.sync();\n' +
      'var text = reviewed ? reviewed.value : body.text || "";\n' +
      'return { text: text, length: text.length };',
  );
}

// Each paragraph's words and the number Word draws before it (LB-644): `body.text` leaves out
// automatic numbering, so the review list reads it here. Two syncs, one for the paragraphs and
// one for the list items; a host without lists (WordApi 1.3) answers every number as ''.
// The words are the paragraph as it reads now, without pending deletions, as the apply engine reads
// it (B2.10b): `p.text` keeps the other side's deleted words, and an add after such a paragraph
// wrote them back in as insertions of ours. A host without getReviewedText (WordApi 1.4) reads p.text.
export const PARAGRAPHS_CODE =
  'var paras = context.document.body.paragraphs;\nparas.load("items/text,items/isListItem");\nawait context.sync();\n' +
  'var current = null;\n' +
  'if (Office.context.requirements.isSetSupported("WordApi", "1.4")) {\n' +
  '  try {\n    current = paras.items.map(function (p) { return p.getReviewedText("Current"); });\n    await context.sync();\n' +
  '  } catch (error) { current = null; }\n}\n' +
  'var lists = paras.items.map(function (p) {\n' +
  '  if (!p.isListItem) return null;\n  var item = p.listItemOrNullObject;\n  item.load("listString");\n  return item;\n});\n' +
  'try { await context.sync(); } catch (error) { lists = []; }\n' +
  'return { paragraphs: paras.items.map(function (p, i) {\n' +
  '  var item = lists[i];\n' +
  '  var text = current ? String(current[i].value || "").replace(/\\r$/, "") : p.text || "";\n' +
  '  return { text: text, list: item && !item.isNullObject ? String(item.listString || "") : "" };\n' +
  '}) };';

function paragraphs() {
  return runOfficeJs(PARAGRAPHS_CODE);
}

type TrackedChangesReader = () => Promise<{ changes?: unknown }>;

// The add-in's Word bundle publishes `getTrackedChanges`, which pairs a deletion with its insertion
// into one `replacement`. The analysis was written against that shape, so it is preferred.
async function trackedChanges(): Promise<BridgeResult> {
  await waitForWord();
  const fromBundle = (window as { getTrackedChanges?: TrackedChangesReader }).getTrackedChanges;
  if (typeof fromBundle === 'function') {
    // a bundle reader that throws falls through to Word's own list rather than failing the run
    const changes = await fromBundle().then(
      (answer) => answer.changes,
      () => undefined,
    );
    if (Array.isArray(changes)) return { ok: true, error: null, data: { changes } };
  }
  // getTrackedChanges needs WordApi 1.6; an older host has none to report rather than failing the run
  return runOfficeJs(
    'var changes = [];\ntry {\n' +
      '  var tracked = context.document.body.getTrackedChanges();\n' +
      '  tracked.load("items/type,items/author,items/date,items/text");\n  await context.sync();\n' +
      '  changes = tracked.items.map(function (change) {\n' +
      '    return { kind: change.type, author: change.author, date: change.date, text: change.text };\n' +
      '  });\n} catch (error) {\n  changes = [];\n}\nreturn { changes: changes };',
  );
}

function refused(error: string): Promise<BridgeResult> {
  return Promise.resolve({ ok: false, error, data: null });
}

// what `strict` asks a paragraph to hold of the words looked for: most of them (B5.5)
const STRICT_SHARE = 0.6;

async function goto(text: string, options: GotoOptions = {}) {
  if (!text) return refused('no text to look for');
  const needle = { key: 'goto', source: text, ...(options.strict ? { minShare: STRICT_SHARE } : {}) };
  const result = await runOfficeJs(getLocatorBody([needle], 'goto'));
  if (!result.ok) return result;
  const hit = (result.data as { status?: string }[] | null)?.[0];
  if (hit?.status === 'located') return { ok: true, error: null, data: hit };
  return {
    ok: false,
    error: `that clause was not found in the document (${hit?.status ?? 'no result'})`,
    data: hit ?? null,
  };
}

// The paragraph at a place, as PARAGRAPHS_CODE lists them (LB-895): where a missing clause goes has
// no words of its own to look for, so it is found by its place.
export const selectParagraphCode = (index: number) =>
  'var paras = context.document.body.paragraphs;\nparas.load("items");\nawait context.sync();\n' +
  `var paragraph = paras.items[${String(Math.trunc(index))}];\n` +
  'if (!paragraph) return { status: "not-found" };\n' +
  'paragraph.select();\nawait context.sync();\nreturn { status: "located" };';

async function selectParagraph(index: number) {
  if (!Number.isInteger(index) || index < 0) return refused('no paragraph to go to');
  const result = await runOfficeJs(selectParagraphCode(index));
  if (!result.ok) return result;
  const status = (result.data as { status?: string } | null)?.status;
  if (status === 'located') return { ok: true, error: null, data: result.data };
  return { ok: false, error: 'that paragraph is no longer in the document', data: result.data };
}

export const WORD_ACTIONS: Omit<PlaybookBridge, 'available'> = {
  documentText,
  paragraphs,
  trackedChanges,
  goto,
  selectParagraph,
};
