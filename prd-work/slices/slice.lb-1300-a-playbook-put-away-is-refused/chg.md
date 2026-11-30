---
id: chg.2026-12-01.lb-1300-a-playbook-put-away-is-refused
kind: change
title: A playbook put away between the pick and Run is refused in plain words, with no playbook key
slice: slice.lb-1300-a-playbook-put-away-is-refused
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# A playbook put away between the pick and Run is refused in plain words, with no playbook key

## 1. Why
LB-1300 (automated QA run of 2026-11-28, LB-1126): a playbook put away after a lawyer picked it was
refused at Run in words that named its inside key. The book said nothing about this case; write-prd
added the rule first (chg.2026-12-01.a-playbook-put-away-is-refused), from the engineering decision on
Atlas (dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused). The code now follows it: one line in
the not-live step of `LB | review.analyse_document` on QA. No app/ change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.a-playbook-put-away-is-refused | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it; why: rule-differs:legal-document.run-playbook.r.a-playbook-put-away-is-refused.lb-1300, t.01, t.02, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-12-01.lb-1300-a-playbook-put-away-is-refused
why: a playbook put away between the pick and Run was refused with its inside key in the words; the book text is kept and the code follows it
decisions: [dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused]
added: []
changed: [legal-document.run-playbook.r.a-playbook-put-away-is-refused]
removed: []
```

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.a-playbook-put-away-is-refused · A playbook put away between the pick and Run is refused in plain words
**If** the playbook a person picked is put away (archived) before they press Run, **then the system shall** refuse the run on the server, write nothing, and give the reason "Refused: this playbook was put away, so it cannot run. Nothing was written.", with no playbook key in the words; the run stops the way every automation stops, and the pane shows that reason in its failed state (legal-document.run-playbook.r.the-pane-shows-words-states).

```rule
id: legal-document.run-playbook.r.a-playbook-put-away-is-refused
ears: unwanted
uses: []
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-11-29.a-run-on-a-playbook-put-away-is-refused
questions: []
examples: [legal-document.run-playbook.x.the-playbook-is-put-away-before-run]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6ae6c2536c50a7193c1c20dc_58.json "Refused: this playbook was put away, so it cannot run. Nothing was written."
  - fe:data/callable.ts "export const REFUSED_PREFIX = 'Refused:'"
```
