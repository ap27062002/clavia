---
id: dec.2026-11-11.the-submit-run-adds-the-askers-papers
kind: decision
title: The submit run adds the asker's papers, and a later Add by the asker is refused
status: agreed
---

# The submit run adds the asker's papers, and a later Add by the asker is refused

## 1. Question
The PM chose that only legal adds a document or a version, plus the person who asked while they submit (his "3B", dec.2026-11-11.only-legal-adds-and-the-asker-while-submitting). But the New Request dialog makes the request first and then calls `Legal Document | Add` once per template or file, so on the server the asker's Add during the submit looks the same as a later Add by the asker. How is "while they submit" told apart from later?

## 2. Choice

```decision
id: dec.2026-11-11.the-submit-run-adds-the-askers-papers
slice: slice.legal-document-every-version-editable
question: The New Request dialog makes the request first and then calls Add once per template or file, so the asker's Add during the submit looks the same as a later Add by the asker. How is "while they submit" told apart from later?
options: [the submit call itself adds the asker's templates and files in the same run that makes the request, so Add is never called by the asker and a later Add by the asker is refused, with no new stored field; a new "submitting until" mark on the request, set when the request is made and cleared when the submit finishes, read by Add; keep today: Add checks no caller, and nothing new is written]
chosen: the submit call itself adds the asker's templates and files in the same run that makes the request, so Add is never called by the asker and a later Add by the asker is refused, with no new stored field
reason: Sujal Aggarwal took the recommended option in chat on 2026-11-11: pm:answers.md "the submit call itself adds the asker's templates and files in the same run that makes the request"
door: one-way
decided_by: person: Sujal Aggarwal, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-add-who-is-still-submitting]
cases: [legal-document.add.k.asker-still-submitting, hp.add-makes-docs-for-any-caller]
row_answer: block
changes: [legal-document.add.r.who-may-add]
rule_text:
- legal-document.add.r.who-may-add: **When** `Legal Document | Add` is called, **the system shall** run it only for a person who holds an app Legal role, and **shall** refuse every other caller, the deal team and the person who asked included, with the reason, adding nothing and making no editable doc. The person who asked adds papers only while they submit: Submit Request from the New Request dialog **shall** itself add their templates and Their paper in the same run that makes the request, with no new stored field, so a later Add by them is refused; a paper that fails in that run fails the whole submission, which is undone and the person told, as legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind says. The check **shall** be made by the automation from the platform's caller, not from what the caller passes. Not built yet: today Add checks nothing about who calls it, and the dialog calls Add once per paper after the request is made.
reference: pm:answers.md "legal only, plus the person who asked while they submit"
reference_option: the submit call itself adds the asker's templates and files in the same run that makes the request, so Add is never called by the asker and a later Add by the asker is refused, with no new stored field
door_tests:
- stored data: no, the pick adds no new stored field and no stored shape changes; only what the submit call takes changes; the turned-down second option would have stored a "submitting until" mark
- people part way: yes, a person who asked and has the New Request dialog open on an old screen while the build ships has made the request and not yet added their papers; their old screen's Add calls are refused, and they are told which papers did not go
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, it closes the door through which the person who asked could put a lasting editable copy of a file's words on a client's request after the submit
- permissions: yes, it decides when the person who asked may add, a server check that does not exist today
may_change_if: the PM wants the person who asked to add papers after the submit, or the submit run cannot add five papers in time
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option A. It completes the PM's 3B: the rule that carries it is legal-document.add.r.who-may-add; it is not built yet.

### 1. Restate the case
Roger, who is not legal, submits request R1 from the New Request dialog with template T1 and his own file F1. The dialog calls Create Request, then calls `Legal Document | Add` once for T1 and once for F1. A week later Roger calls Add again for R1 with F2. The rule lets the first two in and refuses the third, but the server cannot tell them apart. Row: legal-document.add.k.asker-still-submitting. Hard part: hp.add-makes-docs-for-any-caller.

### 2. Who is hurt, and how many
Every person who asks for a request and attaches papers in the dialog: 1 Add call per template or file, 2 for Roger's R1. Unknown: count of submits with papers on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit chose who may add: pm:answers.md "legal only, plus the person who asked while they submit". He did not say how a submit is told apart from later. Sujal Aggarwal chose how: pm:answers.md "the submit call itself adds the asker's templates and files in the same run that makes the request".

### 4. What our code does today
Built in code on feat/lb-561-every-version-editable, not yet proven: the dialog sends the papers with the submit, fe:clavia/intake/RequestForm.tsx "the papers go WITH the submit", and names each one the run could not add, fe:clavia/intake/RequestForm.tsx "A paper the submit could not add". The submit run that adds them is built in draft Legal Intake | Create Request (gated) v8, not deployed (prd-work/slices/slice.legal-document-every-version-editable/build/c-backend.md "saved draft version only. Nothing is deployed."), and Add's check that lets that run through is built in draft Legal Document | Add v35, not deployed. Until they are, the deployed run answers no papers and the dialog still adds each paper in its own call, as before: fe:clavia/intake/RequestForm.tsx "a submit run from before LB-561 takes no papers". The deployed Add reads the caller's roles: be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json "ON_LEGAL_SIDE_Z = !LEGAL_SIDE_Z.isEmpty() && MY_ROLES_Z.any { it in LEGAL_SIDE_Z }". Book rule: legal-document.add.r.who-may-add ("Not built yet").

### 5. Options
1. The submit call itself adds the asker's papers in the same run that makes the request; a later Add by the asker is refused; no new stored field (chosen).
2. A new "submitting until" mark on the request, read by Add.
3. Keep today: Add checks no caller.

### 6. Cost to people part way through
Roger, with the dialog open on an old screen when the build ships: his old screen's Add calls are refused, his request is made with no papers, and he is told which papers did not go; he asks legal to add them. After the build he adds papers in the dialog only.

### 7. Data shape and undo
No stored shape changes. The submit call takes the papers; going back is a deploy, with no loss.

### 8. Law and privacy
GDPR Art. 5(1)(f) (integrity and confidentiality): after the submit only legal can put a lasting copy of a file's words on a client's request. No message: CAN-SPAM n/a.

### 9. Pick and why
Option 1: it keeps the PM's 3B with no new stored shape. Pre-mortem: three months later a submit with five papers fails on one paper and leaves a request with only some of its papers. Guard: the PM's rule legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind holds for the submit run: a paper that fails undoes the whole submission and the person is told it failed, so no half-made request is left.

### 10. Proof that it works
Given Roger has no app Legal role, and Ana holds the Legal role
When Roger submits request R1 from the New Request dialog with template T1 and file F1, then calls `Legal Document | Add` for R1 with F2, and Ana calls Add for R1 with F3
Then R1 holds T1, F1 and F3, Roger's later call is refused with the reason and adds nothing, and no request row holds a new field
