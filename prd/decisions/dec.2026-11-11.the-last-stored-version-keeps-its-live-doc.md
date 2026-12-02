---
id: dec.2026-11-11.the-last-stored-version-keeps-its-live-doc
kind: decision
title: The newest version stored before every version was editable keeps its live doc and stays editable
status: agreed
---

# The newest version stored before every version was editable keeps its live doc and stays editable

## 1. Question
The PM chose that only versions added from now on are editable, and versions stored today stay read only (dec.2026-11-10.only-new-versions-get-an-editable-copy). On every document, the newest version stored today holds the document's one live doc, and may have words typed into it in place. When the first new version is added on top of it, what becomes of that version?

## 2. Choice

```decision
id: dec.2026-11-11.the-last-stored-version-keeps-its-live-doc
slice: slice.legal-document-every-version-editable
question: The PM chose that only versions added from now on are editable, and versions stored today stay read only (dec.2026-11-10.only-new-versions-get-an-editable-copy). On every document, the newest version stored today holds the document's one live doc, and may have words typed into it in place. When the first new version is added on top of it, what becomes of that version?
options: [it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own; it becomes read only like the other versions stored before, and the words typed into it are kept on it, read only, as "v<n> with edits" (legal-document.edit-in-place.r.typed-text-stays-on-its-version)]
chosen: it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own
reason: pm:answers.md "it keeps that live doc as its own editable doc, so it stays editable with the words typed into it"
door: one-way
decided_by: person: Sujal Aggarwal, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-add-the-last-version-stored-before]
cases: [legal-document.open-in-editor~kind.legal-document-editor.google, legal-document.open-in-editor~kind.legal-document-editor.sharepoint, legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-comment.sync-comment~kind.legal-comment-origin.in-word, hp.word-sessions-open-at-deploy]
row_answer: [legal-document.open-in-editor~kind.legal-document-editor.google: new-for-all; legal-document.open-in-editor~kind.legal-document-editor.sharepoint: new-for-all; legal-comment.sync-comment~kind.legal-comment-origin.in-google: old-for-started; legal-comment.sync-comment~kind.legal-comment-origin.in-word: old-for-started]
changes: [legal-document.add.r.the-last-version-stored-before]
rule_text:
- legal-document.add.r.the-last-version-stored-before: **When** the first version is added to a document after every version became editable, on top of a newest version that was stored before then and holds the document's one live doc, **the system shall** keep that live doc as that version's own editable doc, with the words typed into it in place, so the version stays editable like one added since, and **shall** give the new version an editable doc of its own (legal-document.add.r.each-new-version-gets-its-own-editable-doc); no snapshot is taken and nothing is read only. Every other version stored before stays read only. Not built yet.
reference: pm:answers.md "it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own"
reference_option: it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own
door_tests:
- stored data: yes, the document's one live doc handle becomes the handle of that one version in the versions list, a new stored shape for every document already in the store
- people part way: yes, a person with that version open in Word when the build ships gets their words back into it instead of a refusal, and a person typing into it keeps typing into it after a new upload
- deletes data: no, nothing is removed; the other option would have frozen the typed words as a read-only snapshot, and this one keeps them editable
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the words stay in the same live doc they are in today, and the document's delete erases it as dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy says
- permissions: no, the same legal people may type into it as into any editable version
may_change_if: the PM, Apoorva Ankit, wants another option for feat.every-version-editable
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option, with the other open one-way doors of feat.every-version-editable (chg.2026-11-10.every-version-editable). The rule that carries it is legal-document.add.r.the-last-version-stored-before; it is not built yet.

### 1. Restate the case
Document D1 on request R1 has v1 to v3, all stored before the build ships; v3 holds D1's one live doc, and Ana typed a sentence into it in place. After the build, Roger uploads v4. What becomes of v3? Rows: legal-document.open-in-editor~kind.legal-document-editor.google, legal-document.open-in-editor~kind.legal-document-editor.sharepoint, legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-comment.sync-comment~kind.legal-comment-origin.in-word. Hard part: hp.word-sessions-open-at-deploy.

### 2. Who is hurt, and how many
Every document already in the store: its newest version is the one this decides: 1 version per document (unknown: count of documents on the tenant). People with that version open in Word when the build ships (unknown: count of open editor sessions at deploy). Legal people who typed into that version in place.

### 3. What the reference product does
The PM team is the reference. The answer row: pm:answers.md "it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own" (Sujal Aggarwal, 2026-11-11). Apoorva Ankit's earlier 1B pulls the other way in general words: pm:answers.md "only versions added from now on are editable; versions stored today stay read only and get no editable copy". The 1B answer is about versions with no live doc; it never says what happens to the one version that already holds the live doc. The 2026-11-11 answer states the rule for that version, and the 1B rule holds for every other version stored before.

### 4. What our code does today
On an upload after typing, the add takes a "v<n> with edits" snapshot and the new version replaces the live doc's text: be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "someone typed in place since the newest version was made". The book's today rule is legal-document.edit-in-place.r.typed-text-stays-on-its-version.

### 5. Options
1. The version keeps the live doc as its own editable doc and stays editable; the new version gets its own doc (chosen).
2. The version becomes read only like the other versions stored before, with the typed words kept read only as "v<n> with edits".

### 6. Cost to people part way through
A Word session on v3 open at deploy: under 1 its words come back into v3 even after v4 is added, instead of being refused as older than the newest; under 2 they are refused, as today. A person typing into v3 on the page when v4 arrives: under 1 keeps typing into v3; under 2 is moved to read only. Google Docs has no editor session yet, so nobody is part way there.

### 7. Data shape and undo
Under 1 the live doc handle moves from the document to v3's entry in the versions list in the same write that adds v4; going back means moving it again, a change to stored entries. Under 2 a snapshot is taken and v3's typed words are frozen. Both are one-way: a person decided it.

### 8. Law and privacy
GDPR Art. 17: v3's typed words stay in a live doc the document's delete must erase; dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy covers it. No new personal data.

### 9. Pick and why
Option 1, the person's answer: nobody loses the ability to keep working on the words they typed, and no snapshot clutters the list. Pre-mortem: three months later Propose Edit writes into v3 after v4 is added because the row's artifact id still names v3's doc (hp.row-artifact-id-owner). Guard: the row's artifact id moves to v4's doc in the same write, as legal-document.add.k.which-doc-the-row-names says.

### 10. Proof that it works
Given document D1 with v1 to v3 stored before the build, v3 holding the live doc with a sentence Ana typed in place, and a Word session on v3 opened before the build
When Roger uploads v4 after the build and the Word session then closes
Then v3 opens editable with Ana's sentence, the Word session's words land in v3, no "v3 with edits" snapshot exists, v4 has its own editable doc, and v1 and v2 stay read only
