---
id: chg.2026-11-16.lb-890-void-and-edit-only
kind: change
title: A document's ⋯ menu has one void, Void and Edit (LB-890)
status: done
---

# A document's ⋯ menu has one void, Void and Edit (LB-890)

## 1. Why
LB-890, from QA (Hitansh Chandra, 16 Nov): after a send for signature, a document's ⋯ menu shows
two voids, Void and Edit and Void signature request. He asked for Void and Edit only
(pm:answers.md "We only want - 'Void and Edit'"). Void signature request came into the menu with
LB-540 (dec.2026-11-10.signing-moves-to-the-document-row-and-menu); only that item goes. The build
is slice.request-page-doc-menu-one-void.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.doc-menu-void-signature | changed | screens/part-4-requests.md | gone from the menu on purpose; the row stays as the record, `no action: gone:`; why: pm:answers.md "We only want - 'Void and Edit'" |
| screen.request-page.doc-menu-void-and-edit | added | screens/part-4-requests.md | the Void and Edit menu item, which the book never had a row for, read from the code; now the menu's one void; why: pm:answers.md "We only want - 'Void and Edit'" |
| q.legal-request-doc-menu-one-void | added | part-4-requests/legal-request/00-about.md | the question, answered from the ticket; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-890-void-and-edit-only
why: LB-890, a document's ⋯ menu offers one void while its envelope is out, Void and Edit
decisions: [dec.2026-11-16.void-and-edit-is-the-one-void]
added: [screen.request-page.doc-menu-void-and-edit, q.legal-request-doc-menu-one-void]
changed: [screen.request-page.doc-menu-void-signature]
removed: []
```

The rows read as they are now written on their pages: the screen row in screens/part-4-requests.md,
and the question after q.legal-request-signing-moves-to-the-document-row-and-menu in
part-4-requests/legal-request/00-about.md.
