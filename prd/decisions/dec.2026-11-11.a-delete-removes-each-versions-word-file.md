---
id: dec.2026-11-11.a-delete-removes-each-versions-word-file
kind: decision
title: A delete removes each version's working Word file
status: agreed
---

# A delete removes each version's working Word file

## 1. Question
Once every version is editable, each version opened in Word has its own working Word file in the request's SharePoint folder. The PM chose that deleting a document erases every version's copy. Does that take each version's working Word file out of the request's folder too, and what if someone has one open in Word at that moment?

## 2. Choice

```decision
id: dec.2026-11-11.a-delete-removes-each-versions-word-file
slice: slice.legal-document-every-version-editable
question: Once every version is editable, each version opened in Word has its own working Word file in the request's SharePoint folder. The PM chose that deleting a document erases every version's copy. Does that take each version's working Word file out of the request's folder too, and what if someone has one open in Word at that moment?
options: [yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file; no: the working files stay in the folder, and only the copies inside Clavia are erased]
chosen: yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file
reason: pm:answers.md "yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file"
door: one-way
decided_by: person: Sujal Aggarwal, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-delete-each-versions-word-file]
cases: [legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way, hp.delete-stops-after-some-erases]
changes: [legal-document.delete.r.each-versions-word-file-on-delete]
row_answer: cascade
rule_text:
- legal-document.delete.r.each-versions-word-file-on-delete: **When** a document whose versions have working Word files in the request's folder is deleted, **the system shall** delete each version's working Word file from the request's folder in the same run, and a Word session open on one of them **shall** end with the file. Not built yet.
reference: pm:answers.md "yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file"
reference_option: yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file
door_tests:
- stored data: no, no new field is stored; the files are already named by legal-document.f.editor-file
- people part way: yes, a person with a version's file open in Word when the document is deleted loses the session
- deletes data: yes, each version's working Word file is deleted from SharePoint for good
- sends to real people: yes, the delete is a write to another system (SharePoint), which other people with folder access see
- money: no, nothing is charged
- law or privacy: yes, the Word files hold the contract's words and names, and leaving them in the folder would break the erase the PM chose (GDPR Art. 17)
- permissions: no, the same Legal role may delete a document as today
may_change_if: the PM, Apoorva Ankit, wants another option for feat.every-version-editable
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option, with the other open one-way doors of feat.every-version-editable (chg.2026-11-10.every-version-editable). The rule that carries it is legal-document.delete.r.each-versions-word-file-on-delete; it is not built yet.

### 1. Restate the case
Bo (legal) deletes the Northwind NDA, whose v2 and v3 each have a working Word file in the request's SharePoint folder; Roger has v2's file open in Word. Rows: legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way. Hard part: hp.delete-stops-after-some-erases (the Word files have no link row of their own, and a run that stops part way must finish them).

### 2. Who is hurt, and how many
Each person who can read the request's SharePoint folder, and each person with a version's file open in Word at the moment of the delete. Files per document: at most 1 per version opened in Word; the count on the tenant is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. The answer row: pm:answers.md "yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file". It follows the PM's earlier pm:answers.md "deleting a document erases every version's copy".

### 4. What our code does today
Today a document has one working Word file and the delete leaves it in the folder: legal-document.delete.r.each-versions-word-file-on-delete says "Not built yet", and the file is named by legal-document.f.editor-file.

### 5. Options
1. Yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file.
2. No: the working files stay in the folder, and only the copies inside Clavia are erased (today).

### 6. Cost to people part way through
Roger with v2's file open: under 1 his session ends with the file and his unsaved words in Word are lost with the document; under 2 he keeps typing into a file whose document is gone, and nothing comes back. A delete that stops part way: under 1 the re-run deletes the Word files still left before the row goes.

### 7. Data shape and undo
Option 1 deletes files in SharePoint for good; they cannot come back from Clavia. Nothing new is stored. One-way.

### 8. Law and privacy
GDPR Art. 17 (erasure): the Word files hold the contract's words and the names in it; option 2 leaves a copy outside Clavia after the PM chose that a delete erases every copy. CAN-SPAM n/a: no message is sent.

### 9. Pick and why
The person's answer: option 1 (Sujal Aggarwal, 2026-11-11, in chat, the recommended option). Pre-mortem: 3 months later a deleted document's v2 file is still in the folder, because the file was locked by Roger's open session and the delete call failed. Guard: a refused file delete stops the run before the row goes, so the re-run tries again (legal-document.delete.k.erase-stops-part-way).

### 10. Proof that it works
Given document D1 whose v2 and v3 each have a working Word file in the request's folder, and Roger with v2's file open in Word
When Bo deletes D1
Then both files are gone from the request's folder, Roger's session on v2 ends, and D1's row is gone only after both files are deleted
