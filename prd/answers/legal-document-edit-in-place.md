---
id: book.answer-legal-document-edit-in-place
kind: generated
title: What happens when someone does this: Type into a request's document on the request page
status: generated
---

# What happens when: Type into a request's document on the request page

Action `legal-document.edit-in-place`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/edit-in-place.md](../part-4-requests/legal-document/edit-in-place.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the newest version's paragraphs and headings, typed into where they stand in the Word file's own look, with a small toolbar over selected words and a quiet Saving… / Saved in the corner, then Saving… and Saved" on Request page (the document pane, in place of the version's preview, for a lawyer or a legal admin on the newest version of a document with a live doc that is not locked, not a comparison and not open in Word); "Someone else changed a paragraph you were editing., with Use theirs and Keep mine" on Request page (the line above the live doc, when a save is refused because someone else changed the same paragraph first).
- **Where the code starts it:** `screen.request-page.live-doc`.
- **Its own rules:** 11 (8 decided, 3 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → keep; legal-document.l.artifact → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer or a legal admin types into the newest version of a request's document, in the document
pane of the request page, where its words stand. There is no Edit, Save or Cancel button. A moment
after the typing stops, each changed paragraph is written to the document's live doc (the platform
doc `legal_document.artifactId` names) through `Legal Document | Doc API`. Typing makes no version:
an upload or Word does (legal-document.add, legal-document.reclaim-as-version); Save as Version was removed (dec.2026-11-03.save-as-version-is-removed). Each save that writes words also records who
edited last on the document, and editing adds one line to the request's Activity per person per
document per 10 minutes, through `Legal Document | Record Edit`. Words a save can never take (over
4 MB, or the document was deleted) are lost, and the page says so.

(from [part-4-requests/legal-document/edit-in-place.md](../part-4-requests/legal-document/edit-in-place.md))

## 2. Rules it follows

#### legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place · The newest version is typed into where it stands
**When** a person who may edit opens the newest version of a document that has a live doc, **the system shall** show that live doc's paragraphs and headings, read from its outline, as editable in place, with no Edit, Save or Cancel button.
- Status: decided.
- Example legal-document.edit-in-place.x.a-lawyer-fixes-a-word: Given RQ-1750's Northwind NDA has v2, added after 2 Nov, so it has a live doc; Ana has the Legal app role. When Ana opens v2, clicks into the term clause and changes "two years" to "three years". Then the line above the page reads Saving…, then Saved, about a second after she stops; the version menu still ends at v2, and the request's Activity has one new line, "edited Northwind NDA in place", by Ana; read back: Ana reloads the request page and v2 shows "three years", and the document's last editor is Ana.

#### legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops · The words save a moment after the typing stops
**When** the typing stops for 1200 milliseconds, **the system shall** write each paragraph whose words changed to the live doc as one replace, guarded by the revision and the paragraph's hash as they were read, and **shall** show Saving… while it writes and Saved after; words typed while a save runs are sent by the next one.
- Status: decided.
- Example legal-document.edit-in-place.x.a-lawyer-fixes-a-word: Given RQ-1750's Northwind NDA has v2, added after 2 Nov, so it has a live doc; Ana has the Legal app role. When Ana opens v2, clicks into the term clause and changes "two years" to "three years". Then the line above the page reads Saving…, then Saved, about a second after she stops; the version menu still ends at v2, and the request's Activity has one new line, "edited Northwind NDA in place", by Ana; read back: Ana reloads the request page and v2 shows "three years", and the document's last editor is Ana.
- Example legal-document.edit-in-place.x.typing-while-it-saves: Given Ana's change to the term clause is being saved. When Ana keeps typing in the next paragraph before Saved shows. Then nothing she typed is lost; the next paragraph is sent by the following save; read back: after a reload both paragraphs show her words.

#### legal-document.edit-in-place.r.typing-makes-no-version · Typing makes no version
**The system shall** keep what is typed in the live doc: it **shall not** add a version to the document or change its current version. The version, and its Version line, come from an upload or from Word (Save as Version was removed, dec.2026-11-03.save-as-version-is-removed); what a save records is legal-document.edit-in-place.r.each-save-records-its-editor.
- Status: decided.
- Example legal-document.edit-in-place.x.a-lawyer-fixes-a-word: Given RQ-1750's Northwind NDA has v2, added after 2 Nov, so it has a live doc; Ana has the Legal app role. When Ana opens v2, clicks into the term clause and changes "two years" to "three years". Then the line above the page reads Saving…, then Saved, about a second after she stops; the version menu still ends at v2, and the request's Activity has one new line, "edited Northwind NDA in place", by Ana; read back: Ana reloads the request page and v2 shows "three years", and the document's last editor is Ana.

#### legal-document.edit-in-place.r.who-may · Only the legal side types into a document
**The system shall** make the document editable only for a signed-in user whose Legal Brain app role is Legal or Admin, the same test as Open in Word; for anyone else the document stays as it was, read only.
- Status: decided.
- Example legal-document.edit-in-place.x.a-requester-reads-why: Given Priya is on RQ-1750's deal team on the business side, with no Legal or Admin app role. When Priya opens the Northwind NDA on the request page. Then the document shows as before, not editable; one line above it reads "Only the legal team edits this document.".

#### legal-document.edit-in-place.r.a-read-only-document-says-why · A document that cannot be typed into says why
**When** the version on show cannot be typed into, **the system shall** show it as before and **shall** put one line above it that says why, the first that applies of: "Only the legal team edits this document."; "A comparison is not edited. Edit one of the documents it compares."; "This is an older version. Go back to the latest to edit."; "Out for signature or signed, so it is read only."; "Open in Word by <names>. Edit it there, or wait until it comes back."; "This document was added before editing was ready. Upload it again as a new version to edit it here." An older version's line is the one already above it.
- Status: decided.
- Example legal-document.edit-in-place.x.a-requester-reads-why: Given Priya is on RQ-1750's deal team on the business side, with no Legal or Admin app role. When Priya opens the Northwind NDA on the request page. Then the document shows as before, not editable; one line above it reads "Only the legal team edits this document.".
- Example legal-document.edit-in-place.x.a-signed-document-is-read-only: Given the Northwind NDA is signed. When Ana opens its newest version. Then nothing on it is editable; the line above it reads "Out for signature or signed, so it is read only.".

#### legal-document.edit-in-place.r.paragraphs-and-headings-only · The page edits like a word processor; tables and images are shown, not edited
**The system shall** make the whole page one editable surface: every paragraph, heading and list is drawn in the Word file's own look (bold, italics, underline, strikethrough, font sizes, links) and typed into where it stands, and words typed next to formatted words take that formatting on, also after a reload; Enter **shall** start a new paragraph and Backspace at the start of one **shall** join it to the one before; there **shall** be no formatting toolbar: the words take their style only from the words around them (typing next to bold 14px "hello" gives bold 14px words, next to 12px "world" gives 12px words), and nothing **shall** sit over the page; tables and images **shall** be shown and not edited; an emptied paragraph **shall** be removed from the document.
- Status: decided; open: q.legal-document-edit-in-place-what-is-editable.
- Example legal-document.edit-in-place.x.a-table-stays-as-it-is: Given the Northwind NDA's newest version has a fee table under its payment clause. When Ana clicks into the table, then presses Enter at the end of the bold words "Payment terms:" above it and types "Late fees". Then the table cannot be typed into; Enter starts a new paragraph under "Payment terms:", and "Late fees" is bold, as the words it was typed next to; read back: after the page is opened again, the new paragraph is there, bold, between "Payment terms:" and the table.

#### legal-document.edit-in-place.r.a-clash-asks-whose-words-stay · Two people changing one paragraph are asked whose words stay
**When** a save is refused because someone else changed the same paragraph first, **the system shall** keep this person's words on the page, mark the paragraph, and offer Use theirs (drop this person's words in it and show the live doc as it is now) or Keep mine (write this person's words over theirs).
- Status: unknown; open: q.legal-document-edit-in-place-clash.
- Example legal-document.edit-in-place.x.two-lawyers-change-one-paragraph: Given Ana and Roger both have the Northwind NDA's newest version open; Roger changes the term clause to "eighteen months", and it saves. When Ana, who read the clause before Roger's save, changes it to "three years". Then Ana's save of that paragraph is refused, and her words stay on her page, marked; the line above reads "Someone else changed a paragraph you were editing."; Use theirs shows "eighteen months"; Keep mine writes "three years" over it; read back: after Keep mine, Roger's next reload shows "three years".

#### legal-document.edit-in-place.r.a-failed-read-or-save-says-why · A document that cannot be read or saved says why, and keeps the words
**When** the live doc cannot be read, **the system shall** say "The document could not be opened for editing:" with the reason and a Try again; **when** a save fails or is refused for another reason, it **shall** say "Not saved:" with the reason and a Try again, and keep what was typed on the page.
- Status: unknown; open: q.legal-document-edit-in-place-clash.
- Example legal-document.edit-in-place.x.the-service-does-not-answer: Given Ana has typed into the term clause. When the save's call to Legal Document | Doc API fails. Then the line above reads "Not saved:" with the reason, and a Try again; her words stay on the page.

#### legal-document.edit-in-place.r.each-save-records-its-editor · Each save records its editor; editing adds one Activity line per burst
**When** a save writes words to the live doc, **the system shall** set the document's last editor (`lastEdited`: the editor's platform user id and name, the moment, and the live doc's revision) and **shall** write one line on the request's Activity, "edited <title> in place", pointing at the document's current version, unless that person already has such a line on that document from the last 10 minutes.
- Status: decided.
- Example legal-document.edit-in-place.x.a-lawyer-fixes-a-word: Given RQ-1750's Northwind NDA has v2, added after 2 Nov, so it has a live doc; Ana has the Legal app role. When Ana opens v2, clicks into the term clause and changes "two years" to "three years". Then the line above the page reads Saving…, then Saved, about a second after she stops; the version menu still ends at v2, and the request's Activity has one new line, "edited Northwind NDA in place", by Ana; read back: Ana reloads the request page and v2 shows "three years", and the document's last editor is Ana.
- Example legal-document.edit-in-place.x.typing-for-twenty-minutes: Given Ana starts editing the Northwind NDA at 10:00 and keeps typing until 10:20, so it saves many times. When each of those saves writes her words. Then the document's last editor is Ana, at the moment of her last save; the request's Activity gains one "edited Northwind NDA in place" line by Ana for 10:00 to 10:10 and one more after 10:10, not one per save; read back: the Activity tab shows those lines, and no other person's edit line is merged with hers.

#### legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost · Words a save can never take are lost, and the page says so
**If** a save is refused because the document is over the 4 MB limit, or because the document was deleted while it was being edited, **then the system shall** stop taking typing on the page and say, with no Try again, "The document is over the 4 MB limit, so the words typed since the last save could not be saved and are lost." or "This document was deleted while you were editing, so the words typed since the last save are lost."; the words typed since the last save are not kept.
- Status: decided.
- Example legal-document.edit-in-place.x.deleted-while-editing: Given Ana is typing into the Northwind NDA, and Roger deletes the document from the Documents tab. When Ana's next save runs. Then the page stops taking typing and says "This document was deleted while you were editing, so the words typed since the last save are lost."; there is no Try again; read back: after a reload the document is gone from the request, and Ana's last words are nowhere.

#### legal-document.edit-in-place.r.read-only-while-open-in-word · While it is open in Word, the document is read only here
**While** someone has the document open in Word, **the system shall** keep it read only on the request page, with the line "Open in Word by <names>. Edit it there, or wait until it comes back."
- Status: unknown; open: q.legal-document-edit-in-place-while-in-word.
- Example legal-document.edit-in-place.x.open-in-word-elsewhere: Given Roger has the Northwind NDA open in Word. When Ana opens it on the request page. Then it is read only, under the line "Open in Word by Roger. Edit it there, or wait until it comes back."; read back: once Roger's Word copy comes back as a version, Ana reloads the request page and can type into it.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The request keeps its thread and gains at most one "edited <title> in place" line per person per document per 10 minutes.
  - Rule [legal-document.edit-in-place.r.each-save-records-its-editor](../part-4-requests/legal-document/edit-in-place.md) · Each save records its editor; editing adds one Activity line per burst (its words are above).
- **legal-document.l.artifact** (legal-document → n/a: the platform's own stored doc record, which is the `e-artifact-detail` not-written row on the features page): **keep**. The platform doc the document names keeps its id and gains the typed words, at a higher revision; on the document row only the last editor changes.
  - Rule [legal-document.edit-in-place.r.typing-makes-no-version](../part-4-requests/legal-document/edit-in-place.md) · Typing makes no version (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Event (kind.legal-activity-ev.event). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Event (kind.legal-activity-ev.event); see [kind.legal-activity-ev.event](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [legal-document.edit-in-place.x.the-service-does-not-answer](../part-4-requests/legal-document/edit-in-place.md). Given Ana has typed into the term clause. When the save's call to Legal Document | Doc API fails. Then the line above reads "Not saved:" with the reason, and a Try again; her words stay on the page.
- **changed-while-open**: [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay](../part-4-requests/legal-document/edit-in-place.md) · Two people changing one paragraph are asked whose words stay (unknown; open: q.legal-document-edit-in-place-clash).
- **copy**: n/a, typing copies nothing; the live doc keeps its id.
- **deleted-link**: [legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost](../part-4-requests/legal-document/edit-in-place.md) · Words a save can never take are lost, and the page says so (decided).
- **empty-input**: [legal-document.edit-in-place.r.paragraphs-and-headings-only](../part-4-requests/legal-document/edit-in-place.md) · The page edits like a word processor; tables and images are shown, not edited (decided; open: q.legal-document-edit-in-place-what-is-editable).
- **input-while-busy**: [legal-document.edit-in-place.x.typing-while-it-saves](../part-4-requests/legal-document/edit-in-place.md). Given Ana's change to the term clause is being saved. When Ana keeps typing in the next paragraph before Saved shows. Then nothing she typed is lost; the next paragraph is sent by the following save; read back: after a reload both paragraphs show her words.
- **outside**: [legal-document.edit-in-place.x.a-signed-document-is-read-only](../part-4-requests/legal-document/edit-in-place.md). Given the Northwind NDA is signed. When Ana opens its newest version. Then nothing on it is editable; the line above it reads "Out for signature or signed, so it is read only.".
- **same-time**: [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay](../part-4-requests/legal-document/edit-in-place.md) · Two people changing one paragraph are asked whose words stay (unknown; open: q.legal-document-edit-in-place-clash).
- **time**: [legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops](../part-4-requests/legal-document/edit-in-place.md) · The words save a moment after the typing stops (decided).
- **too-many**: [legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost](../part-4-requests/legal-document/edit-in-place.md) · Words a save can never take are lost, and the page says so (decided).
- **who-may**: [legal-document.edit-in-place.r.who-may](../part-4-requests/legal-document/edit-in-place.md) · Only the legal side types into a document (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-document-edit-failed-save](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): What happens to unsaved text when a save fails because the document is over the 4 MB limit, or was deleted while someone was editing? Is the text kept, offered for copying, or lost? If no answer: wait.
- [q.legal-document-edit-history](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): What history does an in-place save leave? Does each save add a line to the Activity tab, and is the last editor recorded on every save or only when a version is recorded? If no answer: wait.
- [q.legal-document-edit-saving](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): When someone types into the newest version of a request's document on the request page, when do the words reach the stored document, and how does it become a version? If no answer: wait.
- [q.legal-document-edit-who-may](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): Who may type into a request's document in place, and save it as a version? If no answer: wait.
- [q.legal-document-edit-who-may-team](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): Who may edit a document inline? The artifact suggests the legal team and admin. If no answer: wait.
- [q.legal-document-edit-in-place-clash](../part-4-requests/legal-document/edit-in-place.md) (two-way door, open): When two people change the same paragraph, the service refuses the second save. What should the second person see, and what when a save fails for any other reason? If no answer: keep their words on the page, mark the paragraph, and offer Use theirs or Keep mine, while any other failure says Not saved with the reason and a Try again.
- [q.legal-document-edit-in-place-what-is-editable](../part-4-requests/legal-document/edit-in-place.md) (two-way door, answered): Typing in place works on the live doc's blocks. Which blocks may be typed into, and what happens to a paragraph's bold or links once it is changed (a changed paragraph is written back as plain words), or to a paragraph that is emptied? If no answer: paragraphs and headings only, as plain words, where a changed paragraph loses its own bold and links, Enter does not split one, an emptied paragraph is written empty, and tables are changed in Word.
- [q.legal-document-edit-in-place-while-in-word](../part-4-requests/legal-document/edit-in-place.md) (two-way door, open): While someone has the document open in Word, should it also be typed into on the request page, so both work at once? If no answer: no: read only on the request page while it is open in Word, as the reference does.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
