---
id: book.answer-legal-repository-document-set-counterparty
kind: generated
title: What happens when someone does this: Change a document's counterparty
status: generated
---

# What happens when: Change a document's counterparty

Action `legal-repository-document.set-counterparty`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/set-counterparty.md](../part-6-vault/legal-repository-document/set-counterparty.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "a box to type a name; as the person types, matching stored names show in the dropdown to click, and Enter or a click outside the box saves what was typed" on Document details page (ours: the top of the Counterparty dropdown); "a counterparty name" on Document details page (ours: the Counterparty dropdown, one row per stored name, the current one ticked).
- **Where the code starts it:** `screen.repository-details.counterparty-option`, `screen.repository-details.counterparty-input`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A Legal user fixes who a document was signed with: in the Counterparty field of its details page,
they pick another name from the company's list of counterparty names, or types a name and saves it. The document's counterparty
changes and Last updated moves. Every saved name, picked or typed, goes to
legal-counterparty-name.add, which alone decides whether it is new. Nothing of this is built yet (`ours: no-code-yet`).

The thing page holds what every Document Field edit shares: the dropdown saves at once
(legal-repository-document.r.a-field-dropdown-saves-at-once), Last updated moves
(legal-repository-document.r.last-updated-moves-on-every-change), and a save from an out-of-date
page is refused (legal-repository-document.r.two-people-change-one-document). The names the
dropdown offers are legal-repository-document.r.the-counterparty-list-is-the-names-in-use; a typed
name is legal-repository-document.r.a-typed-name-joins-the-list, a typed name near one in use is
legal-repository-document.r.a-typed-name-near-one-in-use, and an emptied field is
legal-repository-document.r.a-blank-counterparty-is-not-a-name. A changed counterparty never
renames a numbered duplicate (legal-repository-document.add.r.a-number-is-given-once). The change
writes no history row (legal-repository-document.history.none).

(from [part-6-vault/legal-repository-document/set-counterparty.md](../part-6-vault/legal-repository-document/set-counterparty.md))

## 2. Rules it follows

#### legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty · A name picked from the list becomes the document's counterparty
**When** a Legal user picks a name other than the current one in the Counterparty dropdown, **the system shall** store that name as the document's counterparty, so the list's Counterparty cell, its Counterparty chip and its Counterparty groups show the document under the new name from their next read.
- Status: decided.
- Example legal-repository-document.set-counterparty.x.acme-corp-becomes-acme-gmbh: Given "Acme MSA" has counterparty Acme Corp, and it is the only document with that name; the stored list holds Acme Corp and Acme GmbH. When Ana, a Legal Senior, opens the Counterparty dropdown on "Acme MSA" and picks Acme GmbH. Then the dropdown closes and the message reads "Counterparty set to Acme GmbH by Ana Silva."; Last updated moves to now; read back: Ana goes back to the list, opens the Counterparty chip, and sees Acme GmbH and no Acme Corp; grouped by Counterparty, "Acme MSA" sits under Acme GmbH; reopening "Acme MSA" shows Counterparty Acme GmbH, and its Counterparty dropdown still offers Acme Corp.

#### legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list · Every saved counterparty is handed to the name list
**When** a counterparty is saved on a document, picked or typed, **the system shall** start legal-counterparty-name.add with it, and leave to that action alone whether the name is new to the list.
- Status: decided.
- Example legal-repository-document.set-counterparty.x.a-typed-subsidiary-reaches-the-name-list: Given the stored list holds no name like Birch Labs Ireland Ltd. When Raj, a Legal Junior, types Birch Labs Ireland Ltd in the Counterparty box of "Birch Labs NDA" and presses Enter. Then the document's counterparty is Birch Labs Ireland Ltd, and the name is handed to legal-counterparty-name.add, which stores it; read back: Raj opens "Orbit SOW" and its Counterparty dropdown offers Birch Labs Ireland Ltd.

#### legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time · The Counterparty dropdown reads 25 names at a time
**The system shall** read the Counterparty dropdown's names 25 at a time as the person scrolls, and narrow them on the server as the person types, so no name past the first 25 is out of reach.
- Status: decided; answered: q.legal-repository-document-counterparty-dropdown-read-cap.
- Example legal-repository-document.set-counterparty.x.the-300th-name: Given the stored list holds 300 names, and Zephyr Holdings is the last A to Z. When Ana opens the Counterparty dropdown, then types zeph. Then the dropdown first shows 25 names, and more come as she scrolls; after she types, the server narrows the names and Zephyr Holdings is offered; read back: Ana picks it, and reopening the document shows Counterparty Zephyr Holdings.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-repository-document.history.none](../part-6-vault/legal-repository-document/00-about.md): none: no write leaves a history, audit, log or activity row. Last updated is the only trace, and change history is planned for later (feat.repository-details.scope.change-history). The retention erase leaves nothing either: once it runs, nothing shows the document ever existed (dec.2026-11-12.an-erase-leaves-no-trace); the person noted it may be solved later (feat.repository-download-and-delete.scope.erase-trace). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved](../part-6-vault/legal-counterparty-name/add.md) · A failed add leaves the document or request saved (decided; answered: q.legal-counterparty-name-add-fails).
- **changed-while-open**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **copy**: n/a, changing a counterparty copies nothing; the name is held on the one document.
- **deleted-link**: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- **empty-input**: [legal-repository-document.r.a-blank-counterparty-is-not-a-name](../part-6-vault/legal-repository-document/00-about.md) · An empty Counterparty cannot be saved (decided).
- **outside**: n/a, the name is saved inside the app and sent nowhere.
- **part-done**: [legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved](../part-6-vault/legal-counterparty-name/add.md) · A failed add leaves the document or request saved (decided; answered: q.legal-counterparty-name-add-fails).
- **read-cap**: [legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time](../part-6-vault/legal-repository-document/set-counterparty.md) · The Counterparty dropdown reads 25 names at a time (decided; answered: q.legal-repository-document-counterparty-dropdown-read-cap).
- **same-time**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: n/a, the name is saved the moment it is picked or typed and saved; nothing about it depends on a date.
- **who-may**: [legal-repository-document.r.only-legal-roles-use-the-repository](../part-6-vault/legal-repository-document/00-about.md) · Only Legal roles see and use the Repository at all (decided).

## 8. Where the screen says something else

- screen.repository-details.counterparty-option shows: Counterparty set to <value> by <person>.. What really happens: the document's counterparty is the new name and Last updated moves; a typed name new to the list is stored for every document's dropdown (rule [legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty](../part-6-vault/legal-repository-document/set-counterparty.md)).

## 9. Rules on other pages that decide part of this

- [legal-counterparty-name.add.r.a-failed-add-leaves-the-record-saved](../part-6-vault/legal-counterparty-name/add.md) · A failed add leaves the document or request saved (decided; answered: q.legal-counterparty-name-add-fails).
- [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- [legal-repository-document.r.a-blank-counterparty-is-not-a-name](../part-6-vault/legal-repository-document/00-about.md) · An empty Counterparty cannot be saved (decided).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.only-legal-roles-use-the-repository](../part-6-vault/legal-repository-document/00-about.md) · Only Legal roles see and use the Repository at all (decided).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-counterparty-name-add-fails](../part-6-vault/legal-counterparty-name/add.md) (two-way door, answered): A document or request is saved with a new counterparty name, and storing the name in the list fails. What happens? If no answer: the record stays saved with no error shown, and the name is added the next time any record is saved with it.
- [q.legal-repository-document-counterparty-dropdown-read-cap](../part-6-vault/legal-repository-document/set-counterparty.md) (two-way door, answered): The stored counterparty list only grows, since no name is ever removed. How many names does the Counterparty dropdown read at once, and how does a person reach the rest? If no answer: 25 at a time as the person scrolls, narrowed on the server as they type, as the document switcher does.
- [q.legal-repository-document-several-counterparty-names-filters-and-groups](../part-6-vault/legal-repository-document/set-counterparty.md) (two-way door, open): A document can now hold several Counterparty names (Atlas LB-788). When the Counterparty filter chip, the Counterparty search, or grouping by Counterparty is used, does a document with several names match or group under every one of them, or only its first name? If no answer: match or group under every one of its names.
- [q.legal-repository-document-several-counterparty-names-matching-on-arrival](../part-6-vault/legal-repository-document/set-counterparty.md) (two-way door, open): On arrival, a document's counterparty names are each matched to the stored list the same way a single name was (legal-repository-document.c.names-match), one match per name read. Is that right for several names, and can a Legal user add or remove one of several names by hand on the details page the same way Counterparty is set today? If no answer: yes: each name read is matched or added on its own, and a Legal user adds or removes one name at a time on the details page.
- [q.legal-repository-document-several-counterparty-names-zip-names](../part-6-vault/legal-repository-document/set-counterparty.md) (two-way door, answered): A group's .zip download names each file, and a group can be grouped by Counterparty. For a document with several Counterparty names, which name does a .zip grouped by Counterparty file it under, and does the file name itself show more than one name? If no answer: filed under every one of its names, once per name, with the file name unchanged.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
