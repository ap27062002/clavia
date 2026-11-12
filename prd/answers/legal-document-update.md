---
id: book.answer-legal-document-update
kind: generated
title: What happens when someone does this: Rename a document or one of its versions
status: generated
---

# What happens when: Rename a document or one of its versions

Action `legal-document.update`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/update.md](../part-4-requests/legal-document/update.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Rename (the document's title)" on Request page (**gone from the code** (LB-348): QA's answer is that there is no option to rename the document's name, so the one Rename in the ⋯ menu is screen.request-page.rename-version. The title is still set when the document is made, and `Legal Document | Update` still takes `op: 'rename', title` from a caller that reaches it directly); "Rename, which opens Rename v<n> with a Version name field holding the name, then Cancel and Rename" on Request page (the document row's ⋯ menu (`menu?.kind === 'docdots'`), the only Rename in it (LB-348). It renames the version the row shows: the one on screen for the open document, the newest for any other. Rename is off while the name is empty; the same name writes nothing).
- **Where the code starts it:** `screen.request-page.rename-document`, `screen.request-page.rename-version`.
- **Its own rules:** 5 (5 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

`Legal Document | Change`, called with `op: 'rename'`, renames either the document's own title (no
`version` given) or one version's name (`version` given — truthy, so `0` would be read as the title
path too). Delete and restore are the same automation's other two ops, covered on
[legal-document.delete](../part-4-requests/legal-document/delete.md).

(from [part-4-requests/legal-document/update.md](../part-4-requests/legal-document/update.md))

## 2. Rules it follows

#### legal-document.update.r.a-missing-document-is-refused · A document that does not exist is refused
**If** `documentId` names no row, **the system shall** refuse every op — rename, delete and restore alike — with "no such document" and write nothing.
- Status: today.
- Example legal-document.update.x.no-such-document: Given a caller sends a documentId no row matches. When Legal Document | Change runs with op rename. Then it refuses with "no such document".

#### legal-document.update.r.a-bad-version-number-is-refused · Renaming a version that does not exist is refused
**If** `version` names a number outside the document's own version list, **the system shall** refuse with "no version {n}" and write nothing.
- Status: today.
- Example legal-document.update.x.bad-version-number: Given the Northwind NDA has 3 versions. When a caller asks to rename version 7. Then it refuses with "no version 7".

#### legal-document.update.r.an-empty-name-is-refused · An empty new name or title is refused
**If** the new name (renaming a version) or the new title (renaming the document) is empty, **the system shall** refuse — "the new name is empty" or "the new title is empty" — and write nothing.
- Status: today.
- Example legal-document.update.x.empty-name: Given Ana asks to rename v2 of the Northwind NDA. When she sends an empty name. Then it refuses with "the new name is empty".
- Example legal-document.update.x.empty-title: Given Ana asks to rename the Northwind NDA's own title. When she sends an empty title. Then it refuses with "the new title is empty".

#### legal-document.update.r.a-version-rename-rewrites-the-whole-list · Renaming a version rewrites the whole versions list, with just that one entry's name changed
**When** a version is renamed, **the system shall** write the whole `versions` array back with only that one entry's `name` changed, and **shall** write one activity line naming the version number, the old name and the new one.
- Status: today.
- Example legal-document.update.x.rename-a-version: Given v2 of the Northwind NDA is named "Draft". When Ana renames it to "Priya's price cut". Then the whole versions array is written back, with v2's name now "Priya's price cut" and every other version unchanged; an activity line reads "renamed v2 from Draft to Priya's price cut"; read back: reopening the version list afterward shows v2 as "Priya's price cut", and every other version still carries the name it had before.

#### legal-document.update.r.a-title-rename-writes-one-field · Renaming the document writes its title alone
**When** the document's own title is renamed (no `version` given), **the system shall** write `title` and nothing else, and **shall** write one activity line naming the old title and the new one.
- Status: today.
- Example legal-document.update.x.rename-the-title: Given the document is titled "Northwind NDA". When Ana renames it to "Northwind Ltd — Mutual NDA". Then only the title field is written; an activity line reads "renamed Northwind NDA to Northwind Ltd — Mutual NDA"; read back: reopening the document pane afterward shows the title "Northwind Ltd — Mutual NDA", with every version's own name unchanged.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Version (kind.legal-activity-ev.version). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Version (kind.legal-activity-ev.version); see [kind.legal-activity-ev.version](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **changed-while-open**: n/a, the request page reloads the document list after any write, so a renamed title or version name simply appears; there is no unsaved edit on the rename popover itself to lose, since it closes on save.
- **copy**: n/a, renaming copies nothing.
- **input-while-busy**: n/a, the rename popover has no busy state of its own to block input against; a second rename simply overwrites the first, same as any other field update.
- **outside**: [legal-document.update.x.bad-version-number](../part-4-requests/legal-document/update.md). Given the Northwind NDA has 3 versions. When a caller asks to rename version 7. Then it refuses with "no version 7".
- **same-time**: [q.legal-document-update-rename-race](../part-4-requests/legal-document/update.md). Answered question: Renaming a version reads the whole `versions` array, changes one entry's name in memory, and writes the whole array back. If two people rename two different versions of the same document at the same moment, the second write can overwrite the first's change with a stale copy of the array it read before the first write landed. Is that race acceptable, or does it need a guard?
- **time**: n/a, it takes effect the moment the call runs.
- **who-may**: n/a, the automation itself tests nobody — see legal-document.conflict.change-tests-nobody; the screen gates both rename controls to a lawyer or a legal admin.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-document-change-tests-nobody](../part-4-requests/legal-document/update.md) (one-way door, answered): `Legal Document | Change` tests nobody calling it: rename, delete and restore all run for anybody who can call the automation with a documentId, the same shape of gap `legal-comment`'s automation has. The screen gates its two rename controls to a lawyer or a legal admin, but a caller going around the screen is refused nothing the automation itself asks. Is the screen gate meant to be the whole test, or does the automation itself need to test who is calling, the way `Legal Intake | Update Field` and `Legal Intake | Add Note` resolve an acting member and refuse a stranger? If no answer: wait.
- [q.legal-document-update-rename-race](../part-4-requests/legal-document/update.md) (one-way door, answered): Renaming a version reads the whole `versions` array, changes one entry's name in memory, and writes the whole array back. If two people rename two different versions of the same document at the same moment, the second write can overwrite the first's change with a stale copy of the array it read before the first write landed. Is that race acceptable, or does it need a guard? If no answer: wait.
- [q.legal-document-the-one-rename-renames-the-version](../part-4-requests/legal-document/update.md) (two-way door, answered): The document ⋯ menu had two renames, Rename (the document's title) and Rename a Version (a version picked from a list). The design's menu has one Rename. Which name should that one Rename change: the document's title, or the name of the version being viewed? If no answer: the name of the version on show, in a Rename v<n> dialog, as the prototype's renameVersion does, and nothing on the page renames the title.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
