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
- **Started from:** "the playbook's name, typed over where it is written (Rename, the tooltip)" on Playbook header and title menu (the header, beside a chat or after Rename in the title menu, on the newest version only; read only while the playbook is archived (obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed)); "Rename" on Playbook header and title menu (the title menu, on the newest version, while the playbook is not archived. Decided: for every editor (obj-lb-playbook.rename); today for the owner alone, a gap); "the title, typed into; Untitled playbook when empty" on Playbook sheet (the top of the sheet, on the newest version; read only while the playbook is archived (obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed)); "Playbook name (the aria-label); Untitled playbook when empty" on Rename Playbook (the dialog's field; Enter saves); "Rename" on Rename Playbook (the foot of the dialog, on the right); "Undo, on Renamed to “<name>”" on Rename Playbook (the message after a rename).
- **Where the code starts it:** `screen.rename-playbook-dialog.rename`, `screen.rename-playbook-dialog.name`, `screen.rename-playbook-dialog.undo`, `screen.playbook-artifact.name`, `screen.playbook-artifact.rename`, `screen.playbook-view.title`.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A playbook is renamed in the Rename dialog from the list's row menu, in the name in the playbook's
header (Rename in the title menu puts the cursor there), or in the title on the sheet. Each writes
the name and the last change.

Today the name goes straight from the browser into the row
(obj-lb-playbook.r.the-browser-writes-the-row-itself). The PM decided the write goes through an
automation that checks the editor (obj-lb-playbook.r.every-write-checks-the-editor), and today's
browser checks move into it. So this page is the target.
The server half is built: op `rename` of the edit automation trims the name and writes it with the
last change (obj-lb-playbook.r.every-write-checks-the-editor says who it refuses). The app still
renames through the browser, so this page keeps `ours: no-code-yet`.

The controls treat an emptied name in different ways today, and the PM has not chosen one
(obj-lb-playbook.rename.r.a-blank-name). The agent finds a published playbook by its current name,
so renaming one renames it for the agent at once
(obj-lb-playbook.r.the-agent-reads-the-current-name-and-description).

(from [part-2-playbooks/obj-lb-playbook/rename.md](../part-2-playbooks/obj-lb-playbook/rename.md))

## 2. Rules it follows

#### obj-lb-playbook.rename.r.rename-writes-the-name · Rename writes the new name and the last change, and nothing else
**When** an editor renames a playbook, **the system shall** write the new name, with spaces at the ends taken off, and stamp the last change, and keep every other field as it is stored at that moment.
- Status: decided; open: q.obj-lb-playbook-server-keeps-todays-details.
- Uses the test [obj-lb-playbook.c.may-edit](../part-2-playbooks/obj-lb-playbook/00-about.md) (may edit this playbook): the person owns it, or the person may open the chat behind it (decided). Today the app counts the owner alone, even though a playbook's chat can now be shared (fe:clavia/chat/CaseChatHeader.tsx "<ShareButton key={chatCase.caseId} caseId={chatCase.caseId} />"): a person the chat is shared with is not yet treated as an editor
- Example obj-lb-playbook.rename.x.ana-renames-from-the-list: Given Ana owns the draft "NDA". When Ana opens Rename Playbook from its row, types "Mutual NDA " and presses Rename. Then the name is "Mutual NDA", and the row glows; "Renamed to “Mutual NDA”" shows with Undo; read back: the Playbooks list, read again, shows "Mutual NDA", last updated now.
- Example obj-lb-playbook.rename.x.the-agent-renamed-it-meanwhile: Given Ana has "NDA" open on its sheet, and is typing in a clause. When the agent renames it "NDA (mutual)" from the chat, and Ana's clause edit saves after. Then Ana's save keeps the name "NDA (mutual)", because she did not edit the name; read back: the playbook, opened again, is named "NDA (mutual)" and has Ana's clause edit.

#### obj-lb-playbook.rename.r.an-unchanged-name-writes-nothing · Rename with the same name writes nothing
**If** the new name is the same as the stored one, **then the system shall** write nothing; the dialog's Rename stays greyed until the name is new.
- Status: decided; open: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook.rename.x.the-same-name: Given Ana owns the draft "NDA". When Ana opens Rename Playbook and leaves the name as "NDA". Then Rename stays greyed, and nothing is written.

#### obj-lb-playbook.rename.r.a-blank-name · An emptied name keeps the old name, everywhere
**If** a person empties the name and confirms, in any rename control, **then the system shall** keep the old name and write nothing.
- Status: decided; open: q.obj-lb-playbook-rename-blank.
- Example obj-lb-playbook.rename.x.the-sheet-title-is-emptied: Given Ana owns the draft "NDA", open on its sheet. When Ana deletes every letter of the sheet's title and waits. Then the old name "NDA" is kept, and nothing is written; read back: the Playbooks list, read again, still shows "NDA".

#### obj-lb-playbook.rename.r.how-a-live-name-is-compared · Two published names are the same when they match with case and outer spaces ignored
**If** a published playbook is renamed to a name another published playbook has, comparing the two with case and spaces at the ends ignored, **then the system shall** refuse it, as obj-lb-playbook.r.live-names-are-unique says, keep the old name, and say "Another live playbook already has this name."
- Status: decided; open: q.obj-lb-playbook-live-name-compare.
- Example obj-lb-playbook.rename.x.a-taken-live-name: Given two published playbooks exist, "NDA" and Ana's "Vendor MSA". When Ana renames "Vendor MSA" to "nda". Then "nda" counts as "NDA", so the rename is refused, and "Vendor MSA" keeps its name; the screen says "Another live playbook already has this name.".

#### obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed · An archived playbook cannot be renamed
**While** a playbook is archived, **the system shall** offer no rename control on it, and turn down a rename that still arrives, keeping its name, with words that point to Restore to drafts.
- Status: decided; open: q.obj-lb-playbook-archived-name-is-read-only.
- Example obj-lb-playbook.rename.x.an-archived-one: Given Ana's "Vendor MSA" is archived. When Ana's direct call runs obj-lb-playbook.rename with the name "Old MSA". Then the call is refused with words that say to restore it to a draft first; "Vendor MSA" keeps its name.

#### obj-lb-playbook.rename.r.the-dialog-offers-undo · The Rename dialog offers Undo, which writes the old name back
**When** a rename from the dialog is written, **the system shall** close the dialog, make the row glow and say "Renamed to “<name>”" with Undo; Undo writes the old name back, and says "The old name could not be put back." when it fails.
- Status: decided; open: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook.rename.x.ana-renames-from-the-list: Given Ana owns the draft "NDA". When Ana opens Rename Playbook from its row, types "Mutual NDA " and presses Rename. Then the name is "Mutual NDA", and the row glows; "Renamed to “Mutual NDA”" shows with Undo; read back: the Playbooks list, read again, shows "Mutual NDA", last updated now.

#### obj-lb-playbook.rename.r.a-failed-rename-says-so · A rename that fails keeps the old name and says so
**If** the rename write fails, **then the system shall** keep the stored name and say "Couldn't rename this playbook. Try again." in the dialog, or "Couldn't rename this artifact. Try again." with Retry in the header.
- Status: decided; open: q.obj-lb-playbook-server-keeps-todays-details.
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
- **deleted-link**: [obj-lb-playbook.rename.r.a-failed-rename-says-so](../part-2-playbooks/obj-lb-playbook/rename.md) · A rename that fails keeps the old name and says so (decided; open: q.obj-lb-playbook-server-keeps-todays-details).
- **empty-input**: [obj-lb-playbook.rename.r.a-blank-name](../part-2-playbooks/obj-lb-playbook/rename.md) · An emptied name keeps the old name, everywhere (decided; open: q.obj-lb-playbook-rename-blank).
- **outside**: n/a, nothing leaves Legal Brain.
- **same-time**: [obj-lb-playbook.x.two-renames-the-last-one-stands](../part-2-playbooks/obj-lb-playbook/00-about.md). Given the playbook "NDA" is open in two tabs of the owner. When one tab renames it "NDA mutual" and, a moment later, the other renames it "NDA one-way". Then the row is named "NDA one-way"; nothing tells the first tab its name was lost.
- **time**: n/a, the dialog and the header write at once; the sheet's 700 ms is obj-lb-playbook-clause.r.typing-saves-after-700-ms.
- **who-may**: [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; open: q.obj-lb-playbook-server-refuses-non-editor-writes).

## 8. Where the screen says something else

- screen.rename-playbook-dialog.rename shows: Another live playbook already has this name. (not built). What really happens: today no rename is refused for a taken name, so nothing is said (rule [obj-lb-playbook.rename.r.how-a-live-name-is-compared](../part-2-playbooks/obj-lb-playbook/rename.md)).
- screen.playbook-artifact.name shows: Couldn't rename this artifact. Try again.. What really happens: the word is artifact, while the dialog says playbook for the same failure (rule [obj-lb-playbook.rename.r.a-failed-rename-says-so](../part-2-playbooks/obj-lb-playbook/rename.md)).
- screen.rename-playbook-dialog.rename shows: Rename (the list's row menu). What really happens: the list's row menu should hold Copy Link and Download only; Rename stays in the title menu (rule [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download](../part-2-playbooks/obj-lb-playbook/00-about.md)).

## 9. Rules on other pages that decide part of this

- [obj-lb-playbook-clause.r.typing-saves-after-700-ms](../part-2-playbooks/obj-lb-playbook-clause/00-about.md) · Typing on the sheet is saved 700 ms after it stops (today).
- [obj-lb-playbook.r.every-write-checks-the-editor](../part-2-playbooks/obj-lb-playbook/00-about.md) · Every playbook write goes through an automation that checks the person may edit (decided; open: q.obj-lb-playbook-server-refuses-non-editor-writes).
- [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download](../part-2-playbooks/obj-lb-playbook/00-about.md) · A list row's menu holds Copy Link and Download only (decided; open: q.playbook-list-row-menu).

## 10. Open questions on the way

- [q.obj-lb-playbook-archived-name-is-read-only](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): The clauses of an archived playbook are read only. Are its title and description read only too? If no answer: wait.
- [q.obj-lb-playbook-server-refuses-non-editor-writes](../part-2-playbooks/obj-lb-playbook/00-about.md) (one-way door, answered): Should the server refuse a change to a playbook's clauses, name, audience or link from someone who may not edit it, or is it enough that the screens hide the controls? If no answer: wait.
- [q.obj-lb-playbook-live-name-compare](../part-2-playbooks/obj-lb-playbook/rename.md) (two-way door, answered): Two published playbooks may not share a name. Do "NDA" and "nda", or "NDA" and "NDA " with a space, count as the same name? The agent's lookup matches the exact text. If no answer: the same when they match with case and spaces at the ends ignored (recommended).
- [q.obj-lb-playbook-rename-blank](../part-2-playbooks/obj-lb-playbook/rename.md) (two-way door, answered): The three rename controls treat an emptied name three ways: the dialog holds it back, the header keeps the old name, and the sheet saves it empty. Which way for all three? If no answer: keep the old name when the new one is empty, everywhere (recommended).
- [q.obj-lb-playbook-server-keeps-todays-details](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): When the playbook and clause writes move into checked automations, does the server do the same small things the browser does today (names, cuts, Undo, what is kept), or only the checks? If no answer: keep today's details: only the checks are new (recommended).
- [q.playbook-list-row-menu](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): What does the menu on a Playbooks list row hold? If no answer: as the enterprise chat: Copy Link and Download only.

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
