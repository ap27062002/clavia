---
id: dec.2026-11-11.a-word-edit-line-per-version
kind: decision
title: The Word edited line is one per person per version per 10 minutes, naming the version
status: agreed
---

# The Word edited line is one per person per version per 10 minutes, naming the version

## 1. Question
Once every version is editable, each version opens as its own Word file. The request's Activity writes at most one "edited <title> in Word" line per person per document per 10 minutes (dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting), and that line names no version, while the page's edited line is now one per person per version per 10 minutes naming the version (dec.2026-11-11.one-edit-line-per-version). Should the Word line follow the page line?

## 2. Choice

```decision
id: dec.2026-11-11.a-word-edit-line-per-version
slice: slice.legal-document-every-version-editable
question: Should the "edited <title> in Word" line be one per person per version per 10 minutes, naming the version, as the page's edited line now is?
options: [one Word line per person per version per 10 minutes, naming the version, as the page line does; keep today: one Word line per person per document per 10 minutes, naming no version]
chosen: one Word line per person per version per 10 minutes, naming the version, as the page line does
reason: the PM's answer to this question, pm:answers.md "one Word line per person per version per 10 minutes, naming the version, as the page line does" (his words "5A", Atlas LB-561, comment e_6af403cd2a78505607dbdf2f)
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-word-edit-line-per-version]
cases: [legal-document.edit-in-place.k.word-edit-line-per-version, hp.word-edit-line-per-document]
row_answer: keep
changes: [legal-document.edit-in-place.r.a-word-edit-line-per-version]
rule_text:
- legal-document.edit-in-place.r.a-word-edit-line-per-version · The Word edited line is one per person per version per 10 minutes, naming the version: **When** a Word session's edits come back into a version, once every version is editable, **the system shall** write at most one "edited <title> in Word" line on the request's Activity per person per version per 10 minutes, naming the version (v<n>), with one burst key (person, document, version) shared by the pane's timed sync and the close, as the page's edited line does (legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document). For a document whose versions are all editable this replaces the per-document burst of dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting; who the line credits is unchanged. Not built yet.
reference: pm:answers.md "one Word line per person per version per 10 minutes, naming the version, as the page line does"
reference_option: one Word line per person per version per 10 minutes, naming the version, as the page line does
door_tests:
- stored data: yes, each Word Activity line stores the version it names, and the 10-minute check reads lines by version as well as by document
- people part way: yes, a person with a version open in Word when the build ships, inside a 10-minute burst, gets a new line on the next sync into another version where today none would be written
- deletes data: no, no line is removed; more lines are written, never fewer
- sends to real people: no, an Activity line stays inside the app and nobody is messaged
- money: no, nothing is charged
- law or privacy: no, the line names the same person as today; the version number is not personal data
- permissions: no, the same people read the Activity
may_change_if: the Activity grows too noisy with Word lines
```

## 3. Why
Apoorva Ankit answered "5A" on Atlas LB-561 on 2026-11-11 (comment e_6af403cd2a78505607dbdf2f), the recommended option. This changes, for this feature, the per-document burst that dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting kept for the Word line: the burst is now per person per version, and the line names the version. Who a pane merge credits is unchanged. The rule that carries it is legal-document.edit-in-place.r.a-word-edit-line-per-version.

### 1. Restate the case
Roger (legal) opens v2 and v3 of the Northwind NDA in Word, each its own file, and edits both within 10 minutes. Today the Word sync writes one "edited Northwind NDA in Word" line for Roger, naming no version. Row: legal-document.edit-in-place.k.word-edit-line-per-version. Hard part: hp.word-edit-line-per-document.

### 2. Who is hurt, and how many
Every reader of a request's Activity, and every person who edits more than one version of a document in Word within 10 minutes: at most one extra line per person per extra version per 10 minutes. Unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. His answer to this question: pm:answers.md "one Word line per person per version per 10 minutes, naming the version, as the page line does" ("5A"). His earlier "10 A": pm:answers.md "an edit to an older version writes the usual edited line naming the version". The page line's burst, set by Sujal Aggarwal in chat, is per version.

### 4. What our code does today
The Word sync counts lines per document: be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "Word edit lines on this request in the last 10 minutes". The page line's rule is legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document.

### 5. Options
1. One Word line per person per version per 10 minutes, naming the version (the PM's pick).
2. Keep today: one Word line per person per document per 10 minutes, naming no version.

### 6. Cost to people part way through
Roger, with v2 open in Word when the build ships and a Word line already written in the last 10 minutes, gets a new line naming v3 on his next sync into v3. A reader of the Activity sees which version changed.

### 7. Data shape and undo
Each new Word line stores its version; lines written before stay without one, and going back means ignoring the field. One-way, because the lines written stay as written.

### 8. Law and privacy
n/a: the line names the same person and document as today; a version number is not personal data. GDPR: no new personal data. No message is sent: CAN-SPAM n/a.

### 9. Pick and why
Option 1, the PM's answer: the Word line agrees with the page line. Pre-mortem: three months later one Word edit shows two lines, one from the timer and one from the close, because the two paths keyed the burst differently. Guard: one burst key (person, document, version) for both, proven below.

### 10. Proof that it works
Given Roger has v2 and v3 of document D1 each open in Word as its own file
When Roger edits v2, closes it, then edits v3 and closes it, all within 10 minutes
Then the request's Activity has exactly two "edited D1 in Word" lines by Roger, one naming v2 and one naming v3, and a second edit of v2 within the same 10 minutes adds no third line
