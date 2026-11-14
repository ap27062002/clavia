---
id: dec.2026-11-10.a-thread-stays-on-its-version
kind: decision
title: A thread stays on its version, on its words, when that version is edited
status: agreed
---

# A thread stays on its version, on its words, when that version is edited

## 1. Question
Once an older version can be edited, what happens to the comment threads that hang on it (feat.every-version-editable.scope.comments)? Asked on Atlas LB-542, question 5.

## 2. Choice

```decision
id: dec.2026-11-10.a-thread-stays-on-its-version
slice: slice.legal-document-every-version-editable
question: Comments, once an older version can be edited. Asked in the same comment, question 5.
options: [a thread stays on its version, on its words; threads move to the newest version]
chosen: a thread stays on its version, on its words
reason: pm:answers.md "a thread stays on its version, on its words"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-10
date: 2026-11-10
answers: [q.every-version-editable-comments]
cases: [legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-comment.sync-comment~kind.legal-comment-origin.in-word]
changes: [feat.every-version-editable.scope.comments, legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited]
row_answer: old-for-started
rule_text:
- legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited: **When** a version a thread hangs on is typed into, applied to or otherwise edited, once every version is editable, **the system shall** keep the thread on that version and on the paragraph it quotes, and **shall not** move it to another version, nor copy it onto a newer one; the thread keeps the words it quoted when it was made (legal-comment.f.quote). Not built yet as a case of its own: until every version is editable only the newest version is edited.
reference: pm:answers.md "a thread stays on its version, on its words"
reference_option: a thread stays on its version, on its words
door_tests:
- stored data: no, a thread's version (legal-comment.f.version) and quote are stored as today and never change; the other option would rewrite them
- people part way: yes, comments typed into a Word file open when the build ships land on the version that file was made from, which now stays editable, and stay there
- deletes data: no, no thread is removed; the other option would move threads, not delete them
- sends to real people: no, nothing leaves the app beyond the Word sync each version's file already has
- money: no, nothing is charged
- law or privacy: no, a thread keeps the words and names it held; nobody new can read it
- permissions: no, the same people may read and write threads as today
may_change_if: the PM wants threads to follow the newest version
```

## 3. Why
Apoorva Ankit answered on Atlas LB-542 on 2026-11-10 (comment e_6af31a50fca19c09b4c26217, replying to Sujal Aggarwal's comment e_6af318082a78505607d04675), "5 A", the recommended option. The book carried the answer on the question block in part-0-front/features.md and on legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited, but no decision page was written; this page records it. S2 marked the question one-way for the Word and Google comments of sessions open when the build ships.

### 1. Restate the case
Ana (legal) has a thread T1 on clause 4 of v1 of the Northwind NDA; v3 is the newest. Roger types into v1's clause 4. Where does T1 hang afterwards? Rows: legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-comment.sync-comment~kind.legal-comment-origin.in-google.

### 2. Who is hurt, and how many
Every person who comments on a version that is later edited. The request page reads 100 threads and the Word matcher 500 (hp.request-page-reads-100-threads, hp.word-matcher-reads-500-threads); the count of threads on older versions is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit answered "5 A": pm:answers.md "a thread stays on its version, on its words". That is the first option.

### 4. What our code does today
A thread's version is set when it is made and never changes: be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_33.json "A thread's version never changes". The book rule is legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited.

### 5. Options
1. A thread stays on its version, on its words (the PM's answer, and what the code does today).
2. Threads move to the newest version.

### 6. Cost to people part way through
A comment typed into a Word file open when the build ships: under 1 it becomes a thread on the version the file was made from, as today, and stays there; under 2 it would land on the newest version, away from the words it was typed beside. Google Docs has no editor session yet, so nobody is part way there.

### 7. Data shape and undo
Option 1 stores nothing new: legal-comment.f.version and legal-comment.f.quote stay as they are. Option 2 would rewrite every thread's version on each new version, which cannot be undone without the old values.

### 8. Law and privacy
n/a: a thread keeps the same words and names, and the same people read it; no erase or message is involved (GDPR not touched).

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10, "5 A"). Pre-mortem: 3 months later a thread on v1 shows beside the wrong paragraph after v1 was edited, because the edit replaced the paragraph it hung on. Guard: the proof below edits the very paragraph a thread quotes, and the thread keeps its version and quote (legal-comment.f.quote).

### 10. Proof that it works
Given thread T1 on clause 4 of v1 of document D1, and v3 the newest
When Roger types into v1's clause 4 and it saves
Then T1 still hangs on v1, keeps the words it quoted, and does not show on v3
