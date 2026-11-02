---
id: book.answer-obj-lb-playbook-lb-playbook-on-clause-change
kind: generated
title: What happens when someone does this: Stamp a playbook's last change whenever one of its clauses changes
status: generated
---

# What happens when: Stamp a playbook's last change whenever one of its clauses changes

Action `obj-lb-playbook.lb-playbook-on-clause-change`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/lb-playbook-on-clause-change.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-on-clause-change.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Clavia (`actor.clavia`).
- **Started from:** the action Add a clause or a section to a playbook; the action Change a clause's title, positions and fallbacks; the action Delete a clause or a whole section; the action Move a clause or a section to a new place; the action Rename a section of a playbook; the action Copy a playbook (Duplicate, or Clone); the action Bring the agent's playbook into ours, after a chat reply; the action Restore an older version's clauses into the draft; the action Delete a playbook, or archive it when it was published or a contract uses it.
- **Its own rules:** 4 (1 decided, 3 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

`LB | playbook.on_clause_change` is a record trigger on the clause object. Each time a clause row is
created, changed or deleted, by the sheet or by an automation, it sets `updated_at` on the playbook
that row names. Nobody presses anything to start it.

The stamp is what the screens read as "unpublished changes": a playbook whose last change is newer
than its newest version has work not yet published
(fe:clavia/playbooks/playbookModel.ts "export function hasUnpublishedChanges(pb: Playbook): boolean {").
The list also sorts by it and shows it as Last updated.

(from [part-2-playbooks/obj-lb-playbook/lb-playbook-on-clause-change.md](../part-2-playbooks/obj-lb-playbook/lb-playbook-on-clause-change.md))

## 2. Rules it follows

#### obj-lb-playbook.lb-playbook-on-clause-change.r.every-clause-change-stamps-the-playbook · Every clause change stamps its playbook's last change
**When** a clause row is created, changed or deleted, **the system shall** set the last change of the playbook the row names to now, taking the playbook from the row as it was before when the row is gone, and shall write no other field.
- Status: today.
- Example obj-lb-playbook.lb-playbook-on-clause-change.x.a-title-edit-shows-unpublished-changes: Given "Vendor MSA" was published as v3 yesterday and not changed since. When the agent changes the title of one of its clauses. Then the playbook's last change is now; read back: the Playbooks list, read again, shows "Vendor MSA" as last updated today, and its page offers Publish Changes.

#### obj-lb-playbook.lb-playbook-on-clause-change.r.a-row-with-no-playbook-is-skipped · A clause change that names no playbook writes nothing
**If** the changed clause row names no playbook, before or after the change, **then the system shall** write nothing.
- Status: today.
- Example obj-lb-playbook.lb-playbook-on-clause-change.x.a-keyless-row: Given a clause row is written with no playbook named. When the trigger runs. Then nothing is written, and the run ends without an error.

#### obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped · A clause change of a playbook that is gone writes nothing and ends without an error
**If** the playbook a changed clause row names no longer exists, as during a real delete, **then the system shall** write nothing, leave no playbook row behind, and end the run without an error.
- Status: decided; open: q.obj-lb-playbook-stamp-when-playbook-gone.
- Example obj-lb-playbook.lb-playbook-on-clause-change.x.a-real-delete: Given Ana's draft "Old NDA" has 5 clauses and is never published or used. When a real delete removes its clause rows and then its playbook row, and the trigger runs for each clause. Then no stamp is written, and no run ends in an error; read back: the Playbooks list, read again, has no "Old NDA" and no row in its place.

#### obj-lb-playbook.lb-playbook-on-clause-change.r.a-bulk-write-stamps-once-per-row · A write of many clauses stamps once per row, and the stamps agree
**When** one run writes many clause rows (a restore, an import, a copy, a delete), **the system shall** stamp the playbook once per row, each with the time of that run, so the last stamp stands.
- Status: today.
- Example obj-lb-playbook.lb-playbook-on-clause-change.x.a-restore-of-ten-clauses: Given "Vendor MSA" has 10 clauses. When a restore writes all 10 clause rows in one run. Then the trigger runs 10 times and each stamps the playbook; read back: the playbook, read again, has one last change, from the last of the 10 runs.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, a copy's clause rows name the copy, so the copy is stamped, never the source.
- **deleted-link**: [obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped](../part-2-playbooks/obj-lb-playbook/lb-playbook-on-clause-change.md) · A clause change of a playbook that is gone writes nothing and ends without an error (decided; open: q.obj-lb-playbook-stamp-when-playbook-gone).
- **empty-input**: [obj-lb-playbook.lb-playbook-on-clause-change.r.a-row-with-no-playbook-is-skipped](../part-2-playbooks/obj-lb-playbook/lb-playbook-on-clause-change.md) · A clause change that names no playbook writes nothing (today).
- **outside**: n/a, nothing leaves Legal Brain.
- **same-time**: [obj-lb-playbook.lb-playbook-on-clause-change.r.a-bulk-write-stamps-once-per-row](../part-2-playbooks/obj-lb-playbook/lb-playbook-on-clause-change.md) · A write of many clauses stamps once per row, and the stamps agree (today).
- **time**: [obj-lb-playbook.lb-playbook-on-clause-change.x.a-title-edit-shows-unpublished-changes](../part-2-playbooks/obj-lb-playbook/lb-playbook-on-clause-change.md). Given "Vendor MSA" was published as v3 yesterday and not changed since. When the agent changes the title of one of its clauses. Then the playbook's last change is now; read back: the Playbooks list, read again, shows "Vendor MSA" as last updated today, and its page offers Publish Changes.
- **who-may**: n/a, a record trigger runs for every clause write, whoever made it; who may write the clause is the clause action's rule.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.obj-lb-playbook-stamp-when-playbook-gone](../part-2-playbooks/obj-lb-playbook/lb-playbook-on-clause-change.md) (two-way door, answered): A real delete removes the clause rows and then the playbook row. Each clause removed starts the stamp. What should the stamp do when the playbook row is already gone? If no answer: write nothing and end without an error (recommended).

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
