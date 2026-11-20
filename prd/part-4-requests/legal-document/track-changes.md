---
id: legal-document.track-changes
kind: action
thing: legal-document
verb: domain
title: Track the changes typed into a request's document
feature: feat.intake-documents.scope.track-changes
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.live-doc-track-changes]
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

# Track the changes typed into a request's document

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-track-changes.md](../../answers/legal-document-track-changes.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Track changes is a button on the toolbar over a request's document, on by default. While it is on,
every word a lawyer or a legal admin types in place is marked as inserted, and every word they remove
is marked as deleted and stays on the page struck through, each mark in green (inserted) or red (struck through, deleted) and naming who made it
and when. The marks are saved with the document, through the same saves as the words
(legal-document.edit-in-place). Turned off, typing goes in plain, and people's marks are not drawn:
inserted words read as plain text and deleted words are hidden, though every mark stays stored.
Clavia's proposed changes (legal-document.propose-edits-by-chat) are always drawn, and only they are
listed in Show changes. People's marks are kept or thrown away all at once from the ⋯ menu, by the
legal side (legal-document.accept-reject-change).

**Nothing does this today**: the toolbar and the marks are being built.

## 2. Rules

#### legal-document.track-changes.r.every-edit-is-marked · While Track changes is on, every edit is marked with who made it and when
**While** Track changes is on, **the system shall** mark every word a person types, pastes or drops into the document as inserted, and every word they delete as deleted, leaving it on the page struck through, each mark drawn green when inserted and red, struck through, when deleted, and naming the person and the moment, and **shall** save the marks with the words; a person's own inserted words deleted again **shall** simply go.

```rule
id: legal-document.track-changes.r.every-edit-is-marked
ears: state
uses: [legal-document.f.artifact-id]
cases: [empty-input]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-04.track-changes-marks-manual-edits
questions: [q.legal-document-track-changes-marks-manual-edits]
examples: [legal-document.track-changes.x.ana-changes-a-term]
proofs: []
sources:
  - pm:answers.md "track changes will track our manual changes when on"
  - pm:answers.md "people's tracked changes are shown red and green, like Clavia's"
```

#### legal-document.track-changes.r.on-by-default · Track changes is on by default; off, typing goes in plain and people's marks disappear
**The system shall** open every document with Track changes on, shown as pressed; pressing it **shall** turn it off, so typing goes in plain and people's marks are no longer drawn (inserted words read as plain text, deleted words are hidden) while staying stored; pressing it again **shall** draw them again; Clavia's marks **shall** always be drawn.

```rule
id: legal-document.track-changes.r.on-by-default
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-04.track-changes-marks-manual-edits
questions: [q.legal-document-track-changes-marks-manual-edits]
examples: [legal-document.track-changes.x.turned-off]
proofs: []
sources:
  - pm:answers.md "Track changes is ON by default"
  - pm:answers.md "they should disappear once tracked changes off"
```

#### legal-document.track-changes.r.marks-are-saved-with-the-document · The marks are saved with the document; a reader sees only Clavia's drawn
**When** words with marks are saved, **the system shall** keep the marks in the document's live doc with the words, so they are there after a reload; a person who may not edit **shall not** change them and **shall** see people's marks not drawn (inserted words as plain text, deleted words hidden) and Clavia's marks drawn.

```rule
id: legal-document.track-changes.r.marks-are-saved-with-the-document
ears: event
uses: [legal-document.f.artifact-id]
cases: [same-time]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-04.track-changes-marks-manual-edits
questions: [q.legal-document-track-changes-marks-manual-edits]
examples: [legal-document.track-changes.x.ana-changes-a-term, legal-document.track-changes.x.a-requester-sees-the-marks]
proofs: []
sources:
  - pm:answers.md "marks are saved with the document"
  - pm:answers.md "a person who only reads the document sees it the same way"
```

#### legal-document.track-changes.r.each-version-keeps-its-own-marks · Each version keeps its own tracked changes
**When** a person types with Track changes on into any version that can be typed into, the newest or an older one, **the system shall** mark the edits as legal-document.track-changes.r.every-edit-is-marked says and save the marks with that version's own editable doc alone, so they are drawn on that version only and never on another; a version's marks **shall** be accepted or rejected on that version alone (legal-document.accept-reject-change.r.settles-only-the-version-on-show). Not built yet: today only the newest version can be typed into.

```rule
id: legal-document.track-changes.r.each-version-keeps-its-own-marks
ears: event
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.track-changes.x.ana-marks-v1-and-v3]
proofs: []
sources:
  - pm:answers.md "each version keeps its own tracked changes, accepted or rejected on that version"
```

## 3. Examples

```example
id: legal-document.track-changes.x.ana-changes-a-term
rules: [legal-document.track-changes.r.every-edit-is-marked, legal-document.track-changes.r.marks-are-saved-with-the-document]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - Ana holds the Legal access role and opens the Northwind NDA's newest version; Track changes is on
when: Ana selects "two years" and types "three years"
then:
  - "two years" stays on the page struck through in red, marked as deleted by Ana
  - "three years" shows in green, marked as inserted by Ana, with the time
  - read back: after a reload both marks are still there, and Show changes does not list them
proof: none
```

```example
id: legal-document.track-changes.x.turned-off
rules: [legal-document.track-changes.r.on-by-default]
case: who-may
states: [legal-document.s.live]
given:
  - Ana's change of "two years" to "three years" is marked; Track changes shows as pressed
when: Ana presses Track changes and types "Late fees" under the payment clause
then:
  - the red and green marks disappear: the clause reads "three years" as plain text, "two years" hidden
  - "Late fees" goes in plain, with no mark
  - read back: pressing Track changes again draws the "two years" to "three years" marks again
proof: none
```

```example
id: legal-document.track-changes.x.a-requester-sees-the-marks
rules: [legal-document.track-changes.r.marks-are-saved-with-the-document]
case: who-may
states: [legal-document.s.live]
given:
  - Ana's change of "two years" to "three years" is saved as tracked, and Clavia proposed a liability cap
when: Priya, who asked for the request and is on the Non-Legal side, opens the document
then:
  - Priya reads "three years" as plain text, with "two years" hidden
  - Clavia's liability cap is drawn as Clavia's marked change
  - Priya can neither type nor accept or reject
proof: none
```

```example
id: legal-document.track-changes.x.ana-marks-v1-and-v3
rules: [legal-document.track-changes.r.each-version-keeps-its-own-marks]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - the Northwind NDA has v1 and v3, both added after every version became editable; Track changes is on
when: Ana changes "one year" to "two years" in v1, then opens v3, which still reads "one year", and deletes "Confidential" from its title
then:
  - v1 shows "one year" struck through and "two years" inserted, in red and green, as Ana's
  - v3 shows only "Confidential" struck through, and none of v1's marks
  - read back: after a reload v1 and v3 each show their own mark and not the other's
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.track-changes~legal-document.l.artifact | legal-document.l.artifact | keep | the platform doc keeps its id and gains the marked words at a higher revision; turning Track changes off drops no mark | legal-document.track-changes.r.marks-are-saved-with-the-document | decided | see legal-document.track-changes.r.marks-are-saved-with-the-document |

## 5. People part way through
None: a mark puts nobody into a wait. What becomes of an approval waiting on the version is
legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.track-changes.k.same-time | same-time | legal-document.edit-in-place.r.a-clash-asks-whose-words-stay |
| legal-document.track-changes.k.copy | copy | n/a: marking copies nothing |
| legal-document.track-changes.k.outside | outside | n/a: the marks are saved by the same saves as the words, legal-document.edit-in-place |
| legal-document.track-changes.k.who-may | who-may | legal-document.track-changes.x.a-requester-sees-the-marks |
| legal-document.track-changes.k.time | time | n/a: a mark is made as the person types and saved with the words a moment later |
| legal-document.track-changes.k.empty-input | empty-input | legal-document.track-changes.r.every-edit-is-marked |
| legal-document.track-changes.k.deleted-link | deleted-link | legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.track-changes.t.button | screen.request-page.live-doc-track-changes | Track changes, pressed when on | on, every edit of a person's is marked green (inserted) or red (deleted) with who and when; off, typing goes in plain and people's marks are not drawn, though kept | legal-document.track-changes.r.on-by-default | no |

## 8. Open questions

```question
id: q.legal-document-people-marks-colour
blocks: [legal-document.track-changes.r.every-edit-is-marked]
ask: People's tracked changes are drawn blue, one colour for inserted and deleted words, while Clavia's are green and red. A comparison's differences, written as people's marks, show blue too. Should people's tracked changes be red and green like Clavia's?
options: [red and green like Clavia's: inserted green and underlined, deleted red and struck through; keep blue]
recommended: red and green like Clavia's: inserted green and underlined, deleted red and struck through
default_if_no_answer: keep blue
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: red and green like Clavia's — pm:answers.md "people's tracked changes are shown red and green, like Clavia's". Apoorva Ankit, on a call with Vinay Khatri, 2026-11-12 (LB-581). Track changes off still hides people's marks, unchanged (dec.2026-11-04.show-changes-is-clavias-and-off-hides-marks).
```

```question
id: q.legal-document-track-changes
blocks: [legal-document.track-changes.r.every-edit-is-marked]
ask: What does Track changes do on a request's document?
options: [every edit is marked: typed words as inserted, removed words as deleted, with who and when (recommended); only edits by people other than the document's author]
recommended: every edit is marked: typed words as inserted, removed words as deleted, with who and when
default_if_no_answer: wait
door: one-way
who: Vinay Khatri, who owns Intake
status: answered
answer: the first option — pm:answers.md "track changes needed when we click on it every edit gets tracked". Carried by dec.2026-11-04.tracked-changes-are-saved-with-the-document
level: main
```

```question
id: q.legal-document-track-changes-who-sees
blocks: [legal-document.track-changes.r.on-by-default, legal-document.track-changes.r.marks-are-saved-with-the-document]
ask: Who sees tracked changes, who may accept or reject them, and is Track changes on by default?
options: [everyone sees, legal accepts, on by default (recommended); only legal sees them; anyone on the request accepts]
recommended: everyone sees, legal accepts, on by default
default_if_no_answer: wait
door: one-way
who: Vinay Khatri, who owns Intake
status: answered
answer: the first option — pm:answers.md "Everyone sees, legal accepts". Carried by dec.2026-11-04.tracked-changes-are-saved-with-the-document
level: main
```

```question
id: q.legal-document-track-changes-off-hides-marks
blocks: [legal-document.track-changes.r.on-by-default, legal-document.track-changes.r.marks-are-saved-with-the-document]
ask: With Track changes off, are people's marks still drawn on the page?
options: [no: people's marks are not drawn, inserted words read as plain text and deleted words are hidden, but they stay kept; Clavia's are always drawn (recommended); yes: every mark is always drawn]
recommended: no: people's marks are not drawn, inserted words read as plain text and deleted words are hidden, but they stay kept; Clavia's are always drawn
default_if_no_answer: no: people's marks are not drawn, inserted words read as plain text and deleted words are hidden, but they stay kept; Clavia's are always drawn
door: two-way
who: Vinay Khatri, who owns Intake
status: answered
answer: the first option — pm:answers.md "for the Track Changes when it is switched off dont show the blue lines". Carried by dec.2026-11-04.show-changes-is-clavias-and-off-hides-marks
level: main
```

```question
id: q.legal-document-peoples-edits-are-never-marked
blocks: [legal-document.track-changes.r.on-by-default]
ask: People's own tracked edits now can't be accepted or rejected anywhere. What should happen to people's own edits?
options: [never mark them: typing goes straight into the text, only Clavia's edits come as changes, and Track changes shows Clavia's changes (recommended); keep marking them and list them in Show changes again]
recommended: never mark them: typing goes straight into the text, only Clavia's edits come as changes, and Track changes shows Clavia's changes
default_if_no_answer: wait
door: one-way
who: Vinay Khatri, who owns Intake
status: answered
answer: the first option — pm:answers.md "Never mark them (Recommended): Typing always goes straight into the text, no blue marks." Carried by dec.2026-11-04.only-clavias-edits-are-tracked
level: main
```

```question
id: q.legal-document-track-changes-marks-manual-edits
blocks: [legal-document.track-changes.r.every-edit-is-marked, legal-document.track-changes.r.on-by-default, legal-document.track-changes.r.marks-are-saved-with-the-document]
ask: What does Track changes do with people's own edits, and what happens to the blue marks when it is turned off?
options: [on marks people's edits in blue with who and when; off types plain and the marks disappear from the page, kept stored (recommended); people's typing is never marked]
recommended: on marks people's edits in blue with who and when; off types plain and the marks disappear from the page, kept stored
default_if_no_answer: wait
door: one-way
who: Vinay Khatri, who owns Intake
status: answered
answer: the first option — pm:answers.md "track changes will track our manual changes when on". Carried by dec.2026-11-04.track-changes-marks-manual-edits
level: main
```
