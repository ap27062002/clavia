---
id: dec.2026-11-06.word-gets-page-changes-after-close
kind: decision
title: Edits made on the page while someone is in Word reach Word at the next open after everyone closes it, and the page says so
status: agreed
---

# Edits made on the page while someone is in Word reach Word at the next open after everyone closes it, and the page says so

## 1. Question
Open in Word made the SharePoint file once and reused it after, so edits made on the page after the
first open never reached Word. While someone has the file open in Word, SharePoint refuses a new file
over it. When do edits made on the page reach Word, and what does the page say meanwhile?

## 2. Choice

```decision
id: dec.2026-11-06.word-gets-page-changes-after-close
slice: slice.legal-document-open-in-editor
question: When do edits made on the page reach Word while someone has the document open in Word, and what does the page say meanwhile?
options: [at the next open, after everyone closes it, and the band says "Changes made here reach Word after everyone closes it."; at once, by keeping the file closed to Word while the page is typed into]
chosen: at the next open, after everyone closes it, and the band says "Changes made here reach Word after everyone closes it."
reason: the PM answered yes to this option on LB-514 (Atlas comment e_6aece9a32a78505607a6cfdd); SharePoint refuses a new file over one that is open, so "at once" would mean locking Word out, which her 2026-11-05 both-at-once answer turned down
door: one-way
decided_by: person: Apoorva Ankit, 2026-11-06; step: pm answer
date: 2026-11-06
answers: [q.legal-document-word-gets-page-changes-after-close]
cases: [legal-document.open-in-editor~kind.legal-document-editor.sharepoint]
changes: [legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later, legal-document.open-in-editor.t.word-gets-it-later]
row_answer: old-for-started
rule_text:
- legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later: **While** somebody has a document open in Word and the shared `editor-file` does not have every word on the page yet, **the system shall** show "Changes made here reach Word after everyone closes it." above the latest version on the request page, and **shall** make the file again from the page at the next Open in Word after everyone has closed it, reading any Word text not read yet first, so nothing typed on either side is lost and nobody thinks Word already has the page's newest words. The file is behind when `editor-file.behind` is set, when Open in Word answers `behind`, or when a save lands on the page during the session.
reference: pm:answers.md "Edits made in the app while someone has it open in Word reach Word at the next open, after everyone closes it"
reference_option: at the next open, after everyone closes it, and the band says "Changes made here reach Word after everyone closes it."
door_tests:
- stored data: yes, the editor file gains `behind` and `rebuildError`, written by Legal Document | SharePoint since PR #407
- people part way: yes, a person already in Word keeps the file they opened and gets the page's edits only at the next open after everyone closes it
- deletes data: yes, the rebuild replaces the shared Word file with one made from the page's live doc, which carries no page layout, headers, footers, fonts or clause numbering, so the Word file loses them; Word's unread text is read first, so no typed words are lost; whether her LB-514 yes covers that loss is asked in q.legal-document-word-rebuild-drops-layout
- sends to real people: yes, the rebuild is a write to another system: it replaces the shared SharePoint file that other people have links to; no email or other message goes to a person
- money: no, nothing is charged
- law or privacy: no, the note names nobody; who has the file open is already shown by the "Editing in Word" line
- permissions: no, the same people may open in Word and type on the page as before
may_change_if: SharePoint lets a file open in Word be replaced or merged live, the PM asks for edits to reach Word at once, or the PM answers q.legal-document-word-rebuild-drops-layout that the file may be made again only once it keeps its layout, headers, footers, fonts and numbering
```

## 3. Why

### 1. Restate the case
Ana has document D1 of request RQ-1 open in Word. Raj, on the legal side, types a sentence on the
request page. Trigger: Raj saves. Result: Ana keeps her file without the sentence, Raj sees the PM's note
above the version, and once Ana is out, Raj's own press of Open in Word rebuilds the file with his
sentence. Row: legal-document.open-in-editor~kind.legal-document-editor.sharepoint.

### 2. Who is hurt, and how many
Each person who has a document open in Word while the page is typed into: unknown, count on the
tenant (editor files with a non-empty `openedBy`). Each legal person who types on the page during such
a session: the same sessions. No requester is touched: the page is typed into by the legal side only.

### 3. What the reference product does
The PM is the reference. pm:answers.md "Edits made in the app while someone has it open in Word reach
Word at the next open, after everyone closes it" — her yes on LB-514, with the band's words "Changes
made here reach Word after everyone closes it." and "so nothing typed in Word is lost".

### 4. What our code does today
Legal Document | SharePoint marks the file behind and makes it again at the next closed-session open:
be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "F('behind', true), F('rebuildError', say)".
The book rule is legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later.

### 5. Options
- At the next open, after everyone closes it, with the band. Word keeps its file; the page says when it catches up.
- At once, by keeping the file closed to Word while the page is typed into. Word would be locked while
  the page is typed into, which the PM's both-at-once answer of 2026-11-05 turned down.

### 6. Cost to people part way through
Ana, already in Word: under the pick she keeps her open file and sees the page's words after everyone
closes it and she opens again. Under "at once" she would be put out of the file while Raj types.
Raj, typing on the page: under the pick he sees the band, so he knows Ana does not have his words yet.

### 7. Data shape and undo
The editor file holds `behind` and `rebuildError` next to its other keys. Dropping the band and the
rebuild later leaves two unused keys and no lost words. Word's unread text is read before each
rebuild, so no typed words are lost. But the rebuild writes over the shared Word file with one made
from the live doc, which has no page layout, headers, footers, fonts or clause numbering
(hp.rebuild-drops-layout-and-tracked-changes). Those are lost from the Word file at each rebuild and
cannot be got back from the page, so the rebuild is a data loss and a write to another system. The PM's
yes named the words, not the layout; q.legal-document-word-rebuild-drops-layout asks her whether it
covers that loss. One-way, also because it changes what people already in Word get.

### 8. Law and privacy
GDPR: the editor file is already personal (it names who has the file open); `behind` and
`rebuildError` add no person. CAN-SPAM, Gmail and Yahoo: n/a: no message is sent.

### 9. Pick and why
The PM's option, because she answered it. Pre-mortem: it is 3 months later and people say Word "lost"
their page edits. Most likely cause: a session never closes (hp.close-is-an-idle-guess), so the
next open never makes the file again. Guard: the timer and session close slice
(slice.word-sync-timer-and-session-close) owns that. A second likely cause: a rebuild wipes a
counterparty paper's headers, footers and clause numbering from the shared Word file, and legal sends
that file out. Guard: this decision holds only for what the PM said (when the page's words reach Word);
whether the rebuild may drop the layout is her open question q.legal-document-word-rebuild-drops-layout,
and slice.legal-document-sharepoint-open is where keeping the layout is built.

### 10. Proof that it works
Given RQ-1's document D1 is open in Word by Ana alone, Ana has typed sentence S in Word, and Raj (legal) is on D1's latest version on the request page, not locked
When Raj saves sentence T on the page
Then the page shows "Changes made here reach Word after everyone closes it." and Ana's open Word file does not have T
When Ana closes Word, D1's session is closed (`editorFile.reclaimedAt` stamped later than `openedAt`), SharePoint has released the file, and Raj then presses Open in Word
Then the Word file holds S and T, no version is added to D1, and the note is gone
