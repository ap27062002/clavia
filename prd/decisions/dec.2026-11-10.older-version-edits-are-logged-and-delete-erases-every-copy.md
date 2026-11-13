---
id: dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy
kind: decision
title: An edit to an older version writes the usual edited line naming the version; deleting a document erases every version's copy
status: agreed
---

# An edit to an older version writes the usual edited line naming the version; deleting a document erases every version's copy

## 1. Question
Once every version has its own editable copy, what Activity line does an edit of an older version write, and what does a document's delete erase (feat.every-version-editable.scope.history-and-delete)? History and privacy are one-way doors.

## 2. Choice

```decision
id: dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy
slice: slice.legal-document-every-version-editable
question: Once every version is editable, what does an edit of an older version write to the Activity, and what does deleting a document erase?
options: [an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy; something else]
chosen: an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy
reason: pm:answers.md "an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-10
date: 2026-11-10
answers: [q.every-version-editable-history-and-delete]
cases: [legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way, hp.delete-stops-after-some-erases]
changes: [feat.every-version-editable.scope.history-and-delete, legal-document.edit-in-place.r.an-older-versions-edit-line-names-it, legal-document.delete.r.a-delete-erases-every-versions-editable-doc, legal-document.delete~legal-document.l.artifact, legal-document.keep.for-ever]
row_answer: cascade
rule_text:
- legal-document.edit-in-place.r.an-older-versions-edit-line-names-it: **When** a save writes words into an older version, **the system shall** write the usual edited line on the request's Activity, "edited <title> in place", pointing at the version that was edited, not the current one, and naming it by its number, v<n>, under the burst rule of legal-document.edit-in-place.r.each-save-records-its-editor. Not built yet.
- legal-document.delete.r.a-delete-erases-every-versions-editable-doc: **When** someone with a Legal role deletes a document, **the system shall** erase every version's own editable doc with it, the newest version's live doc among them, in the same run and before the document row goes, so a run that stops part way can be run again and finishes the rest, as legal-document.delete.r.a-delete-takes-the-threads-and-the-row does. Not built yet: today the live doc stays in the platform's store after the row is gone.
reference: pm:answers.md "an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy"
reference_option: an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy
door_tests:
- stored data: yes, each Activity line now stores which version it points at, and the delete must reach a doc per version stored on legal-document.f.versions
- people part way: yes, a person with an older version open when the document is deleted finds its doc gone
- deletes data: yes, a document's delete erases every version's editable doc for good
- sends to real people: no, nothing leaves the app; the erase calls go to the platform's own doc store
- money: no, nothing is charged
- law or privacy: yes, each editable doc holds the contract's words and names, and a delete that left any copy behind would break the erase the book promises (GDPR Art. 17)
- permissions: no, the same Legal role may delete a document as today
may_change_if: the PM wants a separate line for edits to older versions, or a delete that keeps any copy
```

## 3. Why
Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying in thread e_6af2eb5c2a78505607cd144d to Sujal Aggarwal's comment e_6af318082a78505607d04675), "10 A", the recommended option. The edited line is the one typing writes today, one per burst naming the editor (legal-document.edit-in-place.r.each-save-records-its-editor), with the version named. The rules that carry it, written by chg.2026-11-10.every-version-editable (LB-561), are legal-document.edit-in-place.r.an-older-versions-edit-line-names-it and legal-document.delete.r.a-delete-erases-every-versions-editable-doc. Whether the burst counts per version is q.legal-document-edit-in-place-burst-per-version, and each version's working Word file on a delete is q.legal-document-delete-each-versions-word-file. None of it is built yet.

### 1. Restate the case
Ana (legal) fixes a word in v1 of the Northwind NDA; v3 is the newest. Later Bo (legal) deletes the document, which has five versions, each with its own editable doc. Rows: legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way. Hard part: hp.delete-stops-after-some-erases (2+2N outside calls in one run, threads read in one page of 1000).

### 2. Who is hurt, and how many
Every reader of the request's Activity, and every person whose words or name sit in a version's editable doc. Docs per document: one per version added once every version is editable, plus the last version stored before; the count per tenant is unknown: count on the tenant. A delete makes 2+2N outside calls for N versions (hp.delete-stops-after-some-erases).

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit answered "10 A": pm:answers.md "an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy". That is the first option.

### 4. What our code does today
The erase is decided and not built (legal-document.delete.r.a-delete-erases-every-versions-editable-doc): the delete removes the row and leaves the live doc behind. The edited line points at the current version (legal-document.edit-in-place.r.each-save-records-its-editor). The delete reads a document's threads in one page of 1000 (hp.delete-stops-after-some-erases).

### 5. Options
1. An edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy (the PM's answer).
2. Something else: a separate line for older-version edits, or a delete that keeps some copies (today: docs stay after the row).

### 6. Cost to people part way through
A person with v2 open when Bo deletes the document: under 1 the page says its doc is gone; under 2 the doc lingers with no row. A delete that stops part way: under 1 it is run again and finishes the rest, treating already gone as done; under 2 the docs stay for ever.

### 7. Data shape and undo
Option 1 removes every version's editable doc for good; an erased doc cannot come back. Each Activity line stores the version it names. One-way.

### 8. Law and privacy
GDPR Art. 17 (erasure): each editable doc holds the contract's words and the names in it; legal-document.keep.for-ever promises a delete destroys the document for good, so every copy must go. CAN-SPAM n/a: nothing is sent.

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10, "10 A"). Pre-mortem: 3 months later a deleted document's v2 doc is still readable, because the run stopped after two of five erases and the row was already gone. Guard: the row goes last, a re-run erases the rest and treats already gone as done (legal-document.delete.k.erase-stops-part-way).

### 10. Proof that it works
Given document D1 with versions v1 to v5, each with its own editable doc, and a delete run made to stop after two erases
When the delete is run again
Then all five editable docs are erased, the document row is gone, and a person who opened v4 in between was told its doc is gone
