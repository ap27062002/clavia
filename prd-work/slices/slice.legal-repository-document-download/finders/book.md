---
finder: book
slice: slice.legal-repository-document-download
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | `legal-repository-document.download.k.deleted-link` sends the row-menu and the details-page download to a rule whose wording ("the page that sent it shall show the document as deleted, with the way back to the list") and whose only worked example are both written for a page a person has OPEN, not for a row still sitting in the list that just asked to download. | `download.md`'s own case table says the deleted-link case is `legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends`, but that rule's one example (`legal-repository-document.delete.x.raj-edits-a-deleted-document`) is Raj's details page showing "Orbit SOW" as deleted with "← Repository"; there is no example of what a LIST ROW does when its own Download comes back refused as gone. Wiring the row menu straight to this rule with no row-specific case to copy leaves "show it as deleted" open to being read as "take the row out of the list" (blank, not deleted) rather than a deleted-looking row — exactly the ambiguity `conv.deleted-link.r.a-deleted-link-reads-as-deleted` exists to close ("never show a blank, a raw id, or an error that stops the screen"). | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends |

No row needed more than the book and conventions pages already cited: `legal-repository-document.download.md` itself names its only other "gone" case (`k.deleted-link`) and I traced that one pointer through to where it runs out of an example for this change's own screens.
