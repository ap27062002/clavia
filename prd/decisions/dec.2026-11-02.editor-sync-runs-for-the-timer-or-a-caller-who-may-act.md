---
id: dec.2026-11-02.editor-sync-runs-for-the-timer-or-a-caller-who-may-act
kind: decision
title: The Word sync and the Word comment read run for the editor timer, or for a signed-in caller who may already act on the document
status: agreed
---

# The Word sync and the Word comment read run for the editor timer, or for a signed-in caller who may already act on the document

## 1. Question
`q.legal-document-editor-sync-who-may` asked who may start `Legal Document | SharePoint`'s `sync` and
`Legal Document | Word Comments`' `read`, since the real calls run under a person's own session and
neither tests the caller today (`f.editor-sync-who-may-has-no-platform-caller`). The PM left it to the
developers (`pm:answers.md:181 "leave it for devs"`, recorded on
[dec.2026-11-01.editor-sync-who-may-is-the-developers-call](dec.2026-11-01.editor-sync-who-may-is-the-developers-call.md)).
This page is the developers' choice.

## 2. Choice

```decision
id: dec.2026-11-02.editor-sync-runs-for-the-timer-or-a-caller-who-may-act
slice: slice.word-sync-timer-and-session-close
question: Who may start the Word sync and the Word comment read?
options: [the editor timer, plus a signed-in caller who may already act on the document - legal for sync, and for read whoever Document Add already lets add a document to that request; anyone signed in, as today; the editor timer only]
chosen: the editor timer, plus a signed-in caller who may already act on the document - legal for sync, and for read whoever Document Add already lets add a document to that request
reason: the PM left it to the developers, pm:answers.md:181 "leave it for devs". The test widens nothing: sync is allowed to exactly the people legal-document.open-in-editor already lets open the document in Word (pm:answers.md:101 "keep it lawyer and legal admin only"), and read to exactly the people legal-document.add already lets upload the file it reads; a run with no signed-in person is the editor timer. Document Add keeps working because its own caller already passed Add's test.
door: one-way
decided_by: the developers (Vinay Khatri's dev-loop, word-sync-timer-and-session-close), delegated by Apoorva Ankit on 2026-11-01 (pm:answers.md:181); step: recommended
date: 2026-11-02
answers: [q.legal-document-editor-sync-who-may]
cases: [legal-comment.sync-comment.k.who-may]
changes: [legal-comment.sync-comment.k.who-may]
row_answer: keep
reference: [pm]
reference_option: the editor timer, plus a signed-in caller who may already act on the document - legal for sync, and for read whoever Document Add already lets add a document to that request
door_tests:
- stored data: no, nothing stored changes
- people part way: no, an open session is synced by the timer the same as before
- deletes data: no
- sends to real people: no
- money: no
- law or privacy: no, it narrows who can trigger a read of comments; it exposes nothing new
- permissions: yes, sync and read now refuse a signed-in caller who could not already act on the document; it is the PM's delegated call, pm:answers.md:181
may_change_if: a person who should be able to sync is refused - for example a mentioned non-legal replier, whose push is not changed by this page and still runs under Change Comment - at which point this is asked again with that case in hand
```

## 3. Why

### 1. Restate the case
Two calls: `sync` (pull Word's changes in, push Clavia's out, close an idle session) and `read` (import
the comments of an uploaded .docx). The new editor timer calls `sync` with no signed-in person. Document
Add calls `read` under the person uploading. A legal user may call `sync` from the app.

### 2. Who is hurt, and how many
Nobody who can act today through a screen: no screen offers a non-legal person a sync. A signed-in
person outside legal calling `sync` directly is refused, and a person who could not add a document to
the request is refused `read`.

### 3. What the reference product does
The PM is the reference, and left this to the developers (pm:answers.md:181).

### 4. What our code does today
Neither `sync` nor `read` tests its caller
(`f.editor-sync-who-may-has-no-platform-caller`); `open` tests the app role Legal or Admin.

### 5. Options
1. Timer, plus a caller who may already act on the document (picked).
2. Anyone signed in, as today: any app user can make a version or import comments onto any document.
3. Timer only: breaks Document Add, whose read runs under the uploader.

### 6. Cost to people part way through
None: the timer keeps every open session in step.

### 7. Data shape and undo
No data change. Undo is a redeploy.

### 8. Law and privacy
It narrows reach; it adds none.

### 9. Pick and why
Option 1: it reuses the two tests the book already decided (open-in-editor's and add's), so it invents no
new role rule. `push` is left as it is: Change Comment calls it under whoever replied, a mentioned
non-legal person included, and gating it would stop their reply reaching Word. Pre-mortem: "it failed
because the timer's runs counted as a signed-in person and were refused" - so the timer's own run is
tested as part of this change.

### 10. Proof that it works
Given a legal user and a document open in Word
When the legal user, Document Add, and the editor timer each start their call
Then each runs as before, and a signed-in caller outside legal starting `sync` is refused.

The standing authority for an answer of this kind is
[dec.2026-10-27.pm-is-the-reference](dec.2026-10-27.pm-is-the-reference.md).
