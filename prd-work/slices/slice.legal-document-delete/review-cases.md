---
slice: slice.legal-document-delete
round: 1
status: done
checked: [legal-document.delete~legal-document.l.artifact]
skill_version: git:746d10f0 files:882d9a07
---

# Review of cases: slice.legal-document-delete, round 1

Rows checked: 1 (one-way rows checked: 0 of 0). Section 1 names no "no one is part way through" row. The 6 rows that are not one-way, numbered in file order from section 3 to section 7 (5 ripple, then 1 other), give number 5: legal-document.delete~legal-document.l.artifact.

Checked legal-document.delete~legal-document.l.artifact (cascade, two-way). The book row says the same: book:part-4-requests/legal-document/delete.md "the app's handle to every version's editable doc goes with the row". The rule it cites holds as stated: book:part-4-requests/legal-document/delete.md "still delete the document as legal-document.delete.r.a-delete-takes-the-threads-and-the-row says". After the change: the change is screen only. It hides the id only once the delete answers ok: fe:clavia/intake/RequestPage.tsx "setDeletedDocIds((ids) => new Set(ids).add(d.id))". A delete refused while a version is out for signature throws before that line, so the document stays and so does its handle. With the document filtered out, `useDocumentVersions(docRows)` no longer reads its versions, which fits a handle that is gone. The door is right: no send, no people part way through, no stored shape, and no delete beyond the decided one. No finding.

Outside sample: I read the other 5 rows against the book's Ripple table and the screen code. The 4 other ripple rows match the book row and cite the right rule. The other row's quote is found at fe:clavia/intake/RequestPage.tsx "docs.find((d) => d.id === docId) ?? docs[0]". No wrong row seen.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
