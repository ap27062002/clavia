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
writes_fields: [legal-document.f.last-edited, legal-document.f.versions]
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

**View only since 2026-11-13 (dec.2026-11-13.the-request-document-is-view-only).** The PM ruled that every version is shown as its Word file, read only, and edited in Word: the first three rules below say so. The editor rules after them are kept in the code and run only with the DOCUMENT_EDITING build switch on, which is off by default, for when writing in the app comes back.

## 2. Rules

#### legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place · The newest version is typed into where it stands
**When** a person who may edit opens the newest version of a document that has a live doc, **the system shall** show that live doc's paragraphs and headings, read from its outline, as editable in place, with no Edit, Save or Cancel button.

```rule
id: legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place
ears: event
uses: [legal-document.f.artifact-id]
cases: [who-may]
states: [legal-document.s.live]
status: removed
decision: dec.2026-11-13.the-request-document-is-view-only
questions: []
examples: [legal-document.edit-in-place.x.a-lawyer-fixes-a-word]
proofs: []
sources:
  - pm:answers.md "the document is typed into directly, as in the reference, with no Edit, Save or Cancel button"
  - pm:request-2026-11-03-edit-in-place.md "this is done directly no such options present"
  - fe:clavia/intake/LiveDocEditor.tsx "const outline = readOutline(await callDoc({ method: 'GET', path: `/api/doc/${artifactId}/outline` }))"
```

**Not what the app does now.** Since dec.2026-11-13.the-request-document-is-view-only every version is shown as its Word file and typed into in Word (legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file); typing in place comes back only if the build sets DOCUMENT_EDITING.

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
**The system shall** keep what is typed in the live doc: it **shall not** add a version to the document or change its current version. The version, and its Version line, come from an upload alone (a Word session makes none either, legal-document.reclaim-as-version.r.a-session-close-makes-no-version; Save as Version was removed, dec.2026-11-03.save-as-version-is-removed); what a save records is legal-document.edit-in-place.r.each-save-records-its-editor.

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
**The system shall** make the document editable only for a signed-in user on the Legal side (the Legal access role, at any level; a Non-Legal Admin and a share role Admin do not count, dec.2026-11-19.side-and-level-roles-given-by-six-teams), the same test as Open in Word (dec.2026-11-03.only-legal-types-into-a-document); for anyone else the document stays as it was, read only.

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
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

#### legal-document.edit-in-place.r.a-read-only-document-says-why · A document that cannot be typed into says why
**When** the version on show cannot be typed into, **the system shall** show it as before and **shall** put one line above it that says why, the first that applies of: "Only the legal team edits this document."; "Out for signature or signed, so it is read only." (on the version out for signature or signed alone, legal-document.r.the-signing-lock-covers-the-version-sent; the document's other versions stay editable); "This document was added before editing was ready. Upload it again as a new version to edit it here." An older version is not a reason: once every version is editable no line says "This is an older version. Go back to the latest to edit.", the versions stored before included (dec.2026-11-09.every-version-is-editable-the-stored-before-included); until it is built the line still shows on every older version. A version stored before that is still waiting for its own editable doc says so while it is made, and why when it cannot be (legal-document.add.r.a-stored-versions-doc-cannot-be-made). An older version's line is the one already above it.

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
  - pm:answers.md "every version of a document is editable, the versions stored before included"
  - pm:answers.md "only the version sent for signature or signed is locked"
```

A comparison earned a line here until 2026-11-04, when the PM ruled comparisons editable like any
document (legal-document.add.r.a-comparison-takes-new-versions, answering
q.legal-document-comparisons-stay-editable). Its backend half was closed on 2026-11-05 and the page's
line came out the same day (LB-480): legal types into a comparison like any document, and the line
above it is the first of the four reasons that applies, as for any document (`fe:data/liveDoc.ts "no
reason for a comparison: it is edited like any document"`).
So did a document open in Word, until the PM's 2026-11-05 answer took that lock out
(legal-document.edit-in-place.r.word-and-the-page-edit-at-once); the app dropped it in LB-507.

#### legal-document.edit-in-place.r.paragraphs-and-headings-only · The page edits like a word processor, with a toolbar over it; tables and images are shown, not edited
**The system shall** make the whole page one editable surface: every paragraph, heading and list is drawn in the Word file's own look (bold, italics, underline, strikethrough, font sizes, links, and alignment and indents as legal-document.edit-in-place.r.the-page-follows-the-files-layout says) and typed into where it stands, and words typed next to formatted words take that formatting on, also after a reload (typing next to bold 14px "hello" gives bold 14px words, next to 12px "world" gives 12px words); Enter **shall** start a new paragraph and Backspace at the start of one **shall** join it to the one before; a toolbar above the page **shall** offer Undo, Redo, Bold, Italic, Underline, Strikethrough, Highlight, Decrease indent, Increase indent, Align left, Align centre and Align right on the words selected, then Show changes and Track changes; tables and images **shall** be shown and not edited; an emptied paragraph **shall** be removed from the document.

```rule
id: legal-document.edit-in-place.r.paragraphs-and-headings-only
ears: ubiquitous
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-04.tracked-changes-are-saved-with-the-document
questions: [q.legal-document-edit-in-place-what-is-editable, q.legal-document-toolbar]
examples: [legal-document.edit-in-place.x.a-table-stays-as-it-is, legal-document.edit-in-place.x.a-numbered-clause-keeps-its-number]
proofs: []
sources:
  - pm:answers.md "it should behave like a doc editor with all the functionalities"
  - pm:answers.md "images are not important"
  - pm:answers.md "surrounding font styles bleeding inside the inline edit"
  - pm:answers.md "we need this edit options in the up toolbar"
  - fe:data/liveDocMd.ts "Tables are not edited here yet."
```

#### legal-document.edit-in-place.r.the-page-follows-the-files-layout · The page follows the Word file's alignment, indents, tables, numbering and tracked changes
**The system shall** draw the newest version closer to its uploaded Word file while it stays editable: each paragraph and heading in the file's alignment (left, centre, right or justified) and indents (left indent, first-line indent and hanging indent), tables as tables, clauses numbered as in the file, and the file's own tracked changes as marks by author; a paragraph **shall** keep its alignment and indents when its words are typed into, and they are saved with it as its font sizes are (a heading keeps neither once changed, as it is saved as a heading). Page layout, headers, footers and fonts **shall** stay out. Alignment, indents and tables are built; clause numbering as in the file and the file's tracked changes are not built yet, because the live doc an upload makes (`Legal Document | Add`) carries neither (f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes).

```rule
id: legal-document.edit-in-place.r.the-page-follows-the-files-layout
ears: ubiquitous
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: removed
decision: dec.2026-11-13.the-request-document-is-view-only
questions: [q.legal-document-the-page-is-closer-to-the-file]
examples: [legal-document.edit-in-place.x.a-centred-title-and-a-hanging-clause]
proofs: []
sources:
  - pm:answers.md "alignment and indents, tables, and the file's tracked changes shown as marks by author"
  - pm:answers.md "Page layout, headers, footers and fonts stay out."
  - fe:clavia/intake/docxRuns.ts "l.look = paraLook(pcs.textAlign, pcs.marginLeft, i === 0 ? pcs.textIndent : '0px') || undefined"
  - fe:data/liveDocMd.ts "first !== 0 && `text-indent:${first}px`"
```

**Not what the app does now.** The view draws the Word file itself (dec.2026-11-13.the-request-document-is-view-only), so there is no editable page to bring closer to the file; this layout work lives on in the editor kept behind DOCUMENT_EDITING.

#### legal-document.edit-in-place.r.a-clash-asks-whose-words-stay · Two people changing one paragraph are asked whose words stay
**When** a save is refused because someone else changed the same paragraph first, **the system shall** keep this person's words on the page, mark the paragraph, and offer Use theirs (drop this person's words in it and show the live doc as it is now) or Keep mine (write this person's words over theirs).

```rule
id: legal-document.edit-in-place.r.a-clash-asks-whose-words-stay
ears: event
uses: [legal-document.f.artifact-id]
cases: [same-time, changed-while-open]
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.edit-in-place.x.two-lawyers-change-one-paragraph]
proofs: []
sources:
  - pm:request-2026-11-05-concurrent-editing.md "this is fine"
  - pm:answers.md "the recommended option, confirmed as drafted"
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
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.edit-in-place.x.the-service-does-not-answer]
proofs: []
sources:
  - pm:answers.md "any other failure says Not saved with the reason and a Try again"
  - fe:clavia/intake/LiveDocEditor.tsx "The document could not be opened{readOnly ? '' : ' for editing'}"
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
  - be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json "edited ' + (str(i.title) ?: 'the document') + ' in place'"
  - be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_19.json "600000"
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

#### legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused · A paste or a drop that would take the document over the 4 MB limit is refused before it lands
**If** a paste or a drop would take the live doc over the 4 MB limit, **then the system shall** add nothing, leave the document exactly as it was, and say "That paste would take the document over the 4 MB limit, so nothing was added.", with no Try again, and the page **shall** keep taking typing.

```rule
id: legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused
ears: unwanted
uses: [legal-document.f.artifact-id]
cases: [too-many]
states: [legal-document.s.live]
level: edge
ours: yes
status: decided
decision: dec.2026-11-29.a-paste-over-the-limit-is-refused
questions: []
examples: [legal-document.edit-in-place.x.a-paste-over-the-limit-is-refused]
proofs: []
sources:
  - fe:clavia/intake/LiveDocEditor.tsx "That paste would take the document over the 4 MB limit, so nothing was added."
```

#### legal-document.edit-in-place.r.word-and-the-page-edit-at-once · Open in Word does not lock the page: both edit at once
**While** someone has the document open in Word, **the system shall** keep it editable on the request page too, both at once; **when** the Word copy comes back, it **shall** be merged with what was typed here, a paragraph both sides changed being offered as a clash (legal-document.edit-in-place.r.a-clash-asks-whose-words-stay).

```rule
id: legal-document.edit-in-place.r.word-and-the-page-edit-at-once
ears: state
uses: [legal-document.f.editor-file]
cases: [same-time]
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.edit-in-place.x.open-in-word-elsewhere]
proofs: []
sources:
  - pm:request-2026-11-05-concurrent-editing.md "The alternative on the table is both-at-once with the Word copy merged back"
  - pm:answers.md "While someone has the document open in Word it may also be typed into on the request page"
```

**Both halves are built.** Until LB-507 the app enforced the old read-only state: while a Word
session was open, a legal reader lost the editor and saw the version's uploaded file instead, so
the document looked gone on coming back from Word (Apoorva Ankit, LB-507: "Document editor
disappears after navigating back from word"). The page's edit gate no longer counts a Word session
(`fe:data/liveDoc.ts "A Word session is not a reason: the page and Word edit at once"`), so the
editor stays and the row keeps its "Editing in Word since … by …" line; that closed
`f.2026-11-05-page-still-read-only-while-in-word` in `prd-work/findings.md`. Since LB-507's
backend (#406, orbit 2026-11-06) Word's text is merged into the live doc paragraph by paragraph
(`Legal Document | Add`, `backend/docs/automations/legal-document-word-merge.md`): the page's own
edits stay, and a paragraph both sides changed waits as a clash on `editorFile.clashes`
(legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it). The open page takes
the merged paragraphs in place within seconds and is no longer drawn again when Word's text lands
(legal-document.edit-in-place.r.others-saved-words-reach-the-page), which closed
`f.2026-11-05-word-text-replaces-the-live-doc-wholesale`. A Word session opened before LB-493 has
no starting revision, so its text still replaces the live doc as before.

#### legal-document.edit-in-place.r.others-saved-words-reach-the-page · Other people's saved words and Word's merged text reach the open page within seconds
**While** a document is open on the request page and its browser tab is in view, **the system shall** about every 5 seconds take in each paragraph someone else saved since (another person on the page, Clavia, or Word's text merged in) where it stands, without drawing the page again; it **shall not** write over the paragraph the reader's caret is in while they are typing (they typed on the page in the last 2 seconds), nor one they typed into and have not saved: those keep the reader's words, and their save then meets the clash of legal-document.edit-in-place.r.a-clash-asks-whose-words-stay. A caret that only rests in a changed paragraph **shall** stay at the same place in its new words. When the service cannot say which paragraphs moved, the page **shall** be read again whole, keeping the caret, once nothing typed is unsaved.

```rule
id: legal-document.edit-in-place.r.others-saved-words-reach-the-page
ears: state
uses: [legal-document.f.artifact-id, legal-document.f.editor-file]
cases: [same-time, changed-while-open, call-fails]
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.edit-in-place.x.roger-sees-anas-clause-arrive]
proofs: []
sources:
  - pm:answers.md "Recommended: this plus names on paragraphs."
  - pm:answers.md "Inside the app, other people's saved changes will show within a few seconds."
  - fe:data/liveSync.ts "export const SYNC_EVERY_MS = 5000"
  - fe:data/liveSync.ts "export const CARET_TYPING_MS = 2000"
  - fe:data/liveSync.ts "export function planRemote(page: SyncPage, read: ReadBlock[], removed: string[], order: string[] = []): RemotePlan {"
  - fe:clavia/intake/RequestPage.tsx "key={`${doc.id}:${doc.versions.length}:${at}:${verDoc}`}"
```

A tab out of view asks nothing and catches up at once when it comes back. A round that fails waits
twice as long before the next, up to a minute. Undo starts again after someone else's paragraph
lands, so an undo never puts back words over theirs.

#### legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it · A paragraph Word and the page both changed is settled on that paragraph
**When** Word's text is merged into a document and a paragraph was changed both in Word and on the page, **the system shall** keep the page's words and show, on that paragraph, "Changed in Word by <name>" with Use Word's (Word's words go on the paragraph, or it is taken out when Word took it out) and Keep this (the page's words stay); the choice is saved through `Legal Document | Word Clash`, and the line goes once it is made. Only the legal side sees the line and may choose.

```rule
id: legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it
ears: event
uses: [legal-document.f.editor-file]
cases: [same-time, who-may, call-fails]
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.edit-in-place.x.word-and-ana-change-the-term-clause]
proofs: []
sources:
  - pm:answers.md "when two people change the same paragraph the page asks whose words stay"
  - pm:request-2026-11-05-concurrent-editing.md "The alternative on the table is both-at-once with the Word copy merged back"
  - fe:data/liveSync.ts "return by ? `Changed in Word by ${by}` : 'Changed in Word'"
  - fe:clavia/intake/LiveDocEditor.tsx "Use Word's"
  - fe:clavia/intake/LiveDocEditor.tsx "Keep this"
```

The words of the line and its two choices are the backend's spec on LB-507 (Naman Kumar); the PM
confirmed the behaviour. The automation refuses a reader outside legal, a locked or signed
document, and a paragraph typed into a moment ago ("Someone changed this paragraph a moment ago.
Look at it again, then choose."), and the line stays. Until the automation has a data source in the
app, both choices say "This is not connected in this app yet."

#### legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds · With the Clavia pane open in Word, Word and the page meet in seconds
**While** a request's document is open in Word with the Clavia pane open and in view, **the system shall** send Word's words to Clavia about a second after the typing stops, so they show on the request page within about 6 to 8 seconds, and **shall** every 2 seconds write the page's saved changes into the open document as tracked changes, so they show in Word within about 2 to 4 seconds. It **shall not** write into the paragraph the Word user's cursor is in while they are typing (a Word edit in the last 2 seconds), nor one whose neighbours Word no longer has: that change waits for the next round. A cursor that only rests in the paragraph **shall** not hold the change back, and **shall** be put at the start of the written paragraph. The words written **shall** take the font name, size and colour of the paragraph they replace. **While** the pane is closed or hidden, Word's words reach the page in about a minute, when Word for the web saves the file, and the page's changes reach Word the next time the document is opened in Word.

```rule
id: legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds
ears: state
uses: [legal-document.f.editor-file, legal-document.f.artifact-id]
cases: [same-time, changed-while-open, call-fails, input-while-busy]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open
questions: []
examples: [legal-document.edit-in-place.x.the-pane-carries-a-clause-both-ways]
proofs: []
sources:
  - pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md "make it even less than 10s"
  - pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md "need to find a way to reduce this sync otherwise the functionality seems broken"
  - fe:word/live/loop.ts "export const POLL_EVERY_MS = 2000"
  - fe:word/live/loop.ts "export const EDIT_SETTLE_MS = 1000"
  - fe:word/live/loop.ts "export const TYPING_QUIET_MS = 2000"
```

**How it is built.** The pane (`app/src/word/live`, run by `WordPane`) talks to
`Legal Document | Word Add-in` (`WORD_ADDIN_SYNC`): it finds the document by the file's address,
sends Word's file once on opening, then after each burst of typing (one call at a time; a busy
answer is sent again a second later), and every 2 seconds asks for the page's changes and writes
them between the two paragraphs around them. A pane out of view asks nothing and catches up when it
is shown again. The manifest's `TaskpaneId` is `Office.AutoShowTaskpaneWithDocument`, so a file
`Legal Document | SharePoint` marked opens the pane by itself.

**Who a pane merge credits, and sessions already open** (Apoorva Ankit, LB-433, 2026-11-10). Word's
words the pane sends go through the same Word sync as before: the person who opened the file in
Clavia is the last editor, with at most one "edited <title> in Word" Activity line per person per
document per 10 minutes (dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting); once every
version is editable that line is one per person per version per 10 minutes, naming the version
(legal-document.edit-in-place.r.a-word-edit-line-per-version, Apoorva Ankit, LB-561, 2026-11-11). A document
already open in Word when the pane ships gets the seconds timing as soon as its user opens the pane,
and nothing else changes for them (dec.2026-11-10.word-sessions-already-open-get-the-pane-timing).

**What is not live yet** (Naman Kumar, LB-535, 2026-11-10). A table, and a paragraph both Word and
the page changed (legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it),
still cross at the old timing. Word on the desktop has not been tried; a Word without the WordApi
1.4 requirement set writes the page's deletions as plain words gone rather than tracked, and one
without 1.6 finds Word's typing on the 2-second round instead of at once. The tracked changes the
pane writes are credited to the Word user, because Office.js cannot name another author; the PM
accepted that on 2026-11-10 (legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name, dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name).

#### legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open · The page asks for a sync every 2 seconds while the document is open in Word
**While** a document is open on the request page, its browser tab is in view, and somebody has it open in Word, **the system shall** every 2 seconds ask Clavia to take in what the page saved, ready for the Clavia pane in Word, then read the paragraphs that moved (legal-document.edit-in-place.r.others-saved-words-reach-the-page), in place of the usual 5 seconds. A round that fails waits twice as long before the next, up to a minute, and a failed ask never stops the page's own reading.

```rule
id: legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open
ears: state
uses: [legal-document.f.editor-file, legal-document.f.artifact-id]
cases: [call-fails]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.word-and-the-page-meet-in-seconds-while-the-clavia-pane-is-open
questions: []
examples: [legal-document.edit-in-place.x.the-pane-carries-a-clause-both-ways]
proofs: []
sources:
  - pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md "make it even less than 10s"
  - fe:data/liveSync.ts "export const WORD_LIVE_SYNC_EVERY_MS = 2000"
  - fe:data/liveSync.ts "export const syncEvery = (wordLive: boolean) => (wordLive ? WORD_LIVE_SYNC_EVERY_MS : SYNC_EVERY_MS)"
  - fe:clavia/intake/RequestPage.tsx "wordLive={versionInWord(doc.wordSessions ?? [], ver.n ?? at + 1)}"
```

The ask is `Legal Document | Sync Now` (`SYNC_DOCUMENT_NOW`) with `source: "page"` and
`mergeEveryChange: true`. The page counts the document as in Word while its row shows the
"Editing in Word since … by …" line; the read-only view a requester sees does not ask.

#### legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name · Whose name is on what the Clavia pane writes into Word
**When** the Clavia pane writes the page's changes into the open document, or a Clavia comment, reply or thread, **the system shall** write it under the name of whoever has Word open, as Office.js allows: a tracked change typed on the page by another person shows in Word as the Word user's, and a Clavia comment or reply shows under the Word user's name with "<name>: " in front of its words. Clavia keeps and shows the true author on the document and on the thread.

```rule
id: legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name
ears: event
uses: [legal-document.f.editor-file]
cases: [same-time]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name
questions: [q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name]
examples: [legal-document.edit-in-place.x.the-pane-carries-a-clause-both-ways]
proofs: []
sources:
  - pm:answers.md "yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies"
  - pm:request-2026-11-10-lb-535-lb-433-sync-under-10-seconds.md "make it even less than 10s"
```

#### legal-document.edit-in-place.r.names-on-paragraphs · Each paragraph shows who else is editing it
**While** two or more of the legal side have the same document open on the request page, **the system shall** show beside each paragraph the names of the others whose cursor is in it, and **shall** take a name away when that person moves on, closes the document, or stops being seen for 15 seconds. The reader's own name is never shown, nor a person the app has no name for. Only the legal side is counted and sees the names.

```rule
id: legal-document.edit-in-place.r.names-on-paragraphs
ears: state
uses: [legal-document.f.artifact-id]
cases: [same-time, who-may, call-fails]
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.edit-in-place.x.ana-sees-roger-in-the-term-clause]
proofs: []
sources:
  - pm:answers.md "Recommended: this plus names on paragraphs."
  - fe:data/liveSync.ts "export function namesByBlock(others: Presence[], me: string | undefined, nameOf: (userId: string) => string | null): Map<string, string[]> {"
  - fe:clavia/intake/LiveDocEditor.tsx "op: 'leave'"
  - be:entities/WORKFLOW_DEFINITION/6aed86143cbd706b6910fa8f_21.json "15 s per session"
```

Who is where comes from `Legal Document | Presence` (`backend/docs/automations/legal-document-presence.md`),
called on the same 5-second round with the paragraph the cursor is in, and with `leave` when the
editor closes. When it cannot be read, no names are shown. Live typing with other people's cursors
is not built (pm:answers.md "Live typing with cursors (like Google Docs) is not planned.").

#### legal-document.edit-in-place.r.typed-text-stays-on-its-version · Words typed into a version stay on it when an upload replaces the text
**When** a new version is uploaded to a document whose live doc holds words typed in place since the version before, **the system shall**, before the upload replaces the live doc's text, keep those words on the version they were typed into, with who typed them last and when, and **shall not** make a version of them or change any version's number; that version **shall** then show "Edited in place by <name>" on that version's one row in the version menu, and that row **shall** open it, read only, with the words typed into it; the menu **shall not** list them as a second v<n>; Download, Open in Word and Compare of that version **shall** use the words typed into it, and its line **shall** offer Show as uploaded and back (LB-590). Not built yet: the planned shape is a platform version snapshot of the live doc, taken by the upload before it replaces the text, kept on that version as `edits` (`docVersion`, `revision`, `by` with `userId` and `name`, `at`).

```rule
id: legal-document.edit-in-place.r.typed-text-stays-on-its-version
ears: event
uses: [legal-document.f.versions, legal-document.f.artifact-id, legal-document.f.last-edited]
cases: [changed-while-open]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-04.typed-text-stays-on-its-version
questions: [q.legal-document-typed-text-before-upload]
examples: [legal-document.edit-in-place.x.an-upload-after-typing]
proofs: []
sources:
  - pm:answers.md "no new version for the edit but it should save it for that edit"
  - pm:answers.md "the typed text is stored on the version it was typed into, no new version"
  - pm:answers.md "a new version comes only from a user's own act"
  - pm:request-2026-11-12-lb-590-one-v1.md "the inline edit is made that is the new v1 and only that should be shown"
```

Once every version is editable (feat.every-version-editable), a version added since keeps its own
editable doc, so an upload replaces no version's text and this rule is left for the last version
stored before then, which has the document's one live doc; what becomes of it is
legal-document.add.r.the-last-version-stored-before.

#### legal-document.edit-in-place.r.a-failed-snapshot-does-not-stop-the-upload · When the typed words cannot be kept, the upload
**If** the snapshot of the typed words fails while a new version is uploaded, **then the system shall** do what q.legal-document-typed-text-snapshot-fails decides. The build plans to let the upload go through and say that the typed words were not kept. Not built yet.

```rule
id: legal-document.edit-in-place.r.a-failed-snapshot-does-not-stop-the-upload
ears: unwanted
uses: [legal-document.f.versions]
cases: [call-fails]
states: [legal-document.s.live]
status: unknown
decision: none
questions: [q.legal-document-typed-text-snapshot-fails-restated]
examples: [legal-document.edit-in-place.x.the-snapshot-fails]
proofs: []
sources:
  - pm:answers.md "no new version for the edit but it should save it for that edit"
```

#### legal-document.edit-in-place.r.compare-with-edits · "v<n> with edits" in Compare
**When** a person opens Compare on a document whose version holds words typed in place, **the system shall** do what q.legal-document-compare-with-edits decides. Not in the first build of legal-document.edit-in-place.r.typed-text-stays-on-its-version; a follow-up.

```rule
id: legal-document.edit-in-place.r.compare-with-edits
ears: event
uses: [legal-document.f.versions]
cases: [copy]
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.edit-in-place.x.compare-offers-the-edits]
proofs: []
sources:
  - pm:answers.md "also show here compare take reference form clavia main"
```

#### legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval · Leaving after editing a version that waits for approval asks whether to restart it
**When** a person who typed into a version leaves the document (closes the pane, switches to another document or version, or leaves the page) and that version has an approval waiting, **the system shall** ask "v<n> is waiting for approval from <names>. You edited it. Restart the approval?" with Restart approval and Keep it; Restart approval **shall** withdraw the waiting ask, which tells the approvers it was withdrawn, and then ask the same people again on the same version, both through `Legal Document | Approval`, and Keep it **shall** change nothing. A person who leaves without typing **shall not** be asked. Not built yet.

```rule
id: legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval
ears: event
uses: [legal-document.f.versions]
cases: [time]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-04.leaving-after-edits-asks-to-restart-an-approval
questions: [q.legal-document-restart-approval-on-leave]
examples: [legal-document.edit-in-place.x.leaving-asks-to-restart-the-approval]
proofs: []
sources:
  - pm:answers.md "when user is done editing and that version is waiting for approval, then ask the user to restart the approval"
  - pm:answers.md "done editing = when they leave the document (close the pane, switch document or version, leave the page) after edits"
  - be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json "withdrew the approval asked for"
```

#### legal-document.edit-in-place.r.restart-approval-after-a-closed-tab · A person who closes the tab or reloads after editing a version waiting for approval
**When** a person who typed into a version that has an approval waiting closes the browser tab or reloads the page, so the page's own question cannot show, **the system shall** keep on that version's entry an "ask at next open" mark naming that person, one per person per version, and the next time that person opens that request, on any device, while the approval still waits, **shall** ask "v<n> is waiting for approval from <names>. You edited it. Restart the approval?" with Restart approval and Keep it, as legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval does; nothing **shall** be sent to the approvers until they pick Restart approval. Once the person picks, or the approval is answered, the mark **shall** be cleared and nothing asked; every writer of the version list **shall** keep the mark it does not change, and a document delete **shall** erase it with the version entry. This holds on every editable version, not only the newest. Not built yet.

```rule
id: legal-document.edit-in-place.r.restart-approval-after-a-closed-tab
ears: event
uses: [legal-document.f.versions]
cases: [time]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-11.a-closed-tab-asks-at-the-next-open
questions: [q.legal-document-restart-approval-on-tab-close, q.legal-document-restart-approval-ask-is-stored]
examples: [legal-document.edit-in-place.x.closing-the-tab-after-edits]
proofs: []
sources:
  - pm:answers.md "ask it the next time they open that request"
  - pm:answers.md "cleared when the approval is answered or the person picks, and erased with the document"
  - pm:answers.md "done editing = when they leave the document (close the pane, switch document or version, leave the page) after edits"
```

#### legal-document.edit-in-place.r.every-version-added-since-is-typed-into · Every older version is typed into like the newest, the versions stored before included
**When** a person who may edit opens an older version once every version is editable — one added since, or one stored before, which is first given its own editable doc (legal-document.add.r.each-new-version-gets-its-own-editable-doc) — **the system shall** show it editable in place exactly as the newest version is shown (legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place), with the same toolbar, and **shall** save what is typed into that version's own editable doc alone, so no other version changes; two people typing into the same version **shall** meet legal-document.edit-in-place.r.a-clash-asks-whose-words-stay as on the newest, and two people on two different versions **shall not** meet a clash, since each version has its own doc. Not built yet: today every older version is shown read only.

```rule
id: legal-document.edit-in-place.r.every-version-added-since-is-typed-into
ears: event
uses: [legal-document.f.versions, legal-document.f.artifact-id]
cases: [who-may, same-time]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-09.every-version-is-editable-the-stored-before-included
questions: [q.legal-document-every-version-is-editable-independently]
examples: [legal-document.edit-in-place.x.ana-fixes-a-word-in-v1, legal-document.edit-in-place.x.ana-and-roger-on-two-versions]
proofs: []
sources:
  - pm:request-2026-11-10-every-version-editable.md "every version is editable and user can perform all the actions as in the latest version"
  - pm:request-2026-11-09-versioning-five-rulings.md "all the version shoud be editable and user can perform actions independently"
  - pm:answers.md "every version of a document is editable, the versions stored before included"
```

#### legal-document.edit-in-place.r.typing-into-an-older-version-makes-no-version · Typing into an older version keeps it that version; a new version still comes after the newest
**When** words are typed into an older version, **the system shall** keep them on that version: it **shall not** add a version, change any version's number or change the current version, and the version **shall** stay editable once its words are saved; a new version **shall** still be added only by an upload, as the next number after the newest, whichever version is on show (legal-document.add.r.a-new-version-is-the-next-after-the-newest). Not built yet.

```rule
id: legal-document.edit-in-place.r.typing-into-an-older-version-makes-no-version
ears: event
uses: [legal-document.f.versions, legal-document.f.current-version]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-10.every-version-stays-editable-when-saved
questions: [q.every-version-editable-saving]
examples: [legal-document.edit-in-place.x.ana-fixes-a-word-in-v1]
proofs: []
sources:
  - pm:answers.md "every version stays editable, and Save version still adds the next version from the newest"
```

#### legal-document.edit-in-place.r.an-edit-clears-the-versions-approval · An edit to an approved version clears its approval
**When** a save made on the request page changes the words of a version that is approved, on the newest version or an older one, whether typed in place, applied or undone from a card, or settled by accepting or rejecting a change, **the system shall** clear that version's approval, so the version no longer shows as approved; **when** that version has an approval waiting instead, the person who edited it on the page **shall** be asked to restart it when they leave the document, as legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval says, on an older version as on the newest. What a Word session's edits do to an approved version is legal-document.edit-in-place.r.a-word-edit-and-an-approved-version. A change Clavia proposes from a chat is a tracked change that waits for legal (legal-document.propose-edits-by-chat), so it is the accept of it that clears the approval. Not built yet: today an edit never touches an approval.

```rule
id: legal-document.edit-in-place.r.an-edit-clears-the-versions-approval
ears: event
uses: [legal-document.f.versions]
cases: []
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-10.an-edit-clears-a-versions-approval
questions: [q.every-version-editable-approvals]
examples: [legal-document.edit-in-place.x.an-edit-clears-v2s-approval]
proofs: []
sources:
  - pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart"
  - pm:answers.md "an apply or an undo is an edit of the document and writes what typing writes"
```

#### legal-document.edit-in-place.r.a-word-edit-and-an-approved-version · A Word session's edits clear an approved version's approval
**When** a Word session's edits come back into a version that is approved, **the system shall** clear that version's approval, as any edit does (legal-document.edit-in-place.r.an-edit-clears-the-versions-approval), with the line of legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval, and **shall not** ask anybody to restart anything; a waiting approval stays as it is after a Word edit (dec.2026-11-03.an-edit-asks-before-restarting-an-approval). Not built yet.

```rule
id: legal-document.edit-in-place.r.a-word-edit-and-an-approved-version
ears: event
uses: [legal-document.f.versions, legal-document.f.editor-file]
cases: [outside]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-11.a-word-edit-clears-an-approval
questions: [q.legal-document-edit-in-place-a-word-edit-and-an-approval]
examples: [legal-document.edit-in-place.x.roger-edits-approved-v2-in-word]
proofs: []
sources:
  - pm:answers.md "yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything"
  - pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart"
```

#### legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval · A cleared approval writes one Activity line and tells nobody
**When** an edit clears a version's approval (legal-document.edit-in-place.r.an-edit-clears-the-versions-approval), **the system shall** write one line on the request's Activity saying that the edit cleared that version's approval, naming the version (v<n>), and **shall** send no message to anybody, the approvers included. Not built yet.

```rule
id: legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval
ears: event
uses: [legal-document.f.versions]
cases: [outside]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody
questions: [q.legal-document-edit-in-place-a-cleared-approval-who-is-told]
examples: [legal-document.edit-in-place.x.who-hears-of-the-cleared-approval]
proofs: []
sources:
  - pm:answers.md "one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody"
  - pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart"
```

#### legal-document.edit-in-place.r.an-older-versions-edit-line-names-it · An edit to an older version writes the usual edited line, naming the version
**When** a save writes words into an older version, **the system shall** write the usual edited line on the request's Activity, "edited <title> in place", pointing at the version that was edited, not the current one, and naming it by its number, v<n>, under the burst rule of legal-document.edit-in-place.r.each-save-records-its-editor. Not built yet.

```rule
id: legal-document.edit-in-place.r.an-older-versions-edit-line-names-it
ears: event
uses: [legal-document.f.versions]
cases: [time]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy
questions: [q.every-version-editable-history-and-delete]
examples: [legal-document.edit-in-place.x.ana-fixes-a-word-in-v1]
proofs: []
sources:
  - pm:answers.md "an edit to an older version writes the usual edited line naming the version"
```

#### legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document · One edited line per person per version per 10 minutes; an older version sets the last editor
**When** one person edits two versions of the same document within 10 minutes, **the system shall** write one edited line per person per version per 10 minutes, so each line names one version, and **shall** set the document's last editor on a save into an older version as on any save. Not built yet.

```rule
id: legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document
ears: event
uses: [legal-document.f.versions, legal-document.f.last-edited]
cases: [time]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-11.one-edit-line-per-version
questions: [q.legal-document-edit-in-place-burst-per-version]
examples: [legal-document.edit-in-place.x.ana-edits-v1-and-v3-in-one-burst]
proofs: []
sources:
  - pm:answers.md "one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save"
  - pm:answers.md "an edit to an older version writes the usual edited line naming the version"
  - pm:answers.md "one per editing burst: one Activity line per person per document per 10 minutes of editing"
```

#### legal-document.edit-in-place.r.a-word-edit-line-per-version · The Word edited line is one per person per version per 10 minutes, naming the version
**When** a Word session's edits come back into a version, once every version is editable, **the system shall** write at most one "edited <title> in Word" line on the request's Activity per person per version per 10 minutes, naming the version (v<n>), with one burst key (person, document, version) shared by the pane's timed sync and the close, as the page's edited line does (legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document). For a document whose versions are all editable this replaces the per-document burst of dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting; who the line credits is unchanged. Not built yet.

```rule
id: legal-document.edit-in-place.r.a-word-edit-line-per-version
ears: event
uses: [legal-document.f.versions, legal-document.f.last-edited]
cases: [time]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-11-11.a-word-edit-line-per-version
questions: [q.legal-document-word-edit-line-per-version]
examples: [legal-document.edit-in-place.x.roger-edits-v2-and-v3-in-word]
proofs: []
sources:
  - pm:answers.md "one Word line per person per version per 10 minutes, naming the version, as the page line does"
  - pm:answers.md "an edit to an older version writes the usual edited line naming the version"
```

#### legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file · Every version is shown as its Word file, read only; edits are made in Word
**When** a person opens a version of a request's document, **the system shall** show that version's Word file read only, drawn as Word draws it, and **shall** take no typing on the page; every edit **shall** be made in Word (Open in Word). Download, Compare, Email with Outlook, the version list and the comments pane stay.

```rule
id: legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file
ears: event
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-13.the-request-document-is-view-only
questions: [q.legal-document-view-only-docx-preview]
examples: [legal-document.edit-in-place.x.ana-reads-v2-and-edits-in-word]
proofs: []
sources:
  - pm:answers.md "the request page shows each version's Word file read only, and every edit is made in Word (Open in Word)"
  - fe:clavia/intake/VersionDocxView.tsx "<DocxView"
  - fe:clavia/intake/documentEditing.ts "export const DOCUMENT_EDITING: boolean = import.meta.env.VITE_DOCUMENT_EDITING === '1'"
```

#### legal-document.edit-in-place.r.the-latest-edits-show-on-their-own · The latest edits show on their own, as soon as they reach the app
**When** the live doc behind the version on show moves past the Word file on show (Word's edits brought in by the sync, Clavia's applied edits), **the system shall** make the Word file with the latest words and show it in place of the one on show, with no click, a few seconds after the edits stop (4 seconds, or 10 while the version is open in Word); **shall** keep the file on show, under the line "Updating to the latest edits…", until the new one is drawn; **shall** make at most one file at a time and one per person per revision; and, when the make fails, **shall** keep the file on show and say "The latest edits couldn’t be shown: <reason>", with Try again. While the live doc has not moved, the stored upload is shown, with its own headers, footers and fonts; the made file is rebuilt from the app's words and loses them. The pane asks the live doc's revision every 12 seconds while it is in view (waiting longer after failed reads, up to 2 minutes), at once when the tab is shown or focused again, and never while it is hidden; a file made for a person is used again after a reload of the same tab. The request page and the panel beside a chat both follow it.

```rule
id: legal-document.edit-in-place.r.the-latest-edits-show-on-their-own
ears: event
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-14.the-latest-edits-show-on-their-own
questions: [q.legal-document-latest-edits-show-on-their-own]
examples: [legal-document.edit-in-place.x.ana-sees-bens-word-edit-without-a-click]
proofs: []
sources:
  - pm:answers.md "show as soon as changes are done"
  - fe:clavia/intake/versionDocx.ts "export class LiveFollower"
  - fe:clavia/intake/versionDocx.ts "export const FOLLOW_POLL_MS = 12_000"
  - fe:clavia/intake/versionDocx.ts "export const UPDATING_LINE = 'Updating to the latest edits…'"
```

#### legal-document.edit-in-place.r.a-files-own-word-comments-are-not-drawn · A Word file's own comments are not drawn; threads are read in the comments list
**The system shall** draw none of the comments written inside a version's Word file in the view; a document's threads **shall** be read in the comments list beside it.

```rule
id: legal-document.edit-in-place.r.a-files-own-word-comments-are-not-drawn
ears: ubiquitous
uses: []
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-13.the-request-document-is-view-only
questions: [q.legal-document-view-only-word-comments]
examples: [legal-document.edit-in-place.x.ana-reads-v2-and-edits-in-word]
proofs: []
sources:
  - pm:answers.md "a Word file's own comments are not drawn in the view; they are read in the comments list"
  - fe:clavia/shared/docxView/render.ts "renderComments: false,"
```

#### legal-document.edit-in-place.r.no-selection-or-highlight-on-the-word-view · On a version drawn as its Word file, no question about selected words and no Playbook clause highlight
**While** a version is drawn as its Word file, **the system shall** offer no Ask Clavia question about the words selected on the page and draw no Playbook clause highlight on it; the PM accepted this loss for now.

```rule
id: legal-document.edit-in-place.r.no-selection-or-highlight-on-the-word-view
ears: state
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-13.the-request-document-is-view-only
questions: [q.legal-document-view-only-ask-and-playbook-on-the-file]
examples: [legal-document.edit-in-place.x.ana-reads-v2-and-edits-in-word]
proofs: []
sources:
  - pm:answers.md "on a version drawn as its Word file, Ask Clavia about selected words and the Playbook clause highlight stop working"
  - fe:clavia/intake/documentPane.ts "if (!editing) return !s.drawsWord && s.hasBlocks"
```

#### legal-document.edit-in-place.r.tracked-changes-shown-to-everyone · Who sees a version's tracked changes in the view
**When** a person opens a version drawn as its Word file, **the system shall** draw every tracked change the version holds, inserted words and deleted words alike, for everyone who can open the version: the legal side, the requester and the deal team, on the newest version and on every older one. Pointing at a change **shall** show who made it and when. Nobody sees a version's words without its marks. Decided by dec.2026-11-14.every-versions-tracked-changes-show-to-everyone; the build on main does this.

```rule
id: legal-document.edit-in-place.r.tracked-changes-shown-to-everyone
ears: event
uses: [legal-document.f.artifact-id]
cases: [who-may]
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-14.every-versions-tracked-changes-show-to-everyone
questions: [q.legal-document-view-only-tracked-changes-for-everyone]
examples: [legal-document.edit-in-place.x.sam-opens-v2-with-bens-change]
proofs: [proof.sam-and-priya-see-bens-change-on-v1-and-v2]
sources:
  - pm:answers.md "every version's tracked changes show to everyone who can open it, older versions and the people who asked for the work included, and pointing at a change shows its author and date"
  - pm:request-2026-11-11-view-only-docx-preview.md "we will be keeping the tracking on right now always"
  - fe:clavia/shared/docxView/render.ts "renderChanges: true,"
```

#### legal-document.edit-in-place.r.the-word-view-draws-moved-words · Words moved in the file are drawn struck where they left and marked where they went
**When** a version drawn as its Word file holds words moved as a tracked change, **the system shall** draw them struck through in red where they left and underlined in green where they went, as it draws a deletion and an insertion, and **shall** say on hover "Moved from here by <author> on <date>" and "Moved here by <author> on <date>"; no moved words **shall** be lost and no empty list item **shall** be left where they were.

```rule
id: legal-document.edit-in-place.r.the-word-view-draws-moved-words
ears: event
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-14.the-word-view-draws-moves-and-page-numbers
questions: [q.legal-document-word-view-close-to-word]
examples: [legal-document.edit-in-place.x.ana-reads-a-redline-with-a-moved-clause]
proofs: []
sources:
  - pm:answers.md "the Word view draws moved text where it left and where it went"
  - pm:request-2026-11-14-word-view-fidelity.md "the tracked changes if any in the uploaded doc should be as tracked change in the doc"
  - fe:clavia/shared/docxView/wordMarkup.ts "export function convertMoves(xml: string): string {"
  - fe:clavia/shared/docxView/changeAuthors.ts "from: 'Moved from here', to: 'Moved here'"
```

#### legal-document.edit-in-place.r.the-word-view-numbers-each-page · Each drawn page carries its own page number
**When** a version is drawn as its Word file, **the system shall** write in each page's header and footer that page's own number where the file asks for the page number, the page count where it asks for the number of pages, and the section's page count where it asks for that; a section that restarts its numbering **shall** restart it, and a number **shall** be written in the file's chosen form (digits, roman, letters, or "- 1 -").

```rule
id: legal-document.edit-in-place.r.the-word-view-numbers-each-page
ears: event
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-14.the-word-view-draws-moves-and-page-numbers
questions: [q.legal-document-word-view-close-to-word]
examples: [legal-document.edit-in-place.x.ana-reads-a-redline-with-a-moved-clause]
proofs: []
sources:
  - pm:answers.md "gives each page its own page number"
  - fe:clavia/shared/docxView/pageNumbers.ts "export function pageNumbers(pageSections: number[], sections: SectionNumbering[], begins?: number[][]): number[] {"
```

#### legal-document.edit-in-place.r.the-word-view-draws-no-empty-page · No empty page where Word saved a page break twice
**When** a version is drawn as its Word file, **the system shall** draw no empty page where the file starts a new page twice with nothing between (a manual page break followed by the mark Word saves where a page began, or by a paragraph set to start a page); two manual page breaks in a row still draw the empty page Word shows.

```rule
id: legal-document.edit-in-place.r.the-word-view-draws-no-empty-page
ears: event
uses: [legal-document.f.artifact-id]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-11-14.the-word-view-draws-moves-and-page-numbers
questions: [q.legal-document-word-view-close-to-word]
examples: [legal-document.edit-in-place.x.ana-reads-a-redline-with-a-moved-clause]
proofs: []
sources:
  - pm:answers.md "and draws no empty page"
  - fe:clavia/shared/docxView/wordMarkup.ts "export function dropDoubledPageBreaks(documentXml: string, stylesXml: string): string {"
```

## 3. Examples

```example
id: legal-document.edit-in-place.x.a-lawyer-fixes-a-word
rules: [legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place, legal-document.edit-in-place.r.words-save-a-moment-after-typing-stops, legal-document.edit-in-place.r.typing-makes-no-version, legal-document.edit-in-place.r.each-save-records-its-editor]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA has v2, added after 2 Nov, so it has a live doc
  - Ana holds the Legal access role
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
  - Priya is on RQ-1750's deal team on the business side, on the Non-Legal side (the Non-Legal access role), whatever her level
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
  - the table is drawn as a table, its header row and cells as in the file, never as its markdown `|` marks
  - the table cannot be typed into
  - Enter starts a new paragraph under "Payment terms:", and "Late fees" is bold, as the words it was typed next to
  - read back: after the page is opened again, the new paragraph is there, bold, between "Payment terms:" and the table
proof: none
```

```example
id: legal-document.edit-in-place.x.a-numbered-clause-keeps-its-number
rules: [legal-document.edit-in-place.r.paragraphs-and-headings-only]
case: n/a: the main path, not a case
states: []
given:
  - the Northwind NDA's newest version has clause "3. Confidentiality" after clause 2's paragraph of body text
when: Ana opens the NDA, then types "mutual " into clause 3
then:
  - the clause reads "3. Confidentiality", as in the file, never "1. Confidentiality"
  - read back: after the page is opened again, it still reads "3. mutual Confidentiality"
proof: none
```

```example
id: legal-document.edit-in-place.x.a-centred-title-and-a-hanging-clause
rules: [legal-document.edit-in-place.r.the-page-follows-the-files-layout]
case: n/a: the main path, not a case
states: []
given:
  - the Northwind NDA's Word file has its title "MUTUAL NON-DISCLOSURE AGREEMENT" centred
  - its clause "The Recipient shall keep the Information secret." is justified, indented 0.5 inch, with a hanging first line
when: Ana opens the NDA's newest version, then types "strictly " before "secret" in that clause
then:
  - the title is drawn centred, as in the file
  - the clause is drawn justified, indented 0.5 inch, its first line hung out, as in the file
  - opening the page saves nothing: an untouched paragraph is never written for its look alone
  - read back: after the page is opened again, the clause reads "The Recipient shall keep the Information strictly secret." and is still justified and indented, its first line hung out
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
id: legal-document.edit-in-place.x.a-paste-over-the-limit-is-refused
rules: [legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused]
case: too-many
states: [legal-document.s.live]
given:
  - Ana is typing into the Northwind NDA on the request page, and the document is just under the 4 MB limit
when: Ana pastes a long clause from another document, and the words she pastes would take it over the limit
then:
  - nothing is added: the document reads exactly as it did before the paste
  - the page says "That paste would take the document over the 4 MB limit, so nothing was added." with no Try again
  - the page keeps taking typing, and Ana's next save writes her words as usual
  - read back: the document pane shows the same words as before the paste
proof: none
```

```example
id: legal-document.edit-in-place.x.open-in-word-elsewhere
rules: [legal-document.edit-in-place.r.word-and-the-page-edit-at-once]
case: same-time
states: [legal-document.s.live]
given:
  - Roger has the Northwind NDA open in Word
when: Ana opens it on the request page and fixes the notice period while Roger reworks the term clause in Word
then:
  - Ana types into the page as she would with no Word session open, and her words save as usual
  - when Roger's Word copy comes back, it is merged with what Ana typed; had both changed one paragraph, Ana would be offered Use theirs or Keep mine on it
  - Ana's typing saves and the editor stays while Roger's session is open (LB-507), and Roger's term clause reaches her open page within seconds of being merged, with no redraw
  - read back: the request page, reopened after Roger's copy comes back, shows one document carrying both Ana's notice period and Roger's term clause
proof: none
```

```example
id: legal-document.edit-in-place.x.roger-sees-anas-clause-arrive
rules: [legal-document.edit-in-place.r.others-saved-words-reach-the-page]
case: same-time
states: [legal-document.s.live]
given:
  - Ana and Roger both have the Northwind NDA's newest version open on the request page
  - Roger's caret is in the notices clause, where he is typing
when: Ana changes the term clause to "three years", and it saves
then:
  - within about 5 seconds Roger's page shows "three years" in the term clause, and his caret and his words in the notices clause are untouched
  - had Ana changed the notices clause instead, Roger's words there would stay, and his save would offer Use theirs or Keep mine
  - read back: Roger reloads the page, and the term clause reads "three years"
proof: none
```

```example
id: legal-document.edit-in-place.x.word-and-ana-change-the-term-clause
rules: [legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it]
case: same-time
states: [legal-document.s.live]
given:
  - Roger has the Northwind NDA open in Word and changes the term clause to "eighteen months"
  - Ana changes the same clause to "three years" on the request page, and it saves
when: Roger's Word text is merged
then:
  - the term clause keeps "three years", and shows "Changed in Word by Roger" with Use Word's and Keep this
  - Use Word's puts "eighteen months" on the clause; Keep this leaves "three years"; either way the line goes
  - read back: after a reload the line is gone and the clause reads what Ana chose
proof: none
```

```example
id: legal-document.edit-in-place.x.ana-sees-roger-in-the-term-clause
rules: [legal-document.edit-in-place.r.names-on-paragraphs]
case: same-time
states: [legal-document.s.live]
given:
  - Ana and Roger, both lawyers, have the Northwind NDA's newest version open
when: Roger clicks into the term clause
then:
  - within about 5 seconds Ana's page shows "Roger" beside the term clause, and Roger's shows no name of his own
  - when Roger moves to the notices clause, his name moves with him; when he closes the document, it goes
  - read back: a requester reading the same document sees no names
proof: none
```

```example
id: legal-document.edit-in-place.x.an-upload-after-typing
rules: [legal-document.edit-in-place.r.typed-text-stays-on-its-version]
case: changed-while-open
states: [legal-document.s.live]
given:
  - the Northwind NDA's newest version is v4, and Ana changed "two years" to "three years" in it in place
when: Roger uploads v5 from the counterparty
then:
  - the version menu ends at v5; no other version was added
  - v4 shows "Edited in place by Ana"
  - read back: opening v4 as "v4 with edits" shows "three years", read only
proof: none
```

```example
id: legal-document.edit-in-place.x.the-snapshot-fails
rules: [legal-document.edit-in-place.r.a-failed-snapshot-does-not-stop-the-upload]
case: call-fails
states: [legal-document.s.live]
given:
  - Ana changed "two years" to "three years" in v4 in place
when: Roger uploads v5, and the snapshot of v4's typed words fails
then:
  - what happens waits on q.legal-document-typed-text-snapshot-fails-restated; the planned build adds v5 and says the typed words were not kept
proof: none
```

```example
id: legal-document.edit-in-place.x.compare-offers-the-edits
rules: [legal-document.edit-in-place.r.compare-with-edits]
case: copy
states: [legal-document.s.live]
given:
  - v4 shows "Edited in place by Ana", and v5 was uploaded after it
when: Ana opens Compare
then:
  - a version with typed edits can be picked, as a side of its own, under q.legal-document-compare-with-edits answered on 2026-11-19
  - read back: Compare's list of versions shows whether "v4 with edits" is offered
proof: none
```

```example
id: legal-document.edit-in-place.x.leaving-asks-to-restart-the-approval
rules: [legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval]
case: time
states: [legal-document.s.live]
given:
  - v4 of the Northwind NDA is waiting for approval from Priya
  - Ana types into v4 and it saves
when: Ana closes the document pane
then:
  - she is asked "v4 is waiting for approval from Priya. You edited it. Restart the approval?"
  - Restart approval stops the old ask and asks Priya again on v4; Keep it leaves it waiting
  - read back: after Restart approval, v4's approval shows a new ask to Priya
proof: none
```

```example
id: legal-document.edit-in-place.x.closing-the-tab-after-edits
rules: [legal-document.edit-in-place.r.restart-approval-after-a-closed-tab]
case: time
states: [legal-document.s.live]
given:
  - v4 of the Northwind NDA is waiting for approval from Priya
  - Ana types into v4 and it saves
when: Ana closes the browser tab, and later opens the request again while Priya has not answered
then:
  - Ana is asked "v4 is waiting for approval from Priya. You edited it. Restart the approval?" with Restart approval and Keep it
  - Priya's ask on v4 is unchanged, and nothing is sent to her, until Ana picks Restart approval
proof: none
```

```example
id: legal-document.edit-in-place.x.roger-edits-v2-and-v3-in-word
rules: [legal-document.edit-in-place.r.a-word-edit-line-per-version]
case: time
states: [legal-document.s.live]
given:
  - v2 and v3 of the Northwind NDA, both added after every version became editable, are each open in Word for Roger as their own file
when: Roger edits v2, closes it, then edits v3 and closes it, all within 10 minutes
then:
  - the request's Activity has two "edited Northwind NDA in Word" lines by Roger, one naming v2 and one naming v3
  - read back: a second edit of v2 within the same 10 minutes adds no third line
proof: none
```

```example
id: legal-document.edit-in-place.x.the-pane-carries-a-clause-both-ways
rules: [legal-document.edit-in-place.r.with-the-clavia-pane-open-word-and-the-page-meet-in-seconds, legal-document.edit-in-place.r.the-page-asks-for-a-sync-while-word-is-open, legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name]
case: same-time
states: [legal-document.s.live]
given:
  - Roger has RQ-1750's Northwind NDA open in Word for the web, with the Clavia pane open
  - Ana has the same document open on the request page, which shows "Editing in Word since … by Roger"
when: Ana changes "two years" to "three years" in the term clause; then Roger types "(non-exclusive)" into the purpose clause in Word
then:
  - within about 2 to 4 seconds of Ana's save, Word shows "three years" as a tracked change, credited to Roger, with Ana's page showing her as its author (dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name)
  - within about 6 to 8 seconds of Roger stopping, Ana's page shows "(non-exclusive)" in the purpose clause, without drawing the page again
  - if Roger's cursor is in the term clause when Ana saves, Word gets her change on the first round after he moves out of it
  - read back: Roger closes the pane, Ana changes the clause again, and Word does not show it until the document is next opened in Word
proof: none
```

```example
id: legal-document.edit-in-place.x.ana-fixes-a-word-in-v1
rules: [legal-document.edit-in-place.r.every-version-added-since-is-typed-into, legal-document.edit-in-place.r.typing-into-an-older-version-makes-no-version, legal-document.edit-in-place.r.an-older-versions-edit-line-names-it]
case: n/a: the older-version path, not a case
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA has v1, v2 and v3, all added after every version became editable
  - Ana holds the Legal access role
when: Ana picks v1 in the version menu, clicks into its term clause and changes "one year" to "two years"
then:
  - v1 is typed into in place, with the toolbar, and the line above the page reads Saving…, then Saved
  - the version menu still ends at v3, and v3 stays the current version
  - the request's Activity has one new "edited Northwind NDA in place" line by Ana, pointing at v1 and naming it v1
  - read back: Ana reloads the request page and opens v1, which reads "two years"; v2 and v3 read as they did before
proof: none
```

```example
id: legal-document.edit-in-place.x.ana-and-roger-on-two-versions
rules: [legal-document.edit-in-place.r.every-version-added-since-is-typed-into]
case: same-time
states: [legal-document.s.live]
given:
  - the Northwind NDA has v2 and v3, both added after every version became editable
  - Ana has v2 open and Roger has v3 open, both on the request page
when: both change the term clause of the version they have open at the same moment
then:
  - both saves land, and neither is offered Use theirs or Keep mine
  - had both had v3 open, the second save would have met the clash of legal-document.edit-in-place.r.a-clash-asks-whose-words-stay
  - read back: v2 reads Ana's words and v3 reads Roger's
proof: none
```

```example
id: legal-document.edit-in-place.x.an-edit-clears-v2s-approval
rules: [legal-document.edit-in-place.r.an-edit-clears-the-versions-approval]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - the Northwind NDA has v2 and v3, both added after every version became editable; Priya approved v2
when: Ana opens v2 and changes "two years" to "three years", and it saves
then:
  - v2 no longer shows as approved in the version menu
  - v3's approval, if it has one, is as it was
  - read back: after a reload v2 shows no approval, and its term clause reads "three years"
proof: none
```

```example
id: legal-document.edit-in-place.x.roger-edits-approved-v2-in-word
rules: [legal-document.edit-in-place.r.a-word-edit-and-an-approved-version]
case: outside
states: [legal-document.s.live]
given:
  - Priya approved v2 of the Northwind NDA, added after every version became editable
when: Roger opens v2 in Word, changes its term clause, and closes Word, so the words come back into v2
then:
  - v2 no longer shows as approved, and nobody is asked to restart anything
  - read back: after a reload, the version menu shows no approval on v2, and v2's term clause reads Roger's words
proof: none
```

```example
id: legal-document.edit-in-place.x.who-hears-of-the-cleared-approval
rules: [legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval]
case: outside
states: [legal-document.s.live]
given:
  - Priya approved v2 of the Northwind NDA
when: Ana's edit to v2 clears that approval
then:
  - the request's Activity gains one line saying the edit cleared v2's approval, naming v2
  - Priya is sent nothing
  - read back: the request's Activity tab, after a reload, shows that one line, and v2 shows no approval
proof: none
```

```example
id: legal-document.edit-in-place.x.ana-edits-v1-and-v3-in-one-burst
rules: [legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document]
case: time
states: [legal-document.s.live]
given:
  - the Northwind NDA has v1 and v3, both added after every version became editable
when: Ana edits v1 at 10:00 and v3 at 10:04
then:
  - the Activity gains two lines by Ana, one naming v1 and one naming v3
  - the document's last editor is Ana, at her 10:04 save
  - read back: the request's Activity tab, after a reload, shows the two lines, each naming its version
proof: none
```

```example
id: legal-document.edit-in-place.x.ana-sees-bens-word-edit-without-a-click
rules: [legal-document.edit-in-place.r.the-latest-edits-show-on-their-own]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA shows v2, its stored Word file, on Ana's request page; nothing has moved since v2 was stored
  - Ben has v2 open in Word for the web
when: Ben changes "30 days" to "45 days" in the term clause, and the sync brings it into the app
then:
  - within the next poll and a few seconds, Ana's pane says "Updating to the latest edits…" over the file she was reading
  - then the pane shows v2 with "45 days", with no click; the file is the one Download gives, without the upload's header and footer
  - if the file cannot be made, the pane keeps what it showed and says "The latest edits couldn’t be shown: <reason>", with Try again
  - read back: Ana reloads the request page and, once the revision is read, v2 shows "45 days" again, made once for her for that revision
proof: none
```

```example
id: legal-document.edit-in-place.x.ana-reads-v2-and-edits-in-word
rules: [legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file, legal-document.edit-in-place.r.a-files-own-word-comments-are-not-drawn, legal-document.edit-in-place.r.no-selection-or-highlight-on-the-word-view]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA has v2, a Word file with one tracked change by Ben and one Word comment
  - Ana holds the Legal access role
when: Ana opens v2 on the request page and clicks into the term clause
then:
  - the pane shows v2 as Word draws it, with no Word comment mark
  - nothing can be typed; Open in Word opens the file in Word for the web
  - opening a clause in the Playbook tab draws no highlight on the page
  - read back: Ana reloads the request page and v2 shows the same Word file, and v2's stored file is unchanged
proof: none
```

```example
id: legal-document.edit-in-place.x.ana-reads-a-redline-with-a-moved-clause
rules: [legal-document.edit-in-place.r.the-word-view-draws-moved-words, legal-document.edit-in-place.r.the-word-view-numbers-each-page, legal-document.edit-in-place.r.the-word-view-draws-no-empty-page]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA has v3, a 6-page Word file where Ben moved clause 4 below clause 6 and put a page break before Schedule 2
  - its footer reads "Page <number>"
  - Ana holds the Legal access role
when: Ana opens v3 on the request page
then:
  - clause 4 shows struck through in red where it was and underlined in green below clause 6; hovering either says "Moved from here by Ben on …" or "Moved here by Ben on …"
  - the footers read Page 1 to Page 6, one number per page
  - the view has 6 pages, none of them empty
  - read back: Ana reloads the request page and v3 shows the same, and v3's stored file is unchanged
proof: none
```

```example
id: legal-document.edit-in-place.x.sam-opens-v2-with-bens-change
rules: [legal-document.edit-in-place.r.tracked-changes-shown-to-everyone]
case: who-may
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA has v2, a Word file with one tracked change by Ben: in the Term clause he struck 'two years' and inserted 'three years'
  - Sam is the requester, not legal
when: Sam opens v2 on the request page
then:
  - Sam sees 'two years' struck and 'three years' inserted, each marked as Ben's
  - pointing at either mark shows Ben's name and the date he made the change
  - read back: Sam reloads the request page and v2 shows the same marks, and v2's stored file is unchanged
proof: proof.sam-and-priya-see-bens-change-on-v1-and-v2
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.edit-in-place~legal-document.l.artifact | legal-document.l.artifact | keep | the platform doc the document names keeps its id and gains the typed words, at a higher revision; on the document row only the last editor changes | legal-document.edit-in-place.r.typing-makes-no-version | decided | see legal-document.edit-in-place.r.typing-makes-no-version |
| legal-document.edit-in-place~legal-activity.l.request | legal-activity.l.request | keep | the request keeps its thread and gains at most one "edited <title> in place" line per person per document per 10 minutes | legal-document.edit-in-place.r.each-save-records-its-editor | decided | see legal-document.edit-in-place.r.each-save-records-its-editor |

## 5. People part way through
None: legal-document has no part-way state, so there is no row. In words, for the people already part
way through something when a version is typed into:
- **Approvers waiting on the version.** Typing does not stop their ask. Leaving after edits asks the
  person whether to ask the approvers again
  (legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval), on an older version
  as on the newest. An approval already given is cleared by the edit
  (legal-document.edit-in-place.r.an-edit-clears-the-versions-approval); nobody is told, and one
  Activity line says so (legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval).
- **Signers.** The version out for signature or signed is read only
  (legal-document.r.the-signing-lock-covers-the-version-sent), so signers are never sent words that
  changed under them; the document's other versions stay editable, and a new version may still not
  land while an envelope is out (legal-request.r.an-envelope-out-blocks-delete-and-new-versions).
- **Someone in Word on the same version.** The page and Word edit at once, and Word's words merge into
  that version (legal-document.edit-in-place.r.word-and-the-page-edit-at-once,
  legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file).
- **A playbook run going on the version.** It finishes on the version it read, and an apply to a
  clause typed into since is refused (legal-document.apply-suggestion.r.a-changed-clause-is-refused).
- **People with a document open when every version becomes editable.** Every version already stored
  then becomes editable too (dec.2026-11-09.every-version-is-editable-the-stored-before-included),
  keeping the words it was stored with: it is given its own editable doc from those words, so nobody
  open on an older version sees its words change. When the doc is made is the developers': LB-561's
  build (PR #506) makes it the first time legal opens that version. What becomes of the version that
  was the newest stored before then, once a new version comes, is
  legal-document.add.r.the-last-version-stored-before.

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
| legal-document.edit-in-place.t.word-clash | screen.request-page.live-doc-word-clash | "Changed in Word by <name>" with Use Word's and Keep this, on the paragraph | Use Word's puts Word's words on the paragraph (or takes it out); Keep this leaves the page's words | legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it | yes |
| legal-document.edit-in-place.t.names | screen.request-page.live-doc-names | the names of the others whose cursor is in a paragraph, beside it | nothing is written; who is where is read every 5 seconds | legal-document.edit-in-place.r.names-on-paragraphs | yes |
| legal-document.edit-in-place.t.lost | screen.request-page.live-doc | "The document is over the 4 MB limit, so the words typed since the last save could not be saved and are lost." or "This document was deleted while you were editing, so the words typed since the last save are lost." | the page stops taking typing; the words are not kept | legal-document.edit-in-place.r.words-a-save-cannot-take-are-lost | yes |
| legal-document.edit-in-place.t.paste-over-limit | screen.request-page.live-doc | "That paste would take the document over the 4 MB limit, so nothing was added." | the paste or drop adds nothing and the document is left exactly as it was; the page keeps taking typing | legal-document.edit-in-place.r.a-paste-over-the-limit-is-refused | yes |
| legal-document.edit-in-place.t.restart-approval | screen.request-page.restart-approval-prompt | "v<n> is waiting for approval from <names>. You edited it. Restart the approval?" with Restart approval and Keep it | Restart approval withdraws the waiting ask, telling the approvers, then asks the same people again on the same version; Keep it changes nothing | legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval | no |
| legal-document.edit-in-place.t.edited-in-place | screen.request-page.version-menu-item | "Edited in place by <name>" under a version whose typed words were kept, and "v<n> with edits" when it is opened | the version's number is unchanged; "v<n> with edits" shows the kept words, read only | legal-document.edit-in-place.r.typed-text-stays-on-its-version | no |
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
id: q.legal-document-the-page-is-closer-to-the-file
blocks: [legal-document.edit-in-place.r.the-page-follows-the-files-layout]
ask: The document on the request page does not look like the uploaded Word file. How close should the editable page come to the file?
options: [keep it as now; editable as now, but closer: clause numbering as in the file, alignment and indents, tables, and the file's tracked changes shown as marks by author, with page layout, headers, footers and fonts left out; show the Word file itself, read only, and edit in Word]
recommended: editable as now, but closer: clause numbering as in the file, alignment and indents, tables, and the file's tracked changes shown as marks by author, with page layout, headers, footers and fonts left out
default_if_no_answer: editable as now, but closer: clause numbering as in the file, alignment and indents, tables, and the file's tracked changes shown as marks by author, with page layout, headers, footers and fonts left out
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: option 2 — pm:answers.md "Editable as now, but closer: clause numbering as in the file, alignment and indents, tables, and the file's tracked changes shown as marks by author". Answered on Atlas LB-506 on 2026-11-06. Carried by dec.2026-11-06.the-page-is-closer-to-the-file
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
status: answered
answer: the recommended option, confirmed as drafted — pm:request-2026-11-05-concurrent-editing.md "this is fine" and pm:answers.md "the recommended option, confirmed as drafted". Answered by the PM, Apoorva Ankit, on 2026-11-05. Carried by legal-document.edit-in-place.r.a-clash-asks-whose-words-stay and legal-document.edit-in-place.r.a-failed-read-or-save-says-why; the Ana-and-Roger example stands
level: main
```

```question
id: q.legal-document-edit-in-place-while-in-word
blocks: [legal-document.edit-in-place.r.word-and-the-page-edit-at-once]
ask: While someone has the document open in Word, should it also be typed into on the request page, so both work at once?
options: [no: read only on the request page while it is open in Word, as the reference does (recommended); yes: both at once, and the Word copy coming back is merged with what was typed here]
recommended: no: read only on the request page while it is open in Word, as the reference does
default_if_no_answer: no: read only on the request page while it is open in Word, as the reference does
door: two-way
who: the PM, Vinay Khatri
status: answered
answer: yes, both at once — the alternative, not the recommended option. Answered by the PM, Apoorva Ankit, on 2026-11-05: pm:request-2026-11-05-concurrent-editing.md "The alternative on the table is both-at-once with the Word copy merged back". The read-only state and its line go, and the app's lock today is the developers' gap (f.2026-11-05-page-still-read-only-while-in-word in prd-work/findings.md). How the merge resolves a paragraph both sides touched she did not say: the per-paragraph clash offer is the natural shape, the mechanics the developers'. Carried by legal-document.edit-in-place.r.word-and-the-page-edit-at-once
level: edge
```

```question
id: q.legal-document-live-sync-and-names-on-paragraphs
blocks: [legal-document.edit-in-place.r.others-saved-words-reach-the-page, legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it, legal-document.edit-in-place.r.names-on-paragraphs]
ask: Word's edits now reach the page within about 30 seconds to 2 minutes, a paragraph both sides changed asks whose words stay, and inside the app other people's saved changes show within a few seconds. Is that enough for "just like native Word", or should each paragraph also show who is editing it? Live typing with cursors is not planned.
options: [this plus names on paragraphs (recommended); this alone]
recommended: this plus names on paragraphs
default_if_no_answer: this alone
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: this plus names on paragraphs, the recommended option — pm:answers.md "Recommended: this plus names on paragraphs." Asked by Naman Kumar and answered on Atlas LB-507 on 2026-11-06. Carried by legal-document.edit-in-place.r.others-saved-words-reach-the-page, legal-document.edit-in-place.r.a-paragraph-word-changed-too-is-settled-on-it and legal-document.edit-in-place.r.names-on-paragraphs
level: main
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

```question
id: q.legal-document-toolbar
blocks: [legal-document.edit-in-place.r.paragraphs-and-headings-only]
ask: Should the document have a formatting toolbar over it, as the reference artifact shows?
options: [yes: Undo, Redo, Bold, Italic, Underline, Strikethrough, Highlight, indent, alignment, Show changes and Track changes (recommended); no toolbar: style only from the words around]
recommended: yes: Undo, Redo, Bold, Italic, Underline, Strikethrough, Highlight, indent, alignment, Show changes and Track changes
default_if_no_answer: yes: Undo, Redo, Bold, Italic, Underline, Strikethrough, Highlight, indent, alignment, Show changes and Track changes
door: two-way
who: Vinay Khatri, who owns Intake
status: answered
answer: the first option — pm:answers.md "we need this edit options in the up toolbar". Carried by dec.2026-11-04.tracked-changes-are-saved-with-the-document
level: main
```

```question
id: q.legal-document-typed-text-before-upload
blocks: [legal-document.edit-in-place.r.typed-text-stays-on-its-version]
ask: Words typed in place make no version. When a new version is uploaded, what becomes of the words typed into the version before?
options: [keep it on that version, with no new version (recommended); make a version of its own first; lose it]
recommended: keep it on that version, with no new version
default_if_no_answer: wait
door: one-way
who: the PM, relayed by Vinay Khatri
status: answered
answer: the first option — pm:answers.md "no new version for the edit but it should save it for that edit". Carried by dec.2026-11-04.typed-text-stays-on-its-version
level: main
```

```question
id: q.legal-document-restart-approval-on-leave
blocks: [legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval]
ask: Save as Version is gone. When is in-place editing done, so the person is asked whether to restart an approval waiting on the version they edited?
options: [when they leave the document after edits (recommended); after each pause in typing; never]
recommended: when they leave the document after edits
default_if_no_answer: wait
door: one-way
who: the PM, relayed by Vinay Khatri
status: answered
answer: the first option — pm:answers.md "when user is done editing and that version is waiting for approval, then ask the user to restart the approval". Carried by dec.2026-11-04.leaving-after-edits-asks-to-restart-an-approval
level: main
```

```question
id: q.legal-document-restart-approval-on-tab-close
blocks: [legal-document.edit-in-place.r.restart-approval-after-a-closed-tab]
ask: When a person closes the browser tab (or reloads) after editing a version waiting for approval, our own question cannot show. What then?
options: [ask it the next time they open that request (recommended); don't ask; show the browser's own "leave page?" warning]
recommended: ask it the next time they open that request
default_if_no_answer: wait
door: one-way
who: the PM, relayed by Vinay Khatri
status: answered
answer: the recommended option — pm:answers.md "ask it the next time they open that request". Apoorva Ankit, Atlas LB-561, 2026-11-11 ("4A"). Recorded as dec.2026-11-11.a-closed-tab-asks-at-the-next-open
level: edge
```

```question
id: q.legal-document-restart-approval-ask-is-stored
blocks: [legal-document.edit-in-place.r.restart-approval-after-a-closed-tab]
ask: The PM chose that a person who typed into a version waiting for approval, and then closed the tab or reloaded, is asked "Restart the approval?" the next time they open that request (dec.2026-11-11.a-closed-tab-asks-at-the-next-open). To ask later, the app must remember that this person edited this version while its approval waited and has not been asked yet. Where is that kept?
options: [a per-person, per-version "ask at next open" mark kept on the version entry, cleared when the approval is answered or the person picks, and erased with the document; kept in the person's own browser storage only, so it is lost on another device or browser; keep today: nothing is stored, so a closed tab never asks]
recommended: a per-person, per-version "ask at next open" mark kept on the version entry, cleared when the approval is answered or the person picks, and erased with the document
default_if_no_answer: keep today: nothing is stored, so a closed tab never asks
door: one-way
level: edge
who: Sujal Aggarwal
status: answered
answer: the recommended option — pm:answers.md "cleared when the approval is answered or the person picks, and erased with the document". Sujal Aggarwal, in chat, 2026-11-11. Recorded as dec.2026-11-11.the-next-open-ask-is-a-mark-on-the-version, carried by legal-document.edit-in-place.r.restart-approval-after-a-closed-tab and legal-document.f.versions
```

```question
id: q.legal-document-typed-text-snapshot-fails
blocks: [legal-document.edit-in-place.r.a-failed-snapshot-does-not-stop-the-upload]
ask: Before an upload replaces the text, the words typed in place are kept on their version. If keeping them fails, what happens to the upload?
options: [the upload goes through and the page says the typed words were not kept (recommended); the upload is refused until the words can be kept]
recommended: the upload goes through and the page says the typed words were not kept
default_if_no_answer: wait
door: one-way
who: the PM, relayed by Vinay Khatri
status: answered
answer: she answered the premise, not the options - pm:answers.md "she answered the premise rather than the two options: every version is its own independent file". On Atlas LB-676 she wrote that every version is its own file so there is no meaning in replacing one text with another. The failure the question asks about is therefore not settled, and is asked again as q.legal-document-typed-text-snapshot-fails-restated. Recorded as dec.2026-11-19.every-version-is-its-own-file.
level: edge
```

```question
id: q.legal-document-typed-text-snapshot-fails-restated
blocks: [legal-document.edit-in-place]
ask: Every version is its own file, so nothing is replaced - but the snapshot of typed words can still fail to save. When it does, does the upload go through?
options: [the upload goes through and the page says the typed words were not kept; the upload is refused until the words can be kept]
recommended: the upload goes through and the page says the typed words were not kept
default_if_no_answer: the upload goes through and the page says the typed words were not kept
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: open
```

```question
id: q.legal-document-compare-with-edits
blocks: [legal-document.edit-in-place.r.compare-with-edits]
ask: Can a version's kept in-place words, "v<n> with edits", be picked in Compare?
options: [yes, as a side of its own in Compare (recommended); no, it is only opened to read]
recommended: yes, as a side of its own in Compare
default_if_no_answer: no, it is only opened to read
door: two-way
who: the PM, Vinay Khatri
status: answered
answer: option A as this page writes them - pm:answers.md "yes, as a side of its own in Compare". She answered it on Atlas LB-671 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position
level: edge
```

```question
id: q.legal-document-edit-in-place-a-cleared-approval-who-is-told
blocks: [legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval]
ask: Once every version is editable, an edit to an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). What does the clear write to the request's Activity, and is anybody told?
options: [one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody (recommended); the same line, and the approvers are told by the app's usual notice, as a withdrawn approval tells them; no line and no message: the version simply no longer shows as approved]
recommended: one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody". Sujal Aggarwal, in chat, 2026-11-11. Recorded as dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody.
```

```question
id: q.legal-document-edit-in-place-a-word-edit-and-an-approval
blocks: [legal-document.edit-in-place.r.a-word-edit-and-an-approved-version]
ask: Once every version is editable, editing an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). Today a Word edit leaves a waiting approval as it is (dec.2026-11-03.an-edit-asks-before-restarting-an-approval). When a Word session's edits come back into an approved version, does that clear its approval too?
options: [yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything (recommended); no: a Word edit leaves the approval as it is, as it leaves a waiting approval]
recommended: yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything". Sujal Aggarwal, in chat, 2026-11-11. Recorded as dec.2026-11-11.a-word-edit-clears-an-approval.
```

```question
id: q.legal-document-edit-in-place-burst-per-version
blocks: [legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document]
ask: Once every version is editable, an edit to an older version writes the usual edited line, naming the version (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy). The burst rule is one line per person per document per 10 minutes. When one person edits two versions of a document within 10 minutes, is that one line or two? And does an edit to an older version set the document's last editor, as any save does today?
options: [one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save (recommended); one line per person per document per 10 minutes as today, naming the version of its first save, and the last editor is set as on any save; one line per person per version, and only an edit to the newest version sets the last editor]
recommended: one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save". Sujal Aggarwal, in chat, 2026-11-11. Recorded as dec.2026-11-11.one-edit-line-per-version.
```

```question
id: q.legal-document-what-the-clavia-pane-writes-is-under-the-word-users-name
blocks: [legal-document.edit-in-place.r.what-the-clavia-pane-writes-is-under-the-word-users-name]
ask: With the Clavia pane open in Word, the page's changes and Clavia's comments reach Word in seconds (LB-535, LB-433). Word only lets the pane write under the name of whoever has Word open: a tracked change Ana typed on the page shows in Word as Roger's, and Ana's reply shows as Roger's with "Ana Ortiz: " in front. Clavia itself keeps Ana as the author. Is that acceptable?
options: [yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies (recommended); no: write the page's changes into Word untracked, so no wrong name is shown, keeping the name in front of comments; no: do not carry the page's changes into an open Word, back to the next Open in Word]
recommended: yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, the recommended option — pm:answers.md "yes: keep it, Clavia shows the true author and Word shows the Word user, with the name in front of comments and replies". Apoorva Ankit, Atlas LB-433, 2026-11-10 ("1>1"). Recorded as dec.2026-11-10.the-clavia-pane-writes-under-the-word-users-name.
level: main
```

```question
id: q.legal-document-word-edit-line-per-version
blocks: [legal-document.edit-in-place.r.a-word-edit-line-per-version]
ask: Should the "edited <title> in Word" line be one per person per version per 10 minutes, naming the version, as the page's edited line now is?
options: [one Word line per person per version per 10 minutes, naming the version, as the page line does; keep today: one Word line per person per document per 10 minutes, naming no version]
recommended: one Word line per person per version per 10 minutes, naming the version, as the page line does
default_if_no_answer: keep today: one Word line per person per document per 10 minutes, naming no version
door: one-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "one Word line per person per version per 10 minutes, naming the version, as the page line does". Apoorva Ankit, Atlas LB-561, 2026-11-11 ("5A"). Recorded as dec.2026-11-11.a-word-edit-line-per-version, carried by legal-document.edit-in-place.r.a-word-edit-line-per-version
```

```question
id: q.legal-document-every-version-is-editable-independently
blocks: [legal-document.edit-in-place.r.every-version-added-since-is-typed-into]
ask: Is every version of a document editable, the versions stored before the feature included, and does a person act on each version on its own?
options: [only versions added once every version is editable keep an editable doc; the versions stored before stay read only (dec.2026-11-10.only-new-versions-get-an-editable-copy) | every version is editable, the stored-before ones included, and each action works on the version on show]
recommended: only versions added once every version is editable keep an editable doc; the versions stored before stay read only (dec.2026-11-10.only-new-versions-get-an-editable-copy)
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: every version is editable — pm:request-2026-11-09-versioning-five-rulings.md "all the version shoud be editable and user can perform actions independently" and pm:answers.md "every version of a document is editable, the versions stored before included". Apoorva Ankit, in chat, 2026-11-09, carried in on 2026-11-11, overriding his own one-way answer of 2026-11-10 that left the stored-before versions read only. The developers owe those versions their editable docs. Recorded as dec.2026-11-09.every-version-is-editable-the-stored-before-included
```

```question
id: q.legal-document-view-only-docx-preview
blocks: [legal-document.edit-in-place.r.every-version-is-shown-as-its-word-file]
ask: Vinay Khatri asked (pm:request-2026-11-11-view-only-docx-preview.md) for the document pane to only show the version's Word file, drawn by docx-preview with the platform's tweaks, read only, and to take out typing in the app where it costs the Word look. That reverses dec.2026-11-03.a-document-is-typed-into-in-place and option 2 of q.legal-document-the-page-is-closer-to-the-file. Should the request page stop editing in place, with every edit made in Word (Open in Word), while Download, Compare and the version list stay? Vinay Khatri added on 2026-11-12 (pm:request-2026-11-11-view-only-docx-preview.md "we are going to only viewing and will allow write later" and "we will be keeping the tracking on right now always"): for now view only, writing later; tracked changes always shown (no hide/clean view). Vinay Khatri added on 2026-11-13 (pm:request-2026-11-11-view-only-docx-preview.md "can we make it hidden for now so that when this requirement comes we dont have to do all this again"): the editor's code is kept, hidden behind one build switch, DOCUMENT_EDITING, off by default; the view-only pane is what everyone sees, and turning the switch on brings today's editing back unchanged.
options: [yes: the pane shows the Word file read only (each version shows its stored file; when the live doc has words the newest version's file lacks, a line says so and Show with latest edits makes the Word file with them, as Download makes it, only on that click; a file's own Word comments are not drawn), and every edit is made in Word; typing in place, Show changes and the Saving line go (recommended, as asked); keep typing in place as decided, and draw the read-only views with the platform's docx-preview tweaks only; a Word view by default with an Edit button that opens today's editor]
recommended: yes: the pane shows the Word file read only (each version shows its stored file; when the live doc has words the newest version's file lacks, a line says so and Show with latest edits makes the Word file with them, as Download makes it, only on that click; a file's own Word comments are not drawn), and every edit is made in Word; typing in place, Show changes and the Saving line go
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the first option (yes) — pm:answers.md "the request page shows each version's Word file read only, and every edit is made in Word (Open in Word)". Carried by dec.2026-11-13.the-request-document-is-view-only
level: main
```

```question
id: q.legal-document-latest-edits-show-on-their-own
blocks: [legal-document.edit-in-place.r.the-latest-edits-show-on-their-own]
ask: Edits made in Word show only after a click today. Show them on their own: made quickly with some page look lost, or the Word copy itself in about a day? Recommended: the Word copy. (Asked of Apoorva Ankit on Atlas LB-506 on 2026-11-14, after Vinay Khatri's ask "the user should be able to see whatever change is being made in the doc inside the app". Today, under dec.2026-11-13.the-request-document-is-view-only, the newest version shows its stored file, and a Word file with the newer edits is made only on a click of Show with latest edits.)
options: [the Word copy itself, read from SharePoint, the page look kept, in about a day (recommended); made quickly from the app's words, some page look lost (headers, footers and fonts), shown on their own as soon as the edits reach the app; keep the click]
recommended: the Word copy itself, read from SharePoint, the page look kept, in about a day
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: on their own, as soon as the edits reach the app — pm:answers.md "show as soon as changes are done". Apoorva Ankit, Atlas LB-506, 2026-11-14. Recorded as dec.2026-11-14.the-latest-edits-show-on-their-own; the Word copy read from SharePoint is left as a later source of the same file
level: main
```

```question
id: q.legal-document-view-only-word-comments
blocks: [legal-document.edit-in-place.r.a-files-own-word-comments-are-not-drawn]
ask: In the view-only pane (q.legal-document-view-only-docx-preview), should a Word file's own comments be drawn? The platform's viewer draws them as 💬 marks with their text on hover. A stored file carries every Word comment written into it, so drawing them would show each one to everyone who opens the version, where Download gives each person only the threads they may read (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned). The draft draws none.
options: [off: no Word comment is drawn in the view; threads are read in the comments pane (recommended, as built); on for the legal side only; on for everyone, each person seeing only the threads they may read, which needs the file made per person on every view]
recommended: off: no Word comment is drawn in the view; threads are read in the comments pane
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the first option (off), in her words "comments list" — pm:answers.md "a Word file's own comments are not drawn in the view; they are read in the comments list". Carried by dec.2026-11-13.the-request-document-is-view-only
level: main
```

```question
id: q.legal-document-view-only-ask-and-playbook-on-the-file
blocks: [legal-document.edit-in-place.r.no-selection-or-highlight-on-the-word-view]
ask: In the view-only pane (q.legal-document-view-only-docx-preview), the Word file sits in a sealed, script-free frame the page cannot read or select in. So Ask Clavia's question about the selected words and its go-to-clause, and the Playbook pane's clause highlight, do nothing on a version drawn as its Word file; they still work on a version shown as plain text. Is that acceptable?
options: [yes: accept the loss while the view is read only; Ask and Playbook answer about the whole document (recommended, as built); no: keep the editor's page under the Ask and Playbook tabs; no: a frame the page can read (same origin, still no scripts), built later]
recommended: yes: accept the loss while the view is read only; Ask and Playbook answer about the whole document
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the first option (yes) — pm:answers.md "on a version drawn as its Word file, Ask Clavia about selected words and the Playbook clause highlight stop working". Carried by dec.2026-11-13.the-request-document-is-view-only
level: main
```

```question
id: q.legal-document-word-view-close-to-word
blocks: [legal-document.edit-in-place.r.the-word-view-draws-moved-words, legal-document.edit-in-place.r.the-word-view-numbers-each-page, legal-document.edit-in-place.r.the-word-view-draws-no-empty-page]
ask: The document view is close to Word but not exact. Moved text is lost, page numbers repeat and some files get empty pages. For Monday, fix these, and test Microsoft's own view in parallel?
options: [yes: fix moved text, page numbers and empty pages in the view for Monday, and test Microsoft's own viewer in parallel (recommended); fix them, and do not test Microsoft's viewer; leave the view as it is for Monday]
recommended: yes: fix moved text, page numbers and empty pages in the view for Monday, and test Microsoft's own viewer in parallel
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the first option (yes), in her words "yes" — pm:answers.md "the Word view draws moved text where it left and where it went, gives each page its own page number, and draws no empty page". Carried by dec.2026-11-14.the-word-view-draws-moves-and-page-numbers
level: main
```

```question
id: q.legal-document-view-only-tracked-changes-for-everyone
blocks: [legal-document.edit-in-place.r.tracked-changes-shown-to-everyone]
ask: In the view-only pane (q.legal-document-view-only-docx-preview), every version's tracked changes are drawn for everyone who can open it, older stored versions and requesters included, following Vinay Khatri's "we will be keeping the tracking on right now always" (pm:request-2026-11-11-view-only-docx-preview.md). On main an older version's Word preview drew none of its tracked changes, and a requester read the live doc with people's tracked edits plain and only Clavia's drawn. Should everyone see every version's tracked changes, with who made each and when?
options: [yes: every version's tracked changes for everyone who can open it, with author and date on hover (recommended, as built); only the legal side sees people's tracked changes, requesters see the words as they now read; older versions drawn without their tracked changes, as on main]
recommended: yes: every version's tracked changes for everyone who can open it, with author and date on hover
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the first option (yes) — pm:answers.md "every version's tracked changes show to everyone who can open it, older versions and the people who asked for the work included, and pointing at a change shows its author and date". Carried by dec.2026-11-14.every-versions-tracked-changes-show-to-everyone
level: main
```

```question
id: q.legal-document-view-only-apply-from-the-tabs
blocks: [legal-document.apply-suggestion.r.apply-writes-into-the-live-document]
ask: With the document view only and every edit made in Word (dec.2026-11-13.the-request-document-is-view-only), should the Playbook and Ask Clavia tabs still Apply a suggestion, Accept a clause's changes or Undo, all of which write into the version's doc from the app? The build refuses them while the document is view only, saying "This document is view only here for now. Open it in Word to edit it."
options: [refuse them while the document is view only, with that line, and apply the suggestion in Word (recommended, as built) | keep Apply, Accept and Undo in the tabs as decided for LB-542, the one way to write from the app]
recommended: refuse them while the document is view only, with that line, and apply the suggestion in Word
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
level: main
```
