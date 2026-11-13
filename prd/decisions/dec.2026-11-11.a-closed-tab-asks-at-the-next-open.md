---
id: dec.2026-11-11.a-closed-tab-asks-at-the-next-open
kind: decision
title: A person who closed the tab after editing a version waiting for approval is asked the next time they open that request
status: agreed
---

# A person who closed the tab after editing a version waiting for approval is asked the next time they open that request

## 1. Question
A person who typed into a version that has an approval waiting is asked "Restart the approval?" when they leave the document. When they close the browser tab or reload instead, the page's own question cannot show. Once every version is editable this can happen on any editable version. What then?

## 2. Choice

```decision
id: dec.2026-11-11.a-closed-tab-asks-at-the-next-open
slice: slice.legal-document-every-version-editable
question: When a person closes the browser tab or reloads after typing into a version that has an approval waiting, the page's own question cannot show. What then?
options: [ask it the next time they open that request; don't ask: the waiting approval stays as it is and nothing is sent, as today; show the browser's own "leave page?" warning]
chosen: ask it the next time they open that request
reason: the PM's answer 4A: pm:answers.md "ask it the next time they open that request"
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-restart-approval-on-tab-close]
cases: [legal-document.edit-in-place.k.approval-clear-on-every-save-path, hp.approval-clear-has-no-version-path]
row_answer: clear
changes: [legal-document.edit-in-place.r.restart-approval-after-a-closed-tab]
rule_text:
- legal-document.edit-in-place.r.restart-approval-after-a-closed-tab: **When** a person who typed into a version that has an approval waiting closes the browser tab or reloads the page, so the page's own question cannot show, **the system shall** keep on that version's entry an "ask at next open" mark naming that person, one per person per version, and the next time that person opens that request, on any device, while the approval still waits, **shall** ask "v<n> is waiting for approval from <names>. You edited it. Restart the approval?" with Restart approval and Keep it, as legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval does; nothing **shall** be sent to the approvers until they pick Restart approval. Once the person picks, or the approval is answered, the mark **shall** be cleared and nothing asked; every writer of the version list **shall** keep the mark it does not change, and a document delete **shall** erase it with the version entry. This holds on every editable version, not only the newest. Not built yet.
reference: pm:answers.md "ask it the next time they open that request"
reference_option: ask it the next time they open that request
door_tests:
- stored data: yes, the pick needs a new stored mark per person and version (edited while an approval waited, not yet asked)
- people part way: yes, approvers already asked about a version keep answering on words that changed until the editor is asked at the next open
- deletes data: no, nothing is removed; the mark is dropped once used
- sends to real people: yes, when the editor picks Restart approval at the next open, the approvers are told the ask was withdrawn and asked again
- money: no, nothing is charged
- law or privacy: yes, an approval is a legal sign-off on contract words; the pick puts the restart question to the editor instead of letting a sign-off land unseen on changed words
- permissions: no, the same people may edit and approve
may_change_if: people find the late question confusing after the approver already answered
```

## 3. Why
On 2026-11-11 Sujal Aggarwal completed this rule's sentence with dec.2026-11-11.the-next-open-ask-is-a-mark-on-the-version (where the "ask at next open" mark is kept); the rule_text above is the sentence as it now stands.
Apoorva Ankit answered "4A" on Atlas LB-561 on 2026-11-11 (comment e_6af403cd2a78505607dbdf2f), the recommended option. The rule is legal-document.edit-in-place.r.restart-approval-after-a-closed-tab.

### 1. Restate the case
v4 of the Northwind NDA waits for approval from Priya. Ana (legal) types into v4, it saves, and she closes the browser tab. The page's own "Restart the approval?" question never shows. Row: legal-document.edit-in-place.k.approval-clear-on-every-save-path. Hard part: hp.approval-clear-has-no-version-path.

### 2. Who is hurt, and how many
Each approver of a version with an approval waiting (1 or more per ask), and each legal person who edits such a version and closes the tab. The number of versions with an approval waiting is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. His answer: pm:answers.md "ask it the next time they open that request". It carries his earlier rule that a person who leaves after edits is asked: pm:answers.md "done editing = when they leave the document (close the pane, switch document or version, leave the page) after edits".

### 4. What our code does today
The ask on leaving is decided but not built: legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval says "Not built yet", so today nobody is asked anything. legal-document.edit-in-place.r.restart-approval-after-a-closed-tab was unknown until this answer.

### 5. Options
1. Ask it the next time they open that request (the PM's pick).
2. Don't ask: the waiting approval stays as it is.
3. Show the browser's own "leave page?" warning, which cannot offer Restart approval.

### 6. Cost to people part way through
Priya, asked about v4 and not yet answered, keeps the ask until Ana next opens the request and picks. Ana, who closed the tab, is asked when she next opens R1, only while the approval still waits.

### 7. Data shape and undo
A new mark per person and version is stored and read on the next open; dropping it later loses the asks still waiting. A Restart approval that went out cannot be taken back. One-way.

### 8. Law and privacy
An approval is a legal sign-off on contract words. The mark names the editor and the version only, data the Activity already holds (GDPR: no new personal data). The withdraw and re-ask are app notices to the approvers, not marketing: CAN-SPAM n/a.

### 9. Pick and why
Option 1, the PM's answer: it keeps his rule that a person who leaves after edits is asked, on the only path that can still ask the full question. Pre-mortem: three months later Priya approved v4 before Ana reopened, and Ana's late Restart withdrew a finished approval. Guard: the ask shows only while the approval still waits.

### 10. Proof that it works
Given v4 of document D1 waits for approval from Priya, and Ana types into v4 and it saves
When Ana closes the tab, and later opens request R1 again while Priya has not answered
Then Ana sees the restart question for v4, naming Priya, with its two buttons, and Priya gets no message unless Ana restarts
