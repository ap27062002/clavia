---
id: dec.2026-11-11.only-legal-adds-and-the-asker-while-submitting
kind: decision
title: Only legal adds a document or a version, plus the person who asked while they submit
status: agreed
---

# Only legal adds a document or a version, plus the person who asked while they submit

## 1. Question
`Legal Document | Add` checks nothing about who is calling: anybody who can call it can add a document or a version to any request, and once every version is editable each call also makes a lasting editable doc of the file's words. Who may add a document, or a new version, to a request?

## 2. Choice

```decision
id: dec.2026-11-11.only-legal-adds-and-the-asker-while-submitting
slice: slice.legal-document-every-version-editable
question: Legal Document Add checks nothing about who is calling. Who may add a document, or a new version, to a request?
options: [the people on the request — legal, the person who asked and the deal team — and nobody else; legal only, plus the person who asked while they submit; anybody who may open the request; keep today: Add checks nothing about who calls it]
chosen: legal only, plus the person who asked while they submit
reason: the PM's answer 3B: pm:answers.md "legal only, plus the person who asked while they submit"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-add-who-may]
cases: [legal-document.add.k.any-caller-makes-a-doc, hp.add-makes-docs-for-any-caller]
row_answer: block
changes: [legal-document.add.r.who-may-add, legal-document.add.k.who-may]
rule_text:
- legal-document.add.r.who-may-add · Only legal adds a document or a version, plus the person who asked while they submit: **When** `Legal Document | Add` is called, **the system shall** run it only for a person who holds an app Legal role, and **shall** refuse every other caller, the deal team and the person who asked included, with the reason, adding nothing and making no editable doc. The person who asked adds papers only while they submit: Submit Request from the New Request dialog **shall** itself add their templates and Their paper in the same run that makes the request, with no new stored field, so a later Add by them is refused; a paper that fails in that run fails the whole submission, which is undone and the person told, as legal-intake-settings.legal-intake-create-request.r.a-failed-run-leaves-nothing-behind says. The check **shall** be made by the automation from the platform's caller, not from what the caller passes. Not built yet: today Add checks nothing about who calls it, and the dialog calls Add once per paper after the request is made.
reference: pm:answers.md "legal only, plus the person who asked while they submit"
reference_option: legal only, plus the person who asked while they submit
door_tests:
- stored data: no, who may add changes no stored shape
- people part way: no, an add runs at once; a deal team member who uploaded before keeps what was added, and is refused from now on
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, a caller off the request could put a lasting editable copy of a file's words on any request; the pick closes that
- permissions: yes, the pick decides who may add, a server check that does not exist today, and it takes the add away from the deal team
may_change_if: the PM wants the deal team or the person who asked to add versions after the submit
```

## 3. Why
On 2026-11-11 Sujal Aggarwal completed this rule's sentence with dec.2026-11-11.the-submit-run-adds-the-askers-papers (how "while they submit" is told apart from later); the rule_text above is the sentence as it now stands.
Apoorva Ankit answered "3B" on Atlas LB-561 on 2026-11-11 (comment e_6af403cd2a78505607dbdf2f). It is not the recommended option (the people on the request): he chose the narrower circle. The rule is legal-document.add.r.who-may-add; the page's `who_may` already lists the lawyer, the legal admin and the person who asked, and the rule says the person who asked adds only while submitting.

### 1. Restate the case
Zed, who is on no part of request R1, calls `Legal Document | Add` directly with a file and R1's id. Dee, on R1's deal team, uploads a version. Roger, who asked, attaches his paper on the New Request dialog. Who may add? Row: legal-document.add.k.any-caller-makes-a-doc. Hard part: hp.add-makes-docs-for-any-caller.

### 2. Who is hurt, and how many
Every request: today a direct caller can add to any of them, each call leaving 1 lasting editable doc (unknown: count of people who can reach the automation on the tenant). Under the pick each deal team member who adds versions today is refused from now on; unknown, count on the tenant.

### 3. What the reference product does
The PM team is the reference. His answer: pm:answers.md "legal only, plus the person who asked while they submit". It matches the editing rule Vinay Khatri relayed, pm:answers.md "legal side only: the assignee, the request owner and the legal deal team edit", more than the posting rule.

### 4. What our code does today
Add checks nothing about who calls it (hp.add-makes-docs-for-any-caller); the book's case row legal-document.add.k.who-may pointed at the question, and the page's who_may lists lawyer, legal admin and requester with no server check.

### 5. Options
1. The people on the request: legal, the person who asked and the deal team.
2. Legal only, plus the person who asked while they submit (the PM's pick).
3. Anybody who may open the request.
4. Keep today: Add checks nothing.

### 6. Cost to people part way through
Nobody is part way through an add. A deal team member who uploads versions today is refused from now on, with the reason; what they added stays. The person who asked keeps attaching their paper on submit.

### 7. Data shape and undo
No stored shape changes. A refusal can be lifted later with no loss.

### 8. Law and privacy
GDPR Art. 5(1)(f) (integrity and confidentiality): only legal, and the person who asked at submit, can put a lasting copy of a file on a client's request. No message is sent: CAN-SPAM n/a.

### 9. Pick and why
Option 2, the PM's answer. Pre-mortem: three months later the person who asked wants to send a corrected draft and cannot. Guard: the refusal says who may add, so they ask legal; the PM may widen it later.

### 10. Proof that it works
Given request R1 with Ana holding an app Legal role, Roger as the person who asked, Dee on the deal team, and Zed on no part of R1
When Roger submits R1 from the New Request dialog with Their paper, then Ana, Roger, Dee and Zed each call `Legal Document | Add` with a .docx for R1
Then Roger's paper and Ana's file are added, and Roger's later call, Dee's and Zed's are refused with the reason and add nothing
