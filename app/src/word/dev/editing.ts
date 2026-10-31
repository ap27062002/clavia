// Typing into the fake document on the Word test page, as a person typing in Word would: over the
// selection, tracked when Track Changes is on, under the author the page says is typing.

import type { FakeDocument } from './fakeWord';

function byWhom(doc: FakeDocument, author: string) {
  return doc.isTracking ? author : undefined;
}

export function typeText(doc: FakeDocument, text: string, author: string) {
  const { start, end } = doc.selection;
  const by = byWhom(doc, author);
  const written =
    start === end ? doc.insertText(start, text, by) : doc.replaceText({ start, end }, text, by);
  doc.setSelection({ start: written.end, end: written.end });
}

/** Backspace (`back`) or Delete. A tracked deletion stays on the page, so the cursor steps over it. */
export function deleteAtCursor(doc: FakeDocument, back: boolean, author: string) {
  const { start, end } = doc.selection;
  const by = byWhom(doc, author);
  let span = { start, end };
  if (start === end) span = back ? { start: start - 1, end: start } : { start, end: start + 1 };
  if (span.start < 0 || span.end > doc.length - 1) return;
  const kept = doc.keep({ ...span });
  const lengthBefore = doc.length;
  doc.deleteChars(kept.start, kept.end, by);
  doc.forget(kept);
  // characters still there (struck through): the cursor goes before them on Backspace, after on Delete
  const stayed = doc.length === lengthBefore;
  const at = stayed ? (back ? kept.start : kept.end) : kept.start;
  doc.setSelection({ start: at, end: at });
}

export function moveCursor(doc: FakeDocument, step: number) {
  const { start, end } = doc.selection;
  const from = step < 0 ? start : end;
  const at = start === end ? from + step : from;
  doc.setSelection({ start: at, end: at });
}
