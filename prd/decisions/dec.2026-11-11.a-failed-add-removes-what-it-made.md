---
id: dec.2026-11-11.a-failed-add-removes-what-it-made
kind: decision
title: A failed add removes the stored file it made, and the editable doc once erase is proven, and says it failed
status: agreed
---

# A failed add removes the stored file it made, and the editable doc once erase is proven, and says it failed

## 1. Question
Once every version is editable, adding a version stores the uploaded file, makes the version's own editable doc, and then writes the version onto the document. If the run stops part way (the doc cannot be made, or the doc is made but the version write fails or loses a race), no version is added, and what it already made is named by nothing: the uploaded stored file, and the editable doc if it was made. What should happen to them?

## 2. Choice

```decision
id: dec.2026-11-11.a-failed-add-removes-what-it-made
slice: slice.legal-document-every-version-editable
question: Once every version is editable, if an add stops part way, no version is added and the uploaded stored file, and the editable doc if it was made, are named by nothing. What should happen to them?
options: [the same run removes what it made: the stored file at once, and the editable doc once the platform erase call is proven to exist (o.06), and the person is told the add failed; both are recorded as made but unused on the document row, or on the request row for a new document, so that row's delete erases them later; keep today: write nothing and delete nothing]
chosen: the same run removes what it made: the stored file at once, and the editable doc once the platform erase call is proven to exist (o.06), and the person is told the add failed
reason: the PM's answer to this question, pm:answers.md "2A, but give user the message that it failed" (Atlas LB-561, comment e_6af403cd2a78505607dbdf2f)
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-add-a-doc-left-when-the-version-write-fails]
cases: [legal-document.add~legal-document.l.request, legal-document.add.k.doc-made-row-write-fails, hp.half-made-add-leaves-orphans]
row_answer: [legal-document.add~legal-document.l.request: keep; legal-document.add.k.doc-made-row-write-fails: cascade]
changes: [legal-document.add.r.a-failed-add-removes-what-it-made]
rule_text:
- legal-document.add.r.a-failed-add-removes-what-it-made · A failed add removes what it made and says it failed: **If** an add stops part way and adds no version (the editable doc cannot be made, or the doc is made but the version write fails or loses a race), **then the system shall** in the same run remove the uploaded file it stored, **shall** remove the editable doc it made once the platform's erase call is proven to exist (o.06), and **shall** tell the person the add failed. Until that erase call is proven, removing the doc is the one step that stays blocked: the build **shall not** ship an add that makes a per-version doc it cannot remove. Not built yet: today nothing is removed.
reference: pm:answers.md "the same run removes what it made, the stored file and the editable doc"
reference_option: the same run removes what it made: the stored file at once, and the editable doc once the platform erase call is proven to exist (o.06), and the person is told the add failed
door_tests:
- stored data: no, the pick writes no new list or field; the other option's made-but-unused list is not chosen
- people part way: no, an add runs at once and holds nobody in a wait
- deletes data: yes, the run erases a stored file and an editable doc for good; nothing names them, but they cannot come back
- sends to real people: no, the failure message is shown on the screen and nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, both items hold the contract's words; removing them keeps the erase promise of dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy (GDPR Art. 17)
- permissions: no, the same people may add and delete
may_change_if: the platform proves it has no erase call for a doc (o.06); then the PM decides again where a made doc is kept
```

## 3. Why
Apoorva Ankit answered "2A, but give user the message that it failed" on Atlas LB-561 on 2026-11-11 (comment e_6af403cd2a78505607dbdf2f): the recommended option, with the failure message said out loud. The rule is legal-document.add.r.a-failed-add-removes-what-it-made, written as he said it: remove the stored file; remove the doc once erase is proven; until then that one step stays blocked.

### 1. Restate the case
Roger uploads v5 to document D1 on request R1 after the build. The run stores the file F5, then either the doc call fails, or it makes doc A5 and the write of v5 onto D1's version list fails or loses a race. No version is added (dec.2026-11-11.nothing-is-added-when-a-versions-doc-cannot-be-made), so F5, and A5 when it was made, are named by nothing. Rows: legal-document.add~legal-document.l.request, legal-document.add.k.doc-made-row-write-fails. Hard part: hp.half-made-add-leaves-orphans.

### 2. Who is hurt, and how many
The person whose contract words are in F5 and A5, and the client whose deal it is. Each failed add leaves 1 file, and 1 doc when the doc was made; unknown: count of failed doc calls and failed version writes on the tenant.

### 3. What the reference product does
The PM team is the reference. His answer to this question is pm:answers.md "2A, but give user the message that it failed". It matches, for another case, his rule for a half-done create (q.obj-lb-request-create-half-done): pm:answers.md "undo everything and tell the person the submission failed", and his delete rule, pm:answers.md "deleting a document erases every version's copy".

### 4. What our code does today
A failed doc call keeps no new handle: be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json "a refused or failed doc call keeps no new artifact id". The platform door takes no erase: be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_23.json "method must be GET, POST or PUT". Book rule: legal-document.add.r.a-versions-editable-doc-cannot-be-made.

### 5. Options
1. The same run removes the stored file at once and the editable doc once the erase call is proven (o.06), and the person is told the add failed (the PM's pick).
2. Both are recorded as made but unused on the document row, or the request row for a new document, and that row's delete erases them later.
3. Keep today: write nothing and delete nothing.

### 6. Cost to people part way through
Nobody waits on an add. Roger, retrying, is told the add failed; his retry is a new add, and nothing is left from the failed try.

### 7. Data shape and undo
No stored shape changes. The file and the doc are erased for good, but nothing names them, so nothing anybody can reach is lost. The doc step depends on o.06: until the erase call is proven, the build cannot ship a per-version doc it cannot remove.

### 8. Law and privacy
GDPR Art. 17: no copy of the contract's words outlives a failed add, so a client's erase request on R1 has nothing left to miss. legal-document.keep.for-ever's promise that a delete destroys a document's words holds. No message leaves the app: CAN-SPAM n/a.

### 9. Pick and why
Option 1, the PM's answer, the only option that leaves no copy behind. Pre-mortem: three months later the platform still has no erase call for a doc, and failed adds leave docs behind. Guard: the doc removal stays blocked until o.06 is proven, and the build plans on that proof first.

### 10. Proof that it works
Given document D1 on request R1 with v1 to v4, and the write of the version list set to fail after the doc is made
When Roger uploads a .docx as a new version
Then D1 still has v1 to v4, Roger is told the add failed, and neither the uploaded file nor the doc made for it can be found on the platform afterwards
