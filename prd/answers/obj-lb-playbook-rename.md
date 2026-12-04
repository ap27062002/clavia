---
id: book.answer-obj-lb-playbook-rename
kind: generated
title: What happens when someone does this: Rename a playbook
status: generated
---

# What happens when: Rename a playbook

Action `obj-lb-playbook.rename`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/rename.md](../part-2-playbooks/obj-lb-playbook/rename.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the playbook's name, typed over where it is written (Rename, the tooltip)" on Playbook header and title menu (the header, beside a chat or after Rename in the title menu, on the newest version only; with a title menu, a press on the name opens it and a second press closes it again, as Escape or a press outside the menu does (chat-thread.r.the-name-menu-closes-on-a-second-press, dec.2026-11-30.the-name-menu-closes-on-a-second-press); read only while the playbook is archived (obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed)); "Rename" on Playbook header and title menu (the title menu, on the newest version, while the playbook is not archived. Decided: for every editor (obj-lb-playbook.rename): the owner, an Admin or a Contributor on the playbook's chat, and a Legal Admin); "the title, typed into; Untitled playbook when empty" on Playbook sheet (the top of the sheet, on the newest version; read only while the playbook is archived (obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed)); "Playbook name (the aria-label); Untitled playbook when empty" on Rename Playbook (the dialog's field; Enter saves); "Rename" on Rename Playbook (the foot of the dialog, on the right); "Undo, on Renamed to “<name>”" on Rename Playbook (the message after a rename).
- **Where the code starts it:** `screen.rename-playbook-dialog.rename`, `screen.rename-playbook-dialog.name`, `screen.rename-playbook-dialog.undo`, `screen.playbook-artifact.name`, `screen.playbook-artifact.rename`, `screen.playbook-view.title`.
- **Its own rules:** 7 (6 decided, 1 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A playbook is renamed in the Rename dialog from the list's row menu, in the name in the playbook's
header (Rename in the title menu puts the cursor there), or in the title on the sheet. Each writes
the name and the last change.

Each of them sends the name to `LB | playbook.edit` (op `rename`), which trims the name, writes it alone
with the last change, and refuses anyone but the owner, an archived playbook and a blank name, writing nothing
(obj-lb-playbook.r.every-write-checks-the-editor).

The controls treat an emptied name in different ways today, and the PM has not chosen one
(obj-lb-playbook.rename.r.a-blank-name). The agent finds a published playbook by its current name,
so renaming one renames it for the agent at once
(obj-lb-playbook.r.the-agent-reads-the-current-name-and-description).

(from [part-2-playbooks/obj-lb-playbook/rename.md](../part-2-playbooks/obj-lb-playbook/rename.md))

## 2. Rules it follows

#### obj-lb-playbook.rename.r.rename-writes-the-name · Rename writes the new name and the last change, and nothing else
**When** an editor renames a playbook, **the system shall** write the new name, with spaces at the ends taken off, and stamp the last change, and keep every other field as it is stored at that moment.
- Status: today; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Uses the test [obj-lb-playbook.c.may-edit](../part-2-playbooks/obj-lb-playbook/00-about.md) (may edit this playbook): the person owns it, or holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), read from their own role row on that chat, else the link's row (decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only). Those are share roles on that one chat: the chat's Admin is not the Admin level role and never makes a person a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin may edit every playbook, their own and anybody else's, without being an editor of it (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). A Commenter on that chat may not edit; they see it (obj-lb-playbook.c.may-see) and comment. A chat named in an address never counts. The screens check it; the server checks it in the edit, import and restore automations on QA only, and UAT's copies still let the owner alone (Atlas LB-637)
- Example obj-lb-playbook.rename.x.ana-renames-from-the-list: Given Ana owns the draft "NDA". When Ana opens Rename Playbook from its row, types "Mutual NDA " and presses Rename. Then the name is "Mutual NDA", and the row glows; "Renamed to “Mutual NDA”" shows with Undo; read back: the Playbooks list, read again, shows "Mutual NDA", last updated now.
- Example obj-lb-playbook.rename.x.the-agent-renamed-it-meanwhile: Given Ana has "NDA" open on its sheet, and is typing in a clause. When the agent renames it "NDA (mutual)" from the chat, and Ana's clause edit saves after. Then Ana's save keeps the name "NDA (mutual)", because she did not edit the name; read back: the playbook, opened again, is named "NDA (mutual)" and has Ana's clause edit.

#### obj-lb-playbook.rename.r.an-unchanged-name-writes-nothing · Rename with the same name writes nothing
**If** the new name is the same as the stored one, **then the system shall** write nothing; the dialog's Rename stays greyed until the name is new.
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook.rename.x.the-same-name: Given Ana owns the draft "NDA". When Ana opens Rename Playbook and leaves the name as "NDA". Then Rename stays greyed, and nothing is written.

#### obj-lb-playbook.rename.r.a-blank-name · An emptied name keeps the old name, everywhere
**If** a person empties the name and confirms, in any rename control, **then the system shall** keep the old name and write nothing.
- Status: decided; answered: q.obj-lb-playbook-rename-blank.
- Example obj-lb-playbook.rename.x.the-sheet-title-is-emptied: Given Ana owns the draft "NDA", open on its sheet. When Ana deletes every letter of the sheet's title and waits. Then the old name "NDA" is kept, and nothing is written; read back: the Playbooks list, read again, still shows "NDA".

#### obj-lb-playbook.rename.r.how-a-live-name-is-compared · Two published names are the same when they match with case and outer spaces ignored
**If** a published playbook is renamed to a name another published playbook has, comparing the two with case and spaces at the ends ignored, **then the system shall** refuse it, as obj-lb-playbook.r.live-names-are-unique says, keep the old name, and say "Another live playbook already has this name."
- Status: decided; answered: q.obj-lb-playbook-live-name-compare.
- Example obj-lb-playbook.rename.x.a-taken-live-name: Given two published playbooks exist, "NDA" and Ana's "Vendor MSA". When Ana renames "Vendor MSA" to "nda". Then "nda" counts as "NDA", so the rename is refused, and "Vendor MSA" keeps its name; the screen says "Another live playbook already has this name.".

#### obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed · An archived playbook cannot be renamed
**While** a playbook is archived, **the system shall** offer no rename control on it, and turn down a rename that still arrives, keeping its name, with words that point to Restore to drafts.
- Status: decided; answered: q.obj-lb-playbook-archived-name-is-read-only.
- Example obj-lb-playbook.rename.x.an-archived-one: Given Ana's "Vendor MSA" is archived. When Ana's direct call runs obj-lb-playbook.rename with the name "Old MSA". Then the call is refused with words that say to restore it to a draft first; "Vendor MSA" keeps its name.

#### obj-lb-playbook.rename.r.the-dialog-offers-undo · The Rename dialog offers Undo, which writes the old name back
**When** a rename from the dialog is written, **the system shall** close the dialog, make the row glow and say "Renamed to “<name>”" with Undo; Undo writes the old name back, and says "The old name could not be put back." when it fails.
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook.rename.x.ana-renames-from-the-list: Given Ana owns the draft "NDA". When Ana opens Rename Playbook from its row, types "Mutual NDA " and presses Rename. Then the name is "Mutual NDA", and the row glows; "Renamed to “Mutual NDA”" shows with Undo; read back: the Playbooks list, read again, shows "Mutual NDA", last updated now.

#### obj-lb-playbook.rename.r.a-failed-rename-says-so · A rename that fails keeps the old name and says so
**If** the rename write fails, **then the system shall** keep the stored name and say "Couldn't rename this playbook. Try again." in the dialog, or "Couldn't rename this artifact. Try again." with Retry in the header; in the header it **shall** show the name the records hold, not the one that failed, until a save succeeds, and **when** Retry is pressed it **shall** write the rename once more so the new name lands (dec.2026-11-30.retry-after-a-failed-rename-saves-the-name).
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook.rename.x.the-network-drops: Given Ana renames "NDA" in its header, and the network drops. When the write fails. Then "Couldn't rename this artifact. Try again." shows with Retry; read back: the Playbooks list, read again, still shows "NDA".

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [obj-lb-playbook.rename.x.the-agent-renamed-it-meanwhile](../part-2-playbooks/obj-lb-playbook/rename.md). Given Ana has "NDA" open on its sheet, and is typing in a clause. When the agent renames it "NDA (mutual)" from the chat, and Ana's clause edit saves after. Then Ana's save keeps the name "NDA (mutual)", because she did not edit the name; read back: the playbook, opened again, is named "NDA (mutual)" and has Ana's clause edit.
- **copy**: n/a, a rename never copies; a copy takes "<name> copy" (obj-lb-playbook.lb-playbook-duplicate).
- **deleted-link**: [obj-lb-playbook.rename.r.a-failed-rename-says-so](../part-2-playbooks/obj-lb-playbook/rename.md) · A rename that fails keeps the old name and says so (decided; answered: q.obj-lb-playbook-server-keeps-todays-details).
- **empty-input**: [obj-lb-playbook.rename.r.a-blank-name](../part-2-playbooks/obj-lb-playbook/rename.md) · An emptied name keeps the old name, everywhere (decided; answered: q.obj-lb-playbook-rename-blank).
- **outside**: n/a, nothing leaves Legal Brain.
- **same-time**: [obj-lb-playbook.x.two-renames-the-last-one-stands](../part-2-playbooks/obj-lb-playbook/00-about.md). Given the playbook "NDA" is open in two tabs of the owner. When one tab renames it "NDA mutual" and, a moment later, the other renames it "NDA one-way". Then the row is named "NDA one-way"; nothing tells the first tab its name was lost.
- **time**: n/a, the dialog and the header write at once; the sheet's 700 ms is obj-lb-playbook-clause.r.typing-saves-after-700-ms.
- **who-may**: [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; answered: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 8. Where the screen says something else

- screen.rename-playbook-dialog.rename shows: Another live playbook already has this name. (not built). What really happens: today no rename is refused for a taken name, so nothing is said (rule [obj-lb-playbook.rename.r.how-a-live-name-is-compared](../part-2-playbooks/obj-lb-playbook/rename.md)).
- screen.playbook-artifact.name shows: Saving… while the rename writes, then the new name, with no Renamed. What really happens: the header's own write mark stands for a rename as it does for every other save of the playbook, so a second word for the rename alone would say the same thing twice on one control (dec.2026-12-02.the-playbooks-header-keeps-its-own-rename-way, dec.2026-11-02.who-may-see-and-change-a-playbook) (rule [obj-lb-playbook.rename.r.rename-writes-the-name](../part-2-playbooks/obj-lb-playbook/rename.md)).
- screen.playbook-artifact.name shows: Couldn't rename this artifact. Try again.. What really happens: the word is artifact, while the dialog says playbook for the same failure (rule [obj-lb-playbook.rename.r.a-failed-rename-says-so](../part-2-playbooks/obj-lb-playbook/rename.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; answered: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 10. Open questions on the way

- [q.obj-lb-playbook-archived-name-is-read-only](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): The clauses of an archived playbook are read only. Are its title and description read only too? If no answer: wait.
- [q.obj-lb-playbook-server-refuses-non-editor-writes](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Should the server refuse a change to a playbook's clauses, name, audience or link from someone who may not edit it, or is it enough that the screens hide the controls? If no answer: wait.
- [q.obj-lb-playbook-live-name-compare](../part-2-playbooks/obj-lb-playbook/rename.md) (two-way door, answered): Two published playbooks may not share a name. Do "NDA" and "nda", or "NDA" and "NDA " with a space, count as the same name? The agent's lookup matches the exact text. If no answer: the same when they match with case and spaces at the ends ignored (recommended).
- [q.obj-lb-playbook-rename-blank](../part-2-playbooks/obj-lb-playbook/rename.md) (two-way door, answered): The three rename controls treat an emptied name three ways: the dialog holds it back, the header keeps the old name, and the sheet saves it empty. Which way for all three? If no answer: keep the old name when the new one is empty, everywhere (recommended).
- [q.obj-lb-playbook-server-keeps-todays-details](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): When the playbook and clause writes move into checked automations, does the server do the same small things the browser does today (names, cuts, Undo, what is kept), or only the checks? If no answer: keep today's details: only the checks are new (recommended).

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
