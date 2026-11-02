---
id: book.answer-obj-lb-playbook-clause-add
kind: generated
title: What happens when someone does this: Add a clause or a section to a playbook
status: generated
---

# What happens when: Add a clause or a section to a playbook

Action `obj-lb-playbook-clause.add`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook-clause/add.md](../part-2-playbooks/obj-lb-playbook-clause/add.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Add Clause" on Playbook sheet (under a clause's cards); "Add New Section" on Playbook sheet (the small menu under the + (Add Clause or Section) in the sheet's bar); "Add a clause" on Playbook sheet (the empty sheet); "Add a section" on Playbook sheet (the empty sheet); "Add Clause (the tooltip), a +" on Playbook sheet (each section's heading); "Undo" on Playbook sheet (the message after a clause or section is deleted).
- **Where the code starts it:** `screen.playbook-view.add-clause-after`, `screen.playbook-view.section-add-clause`, `screen.playbook-view.add-section`, `screen.playbook-view.empty-add-clause`, `screen.playbook-view.empty-add-section`, `screen.playbook-view.undo-delete`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** obj-lb-playbook-clause.l.playbook → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

An editor adds a blank clause to the playbook sheet: after a clause, at the end of a section, or as
the first clause of a new section. The Undo after a delete also comes here, because it writes the
deleted clauses again. Marked `ours: no-code-yet`: the new row is to be made by an automation that first checks the
person is an editor (obj-lb-playbook.r.every-write-checks-the-editor). Today the browser makes it,
unchecked (obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself). Where the new clause
lands and what it holds stay as written here.
Op `add_clause` of the edit automation is that automation, deployed; it refuses a key already on the
playbook (be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json "is already on this playbook. Nothing was written."). The sheet does not call it
yet, so `ours: no-code-yet` stays on this page.

A section is not a record (obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share), so
adding a section is adding one clause under a new section name. Each add starts
obj-lb-playbook.lb-playbook-on-clause-change, which stamps the playbook's last updated time.

(from [part-2-playbooks/obj-lb-playbook-clause/add.md](../part-2-playbooks/obj-lb-playbook-clause/add.md))

## 2. Rules it follows

#### obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked · A new clause goes where the person asked, blank
**When** an editor presses Add Clause under a clause, or the + on a section's heading, or Add a clause on an empty playbook, **the system shall** add one blank clause with a new clause key: just after that clause, in its section; at the end of that section; or at the end of the last section, under "General" when the playbook has none. It then numbers the clauses again and saves the new row with the next save, typed into or not.
- Status: decided; open: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.add.x.a-clause-after-liability: Given Ana owns the draft "Vendor MSA", whose section "Risk" holds "Liability" (1.1) then "Indemnity" (1.2). When Ana presses Add Clause under "Liability", types nothing, and waits a second. Then a blank clause "Untitled clause" sits at 1.2, and "Indemnity" moves to 1.3; the new row's clause key starts with the playbook's key and a dash; read back: Ana closes "Vendor MSA" and opens it again from the Playbooks list, and "Untitled clause" is still at 1.2.
- Example obj-lb-playbook-clause.add.x.the-first-clause-of-an-empty-playbook: Given Ana's draft "NDA" has no clauses, so the sheet says "No clauses yet". When Ana presses Add a clause. Then one blank clause shows, in a section named "General"; read back: the Playbooks list shows "NDA" with 1 in its Clauses column.

#### obj-lb-playbook-clause.add.r.a-new-section-is-one-blank-clause · A new section is one blank clause under a new name
**When** an editor picks Add New Section from the + in the sheet's bar, or Add a section on an empty playbook, **the system shall** add one blank clause at the end of the playbook under the name "New section", or "New section 2", "New section 3" and on when that name is taken, and put the cursor in the section's name, selected, so typing renames it.
- Status: decided; open: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.add.x.a-second-new-section: Given "Vendor MSA" already has a section named "New section". When Ana picks Add New Section from the + in the sheet's bar. Then a section "New section 2" with one blank clause shows at the end; its name is selected, ready to type over; read back: reopening "Vendor MSA" shows "New section 2" as the last section.

#### obj-lb-playbook-clause.add.r.undo-writes-the-deleted-clauses-again · Undo after a delete writes the clauses again under their old keys
**When** an editor presses Undo on the message after a clause or a section was deleted, **the system shall** put the playbook's clauses back as they were just before the delete, in their old places, and write each deleted clause again as a new row under its old clause key, so a contract review that names that key finds it again.
- Status: decided; open: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.add.x.undo-brings-liability-back: Given "Vendor MSA" has the clause "Liability" with the key vendor-msa-k3x9qa; a contract review clause names vendor-msa-k3x9qa. When Ana deletes "Liability" and presses Undo on the message that follows. Then "Liability" is back in its old place with its old wording; the row for it has the key vendor-msa-k3x9qa again, under a new record id; read back: reopening "Vendor MSA" shows "Liability", and the review clause's key names a row again.

## 3. What happens to linked things

### Links this action changes

- **obj-lb-playbook-clause.l.playbook** (obj-lb-playbook-clause → obj-lb-playbook): **keep**. The new row names its playbook by the playbook's key, and the playbook row itself is not changed by the add; its last updated time is stamped by obj-lb-playbook.lb-playbook-on-clause-change.
  - Rule [obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked](../part-2-playbooks/obj-lb-playbook-clause/add.md) · A new clause goes where the person asked, blank (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [obj-lb-playbook-clause.history.none](../part-2-playbooks/obj-lb-playbook-clause/00-about.md): none: no clause write leaves a history, audit, log or activity row. The only trace is the playbook's `updated_at`, which the clause trigger stamps. A clause's wording at a past time is kept only in a version's snapshot, which publish writes. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **call-fails**: [obj-lb-playbook-clause.x.a-save-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md). Given Ana's connection drops. When Ana types a new Not acceptable line and stops. Then the banner says the save failed and that her changes are still on screen; the new line is still on the sheet; her next edit saves both.
- **changed-while-open**: [obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A change another writer makes shows on the open sheet once nothing here is unsaved (today).
- **copy**: n/a, an add never copies a clause; copying a playbook copies its clauses, which is obj-lb-playbook.lb-playbook-duplicate.
- **deleted-link**: [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A save from a screen still open on a really deleted playbook is refused (decided; open: q.obj-lb-playbook-save-after-a-real-delete).
- **empty-input**: [obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked](../part-2-playbooks/obj-lb-playbook-clause/add.md) · A new clause goes where the person asked, blank (decided; open: q.obj-lb-playbook-server-keeps-todays-details).
- **input-while-busy**: [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- **outside**: n/a, nothing leaves the app; the agent reads the new clause only on the next turn of the chat.
- **part-done**: [obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A save that writes many clause rows stops at the first one that fails (decided; open: q.obj-lb-playbook-clause-many-row-write-fails).
- **same-time**: [obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Today the browser writes clause rows itself, with no check on the server (today).
- **time**: [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- **who-may**: [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; open: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A change another writer makes shows on the open sheet once nothing here is unsaved (today).
- [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A save from a screen still open on a really deleted playbook is refused (decided; open: q.obj-lb-playbook-save-after-a-real-delete).
- [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- [obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A save that writes many clause rows stops at the first one that fails (decided; open: q.obj-lb-playbook-clause-many-row-write-fails).
- [obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Today the browser writes clause rows itself, with no check on the server (today).
- [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; open: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 10. Open questions on the way

- [q.obj-lb-playbook-server-refuses-non-editor-writes](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Should the server refuse a change to a playbook's clauses, name, audience or link from someone who may not edit it, or is it enough that the screens hide the controls? If no answer: wait.
- [q.obj-lb-playbook-clause-many-row-write-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) (two-way door, answered): Moving clauses, renaming a section or deleting a section writes several clause rows, one by one. When one of those writes fails, should the rows already written be put back, so others never see a half-done change? If no answer: as today: keep what was written, keep the whole change on screen with the save banner, and write the rest on the next edit (recommended).
- [q.obj-lb-playbook-save-after-a-real-delete](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) (two-way door, answered): A screen still open on a playbook saves typing after a real delete. Today that writes a clause row for a playbook that is gone. What should happen? If no answer: refuse the save, keep the typing on screen, and say the playbook was deleted (recommended).
- [q.obj-lb-playbook-server-keeps-todays-details](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): When the playbook and clause writes move into checked automations, does the server do the same small things the browser does today (names, cuts, Undo, what is kept), or only the checks? If no answer: keep today's details: only the checks are new (recommended).

See also: [the obj-lb-playbook-clause page](../part-2-playbooks/obj-lb-playbook-clause/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
