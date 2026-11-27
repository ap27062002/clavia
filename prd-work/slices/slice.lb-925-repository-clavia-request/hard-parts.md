---
id: hard-parts.slice.lb-925-repository-clavia-request
kind: hard-parts
slice: slice.lb-925-repository-clavia-request
change: chg.2026-11-19.lb-925-repository-clavia-request
status: done
skill_version: git:746d10f06 files:882d9a07
---
<!-- TEMPLATE for <book>-work/slices/slice.lb-925-repository-clavia-request/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.lb-925-repository-clavia-request

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 3 |
| code | the code of the touched actions, at the newest version | finders/code.md | 3 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 1 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.request-gone-around-landing | a Clavia document whose request is deleted before or after it lands keeps a request id that points at nothing, and reads "—" like a pre-19-Nov document | the request delete's Repository step (legal-request.delete.r.also-deletes-the-repository-copy) is not built on QA, it finds documents by envelope ids, and a document that lands after the delete is never reached; the add page's touches name no legal-repository-document.l.request row, so no grid row asks what the add stores when the request is gone | book.1, book.3, code.3 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "ISBLANK({{ n_imp.outputs.properties.requestId }})" | out of slice: slice.legal-request-delete-repository-copy | kept |
| hp.rules-bundle-the-certificate | the add rule and the read rule each hold the certificate too, so neither rule is wholly built by this slice | write-back must not mark legal-repository-document.add.r.a-clavia-document-takes-its-request-and-certificate or legal-repository-document.r.the-read-says-what-the-request-is as today until the certificate half lands | book.2 | legal-repository-document.r.the-read-says-what-the-request-is | out of slice: slice.lb-925-repository-clavia-certificate | kept |
| hp.exports-not-saved | the backend that stores and returns the request is live on QA only; the saved exports (object v3, Import v13, Check v14, Get v8) have no request | a move or rebuild from the saved exports would put back versions with no request, and every Clavia document would read "—" with no error | code.1 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "requestId: str(v('rid'))" | proof: the saved exports of the object, Import, Check and Get in backend/entities carry the request field and the three read fields | kept |
| hp.empty-read-looks-like-older | a Get that sends no request fields looks on screen the same as a document that landed before 19 Nov | a screen-only proof cannot tell a broken read from legal-repository-document.r.an-older-clavia-document-has-no-request | code.2 | fe:data/repository.ts "if (!requestNumber) return { requestNumber: ''" | proof: for a Clavia document that landed after 19 Nov, the Get reply carries requestNumber, requestExists and requestCanOpen | kept |
| hp.no-access-unreachable | the no-access message is built on the page but no rule of the book makes a person who opens a Repository document unable to open its request | every Legal user who may open a Repository document may read every request (finding F-2026-11-19-925101), so the toast branch has no proof row and requestCanOpen may always be true | findings.1 | findings:part-6-vault.md "cannot be reached from the book's own rules" | legal-repository-document.add.k.request-not-openable; q.legal-repository-document-who-may-not-open-its-request | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.exports-not-saved |
| Scale and read limits | does not apply: the request half adds one lookup of one request by id; the scale finder found no read limit a touched action reaches |
| Abuse | does not apply: nobody types or edits the request; it is set once by the add and only read |
| Who may do it | hp.no-access-unreachable |
| How it reaches people | does not apply: the change sends nothing; it shows a link on a page |
| Links to other things | hp.request-gone-around-landing |
| History that must survive a delete | does not apply: the add writes no history row (legal-repository-document.history.none), and the request id is not personal |
| People part way through | does not apply: a new document has nobody waiting on it, and the field is set once when it lands |
| Different behaviour per kind | hp.rules-bundle-the-certificate |
| Two things at the same time | hp.request-gone-around-landing |
| A trigger or timer that runs twice | does not apply: a repeated completion event adds nothing twice (envelope and document key), so the request is stored once |
| Old data and the move to the new rule | hp.empty-read-looks-like-older |
