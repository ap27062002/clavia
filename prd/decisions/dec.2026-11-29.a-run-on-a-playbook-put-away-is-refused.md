---
id: dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused
kind: decision
title: A run on a playbook put away between the pick and Run stops as every automation stops, with plain words and no playbook key
status: agreed
---

# A run on a playbook put away between the pick and Run stops as every automation stops, with plain words and no playbook key

## 1. Question
Atlas LB-1300, filed from the QA run of 2026-11-28 (case
qa.flow.request-doc-playbook-ask.playbook-archived-between-pick-and-run): a lawyer picks a playbook
in a request document's side pane, and the playbook is put away before they press Run. The run is
refused and writes nothing, which is right. But the refusal comes back as a stopped run (HTTP 500
in the browser), and its words name the playbook's inside key: "Refused: playbook playbook-rradb8
is archived, not live. Nothing was written." The book said nothing about this case: the picker row
(legal-document.run-playbook.k.read-cap) says only that the picker lists live playbooks, and no
rule said what a run on a playbook put away after the pick answers, or in which words. The ticket
asked whether the stop should come back as a normal answer that says it was refused, or stay a stop
with new words.

## 2. Choice

```decision
id: dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused
question: How does a run on a playbook put away between the pick and Run come back, and in which words?
options: [the run keeps stopping the way every automation stops, which the app already reads, and only its words change to "Refused: this playbook was put away, so it cannot run. Nothing was written.", with no playbook key (recommended) | the run answers normally and says it was refused, with the pane saying the playbook was put away]
chosen: the run keeps stopping the way every automation stops, which the app already reads, and only its words change to "Refused: this playbook was put away, so it cannot run. Nothing was written.", with no playbook key
reason: Harshal Kotti decided this for engineering on 2026-11-29, on Atlas LB-1300, in these words: "Decided by engineering, no PM needed: the run keeps stopping the way every automation stops, which the app already reads on purpose (app/src/data/callable.ts failureMessage). We only change the words, so no inside key shows. New words: 'Refused: this playbook was put away, so it cannot run. Nothing was written.' Change is in the playbook run automation's archived check. Add the words to legal-document.run-playbook in the book." The app's failureMessage already shows a stopped run's own words when they start with "Refused:", so a normal answer would need a second way of reading every run for no gain to the lawyer. The inside key means nothing to a lawyer, so the words drop it
door: two-way
decided_by: engineering
date: 2026-11-29
answers: []
changes: [legal-document.run-playbook.r.a-playbook-put-away-is-refused]
may_change_if: the PM asks for a refused run to come back as a normal answer instead of a stop, or for other words on screen
```

## 3. Why
This is not a one-way door. Nothing is stored in a new shape, nothing is sent to anyone, nobody
part way through is moved, no data is deleted, and no permission changes: the run was refused and
wrote nothing before, and it still does. Only the words of the refusal change, and they can be
changed back by a code change with nothing lost, which is why engineering could decide it. Other
states that are not live (a draft, a playbook with no status) keep their own words; this decision
covers only a playbook put away.
