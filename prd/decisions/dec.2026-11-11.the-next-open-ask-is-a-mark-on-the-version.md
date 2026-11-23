---
id: dec.2026-11-11.the-next-open-ask-is-a-mark-on-the-version
kind: decision
title: The ask at next open is a per-person mark kept on the version entry
status: agreed
---

# The ask at next open is a per-person mark kept on the version entry

## 1. Question
The PM chose that a person who typed into a version waiting for approval, and then closed the tab or reloaded, is asked "Restart the approval?" the next time they open that request (his "4A", dec.2026-11-11.a-closed-tab-asks-at-the-next-open). To ask later, the app must remember that this person edited this version while its approval waited and has not been asked yet. Where is that kept?

## 2. Choice

```decision
id: dec.2026-11-11.the-next-open-ask-is-a-mark-on-the-version
slice: slice.legal-document-every-version-editable
question: To ask a person who closed the tab after editing a version waiting for approval at their next open, the app must remember that this person edited this version. Where is that kept?
options: [a per-person, per-version "ask at next open" mark kept on the version entry, cleared when the approval is answered or the person picks, and erased with the document; kept in the person's own browser storage only, so it is lost on another device or browser and after the storage is cleared; keep today: nothing is stored, so a closed tab never asks]
chosen: a per-person, per-version "ask at next open" mark kept on the version entry, cleared when the approval is answered or the person picks, and erased with the document
reason: Sujal Aggarwal took the recommended option in chat on 2026-11-11: pm:answers.md "cleared when the approval is answered or the person picks, and erased with the document"
door: one-way
decided_by: person: Sujal Aggarwal, 2026-11-11
date: 2026-11-11
answers: [q.legal-document-restart-approval-ask-is-stored]
cases: [legal-document.edit-in-place.k.next-open-ask-is-stored, hp.approval-clear-has-no-version-path]
row_answer: keep
changes: [legal-document.edit-in-place.r.restart-approval-after-a-closed-tab, legal-document.f.versions]
rule_text:
- legal-document.edit-in-place.r.restart-approval-after-a-closed-tab: **When** a person who typed into a version that has an approval waiting closes the browser tab or reloads the page, so the page's own question cannot show, **the system shall** keep on that version's entry an "ask at next open" mark naming that person, one per person per version, and the next time that person opens that request, on any device, while the approval still waits, **shall** ask "v<n> is waiting for approval from <names>. You edited it. Restart the approval?" with Restart approval and Keep it, as legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval does; nothing **shall** be sent to the approvers until they pick Restart approval. Once the person picks, or the approval is answered, the mark **shall** be cleared and nothing asked; every writer of the version list **shall** keep the mark it does not change, and a document delete **shall** erase it with the version entry. This holds on every editable version, not only the newest. Not built yet.
reference: pm:answers.md "option A, ask it the next time they open that request"
reference_option: a per-person, per-version "ask at next open" mark kept on the version entry, cleared when the approval is answered or the person picks, and erased with the document
door_tests:
- stored data: yes, the pick adds a new stored mark to each version entry of legal-document.f.versions (a person id per version)
- people part way: yes, a person who edited a waiting version and closed the tab before the build ships has no mark, so is never asked about that edit
- deletes data: no, nothing is removed; the mark is erased with its document as the version entry already is
- sends to real people: no, storing the mark sends nothing; the Restart approval it leads to is the decided rule's
- money: no, nothing is charged
- law or privacy: yes, the mark names a person and what they edited, personal data kept on the document and erased with it
- permissions: no, the same people may edit and approve; the mark is read only for its own person
may_change_if: every whole-list writer of versions cannot keep the mark, or the PM wants the ask only in the same browser
```

## 3. Why
Sujal Aggarwal decided this in chat on 2026-11-11, taking the recommended option A. It completes the PM's 4A: the rule that carries it is legal-document.edit-in-place.r.restart-approval-after-a-closed-tab, and the field legal-document.f.versions now names the mark; not built yet.

### 1. Restate the case
v4 of the Northwind NDA waits for approval from Priya. Ana (legal) types into v4, it saves, and she closes the tab. Days later she opens request R1 on another computer. The rule says she is asked then, but the book had no field that holds the mark. Row: legal-document.edit-in-place.k.next-open-ask-is-stored. Hard part: hp.approval-clear-has-no-version-path.

### 2. Who is hurt, and how many
Each approver of a version with an approval waiting, and each legal person who edits such a version and closes the tab. At most 1 mark per person per version. Unknown: count of waiting approvals on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit chose the behaviour: pm:answers.md "option A, ask it the next time they open that request". Sujal Aggarwal chose where it is kept: pm:answers.md "cleared when the approval is answered or the person picks, and erased with the document".

### 4. What our code does today
Nothing is kept: the ask on leaving is decided but not built (legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval), and the save path writes the version list whole: be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json "fieldName: 'properties.versions', setValue: vs]".

### 5. Options
1. A per-person, per-version mark on the version entry (chosen).
2. The person's own browser storage only.
3. Keep today: nothing is stored.

### 6. Cost to people part way through
Ana, who closed a tab before the build ships: no mark exists, so she is not asked about that edit. After the build she is asked on any device at her next open, while Priya has not answered.

### 7. Data shape and undo
A new key on each version entry, written by every whole-list writer of versions (each must keep it: dec.2026-11-11.a-version-write-reads-the-list-again-first). Dropping it later loses the asks still waiting, so this is one-way.

### 8. Law and privacy
GDPR Art. 17: the mark names a person and the version they edited, data the Activity already holds; it is erased with the document, as the version entry is. No message: CAN-SPAM n/a.

### 9. Pick and why
Option 1: the only one that asks Ana on every device, as 4A wants, and the only one a document delete erases. Pre-mortem: three months later a rename or a Word sync rewrote the version list and dropped Ana's mark. Guard: every writer of versions reads the list again first and keeps keys it does not change; the proof runs a rename between the close and the next open.

### 10. Proof that it works
Given v4 of document D1 waits for approval from Priya, Ana types into v4 and closes the tab, and Ben renames D1
When Ana opens request R1 on another computer while Priya has not answered
Then Ana is asked "v4 is waiting for approval from Priya. You edited it. Restart the approval?", and after D1 is deleted no mark naming Ana is left anywhere
