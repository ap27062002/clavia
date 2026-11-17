---
id: book.answer-legal-repository-document-set-counterparty
kind: generated
title: What happens when someone does this: Set, edit or remove a document's counterparty name
status: generated
---

# What happens when: Set, edit or remove a document's counterparty name

Action `legal-repository-document.set-counterparty`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-document/set-counterparty.md](../part-6-vault/legal-repository-document/set-counterparty.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the name in a text input; Enter saves" on Document details page (ours: the box under the name, or the empty box the greyed "Set" opens); "Save, off until the text has changed and is not empty" on Document details page (ours: the box, beside Cancel, as a custom text field's (see screen.repository-details.custom-text-save)); "× (Remove counterparty)" on Document details page (ours: the end of each counterparty name's line).
- **Where the code starts it:** `screen.repository-details.counterparty-name-save`, `screen.repository-details.counterparty-name-input`, `screen.repository-details.counterparty-remove`.
- **Its own rules:** 8 (4 decided, 4 removed).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A Legal user fixes who a document was signed with, on its details page. Counterparty lists each of
the document's names on its own line. Clicking a name opens a box with the name, Cancel and Save, as
a custom text field does; Enter or Save keeps the change. The × beside a name takes it off. A
document with no name reads as the greyed "Set" placeholder every other empty Document Field shows;
clicking it opens an empty box whose Save sets the one name. Since Atlas LB-893
(dec.2026-11-17.one-counterparty-name-by-hand) there is no "Add counterparty": a Legal user never adds
a second name by hand. Each saved change moves Last updated, and the message names the field's new
value: "Counterparty set to <names>.", or "Counterparty cleared." when no name is left. The names are
free text on this document only: nothing is picked from a list and nothing is
matched (dec.2026-11-15.counterparty-is-free-text-on-each-document).

Built in the details page's Counterparty line (fe:clavia/repository/RepositoryCounterparties.tsx "export function CounterpartyNames({"),
saved as the whole list through Update's op `counterparties`
(fe:clavia/repository/RepositoryDocumentPage.tsx "op: 'counterparties', value: '', names"), with one
message pattern for every field save since Atlas LB-874
(fe:clavia/repository/RepositoryDocumentPage.tsx "return names.length ? set('Counterparty', names.join(', ')) : cleared('Counterparty')").

The thing page holds what every Document Field edit shares: Last updated moves
(legal-repository-document.r.last-updated-moves-on-every-change), and a save from an out-of-date
page is refused (legal-repository-document.r.two-people-change-one-document). An emptied box is
legal-repository-document.r.a-blank-counterparty-is-not-a-name. How the list shows several names is
legal-repository-document.r.several-counterparty-names-on-the-list. A changed counterparty never
renames a numbered duplicate (legal-repository-document.add.r.a-number-is-given-once). The change
writes no history row (legal-repository-document.history.none).

Until 2026-11-15 this action picked a name from a company-wide list, or typed one that joined the
list. Those rules are kept below as removed, with "Add counterparty", removed on 2026-11-17.

(from [part-6-vault/legal-repository-document/set-counterparty.md](../part-6-vault/legal-repository-document/set-counterparty.md))

## 2. Rules it follows

#### legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name · A name changed in its box replaces that one name on Enter or Save
**When** a Legal user clicks one of a document's counterparty names, changes the text in the box that opens and presses Enter or Save, **the system shall** store the new text, with the spaces at each end dropped, in place of that one name, keep the document's other names and their order, close the box, and show "Counterparty set to <names>.", every name the document now holds joined by ", "; Escape, Cancel or a click outside closes the box and keeps the name as it was.
- Status: decided.
- Example legal-repository-document.set-counterparty.x.acme-corp-becomes-acme-gmbh: Given "Acme MSA" holds Acme Corp, and it is the only document with that name; "Acme NDA" holds Acme GmbH. When Ana, a Legal Senior, clicks Acme Corp on "Acme MSA", changes it to "  Acme GmbH " and presses Enter. Then the box closes and "Counterparty set to Acme GmbH." shows; Last updated moves to now; read back: Ana goes back to the list; the Counterparty chip offers Acme GmbH counting 2 and no Acme Corp; grouped by Counterparty, both documents sit under Acme GmbH.

#### legal-repository-document.set-counterparty.r.an-empty-counterparty-reads-set · An empty Counterparty reads "Set", and its box sets the one name
**When** a Legal user clicks the greyed "Set" that a document with no counterparty name shows in Counterparty, types a name in the empty box that opens and presses Enter or Save, **the system shall** store that name, with the spaces at each end dropped, as the document's one counterparty name, close the box and show "Counterparty set to <name>."; Escape, Cancel or a click outside stores nothing. The "Set" is the full word, in the same light text and at the same width as an empty End date.
- Status: decided; answered: q.legal-repository-document-one-counterparty-name.
- Example legal-repository-document.set-counterparty.x.orbit-ltd-is-set: Given "Notice to Orbit" holds no counterparty name; its End date is blank too. When Meera, a Legal Admin, opens it; clicks the greyed "Set" in Counterparty and presses Escape; clicks it again, types "  Orbit Ltd " and presses Enter. Then before the click, Counterparty reads "Set" in full, in the same light text and at the same width as End date's "Set"; after Escape nothing is stored and "Set" shows again; after Enter the box closes, "Counterparty set to Orbit Ltd." shows, and Counterparty reads Orbit Ltd with its × and no "Add counterparty"; read back: Meera reloads the page and sees Orbit Ltd; on the list its Counterparty cell reads Orbit Ltd.

#### legal-repository-document.set-counterparty.r.no-second-name-is-added-by-hand · No "Add counterparty": a second name is never added by hand
**While** a document holds one counterparty name or more, **the system shall** show no "Add counterparty" control, or any other way to add a name, on its details page, so a Legal user never adds a second name by hand; a document that already holds several names, read on arrival or saved before 2026-11-17, keeps every one of them, each with its box and its ×, and nothing is taken off it.
- Status: decided; answered: q.legal-repository-document-one-counterparty-name.
- Example legal-repository-document.set-counterparty.x.no-add-beside-acme-corp: Given "Acme MSA" holds Acme Corp; "Tri-Party MSA" holds Acme Corp and Beta LLC, read on arrival. When Raj, a Legal Junior, opens "Acme MSA", then "Tri-Party MSA". Then on "Acme MSA", Counterparty shows Acme Corp with its × and no "Add counterparty"; on "Tri-Party MSA", Counterparty shows Acme Corp and Beta LLC on two lines, each with its ×, and no "Add counterparty"; read back: on the list the Counterparty cell of "Tri-Party MSA" still reads "Acme Corp +1".

#### legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name · "Add counterparty" adds one name at the end
**When** a Legal user clicks "Add counterparty", types a name in the empty box that opens and presses Enter or Save, **the system shall** add that name, with the spaces at each end dropped, after the document's other names, close the box and show "Counterparty updated."; Escape, Cancel or a click outside adds nothing.
- Status: removed; answered: q.legal-repository-document-one-counterparty-name.

#### legal-repository-document.set-counterparty.r.the-cross-removes-that-name · The × beside a name takes that name off at once
**When** a Legal user presses the × beside one of a document's counterparty names, **the system shall** take that name off the document at once, keep the other names, and show "Counterparty set to <names left>."; when it was the last name, the document is left with no counterparty name and the message is "Counterparty cleared."
- Status: decided.
- Example legal-repository-document.set-counterparty.x.the-last-name-is-removed: Given "Notice to Orbit" holds Orbit Ltd only. When Meera, a Legal Admin, presses the × beside Orbit Ltd. Then the document holds no counterparty name, and "Counterparty cleared." shows; Counterparty shows the greyed "Set" placeholder, and no "Add counterparty"; read back: on the list its Counterparty cell is blank, and grouped by Counterparty it sits under "No counterparty".

#### legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty · A name picked from the list becomes the document's counterparty
**When** a Legal user picks a name other than the current one in the Counterparty dropdown, **the system shall** store that name as the document's counterparty, so the list's Counterparty cell, its Counterparty chip and its Counterparty groups show the document under the new name from their next read.
- Status: removed.

#### legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list · Every saved counterparty is handed to the name list
**When** a counterparty is saved on a document, picked or typed, **the system shall** start legal-counterparty-name.add with it, and leave to that action alone whether the name is new to the list.
- Status: removed.

#### legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time · The Counterparty dropdown reads 25 names at a time
**The system shall** read the Counterparty dropdown's names 25 at a time as the person scrolls, and narrow them on the server as the person types, so no name past the first 25 is out of reach.
- Status: removed; answered: q.legal-repository-document-counterparty-dropdown-read-cap.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-repository-document.history.none](../part-6-vault/legal-repository-document/00-about.md): none: no write leaves a history, audit, log or activity row. Last updated is the only trace, and change history is planned for later (feat.repository-details.scope.change-history). The retention erase leaves nothing either: once it runs, nothing shows the document ever existed (dec.2026-11-12.an-erase-leaves-no-trace); the person noted it may be solved later (feat.repository-download-and-delete.scope.erase-trace). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [legal-repository-field.edit.x.the-write-fails](../part-6-vault/legal-repository-field/edit.md). Given Liability cap reads "1,000,000", and Last updated is 1 Nov 2026. When Ravi saves "2,000,000" and the write does not reach the store. Then the page shows "1,000,000" again with the reason the save failed; read back: on reopening the document, Liability cap is "1,000,000" and Last updated is still 1 Nov 2026.
- **changed-while-open**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **copy**: n/a, changing a counterparty copies nothing; the name is held on the one document.
- **deleted-link**: [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- **empty-input**: [legal-repository-document.r.a-blank-counterparty-is-not-a-name](../part-6-vault/legal-repository-document/00-about.md) · An emptied name cannot be saved; the × takes a name off (decided).
- **outside**: n/a, the name is saved inside the app and sent nowhere.
- **part-done**: n/a, one save writes the names and Last updated in one write of the document row, as a custom field's does (legal-repository-field.edit.r.the-value-and-last-updated-save-together).
- **read-cap**: n/a, it reads the one document row it changes; there is no list of names to read.
- **same-time**: [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: n/a, a name is saved the moment Enter, Save or × is pressed; nothing about it depends on a date.
- **who-may**: [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-repository-document.r.two-people-change-one-document](../part-6-vault/legal-repository-document/00-about.md) · A save made on an out-of-date page is refused (decided).
- [legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends](../part-6-vault/legal-repository-document/delete.md) · A gone document refuses what a page still showing it sends (decided).
- [legal-repository-document.r.a-blank-counterparty-is-not-a-name](../part-6-vault/legal-repository-document/00-about.md) · An emptied name cannot be saved; the × takes a name off (decided).
- [legal-repository-field.edit.r.the-value-and-last-updated-save-together](../part-6-vault/legal-repository-field/edit.md) · The value and Last updated are saved in one write of the document row (decided; answered: q.legal-repository-field-edit-half-saved).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.viewer-and-editor](../part-6-vault/legal-repository-document/00-about.md) · The owner and Legal Admin are Editors; everyone else who sees a document is a Viewer (decided).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-document-counterparty-dropdown-read-cap](../part-6-vault/legal-repository-document/set-counterparty.md) (two-way door, answered): The stored counterparty list only grows, since no name is ever removed. How many names does the Counterparty dropdown read at once, and how does a person reach the rest? If no answer: 25 at a time as the person scrolls, narrowed on the server as they type, as the document switcher does.
- [q.legal-repository-document-one-counterparty-name](../part-6-vault/legal-repository-document/set-counterparty.md) (two-way door, answered): On a document's details page, may a Legal user add a second counterparty name with "Add counterparty", and how does an empty Counterparty look? If no answer: no Add counterparty at all: one name by hand, an empty Counterparty reads as the greyed Set placeholder whose box sets the one name.
- [q.legal-repository-document-several-counterparty-names-filters-and-groups](../part-6-vault/legal-repository-document/set-counterparty.md) (two-way door, answered): A document can now hold several Counterparty names (Atlas LB-788). When the Counterparty filter chip, the Counterparty search, or grouping by Counterparty is used, does a document with several names match or group under every one of them, or only its first name? If no answer: match or group under every one of its names.
- [q.legal-repository-document-several-counterparty-names-matching-on-arrival](../part-6-vault/legal-repository-document/set-counterparty.md) (two-way door, answered): On arrival, a document's counterparty names are each matched to the stored list the same way a single name was (the approximate match, since removed), one match per name read. Is that right for several names, and can a Legal user add or remove one of several names by hand on the details page the same way Counterparty is set today? If no answer: yes: each name read is matched or added on its own, and a Legal user adds or removes one name at a time on the details page.
- [q.legal-repository-document-several-counterparty-names-zip-names](../part-6-vault/legal-repository-document/set-counterparty.md) (two-way door, answered): A group's .zip download names each file, and a group can be grouped by Counterparty. For a document with several Counterparty names, which name does a .zip grouped by Counterparty file it under, and does the file name itself show more than one name? If no answer: filed under every one of its names, once per name, with the file name unchanged.
- [q.legal-repository-field-edit-half-saved](../part-6-vault/legal-repository-field/edit.md) (two-way door, answered): A custom field is an item of its document's list, kept in the document row beside Last updated. Saving one writes the item's value and Last updated. Is that one write of the row, or can one be saved without the other? If no answer: one write of the document row, and a failed write leaves both as they were, with the reason on screen.

See also: [the legal-repository-document page](../part-6-vault/legal-repository-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
