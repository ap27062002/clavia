---
id: book.answer-obj-lb-playbook-clause-remove
kind: generated
title: What happens when someone does this: Delete a clause or a whole section
status: generated
---

# What happens when: Delete a clause or a whole section

Action `obj-lb-playbook-clause.remove`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook-clause/remove.md](../part-2-playbooks/obj-lb-playbook-clause/remove.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Delete" on Delete Clause (the question's foot, on the right); "Delete, under This will delete “<section>” and the <n> clauses in it." on Delete Section (the question's foot, on the right); "Delete Clause (the tooltip), a bin" on Playbook sheet (each clause's heading).
- **Where the code starts it:** `screen.confirm-delete-clause.delete`, `screen.confirm-delete-section.delete`, `screen.playbook-view.delete-clause`.
- **Its own rules:** 6 (5 decided, 1 unknown).
- **Linked things it reaches:** 4 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-contract-review-clause.l.playbook-clause → keep; obj-lb-playbook-version.l.snapshot-clauses → keep; obj-lb-contract-review-clause.l.playbook-clause → keep; obj-lb-playbook-version.l.snapshot-clauses → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

An editor deletes one clause, or a whole section with every clause in it, from the playbook sheet.
The rows are deleted for real, and a message offers Undo. Marked `ours:
no-code-yet`, for one gap: the delete is to run in an automation that checks the editor
(obj-lb-playbook.r.every-write-checks-the-editor); today the browser deletes the row unchecked
(obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself). A clause delete asks first, as a
section delete does.
For the first gap, op `remove_clauses` of the edit automation now deletes only clauses of this
playbook (be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_37.json "ks.each { k -> deleted << [clause_key: k, id: byKey[k].id] }"). The browser does not use it yet,
so this page keeps `ours: no-code-yet`.

The clauses after it are numbered again (obj-lb-playbook-clause.r.order-is-worked-out-on-each-save),
and a section left with no clause is gone (obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share).
Each delete starts obj-lb-playbook.lb-playbook-on-clause-change, which stamps the playbook's last
updated time. Undo is obj-lb-playbook-clause.add.r.undo-writes-the-deleted-clauses-again.

(from [part-2-playbooks/obj-lb-playbook-clause/remove.md](../part-2-playbooks/obj-lb-playbook-clause/remove.md))

## 2. Rules it follows

#### obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first · Deleting a clause asks first
**When** an editor presses Delete Clause, **the system shall** ask first, naming the clause, and delete nothing until the person presses Delete in that question; Cancel, Escape or a click outside the question leaves the clause as it is.
- Status: decided; answered: q.obj-lb-playbook-clause-delete-confirms.
- Example obj-lb-playbook-clause.remove.x.ana-is-asked-before-liability-goes: Given Ana owns the draft "Vendor MSA"; its section "Risk" holds "Liability" (1.1) and "Indemnity" (1.2). When Ana presses Delete Clause on "Liability", then Delete in the question. Then before she presses Delete, "Liability" is still on the sheet; after it, "Liability" is gone, "Indemnity" is 1.1, and a message says Deleted “Liability” with Undo; read back: Ana reopens "Vendor MSA" from the Playbooks list; "Liability" is not there and the Clauses column says 1 less.

#### obj-lb-playbook-clause.remove.r.the-clause-question-words · The words of the clause delete question
**The system shall** word the clause delete question as q.obj-lb-playbook-clause-delete-question-words decides. Today it is built with words copied from the section's question, which is the pattern to follow: the title Delete Clause and the line This will delete “<clause>”., with Untitled clause for a clause with no title. When the clause is its section's last, the section goes with it, and today's words do not say so.
- Status: unknown; open: q.obj-lb-playbook-clause-delete-question-words.
- Example obj-lb-playbook-clause.remove.x.the-last-clause-takes-its-section: Given "Vendor MSA" has the sections "Risk" (2 clauses) and "Notices", whose only clause is "Addresses". When Ana presses Delete Clause on "Addresses". Then the question is worded as q.obj-lb-playbook-clause-delete-question-words decides; today it says This will delete “Addresses”. and nothing of "Notices"; after Delete, "Addresses" and the section "Notices" are both gone from the sheet; read back: Ana reopens "Vendor MSA"; only the section "Risk" is there.

#### obj-lb-playbook-clause.remove.r.a-section-delete-asks-first · Deleting a section asks first and says how many clauses go
**When** an editor presses Delete Section, **the system shall** ask first, saying the section's name and how many clauses go with it, and delete nothing until the person presses Delete; Cancel, Escape or a click outside the question leaves the section as it is.
- Status: decided; answered: q.obj-lb-playbook-clause-delete-confirms.
- Example obj-lb-playbook-clause.remove.x.the-payment-section-goes: Given "Vendor MSA" has the sections "Risk" (2 clauses) and "Payment" (3 clauses). When Ana presses Delete Section on "Payment". Then the question says This will delete “Payment” and the 3 clauses in it.; Cancel leaves all 3 clauses; Delete takes all 3 off and the message says Deleted “Payment” and its 3 clauses; read back: after Delete, reopening "Vendor MSA" shows only the section "Risk".

#### obj-lb-playbook-clause.remove.r.a-confirmed-delete-removes-the-rows · A confirmed delete removes the rows at once and offers Undo
**When** an editor confirms a delete, **the system shall** take the clause, or every clause of the section, off the sheet, delete each row with the next save, number the clauses after it again, and show "Deleted “<title>”", or "Deleted “<section>” and its <n> clauses", with Undo.
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.remove.x.ana-is-asked-before-liability-goes: Given Ana owns the draft "Vendor MSA"; its section "Risk" holds "Liability" (1.1) and "Indemnity" (1.2). When Ana presses Delete Clause on "Liability", then Delete in the question. Then before she presses Delete, "Liability" is still on the sheet; after it, "Liability" is gone, "Indemnity" is 1.1, and a message says Deleted “Liability” with Undo; read back: Ana reopens "Vendor MSA" from the Playbooks list; "Liability" is not there and the Clauses column says 1 less.
- Example obj-lb-playbook-clause.remove.x.the-payment-section-goes: Given "Vendor MSA" has the sections "Risk" (2 clauses) and "Payment" (3 clauses). When Ana presses Delete Section on "Payment". Then the question says This will delete “Payment” and the 3 clauses in it.; Cancel leaves all 3 clauses; Delete takes all 3 off and the message says Deleted “Payment” and its 3 clauses; read back: after Delete, reopening "Vendor MSA" shows only the section "Risk".

#### obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause · Every version keeps a deleted clause as it was
**When** a clause is deleted, **the system shall** leave every version of the playbook as it was, so each version that held the clause still shows it with its wording, and restoring such a version writes the clause again under the same clause key.
- Status: decided; answered: q.obj-lb-playbook-version-when-made.
- Example obj-lb-playbook-clause.remove.x.v1-still-holds-liability: Given "Vendor MSA" is published as v1, which holds "Liability". When Ana deletes "Liability" from the draft. Then the v1 row is unchanged; read back: Ana opens v1 from Versions and reads "Liability" with its wording; restoring v1 brings "Liability" back under its old key.

#### obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too · A clause a contract review cites is removed like any other; the review reads its pinned version
**When** an editor deletes a clause that a contract review cites, **the system shall** delete it like any other clause, and leave the review clause with its key; the review keeps working, because it reads the clause from the version it pinned, and a screen that looks the clause up shows it as deleted.
- Status: decided; answered: q.obj-lb-playbook-clause-remove-a-cited-clause.
- Example obj-lb-playbook-clause.remove.x.a-cited-clause-goes: Given "Vendor MSA" is published as v1, and a review of contract C1 pinned v1 and cites "Liability". When Ana deletes "Liability" from the draft and confirms. Then the clause row is gone; the review clause still holds its key; read back: Ana opens the review of C1, and it still grades "Liability" against v1's wording.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-contract-review-clause.l.playbook-clause** (obj-lb-contract-review-clause → obj-lb-playbook-clause): **keep**. The review clause keeps the deleted clause's key and reads the clause from the version it pinned; the store's foreign key on that key must allow the clause row to go (`f.review-clause-fk-blocks-clause-delete`).
  - Rule [obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too](../part-2-playbooks/obj-lb-playbook-clause/remove.md) · A clause a contract review cites is removed like any other; the review reads its pinned version (its words are above).
- **obj-lb-playbook-version.l.snapshot-clauses** (obj-lb-playbook-version → obj-lb-playbook-clause): **keep**. Every version keeps the clause's id and its wording in its snapshot, unchanged.
  - Rule [obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause](../part-2-playbooks/obj-lb-playbook-clause/remove.md) · Every version keeps a deleted clause as it was (its words are above).

### Things that point at this obj-lb-playbook-clause, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **obj-lb-contract-review-clause.l.playbook-clause** (obj-lb-contract-review-clause stores it at `playbook_clause`): **keep**. Home: [obj-lb-contract-review-clause.l.playbook-clause](../part-7-contracts/obj-lb-contract-review-clause/00-about.md).
  - Rule [obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too](../part-2-playbooks/obj-lb-playbook-clause/remove.md) · A clause a contract review cites is removed like any other; the review reads its pinned version (its words are above).
- **obj-lb-playbook-version.l.snapshot-clauses** (obj-lb-playbook-version stores it at `snapshot.clauses[].id` (the clause key without the playbook key and the dash)): **keep**. Home: [obj-lb-playbook-version.l.snapshot-clauses](../part-2-playbooks/obj-lb-playbook-version/00-about.md).
  - Rule [obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause](../part-2-playbooks/obj-lb-playbook-clause/remove.md) · Every version keeps a deleted clause as it was (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [obj-lb-playbook-clause.history.none](../part-2-playbooks/obj-lb-playbook-clause/00-about.md): none: no clause write leaves a history, audit, log or activity row. The only trace is the playbook's `updated_at`, which the clause trigger stamps. A clause's wording at a past time is kept only in a version's snapshot, which publish writes. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **call-fails**: [obj-lb-playbook-clause.x.a-save-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md). Given Ana's connection drops. When Ana types a new Not acceptable line and stops. Then the banner says the save failed and that her changes are still on screen; the new line is still on the sheet; her next edit saves both.
- **changed-while-open**: [obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A change another writer makes shows on the open sheet once nothing here is unsaved (today).
- **copy**: n/a, a delete never copies a clause.
- **deleted-link**: [obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too](../part-2-playbooks/obj-lb-playbook-clause/remove.md) · A clause a contract review cites is removed like any other; the review reads its pinned version (decided; answered: q.obj-lb-playbook-clause-remove-a-cited-clause).
- **empty-input**: [obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A section is the name its clauses share (today).
- **input-while-busy**: [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- **outside**: n/a, nothing leaves the app.
- **part-done**: [obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A save that writes many clause rows stops at the first one that fails (decided; answered: q.obj-lb-playbook-clause-many-row-write-fails).
- **same-time**: [obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Today the screens write clause rows through the edit automation, and the store's own writes stay open (today).
- **time**: n/a, the delete is written with the next save, 700 ms later, and Undo after that writes the clauses again rather than holding the delete back.
- **who-may**: [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; answered: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 8. Where the screen says something else

- screen.confirm-delete-clause.delete shows: Delete Clause; This will delete “<clause>”.. What really happens: the clause is deleted, and when it is its section's last, the section goes too, which the words do not say; the words were copied from the section's question and are not decided (rule [obj-lb-playbook-clause.remove.r.the-clause-question-words](../part-2-playbooks/obj-lb-playbook-clause/remove.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A change another writer makes shows on the open sheet once nothing here is unsaved (today).
- [obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A section is the name its clauses share (today).
- [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- [obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A save that writes many clause rows stops at the first one that fails (decided; answered: q.obj-lb-playbook-clause-many-row-write-fails).
- [obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Today the screens write clause rows through the edit automation, and the store's own writes stay open (today).
- [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; answered: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 10. Open questions on the way

- [q.obj-lb-playbook-clause-remove-a-cited-clause](../part-2-playbooks/obj-lb-playbook-clause/remove.md) (one-way door, answered): A contract review clause names the playbook clause it was graded against, by its key. When an editor deletes that clause from the draft, what happens? Restoring a version keeps such a clause; the sheet's delete does not check. If no answer: wait.
- [q.obj-lb-playbook-server-refuses-non-editor-writes](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Should the server refuse a change to a playbook's clauses, name, audience or link from someone who may not edit it, or is it enough that the screens hide the controls? If no answer: wait.
- [q.obj-lb-playbook-version-when-made](../part-2-playbooks/obj-lb-playbook-version/00-about.md) (one-way door, answered): When is a playbook version saved? If no answer: wait.
- [q.obj-lb-playbook-clause-delete-confirms](../part-2-playbooks/obj-lb-playbook-clause/remove.md) (two-way door, answered): Deleting a section asks first; deleting a clause does not. Should a clause delete ask first too? If no answer: both confirm: deleting a clause asks first, as deleting a section already does.
- [q.obj-lb-playbook-clause-delete-question-words](../part-2-playbooks/obj-lb-playbook-clause/remove.md) (two-way door, open): Deleting a clause now asks first. Its words were copied from the section's question - the title "Delete Clause" and the line This will delete “<clause>”. - and no one decided them. When the clause is the last one in its section, the section goes with it and the words do not say so. Which words should the question use? If no answer: the title Delete Clause and the line This will delete “<clause>”.; when it is the section's last clause, the line says so: This will delete “<clause>” and the section “<section>”, which has no other clause. (recommended).
- [q.obj-lb-playbook-clause-many-row-write-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) (two-way door, answered): Moving clauses, renaming a section or deleting a section writes several clause rows, one by one. When one of those writes fails, should the rows already written be put back, so others never see a half-done change? If no answer: as today: keep what was written, keep the whole change on screen with the save banner, and write the rest on the next edit (recommended).
- [q.obj-lb-playbook-server-keeps-todays-details](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): When the playbook and clause writes move into checked automations, does the server do the same small things the browser does today (names, cuts, Undo, what is kept), or only the checks? If no answer: keep today's details: only the checks are new (recommended).

See also: [the obj-lb-playbook-clause page](../part-2-playbooks/obj-lb-playbook-clause/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
