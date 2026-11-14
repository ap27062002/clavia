import { getLocatorBody } from './locatorBody';
import type { BridgeResult, PlaybookBridge } from './types';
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
export const PARAGRAPHS_CODE =
  'var paras = context.document.body.paragraphs;\nparas.load("items/text,items/isListItem");\nawait context.sync();\n' +
  'var lists = paras.items.map(function (p) {\n' +
  '  if (!p.isListItem) return null;\n  var item = p.listItemOrNullObject;\n  item.load("listString");\n  return item;\n});\n' +
  'try { await context.sync(); } catch (error) { lists = []; }\n' +
  'return { paragraphs: paras.items.map(function (p, i) {\n' +
  '  var item = lists[i];\n' +
  '  return { text: p.text || "", list: item && !item.isNullObject ? String(item.listString || "") : "" };\n' +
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

async function goto(text: string) {
  if (!text) return refused('no text to look for');
  const result = await runOfficeJs(getLocatorBody([{ key: 'goto', source: text }], 'goto'));
  if (!result.ok) return result;
  const hit = (result.data as { status?: string }[] | null)?.[0];
  if (hit?.status === 'located') return { ok: true, error: null, data: hit };
  return {
    ok: false,
    error: `that clause was not found in the document (${hit?.status ?? 'no result'})`,
    data: hit ?? null,
  };
}

export const WORD_ACTIONS: Omit<PlaybookBridge, 'available'> = {
  documentText,
  paragraphs,
  trackedChanges,
  goto,
};
