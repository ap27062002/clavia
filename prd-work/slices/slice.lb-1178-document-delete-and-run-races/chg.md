---
id: chg.2026-11-30.document-delete-and-run-races
kind: change
title: A document's delete takes its runs and copies, and two opens or two runs at once share one file or contract
slice: slice.lb-1178-document-delete-and-run-races
status: open
---

# A document's delete takes its runs and copies, and two opens or two runs at once share one file or contract

## 1. Why
The QA loop found four rules the backend broke (LB-1178, LB-1322, LB-1142, LB-1180). Engineering (Harshal Kotti)
decided and built each on QA on 2026-11-30; the book now says so.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.where-a-run-is-kept | changed | part-4-requests/legal-document/run-playbook.md | backend sources for the key and the delete; why: t.01, t.05 |
| legal-document.delete.r.a-delete-erases-every-versions-editable-doc | changed | part-4-requests/legal-document/delete.md | built, status today; why: d.01 |
| legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased | changed | part-4-requests/legal-document/delete.md | out-of-date sentence replaced, difference named; why: d.02 |
| legal-document.open-in-editor.r.a-documents-file-is-made-once | changed | part-4-requests/legal-document/open-in-editor.md | built, status today; why: t.06 |
| legal-document.delete~legal-document.l.artifact | changed | part-4-requests/legal-document/delete.md | the doc record is erased in the run; why: t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.document-delete-and-run-races
why: four backend fixes engineering built on QA on 2026-11-30
decisions: [dec.2026-11-30.a-document-delete-takes-its-runs-in-the-same-run, dec.2026-11-30.a-delete-erases-each-versions-doc-record, dec.2026-11-30.a-second-open-at-once-joins-the-first-file, dec.2026-11-30.a-run-contract-key-comes-from-reader-document-and-playbook]
added: []
changed: [legal-document.run-playbook.r.where-a-run-is-kept, legal-document.delete.r.a-delete-erases-every-versions-editable-doc, legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased, legal-document.open-in-editor.r.a-documents-file-is-made-once, legal-document.delete~legal-document.l.artifact]
removed: []
```

The rule sentences of where-a-run-is-kept and a-documents-file-is-made-once do not change; their sources and status do.

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.where-a-run-is-kept · Where a run on a request's document is stored
**When** a run finishes, **the system shall** keep it as the Word add-in keeps one: the same analysis automation writes one `OBJ_lb_contract` per reader, document and playbook, its source the request, naming the document and the version it read, with its review clause rows, and a later run by the same reader of the same playbook on the same document updates that contract; the pane **shall not** reopen it after a reload; **when** the document is deleted, its runs' contracts and their review clause rows **shall** be deleted with it.

### part-4-requests/legal-document/delete.md, 2. Rules

#### legal-document.delete.r.a-delete-erases-every-versions-editable-doc · A delete erases every version's editable doc too
**When** someone who may delete it (legal-document.delete.r.only-legal-may-delete) deletes a document, **the system shall** erase every version's own editable doc with it, the newest version's live doc among them, in the same run and before the document row goes, so a run that stops part way can be run again and finishes the rest, as legal-document.delete.r.a-delete-takes-the-threads-and-the-row does. The platform still has no doc delete call (Naman Kumar confirmed none: `DELETE /api/doc` answers 405), so the run deletes each version's doc record (`e_artifact_doc`, found by the version's handle); once it is gone, a read or a write of that handle answers 404 for everyone. Built on QA on 2026-11-30 (dec.2026-11-30.a-delete-erases-each-versions-doc-record): Legal Document | Change (`6add049ef14ba609d4f9200e`) v34, deployment 24. Evidence: test run 6b0c92bda101da58109db6cf erased both copies, and the Doc API reads after it (6b0c92d791f33f70ab7e2695, 6b0c92d8a101da58109dbfcf, 6b0c92daa101da58109dbffd, 6b0c92dba101da58109dc04e) each answered 404. A document deleted before that deploy keeps its copies (F-2026-11-30-861134).

#### legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased · A delete goes ahead while the platform cannot erase a version's copy
**If** someone who may delete it (legal-document.delete.r.only-legal-may-delete) deletes a document and the platform cannot erase one of its versions' editable copies, **then the system shall** still delete the document as legal-document.delete.r.a-delete-takes-the-threads-and-the-row says, so it leaves the app and nobody can open its copies from the app, and **shall** leave each copy with its saved history inside the platform until the platform supports a doc delete, when it is purged. The platform has no supported doc delete call (Naman Kumar confirmed none: `DELETE /api/doc` answers 405); since 2026-11-30 the delete erases each version's doc record instead (legal-document.delete.r.a-delete-erases-every-versions-editable-doc). When that erase itself fails, the run on QA now stops before the document row goes, which is not what this rule says; that difference waits on a person (F-2026-11-30-927783). Built on QA on 2026-11-14: Legal Document | Change (`6add049ef14ba609d4f9200e`) deployed v9 (saved v10) no longer refuses such a delete, and still refuses while a version is out for signature. Evidence: test run 6af75d4bebff035f1a4f96a9 (a three-version document deleted), live run 6af75e11ebff035f1a500b35, and the envelope-out refusal 6af75d32ebff035f1a4f7af8. The delete is permanent: a restore answers "A deleted document cannot be brought back.". Each version's working Word file still stays in the request's SharePoint folder (legal-document.delete.r.each-versions-word-file-on-delete is not built: f.2026-11-14-the-platform-has-no-doc-delete).

### part-4-requests/legal-document/open-in-editor.md, 2. Rules

#### legal-document.open-in-editor.r.a-documents-file-is-made-once · A document's editor file is made once and reused after
**When** a document is opened in an editor and it has no `editor-file` yet, **the system shall** create one inside the request's folder, from the document's current version, and **shall** reuse the same file on every later open — so a second person opening the same document joins the same file rather than starting a second copy.

### part-4-requests/legal-document/delete.md, 4. Ripple

| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.delete~legal-document.l.artifact | legal-document.l.artifact | cascade | the app's handle to every version's editable doc goes with the row, so nobody can open a copy from the app; each version's doc record is erased in the same run, before the row (dec.2026-11-30.a-delete-erases-each-versions-doc-record); a copy that cannot be erased stays inside the platform to be purged (dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge) | legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased | decided | see legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased |
