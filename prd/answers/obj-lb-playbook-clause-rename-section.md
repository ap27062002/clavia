---
id: book.answer-obj-lb-playbook-clause-rename-section
kind: generated
title: What happens when someone does this: Rename a section of a playbook
status: generated
---

# What happens when: Rename a section of a playbook

Action `obj-lb-playbook-clause.rename-section`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook-clause/rename-section.md](../part-2-playbooks/obj-lb-playbook-clause/rename-section.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the section's name, typed over; Rename Section (the pencil's tooltip) in the clause list" on Playbook sheet (each section's heading on the sheet, and in the clause list by the pencil or a double click).
- **Where the code starts it:** `screen.playbook-view.section-name`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

An editor types a new name over a section's name: on the section's heading on the sheet, or in the
clause list on the left (the pencil, or a double click on the name). A section is only the name its
clauses share (obj-lb-playbook-clause.r.a-section-is-the-name-its-clauses-share), so a rename writes
the new name onto every clause of the section. Marked `ours:
no-code-yet`: the new name is to reach the clause rows through an editor-checked automation
(obj-lb-playbook.r.every-write-checks-the-editor). Today the browser renames them with no check
(obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself).
Op `rename_section` of the edit automation now does the rename on the server, refusing a blank or
taken name (be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json "No section named "). The app has not moved onto it, so `ours: no-code-yet` stays here.

Each clause write starts obj-lb-playbook.lb-playbook-on-clause-change, which stamps the playbook's
last updated time.

(from [part-2-playbooks/obj-lb-playbook-clause/rename-section.md](../part-2-playbooks/obj-lb-playbook-clause/rename-section.md))

## 2. Rules it follows

#### obj-lb-playbook-clause.rename-section.r.typing-renames-every-clause-in-it · The new name is written onto every clause of the section, as it is typed
**When** an editor types a new section name, **the system shall** take the name without spaces at its ends, write it onto every clause of that section while it is typed, and save those clauses 700 ms after typing stops; the section keeps its place and its clauses keep their order.
- Status: decided; open: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.rename-section.x.risk-becomes-liability-and-risk: Given "Vendor MSA" has the section "Risk" with 3 clauses, and a section "Payment". When Ana types " Liability and risk " over "Risk" on its heading and stops typing. Then the heading and the clause list both read "Liability and risk", with no spaces at the ends; all 3 clauses carry the name "Liability and risk", and "Payment" is unchanged; read back: Ana reopens "Vendor MSA" from the Playbooks list and the section reads "Liability and risk", still first.

#### obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved · A blank name, or one another section has, is not saved
**If** the typed name is blank, or is the name of another section of the playbook, **then the system shall** not write it; on leaving the field a taken name says "A section with that name already exists.", and the section goes back to the name it had when the field was entered, as Escape does.
- Status: decided; open: q.obj-lb-playbook-clause-section-name-left-after-a-refusal.
- Example obj-lb-playbook-clause.rename-section.x.payment-is-taken: Given "Vendor MSA" has the sections "Risk" and "Payment". When Ana types "Payment" over "Risk", key by key, and clicks away. Then a message says A section with that name already exists.; no clause is named "Payment" twice over; there are still two sections; the first section is "Risk" again (today it is left as "Paymen", the gap).
- Example obj-lb-playbook-clause.rename-section.x.risk-is-emptied: Given "Vendor MSA" has the section "Risk". When Ana deletes the name "Risk" key by key and clicks away. Then no clause is saved with a blank section name; the section is "Risk" again (today it is left as "R", the gap).

#### obj-lb-playbook-clause.rename-section.r.escape-puts-the-name-back · Escape puts back the name the section had when the field was entered
**When** an editor presses Escape in a section's name, **the system shall** put back the name the section had when the field was entered, on every clause of it, and leave the field.
- Status: decided; open: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.rename-section.x.escape-brings-risk-back: Given "Vendor MSA" has the section "Risk". When Ana types "Liab" over "Risk" and presses Escape. Then the heading reads "Risk" again, and the field is left; read back: reopening "Vendor MSA" shows the section "Risk".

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
- **copy**: n/a, a rename never copies a clause.
- **deleted-link**: [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A save from a screen still open on a really deleted playbook is refused (decided; open: q.obj-lb-playbook-save-after-a-real-delete).
- **empty-input**: [obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved](../part-2-playbooks/obj-lb-playbook-clause/rename-section.md) · A blank name, or one another section has, is not saved (decided; open: q.obj-lb-playbook-clause-section-name-left-after-a-refusal).
- **input-while-busy**: [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- **outside**: n/a, nothing leaves the app.
- **part-done**: [obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A save that writes many clause rows stops at the first one that fails (decided; open: q.obj-lb-playbook-clause-many-row-write-fails).
- **same-time**: [obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Today the screens write clause rows through the edit automation, and the store's own writes stay open (today).
- **time**: [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- **who-may**: [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; open: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 8. Where the screen says something else

- screen.playbook-view.section-name shows: A section with that name already exists.. What really happens: the taken name is not saved; today the section keeps the last name typed that could stand, while the rule puts its old name back (rule [obj-lb-playbook-clause.rename-section.r.a-blank-or-taken-name-is-not-saved](../part-2-playbooks/obj-lb-playbook-clause/rename-section.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A change another writer makes shows on the open sheet once nothing here is unsaved (today).
- [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A save from a screen still open on a really deleted playbook is refused (decided; open: q.obj-lb-playbook-save-after-a-real-delete).
- [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- [obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A save that writes many clause rows stops at the first one that fails (decided; open: q.obj-lb-playbook-clause-many-row-write-fails).
- [obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Today the screens write clause rows through the edit automation, and the store's own writes stay open (today).
- [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; open: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 10. Open questions on the way

- [q.obj-lb-playbook-server-refuses-non-editor-writes](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Should the server refuse a change to a playbook's clauses, name, audience or link from someone who may not edit it, or is it enough that the screens hide the controls? If no answer: wait.
- [q.obj-lb-playbook-clause-many-row-write-fails](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) (two-way door, answered): Moving clauses, renaming a section or deleting a section writes several clause rows, one by one. When one of those writes fails, should the rows already written be put back, so others never see a half-done change? If no answer: as today: keep what was written, keep the whole change on screen with the save banner, and write the rest on the next edit (recommended).
- [q.obj-lb-playbook-clause-section-name-left-after-a-refusal](../part-2-playbooks/obj-lb-playbook-clause/rename-section.md) (two-way door, answered): A section's new name is saved as it is typed. When the person ends on a blank name, or on another section's name, and clicks away, which name is the section left with? If no answer: the name it had when the field was entered, as Escape does (recommended).
- [q.obj-lb-playbook-save-after-a-real-delete](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) (two-way door, answered): A screen still open on a playbook saves typing after a real delete. Today that writes a clause row for a playbook that is gone. What should happen? If no answer: refuse the save, keep the typing on screen, and say the playbook was deleted (recommended).
- [q.obj-lb-playbook-server-keeps-todays-details](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): When the playbook and clause writes move into checked automations, does the server do the same small things the browser does today (names, cuts, Undo, what is kept), or only the checks? If no answer: keep today's details: only the checks are new (recommended).

See also: [the obj-lb-playbook-clause page](../part-2-playbooks/obj-lb-playbook-clause/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
