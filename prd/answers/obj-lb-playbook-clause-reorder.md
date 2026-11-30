---
id: book.answer-obj-lb-playbook-clause-reorder
kind: generated
title: What happens when someone does this: Move a clause or a section to a new place
status: generated
---

# What happens when: Move a clause or a section to a new place

Action `obj-lb-playbook-clause.reorder`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook-clause/reorder.md](../part-2-playbooks/obj-lb-playbook-clause/reorder.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Drag to Reorder (the grip's tooltip); a row or heading of the clause list carries too" on Playbook sheet (each clause and section heading on the sheet, and each row and heading of the clause list).
- **Where the code starts it:** `screen.playbook-view.drag`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

An editor carries a clause, or a whole section, to a new place: by its grip on the sheet, or by its
row or heading in the clause list on the left. A clause can move into another section. When it is
put down, the clauses are saved in their new order. Marked `ours:
no-code-yet`: the new order is to be written by an automation that checks the editor
(obj-lb-playbook.r.every-write-checks-the-editor). Today the browser writes it, unchecked
(obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself).
That automation is op `reorder` of the edit automation, deployed now; it refuses a list that does not
hold every clause once (be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "The order must list every clause of this playbook exactly once."). The
sheet still writes the order itself, so this page stays `ours: no-code-yet`.

The order is not stored as its own record. Each clause's section order and clause order are numbered
again from the new list (obj-lb-playbook-clause.r.order-is-worked-out-on-each-save), so a move
writes every clause whose number changed. Each write starts
obj-lb-playbook.lb-playbook-on-clause-change.

(from [part-2-playbooks/obj-lb-playbook-clause/reorder.md](../part-2-playbooks/obj-lb-playbook-clause/reorder.md))

## 2. Rules it follows

#### obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down · A carried clause lands just before the clause it is put on, in that clause's section
**When** an editor puts a carried clause down, **the system shall** place it just before the clause under the pointer, in that clause's section; over a section's heading, at the end of the section before it, or at the start of the first section; past the last row, at the end of the last section. The clause takes the name of the section it lands in, and the clauses are numbered again and saved.
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.reorder.x.late-fees-moves-to-risk: Given "Vendor MSA" has the section "Risk" with "Liability" (1.1) and "Indemnity" (1.2), then "Payment" with "Late fees" (2.1) and "Invoices" (2.2). When Ana carries "Late fees" by its grip and puts it down on "Indemnity". Then "Risk" reads "Liability" 1.1, "Late fees" 1.2, "Indemnity" 1.3; "Payment" holds only "Invoices", now 2.1; read back: Ana reopens "Vendor MSA" from the Playbooks list and sees the same order, with "Late fees" in "Risk".

#### obj-lb-playbook-clause.reorder.r.a-carried-section-moves-whole · A carried section moves whole, before the section it is put on
**When** an editor puts a carried section down, **the system shall** move the section and all its clauses, in their order, just before the section heading under the pointer, or to the end when there is none, and number the clauses again and save them.
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.reorder.x.payment-moves-to-the-top: Given "Vendor MSA" has the sections "Risk" (2 clauses) then "Payment" (2 clauses). When Ana carries the heading "Payment" in the clause list and puts it down on "Risk". Then "Payment" is section 1 with its 2 clauses in their order, and "Risk" is section 2; read back: the next reopen of "Vendor MSA" shows "Payment" first, and publishing it stores "Payment" first in the version.

#### obj-lb-playbook-clause.reorder.r.a-move-to-the-same-place-writes-nothing · A carry put back, or put down where it began, writes nothing
**If** a carry is ended by Escape, by the pointer being lost, or by putting the clause or section down where it began, **then the system shall** put it back where it was and write nothing.
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.reorder.x.escape-puts-it-back: Given "Vendor MSA" has "Liability" at 1.1. When Ana carries "Liability" halfway down the sheet and presses Escape. Then "Liability" goes back to 1.1; no clause row is written, and the playbook's last updated time does not move.

#### obj-lb-playbook-clause.reorder.r.nothing-is-carried-while-searching · Nothing can be carried while a search is typed, or on an older version
**While** a search is typed in the sheet's bar, or an older version is open, **the system shall** draw no grip and let nothing be carried, so a move is never made on a list that shows only some clauses.
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.reorder.x.no-grip-while-searching: Given Ana has typed "fee" in Search clauses, so only "Late fees" shows. When Ana looks for a grip on "Late fees". Then no grip is drawn, and pressing on the clause's heading carries nothing; read back: clearing the search shows every clause in its old order.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [obj-lb-playbook-clause.history.none](../part-2-playbooks/obj-lb-playbook-clause/00-about.md): none: no clause write leaves a history, audit, log or activity row. The only trace is the playbook's `updated_at`, which the clause trigger stamps. A clause's wording at a past time is kept only in a version's snapshot, which publish writes. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **call-fails**: [obj-lb-playbook-clause.x.a-save-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md). Given Ana's connection drops. When Ana types a new Not acceptable line and stops. Then the banner says the save failed and that her changes are still on screen; the new line is still on the sheet; her next edit saves both.
- **changed-while-open**: [obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A change another writer makes shows on the open sheet once nothing here is unsaved (today).
- **copy**: n/a, a move never copies a clause.
- **deleted-link**: [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A save from a screen still open on a really deleted playbook is refused (decided; answered: q.obj-lb-playbook-save-after-a-real-delete).
- **empty-input**: [obj-lb-playbook-clause.reorder.r.a-move-to-the-same-place-writes-nothing](../part-2-playbooks/obj-lb-playbook-clause/reorder.md) · A carry put back, or put down where it began, writes nothing (decided; answered: q.obj-lb-playbook-server-keeps-todays-details).
- **input-while-busy**: [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- **outside**: n/a, nothing leaves the app.
- **part-done**: [obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A save that writes many clause rows stops at the first one that fails (decided; answered: q.obj-lb-playbook-clause-many-row-write-fails).
- **same-time**: [obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Today the screens write clause rows through the edit automation, and the store's own writes stay open (today).
- **time**: [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- **who-may**: [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; answered: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A change another writer makes shows on the open sheet once nothing here is unsaved (today).
- [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A save from a screen still open on a really deleted playbook is refused (decided; answered: q.obj-lb-playbook-save-after-a-real-delete).
- [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- [obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A save that writes many clause rows stops at the first one that fails (decided; answered: q.obj-lb-playbook-clause-many-row-write-fails).
- [obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Today the screens write clause rows through the edit automation, and the store's own writes stay open (today).
- [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; answered: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 10. Open questions on the way

- [q.obj-lb-playbook-server-refuses-non-editor-writes](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Should the server refuse a change to a playbook's clauses, name, audience or link from someone who may not edit it, or is it enough that the screens hide the controls? If no answer: wait.
- [q.obj-lb-playbook-clause-many-row-write-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) (two-way door, answered): Moving clauses, renaming a section or deleting a section writes several clause rows, one by one. When one of those writes fails, should the rows already written be put back, so others never see a half-done change? If no answer: as today: keep what was written, keep the whole change on screen with the save banner, and write the rest on the next edit (recommended).
- [q.obj-lb-playbook-save-after-a-real-delete](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) (two-way door, answered): A screen still open on a playbook saves typing after a real delete. Today that writes a clause row for a playbook that is gone. What should happen? If no answer: refuse the save, keep the typing on screen, and say the playbook was deleted (recommended).
- [q.obj-lb-playbook-server-keeps-todays-details](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): When the playbook and clause writes move into checked automations, does the server do the same small things the browser does today (names, cuts, Undo, what is kept), or only the checks? If no answer: keep today's details: only the checks are new (recommended).

See also: [the obj-lb-playbook-clause page](../part-2-playbooks/obj-lb-playbook-clause/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
