---
id: book.answer-legal-document-open-in-editor
kind: generated
title: What happens when someone does this: Open a document in Word or Google Docs
status: generated
---

# What happens when: Open a document in Word or Google Docs

Action `legal-document.open-in-editor`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/open-in-editor.md](../part-4-requests/legal-document/open-in-editor.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Open in Word, or Open in Word (read only) on a locked document" on A request's document beside a chat (the panel's header, drawn for a lawyer or a legal admin only); "Open in Word, or Open in Word (read only) on a locked document" on Request page (the toolbar of the document pane and the document row's ⋯ menu, drawn for a lawyer or a legal admin only. It calls Legal Document | SharePoint `op: "open"` and opens the file in Word for the web, in a new tab; with no SharePoint in the workspace it gives the Word copy instead (legal-document.download). Built in code on feat/lb-561-every-version-editable, not yet proven: the page names the version on show in the call, so that version opens as its own working Word file (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file), built in draft Legal Document | SharePoint v40, not deployed; the deployed one still opens the document's one file. A version stored before every version was editable is given as its own Word file instead (legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file), and the read only label shows, on a locked document, on every version that opens as its working file).
- **Where the code starts it:** `screen.request-page.open-in-word`.
- **Its own rules:** 13 (12 decided, 1 today).
- **Linked things it reaches:** 1 rows. **People part way through:** 2 rows.
- **At a glance:** legal-document.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Open in Word is built (2026-11-01), through Legal Document | SharePoint `op: "open"`; Open in
Google Docs is not built yet (`ours: no-code-yet`). A lawyer or legal admin picks Open in Word (or
Open in Google Docs) on the latest version of a document. Clavia makes the request's own SharePoint or Google
Drive folder the first time anybody opens any of its documents, makes the document's own file
inside that folder the first time that document is opened, and opens it for the caller in a new
tab. A second person opening the same document reuses the same file.

Open in Word opens the exact version the page shows, a comparison included
(legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file, the PM's ruling of
2026-11-09). Once every version is editable (feat.every-version-editable, not built yet), each
version opens as its own working Word file, made the first time that version is opened and reused
after, and the edits made in it come back into that version
(legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file); a version stored
before then is first given its own editable doc (legal-document.add.r.each-new-version-gets-its-own-editable-doc),
so it opens the same way and is no longer given as a copy of itself.

Every Word file is opened and synced through one SharePoint connection of the workspace, not the
request's and not each person's
(legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection). When its
sign-in expires, the Word sync of every document pauses at once
(legal-document.open-in-editor.r.an-expired-sign-in-pauses-every-session), and the request page
says what to do (legal-document.reconnect-editor).

(from [part-4-requests/legal-document/open-in-editor.md](../part-4-requests/legal-document/open-in-editor.md))

## 2. Rules it follows

#### legal-document.open-in-editor.r.a-requests-folder-is-made-once · A request's editor folder is made once and reused by every document on it
**When** a document on a request is opened in an editor and the request has no `editor-folder` yet, **the system shall** create one — on the workspace's connected SharePoint site, or its connected Google shared drive — and **shall** store it on the request, so every later document on that request reuses the same folder.
- Status: decided.
- Example legal-document.open-in-editor.x.first-open-makes-the-folder: Given RQ-1052 has never had any document opened in an editor. When Ana presses Open in Word on the Northwind NDA. Then a SharePoint folder is made for RQ-1052 and stored on the request; a file for the Northwind NDA is made inside that folder, from its current version; the document row shows "Editing in Word since just now by Ana".

#### legal-document.open-in-editor.r.a-documents-file-is-made-once · A document's editor file is made once and reused after
**When** a document is opened in an editor and it has no `editor-file` yet, **the system shall** create one inside the request's folder, from the document's current version, and **shall** reuse the same file on every later open — so a second person opening the same document joins the same file rather than starting a second copy.
- Status: today.
- Example legal-document.open-in-editor.x.second-open-joins-the-first: Given Ana already has the Northwind NDA open in Word, inside RQ-1052's folder. When Roger, also on the request, presses Open in Word on the same document. Then Roger opens the same file Ana has open, not a second copy; the document row shows both names: "Editing in Word since … by Ana, Roger"; read back: reopening the request's folder in SharePoint afterward still shows exactly one file for the Northwind NDA, open to both Ana and Roger.

#### legal-document.open-in-editor.r.a-locked-document-opens-read-only · A locked document opens read only
**When** somebody opens a document that is out for signature or signed, **the system shall** open it read only and **shall** label the control "Open in Word (read only)" rather than refuse it outright, so a locked document may still be read in its native editor without risking a new version on it.
- Status: decided.
- Example legal-document.open-in-editor.x.a-locked-document-opens-read-only: Given the Northwind NDA is out for signature. When Ana presses "Open in Word (read only)". Then the file opens, and Word itself refuses her edits because the file was opened read only; no new version can come from this session.

#### legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download · With no editor connected, Open in Word falls back to a download
**When** the workspace has connected neither SharePoint nor Google Docs, **the system shall** run screen.request-page.download in its place rather than show a control that cannot work, so the menu's wording and what pressing it does never disagree.
- Status: decided.
- Example legal-document.open-in-editor.x.no-editor-connected-falls-back-to-download: Given the workspace has connected neither SharePoint nor Google Docs in Settings › Connectors. When Ana presses Open in Word on the Northwind NDA. Then the control downloads a .docx copy instead, exactly as screen.request-page.download does; no editor-folder and no editor-file are made, because there is nowhere to put either one.

#### legal-document.open-in-editor.r.who-may · Only a lawyer or a legal admin may open a document in an editor
**The system shall** offer Open in Word or Open in Google Docs to a lawyer or a legal admin only, that is to a person on the Legal side (the Legal access role, at any level; a Non-Legal Admin and a share role Admin do not count, dec.2026-11-19.side-and-level-roles-given-by-six-teams), the same two kinds of person every other document control is gated to, so this control is not the one place on the page a stakeholder reaches a document action the rest of the page refuses them.
- Status: decided.
- Example legal-document.open-in-editor.x.a-stakeholder-does-not-see-the-control: Given Priya is on RQ-1052's deal team as a stakeholder, not a lawyer or a legal admin. When Priya opens the request page. Then she sees the document pane, but no Open in Word or Open in Google Docs control on it; the same is true of every other document control on the page — download, compare, email.

#### legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file · Open in Word opens the exact version on show, a comparison included
**When** somebody presses Open in Word, **the system shall** open the exact version the page is showing, an older version or a comparison as well as the newest, and **shall not** open another version's file in its place: the document's shared `editor-file` holds the newest version only, so nobody edits an old text inside it. Once every version is editable, the version opens as its own working Word file (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file), a version stored before then included, once it has its own editable doc (dec.2026-11-09.every-version-is-editable-the-stored-before-included). Until then an older version is given as its own Word file, as screen.request-page.download gives it (LB-491).
- Status: decided; answered: q.legal-document-open-in-word-opens-the-version-shown.
- Example legal-document.open-in-editor.x.an-older-version-opens-as-its-own-file: Given the Northwind NDA has three versions, v2 is a comparison of v1 with the counterparty's draft, and v3 is the latest. When Ana picks v1 in the version menu and presses Open in Word, then does the same on v2. Then Word opens with v1's text, not v3's; until every version is editable that is "Northwind NDA v1.docx", given to her as a copy; on v2, Word opens the comparison as shown, its differences as tracked changes; the shared SharePoint file is not opened for v1 or v2, and still holds v3; with v3 back on screen, Open in Word opens v3.

#### legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file · Each version opens as its own working Word file, and its edits come back into that version
**When** a person who may open presses Open in Word while a version that has its own editable doc is on show, the newest or an older one, **the system shall** open that version's own working Word file — made from that version the first time it is opened, inside the request's folder, and reused by every later open of that version, so a second person joins the same file — and **shall** bring the edits made in it back into that version alone, as a Word session on the newest does (legal-document.edit-in-place.r.word-and-the-page-edit-at-once), even after newer versions were added. A version's working file **shall** stay that version's for good; two versions open in Word at once are two files, and neither touches the other. A version out for signature or signed opens read only (legal-document.open-in-editor.r.a-locked-document-opens-read-only); the document's other versions open as their own working files, since only the version sent is locked (legal-document.r.the-signing-lock-covers-the-version-sent). Not built yet: today a document has one working Word file, the newest version's.
- Status: decided.
- Example legal-document.open-in-editor.x.ana-opens-v1-in-word: Given RQ-1750's Northwind NDA has v1, v2 and v3, all added after every version became editable; SharePoint is connected. When Ana goes back to v1 and presses Open in Word, changes "one year" to "two years" in Word and closes it; then Roger goes back to v1 and presses Open in Word. Then Word opens a file of v1 for Ana, not of v3; Roger opens the same v1 file Ana used, with "two years" in it; read back: Ana reloads the request page and v1 reads "two years"; v2 and v3 read as before.

#### legal-document.open-in-editor.r.the-band-names-the-version · What the document row says while a version other than the newest is open in Word
**While** somebody has a version open in Word that is not the newest, or two versions of one document are open in Word at once, **the system shall** show on the document's row what q.legal-document-open-in-editor-the-band-names-the-version decides. Today the row shows one "Editing in Word since … by …" line, for the one file a document has. The recommended option: one line per version open in Word, naming it, "Editing v<n> in Word since … by …". Not built yet.
- Status: decided.
- Example legal-document.open-in-editor.x.v1-and-v3-in-word-at-once: Given the Northwind NDA has v1 and v3, both added after every version became editable. When Ana has v1 open in Word and Roger has v3 open in Word, at once. Then the document's row carries one line per version open in Word, naming the version, the time and the person, under q.legal-document-open-in-editor-the-band-names-the-version answered on 2026-11-19; read back: a lawyer on the request reloads its Documents tab and reads the line or lines on the NDA's row.

#### legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file · While a document is open in Word, the request page re-reads it on its own
**While** a document on the request has a live `editor-file`, **the system shall** re-read the request's documents and comments when the window gets focus again and once a minute, so an edit or a thread that comes back from Word shows without a reload (a session's edits land on the newest version's live doc, or, once every version is editable, on the version its file was made from, never as a version, legal-document.reclaim-as-version.r.a-session-close-makes-no-version).
- Status: decided; answered: q.legal-document-open-in-editor-re-read-while-open.
- Example legal-document.open-in-editor.x.words-from-word-show-without-a-reload: Given Ana has the Northwind NDA open in Word, and RQ-1052's page open in another tab; Ana stops typing in Word, and her text is pulled onto v3, the newest version's live doc; no version is made. When Ana goes back to the request page's tab. Then the page re-reads the documents, and the Northwind NDA's v3 shows her text without a reload; read back: the version menu still ends at v3, and the comments pane holds any thread made in Word.

#### legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later · While Word has the file, its changes reach Word after everyone closes it, and the page shows no note
**While** somebody has a document open in Word and the shared `editor-file` does not have every word on the page yet, **the system shall** make the file again from the page at the next Open in Word after everyone has closed it, reading any Word text not read yet first, so nothing typed on either side is lost, and **shall not** show a note about it on the request page (LB-598). The file is behind when `editor-file.behind` is set, when Open in Word answers `behind`, or when a save lands on the page during the session.
- Status: decided; answered: q.legal-document-word-behind-band-removed.
- Example legal-document.open-in-editor.x.page-edits-reach-word-after-everyone-closes-it: Given Roger has the Northwind NDA open in Word; Ana has v3, the latest version, open on RQ-1052's page. When Ana types a new sentence into v3 on the page. Then the page shows no "Changes made here reach Word after everyone closes it." note, above v3 or anywhere; Roger's Word window does not get the sentence while he has it open; read back: once Roger closes Word and the session closes, Ana presses Open in Word, and the file holds her sentence and anything Roger typed.

#### legal-document.open-in-editor.r.a-failed-rebuild-shows-its-reason · When Word cannot make the file again, a note above the latest version tells legal why
**If** Open in Word cannot make the Word file again from the page, **then the system shall** show a note above the latest version that gives the reason in plain words, to legal only.
- Status: decided; answered: q.legal-document-word-rebuild-error-shown.
- Example legal-document.open-in-editor.x.legal-reads-why-word-could-not-make-the-file: Given the Word copy of v3 of the Northwind NDA has tracked changes the page does not have. When Ana in legal presses Open in Word, and the Word file cannot be made again. Then a note above the latest version tells Ana why, in plain words; Roger, who asked for the request and is not in legal, sees no note.

#### legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection · Word sync signs in to SharePoint through one workspace connection
**The system shall** open, sync and write every document's Word file through one SharePoint connection of the workspace, the same one for every request, every document and every person: not a connection of the request, and not the signed-in person's own. Today Legal Document | SharePoint names that one connection on every SharePoint step, and the request, the document and the intake settings store no connection of their own.
- Status: decided.
- Example legal-document.open-in-editor.x.one-expired-sign-in-pauses-every-document: Given the Northwind NDA on RQ-1052 is open in Word at v1 and v3, and the MSA on RQ-1060 is open in Word at v2; the workspace's SharePoint sign-in expires. When the next Word sync runs. Then v1 and v3 of the NDA and v2 of the MSA are each marked paused; what was typed in Word stays in the files; each row shows "Word sync paused", and nothing is lost or counted as a clash; read back: opening RQ-1060 afterwards shows its MSA row paused too, though nobody touched RQ-1060.

#### legal-document.open-in-editor.r.an-expired-sign-in-pauses-every-session · An expired SharePoint sign-in pauses the Word sync of every document
**If** a Word sync meets the workspace's SharePoint sign-in expired or revoked, **then the system shall** mark that version's Word session paused, keep what changed on either side, and stop syncing it until the catch-up (legal-document.reconnect-editor); because every document signs in through the one workspace connection (legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection), every open Word session of every document pauses the same way. A pause is never a clash and never a failed sync of one file. Not built in anything deployed: only the v40 draft of the SharePoint automation, which nobody has deployed, marks a pause, and proving it needs a real expired sign-in.
- Status: decided.
- Example legal-document.open-in-editor.x.one-expired-sign-in-pauses-every-document: Given the Northwind NDA on RQ-1052 is open in Word at v1 and v3, and the MSA on RQ-1060 is open in Word at v2; the workspace's SharePoint sign-in expires. When the next Word sync runs. Then v1 and v3 of the NDA and v2 of the MSA are each marked paused; what was typed in Word stays in the files; each row shows "Word sync paused", and nothing is lost or counted as a clash; read back: opening RQ-1060 afterwards shows its MSA row paused too, though nobody touched RQ-1060.

## 3. What happens to linked things

### Links this action changes

- **legal-document.l.request** (legal-document → legal-request): **keep**. The request gains an editor folder if it did not have one; the document itself is unchanged apart from its new editor-file.
  - Rule [legal-document.open-in-editor.r.a-requests-folder-is-made-once](../part-4-requests/legal-document/open-in-editor.md) · A request's editor folder is made once and reused by every document on it (its words are above).

## 4. People part way through

- **Google Docs (Legal document editor kinds)** (`kind.legal-document-editor.google`): **n/a: not a wait state**. The same — a Google Doc opens in a new tab with nothing left pending.
  - Rule [legal-document.open-in-editor.r.a-documents-file-is-made-once](../part-4-requests/legal-document/open-in-editor.md) · A document's editor file is made once and reused after (its words are above).
- **SharePoint Word (Legal document editor kinds)** (`kind.legal-document-editor.sharepoint`): **n/a: not a wait state**. The caller is taken straight into the opened file, in a new tab, with nothing left pending.
  - Rule [legal-document.open-in-editor.r.a-documents-file-is-made-once](../part-4-requests/legal-document/open-in-editor.md) · A document's editor file is made once and reused after (its words are above).

## 5. Step kinds and triggers it reaches

It edits a list that people walk through (kind.legal-document-editor). Each kind with an outside effect has its row in section 4.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [q.legal-document-open-in-editor-folder-made-then-file-fails](../part-4-requests/legal-document/open-in-editor.md). Answered question: Opening a document can write two things in one run: the request's editor-folder, when this is the request's first ever open, and the document's own editor-file. If the folder is made but creating the file inside it then fails (a connector error, a name clash), is the half-made folder kept for the next attempt to reuse, or rolled back?
- **changed-while-open**: [legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file](../part-4-requests/legal-document/open-in-editor.md) · While a document is open in Word, the request page re-reads it on its own (decided; answered: q.legal-document-open-in-editor-re-read-while-open).
- **copy**: n/a, opening a document creates no copy of the document row; the outside file is the only new thing, and legal-document.f.versions is untouched until somebody reclaims it.
- **input-while-busy**: n/a, the outside case above is a refusal to allow edits inside the editor, not a refusal of the Open control itself, so nothing here is "busy" in the sense this case asks about.
- **outside**: [legal-document.open-in-editor.x.a-locked-document-opens-read-only](../part-4-requests/legal-document/open-in-editor.md). Given the Northwind NDA is out for signature. When Ana presses "Open in Word (read only)". Then the file opens, and Word itself refuses her edits because the file was opened read only; no new version can come from this session.
- **part-done**: [q.legal-document-open-in-editor-folder-made-then-file-fails](../part-4-requests/legal-document/open-in-editor.md). Answered question: Opening a document can write two things in one run: the request's editor-folder, when this is the request's first ever open, and the document's own editor-file. If the folder is made but creating the file inside it then fails (a connector error, a name clash), is the half-made folder kept for the next attempt to reuse, or rolled back?
- **same-time**: [legal-document.open-in-editor.x.second-open-joins-the-first](../part-4-requests/legal-document/open-in-editor.md). Given Ana already has the Northwind NDA open in Word, inside RQ-1052's folder. When Roger, also on the request, presses Open in Word on the same document. Then Roger opens the same file Ana has open, not a second copy; the document row shows both names: "Editing in Word since … by Ana, Roger"; read back: reopening the request's folder in SharePoint afterward still shows exactly one file for the Northwind NDA, open to both Ana and Roger.
- **time**: n/a, the open takes effect at once; nothing about it depends on when it happens.
- **who-may**: [legal-document.open-in-editor.r.who-may](../part-4-requests/legal-document/open-in-editor.md) · Only a lawyer or a legal admin may open a document in an editor (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-document-open-in-editor-folder-made-then-file-fails](../part-4-requests/legal-document/open-in-editor.md) (one-way door, answered): Opening a document can write two things in one run: the request's editor-folder, when this is the request's first ever open, and the document's own editor-file. If the folder is made but creating the file inside it then fails (a connector error, a name clash), is the half-made folder kept for the next attempt to reuse, or rolled back? If no answer: wait.
- [q.legal-document-open-in-editor-re-read-while-open](../part-4-requests/legal-document/open-in-editor.md) (one-way door, answered): While a document is open in Word, Word's text and comments come back into Clavia on their own (every 5 minutes, once the file has been idle 10). Should the request page re-read the documents and comments by itself while that is so, so they show without a reload, and how often? If no answer: yes: when the window gets focus again, and once a minute, as the SharePoint hand-off of 1 Nov 2026 asks.
- [q.legal-document-open-in-editor-who-may](../part-4-requests/legal-document/open-in-editor.md) (one-way door, answered): screen.request-page.open-in-word is offered today to a lawyer or a legal admin, the same two roles every document control is offered to. The 2026-10-30 spec says who may open it is "The request's Deal Team and Legal". Is a stakeholder on the deal team meant to get this control too, which no document control offers them today? If no answer: wait.
- [q.legal-document-word-behind-band-removed](../part-4-requests/legal-document/open-in-editor.md) (one-way door, answered): While somebody is in Word and the Word file lacks the page's newest words, the request page shows "Changes made here reach Word after everyone closes it." above the latest version (LB-514). Should the page keep showing that band? If no answer: wait.
- [q.legal-document-word-gets-page-changes-after-close](../part-4-requests/legal-document/open-in-editor.md) (one-way door, answered): Open in Word made the SharePoint file once and reused it after, so edits made on the page after the first open never reached Word. While someone has the file open in Word, SharePoint refuses a new file over it. When do edits made on the page reach Word, and what does the page say meanwhile? If no answer: wait.
- [q.legal-document-word-rebuild-error-shown](../part-4-requests/legal-document/open-in-editor.md) (one-way door, answered): Open in Word sometimes cannot make the Word file again from the page: Word's copy has tracked changes the page does not have (for example an upload read before LB-506, with 44 of them), or SharePoint did not take the new file. The file then opens as it is, and `editorFile.rebuildError` says why. Should the request page show that reason, and where? If no answer: no: the page shows nothing.
- [q.legal-document-open-in-editor-the-band-names-the-version](../part-4-requests/legal-document/open-in-editor.md) (two-way door, answered): Once every version is editable, each version opens as its own working Word file. Today a document's row shows one "Editing in Word since … by …" line, for its one file. What does the row show while a version other than the newest is open in Word, or two versions are open at once? If no answer: one line per version open in Word, naming it: "Editing v<n> in Word since … by …".
- [q.legal-document-open-in-word-an-older-version](../part-4-requests/legal-document/open-in-editor.md) (two-way door, answered): Open in Word opens the document's one shared SharePoint file, which holds the latest version. With an older version on screen, pressing Open in Word still opens that latest text, so every version looks the same in Word. Should an older version open as itself? If no answer: yes: an older version is given as its own Word file.
- [q.legal-document-open-in-word-an-older-version-how](../part-4-requests/legal-document/open-in-editor.md) (two-way door, answered): An older version now opens as itself (LB-491), but it is given as a downloaded Word file, while the latest version opens in Word for the web. That was the developers' reading, not the PM's words. Is a download right for an older version, or should it open in Word for the web, read only, like the latest one does? If no answer: a download of that version's own Word file, as built.
- [q.legal-document-open-in-word-opens-the-version-shown](../part-4-requests/legal-document/open-in-editor.md) (two-way door, answered): Must Open in Word open the exact version the page is showing, a comparison included, or may it open the document's shared file whatever version is on show? If no answer: the exact version on show, a comparison included.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
