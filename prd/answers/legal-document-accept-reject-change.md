---
id: book.answer-legal-document-accept-reject-change
kind: generated
title: What happens when someone does this: Accept or reject the tracked changes in a request's document
status: generated
---

# What happens when: Accept or reject the tracked changes in a request's document

Action `legal-document.accept-reject-change`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/accept-reject-change.md](../part-4-requests/legal-document/accept-reject-change.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Show changes, on from the start, and the list of Clavia's proposed changes, each with Accept and Reject" on A request's document beside a chat (Not drawn since dec.2026-11-13.the-request-document-is-view-only: kept, and drawn only with the DOCUMENT_EDITING build switch on (off by default). With the switch on: the editor's own toolbar, as on the request page; Accept and Reject for the legal side only); "⋯: Accept all Clavia changes, Reject all Clavia changes, Accept all tracked edits, Reject all tracked edits, Show clean copy (Show all markup once on)" on Request page (target, no code yet: the end of the live doc's toolbar; the four Accept and Reject items for the legal side only); "Show changes, and the list of Clavia's proposed changes it opens, each with Accept and Reject" on Request page (target, no code yet: the live doc's toolbar, before Track changes; people's own tracked edits are not listed; the list is shown to everyone who can open the document, and Accept and Reject only to the legal side).
- **Where the code starts it:** `screen.request-page.live-doc-show-changes`, `screen.request-page.live-doc-more`.
- **Its own rules:** 6 (3 decided, 3 removed).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.artifact → n/a: the app writes nothing; changes are settled in Word. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Show changes, on the toolbar over a request's document, opens a list of the changes Clavia proposed
from a chat (legal-document.propose-edits-by-chat), each with Accept and Reject. People's own tracked
edits (legal-document.track-changes) are not in the list. Accept keeps the
inserted words and drops the deleted ones; Reject does the opposite; either way the mark goes. The
toolbar's ⋯ menu has Accept all and Reject all Clavia changes, Accept all and Reject all tracked edits,
which settle people's marks at once, and Show clean copy. Only the legal side accepts or
rejects; everyone else sees the list without the buttons. The result is saved like any edit
(legal-document.edit-in-place).

**Nothing does this today**: Show changes and the More menu are being built.

**Settled in Word since 2026-11-13 (dec.2026-11-13.the-request-document-is-view-only).** The view shows every tracked change, and a change is accepted or rejected in Word. Show changes, Accept, Reject and the ⋯ menu come with the editor, kept and shown only when the DOCUMENT_EDITING build switch is on (off by default).

(from [part-4-requests/legal-document/accept-reject-change.md](../part-4-requests/legal-document/accept-reject-change.md))

## 2. Rules it follows

#### legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change · Show changes lists Clavia's proposed changes; legal accepts or rejects each one
**When** a person presses Show changes, **the system shall** list only the open changes Clavia proposed, in the order they stand, each with when; for a lawyer or a legal admin each **shall** have Accept, which keeps the inserted words and drops the deleted ones, and Reject, which drops the inserted words and keeps the deleted ones, and either **shall** remove the mark and save the document; for anyone else the list **shall** show no Accept or Reject; with no open change from Clavia it **shall** say "No changes to review."
- Status: removed; answered: q.legal-document-show-changes, q.legal-document-show-changes-lists-clavias-only.
- Example legal-document.accept-reject-change.x.ana-accepts-clavias-change: Given the Northwind NDA has Clavia's proposed "three years" for "two years", and Roger's own tracked "Late fees" line. When Ana presses Show changes and Accept on Clavia's change. Then the list showed only Clavia's change, never Roger's; the term clause reads "three years" with no mark, and the list says "No changes to review."; read back: after a reload the clause reads "three years" and Roger's "Late fees" line is still marked as his.
- Example legal-document.accept-reject-change.x.nothing-to-review: Given the Northwind NDA has Ana's own tracked edit and no change from Clavia. When Ana presses Show changes. Then the list says "No changes to review.".

#### legal-document.accept-reject-change.r.accept-all-and-reject-all · Accept all and Reject all Clavia changes settle Clavia's open changes at once
**When** a lawyer or a legal admin picks Accept all Clavia changes or Reject all Clavia changes in the toolbar's ⋯ menu, **the system shall** accept, or reject, every open change Clavia proposed in the document as one edit and save it, leaving people's tracked edits as they are; the items **shall** be greyed out when Clavia has no open change, and **shall** not be offered to anyone else.
- Status: removed; answered: q.legal-document-show-changes-lists-clavias-only, q.legal-document-manual-marks-settled-from-the-menu.
- Example legal-document.accept-reject-change.x.reject-all: Given the Northwind NDA has three open changes from Clavia and one tracked edit of Roger's; Priya, on the Non-Legal side, also has it open. When Ana picks Reject all Clavia changes in the ⋯ menu. Then Clavia's inserted words go, its deleted words come back unmarked, and Roger's edit is still marked; Priya's ⋯ menu never offered Accept all or Reject all; read back: after a reload only Roger's marks are left.

#### legal-document.accept-reject-change.r.accept-or-reject-all-tracked-edits · Accept all and Reject all tracked edits settle people's marks at once
**When** a lawyer or a legal admin picks Accept all tracked edits or Reject all tracked edits in the toolbar's ⋯ menu, **the system shall** accept, or reject, every mark people made with Track changes on, as one edit, and save it: Accept keeps their inserted words and drops their deleted ones, Reject does the opposite, and the marks go; Clavia's changes **shall** stay as they are; the items **shall** be greyed out when there is no tracked edit, and **shall** not be offered to anyone else.
- Status: decided; answered: q.legal-document-manual-marks-settled-from-the-menu.
- Example legal-document.accept-reject-change.x.accept-all-tracked-edits: Given Ana and Roger made tracked edits to the Northwind NDA, and Clavia has one open change. When Ana picks Accept all tracked edits in the ⋯ menu. Then Ana's and Roger's inserted words stay as plain text, their deleted words go, and none of their marks is left; Clavia's change is still open in Show changes; Accept all tracked edits is now greyed out; read back: after a reload no person's mark is left, and Clavia's change is still marked.

#### legal-document.accept-reject-change.r.show-clean-copy · Show clean copy hides the marks without settling them
**When** a person picks Show clean copy in the More menu, **the system shall** draw the document as if every open change were accepted, with no marks, and **shall** change nothing stored; the item **shall** then read Show all markup and bring the marks back.
- Status: removed; answered: q.legal-document-show-changes.
- Example legal-document.accept-reject-change.x.a-clean-copy: Given the Northwind NDA has Ana's open change of "two years" to "three years". When Priya picks Show clean copy. Then the clause reads "three years" with no marks, on Priya's page only; read back: Ana still sees the change marked, and Show all markup brings Priya's marks back.

#### legal-document.accept-reject-change.r.settles-only-the-version-on-show · Show changes, Accept, Reject and the More menu act on the version on show alone
**When** a person uses Show changes, Accept, Reject, or an item of the ⋯ menu while a version that can be typed into is on show, the newest or an older one, **the system shall** list and settle that version's own open changes and **shall** change no other version; the result **shall** be saved into that version's own editable doc like any edit. Not built yet: until every version is editable, the toolbar is drawn on the newest version alone.
- Status: decided.
- Example legal-document.accept-reject-change.x.ana-accepts-on-v1: Given the Northwind NDA has v1 and v3, both added after every version became editable; Roger's tracked edits are on v1, and Ana's on v3. When Ana opens v1 and picks Accept all tracked edits in the ⋯ menu. Then v1's marks go, its inserted words kept and its deleted words dropped; v3 still shows Ana's own marks; read back: after a reload v1 shows no marks and v3 shows its marks as before.

#### legal-document.accept-reject-change.r.changes-are-settled-in-word · Tracked changes are shown in the app and accepted or rejected in Word
**The system shall** show each version's tracked changes in the view, and **shall** offer no Accept, Reject, Accept all, Reject all or Show clean copy in the app; a change **shall** be accepted or rejected in Word (Open in Word).
- Status: decided; answered: q.legal-document-view-only-accept-reject-in-word.
- Example legal-document.accept-reject-change.x.ana-settles-clavias-change-in-word: Given Clavia proposed a change to RQ-1750's Northwind NDA from a chat; Ana holds the Legal access role. When Ana opens the NDA on the request page. Then the change shows marked by Clavia, with no Accept or Reject on the page; Ana picks Open in Word and accepts it there; read back: after Word's sync, Ana reopens the request and the newest version shows the change accepted, with no mark.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.artifact** (legal-document → n/a: the platform's own stored doc record, which is the `e-artifact-detail` not-written row on the features page): **n/a: the app writes nothing; changes are settled in Word**. The app settles no change since dec.2026-11-13.the-request-document-is-view-only: a change is accepted or rejected in Word, and Word's sync brings the settled words to the version's doc.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: [legal-document.accept-reject-change.r.show-clean-copy](../part-4-requests/legal-document/accept-reject-change.md) · Show clean copy hides the marks without settling them (removed; answered: q.legal-document-show-changes).
- **deleted-link**: [legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost](../part-4-requests/legal-document/edit-in-place.md) · Words a save can never take are lost, and the page says so (decided).
- **empty-input**: [legal-document.accept-reject-change.x.nothing-to-review](../part-4-requests/legal-document/accept-reject-change.md). Given the Northwind NDA has Ana's own tracked edit and no change from Clavia. When Ana presses Show changes. Then the list says "No changes to review.".
- **outside**: n/a, the result is saved by the same saves as typed words, legal-document.edit-in-place.
- **same-time**: [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay](../part-4-requests/legal-document/edit-in-place.md) · Two people changing one paragraph are asked whose words stay (decided).
- **time**: n/a, a change waits for legal with no limit; nothing settles it by itself.
- **who-may**: [legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change](../part-4-requests/legal-document/accept-reject-change.md) · Show changes lists Clavia's proposed changes; legal accepts or rejects each one (removed; answered: q.legal-document-show-changes, q.legal-document-show-changes-lists-clavias-only).

## 8. Where the screen says something else

- screen.request-page.live-doc-show-changes shows: Show changes, then a list of Clavia's changes each with Accept and Reject. What really happens: not drawn since dec.2026-11-13.the-request-document-is-view-only (only with the DOCUMENT_EDITING build switch on): Accept keeps Clavia's inserted words, Reject drops them; the mark goes either way; people's own marks are not listed (rule [legal-document.accept-reject-change.r.changes-are-settled-in-word](../part-4-requests/legal-document/accept-reject-change.md)).
- screen.request-page.live-doc-more shows: Accept all Clavia changes, Reject all Clavia changes, Accept all tracked edits, Reject all tracked edits, Show clean copy. What really happens: not drawn since dec.2026-11-13.the-request-document-is-view-only (only with the DOCUMENT_EDITING build switch on): the first two settle all of Clavia's open changes, the next two all of people's tracked edits; Show clean copy only hides the marks (rule [legal-document.accept-reject-change.r.changes-are-settled-in-word](../part-4-requests/legal-document/accept-reject-change.md)).

## 9. Rules on other pages that decide part of this

- [legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost](../part-4-requests/legal-document/edit-in-place.md) · Words a save can never take are lost, and the page says so (decided).
- [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay](../part-4-requests/legal-document/edit-in-place.md) · Two people changing one paragraph are asked whose words stay (decided).

## 10. Open questions on the way

- [q.legal-document-manual-marks-settled-from-the-menu](../part-4-requests/legal-document/accept-reject-change.md) (one-way door, answered): How should manual tracked edits finally be kept or thrown away? If no answer: wait.
- [q.legal-document-view-only-accept-reject-in-word](../part-4-requests/legal-document/accept-reject-change.md) (one-way door, answered): With the document pane read only (q.legal-document-view-only-docx-preview), Show changes with Accept and Reject, Accept all and Reject all, and Show clean copy have no place in the app. Tracked changes still show in the Word file's view as red and green marks with their authors (LB-581). Should accepting and rejecting move to Word only? Vinay Khatri added on 2026-11-12 (pm:request-2026-11-11-view-only-docx-preview.md "we are going to only viewing and will allow write later" and "we will be keeping the tracking on right now always"): for now view only, writing later; tracked changes always shown (no hide/clean view). Show clean copy would then not come back in the app. If no answer: wait.
- [q.legal-document-show-changes](../part-4-requests/legal-document/accept-reject-change.md) (two-way door, answered): What does Show changes show, and how are changes settled? If no answer: a list of every open change, people's and Clavia's, each with Accept and Reject, and a More menu with Accept all, Reject all and Show clean copy.
- [q.legal-document-show-changes-lists-clavias-only](../part-4-requests/legal-document/accept-reject-change.md) (two-way door, answered): Which changes does Show changes list for Accept and Reject? If no answer: only Clavia's proposed changes; people's own tracked marks are not listed, and Accept all and Reject all act on Clavia's changes.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
