---
id: dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting
kind: decision
title: A pane merge keeps the Word sync's crediting, the opener as last editor with one Activity line per 10 minutes
status: agreed
---

# A pane merge keeps the Word sync's crediting, the opener as last editor with one Activity line per 10 minutes

## 1. Question
With the Clavia pane open, Roger's typing in Word is merged into the document every few seconds,
through the same Word sync that today credits the person who opened the file in Clavia as last editor
and adds an "edited <title> in Word" line, at most one per person per document per 10 minutes. Should
pane merges keep that crediting?

## 2. Choice

```decision
id: dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting
slice: slice.legal-document-word-live-sync
question: What does a merge from the Clavia pane record as its editor and in the Activity?
options: [keep the Word sync's crediting: the person who opened the file in Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per document per 10 minutes; the person who opened the file as last editor, and no Activity line from the pane's merges; write it as a live rule on edit-in-place, crediting the Word user Word reports instead of the opener]
chosen: keep the Word sync's crediting: the person who opened the file in Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per document per 10 minutes
reason: the PM's answer, Apoorva Ankit on Atlas LB-433, 2026-11-10 ("3>1", the first and recommended option), saved in the slice's questions.md
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-10
date: 2026-11-10
answers: [q.legal-document-what-a-pane-merge-records-as-its-editor]
cases: [legal-document.edit-in-place.k.pane-merge-history, hp.pane-merge-history]
changes: [legal-document.edit-in-place.k.pane-merge-history]
row_answer: keep
reference: silent: what history a merge from Word writes when no person saved on the page
read:
- pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md
- pm:request-2026-11-03-edit-in-place.md
- pm:request-2026-11-05-concurrent-editing.md
searched: [last edited, Activity, history, editor, edited in Word]
reference_option: none
door_tests:
- stored data: no, the same lastEdited field and Activity rows are used
- people part way: no, nothing waits on it
- deletes data: no, nothing is removed
- sends to real people: no, an Activity line is read in the app only
- money: no, nothing is charged
- law or privacy: yes, the history names a person as the editor of a legal document, which is a record of who changed it
- permissions: no, the same people may edit
may_change_if: the PM wants the Word user Word reports credited instead of the opener, or the Activity gets too long with the pane open
```

## 3. Why
Changed for one feature on 2026-11-11: for a document whose versions are all editable (feat.every-version-editable), the "edited <title> in Word" line is one per person per version per 10 minutes and names the version, in place of the per-document burst kept here. Apoorva Ankit answered "5A" on Atlas LB-561; dec.2026-11-11.a-word-edit-line-per-version carries it, in the rule legal-document.edit-in-place.r.a-word-edit-line-per-version. Who the line credits is unchanged.

### 1. Restate the case
Roger opened the Northwind NDA in Word from Clavia and has the pane open. He types in 3 clauses over
5 minutes; each burst is merged through Sync Now (source addin) and Add. Result: Roger is last editor,
and the request's Activity has one "edited Northwind NDA in Word" line by him. Rows:
legal-document.edit-in-place.k.pane-merge-history, hp.pane-merge-history.

### 2. Who is hurt, and how many
Everyone who reads a request's Activity or a document's last editor: with the pane open, up to 30
merges a minute per document, capped at 1 Activity line per person per document per 10 minutes.

### 3. What the reference product does
Silent: the PM's requests listed under read: name the timing, not this case. The PM team is the reference. Apoorva Ankit answered on Atlas LB-433 on 2026-11-10 ("3>1"):
she picked the first, recommended option, as `chosen:` above says; her answer is saved in the slice's questions.md.

### 4. What our code does today
The pane's send is a Sync Now merge with source addin
(be:entities/WORKFLOW_DEFINITION/6af2b44dbee3263b44ea6eed_23.json "1500 ms ago (a page's call): nothing is done now"),
which goes through Add as the scheduled Word sync does; the crediting is book prose under
legal-document.reclaim-as-version.r.a-word-version-names-who-opened-it.

### 5. Options
1. Keep the Word sync's crediting (chosen; today).
2. The opener as last editor, and no Activity line from the pane's merges.
3. Credit the Word user Word reports instead of the opener, as a live rule.

### 6. Cost to people part way through
None: no one waits on it.

### 7. Data shape and undo
No new field. Lines already written stay; a later change of pick changes later merges only.

### 8. Law and privacy
n/a: no statute names it; the history is the record of who changed a legal document, and the PM chose
to keep crediting the opener.

### 9. Pick and why
Option 1, the PM's answer: it is what the Word sync does today, and the 10-minute limit keeps the
Activity short. Pre-mortem: someone else types in Roger's open Word and Roger is credited. Guard: the
same is true of the Word sync today; may_change_if covers it.

### 10. Proof that it works
Given Roger has the Northwind NDA open in Word with the pane open
When he types in 3 clauses over 5 minutes
Then the document shows Roger (who opened it in Clavia) as last editor, and the request's Activity has exactly one "edited Northwind NDA in Word" line by Roger
