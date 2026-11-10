---
slice: slice.legal-document-ask-selection-chip
bug: bug.ask-chip-stays-after-deselect
finder: finder-b
angle: by code
kind_of_miss: a selection-fed chip or quote with no rule for when it goes
---

| place | why it may be the same miss |
|---|---|
| screen.request-page.comment-on-selection | `useSelectionComment` in `fe:clavia/intake/CommentsPane.tsx` keeps a `selected` quote (the floating Comment button over the document) and clears it only on `selectionchange` when `getSelection()?.isCollapsed`: `fe:clavia/intake/CommentsPane.tsx "const onChange = () => { if (getSelection()?.isCollapsed) setSelected(null) }"`. It never checks whether the new selection is still inside `page` the way the fixed `documentSelection` now does — selecting words anywhere else that is not collapsed (the reply textarea, a sidebar label, the request title) leaves the old quote and button showing even though nothing in the document is selected any more. The book's own row for this control, `screen.request-page.comment-on-selection`, says only "opens a new thread's composer on the selected words" and has no rule for when the button/quote goes once the words are deselected — the same gap the Ask Clavia rule just got. |
| screen.playbook-comments-pane | `useClauseSelection` in `fe:clavia/playbooks/PlaybookComments.tsx` drives the same floating "+ Comment" offer on a playbook clause and has the identical shape: `fe:clavia/playbooks/PlaybookComments.tsx "const onChange = () => { const field = document.activeElement; if (field instanceof HTMLTextAreaElement \|\| field instanceof HTMLInputElement) return; if (getSelection()?.isCollapsed) setSelected(null) }"`. Like the pre-fix `webHost.ts`, any focused text field (not just the comment composer) is read as "the reader is still pointing at the clause" and the selection is kept, and any other non-collapsed selection outside the sheet is not checked for containment either. `screen.playbook-comments-pane` (`fe:clavia/playbooks/PlaybookComments.tsx "export function PlaybookCommentsPane({"`) is the nearest book id; the book is silent on this control altogether — it has no rule at all for when the selected-clause quote and Comment button should go. |
