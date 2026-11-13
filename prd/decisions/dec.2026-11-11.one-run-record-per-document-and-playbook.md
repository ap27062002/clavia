---
id: dec.2026-11-11.one-run-record-per-document-and-playbook
kind: decision
title: A run record stays one per reader, document and playbook, and a run on any version replaces the last
status: agreed
---

# A run record stays one per reader, document and playbook, and a run on any version replaces the last

## 1. Question
Once every version is editable, a playbook run checks the version on show, and its OBJ_lb_contract names the document and that version. But the run record is kept one per reader, document and playbook (dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it), so Ana's run on v2 replaces the record her run on v1 wrote. Should a run record be kept per version?

## 2. Choice

```decision
id: dec.2026-11-11.one-run-record-per-document-and-playbook
slice: slice.legal-document-every-version-editable
question: Should a playbook run record be kept per version, so a run on one version never replaces another's?
options: [one run record per reader, document, version and playbook, so a run on one version never replaces another's; keep today: one run record per reader, document and playbook, and a run on any version replaces the last]
chosen: keep today: one run record per reader, document and playbook, and a run on any version replaces the last
reason: the PM's answer to this question, pm:answers.md "one run record per reader, document and playbook, and a run on any version replaces the last" (his words "7B", Atlas LB-561, comment e_6af403cd2a78505607dbdf2f); it keeps his earlier 3A on where a run is kept
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-run-playbook-one-contract-per-version]
cases: [legal-document.run-playbook~legal-document.l.contract, hp.cards-and-runs-follow-their-version]
row_answer: keep
changes: []
keeps_today: legal-document.run-playbook.r.where-a-run-is-kept already keeps one OBJ_lb_contract per reader, document and playbook, naming the version it read, as the Word add-in does; the key is not changed
reference: pm:answers.md "one run record per reader, document and playbook, and a run on any version replaces the last"
reference_option: keep today: one run record per reader, document and playbook, and a run on any version replaces the last
door_tests:
- stored data: no, the pick keeps the key and shape the Word add-in's automation already shares; the per-version key is not chosen
- people part way: no, nothing is built yet, so nobody has runs on an older version; records already written stay as they are
- deletes data: yes, a run on one version overwrites the review clause rows of a run on another, so that version's stored results are replaced; the PM chose this knowingly
- sends to real people: no, nothing leaves the app
- money: no, a run costs the same
- law or privacy: no, the pick keeps fewer copies of clause words than the other option, and the document's delete takes them (legal-document.delete.k.run-contracts)
- permissions: no, who may run is unchanged (dec.2026-11-10.only-legal-runs-and-applies-playbooks)
may_change_if: legal wants to read an older version's run back after running another version
```

## 3. Why
Apoorva Ankit answered "7B" on Atlas LB-561 on 2026-11-11 (comment e_6af403cd2a78505607dbdf2f): keep today. It is not the recommended option. The page still shows each version's last run from its own memory (dec.2026-11-11.a-version-switch-shows-that-versions-run); only the stored record is one per document.

### 1. Restate the case
Ana runs the NDA playbook on v1 of the Northwind NDA; the analysis automation writes record C1 for Ana, the Northwind NDA and the NDA playbook, naming v1. She then switches to v2 and runs the same playbook. The key finds C1 and updates it to v2's results. Row: legal-document.run-playbook~legal-document.l.contract. Hard part: hp.cards-and-runs-follow-their-version.

### 2. Who is hurt, and how many
Every legal person who runs the same playbook on two versions of one document: up to 200 runs a day and 20 people at once (dec.2026-11-10.request-doc-playbook-ask-load-and-cost). Records per document: 1 per reader and playbook.

### 3. What the reference product does
The PM team is the reference. His 3A: pm:answers.md "the same analysis automation writes one OBJ_lb_contract per reader, document and playbook (source request, naming the document and its version)". His answer to this question keeps it: pm:answers.md "one run record per reader, document and playbook, and a run on any version replaces the last" ("7B").

### 4. What our code does today
The Word add-in's automation keeps one contract per reader, document and playbook: fe:data/wordPlaybooks.ts "The automation keeps one contract per (reader, source 'word', document, playbook) and updates". The rule is legal-document.run-playbook.r.where-a-run-is-kept.

### 5. Options
1. One run record per reader, document, version and playbook.
2. Keep today: one per reader, document and playbook; a run on any version replaces the last (the PM's pick).

### 6. Cost to people part way through
Nothing is built yet, so nobody has a run on an older version. Records already written stay as they are.

### 7. Data shape and undo
The shape and key stay as today. Results a later run replaces cannot be read back. Moving to option 1 later changes the key for new runs only.

### 8. Law and privacy
GDPR Art. 17: the review clause rows copy the document's clause words; the pick keeps one set per reader and playbook, and the document's delete takes them (legal-document.delete.k.run-contracts). No message is sent: CAN-SPAM n/a.

### 9. Pick and why
Option 2, the PM's answer: one stored run per document, shared with the Word add-in. Pre-mortem: three months later Ana reloads the page and v1's run is gone because she ran v2. Guard: the page keeps each version's last run in its own memory while it is open; a run is quick to do again.

### 10. Proof that it works
Given the Northwind NDA has v1 and v2, both added after every version became editable, and Ana runs the NDA playbook on v1
When Ana runs the NDA playbook on v2
Then exactly one OBJ_lb_contract exists for Ana, the Northwind NDA and the NDA playbook, naming v2 with v2's review clause rows
