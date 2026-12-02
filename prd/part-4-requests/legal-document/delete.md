---
id: legal-document.delete
kind: action
thing: legal-document
verb: delete
title: Delete a document
feature: feat.intake-work.scope.tabs
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.delete-document]
started_by: []
touches: [legal-comment.l.document, legal-request.l.main-document, legal-email.l.document, legal-email.l.attachment-document, legal-document.l.artifact]
writes_fields: []
writes_history: [kind.legal-activity-ev.version]
edits_kinds: []
reads: []
status: conflict
old_ids: [legal-document.delete.r.todays-delete-sets-a-flag-and-the-toast-offers-undo, legal-document.delete.r.undo-is-the-only-way-back-and-has-no-control-of-its-own, legal-document.delete.x.delete-sets-the-flag, legal-document.delete.x.undo-after-the-toast-is-gone]
---

# Delete a document

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-delete.md](../../answers/legal-document-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
`Legal Document | Change`, called with `op: 'delete'`, first reads the caller's app roles and refuses
anyone without a Legal role. It then deletes the document's comment threads, then the document row
with every version on it, clears the request's main document when it named this one, and writes one
activity line, "deleted {title}". `op: 'restore'` is refused. Who may delete is now read as the Legal side:
the Legal access role, read against `legalSideRoleIds` in the settings row's `legalAccess`
(dec.2026-11-19.side-and-level-roles-given-by-six-teams, which answers
q.legal-request-whether-the-role-gated-actions-move-to-the-team for a document's Delete). Until the code
reads that role, its check is a gap. Since 2026-11-03 (LB-329) the server
does what [legal-document.r.a-documents-own-delete-is-permanent](00-about.md) decided, under
dec.2026-11-03.a-document-delete-is-permanent-and-legal-only.

Since LB-329 the screen asks first: Delete opens "Delete {title}?", which warns when the document
is out for signature or signed, and only its own Delete button sends the call. The toast that
follows offers no Undo. Delete is offered today only to a holder of the app's Legal role, as the server checks; the decided reading is the Legal side (legal-document.delete.r.only-legal-may-delete). The uploaded file of each version also stays in cloud storage
(`f.2026-11-03-delete-leaves-stored-files`).

## 2. Rules

#### legal-document.delete.r.a-missing-document-is-refused · A document that does not exist is refused
**If** `documentId` names no row, **the system shall** refuse with "no such document" and write nothing — the same refusal rename and restore both get, since all three ops share the one check. A document deleted since 2026-11-03 is one of these: its row is gone.

```rule
id: legal-document.delete.r.a-missing-document-is-refused
ears: unwanted
uses: []
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [legal-document.delete.x.no-such-document]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "if (!d.id) return [ok: false, error: 'no such document']"
```

#### legal-document.delete.r.only-legal-may-delete · Only someone with a Legal role may delete a document
**If** the caller holds none of the app's Legal roles, **the system shall** refuse the delete with "Only legal can delete a document." and write nothing. A failed roles read stops the run before anything is deleted.

```rule
id: legal-document.delete.r.only-legal-may-delete
ears: unwanted
uses: []
cases: [who-may]
states: [legal-document.s.live]
status: today
decision: dec.2026-11-03.a-document-delete-is-permanent-and-legal-only
questions: [q.legal-document-delete-who-may]
examples: [legal-document.delete.x.a-requester-cannot-delete]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "Only legal can delete a document."
  - pm:answers.md "only legal: a document's Delete is for whoever holds a Legal role"
```

**What this rule means now, and the gap.** Since dec.2026-11-19.side-and-level-roles-given-by-six-teams
"a Legal role" means the Legal side, as legal-request.r.a-person-is-one-team-and-one-role reads it. The run above reads the caller's app roles against ids it holds itself, so it does
not yet meet that reading.

#### legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete · A document hidden by the old flag refuses a second delete
**If** the document still carries `removed` true — only documents hidden before 2026-11-03 do — **the system shall** refuse a delete with "already deleted" and leave it as it is.

```rule
id: legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete
ears: unwanted
uses: [legal-document.f.removed]
cases: [outside]
states: [legal-document.s.removed]
status: today
decision: dec.2026-11-03.a-document-delete-is-permanent-and-legal-only
questions: [q.legal-document-delete-already-hidden]
examples: [legal-document.delete.x.already-deleted]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "if (d.removed == true) return [ok: false, error: 'already deleted']"
  - pm:answers.md "Leave them: documents hidden by the old flag before 2026-11-03 stay as they are"
```

#### legal-document.delete.r.a-delete-takes-the-threads-and-the-row · A delete takes the comment threads and the row with every version, for good
**When** someone who may delete it (legal-document.delete.r.only-legal-may-delete) deletes a document, **the system shall** delete every comment thread on it, then the document row with every version on it, clear `mainDocumentId` on the request when it named this document, and write one activity line reading "deleted {title}", in that order, so a run that stops part way can be run again and finishes the rest.

```rule
id: legal-document.delete.r.a-delete-takes-the-threads-and-the-row
ears: event
uses: [legal-document.f.versions]
cases: [outside]
states: [legal-document.s.live]
status: today
decision: dec.2026-11-03.a-document-delete-is-permanent-and-legal-only
questions: []
examples: [legal-document.delete.x.delete-takes-the-row]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "Delete its comment threads"
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "Delete the document"
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "properties.mainDocumentId"
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "what: 'deleted ' + str(d.title)"
```

#### legal-document.delete.r.a-delete-erases-every-versions-editable-doc · A delete erases every version's editable doc too
**When** someone who may delete it (legal-document.delete.r.only-legal-may-delete) deletes a document, **the system shall** erase every version's own editable doc with it, the newest version's live doc among them, in the same run and before the document row goes, so a run that stops part way can be run again and finishes the rest, as legal-document.delete.r.a-delete-takes-the-threads-and-the-row does. The platform still has no doc delete call (o.06: `DELETE /api/doc` answers 405), so the run deletes each version's doc record (`e_artifact_doc`, found by the version's handle); once it is gone, a read or a write of that handle answers 404 for everyone. Built on QA on 2026-11-30 (dec.2026-11-30.a-delete-erases-each-versions-doc-record): Legal Document | Change (`6add049ef14ba609d4f9200e`) v34, deployment 24. Evidence: test run 6b0c92bda101da58109db6cf erased both copies, and the Doc API reads after it (6b0c92d791f33f70ab7e2695, 6b0c92d8a101da58109dbfcf, 6b0c92daa101da58109dbffd, 6b0c92dba101da58109dc04e) each answered 404. A document deleted before that deploy keeps its copies (F-2026-11-30-861134).

```rule
id: legal-document.delete.r.a-delete-erases-every-versions-editable-doc
ears: event
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: [part-done]
states: [legal-document.s.live]
level: edge
status: today
decision: dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy
questions: [q.every-version-editable-history-and-delete]
examples: [legal-document.delete.x.every-versions-doc-goes]
proofs: []
sources:
  - pm:answers.md "deleting a document erases every version's copy"
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1322: every version's editable doc, before the row goes"
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "LB-1322: this version's editable doc"
```

#### legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased · A delete goes ahead while the platform cannot erase a version's copy
**If** someone who may delete it (legal-document.delete.r.only-legal-may-delete) deletes a document and the platform cannot erase one of its versions' editable copies, **then the system shall** still delete the document as legal-document.delete.r.a-delete-takes-the-threads-and-the-row says, so it leaves the app and nobody can open its copies from the app, and **shall** leave each copy with its saved history inside the platform until the platform supports a doc delete, when it is purged. The platform has no supported doc delete call (o.06: `DELETE /api/doc` answers 405); since 2026-11-30 the delete erases each version's doc record instead (legal-document.delete.r.a-delete-erases-every-versions-editable-doc). When that erase itself fails, the run on QA now stops before the document row goes, which is not what this rule says; that difference waits on a person (F-2026-11-30-927783). Built on QA on 2026-11-14: Legal Document | Change (`6add049ef14ba609d4f9200e`) deployed v9 (saved v10) no longer refuses such a delete, and still refuses while a version is out for signature. Evidence: test run 6af75d4bebff035f1a4f96a9 (a three-version document deleted), live run 6af75e11ebff035f1a500b35, and the envelope-out refusal 6af75d32ebff035f1a4f7af8. The delete is permanent: a restore answers "A deleted document cannot be brought back.". Each version's working Word file still stays in the request's SharePoint folder (legal-document.delete.r.each-versions-word-file-on-delete is not built: f.2026-11-14-the-platform-has-no-doc-delete).

```rule
id: legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased
ears: unwanted
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: [call-fails]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge
questions: [q.legal-document-delete-with-no-platform-doc-delete]
examples: [legal-document.delete.x.a-copy-that-cannot-be-erased]
proofs: []
sources:
  - pm:answers.md "the document disappears from the app and nobody can open its copies"
  - pm:answers.md "the copies' old saved history stays inside the platform and is purged once the platform supports it"
```

#### legal-document.delete.r.refused-until-every-copy-can-be-erased · Removed 2026-11-14: a delete was refused until every version's copy could be fully erased
**If** someone deleted a document and the platform could not fully erase one of its versions' editable copies, **then the system would** refuse the delete. The PM's "9B" of 2026-11-11 said so. He overruled it on 2026-11-14 (q.legal-document-delete-with-no-platform-doc-delete): legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased holds now. Kept as the record.

```rule
id: legal-document.delete.r.refused-until-every-copy-can-be-erased
ears: unwanted
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: [call-fails]
states: [legal-document.s.live]
level: edge
status: removed
decision: dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge
questions: []
examples: []
proofs: []
sources:
  - pm:answers.md "if the platform cannot fully erase a version's editable copy, deleting the document is refused until a full erase is possible"
```

The uploaded file each version came from is not its editable doc; it stays in cloud storage as a delete leaves it today (`f.2026-11-03-delete-leaves-stored-files`).

#### legal-document.delete.r.each-versions-word-file-on-delete · A delete removes each version's working Word file
**When** a document whose versions have working Word files in the request's folder is deleted, **the system shall** delete each version's working Word file from the request's folder in the same run, and a Word session open on one of them **shall** end with the file. Not built yet.

```rule
id: legal-document.delete.r.each-versions-word-file-on-delete
ears: event
uses: [legal-document.f.editor-file]
cases: [outside]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-11.a-delete-removes-each-versions-word-file
questions: [q.legal-document-delete-each-versions-word-file]
examples: [legal-document.delete.x.the-word-files-of-a-deleted-nda]
proofs: []
sources:
  - pm:answers.md "yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file"
  - pm:answers.md "deleting a document erases every version's copy"
```

#### legal-document.delete.r.nothing-brings-a-deleted-document-back · Nothing brings a deleted document back
**If** anyone asks to restore a document, **the system shall** refuse: a document that still exists answers "A deleted document cannot be brought back.", and one deleted since 2026-11-03 answers "no such document". The delete's toast offers no Undo (LB-329), so the app never asks.

```rule
id: legal-document.delete.r.nothing-brings-a-deleted-document-back
ears: unwanted
uses: []
cases: [outside]
states: [legal-document.s.removed]
status: today
decision: dec.2026-11-03.a-document-delete-is-permanent-and-legal-only
questions: [q.legal-document-delete-no-restore-after-the-toast]
examples: [legal-document.delete.x.undo-on-the-toast-fails]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "A deleted document cannot be brought back."
```

#### legal-document.delete.r.the-decided-rule-is-permanent-not-this · A document's own delete is decided to be permanent, confirmed before it runs, not undone after
**The system shall** be built so a document's own Delete asks for confirmation first — the same shape [legal-request.delete](../legal-request/delete.md) uses — and, once confirmed, destroys the row and every version on it for good, with no restore and no Undo toast afterwards. [legal-document.r.a-documents-own-delete-is-permanent](00-about.md) settled the permanence under [dec.2026-10-28.delete-is-a-hard-delete](../../decisions/dec.2026-10-28.delete-is-a-hard-delete.md); the PM confirmed the confirm-first shape on 2026-10-31. The server half runs since 2026-11-03; the screen half — the question first, no Undo — since LB-329.

```rule
id: legal-document.delete.r.the-decided-rule-is-permanent-not-this
ears: ubiquitous
uses: [legal-document.f.versions]
cases: []
states: []
status: decided
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [legal-document.delete.x.the-decided-rule-versus-today]
proofs: []
sources:
  - pm:answers.md "permanently, like a request: a document's own Delete destroys the row and every version on it for good, with no undo"
  - pm:answers.md "a delete is a delete, with an alert, as in the scope and the prototype — the permanent rule stands as the target, confirmed before it runs rather than undone after"
```

#### legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first · A document out for signature or signed may be deleted, after a warning
**When** someone deletes a document that is out for signature or signed, **the system shall** say so in the question before it runs — that the document is out for signature, or signed — and delete it only once they confirm. The server does not block it. This is kept knowingly against q.legal-request-signing-the-envelope-locks-the-documents, which blocks the delete until the envelope is voided, for the PM to confirm (`f.2026-11-03-document-delete-against-the-envelope-lock`).

```rule
id: legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first
ears: event
uses: []
cases: [outside]
states: [legal-document.s.out-for-signature, legal-document.s.signed]
status: decided
decision: dec.2026-11-03.a-document-delete-is-permanent-and-legal-only
questions: [q.legal-document-delete-out-for-signature]
examples: [legal-document.delete.x.a-signed-document-warns]
proofs: []
sources:
  - pm:answers.md "yes but while deleting the document prompt the user that this is already out for signature"
  - pm:answers.md "a signed document too: Yes, with a warning"
```

```example
id: legal-document.delete.x.the-decided-rule-versus-today
rules: [legal-document.delete.r.the-decided-rule-is-permanent-not-this]
case: n/a: an always-true rule, not a case
states: []
given:
  - the Northwind NDA has three versions
when: Ana deletes it, meaning for it to be gone for good
then:
  - the server destroys the row and all three versions, and nothing offers to put them back
  - the screen asks "Delete Northwind NDA?" first, and its toast offers no Undo
  - read back: reopening the request's document list afterward shows no trace of the Northwind NDA, and its activity thread shows "deleted Northwind NDA"
proof: none
```

## 3. Examples

```example
id: legal-document.delete.x.no-such-document
rules: [legal-document.delete.r.a-missing-document-is-refused]
case: who-may
states: []
given:
  - a caller sends a documentId no row matches
when: Legal Document | Change runs with op delete
then:
  - it refuses with "no such document"
proof: none
```

```example
id: legal-document.delete.x.a-requester-cannot-delete
rules: [legal-document.delete.r.only-legal-may-delete]
case: who-may
states: [legal-document.s.live]
given:
  - Nora asked for RQ-1004 and is on the Non-Legal side (no Legal access role)
when: she sends a delete for initech-msa by hand
then:
  - it refuses with "Only legal can delete a document."
  - read back: the document, its versions and its comment threads are all still there
proof: none
```

```example
id: legal-document.delete.x.already-deleted
rules: [legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete]
case: outside
states: [legal-document.s.removed]
given:
  - the Northwind NDA was hidden by the old flag before 2026-11-03
when: Ana sends a delete for it again
then:
  - it refuses with "already deleted", and the row stays hidden as it was
proof: none
```

```example
id: legal-document.delete.x.delete-takes-the-row
rules: [legal-document.delete.r.a-delete-takes-the-threads-and-the-row]
case: outside
states: [legal-document.s.live]
given:
  - the Northwind NDA is RQ-1052's main document, with three versions and two comment threads
when: Ana, who holds the Legal access role, deletes it
then:
  - both comment threads, the row and all three versions are gone
  - RQ-1052 no longer names a main document
  - an activity line reads "deleted Northwind NDA"
  - read back: the document, its threads and its versions read back as not found
proof: none
```

```example
id: legal-document.delete.x.undo-on-the-toast-fails
rules: [legal-document.delete.r.nothing-brings-a-deleted-document-back]
case: outside
states: []
given:
  - Ana deleted the Northwind NDA 4 seconds ago; its toast offers no Undo
when: a call asks `Legal Document | Change` to restore it
then:
  - the restore is refused with "no such document", and the document stays gone
proof: none
```

```example
id: legal-document.delete.x.a-signed-document-warns
rules: [legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first]
case: outside
states: [legal-document.s.signed]
given:
  - the Initech MSA on RQ-1004 is signed
when: Ana presses Delete on it
then:
  - the question says it is signed before anything is deleted
  - once she confirms, it is deleted like any other document
proof: none
```

```example
id: legal-document.delete.x.every-versions-doc-goes
rules: [legal-document.delete.r.a-delete-erases-every-versions-editable-doc]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA has v1, v2 and v3, all added after every version became editable, and Ana typed into v1 and v3
when: Ana deletes the Northwind NDA and confirms
then:
  - the row, all three versions and each version's editable doc are gone in the same run
  - read back: a read of any of the three editable docs by its handle finds nothing, and RQ-1750's Documents tab no longer lists the NDA
proof: none
```

```example
id: legal-document.delete.x.the-word-files-of-a-deleted-nda
rules: [legal-document.delete.r.each-versions-word-file-on-delete]
case: outside
states: [legal-document.s.live]
given:
  - v1 and v3 of the Northwind NDA were each opened in Word, so the request's SharePoint folder holds a working file for each
when: Ana deletes the Northwind NDA and confirms
then:
  - both working files are deleted from the request's folder in the same run
  - read back: the request's SharePoint folder, listed after the delete, shows neither file
proof: none
```

```example
id: legal-document.delete.x.a-copy-that-cannot-be-erased
rules: [legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased]
case: call-fails
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA has v1 to v3, all added after every version became editable, and the platform cannot delete a doc
when: Ana deletes the Northwind NDA and confirms
then:
  - the delete goes through: the NDA, its three versions and its threads are gone, and the Activity tab shows "deleted Northwind NDA"
  - no "cannot be deleted yet" message is shown
  - read back: RQ-1750's Documents tab no longer lists the NDA, and no screen or call of the app opens any of the three versions' editable docs
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.delete~legal-comment.l.document | legal-comment.l.document | cascade | every comment thread on the document is deleted in the same run, before the document row | legal-document.delete.r.a-delete-takes-the-threads-and-the-row | today | see legal-document.delete.r.a-delete-takes-the-threads-and-the-row |
| legal-document.delete~legal-request.l.main-document | legal-request.l.main-document | clear | when the request's `mainDocumentId` named the deleted document it is cleared, so the request never points at a document that has gone | legal-document.delete.r.a-delete-takes-the-threads-and-the-row | today | see legal-document.delete.r.a-delete-takes-the-threads-and-the-row |
| legal-document.delete~legal-email.l.document | legal-email.l.document | keep | an email already sent or drafted from this document keeps naming it by id; the email is the record of what already left the mailbox, not a live view of the document, so deleting the document does not unsend or change it | legal-email.r.an-email-outlives-its-document | decided | see legal-email.r.an-email-outlives-its-document |
| legal-document.delete~legal-document.l.artifact | legal-document.l.artifact | cascade | the app's handle to every version's editable doc goes with the row, so nobody can open a copy from the app; each version's doc record is erased in the same run, before the row (dec.2026-11-30.a-delete-erases-each-versions-doc-record); a copy that cannot be erased stays inside the platform to be purged (dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge) | legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased | decided | see legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased |
| legal-document.delete~legal-email.l.attachment-document | legal-email.l.attachment-document | keep | an email's attachment list keeps naming the deleted document and the version it actually sent, for the same reason | legal-email.r.an-email-outlives-its-document | decided | see legal-email.r.an-email-outlives-its-document |

## 5. People part way through
None: a delete takes effect in one call. A run that stops part way leaves what it had not reached
yet, and running the delete again finishes it. Once every version is editable, a person typing into
any version when it is deleted loses the words not yet saved and is told so
(legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost), on an older version as on the
newest; a Word session open on a version ends with its file (legal-document.delete.r.each-versions-word-file-on-delete).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.delete.k.same-time | same-time | legal-document.delete.r.a-missing-document-is-refused |
| legal-document.delete.k.copy | copy | n/a: deleting copies nothing |
| legal-document.delete.k.part-done | part-done | legal-document.delete.r.a-delete-erases-every-versions-editable-doc |
| legal-document.delete.k.call-fails | call-fails | legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased |
| legal-document.delete.k.outside | outside | legal-document.delete.x.undo-on-the-toast-fails |
| legal-document.delete.k.who-may | who-may | legal-document.delete.r.only-legal-may-delete |
| legal-document.delete.k.time | time | n/a: it takes effect the moment the question's Delete is pressed; the toast offers no Undo |
| legal-document.delete.k.changed-while-open | changed-while-open | n/a: the request page reloads its document list after the delete call, so the deleted document simply disappears from the tab; there is no unsaved edit on the Delete menu item itself to lose |
| legal-document.delete.k.input-while-busy | input-while-busy | n/a: `docGate` gates the whole document pane to one call at a time, so a second Delete (or any other document action) while one is still running does not start a second call |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.delete.t.delete-item | screen.request-page.delete-document | "Delete" | opens the question below first; once confirmed, deletes for good with no Undo; offered only to the Legal side (legal-document.delete.r.only-legal-may-delete, under dec.2026-11-03.a-document-delete-is-permanent-and-legal-only; the side read as the Legal access role, dec.2026-11-19.side-and-level-roles-given-by-six-teams) | legal-document.delete.r.the-decided-rule-is-permanent-not-this | no |
| legal-document.delete.t.delete-question | screen.request-page.delete-document | "Delete {title}?" · "[It is out for signature. / It is signed.] Every version of it goes from {request key}. The rest of the request stays." · Cancel · Delete | Cancel does nothing; Delete runs the delete. The first sentence shows only for a document out for signature or signed, under dec.2026-11-03.a-document-delete-is-permanent-and-legal-only | legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first | yes |

## 8. Open questions

```question
id: q.legal-document-delete-no-restore-after-the-toast
blocks: [legal-document.delete.r.nothing-brings-a-deleted-document-back]
ask: Once the delete toast is gone (10 seconds, or the person navigates away, or dismisses it), there is no way back to an undeleted document through the app, even though the automation's own `restore` op still works. Is a standalone Restore control owed somewhere — a filtered "Deleted" view, a row on the document list — or does closing this gap mean building the decided permanent delete instead, which would remove restore altogether rather than exposing it further?
options: [build the decided rule instead: delete becomes permanent (confirmed, no restore anywhere, matching legal-document.r.a-documents-own-delete-is-permanent), and this question is answered by that work rather than by a new control (recommended); add a standalone Restore control (a "Deleted documents" view or similar) so restore is reachable after the toast closes, keeping today's reversible behaviour as the target; leave it exactly as it is — the 10-second window is enough, and a document deleted by mistake and not caught in time is an acceptable loss]
recommended: build the decided rule instead: delete becomes permanent (confirmed, no restore anywhere, matching legal-document.r.a-documents-own-delete-is-permanent), and this question is answered by that work rather than by a new control
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: leave it exactly as it is — pm:answers.md "leave it exactly as it is — the 10-second window is enough, and a document deleted by mistake and not caught in time is an acceptable loss". Not the recommended option, and not a standalone Restore control either: no control is owed beyond the 10-second toast. See q.legal-document-delete-is-reversible-after-all for what this answer leaves unsettled against the still-decided permanent-delete rule
```

```question
id: q.legal-document-delete-is-reversible-after-all
blocks: [legal-document.delete.r.the-decided-rule-is-permanent-not-this]
ask: Answering the Restore question just above, the PM accepted the 10-second Undo window as enough and the loss past it as acceptable — which only makes sense if a document's own delete is meant to be reversible for those 10 seconds. That is the opposite of legal-document.delete.r.the-decided-rule-is-permanent-not-this, decided on 2026-10-28 and confirmed on 2026-10-30, which says a document's own delete must destroy the row and every version for good, with no undo at all — not even for 10 seconds. Does today's answer quietly reverse that decision for a document's own delete, or does the permanent rule still stand as the target and this answer only settles what happens inside a 10-second window a future permanent delete will not have?
options: [reverse it for a document's own delete: a document's delete is meant to be reversible for 10 seconds, exactly as the code does it today, and legal-document.delete.r.the-decided-rule-is-permanent-not-this is narrowed to the request's own delete only (recommended, since it is what answering "leave it as is" implies); the permanent rule still stands as the target, and today's 10-second Undo is accepted only as what ships in the meantime — once delete is built as permanent, there is no Undo and this page's rule is removed; the PM did not mean to reopen this and wants to answer the permanent-vs-reversible question on its own before either row is treated as settled]
recommended: reverse it for a document's own delete: a document's delete is meant to be reversible for 10 seconds, exactly as the code does it today, and legal-document.delete.r.the-decided-rule-is-permanent-not-this is narrowed to the request's own delete only
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the permanent rule stands — pm:answers.md "a delete is a delete, with an alert, as in the scope and the prototype — the permanent rule stands as the target, confirmed before it runs rather than undone after". Not the recommended option: today's 10-second Undo toast is accepted only as what ships in the meantime, not as the target. The shape named is a confirm before the delete runs, not a toast after — the same pattern legal-request.delete already uses, and the one the 2026-10-30 spec names for a document too ("it goes through the busy check… if anything is pending"). Carried by legal-document.delete.r.the-decided-rule-is-permanent-not-this, whose own text now names the confirm-first shape
```

```question
id: q.legal-document-delete-who-may
blocks: [legal-document.delete.r.only-legal-may-delete]
ask: The server tests nobody: anyone with a documentId could delete. Once the delete is permanent, who may run it?
options: [only someone with a Legal role; anyone who may reach the request, as dec.2026-10-31.simple-request-accessibility left it]
recommended: only someone with a Legal role
default_if_no_answer: wait
door: one-way
who: Naman Kumar
status: answered
answer: only someone with a Legal role — pm:answers.md "only legal: a document's Delete is for whoever holds a Legal role". It narrows dec.2026-10-31.simple-request-accessibility for this one operation
```

```question
id: q.legal-document-delete-out-for-signature
blocks: [legal-document.delete.r.a-document-out-for-signature-or-signed-warns-first]
ask: May a document that is out for signature, or signed, be deleted?
options: [refuse while out for signature or signed; allow, after a warning in the question]
recommended: refuse while out for signature or signed
default_if_no_answer: wait
door: one-way
who: Naman Kumar
status: answered
answer: allow, after a warning in the question — pm:answers.md "yes but while deleting the document prompt the user that this is already out for signature", and for a signed one pm:answers.md "a signed document too: Yes, with a warning". Not the recommended option, and against q.legal-request-signing-the-envelope-locks-the-documents, for the PM to confirm
```

```question
id: q.legal-document-delete-already-hidden
blocks: [legal-document.delete.r.an-already-deleted-document-refuses-a-second-delete]
ask: Documents hidden by the old removed flag still hold every version. Are they destroyed now too?
options: [destroy them now, once; leave them as they are]
recommended: destroy them now, once
default_if_no_answer: wait
door: one-way
who: Naman Kumar
status: answered
answer: leave them as they are — pm:answers.md "Leave them: documents hidden by the old flag before 2026-11-03 stay as they are"
```

```question
id: q.legal-document-delete-comparison-documents
blocks: [legal-document.delete.r.a-delete-takes-the-threads-and-the-row]
ask: A comparison of two versions can be saved as its own document. When a document is deleted, do comparisons made from it go too?
options: [they go with it; they stay]
recommended: they go with it
default_if_no_answer: wait
door: one-way
who: Naman Kumar
status: answered
answer: they stay when they are their own documents, and a comparison saved as a version of the deleted document goes with it — pm:answers.md "no as long as they are new documents and not new versions"
```

```question
id: q.legal-document-delete-and-request-delete-alike
blocks: [legal-document.delete.r.the-decided-rule-is-permanent-not-this]
ask: A document's delete is becoming permanent while a request's delete is reversible for now (dec.2026-10-30.delete-is-reversible-for-now). May the two differ?
options: [both permanent; both reversible for now; let them differ]
recommended: both permanent
default_if_no_answer: wait
door: one-way
who: Naman Kumar
status: answered
answer: both permanent — pm:answers.md "no, they must not differ: Both permanent"
```

```question
id: q.legal-document-delete-each-versions-word-file
blocks: [legal-document.delete.r.each-versions-word-file-on-delete]
ask: Once every version is editable, each version opened in Word has its own working Word file in the request's SharePoint folder. The PM chose that deleting a document erases every version's copy. Does that take each version's working Word file out of the request's folder too, and what if someone has one open in Word at that moment?
options: [yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file (recommended); no: the working files stay in the folder, and only the copies inside Clavia are erased]
recommended: yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file". Sujal Aggarwal, in chat, 2026-11-11. Recorded as dec.2026-11-11.a-delete-removes-each-versions-word-file.
```

```question
id: q.legal-document-delete-when-a-copy-cannot-be-erased
blocks: [legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased]
ask: Since LB-1322 (Legal Document | Change v34 on QA, 2026-11-30) a document's delete erases each version's own editable doc (legal-document.delete.r.a-delete-erases-every-versions-editable-doc) in a step that stops the run on failure, before the document row goes. legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased says the delete goes ahead while a copy cannot be erased, so when that erase itself fails the code and the rule differ (F-2026-11-30-927783). When a version's doc record cannot be erased, does the delete still go ahead, or stop and say so?
options: [keep the rule: the delete goes ahead, leaving the copy inside the platform to be purged; change the rule: the delete stops before the row and says a copy could not be erased]
recommended: keep the rule: the delete goes ahead, leaving the copy inside the platform to be purged
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-document-delete-with-no-platform-doc-delete
blocks: [legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased, legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased]
ask: The platform has no supported doc delete: `DELETE /api/doc` answers 405, and Naman Kumar confirmed there is none (o.06). Under 9B no document added since every version became editable can ever be deleted, and no request holding one. What does deleting a document, or a request with such a document, do?
options: [delete now: the document disappears from the app and nobody can open its copies; the copies' old saved history stays inside the platform and is purged once the platform supports it | blank the words first: the delete overwrites each copy with nothing, then deletes the document | keep 9B: the delete is refused until a full erase is possible]
recommended: delete now: the document disappears from the app and nobody can open its copies; the copies' old saved history stays inside the platform and is purged once the platform supports it
default_if_no_answer: wait
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: delete now — pm:answers.md "the document disappears from the app and nobody can open its copies". Apoorva Ankit, relayed by Sujal Aggarwal in chat, 2026-11-14, answering Atlas LB-561 comment e_6af59f9b2a78505607ef4eee. Recorded as dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge, carried by legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased and legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased
```
