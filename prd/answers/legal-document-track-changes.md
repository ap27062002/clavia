---
id: book.answer-legal-document-track-changes
kind: generated
title: What happens when someone does this: Track the changes typed into a request's document
status: generated
---

# What happens when: Track the changes typed into a request's document

Action `legal-document.track-changes`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/track-changes.md](../part-4-requests/legal-document/track-changes.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Track changes, pressed while on" on Request page (target, no code yet: the end of the live doc's toolbar, on by default; on, people's edits are marked green when inserted and red when deleted, as Clavia's are; off, typing goes in plain and people's marks are not drawn, Clavia's always are).
- **Where the code starts it:** `screen.request-page.live-doc-track-changes`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-document.l.artifact → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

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

(from [part-4-requests/legal-document/track-changes.md](../part-4-requests/legal-document/track-changes.md))

## 2. Rules it follows

#### legal-document.track-changes.r.every-edit-is-marked · While Track changes is on, every edit is marked with who made it and when
**While** Track changes is on, **the system shall** mark every word a person types, pastes or drops into the document as inserted, and every word they delete as deleted, leaving it on the page struck through, each mark drawn green when inserted and red, struck through, when deleted, and naming the person and the moment, and **shall** save the marks with the words; a person's own inserted words deleted again **shall** simply go.
- Status: decided; answered: q.legal-document-track-changes-marks-manual-edits.
- Example legal-document.track-changes.x.ana-changes-a-term: Given Ana holds the Legal access role and opens the Northwind NDA's newest version; Track changes is on. When Ana selects "two years" and types "three years". Then "two years" stays on the page struck through in red, marked as deleted by Ana; "three years" shows in green, marked as inserted by Ana, with the time; read back: after a reload both marks are still there, and Show changes does not list them.

#### legal-document.track-changes.r.on-by-default · Track changes is on by default; off, typing goes in plain and people's marks disappear
**The system shall** open every document with Track changes on, shown as pressed; pressing it **shall** turn it off, so typing goes in plain and people's marks are no longer drawn (inserted words read as plain text, deleted words are hidden) while staying stored; pressing it again **shall** draw them again; Clavia's marks **shall** always be drawn.
- Status: decided; answered: q.legal-document-track-changes-marks-manual-edits.
- Example legal-document.track-changes.x.turned-off: Given Ana's change of "two years" to "three years" is marked; Track changes shows as pressed. When Ana presses Track changes and types "Late fees" under the payment clause. Then the red and green marks disappear: the clause reads "three years" as plain text, "two years" hidden; "Late fees" goes in plain, with no mark; read back: pressing Track changes again draws the "two years" to "three years" marks again.

#### legal-document.track-changes.r.marks-are-saved-with-the-document · The marks are saved with the document; a reader sees only Clavia's drawn
**When** words with marks are saved, **the system shall** keep the marks in the document's live doc with the words, so they are there after a reload; a person who may not edit **shall not** change them and **shall** see people's marks not drawn (inserted words as plain text, deleted words hidden) and Clavia's marks drawn.
- Status: decided; answered: q.legal-document-track-changes-marks-manual-edits.
- Example legal-document.track-changes.x.ana-changes-a-term: Given Ana holds the Legal access role and opens the Northwind NDA's newest version; Track changes is on. When Ana selects "two years" and types "three years". Then "two years" stays on the page struck through in red, marked as deleted by Ana; "three years" shows in green, marked as inserted by Ana, with the time; read back: after a reload both marks are still there, and Show changes does not list them.
- Example legal-document.track-changes.x.a-requester-sees-the-marks: Given Ana's change of "two years" to "three years" is saved as tracked, and Clavia proposed a liability cap. When Priya, who asked for the request and is on the Non-Legal side, opens the document. Then Priya reads "three years" as plain text, with "two years" hidden; Clavia's liability cap is drawn as Clavia's marked change; Priya can neither type nor accept or reject.

#### legal-document.track-changes.r.each-version-keeps-its-own-marks · Each version keeps its own tracked changes
**When** a person types with Track changes on into any version that can be typed into, the newest or an older one, **the system shall** mark the edits as legal-document.track-changes.r.every-edit-is-marked says and save the marks with that version's own editable doc alone, so they are drawn on that version only and never on another; a version's marks **shall** be accepted or rejected on that version alone (legal-document.accept-reject-change.r.settles-only-the-version-on-show). Not built yet: today only the newest version can be typed into.
- Status: decided.
- Example legal-document.track-changes.x.ana-marks-v1-and-v3: Given the Northwind NDA has v1 and v3, both added after every version became editable; Track changes is on. When Ana changes "one year" to "two years" in v1, then opens v3, which still reads "one year", and deletes "Confidential" from its title. Then v1 shows "one year" struck through and "two years" inserted, in red and green, as Ana's; v3 shows only "Confidential" struck through, and none of v1's marks; read back: after a reload v1 and v3 each show their own mark and not the other's.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.artifact** (legal-document → n/a: the platform's own stored doc record, which is the `e-artifact-detail` not-written row on the features page): **keep**. The platform doc keeps its id and gains the marked words at a higher revision; turning Track changes off drops no mark.
  - Rule [legal-document.track-changes.r.marks-are-saved-with-the-document](../part-4-requests/legal-document/track-changes.md) · The marks are saved with the document; a reader sees only Clavia's drawn (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, marking copies nothing.
- **deleted-link**: [legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost](../part-4-requests/legal-document/edit-in-place.md) · Words a save can never take are lost, and the page says so (decided).
- **empty-input**: [legal-document.track-changes.r.every-edit-is-marked](../part-4-requests/legal-document/track-changes.md) · While Track changes is on, every edit is marked with who made it and when (decided; answered: q.legal-document-track-changes-marks-manual-edits).
- **outside**: n/a, the marks are saved by the same saves as the words, legal-document.edit-in-place.
- **same-time**: [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay](../part-4-requests/legal-document/edit-in-place.md) · Two people changing one paragraph are asked whose words stay (decided).
- **time**: n/a, a mark is made as the person types and saved with the words a moment later.
- **who-may**: [legal-document.track-changes.x.a-requester-sees-the-marks](../part-4-requests/legal-document/track-changes.md). Given Ana's change of "two years" to "three years" is saved as tracked, and Clavia proposed a liability cap. When Priya, who asked for the request and is on the Non-Legal side, opens the document. Then Priya reads "three years" as plain text, with "two years" hidden; Clavia's liability cap is drawn as Clavia's marked change; Priya can neither type nor accept or reject.

## 8. Where the screen says something else

- screen.request-page.live-doc-track-changes shows: Track changes, pressed when on. What really happens: on, every edit of a person's is marked green (inserted) or red (deleted) with who and when; off, typing goes in plain and people's marks are not drawn, though kept (rule [legal-document.track-changes.r.on-by-default](../part-4-requests/legal-document/track-changes.md)).

## 9. Rules on other pages that decide part of this

- [legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost](../part-4-requests/legal-document/edit-in-place.md) · Words a save can never take are lost, and the page says so (decided).
- [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay](../part-4-requests/legal-document/edit-in-place.md) · Two people changing one paragraph are asked whose words stay (decided).

## 10. Open questions on the way

- [q.legal-document-peoples-edits-are-never-marked](../part-4-requests/legal-document/track-changes.md) (one-way door, answered): People's own tracked edits now can't be accepted or rejected anywhere. What should happen to people's own edits? If no answer: wait.
- [q.legal-document-track-changes](../part-4-requests/legal-document/track-changes.md) (one-way door, answered): What does Track changes do on a request's document? If no answer: wait.
- [q.legal-document-track-changes-marks-manual-edits](../part-4-requests/legal-document/track-changes.md) (one-way door, answered): What does Track changes do with people's own edits, and what happens to the blue marks when it is turned off? If no answer: wait.
- [q.legal-document-track-changes-who-sees](../part-4-requests/legal-document/track-changes.md) (one-way door, answered): Who sees tracked changes, who may accept or reject them, and is Track changes on by default? If no answer: wait.
- [q.legal-document-people-marks-colour](../part-4-requests/legal-document/track-changes.md) (two-way door, answered): People's tracked changes are drawn blue, one colour for inserted and deleted words, while Clavia's are green and red. A comparison's differences, written as people's marks, show blue too. Should people's tracked changes be red and green like Clavia's? If no answer: keep blue.
- [q.legal-document-track-changes-off-hides-marks](../part-4-requests/legal-document/track-changes.md) (two-way door, answered): With Track changes off, are people's marks still drawn on the page? If no answer: no: people's marks are not drawn, inserted words read as plain text and deleted words are hidden, but they stay kept; Clavia's are always drawn.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
