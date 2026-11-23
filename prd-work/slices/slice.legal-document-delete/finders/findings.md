---
finder: findings
slice: slice.legal-document-delete
status: done
---

# Hard parts found by reading: findings

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| findings.1 | The Documents tab is not the only open surface that lists the request's documents. The one-page Email with Outlook modal can hold the deleted document ticked, and its send is then refused with "That document is not on this request." The book does not say what the modal shows. The comments tab's document switcher lists the documents too. | The fix takes the document out of the tab's own list. A surface that keeps its own copy of the list (the email modal's ticks, the comments switcher) still offers the deleted document. The next press then fails on the server, and no book row says what that surface shows. | `findings:before-2026-11-15.md "a document deleted while the one-page Email"`; `findings:before-2026-11-15.md "That document is not on this request."`; `findings:part-4-requests.md "the document switcher's list opens above"` |
| findings.2 | After a delete answers ok, the deleted document's stored files still open. Uploaded version files still download, each version's editable doc stays in the platform's store (no doc delete exists), and the Word files stay on SharePoint because the remove step is gated off. | If the deleted document was the one open in the pane, nothing fails to tell the page it is gone. The Word view, the live doc and the `?atRev` words fallback all still load. So the page has to clear its selection and pane on the ok answer itself, or it keeps showing the document. A proof cannot check for "gone" by trying to fetch the file. | `findings:before-2026-11-15.md "The files of deleted documents still download."`; `findings:before-2026-11-15.md "a deleted document's per-version copies stay"`; f.2026-11-14-word-files-of-deleted-documents-stay-on-sharepoint |
| findings.3 | Other people's pages that are open on the same request keep showing the deleted document. The requester's page reads every document on the request through the same documents read, with no narrowing. | The change fixes only the page that sent the delete (it acts on Change's ok answer). A requester or a second lawyer with the request open still lists the document until their next documents read, and can press on it. legal-document.delete.k.changed-while-open does not say whether "the tab" means only the deleter's tab. | `findings:before-2026-11-15.md "so it lists every document on the request"`; `findings:before-2026-11-15.md "the requester's page no longer filters on"`; legal-document.delete.k.changed-while-open |

f.2026-11-21-a-deleted-document-needs-a-reload is left out. It names the bug itself and shows no hard part beyond it.
