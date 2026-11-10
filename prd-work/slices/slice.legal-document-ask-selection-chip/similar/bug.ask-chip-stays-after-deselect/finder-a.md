---
slice: slice.legal-document-ask-selection-chip
bug: bug.ask-chip-stays-after-deselect
finder: finder-a
angle: by screen
kind_of_miss: a selection-fed chip or quote with no rule for when it goes
---

# Finder A: by screen

I walked every screens page (`prd/screens/part-*.md`) and every action page it points to, looking
for a screen control that is fed by something the person currently selects, highlights, quotes,
pins or attaches, and that shows as a chip, pill, quote or reference in a composer, comment box or
panel. For each one I asked whether the book says when that chip/quote/control goes away.

Grepping `chip`, `pill`, `quote`, `selected`, `selection`, `attach`, `pin` across every screens page
and the action pages they link to turns up one clear family and one grey-zone family:

- The chat composer's pills (`screen.composer.*`, `chat-thread.ask.r.*`) are **picked from a menu**,
  not fed by a live selection, and the book already says exactly when they go: flattened into the
  message text on send (`chat-thread.ask.r.pills-are-flattened-into-the-text`), or dropped by
  Backspace or the remove button (`screen.composer.backspace-eats-pill`,
  `screen.composer.pill-remove`). I did not list these; there is no missing rule here.
- The one other place a *live* selection in the document feeds a floating control and a quote is
  the comments pane's "Comment, on a small button beside selected text." This is the same shape as
  the bug: a UI element that exists only because something is currently selected, with no written
  rule for what happens when that selection changes before the element is used.

| place | why it may be the same miss |
|---|---|
| screen.request-page.comment-on-selection | "Comment, on a small button beside selected text ... opens a new thread's composer on the selected words" (`fe:clavia/intake/RequestPage.tsx "{selected && legal && ("`); the row is "no action" in `prd/screens/part-4-requests.md`. Exactly like the Ask Clavia chip, this control is fed by the document's live text selection, but the book never says what happens to the button or the words it would quote if the selection changes or is cleared before the person presses it — does the button disappear the moment nothing is selected, the same way the chip in `legal-document.ask-in-pane.r.the-selection-rides-as-a-chip` now must? |
| legal-comment | The thread-create action this button opens (`CommentsPane` `op: 'add'`) has no action page in the book at all (`prd/part-4-requests/legal-comment/00-about.md:1009`, "this book still has no action page naming it"; `f.comment-action-table-rows-need-a-caller-pass`). Because no page exists, there is also no rule for whether the composer that opens on the selected words keeps following the live selection, freezes the quote at the moment the button was pressed, or closes/clears if the selection is lost before Add is sent — the same question the Ask Clavia chip bug turned on, just one level further upstream (no page at all, rather than a page with an incomplete rule). |
| legal-comment.f.quote | The field that stores the captured quote ("the words of the document the comment is about, cut to the first 400 characters," `prd/part-4-requests/legal-comment/00-about.md:54`) is documented for Word-synced comments (`legal-comment.sync-comment`, anchored once created, with a rule for the words being deleted later) but never for the moment of capture from a live in-app selection via `screen.request-page.comment-on-selection`. Nearest id is the field itself; what is missing is a rule for what `quote` is set to if the person's selection changes between opening the composer and sending, since (unlike the Word-sync path) no action page covers this capture at all. |
