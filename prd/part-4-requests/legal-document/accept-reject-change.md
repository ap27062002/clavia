---
id: legal-document.accept-reject-change
kind: action
thing: legal-document
verb: domain
title: Accept or reject the tracked changes in a request's document
feature: feat.intake-documents.scope.show-changes
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.live-doc-show-changes, screen.request-page.live-doc-more]
started_by: []
touches: [legal-document.l.artifact]
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Accept or reject the tracked changes in a request's document

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-accept-reject-change.md](../../answers/legal-document-accept-reject-change.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change · Show changes lists Clavia's proposed changes; legal accepts or rejects each one
**When** a person presses Show changes, **the system shall** list only the open changes Clavia proposed, in the order they stand, each with when; for a lawyer or a legal admin each **shall** have Accept, which keeps the inserted words and drops the deleted ones, and Reject, which drops the inserted words and keeps the deleted ones, and either **shall** remove the mark and save the document; for anyone else the list **shall** show no Accept or Reject; with no open change from Clavia it **shall** say "No changes to review."

```rule
id: legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change
ears: event
uses: [legal-document.f.artifact-id]
cases: [who-may, empty-input]
states: [legal-document.s.live]
status: removed
decision: dec.2026-11-13.the-request-document-is-view-only
questions: [q.legal-document-show-changes, q.legal-document-show-changes-lists-clavias-only]
examples: [legal-document.accept-reject-change.x.ana-accepts-clavias-change, legal-document.accept-reject-change.x.nothing-to-review]
proofs: []
sources:
  - pm:answers.md "the show changes will be showing the changes done by the AI chat not our manual changes fix this"
  - pm:answers.md "only the legal side can accept/reject"
```

**Not what the app does now.** Clavia's changes are marked in the view and settled in Word (dec.2026-11-13.the-request-document-is-view-only, legal-document.accept-reject-change.r.changes-are-settled-in-word); the Show changes list is in the kept editor only.

#### legal-document.accept-reject-change.r.accept-all-and-reject-all · Accept all and Reject all Clavia changes settle Clavia's open changes at once
**When** a lawyer or a legal admin picks Accept all Clavia changes or Reject all Clavia changes in the toolbar's ⋯ menu, **the system shall** accept, or reject, every open change Clavia proposed in the document as one edit and save it, leaving people's tracked edits as they are; the items **shall** be greyed out when Clavia has no open change, and **shall** not be offered to anyone else.

```rule
id: legal-document.accept-reject-change.r.accept-all-and-reject-all
ears: event
uses: [legal-document.f.artifact-id]
cases: [who-may, empty-input]
states: [legal-document.s.live]
status: removed
decision: dec.2026-11-13.the-request-document-is-view-only
questions: [q.legal-document-show-changes-lists-clavias-only, q.legal-document-manual-marks-settled-from-the-menu]
examples: [legal-document.accept-reject-change.x.reject-all]
proofs: []
sources:
  - pm:answers.md "Accept all and Reject all act on Clavia's changes only"
  - pm:answers.md "Show changes stays Clavia-only."
```

**Not what the app does now.** The ⋯ menu's Accept all and Reject all belong to the kept editor, built in only with DOCUMENT_EDITING; Word settles every change at once instead (dec.2026-11-13.the-request-document-is-view-only).

#### legal-document.accept-reject-change.r.accept-or-reject-all-tracked-edits · Accept all and Reject all tracked edits settle people's marks at once
**When** a lawyer or a legal admin picks Accept all tracked edits or Reject all tracked edits in the toolbar's ⋯ menu, **the system shall** accept, or reject, every mark people made with Track changes on, as one edit, and save it: Accept keeps their inserted words and drops their deleted ones, Reject does the opposite, and the marks go; Clavia's changes **shall** stay as they are; the items **shall** be greyed out when there is no tracked edit, and **shall** not be offered to anyone else.

```rule
id: legal-document.accept-reject-change.r.accept-or-reject-all-tracked-edits
ears: event
uses: [legal-document.f.artifact-id]
cases: [who-may, empty-input]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-04.track-changes-marks-manual-edits
questions: [q.legal-document-manual-marks-settled-from-the-menu]
examples: [legal-document.accept-reject-change.x.accept-all-tracked-edits]
proofs: []
sources:
  - pm:answers.md "Accept all tracked edits' and 'Reject all tracked edits' for manual marks (legal only)"
```

#### legal-document.accept-reject-change.r.show-clean-copy · Show clean copy hides the marks without settling them
**When** a person picks Show clean copy in the More menu, **the system shall** draw the document as if every open change were accepted, with no marks, and **shall** change nothing stored; the item **shall** then read Show all markup and bring the marks back.

```rule
id: legal-document.accept-reject-change.r.show-clean-copy
ears: event
uses: []
cases: [copy]
states: [legal-document.s.live]
status: removed
decision: dec.2026-11-13.the-request-document-is-view-only
questions: [q.legal-document-show-changes]
examples: [legal-document.accept-reject-change.x.a-clean-copy]
proofs: []
sources:
  - pm:answers.md "the More menu has Accept all, Reject all and Show clean copy"
```

**Not what the app does now.** Tracked changes are always shown in the view (dec.2026-11-13.the-request-document-is-view-only); Show clean copy exists only in the editor kept behind DOCUMENT_EDITING.

#### legal-document.accept-reject-change.r.settles-only-the-version-on-show · Show changes, Accept, Reject and the More menu act on the version on show alone
**When** a person uses Show changes, Accept, Reject, or an item of the ⋯ menu while a version that can be typed into is on show, the newest or an older one, **the system shall** list and settle that version's own open changes and **shall** change no other version; the result **shall** be saved into that version's own editable doc like any edit. Not built yet: until every version is editable, the toolbar is drawn on the newest version alone.

```rule
id: legal-document.accept-reject-change.r.settles-only-the-version-on-show
ears: event
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.accept-reject-change.x.ana-accepts-on-v1]
proofs: []
sources:
  - pm:answers.md "each version keeps its own tracked changes, accepted or rejected on that version"
```

#### legal-document.accept-reject-change.r.changes-are-settled-in-word · Tracked changes are shown in the app and accepted or rejected in Word
**The system shall** show each version's tracked changes in the view, and **shall** offer no Accept, Reject, Accept all, Reject all or Show clean copy in the app; a change **shall** be accepted or rejected in Word (Open in Word).

```rule
id: legal-document.accept-reject-change.r.changes-are-settled-in-word
ears: ubiquitous
uses: []
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-13.the-request-document-is-view-only
questions: [q.legal-document-view-only-accept-reject-in-word]
examples: [legal-document.accept-reject-change.x.ana-settles-clavias-change-in-word]
proofs: []
sources:
  - pm:answers.md "a tracked change is accepted or rejected in Word only; the app shows the changes and has no Accept or Reject"
  - fe:clavia/intake/documentEditing.ts "return editing ? blocked : VIEW_ONLY_REASON"
```

## 3. Examples

```example
id: legal-document.accept-reject-change.x.ana-accepts-clavias-change
rules: [legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - the Northwind NDA has Clavia's proposed "three years" for "two years", and Roger's own tracked "Late fees" line
when: Ana presses Show changes and Accept on Clavia's change
then:
  - the list showed only Clavia's change, never Roger's
  - the term clause reads "three years" with no mark, and the list says "No changes to review."
  - read back: after a reload the clause reads "three years" and Roger's "Late fees" line is still marked as his
proof: none
```

```example
id: legal-document.accept-reject-change.x.nothing-to-review
rules: [legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change]
case: empty-input
states: [legal-document.s.live]
given:
  - the Northwind NDA has Ana's own tracked edit and no change from Clavia
when: Ana presses Show changes
then:
  - the list says "No changes to review."
proof: none
```

```example
id: legal-document.accept-reject-change.x.reject-all
rules: [legal-document.accept-reject-change.r.accept-all-and-reject-all]
case: who-may
states: [legal-document.s.live]
given:
  - the Northwind NDA has three open changes from Clavia and one tracked edit of Roger's; Priya, on the Non-Legal side, also has it open
when: Ana picks Reject all Clavia changes in the ⋯ menu
then:
  - Clavia's inserted words go, its deleted words come back unmarked, and Roger's edit is still marked
  - Priya's ⋯ menu never offered Accept all or Reject all
  - read back: after a reload only Roger's marks are left
proof: none
```

```example
id: legal-document.accept-reject-change.x.accept-all-tracked-edits
rules: [legal-document.accept-reject-change.r.accept-or-reject-all-tracked-edits]
case: empty-input
states: [legal-document.s.live]
given:
  - Ana and Roger made tracked edits to the Northwind NDA, and Clavia has one open change
when: Ana picks Accept all tracked edits in the ⋯ menu
then:
  - Ana's and Roger's inserted words stay as plain text, their deleted words go, and none of their marks is left
  - Clavia's change is still open in Show changes
  - Accept all tracked edits is now greyed out
  - read back: after a reload no person's mark is left, and Clavia's change is still marked
proof: none
```

```example
id: legal-document.accept-reject-change.x.a-clean-copy
rules: [legal-document.accept-reject-change.r.show-clean-copy]
case: copy
states: [legal-document.s.live]
given:
  - the Northwind NDA has Ana's open change of "two years" to "three years"
when: Priya picks Show clean copy
then:
  - the clause reads "three years" with no marks, on Priya's page only
  - read back: Ana still sees the change marked, and Show all markup brings Priya's marks back
proof: none
```

```example
id: legal-document.accept-reject-change.x.ana-accepts-on-v1
rules: [legal-document.accept-reject-change.r.settles-only-the-version-on-show]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - the Northwind NDA has v1 and v3, both added after every version became editable; Roger's tracked edits are on v1, and Ana's on v3
when: Ana opens v1 and picks Accept all tracked edits in the ⋯ menu
then:
  - v1's marks go, its inserted words kept and its deleted words dropped
  - v3 still shows Ana's own marks
  - read back: after a reload v1 shows no marks and v3 shows its marks as before
proof: none
```

```example
id: legal-document.accept-reject-change.x.ana-settles-clavias-change-in-word
rules: [legal-document.accept-reject-change.r.changes-are-settled-in-word]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - Clavia proposed a change to RQ-1750's Northwind NDA from a chat
  - Ana holds the Legal access role
when: Ana opens the NDA on the request page
then:
  - the change shows marked by Clavia, with no Accept or Reject on the page
  - Ana picks Open in Word and accepts it there
  - read back: after Word's sync, Ana reopens the request and the newest version shows the change accepted, with no mark
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.accept-reject-change~legal-document.l.artifact | legal-document.l.artifact | n/a: the app writes nothing; changes are settled in Word | the app settles no change since dec.2026-11-13.the-request-document-is-view-only: a change is accepted or rejected in Word, and Word's sync brings the settled words to the version's doc | n/a: no rule writes it from the app since dec.2026-11-13.the-request-document-is-view-only | decided | see legal-document.accept-reject-change.r.changes-are-settled-in-word |

## 5. People part way through
None: settling a change puts nobody into a wait. An approval waiting on the version is
legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.accept-reject-change.k.same-time | same-time | legal-document.edit-in-place.r.a-clash-asks-whose-words-stay |
| legal-document.accept-reject-change.k.copy | copy | legal-document.accept-reject-change.r.show-clean-copy |
| legal-document.accept-reject-change.k.outside | outside | n/a: the result is saved by the same saves as typed words, legal-document.edit-in-place |
| legal-document.accept-reject-change.k.who-may | who-may | legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change |
| legal-document.accept-reject-change.k.time | time | n/a: a change waits for legal with no limit; nothing settles it by itself |
| legal-document.accept-reject-change.k.empty-input | empty-input | legal-document.accept-reject-change.x.nothing-to-review |
| legal-document.accept-reject-change.k.deleted-link | deleted-link | legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.accept-reject-change.t.show-changes | screen.request-page.live-doc-show-changes | Show changes, then a list of Clavia's changes each with Accept and Reject | not drawn since dec.2026-11-13.the-request-document-is-view-only (only with the DOCUMENT_EDITING build switch on): Accept keeps Clavia's inserted words, Reject drops them; the mark goes either way; people's own marks are not listed | legal-document.accept-reject-change.r.changes-are-settled-in-word | no |
| legal-document.accept-reject-change.t.more | screen.request-page.live-doc-more | Accept all Clavia changes, Reject all Clavia changes, Accept all tracked edits, Reject all tracked edits, Show clean copy | not drawn since dec.2026-11-13.the-request-document-is-view-only (only with the DOCUMENT_EDITING build switch on): the first two settle all of Clavia's open changes, the next two all of people's tracked edits; Show clean copy only hides the marks | legal-document.accept-reject-change.r.changes-are-settled-in-word | no |

## 8. Open questions

```question
id: q.legal-document-show-changes
blocks: [legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change, legal-document.accept-reject-change.r.accept-all-and-reject-all, legal-document.accept-reject-change.r.show-clean-copy]
ask: What does Show changes show, and how are changes settled?
options: [a list of every open change, people's and Clavia's, each with Accept and Reject, and a More menu with Accept all, Reject all and Show clean copy (recommended); Clavia's changes only]
recommended: a list of every open change, people's and Clavia's, each with Accept and Reject, and a More menu with Accept all, Reject all and Show clean copy
default_if_no_answer: a list of every open change, people's and Clavia's, each with Accept and Reject, and a More menu with Accept all, Reject all and Show clean copy
door: two-way
who: Vinay Khatri, who owns Intake
status: answered
answer: the first option — pm:answers.md "the show changes will show the changes done by agent with a prompt to accept and reject those changes". Carried by dec.2026-11-04.tracked-changes-are-saved-with-the-document
level: main
```

```question
id: q.legal-document-show-changes-lists-clavias-only
blocks: [legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change, legal-document.accept-reject-change.r.accept-all-and-reject-all]
ask: Which changes does Show changes list for Accept and Reject?
options: [only Clavia's proposed changes; people's own tracked marks are not listed, and Accept all and Reject all act on Clavia's changes (recommended); every open change, people's and Clavia's]
recommended: only Clavia's proposed changes; people's own tracked marks are not listed, and Accept all and Reject all act on Clavia's changes
default_if_no_answer: only Clavia's proposed changes; people's own tracked marks are not listed, and Accept all and Reject all act on Clavia's changes
door: two-way
who: Vinay Khatri, who owns Intake
status: answered
answer: the first option — pm:answers.md "the show changes will be showing the changes done by the AI chat not our manual changes fix this". Carried by dec.2026-11-04.show-changes-is-clavias-and-off-hides-marks
level: main
```

```question
id: q.legal-document-manual-marks-settled-from-the-menu
blocks: [legal-document.accept-reject-change.r.accept-or-reject-all-tracked-edits, legal-document.accept-reject-change.r.accept-all-and-reject-all]
ask: How should manual tracked edits finally be kept or thrown away?
options: [the ⋯ menu gets Accept all tracked edits and Reject all tracked edits for people's marks, legal only, and Show changes stays Clavia-only (recommended); list people's marks in Show changes too]
recommended: the ⋯ menu gets Accept all tracked edits and Reject all tracked edits for people's marks, legal only, and Show changes stays Clavia-only
default_if_no_answer: wait
door: one-way
who: Vinay Khatri, who owns Intake
status: answered
answer: the first option — pm:answers.md "Menu: accept/reject all mine (Recommended)". Carried by dec.2026-11-04.track-changes-marks-manual-edits
level: main
```

```question
id: q.legal-document-view-only-accept-reject-in-word
blocks: [legal-document.accept-reject-change.r.changes-are-settled-in-word]
ask: With the document pane read only (q.legal-document-view-only-docx-preview), Show changes with Accept and Reject, Accept all and Reject all, and Show clean copy have no place in the app. Tracked changes still show in the Word file's view as red and green marks with their authors (LB-581). Should accepting and rejecting move to Word only? Vinay Khatri added on 2026-11-12 (pm:request-2026-11-11-view-only-docx-preview.md "we are going to only viewing and will allow write later" and "we will be keeping the tracking on right now always"): for now view only, writing later; tracked changes always shown (no hide/clean view). Show clean copy would then not come back in the app.
options: [yes: tracked changes are shown in the app as marks only, and are accepted or rejected in Word (Open in Word) (recommended, follows the request); keep Show changes with Accept and Reject in the app beside the read-only view]
recommended: yes: tracked changes are shown in the app as marks only, and are accepted or rejected in Word (Open in Word)
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the first option — pm:answers.md "a tracked change is accepted or rejected in Word only; the app shows the changes and has no Accept or Reject". Carried by dec.2026-11-13.the-request-document-is-view-only
level: main
```
