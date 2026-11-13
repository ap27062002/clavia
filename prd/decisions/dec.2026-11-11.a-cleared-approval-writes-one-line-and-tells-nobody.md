---
id: dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody
kind: decision
title: A cleared approval writes one Activity line and tells nobody
status: agreed
---

# A cleared approval writes one Activity line and tells nobody

## 1. Question
Once every version is editable, an edit to an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). What does the clear write to the request's Activity, and is anybody told?

## 2. Choice

```decision
id: dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody
slice: slice.legal-document-every-version-editable
question: Once every version is editable, an edit to an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). What does the clear write to the request's Activity, and is anybody told?
options: [one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody; the same line, and the approvers are told by the app's usual notice, as a withdrawn approval tells them; no line and no message: the version simply no longer shows as approved]
chosen: one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody
reason: pm:answers.md "one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody"
door: one-way
decided_by: person: Sujal Aggarwal, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-edit-in-place-a-cleared-approval-who-is-told]
cases: [legal-document.edit-in-place~legal-activity.l.request, hp.edit-line-burst-key-has-no-version]
row_answer: keep
changes: [legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval]
rule_text:
- legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval: **When** an edit clears a version's approval (legal-document.edit-in-place.r.an-edit-clears-the-versions-approval), **the system shall** write one line on the request's Activity saying that the edit cleared that version's approval, naming the version (v<n>), and **shall** send no message to anybody, the approvers included. Not built yet.
reference: pm:answers.md "one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody"
reference_option: one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody
door_tests:
- stored data: yes, the request's Activity gains a new kind of history line, the cleared approval naming its version
- people part way: yes, approvers who already approved a version, or were asked to, find it no longer approved after an edit, without being told
- deletes data: no, the approval is cleared as dec.2026-11-10.an-edit-clears-a-versions-approval already decided; this choice only adds a line
- sends to real people: no, the chosen option sends no message; only the turned-down second option tells the approvers
- money: no, nothing is charged
- law or privacy: no, the line names the version and the person who edited, as an edited line does
- permissions: no, the same people may edit and approve
may_change_if: the PM, Apoorva Ankit, wants another option for feat.every-version-editable
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option, with the other open one-way doors of feat.every-version-editable (chg.2026-11-10.every-version-editable). The rule that carries it is legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval; it is not built yet.

### 1. Restate the case
Version v2 of document D1 on request R1 is approved by Bo. Ana types a word into v2 and the save lands, which clears v2's approval. What is written on R1's Activity, and is Bo told? Row: legal-document.edit-in-place~legal-activity.l.request. Hard part: hp.edit-line-burst-key-has-no-version (the clear line sits beside the per-version edited line).

### 2. Who is hurt, and how many
Approvers of a version that is edited after they approved it (1 or more per approval); everyone who reads the Activity to know whether a version is still approved. Unknown: count of approved versions on the tenant.

### 3. What the reference product does
The PM team is the reference. The answer row: pm:answers.md "one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody" (Sujal Aggarwal, 2026-11-11). Apoorva Ankit's 7A sets the clear itself: pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart". 7A says nothing about telling anybody; the 2026-11-11 answer settles that.

### 4. What our code does today
No save path clears an approval yet, so no line is written and no one hears of it (the rule legal-document.edit-in-place.r.an-edit-clears-the-versions-approval is marked not built).

### 5. Options
1. One Activity line naming the version, and no message (chosen).
2. The same line, and the approvers get the app's usual notice.
3. No line and no message.

### 6. Cost to people part way through
Bo, who approved v2: under 1 sees the line on R1's Activity when he next looks, and gets no notice; under 2 gets a notice he cannot unread; under 3 learns only by seeing v2 no longer approved.

### 7. Data shape and undo
Under 1 and 2 a new Activity line kind is written; lines already written stay. A notice under 2 cannot be taken back. Under 1 nothing leaves the app, so a later switch to 2 adds notices only from then on. One-way: a person decided it.

### 8. Law and privacy
n/a: the line names the version and the editor, as an edited line does; no message is sent, so CAN-SPAM and the Gmail and Yahoo sender rules do not arise.

### 9. Pick and why
Option 1, the person's answer: the clear is recorded where people look, and nobody gets a message for every small edit. Pre-mortem: three months later Bo signs off a deal believing v2 is still approved, because he never opened the Activity. Guard: the version list shows v2 as not approved, as legal-document.edit-in-place.r.an-edit-clears-the-versions-approval says; a notice can be added later if the PM asks.

### 10. Proof that it works
Given v2 of document D1 on request R1 approved by Bo
When Ana types into v2 and the save lands
Then v2 no longer shows as approved, R1's Activity has one line saying Ana's edit cleared v2's approval, naming v2, and Bo has no new notice or email
