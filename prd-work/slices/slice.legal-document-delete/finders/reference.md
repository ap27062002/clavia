---
finder: reference
slice: slice.legal-document-delete
status: done
---

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| reference.1 | A list read that still returns the document after Delete answered ok is not always stale: for a document whose delete stops part way, the PM's pattern is that the document comes back on the list with a message, so a person can press Delete again. Hiding every returned copy would hide that real "could not be fully deleted" state. | The change keeps the deleted document out of the Documents tab even when the next read still returns it. The build must tell a late or stale read apart from a document that is really still there after a delete that stopped part way, or a half-done delete shows as done with no way to retry. The PM answer is for a Repository document; the PM has said nothing for a request's document, so the same case on the request page has no rule. | pm:answers.md "the document comes back on the list" ; pm:answers.md "the delete retries automatically for a bounded number" |
| reference.2 | Which moment counts as "Delete answered ok" is not settled by the PM words: one answer keeps a 10-second window after a toast, the next says a delete is confirmed by an alert before it runs, not undone after. If a toast window is still live, the document leaves the tab at once and then comes back on Undo, or the server delete lands 10 seconds after the row is already gone. | The change ties removal from the tab to the delete call's ok answer. If the request page still runs a timed toast with Undo, "at once" happens at a different moment from the real delete, and a stale read during that window can show the document again or hide one the person undid. | pm:answers.md "the 10-second window is enough" ; pm:answers.md "confirmed before it runs rather than undone after" |

Searched prd-work/pm/answers.md and every prd-work/pm/request-*.md for delete, Documents tab, document list, stale, reload, refresh and disappear. The PM confirms the target outcome (pm:answers.md "the document disappears from the app") but says nothing about a late, stale or failed list read on the request page; the two rows above are the only PM words that bear on it.
