---
id: dec.2026-11-17.a-deleted-batch-file-is-reachable-today
kind: decision
title: A batch's document deleted after the batch ends is reachable today; only a delete before the end waits on the one-by-one build
status: agreed
skill_version: git:746d10f0 files:882d9a07
---

# A batch's document deleted after the batch ends is reachable today; only a delete before the end waits on the one-by-one build

## 1. Question
dec.2026-11-17.the-upload-card-counts-from-its-latest-read section 4 said a batch's deleted document is reachable only after the one-by-one build; its keeps_today, the row's reason and proofs 1 to 3 say a delete after the batch ends happens today. Which does the decision say?

## 2. Choice

```decision
id: dec.2026-11-17.a-deleted-batch-file-is-reachable-today
slice: slice.legal-repository-import-upload-progress
question: Is a batch's deleted document reachable today, or only after the one-by-one build?
options: [Reachable today after the batch ends, and only a delete before the end waits on the one-by-one build | Reachable only after the one-by-one build]
chosen: Reachable today after the batch ends, and only a delete before the end waits on the one-by-one build
reason: today the check shows a batch's documents at its end, the finished card stays until closed, and a delete erases the import with the document; only a delete while the batch runs needs documents shown before the end
door: two-way
decided_by: make-decisions agent
date: 2026-11-17
answers: [q.legal-repository-import-a-deleted-file-reachable-today]
cases: [legal-repository-document.delete.k.deleted-batch-file-in-the-count, hp.a-batch-document-deleted-mid-run]
changes: []
keeps_today: Check v14 shows a batch's documents at its end ("Its batch's documents show together"), and Delete v11 erases the import with the document ("importDel: (!clavia && imp.id) ? imp.id : 'none',"); dec.2026-11-17.the-upload-card-counts-from-its-latest-read section 4 now says so
row_answer: keep
reference: silent: whether an upload's deleted document is reachable before a later build
searched: [legal-repository-import.r.passed-files-are-added-together-at-the-end, legal-repository-document.delete.r.when-the-delete-is-made]
read:
- pm:request-2026-11-17-repository-upload-one-by-one.md
- pm:request-2026-11-15-repository-upload-corner.md
- pm:request-2026-11-13-repository-failed-files.md
reference_option: none
door_tests:
- stored data: no, nothing is stored; this says when a case of another decision can happen
- people part way: no, nobody's upload, card or document changes
- deletes data: no, the delete is a person's own, as today
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, no personal data is touched
- permissions: no, the same people may delete and upload
may_change_if: the one-by-one build lands; then every case of the count decision is reachable
```

## 3. Why

### 1. Restate the case
The count decision's section 4 contradicted its own keeps_today and proofs 1 to 3 (review r2.02). This decision says which is right. Row: legal-repository-document.delete.k.deleted-batch-file-in-the-count.

### 2. Who is hurt, and how many
Nobody; it fixes the decision's words, so the proofs that run today are not held back.

### 3. What the reference product does
The PM is the reference, and is silent on when a case of a two-way count decision is reachable.

### 4. What our code does today
Check v14 shows a batch's waiting documents together at its end (be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_89.json "Its batch's documents show together"); Delete v11 erases the import with the document (be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_41.json "importDel: (!clavia && imp.id) ? imp.id : 'none',").

### 5. Options
- Reachable today after the end: proofs 1 to 3 and 6 of the count decision run now.
- Reachable only after the build: wrong for a delete after the end.

### 6. Cost to people part way through
None: nothing changes for anyone.

### 7. Data shape and undo
Nothing is stored. Two-way.

### 8. Law and privacy
n/a: words of a decision, no personal data.

### 9. Pick and why
Reachable today after the end: it is what the code does. Pre-mortem: proofs 1 to 3 are held for the build and nobody runs them; this pick avoids that.

### 10. Proof that it works
Given Priya's upload of 5 signed files has ended with "All 5 files added" on today's code
When Lena deletes one, her message goes with no Undo, 10 seconds pass, and Priya reloads the page
Then Priya's card reads "All 4 files added"
