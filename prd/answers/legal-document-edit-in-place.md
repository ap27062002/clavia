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
- **Started from:** "the newest version's paragraphs and headings (once every version is editable, those of the version on show), typed into where they stand in the Word file's own look, with Saving… / Saved in the pane's header" on Request page (the document pane, in place of the version's preview, for a lawyer or a legal admin on the newest version of a document with a live doc that is not locked (open in Word too, since LB-507); a comparison counts like any document since LB-480. Target, no code yet (feat.every-version-editable): on any version that has its own editable doc, older ones too (legal-document.edit-in-place.r.every-version-added-since-is-typed-into)); "Someone else changed a paragraph you were editing., with Use theirs and Keep mine" on Request page (the line above the live doc, when a save is refused because someone else changed the same paragraph first); "the names of the others editing a paragraph" on Request page (beside a paragraph of the live doc, in the page's left margin, while another of the legal side has their cursor in it; none for the reader, and none for a requester); "Undo, Redo, Bold, Italic, Underline, Strikethrough, Highlight, Decrease indent, Increase indent, Align left, Align centre, Align right" on Request page (target, no code yet: a toolbar above the live doc, drawn for a lawyer or a legal admin while the document can be typed into); "Changed in Word by <name>, with Use Word's and Keep this" on Request page (on a paragraph of the live doc that Word and the page both changed (`editorFile.clashes`), drawn for legal only; the paragraph is marked and the line sits above it); "v<n> is waiting for approval from <names>. You edited it. Restart the approval?, with Restart approval and Keep it" on Request page (target, no code yet: a dialog when a person who typed into a version waiting for approval leaves the document).
- **Where the code starts it:** `screen.request-page.live-doc`.
- **Its own rules:** 30 (27 decided, 3 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → keep; legal-document.l.artifact → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A lawyer or a legal admin types into the newest version of a request's document, in the document
pane of the request page, where its words stand. There is no Edit, Save or Cancel button. A moment
after the typing stops, each changed paragraph is written to the document's live doc (the platform
doc `legal_document.artifactId` names) through `Legal Document | Doc API`. Typing makes no version:
an upload alone does (legal-document.add) — a Word session lands on the same version too, since
q.legal-document-a-word-session-makes-no-version; Save as Version was removed (dec.2026-11-03.save-as-version-is-removed). Each save that writes words also records who
edited last on the document, and editing adds one line to the request's Activity per person per
document per 10 minutes, through `Legal Document | Record Edit`. Words a save can never take (over
4 MB, or the document was deleted) are lost, and the page says so.

A toolbar sits over the page (asked for on 2026-11-04): Undo, Redo, Bold, Italic, Underline,
Strikethrough, Highlight, Decrease and Increase indent, Align left, centre and right, then Show
changes and Track changes, and a More menu with Accept all, Reject all and Show clean copy. Track
changes is legal-document.track-changes: on, people's edits are marked in blue; off, typing goes in
plain and people's marks are not drawn. Show changes lists Clavia's changes, and it and the ⋯ menu,
which also settles people's tracked edits, are legal-document.accept-reject-change. Two things are decided and not built yet: words typed into a
version stay on it when an upload replaces the text
(legal-document.edit-in-place.r.typed-text-stays-on-its-version), and leaving a document after
editing a version that waits for approval asks whether to restart the approval
(legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval).

**Every version of a document is editable** (feat.every-version-editable, not built yet). Once it is
built, every version keeps its own editable doc, so an older version is typed into
exactly as the newest is, and what is typed stays on that version
(legal-document.edit-in-place.r.every-version-added-since-is-typed-into) — the versions stored
before included, since the PM's ruling of 2026-11-09 overruled the stored-before carve-out of
dec.2026-11-10.only-new-versions-get-an-editable-copy
(pm:request-2026-11-09-versioning-five-rulings.md "all the version shoud be editable and user can perform actions independently",
q.legal-document-every-version-is-editable-independently); the developers owe the stored versions
their editable docs (f.2026-11-09-old-versions-have-no-editable-doc in `prd-work/findings.md`), and
the "This is an older version. Go back to the latest to edit." line is out of the book with the
carve-out. Typing into a version makes no
version; a new version still comes only from an upload, after the newest
(legal-document.edit-in-place.r.typing-into-an-older-version-makes-no-version). An edit to an approved version, the
newest or an older one, clears its approval
(legal-document.edit-in-place.r.an-edit-clears-the-versions-approval), and an edit to an older version
writes the usual edited line, naming the version
(legal-document.edit-in-place.r.an-older-versions-edit-line-names-it).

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
**The system shall** keep what is typed in the live doc: it **shall not** add a version to the document or change its current version. The version, and its Version line, come from an upload alone (a Word session makes none either, legal-document.reclaim-as-version.r.a-session-close-makes-no-version; Save as Version was removed, dec.2026-11-03.save-as-version-is-removed); what a save records is legal-document.edit-in-place.r.each-save-records-its-editor.
- Status: decided.
- Example legal-document.edit-in-place.x.a-lawyer-fixes-a-word: Given RQ-1750's Northwind NDA has v2, added after 2 Nov, so it has a live doc; Ana has the Legal app role. When Ana opens v2, clicks into the term clause and changes "two years" to "three years". Then the line above the page reads Saving…, then Saved, about a second after she stops; the version menu still ends at v2, and the request's Activity has one new line, "edited Northwind NDA in place", by Ana; read back: Ana reloads the request page and v2 shows "three years", and the document's last editor is Ana.

#### legal-document.edit-in-place.r.who-may · Only the legal side types into a document
**The system shall** make the document editable only for a signed-in user whose Legal Brain app role is Legal or Admin, the same test as Open in Word; for anyone else the document stays as it was, read only.
- Status: decided.
- Example legal-document.edit-in-place.x.a-requester-reads-why: Given Priya is on RQ-1750's deal team on the business side, with no Legal or Admin app role. When Priya opens the Northwind NDA on the request page. Then the document shows as before, not editable; one line above it reads "Only the legal team edits this document.".

#### legal-document.edit-in-place.r.a-read-only-document-says-why · A document that cannot be typed into says why
**When** the version on show cannot be typed into, **the system shall** show it as before and **shall** put one line above it that says why, the first that applies of: "Only the legal team edits this document."; "This is an older version. Go back to the latest to edit." (once every version is editable, only on an older version stored before then, which has no editable doc of its own, dec.2026-11-10.only-new-versions-get-an-editable-copy; until then on every older version); "Out for signature or signed, so it is read only." (on every version while any version of the document is out for signature or signed, legal-document.r.the-signing-lock-covers-every-version); "This document was added before editing was ready. Upload it again as a new version to edit it here." An older version's line is the one already above it.
- Status: decided.
- Example legal-document.edit-in-place.x.a-requester-reads-why: Given Priya is on RQ-1750's deal team on the business side, with no Legal or Admin app role. When Priya opens the Northwind NDA on the request page. Then the document shows as before, not editable; one line above it reads "Only the legal team edits this document.".
- Example legal-document.edit-in-place.x.a-signed-document-is-read-only: Given the Northwind NDA is signed. When Ana opens its newest version. Then nothing on it is editable; the line above it reads "Out for signature or signed, so it is read only.".

#### legal-document.edit-in-place.r.paragraphs-and-headings-only · The page edits like a word processor, with a toolbar over it; tables and images are shown, not edited
**The system shall** make the whole page one editable surface: every paragraph, heading and list is drawn in the Word file's own look (bold, italics, underline, strikethrough, font sizes, links, and alignment and indents as legal-document.edit-in-place.r.the-page-follows-the-files-layout says) and typed into where it stands, and words typed next to formatted words take that formatting on, also after a reload (typing next to bold 14px "hello" gives bold 14px words, next to 12px "world" gives 12px words); Enter **shall** start a new paragraph and Backspace at the start of one **shall** join it to the one before; a toolbar above the page **shall** offer Undo, Redo, Bold, Italic, Underline, Strikethrough, Highlight, Decrease indent, Increase indent, Align left, Align centre and Align right on the words selected, then Show changes and Track changes; tables and images **shall** be shown and not edited; an emptied paragraph **shall** be removed from the document.
- Status: decided; open: q.legal-document-edit-in-place-what-is-editable, q.legal-document-toolbar.
- Example legal-document.edit-in-place.x.a-table-stays-as-it-is: Given the Northwind NDA's newest version has a fee table under its payment clause. When Ana clicks into the table, then presses Enter at the end of the bold words "Payment terms:" above it and types "Late fees". Then the table is drawn as a table, its header row and cells as in the file, never as its markdown `|` marks; the table cannot be typed into; Enter starts a new paragraph under "Payment terms:", and "Late fees" is bold, as the words it was typed next to; read back: after the page is opened again, the new paragraph is there, bold, between "Payment terms:" and the table.
- Example legal-document.edit-in-place.x.a-numbered-clause-keeps-its-number: Given the Northwind NDA's newest version has clause "3. Confidentiality" after clause 2's paragraph of body text. When Ana opens the NDA, then types "mutual " into clause 3. Then the clause reads "3. Confidentiality", as in the file, never "1. Confidentiality"; read back: after the page is opened again, it still reads "3. mutual Confidentiality".

#### legal-document.edit-in-place.r.the-page-follows-the-files-layout · The page follows the Word file's alignment, indents, tables, numbering and tracked changes
**The system shall** draw the newest version closer to its uploaded Word file while it stays editable: each paragraph and heading in the file's alignment (left, centre, right or justified) and indents (left indent, first-line indent and hanging indent), tables as tables, clauses numbered as in the file, and the file's own tracked changes as marks by author; a paragraph **shall** keep its alignment and indents when its words are typed into, and they are saved with it as its font sizes are (a heading keeps neither once changed, as it is saved as a heading). Page layout, headers, footers and fonts **shall** stay out. Alignment, indents and tables are built; clause numbering as in the file and the file's tracked changes are not built yet, because the live doc an upload makes (`Legal Document | Add`) carries neither (f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes).
- Status: decided; open: q.legal-document-the-page-is-closer-to-the-file.
- Example legal-document.edit-in-place.x.a-centred-title-and-a-hanging-clause: Given the Northwind NDA's Word file has its title "MUTUAL NON-DISCLOSURE AGREEMENT" centred; its clause "The Recipient shall keep the Information secret." is justified, indented 0.5 inch, with a hanging first line. When Ana opens the NDA's newest version, then types "strictly " before "secret" in that clause. Then the title is drawn centred, as in the file; the clause is drawn justified, indented 0.5 inch, its first line hung out, as in the file; opening the page saves nothing: an untouched paragraph is never written for its look alone; read back: after the page is opened again, the clause reads "The Recipient shall keep the Information strictly secret." and is still justified and indented, its first line hung out.

#### legal-document.edit-in-place.r.a-clash-asks-whose-words-stay · Two people changing one paragraph are asked whose words stay
**When** a save is refused because someone else changed the same paragraph first, **the system shall** keep this person's words on the page, mark the paragraph, and offer Use theirs (drop this person's words in it and show the live doc as it is now) or Keep mine (write this person's words over theirs).
- Status: decided.
- Example legal-document.edit-in-place.x.two-lawyers-change-one-paragraph: Given Ana and Roger both have the Northwind NDA's newest version open; Roger changes the term clause to "eighteen months", and it saves. When Ana, who read the clause before Roger's save, changes it to "three years". Then Ana's save of that paragraph is refused, and her words stay on her page, marked; the line above reads "Someone else changed a paragraph you were editing."; Use theirs shows "eighteen months"; Keep mine writes "three years" over it; read back: after Keep mine, Roger's next reload shows "three years".

#### legal-document.edit-in-place.r.a-failed-read-or-save-says-why · A document that cannot be read or saved says why, and keeps the words
**When** the live doc cannot be read, **the system shall** say "The document could not be opened for editing:" with the reason and a Try again; **when** a save fails or is refused for another reason, it **shall** say "Not saved:" with the reason and a Try again, and keep what was typed on the page.
- Status: decided.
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

#### legal-document.edit-in-place.r.word-and-the-page-edit-at-once · Open in Word does not lock the page: both edit at once
**While** someone has the document open in Word, **the system shall** keep it editable on the request page too, both at once; **when** the Word copy comes back, it **shall** be merged with what was typed here, a paragraph both sides changed being offered as a clash (legal-document.edit-in-place.r.a-clash-asks-whose-words-stay).
- Status: decided.
- Example legal-document.edit-in-place.x.open-in-word-elsewhere: Given Roger has the Northwind NDA open in Word. When Ana opens it on the request page and fixes the notice period while Roger reworks the term clause in Word. Then Ana types into the page as she would with no Word session open, and her words save as usual; when Roger's Word copy comes back, it is merged with what Ana typed; had both changed one paragraph, Ana would be offered Use theirs or Keep mine on it; Ana's typing saves and the editor stays while Roger's session is open (LB-507), and Roger's term clause reaches her open page within seconds of being merged, with no redraw; read back: the request page, reopened after Roger's copy comes back, shows one document carrying both Ana's notice period and Roger's term clause.

#### legal-document.edit-in-place.r.others-saved-words-reach-the-page · Other people's saved words and Word's merged text reach the open page within seconds
**While** a document is open on the request page and its browser tab is in view, **the system shall** about every 5 seconds take in each paragraph someone else saved since (another person on the page, Clavia, or Word's text merged in) where it stands, without drawing the page again; it **shall not** write over the paragraph the reader's caret is in, nor one they typed into and have not saved: those keep the reader's words, and their save then meets the clash of legal-document.edit-in-place.r.a-clash-asks-whose-words-stay. When the service cannot say which paragraphs moved, the page **shall** be read again whole, keeping the caret, once nothing typed is unsaved.
- Status: decided.
- Example legal-document.edit-in-place.x.roger-sees-anas-clause-arrive: Given Ana and Roger both have the Northwind NDA's newest version open on the request page; Roger's caret is in the notices clause, where he is typing. When Ana changes the term clause to "three years", and it saves. Then within about 5 seconds Roger's page shows "three years" in the term clause, and his caret and his words in the notices clause are untouched; had Ana changed the notices clause instead, Roger's words there would stay, and his save would offer Use theirs or Keep mine; read back: Roger reloads the page, and the term clause reads "three years".

#### legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it · A paragraph Word and the page both changed is settled on that paragraph
**When** Word's text is merged into a document and a paragraph was changed both in Word and on the page, **the system shall** keep the page's words and show, on that paragraph, "Changed in Word by <name>" with Use Word's (Word's words go on the paragraph, or it is taken out when Word took it out) and Keep this (the page's words stay); the choice is saved through `Legal Document | Word Clash`, and the line goes once it is made. Only the legal side sees the line and may choose.
- Status: decided.
- Example legal-document.edit-in-place.x.word-and-ana-change-the-term-clause: Given Roger has the Northwind NDA open in Word and changes the term clause to "eighteen months"; Ana changes the same clause to "three years" on the request page, and it saves. When Roger's Word text is merged. Then the term clause keeps "three years", and shows "Changed in Word by Roger" with Use Word's and Keep this; Use Word's puts "eighteen months" on the clause; Keep this leaves "three years"; either way the line goes; read back: after a reload the line is gone and the clause reads what Ana chose.

#### legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds · With the Clavia pane open in Word, Word and the page meet in seconds
**While** a request's document is open in Word with the Clavia pane open and in view, **the system shall** send Word's words to Clavia about a second after the typing stops, so they show on the request page within about 6 to 8 seconds, and **shall** every 2 seconds write the page's saved changes into the open document as tracked changes, so they show in Word within about 2 to 4 seconds. It **shall not** write into a paragraph the Word user's cursor is in, nor one whose neighbours Word no longer has: that change waits for the next round. **While** the pane is closed or hidden, Word's words reach the page in about a minute, when Word for the web saves the file, and the page's changes reach Word the next time the document is opened in Word.
- Status: decided.
- Example legal-document.edit-in-place.x.the-pane-carries-a-clause-both-ways: Given Roger has RQ-1750's Northwind NDA open in Word for the web, with the Clavia pane open; Ana has the same document open on the request page, which shows "Editing in Word since … by Roger". When Ana changes "two years" to "three years" in the term clause; then Roger types "(non-exclusive)" into the purpose clause in Word. Then within about 2 to 4 seconds of Ana's save, Word shows "three years" as a tracked change, credited to Roger, with Ana's page showing her as its author (dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name); within about 6 to 8 seconds of Roger stopping, Ana's page shows "(non-exclusive)" in the purpose clause, without drawing the page again; if Roger's cursor is in the term clause when Ana saves, Word gets her change on the first round after he moves out of it; read back: Roger closes the pane, Ana changes the clause again, and Word does not show it until the document is next opened in Word.

#### legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open · The page asks for a sync every 2 seconds while the document is open in Word
**While** a document is open on the request page, its browser tab is in view, and somebody has it open in Word, **the system shall** every 2 seconds ask Clavia to take in what the page saved, ready for the Clavia pane in Word, then read the paragraphs that moved (legal-document.edit-in-place.r.others-saved-words-reach-the-page), in place of the usual 5 seconds. A round that fails waits twice as long before the next, up to a minute, and a failed ask never stops the page's own reading.
- Status: decided.
- Example legal-document.edit-in-place.x.the-pane-carries-a-clause-both-ways: Given Roger has RQ-1750's Northwind NDA open in Word for the web, with the Clavia pane open; Ana has the same document open on the request page, which shows "Editing in Word since … by Roger". When Ana changes "two years" to "three years" in the term clause; then Roger types "(non-exclusive)" into the purpose clause in Word. Then within about 2 to 4 seconds of Ana's save, Word shows "three years" as a tracked change, credited to Roger, with Ana's page showing her as its author (dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name); within about 6 to 8 seconds of Roger stopping, Ana's page shows "(non-exclusive)" in the purpose clause, without drawing the page again; if Roger's cursor is in the term clause when Ana saves, Word gets her change on the first round after he moves out of it; read back: Roger closes the pane, Ana changes the clause again, and Word does not show it until the document is next opened in Word.

#### legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name · Whose name is on what the Clavia pane writes into Word
**When** the Clavia pane writes the page's changes into the open document, or a Clavia comment, reply or thread, **the system shall** write it under the name of whoever has Word open, as Office.js allows: a tracked change typed on the page by another person shows in Word as the Word user's, and a Clavia comment or reply shows under the Word user's name with "<name>: " in front of its words. Clavia keeps and shows the true author on the document and on the thread.
- Status: decided; open: q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name.
- Example legal-document.edit-in-place.x.the-pane-carries-a-clause-both-ways: Given Roger has RQ-1750's Northwind NDA open in Word for the web, with the Clavia pane open; Ana has the same document open on the request page, which shows "Editing in Word since … by Roger". When Ana changes "two years" to "three years" in the term clause; then Roger types "(non-exclusive)" into the purpose clause in Word. Then within about 2 to 4 seconds of Ana's save, Word shows "three years" as a tracked change, credited to Roger, with Ana's page showing her as its author (dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name); within about 6 to 8 seconds of Roger stopping, Ana's page shows "(non-exclusive)" in the purpose clause, without drawing the page again; if Roger's cursor is in the term clause when Ana saves, Word gets her change on the first round after he moves out of it; read back: Roger closes the pane, Ana changes the clause again, and Word does not show it until the document is next opened in Word.

#### legal-document.edit-in-place.r.names-on-paragraphs · Each paragraph shows who else is editing it
**While** two or more of the legal side have the same document open on the request page, **the system shall** show beside each paragraph the names of the others whose cursor is in it, and **shall** take a name away when that person moves on, closes the document, or stops being seen for 15 seconds. The reader's own name is never shown, nor a person the app has no name for. Only the legal side is counted and sees the names.
- Status: decided.
- Example legal-document.edit-in-place.x.ana-sees-roger-in-the-term-clause: Given Ana and Roger, both lawyers, have the Northwind NDA's newest version open. When Roger clicks into the term clause. Then within about 5 seconds Ana's page shows "Roger" beside the term clause, and Roger's shows no name of his own; when Roger moves to the notices clause, his name moves with him; when he closes the document, it goes; read back: a requester reading the same document sees no names.

#### legal-document.edit-in-place.r.typed-text-stays-on-its-version · Words typed into a version stay on it when an upload replaces the text
**When** a new version is uploaded to a document whose live doc holds words typed in place since the version before, **the system shall**, before the upload replaces the live doc's text, keep those words on the version they were typed into, with who typed them last and when, and **shall not** make a version of them or change any version's number; that version **shall** then show "Edited in place by <name>" in the version menu and **shall** open, read only, as "v<n> with edits". Not built yet: the planned shape is a platform version snapshot of the live doc, taken by the upload before it replaces the text, kept on that version as `edits` (`docVersion`, `revision`, `by` with `userId` and `name`, `at`).
- Status: decided; open: q.legal-document-typed-text-before-upload.
- Example legal-document.edit-in-place.x.an-upload-after-typing: Given the Northwind NDA's newest version is v4, and Ana changed "two years" to "three years" in it in place. When Roger uploads v5 from the counterparty. Then the version menu ends at v5; no other version was added; v4 shows "Edited in place by Ana"; read back: opening v4 as "v4 with edits" shows "three years", read only.

#### legal-document.edit-in-place.r.a-failed-snapshot-does-not-stop-the-upload · When the typed words cannot be kept, the upload
**If** the snapshot of the typed words fails while a new version is uploaded, **then the system shall** do what q.legal-document-typed-text-snapshot-fails decides. The build plans to let the upload go through and say that the typed words were not kept. Not built yet.
- Status: unknown; open: q.legal-document-typed-text-snapshot-fails.
- Example legal-document.edit-in-place.x.the-snapshot-fails: Given Ana changed "two years" to "three years" in v4 in place. When Roger uploads v5, and the snapshot of v4's typed words fails. Then what happens waits on q.legal-document-typed-text-snapshot-fails; the planned build adds v5 and says the typed words were not kept.

#### legal-document.edit-in-place.r.compare-with-edits · "v<n> with edits" in Compare
**When** a person opens Compare on a document whose version holds words typed in place, **the system shall** do what q.legal-document-compare-with-edits decides. Not in the first build of legal-document.edit-in-place.r.typed-text-stays-on-its-version; a follow-up.
- Status: unknown; open: q.legal-document-compare-with-edits.
- Example legal-document.edit-in-place.x.compare-offers-the-edits: Given v4 shows "Edited in place by Ana", and v5 was uploaded after it. When Ana opens Compare. Then whether "v4 with edits" can be picked waits on q.legal-document-compare-with-edits; read back: Compare's list of versions shows whether "v4 with edits" is offered.

#### legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval · Leaving after editing a version that waits for approval asks whether to restart it
**When** a person who typed into a version leaves the document (closes the pane, switches to another document or version, or leaves the page) and that version has an approval waiting, **the system shall** ask "v<n> is waiting for approval from <names>. You edited it. Restart the approval?" with Restart approval and Keep it; Restart approval **shall** withdraw the waiting ask, which tells the approvers it was withdrawn, and then ask the same people again on the same version, both through `Legal Document | Approval`, and Keep it **shall** change nothing. A person who leaves without typing **shall not** be asked. Not built yet.
- Status: decided; open: q.legal-document-restart-approval-on-leave.
- Example legal-document.edit-in-place.x.leaving-asks-to-restart-the-approval: Given v4 of the Northwind NDA is waiting for approval from Priya; Ana types into v4 and it saves. When Ana closes the document pane. Then she is asked "v4 is waiting for approval from Priya. You edited it. Restart the approval?"; Restart approval stops the old ask and asks Priya again on v4; Keep it leaves it waiting; read back: after Restart approval, v4's approval shows a new ask to Priya.

#### legal-document.edit-in-place.r.restart-approval-after-a-closed-tab · A person who closes the tab or reloads after editing a version waiting for approval
**When** a person who typed into a version that has an approval waiting closes the browser tab or reloads the page, so the page's own question cannot show, **the system shall** do what q.legal-document-restart-approval-on-tab-close decides. Not built yet.
- Status: unknown; open: q.legal-document-restart-approval-on-tab-close.
- Example legal-document.edit-in-place.x.closing-the-tab-after-edits: Given v4 of the Northwind NDA is waiting for approval from Priya; Ana types into v4 and it saves. When Ana closes the browser tab. Then what Ana is asked, and when, waits on q.legal-document-restart-approval-on-tab-close; Priya's ask on v4 is unchanged until Ana answers.

#### legal-document.edit-in-place.r.every-version-added-since-is-typed-into · An older version added once every version is editable is typed into like the newest
**When** a person who may edit opens an older version that has its own editable doc (any version added once every version is editable), **the system shall** show it editable in place exactly as the newest version is shown (legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place), with the same toolbar, and **shall** save what is typed into that version's own editable doc alone, so no other version changes; two people typing into the same version **shall** meet legal-document.edit-in-place.r.a-clash-asks-whose-words-stay as on the newest, and two people on two different versions **shall not** meet a clash, since each version has its own doc. Not built yet: today every older version is shown read only.
- Status: decided; open: q.every-version-editable-storage.
- Example legal-document.edit-in-place.x.ana-fixes-a-word-in-v1: Given RQ-1750's Northwind NDA has v1, v2 and v3, all added after every version became editable; Ana has the Legal app role. When Ana picks v1 in the version menu, clicks into its term clause and changes "one year" to "two years". Then v1 is typed into in place, with the toolbar, and the line above the page reads Saving…, then Saved; the version menu still ends at v3, and v3 stays the current version; the request's Activity has one new "edited Northwind NDA in place" line by Ana, pointing at v1 and naming it v1; read back: Ana reloads the request page and opens v1, which reads "two years"; v2 and v3 read as they did before.
- Example legal-document.edit-in-place.x.ana-and-roger-on-two-versions: Given the Northwind NDA has v2 and v3, both added after every version became editable; Ana has v2 open and Roger has v3 open, both on the request page. When both change the term clause of the version they have open at the same moment. Then both saves land, and neither is offered Use theirs or Keep mine; had both had v3 open, the second save would have met the clash of legal-document.edit-in-place.r.a-clash-asks-whose-words-stay; read back: v2 reads Ana's words and v3 reads Roger's.

#### legal-document.edit-in-place.r.typing-into-an-older-version-makes-no-version · Typing into an older version keeps it that version; a new version still comes after the newest
**When** words are typed into an older version, **the system shall** keep them on that version: it **shall not** add a version, change any version's number or change the current version, and the version **shall** stay editable once its words are saved; a new version **shall** still be added only by an upload, as the next number after the newest, whichever version is on show (legal-document.add.r.a-new-version-is-the-next-after-the-newest). Not built yet.
- Status: decided; open: q.every-version-editable-saving.
- Example legal-document.edit-in-place.x.ana-fixes-a-word-in-v1: Given RQ-1750's Northwind NDA has v1, v2 and v3, all added after every version became editable; Ana has the Legal app role. When Ana picks v1 in the version menu, clicks into its term clause and changes "one year" to "two years". Then v1 is typed into in place, with the toolbar, and the line above the page reads Saving…, then Saved; the version menu still ends at v3, and v3 stays the current version; the request's Activity has one new "edited Northwind NDA in place" line by Ana, pointing at v1 and naming it v1; read back: Ana reloads the request page and opens v1, which reads "two years"; v2 and v3 read as they did before.

#### legal-document.edit-in-place.r.an-edit-clears-the-versions-approval · An edit to an approved version clears its approval
**When** a save made on the request page changes the words of a version that is approved, on the newest version or an older one, whether typed in place, applied or undone from a card, or settled by accepting or rejecting a change, **the system shall** clear that version's approval, so the version no longer shows as approved; **when** that version has an approval waiting instead, the person who edited it on the page **shall** be asked to restart it when they leave the document, as legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval says, on an older version as on the newest. What a Word session's edits do to an approved version is legal-document.edit-in-place.r.a-word-edit-and-an-approved-version. A change Clavia proposes from a chat is a tracked change that waits for legal (legal-document.propose-edits-by-chat), so it is the accept of it that clears the approval. Not built yet: today an edit never touches an approval.
- Status: decided; open: q.every-version-editable-approvals.
- Example legal-document.edit-in-place.x.an-edit-clears-v2s-approval: Given the Northwind NDA has v2 and v3, both added after every version became editable; Priya approved v2. When Ana opens v2 and changes "two years" to "three years", and it saves. Then v2 no longer shows as approved in the version menu; v3's approval, if it has one, is as it was; read back: after a reload v2 shows no approval, and its term clause reads "three years".

#### legal-document.edit-in-place.r.a-word-edit-and-an-approved-version · A Word session's edits clear an approved version's approval
**When** a Word session's edits come back into a version that is approved, **the system shall** clear that version's approval, as any edit does (legal-document.edit-in-place.r.an-edit-clears-the-versions-approval), with the line of legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval, and **shall not** ask anybody to restart anything; a waiting approval stays as it is after a Word edit (dec.2026-11-03.an-edit-asks-before-restarting-an-approval). Not built yet.
- Status: decided; open: q.legal-document-edit-in-place-a-word-edit-and-an-approval.
- Example legal-document.edit-in-place.x.roger-edits-approved-v2-in-word: Given Priya approved v2 of the Northwind NDA, added after every version became editable. When Roger opens v2 in Word, changes its term clause, and closes Word, so the words come back into v2. Then v2 no longer shows as approved, and nobody is asked to restart anything; read back: after a reload, the version menu shows no approval on v2, and v2's term clause reads Roger's words.

#### legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval · A cleared approval writes one Activity line and tells nobody
**When** an edit clears a version's approval (legal-document.edit-in-place.r.an-edit-clears-the-versions-approval), **the system shall** write one line on the request's Activity saying that the edit cleared that version's approval, naming the version (v<n>), and **shall** send no message to anybody, the approvers included. Not built yet.
- Status: decided; open: q.legal-document-edit-in-place-a-cleared-approval-who-is-told.
- Example legal-document.edit-in-place.x.who-hears-of-the-cleared-approval: Given Priya approved v2 of the Northwind NDA. When Ana's edit to v2 clears that approval. Then the request's Activity gains one line saying the edit cleared v2's approval, naming v2; Priya is sent nothing; read back: the request's Activity tab, after a reload, shows that one line, and v2 shows no approval.

#### legal-document.edit-in-place.r.an-older-versions-edit-line-names-it · An edit to an older version writes the usual edited line, naming the version
**When** a save writes words into an older version, **the system shall** write the usual edited line on the request's Activity, "edited <title> in place", pointing at the version that was edited, not the current one, and naming it by its number, v<n>, under the burst rule of legal-document.edit-in-place.r.each-save-records-its-editor. Not built yet.
- Status: decided; open: q.every-version-editable-history-and-delete.
- Example legal-document.edit-in-place.x.ana-fixes-a-word-in-v1: Given RQ-1750's Northwind NDA has v1, v2 and v3, all added after every version became editable; Ana has the Legal app role. When Ana picks v1 in the version menu, clicks into its term clause and changes "one year" to "two years". Then v1 is typed into in place, with the toolbar, and the line above the page reads Saving…, then Saved; the version menu still ends at v3, and v3 stays the current version; the request's Activity has one new "edited Northwind NDA in place" line by Ana, pointing at v1 and naming it v1; read back: Ana reloads the request page and opens v1, which reads "two years"; v2 and v3 read as they did before.

#### legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document · One edited line per person per version per 10 minutes; an older version sets the last editor
**When** one person edits two versions of the same document within 10 minutes, **the system shall** write one edited line per person per version per 10 minutes, so each line names one version, and **shall** set the document's last editor on a save into an older version as on any save. Not built yet.
- Status: decided; open: q.legal-document-edit-in-place-burst-per-version.
- Example legal-document.edit-in-place.x.ana-edits-v1-and-v3-in-one-burst: Given the Northwind NDA has v1 and v3, both added after every version became editable. When Ana edits v1 at 10:00 and v3 at 10:04. Then the Activity gains two lines by Ana, one naming v1 and one naming v3; the document's last editor is Ana, at her 10:04 save; read back: the request's Activity tab, after a reload, shows the two lines, each naming its version.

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
- **changed-while-open**: [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay](../part-4-requests/legal-document/edit-in-place.md) · Two people changing one paragraph are asked whose words stay (decided).
- **copy**: n/a, typing copies nothing; the live doc keeps its id.
- **deleted-link**: [legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost](../part-4-requests/legal-document/edit-in-place.md) · Words a save can never take are lost, and the page says so (decided).
- **empty-input**: [legal-document.edit-in-place.r.paragraphs-and-headings-only](../part-4-requests/legal-document/edit-in-place.md) · The page edits like a word processor, with a toolbar over it; tables and images are shown, not edited (decided; open: q.legal-document-edit-in-place-what-is-editable, q.legal-document-toolbar).
- **input-while-busy**: [legal-document.edit-in-place.x.typing-while-it-saves](../part-4-requests/legal-document/edit-in-place.md). Given Ana's change to the term clause is being saved. When Ana keeps typing in the next paragraph before Saved shows. Then nothing she typed is lost; the next paragraph is sent by the following save; read back: after a reload both paragraphs show her words.
- **outside**: [legal-document.edit-in-place.x.a-signed-document-is-read-only](../part-4-requests/legal-document/edit-in-place.md). Given the Northwind NDA is signed. When Ana opens its newest version. Then nothing on it is editable; the line above it reads "Out for signature or signed, so it is read only.".
- **same-time**: [legal-document.edit-in-place.r.a-clash-asks-whose-words-stay](../part-4-requests/legal-document/edit-in-place.md) · Two people changing one paragraph are asked whose words stay (decided).
- **time**: [legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops](../part-4-requests/legal-document/edit-in-place.md) · The words save a moment after the typing stops (decided).
- **too-many**: [legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost](../part-4-requests/legal-document/edit-in-place.md) · Words a save can never take are lost, and the page says so (decided).
- **who-may**: [legal-document.edit-in-place.r.who-may](../part-4-requests/legal-document/edit-in-place.md) · Only the legal side types into a document (decided).

## 8. Where the screen says something else

- screen.request-page.restart-approval-prompt shows: "v<n> is waiting for approval from <names>. You edited it. Restart the approval?" with Restart approval and Keep it. What really happens: Restart approval withdraws the waiting ask, telling the approvers, then asks the same people again on the same version; Keep it changes nothing (rule [legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval](../part-4-requests/legal-document/edit-in-place.md)).
- screen.request-page.version-menu-item shows: "Edited in place by <name>" under a version whose typed words were kept, and "v<n> with edits" when it is opened. What really happens: the version's number is unchanged; "v<n> with edits" shows the kept words, read only (rule [legal-document.edit-in-place.r.typed-text-stays-on-its-version](../part-4-requests/legal-document/edit-in-place.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.every-version-editable-approvals](../part-0-front/features.md) (one-way door, answered): Approvals, once an approved version can be edited. Asked in the same comment, question 7. If no answer: wait.
- [q.every-version-editable-history-and-delete](../part-0-front/features.md) (one-way door, answered): History and delete, once every version has its own copy. Asked in the same comment, question 10. If no answer: wait.
- [q.every-version-editable-saving](../part-0-front/features.md) (one-way door, answered): Saving, once every version can change. Asked in the same comment, question 2. If no answer: wait.
- [q.every-version-editable-storage](../part-0-front/features.md) (one-way door, answered): Each version needs its own editable copy. Asked of Apoorva Ankit in Atlas LB-542 comment e_6af318082a78505607d04675 (2026-11-10), question 1. If no answer: wait.
- [q.legal-document-edit-failed-save](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): What happens to unsaved text when a save fails because the document is over the 4 MB limit, or was deleted while someone was editing? Is the text kept, offered for copying, or lost? If no answer: wait.
- [q.legal-document-edit-history](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): What history does an in-place save leave? Does each save add a line to the Activity tab, and is the last editor recorded on every save or only when a version is recorded? If no answer: wait.
- [q.legal-document-edit-in-place-a-cleared-approval-who-is-told](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): Once every version is editable, an edit to an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). What does the clear write to the request's Activity, and is anybody told? If no answer: wait.
- [q.legal-document-edit-in-place-a-word-edit-and-an-approval](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): Once every version is editable, editing an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). Today a Word edit leaves a waiting approval as it is (dec.2026-11-03.an-edit-asks-before-restarting-an-approval). When a Word session's edits come back into an approved version, does that clear its approval too? If no answer: wait.
- [q.legal-document-edit-in-place-burst-per-version](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): Once every version is editable, an edit to an older version writes the usual edited line, naming the version (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy). The burst rule is one line per person per document per 10 minutes. When one person edits two versions of a document within 10 minutes, is that one line or two? And does an edit to an older version set the document's last editor, as any save does today? If no answer: wait.
- [q.legal-document-edit-saving](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): When someone types into the newest version of a request's document on the request page, when do the words reach the stored document, and how does it become a version? If no answer: wait.
- [q.legal-document-edit-who-may](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): Who may type into a request's document in place, and save it as a version? If no answer: wait.
- [q.legal-document-edit-who-may-team](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): Who may edit a document inline? The artifact suggests the legal team and admin. If no answer: wait.
- [q.legal-document-every-version-is-editable-independently](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): Is every version of a document editable, the versions stored before the feature included, and does a person act on each version on its own? If no answer: wait.
- [q.legal-document-restart-approval-on-leave](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): Save as Version is gone. When is in-place editing done, so the person is asked whether to restart an approval waiting on the version they edited? If no answer: wait.
- [q.legal-document-restart-approval-on-tab-close](../part-4-requests/legal-document/edit-in-place.md) (one-way door, open): When a person closes the browser tab (or reloads) after editing a version waiting for approval, our own question cannot show. What then? If no answer: wait.
- [q.legal-document-typed-text-before-upload](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): Words typed in place make no version. When a new version is uploaded, what becomes of the words typed into the version before? If no answer: wait.
- [q.legal-document-typed-text-snapshot-fails](../part-4-requests/legal-document/edit-in-place.md) (one-way door, open): Before an upload replaces the text, the words typed in place are kept on their version. If keeping them fails, what happens to the upload? If no answer: wait.
- [q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name](../part-4-requests/legal-document/edit-in-place.md) (one-way door, answered): With the Clavia pane open in Word, the page's changes and Clavia's comments reach Word in seconds (LB-535, LB-433). Word only lets the pane write under the name of whoever has Word open: a tracked change Ana typed on the page shows in Word as Roger's, and Ana's reply shows as Roger's with "Ana Ortiz: " in front. Clavia itself keeps Ana as the author. Is that acceptable? If no answer: wait.
- [q.legal-document-compare-with-edits](../part-4-requests/legal-document/edit-in-place.md) (two-way door, open): Can a version's kept in-place words, "v<n> with edits", be picked in Compare? If no answer: no, it is only opened to read.
- [q.legal-document-edit-in-place-clash](../part-4-requests/legal-document/edit-in-place.md) (two-way door, answered): When two people change the same paragraph, the service refuses the second save. What should the second person see, and what when a save fails for any other reason? If no answer: keep their words on the page, mark the paragraph, and offer Use theirs or Keep mine, while any other failure says Not saved with the reason and a Try again.
- [q.legal-document-edit-in-place-what-is-editable](../part-4-requests/legal-document/edit-in-place.md) (two-way door, answered): Typing in place works on the live doc's blocks. Which blocks may be typed into, and what happens to a paragraph's bold or links once it is changed (a changed paragraph is written back as plain words), or to a paragraph that is emptied? If no answer: paragraphs and headings only, as plain words, where a changed paragraph loses its own bold and links, Enter does not split one, an emptied paragraph is written empty, and tables are changed in Word.
- [q.legal-document-edit-in-place-while-in-word](../part-4-requests/legal-document/edit-in-place.md) (two-way door, answered): While someone has the document open in Word, should it also be typed into on the request page, so both work at once? If no answer: no: read only on the request page while it is open in Word, as the reference does.
- [q.legal-document-live-sync-and-names-on-paragraphs](../part-4-requests/legal-document/edit-in-place.md) (two-way door, answered): Word's edits now reach the page within about 30 seconds to 2 minutes, a paragraph both sides changed asks whose words stay, and inside the app other people's saved changes show within a few seconds. Is that enough for "just like native Word", or should each paragraph also show who is editing it? Live typing with cursors is not planned. If no answer: this alone.
- [q.legal-document-the-page-is-closer-to-the-file](../part-4-requests/legal-document/edit-in-place.md) (two-way door, answered): The document on the request page does not look like the uploaded Word file. How close should the editable page come to the file? If no answer: editable as now, but closer: clause numbering as in the file, alignment and indents, tables, and the file's tracked changes shown as marks by author, with page layout, headers, footers and fonts left out.
- [q.legal-document-toolbar](../part-4-requests/legal-document/edit-in-place.md) (two-way door, answered): Should the document have a formatting toolbar over it, as the reference artifact shows? If no answer: yes: Undo, Redo, Bold, Italic, Underline, Strikethrough, Highlight, indent, alignment, Show changes and Track changes.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
