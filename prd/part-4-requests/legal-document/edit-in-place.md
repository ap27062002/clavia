---
id: legal-document.edit-in-place
kind: action
thing: legal-document
verb: domain
title: Type into a request's document on the request page
feature: feat.intake-documents.scope.edit-in-place
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.live-doc]
started_by: []
touches: [legal-document.l.artifact, legal-activity.l.request]
writes_fields: [legal-document.f.last-edited]
writes_history: [kind.legal-activity-ev.event]
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Type into a request's document on the request page

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-edit-in-place.md](../../answers/legal-document-edit-in-place.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A lawyer or a legal admin types into the newest version of a request's document, in the document
pane of the request page, where its words stand. There is no Edit, Save or Cancel button. A moment
after the typing stops, each changed paragraph is written to the document's live doc (the platform
doc `legal_document.artifactId` names) through `Legal Document | Doc API`. Typing makes no version:
an upload or Word does (legal-document.add, legal-document.reclaim-as-version); Save as Version was removed (dec.2026-11-03.save-as-version-is-removed). Each save that writes words also records who
edited last on the document, and editing adds one line to the request's Activity per person per
document per 10 minutes, through `Legal Document | Record Edit`. Words a save can never take (over
4 MB, or the document was deleted) are lost, and the page says so.

## 2. Rules

#### legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place · The newest version is typed into where it stands
**When** a person who may edit opens the newest version of a document that has a live doc, **the system shall** show that live doc's paragraphs and headings, read from its outline, as editable in place, with no Edit, Save or Cancel button.

```rule
id: legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place
ears: event
uses: [legal-document.f.artifact-id]
cases: [who-may]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-03.a-document-is-typed-into-in-place
questions: []
examples: [legal-document.edit-in-place.x.a-lawyer-fixes-a-word]
proofs: []
sources:
  - pm:answers.md "the document is typed into directly, as in the reference, with no Edit, Save or Cancel button"
  - pm:request-2026-11-03-edit-in-place.md "this is done directly no such options present"
  - fe:clavia/intake/LiveDocEditor.tsx "const outline = readOutline(await callDoc({ method: 'GET', path: `/api/doc/${artifactId}/outline` }))"
```

#### legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops · The words save a moment after the typing stops
**When** the typing stops for 1200 milliseconds, **the system shall** write each paragraph whose words changed to the live doc as one replace, guarded by the revision and the paragraph's hash as they were read, and **shall** show Saving… while it writes and Saved after; words typed while a save runs are sent by the next one.

```rule
id: legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops
ears: event
uses: [legal-document.f.artifact-id]
cases: [time, input-while-busy]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-03.a-document-is-typed-into-in-place
questions: []
examples: [legal-document.edit-in-place.x.a-lawyer-fixes-a-word, legal-document.edit-in-place.x.typing-while-it-saves]
proofs: []
sources:
  - pm:answers.md "typing saves to the live document after a short pause, with a Saving or Saved line"
  - fe:clavia/intake/LiveDocEditor.tsx "const SAVE_AFTER_MS = 1200"
  - fe:data/liveDocMd.ts "ifRev: revision, ifHash: b.hash"
```

#### legal-document.edit-in-place.r.typing-makes-no-version · Typing makes no version
**The system shall** keep what is typed in the live doc: it **shall not** add a version to the document or change its current version. The version, and its Version line, come from an upload or from Word (Save as Version was removed, dec.2026-11-03.save-as-version-is-removed); what a save records is legal-document.edit-in-place.r.each-save-records-its-editor.

```rule
id: legal-document.edit-in-place.r.typing-makes-no-version
ears: ubiquitous
uses: [legal-document.f.versions, legal-document.f.current-version]
cases: []
states: []
status: decided
decision: dec.2026-11-03.a-document-is-typed-into-in-place
questions: []
examples: [legal-document.edit-in-place.x.a-lawyer-fixes-a-word]
proofs: []
sources:
  - pm:answers.md "Save as Version in the version menu freezes it as the next version"
  - pm:answers.md "Does each save add a line to the activity tab (yes)"
  - fe:clavia/intake/LiveDocEditor.tsx "status.k === 'saving' ? 'Saving…' : status.k === 'saved' ? 'Saved' : ''"
```

#### legal-document.edit-in-place.r.who-may · Only the legal side types into a document
**The system shall** make the document editable only for a signed-in user whose Legal Brain app role is Legal or Admin, the same test as Open in Word; for anyone else the document stays as it was, read only.

```rule
id: legal-document.edit-in-place.r.who-may
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-03.only-legal-types-into-a-document
questions: []
examples: [legal-document.edit-in-place.x.a-requester-reads-why]
proofs: []
sources:
  - pm:answers.md "legal side only: the assignee, the request owner and the legal deal team edit"
  - pm:answers.md "The artifact suggests the legal team and admin"
  - fe:data/liveDoc.ts "if (!g.legal) return 'Only the legal team edits this document.'"
```

#### legal-document.edit-in-place.r.a-read-only-document-says-why · A document that cannot be typed into says why
**When** the version on show cannot be typed into, **the system shall** show it as before and **shall** put one line above it that says why, the first that applies of: "Only the legal team edits this document."; "A comparison is not edited. Edit one of the documents it compares."; "This is an older version. Go back to the latest to edit."; "Out for signature or signed, so it is read only."; "Open in Word by <names>. Edit it there, or wait until it comes back."; "This document was added before editing was ready. Upload it again as a new version to edit it here." An older version's line is the one already above it.

```rule
id: legal-document.edit-in-place.r.a-read-only-document-says-why
ears: event
uses: [legal-document.f.locked, legal-document.f.artifact-id, legal-document.f.editor-file]
cases: [outside, who-may]
states: [legal-document.s.out-for-signature, legal-document.s.signed]
status: decided
decision: dec.2026-11-03.only-legal-types-into-a-document
questions: []
examples: [legal-document.edit-in-place.x.a-requester-reads-why, legal-document.edit-in-place.x.a-signed-document-is-read-only]
proofs: []
sources:
  - pm:answers.md "requesters and the business side see it read only, with a line that says why"
  - fe:data/liveDoc.ts "if (g.locked) return 'Out for signature or signed, so it is read only.'"
```

#### legal-document.edit-in-place.r.paragraphs-and-headings-only · The page edits like a word processor; tables and images are shown, not edited
**The system shall** make the whole page one editable surface: every paragraph, heading and list is drawn in the Word file's own look (bold, italics, underline, strikethrough, font sizes, links) and typed into where it stands, and words typed next to formatted words take that formatting on, also after a reload; Enter **shall** start a new paragraph and Backspace at the start of one **shall** join it to the one before; there **shall** be no formatting toolbar: the words take their style only from the words around them (typing next to bold 14px "hello" gives bold 14px words, next to 12px "world" gives 12px words), and nothing **shall** sit over the page; tables and images **shall** be shown and not edited; an emptied paragraph **shall** be removed from the document.

```rule
id: legal-document.edit-in-place.r.paragraphs-and-headings-only
ears: ubiquitous
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-03.a-document-is-typed-into-in-place
questions: [q.legal-document-edit-in-place-what-is-editable]
examples: [legal-document.edit-in-place.x.a-table-stays-as-it-is]
proofs: []
sources:
  - pm:answers.md "it should behave like a doc editor with all the functionalities"
  - pm:answers.md "images are not important"
  - pm:answers.md "surrounding font styles bleeding inside the inline edit"
  - fe:data/liveDocMd.ts "Tables are not edited here yet."
```

#### legal-document.edit-in-place.r.a-clash-asks-whose-words-stay · Two people changing one paragraph are asked whose words stay
**When** a save is refused because someone else changed the same paragraph first, **the system shall** keep this person's words on the page, mark the paragraph, and offer Use theirs (drop this person's words in it and show the live doc as it is now) or Keep mine (write this person's words over theirs).

```rule
id: legal-document.edit-in-place.r.a-clash-asks-whose-words-stay
ears: event
uses: [legal-document.f.artifact-id]
cases: [same-time, changed-while-open]
states: [legal-document.s.live]
status: unknown
decision: none
questions: [q.legal-document-edit-in-place-clash]
examples: [legal-document.edit-in-place.x.two-lawyers-change-one-paragraph]
proofs: []
sources:
  - fe:data/liveDoc.ts "export const isConflict = (reason: string) => /guard|mismatch|stale|conflict|revision/i.test(reason)"
  - fe:clavia/intake/LiveDocEditor.tsx "Use theirs"
  - fe:clavia/intake/LiveDocEditor.tsx "Keep mine"
```

#### legal-document.edit-in-place.r.a-failed-read-or-save-says-why · A document that cannot be read or saved says why, and keeps the words
**When** the live doc cannot be read, **the system shall** say "The document could not be opened for editing:" with the reason and a Try again; **when** a save fails or is refused for another reason, it **shall** say "Not saved:" with the reason and a Try again, and keep what was typed on the page.

```rule
id: legal-document.edit-in-place.r.a-failed-read-or-save-says-why
ears: event
uses: [legal-document.f.artifact-id]
cases: [call-fails, deleted-link]
states: []
status: unknown
decision: none
questions: [q.legal-document-edit-in-place-clash]
examples: [legal-document.edit-in-place.x.the-service-does-not-answer]
proofs: []
sources:
  - fe:clavia/intake/LiveDocEditor.tsx "The document could not be opened for editing:"
  - fe:clavia/intake/LiveDocEditor.tsx "Not saved:"
```

#### legal-document.edit-in-place.r.each-save-records-its-editor · Each save records its editor; editing adds one Activity line per burst
**When** a save writes words to the live doc, **the system shall** set the document's last editor (`lastEdited`: the editor's platform user id and name, the moment, and the live doc's revision) and **shall** write one line on the request's Activity, "edited <title> in place", pointing at the document's current version, unless that person already has such a line on that document from the last 10 minutes.

```rule
id: legal-document.edit-in-place.r.each-save-records-its-editor
ears: event
uses: [legal-document.f.last-edited]
cases: [time]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-03.each-edit-records-its-editor
questions: []
examples: [legal-document.edit-in-place.x.a-lawyer-fixes-a-word, legal-document.edit-in-place.x.typing-for-twenty-minutes]
proofs: []
sources:
  - pm:answers.md "Does each save add a line to the activity tab (yes)"
  - pm:answers.md "one per editing burst: one Activity line per person per document per 10 minutes of editing"
  - be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json "edited ' + (str(i.title) ?: 'the document') + ' in place'"
  - be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json "600000"
```

#### legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost · Words a save can never take are lost, and the page says so
**If** a save is refused because the document is over the 4 MB limit, or because the document was deleted while it was being edited, **then the system shall** stop taking typing on the page and say, with no Try again, "The document is over the 4 MB limit, so the words typed since the last save could not be saved and are lost." or "This document was deleted while you were editing, so the words typed since the last save are lost."; the words typed since the last save are not kept.

```rule
id: legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost
ears: unwanted
uses: [legal-document.f.artifact-id, legal-document.f.removed]
cases: [deleted-link, too-many]
states: [legal-document.s.removed]
status: decided
decision: dec.2026-11-03.words-a-save-cannot-take-are-lost
questions: []
examples: [legal-document.edit-in-place.x.deleted-while-editing]
proofs: []
sources:
  - pm:answers.md "Is the text kept, offered for copying, or lost? >>> lost"
  - fe:clavia/intake/LiveDocEditor.tsx "This document was deleted while you were editing, so the words typed since the last save are lost."
  - fe:clavia/intake/LiveDocEditor.tsx "The document is over the 4 MB limit, so the words typed since the last save could not be saved and are lost."
```

#### legal-document.edit-in-place.r.read-only-while-open-in-word · While it is open in Word, the document is read only here
**While** someone has the document open in Word, **the system shall** keep it read only on the request page, with the line "Open in Word by <names>. Edit it there, or wait until it comes back."

```rule
id: legal-document.edit-in-place.r.read-only-while-open-in-word
ears: state
uses: [legal-document.f.editor-file]
cases: [same-time]
states: [legal-document.s.live]
status: unknown
decision: none
questions: [q.legal-document-edit-in-place-while-in-word]
examples: [legal-document.edit-in-place.x.open-in-word-elsewhere]
proofs: []
sources:
  - fe:data/liveDoc.ts "Edit it there, or wait until it comes back."
```

## 3. Examples

```example
id: legal-document.edit-in-place.x.a-lawyer-fixes-a-word
rules: [legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place, legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops, legal-document.edit-in-place.r.typing-makes-no-version, legal-document.edit-in-place.r.each-save-records-its-editor]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA has v2, added after 2 Nov, so it has a live doc
  - Ana has the Legal app role
when: Ana opens v2, clicks into the term clause and changes "two years" to "three years"
then:
  - the line above the page reads Saving…, then Saved, about a second after she stops
  - the version menu still ends at v2, and the request's Activity has one new line, "edited Northwind NDA in place", by Ana
  - read back: Ana reloads the request page and v2 shows "three years", and the document's last editor is Ana
proof: none
```

```example
id: legal-document.edit-in-place.x.typing-while-it-saves
rules: [legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops]
case: input-while-busy
states: [legal-document.s.live]
given:
  - Ana's change to the term clause is being saved
when: Ana keeps typing in the next paragraph before Saved shows
then:
  - nothing she typed is lost; the next paragraph is sent by the following save
  - read back: after a reload both paragraphs show her words
proof: none
```

```example
id: legal-document.edit-in-place.x.a-requester-reads-why
rules: [legal-document.edit-in-place.r.who-may, legal-document.edit-in-place.r.a-read-only-document-says-why]
case: who-may
states: []
given:
  - Priya is on RQ-1750's deal team on the business side, with no Legal or Admin app role
when: Priya opens the Northwind NDA on the request page
then:
  - the document shows as before, not editable
  - one line above it reads "Only the legal team edits this document."
proof: none
```

```example
id: legal-document.edit-in-place.x.a-signed-document-is-read-only
rules: [legal-document.edit-in-place.r.a-read-only-document-says-why]
case: outside
states: [legal-document.s.signed]
given:
  - the Northwind NDA is signed
when: Ana opens its newest version
then:
  - nothing on it is editable
  - the line above it reads "Out for signature or signed, so it is read only."
proof: none
```

```example
id: legal-document.edit-in-place.x.a-table-stays-as-it-is
rules: [legal-document.edit-in-place.r.paragraphs-and-headings-only]
case: empty-input
states: []
given:
  - the Northwind NDA's newest version has a fee table under its payment clause
when: Ana clicks into the table, then presses Enter at the end of the bold words "Payment terms:" above it and types "Late fees"
then:
  - the table cannot be typed into
  - Enter starts a new paragraph under "Payment terms:", and "Late fees" is bold, as the words it was typed next to
  - read back: after the page is opened again, the new paragraph is there, bold, between "Payment terms:" and the table
proof: none
```

```example
id: legal-document.edit-in-place.x.two-lawyers-change-one-paragraph
rules: [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay]
case: same-time
states: [legal-document.s.live]
given:
  - Ana and Roger both have the Northwind NDA's newest version open
  - Roger changes the term clause to "eighteen months", and it saves
when: Ana, who read the clause before Roger's save, changes it to "three years"
then:
  - Ana's save of that paragraph is refused, and her words stay on her page, marked
  - the line above reads "Someone else changed a paragraph you were editing."
  - Use theirs shows "eighteen months"; Keep mine writes "three years" over it
  - read back: after Keep mine, Roger's next reload shows "three years"
proof: none
```

```example
id: legal-document.edit-in-place.x.the-service-does-not-answer
rules: [legal-document.edit-in-place.r.a-failed-read-or-save-says-why]
case: call-fails
states: []
given:
  - Ana has typed into the term clause
when: the save's call to Legal Document | Doc API fails
then:
  - the line above reads "Not saved:" with the reason, and a Try again
  - her words stay on the page
proof: none
```

```example
id: legal-document.edit-in-place.x.typing-for-twenty-minutes
rules: [legal-document.edit-in-place.r.each-save-records-its-editor]
case: time
states: [legal-document.s.live]
given:
  - Ana starts editing the Northwind NDA at 10:00 and keeps typing until 10:20, so it saves many times
when: each of those saves writes her words
then:
  - the document's last editor is Ana, at the moment of her last save
  - the request's Activity gains one "edited Northwind NDA in place" line by Ana for 10:00 to 10:10 and one more after 10:10, not one per save
  - read back: the Activity tab shows those lines, and no other person's edit line is merged with hers
proof: none
```

```example
id: legal-document.edit-in-place.x.deleted-while-editing
rules: [legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost]
case: deleted-link
states: [legal-document.s.removed]
given:
  - Ana is typing into the Northwind NDA, and Roger deletes the document from the Documents tab
when: Ana's next save runs
then:
  - the page stops taking typing and says "This document was deleted while you were editing, so the words typed since the last save are lost."
  - there is no Try again
  - read back: after a reload the document is gone from the request, and Ana's last words are nowhere
proof: none
```

```example
id: legal-document.edit-in-place.x.open-in-word-elsewhere
rules: [legal-document.edit-in-place.r.read-only-while-open-in-word]
case: same-time
states: [legal-document.s.live]
given:
  - Roger has the Northwind NDA open in Word
when: Ana opens it on the request page
then:
  - it is read only, under the line "Open in Word by Roger. Edit it there, or wait until it comes back."
  - read back: once Roger's Word copy comes back as a version, Ana reloads the request page and can type into it
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.edit-in-place~legal-document.l.artifact | legal-document.l.artifact | keep | the platform doc the document names keeps its id and gains the typed words, at a higher revision; on the document row only the last editor changes | legal-document.edit-in-place.r.typing-makes-no-version | decided | see legal-document.edit-in-place.r.typing-makes-no-version |
| legal-document.edit-in-place~legal-activity.l.request | legal-activity.l.request | keep | the request keeps its thread and gains at most one "edited <title> in place" line per person per document per 10 minutes | legal-document.edit-in-place.r.each-save-records-its-editor | decided | see legal-document.edit-in-place.r.each-save-records-its-editor |

## 5. People part way through
None: typing puts nobody into a wait and takes nobody out of one. A document out for signature is
read only (legal-document.edit-in-place.r.a-read-only-document-says-why), so its signers are never
sent words that changed under them.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.edit-in-place.k.same-time | same-time | legal-document.edit-in-place.r.a-clash-asks-whose-words-stay |
| legal-document.edit-in-place.k.copy | copy | n/a: typing copies nothing; the live doc keeps its id |
| legal-document.edit-in-place.k.outside | outside | legal-document.edit-in-place.x.a-signed-document-is-read-only |
| legal-document.edit-in-place.k.who-may | who-may | legal-document.edit-in-place.r.who-may |
| legal-document.edit-in-place.k.time | time | legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops |
| legal-document.edit-in-place.k.empty-input | empty-input | legal-document.edit-in-place.r.paragraphs-and-headings-only |
| legal-document.edit-in-place.k.deleted-link | deleted-link | legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost |
| legal-document.edit-in-place.k.too-many | too-many | legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost |
| legal-document.edit-in-place.k.call-fails | call-fails | legal-document.edit-in-place.x.the-service-does-not-answer |
| legal-document.edit-in-place.k.changed-while-open | changed-while-open | legal-document.edit-in-place.r.a-clash-asks-whose-words-stay |
| legal-document.edit-in-place.k.input-while-busy | input-while-busy | legal-document.edit-in-place.x.typing-while-it-saves |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.edit-in-place.t.save-line | screen.request-page.live-doc | Saving… while words are sent and Saved once written, quietly in the page's corner; nothing at rest | the words go to the live doc only; no version is made until Save as Version | legal-document.edit-in-place.r.typing-makes-no-version | yes |
| legal-document.edit-in-place.t.clash | screen.request-page.live-doc-clash | "Someone else changed a paragraph you were editing. Your words are still on the page." with Use theirs and Keep mine | Keep mine writes over the other person's words; Use theirs drops this person's | legal-document.edit-in-place.r.a-clash-asks-whose-words-stay | yes |
| legal-document.edit-in-place.t.lost | screen.request-page.live-doc | "The document is over the 4 MB limit, so the words typed since the last save could not be saved and are lost." or "This document was deleted while you were editing, so the words typed since the last save are lost." | the page stops taking typing; the words are not kept | legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost | yes |
| legal-document.edit-in-place.t.read-only | screen.request-page.read-only-reason | the reason line, such as "Only the legal team edits this document." | nothing can be typed into the version on show | legal-document.edit-in-place.r.a-read-only-document-says-why | yes |

## 8. Open questions

```question
id: q.legal-document-edit-saving
blocks: [legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops, legal-document.edit-in-place.r.typing-makes-no-version]
ask: When someone types into the newest version of a request's document on the request page, when do the words reach the stored document, and how does it become a version?
options: [autosave and Save as Version: typed into directly, saved a moment after typing stops, and Save as Version freezes it (recommended); autosave only, no version button; a version on leave, made by itself]
recommended: autosave and Save as Version: typed into directly, saved a moment after typing stops, and Save as Version freezes it
default_if_no_answer: wait
door: one-way
who: Vinay Khatri, who owns Intake
status: answered
answer: the first option — pm:answers.md "typing saves to the live document after a short pause, with a Saving or Saved line, and Save as Version in the version menu freezes it as the next version". Carried by dec.2026-11-03.a-document-is-typed-into-in-place
```

```question
id: q.legal-document-edit-who-may
blocks: [legal-document.edit-in-place.k.who-may]
ask: Who may type into a request's document in place, and save it as a version?
options: [legal side only, everyone else reads it with a line that says why (recommended); anyone who can open the request page; the assignee only]
recommended: legal side only, everyone else reads it with a line that says why
default_if_no_answer: wait
door: one-way
who: Vinay Khatri, who owns Intake
status: answered
answer: the first option — pm:answers.md "legal side only: the assignee, the request owner and the legal deal team edit". Carried by dec.2026-11-03.only-legal-types-into-a-document
```

```question
id: q.legal-document-edit-in-place-what-is-editable
blocks: [legal-document.edit-in-place.r.paragraphs-and-headings-only, legal-document.edit-in-place.k.empty-input]
ask: Typing in place works on the live doc's blocks. Which blocks may be typed into, and what happens to a paragraph's bold or links once it is changed (a changed paragraph is written back as plain words), or to a paragraph that is emptied?
options: [paragraphs and headings only, as plain words, where a changed paragraph loses its own bold and links, Enter does not split one, an emptied paragraph is written empty, and tables are changed in Word (recommended); paragraphs, headings and tables, as plain words; keep bold and links by editing the paragraph's markdown]
recommended: paragraphs and headings only, as plain words, where a changed paragraph loses its own bold and links, Enter does not split one, an emptied paragraph is written empty, and tables are changed in Word
default_if_no_answer: paragraphs and headings only, as plain words, where a changed paragraph loses its own bold and links, Enter does not split one, an emptied paragraph is written empty, and tables are changed in Word
door: two-way
who: the PM, Vinay Khatri
status: answered
answer: none of the listed options — pm:answers.md "it should behave like a doc editor with all the functionalities", and pm:answers.md "images are not important". Carried by dec.2026-11-03.a-document-is-typed-into-in-place
level: main
```

```question
id: q.legal-document-edit-in-place-clash
blocks: [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay, legal-document.edit-in-place.r.a-failed-read-or-save-says-why]
ask: When two people change the same paragraph, the service refuses the second save. What should the second person see, and what when a save fails for any other reason?
options: [keep their words on the page, mark the paragraph, and offer Use theirs or Keep mine, while any other failure says Not saved with the reason and a Try again (recommended); the other person's words replace theirs at once, with a note; refuse and reload, dropping what they typed]
recommended: keep their words on the page, mark the paragraph, and offer Use theirs or Keep mine, while any other failure says Not saved with the reason and a Try again
default_if_no_answer: keep their words on the page, mark the paragraph, and offer Use theirs or Keep mine, while any other failure says Not saved with the reason and a Try again
door: two-way
who: the PM, Vinay Khatri
status: open
level: main
```

```question
id: q.legal-document-edit-in-place-while-in-word
blocks: [legal-document.edit-in-place.r.read-only-while-open-in-word]
ask: While someone has the document open in Word, should it also be typed into on the request page, so both work at once?
options: [no: read only on the request page while it is open in Word, as the reference does (recommended); yes: both at once, and the Word copy coming back is merged with what was typed here]
recommended: no: read only on the request page while it is open in Word, as the reference does
default_if_no_answer: no: read only on the request page while it is open in Word, as the reference does
door: two-way
who: the PM, Vinay Khatri
status: open
level: edge
```

```question
id: q.legal-document-edit-who-may-team
blocks: [legal-document.edit-in-place.r.who-may]
ask: Who may edit a document inline? The artifact suggests the legal team and admin.
options: [the legal team and admin, as the artifact (recommended); anyone who can open the request]
recommended: the legal team and admin, as the artifact
default_if_no_answer: wait
door: one-way
who: the PM, relayed by Vinay Khatri
status: answered
answer: the first option — pm:answers.md "The artifact suggests the legal team and admin". Carried by dec.2026-11-03.only-legal-types-into-a-document
level: main
```

```question
id: q.legal-document-edit-history
blocks: [legal-document.edit-in-place.r.each-save-records-its-editor]
ask: What history does an in-place save leave? Does each save add a line to the Activity tab, and is the last editor recorded on every save or only when a version is recorded?
options: [the last editor on every save, and one Activity line per person per document per 10 minutes of editing (recommended); an Activity line on literally every save; the last editor on every save, and Activity only from Save as Version]
recommended: the last editor on every save, and one Activity line per person per document per 10 minutes of editing
default_if_no_answer: wait
door: one-way
who: the PM, relayed by Vinay Khatri
status: answered
answer: the first option — pm:answers.md "Does each save add a line to the activity tab (yes)", and for "each save" pm:answers.md "one per editing burst: one Activity line per person per document per 10 minutes of editing". Carried by dec.2026-11-03.each-edit-records-its-editor
level: main
```

```question
id: q.legal-document-edit-failed-save
blocks: [legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost]
ask: What happens to unsaved text when a save fails because the document is over the 4 MB limit, or was deleted while someone was editing? Is the text kept, offered for copying, or lost?
options: [lost, and the page says so (recommended); kept on the page to copy; kept in the browser and offered again]
recommended: lost, and the page says so
default_if_no_answer: wait
door: one-way
who: the PM, relayed by Vinay Khatri
status: answered
answer: the first option — pm:answers.md "Is the text kept, offered for copying, or lost? >>> lost". Carried by dec.2026-11-03.words-a-save-cannot-take-are-lost
level: edge
```
