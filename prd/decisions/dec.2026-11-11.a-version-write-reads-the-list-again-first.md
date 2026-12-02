---
id: dec.2026-11-11.a-version-write-reads-the-list-again-first
kind: decision
title: A write to a document's version list reads the list again just before it writes, and changes only its own version
status: agreed
---

# A write to a document's version list reads the list again just before it writes, and changes only its own version

## 1. Question
A new version reads the document's version list, adds one and writes the whole list back. Two people putting a version on one document at the same moment can each write a list that leaves out the other's. What should happen?

## 2. Choice

```decision
id: dec.2026-11-11.a-version-write-reads-the-list-again-first
slice: slice.legal-document-every-version-editable
question: A new version reads the document's version list, adds one and writes the whole list back. Two people putting a version on one document at the same moment can each write a list that leaves out the other's. What should happen?
options: [the second run reads the list again just before it writes and adds its one version there; the second run is refused and told the document changed; nothing: the last write wins]
chosen: the second run reads the list again just before it writes and adds its one version there
reason: the PM's rule for two runs at once is that the second reads again just before it writes; this pick covers two writers of the version list only, Add and the approval clear on a save, and each changes only its own entry on the fresh list; adding a version does not clash with an approval clear, so neither is refused. The other whole-list writers (rename, the Word sync, reclaim and the rest) are not covered here and stay a named gap under hp.whole-list-writes-lose-a-handle and q.legal-document-update-rename-race
door: two-way
decided_by: agent: maker-a; step: pm answer
date: 2026-11-11
answers: [q.legal-document-add-same-time]
cases: [legal-document.edit-in-place.k.same-time-whole-list, hp.whole-list-writes-lose-a-handle]
row_answer: keep
changes: [legal-document.add.k.same-time, legal-document.edit-in-place.k.same-time-whole-list]
reference: pm:answers.md "the second run reads the request again just before it writes"
reference_option: the second run reads the list again just before it writes and adds its one version there
door_tests:
- stored data: no, the versions list keeps its shape; only the moment the list is read moves, so the same entries are written
- people part way: no, an add or an approval clear runs at once and holds nobody in a wait
- deletes data: no, nothing is removed; the chosen option keeps both writers' changes, where the last write wins would drop one
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, no data about anybody changes
- permissions: no, the same people may add a version and clear an approval
may_change_if: a real multi-user test shows two writes still landing within one read, which would need a guarded write the platform may not offer
```

## 3. Why

### 1. Restate the case
At the same moment Roger uploads v5 to document D1 and Ana's autosave clears v3's approval. Each run read D1's version list a moment before and writes the whole list back. Row: legal-document.edit-in-place.k.same-time-whole-list. Hard part: hp.whole-list-writes-lose-a-handle.

### 2. Who is hurt, and how many
Each document where two whole-list writers run within the same moment: 9 automations write the list (hp.whole-list-writes-lose-a-handle), and the approval clear runs on every autosave of an approved version. Unknown: count of such clashes on the tenant.

### 3. What the reference product does
The PM team is the reference. For two runs on one request at once: pm:answers.md "the second run reads the request again just before it writes" (q.obj-lb-request-change-status-same-time); that answer goes on to refuse when the status moved, because two status changes clash. Two version writes do not clash: each changes its own entry. For the rename race the PM left it to the developers (pm:answers.md "the developers' own judgement, once there is a real multi-user test to run against"). Page opened: pm:request-2026-11-03-edit-in-place.md, silent on two writers. The read-again answer states the rule; its refuse half does not apply to entries that do not clash.

### 4. What our code does today
Each writer sets the whole list it read: be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json "fieldName: 'properties.versions', setValue: vs]" and be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "setValue: vs + [version]". The book row is legal-document.add.k.same-time, which waits on this question.

### 5. Options
1. The second run reads the list again just before it writes and changes only its own entry (chosen, the PM's read-again way).
2. The second run is refused and told the document changed.
3. Nothing: the last write wins.

### 6. Cost to people part way through
Nobody waits. Under 1 Roger's v5 and Ana's cleared approval both stay. Under 2 one of them is told to try again. Under 3 one change is silently gone, and when it is an add, v5's doc is named by nothing and v5 is missing from the list.

### 7. Data shape and undo
No option changes what is stored in an entry; option 1 only reads the list later. Going back is a code change with no loss.

### 8. Law and privacy
n/a: no personal data moves; a doc named by nothing under option 3 would hold contract words no delete reaches (GDPR Art. 17), one more reason against option 3.

### 9. Pick and why
Option 1: the PM's read-again rule, with no refusal because the two changes do not clash. It lands on two writers only: Add (legal-document.add.k.same-time) and the approval clear on a save (legal-document.edit-in-place.k.same-time-whole-list); each reads the list again just before it writes and changes only its own entry. The other writers of the list, among them rename, the Word sync and reclaim, are not changed by this pick and stay a named gap under hp.whole-list-writes-lose-a-handle (the rename race is q.legal-document-update-rename-race, left to the developers). Pre-mortem: three months later a rename and a Word sync still write whole lists and drop a version's doc handle. Guard: none here; that gap is named, not closed. Second pre-mortem: Add and the approval clear still land in the same instant between the second read and the write. Guard: the proof holds both runs between read and write; a guarded write is the developers' call if it still fails.

### 10. Proof that it works
Given document D1 with v1 to v4, v3 approved, and the list read by both runs
When Roger's upload of v5 and Ana's autosave on v3 write at the same moment
Then D1 has v1 to v5, v3 is no longer approved, and every version still names its own editable doc
