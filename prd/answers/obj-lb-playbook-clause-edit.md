---
id: book.answer-obj-lb-playbook-clause-edit
kind: generated
title: What happens when someone does this: Change a clause's title, positions and fallbacks
status: generated
---

# What happens when: Change a clause's title, positions and fallbacks

Action `obj-lb-playbook-clause.edit`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook-clause/edit.md](../part-2-playbooks/obj-lb-playbook-clause/edit.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Add Fallback; today gone at four, though the product has no ceiling (obj-lb-playbook-clause.r.any-number-of-fallbacks), a gap" on Playbook sheet (under a clause's cards); "the clause's title; Untitled clause when empty" on Playbook sheet (each clause's heading); "Fallback when the clause has one; Fallback 1, Fallback 2 and on when it has two or more: What we can concede to." on Playbook sheet (each fallback card, after Starting Position and Not acceptable, as the reference app has them (LB-494)); "Delete Fallback, or Delete Fallback 1, Delete Fallback 2 and on (the tooltip, with the card's own name), a bin" on Playbook sheet (each fallback card's corner); "Not acceptable: What we will not accept." on Playbook sheet (each clause's second card, after Starting Position and before the fallbacks (LB-494)); "Starting Position: Our ideal position, in plain words." on Playbook sheet (each clause's first card).
- **Where the code starts it:** `screen.playbook-view.clause-title`, `screen.playbook-view.starting-position`, `screen.playbook-view.not-acceptable`, `screen.playbook-view.fallback`, `screen.playbook-view.add-fallback`, `screen.playbook-view.fallback-remove`.
- **Its own rules:** 5 (3 decided, 1 today, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

An editor types into a clause on the playbook sheet: its title, its Starting Position, what is Not
acceptable, and its fallbacks — any number, in order
(obj-lb-playbook-clause.r.any-number-of-fallbacks); today's screen and store stop at four, the
store's cap, not the product's. They can also add an empty fallback card or delete one. The
words are saved a moment after typing stops, by `LB | playbook.edit` (op `edit_clause`), which
refuses anyone but the owner and an archived playbook
(obj-lb-playbook.r.every-write-checks-the-editor; obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself).
It also refuses a field it does not know
(be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "Unknown clause field: "). Which fields an edit writes stays as written here.

Each edit starts obj-lb-playbook.lb-playbook-on-clause-change, which stamps the playbook's last
updated time. That is what turns the Publish dialog's button into Publish Changes.

(from [part-2-playbooks/obj-lb-playbook-clause/edit.md](../part-2-playbooks/obj-lb-playbook-clause/edit.md))

## 2. Rules it follows

#### obj-lb-playbook-clause.edit.r.only-the-edited-fields-are-written · An edit writes only the fields typed into, on top of the stored row
**When** an editor changes a clause's title, Starting Position, Not acceptable or a fallback, **the system shall** write only the fields changed on this screen since the last save, on top of the clause row as it is stored, so a change another writer made to the clause's other fields stays.
- Status: today; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.edit.x.ana-softens-liability: Given Ana owns the draft "Vendor MSA"; its clause "Liability" starts from "capped at fees paid"; the agent has just changed its Not acceptable line from the chat to "no cap at all". When Ana changes the Starting Position to "capped at twice the fees paid" and stops typing. Then the clause starts from "capped at twice the fees paid"; its Not acceptable line still reads "no cap at all"; read back: Ana reopens "Vendor MSA" from the Playbooks list and sees both lines as above.

#### obj-lb-playbook-clause.edit.r.words-are-kept-as-typed · The words are stored as typed, with no length limit and nothing cut
**When** an editor types into a clause, **the system shall** store the words exactly as typed, spaces and line breaks included, with no length limit; an empty title shows as "Untitled clause", and an empty position on an older version shows as "Not set".
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.edit.x.only-spaces-in-the-starting-position: Given the clause "Audit" of "Vendor MSA" has an empty Starting Position. When Ana types three spaces into its Starting Position and stops typing. Then the three spaces are stored as typed; read back: reopening "Vendor MSA" shows the box empty-looking, and Publish later lists "Audit" as a clause to finish.

#### obj-lb-playbook-clause.edit.r.add-fallback-adds-an-empty-card · Add Fallback adds an empty card, and an empty card is not saved
**When** an editor presses Add Fallback, **the system shall** add an empty fallback card below the others, write nothing until words are typed into it, and drop a card that is still empty when the clause is read again.
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.edit.x.an-empty-fallback-goes-on-reopen: Given the clause "Liability" has one fallback. When Ana presses Add Fallback, types nothing, and closes the playbook. Then nothing is written for the empty card; read back: Ana opens "Vendor MSA" again, and "Liability" shows one fallback card and Add Fallback.

#### obj-lb-playbook-clause.edit.r.deleting-a-fallback-moves-the-later-ones-up · Deleting a fallback moves the ones below it up one place
**When** an editor deletes a fallback card, **the system shall** take that fallback and its drafting wording off the clause, move each later fallback up one place with its own drafting wording, and leave the last place blank; it asks nothing first.
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook-clause.edit.x.fallback-2-is-deleted: Given the clause "Liability" has Fallback 1 "F1", Fallback 2 "F2" and Fallback 3 "F3". When Ana deletes the Fallback 2 card. Then the clause shows Fallback 1 "F1" and Fallback 2 "F3"; the stored third fallback is blank; read back: reopening "Vendor MSA" shows two fallback cards, "F1" then "F3".

#### obj-lb-playbook-clause.edit.r.an-edit-leaves-the-hidden-wording-alone · An edit leaves what a clause covers and its drafting wording as stored
**When** an editor changes a clause, **the system shall** do with what the clause covers and with its drafting wording what q.obj-lb-playbook-clause-covers-and-drafting-hidden decides. Today an edit never writes `covers`, the Starting Position's drafting or Not acceptable's drafting, because no screen shows them; only a fallback's drafting moves, with its fallback.
- Status: unknown; open: q.obj-lb-playbook-clause-covers-and-drafting-hidden.
- Example obj-lb-playbook-clause.edit.x.drafting-stays-after-an-edit: Given the seeded clause "Liability" has drafting wording under its Starting Position. When Ana changes the clause's title to "Limitation of liability". Then the title is "Limitation of liability"; read back: the stored row for "Liability" still holds the same drafting wording.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [obj-lb-playbook-clause.history.none](../part-2-playbooks/obj-lb-playbook-clause/00-about.md): none: no clause write leaves a history, audit, log or activity row. The only trace is the playbook's `updated_at`, which the clause trigger stamps. A clause's wording at a past time is kept only in a version's snapshot, which publish writes. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: [obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A change another writer makes shows on the open sheet once nothing here is unsaved (today).
- **copy**: n/a, an edit never copies a clause.
- **deleted-link**: [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A save from a screen still open on a really deleted playbook is refused (decided; answered: q.obj-lb-playbook-save-after-a-real-delete).
- **empty-input**: [obj-lb-playbook-clause.edit.r.words-are-kept-as-typed](../part-2-playbooks/obj-lb-playbook-clause/edit.md) · The words are stored as typed, with no length limit and nothing cut (decided; answered: q.obj-lb-playbook-server-keeps-todays-details).
- **input-while-busy**: [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- **outside**: n/a, nothing leaves the app; the agent reads the new words only on the next turn of the chat.
- **same-time**: [obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Today the screens write clause rows through the edit automation, and the store's own writes stay open (today).
- **time**: [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- **who-may**: [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; answered: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · A change another writer makes shows on the open sheet once nothing here is unsaved (today).
- [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) · A save from a screen still open on a really deleted playbook is refused (decided; answered: q.obj-lb-playbook-save-after-a-real-delete).
- [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- [obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Today the screens write clause rows through the edit automation, and the store's own writes stay open (today).
- [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; answered: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 10. Open questions on the way

- [q.obj-lb-playbook-server-refuses-non-editor-writes](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Should the server refuse a change to a playbook's clauses, name, audience or link from someone who may not edit it, or is it enough that the screens hide the controls? If no answer: wait.
- [q.obj-lb-playbook-clause-covers-and-drafting-hidden](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) (two-way door, open): Each clause stores what it covers and the contract wording for each position. No screen shows or edits them, and an import sets them blank. Should they stay hidden? If no answer: keep them stored and hidden, as today (recommended).
- [q.obj-lb-playbook-save-after-a-real-delete](../part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md) (two-way door, answered): A screen still open on a playbook saves typing after a real delete. Today that writes a clause row for a playbook that is gone. What should happen? If no answer: refuse the save, keep the typing on screen, and say the playbook was deleted (recommended).
- [q.obj-lb-playbook-server-keeps-todays-details](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): When the playbook and clause writes move into checked automations, does the server do the same small things the browser does today (names, cuts, Undo, what is kept), or only the checks? If no answer: keep today's details: only the checks are new (recommended).

See also: [the obj-lb-playbook-clause page](../part-2-playbooks/obj-lb-playbook-clause/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
