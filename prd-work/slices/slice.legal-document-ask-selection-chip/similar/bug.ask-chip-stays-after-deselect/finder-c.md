---
slice: slice.legal-document-ask-selection-chip
bug: bug.ask-chip-stays-after-deselect
finder: finder-c
angle: by thing
kind_of_miss: a selection-fed chip or quote with no rule for when it goes
---

| place | why it may be the same miss |
|---|---|
| screen.request-page.comment-on-selection | drawn the same way the Ask chip was: `fe:clavia/intake/RequestPage.tsx "{selected && legal && (" ` shows a "Comment" button beside selected text and opens a new thread's composer on the selected words. No page or rule (legal-comment's 00-about.md, or this screen row) says what happens to that button or the words it opened with once the selection goes away while the composer is still open — a click elsewhere in the document, or outside it — the same shape of gap write-prd action-page-writer left on legal-document.ask-in-pane before LB-541. |
| legal-comment.f.quote | the field that would hold the comment's quoted words is only ever described as filled "as the caller passed it" at send time (`be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json "quote: str(p.quote).take(400)"`); nothing on this page says whether the draft quote shown in the open composer (fed by the live selection, same as comment-on-selection above) tracks the selection or freezes it, or clears if the person deselects before pressing send. |
