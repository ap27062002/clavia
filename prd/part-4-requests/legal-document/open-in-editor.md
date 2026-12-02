---
id: legal-document.open-in-editor
kind: action
thing: legal-document
verb: domain
title: Open a document in Word or Google Docs
feature: feat.intake-documents.scope.open-in-word
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.request-page.open-in-word]
started_by: []
touches: [legal-document.l.request]
writes_fields: [legal-document.f.editor-file, legal-request.f.editor-folder]
writes_history: []
edits_kinds: [kind.legal-document-editor]
reads: [legal-request]
status: draft
old_ids: []
---

# Open a document in Word or Google Docs

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-document-open-in-editor.md](../../answers/legal-document-open-in-editor.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### legal-document.open-in-editor.r.a-requests-folder-is-made-once · A request's editor folder is made once and reused by every document on it
**When** a document on a request is opened in an editor and the request has no `editor-folder` yet, **the system shall** create one — on the workspace's connected SharePoint site, or its connected Google shared drive — and **shall** store it on the request, so every later document on that request reuses the same folder.

```rule
id: legal-document.open-in-editor.r.a-requests-folder-is-made-once
ears: event
uses: [legal-request.f.editor-folder]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder
questions: []
examples: [legal-document.open-in-editor.x.first-open-makes-the-folder]
proofs: []
sources:
  - pm:request-2026-10-31-sharepoint.md "the documents in SharePoint per request"
  - pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
```

#### legal-document.open-in-editor.r.a-documents-file-is-made-once · A document's editor file is made once and reused after
**When** a document is opened in an editor and it has no `editor-file` yet, **the system shall** create one inside the request's folder, from the document's current version, and **shall** reuse the same file on every later open — so a second person opening the same document joins the same file rather than starting a second copy.

```rule
id: legal-document.open-in-editor.r.a-documents-file-is-made-once
ears: event
uses: [legal-document.f.editor-file]
cases: [same-time]
states: []
status: today
decision: dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder
questions: []
examples: [legal-document.open-in-editor.x.second-open-joins-the-first]
proofs: []
sources:
  - pm:request-2026-10-31-sharepoint.md "you will be able to open in Word, or make workflows to fetch comments from Word or send them there"
  - pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
  - be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json "LB-1142: a file of this name is there already: maybe the other open of this version just made it"
  - be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json "LB-1142: SharePoint did not take the file: maybe the other open of this version is writing it"
  - be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json "LB-1142: join the other open's file, if it kept one"
  - be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json "LB-1142: this person is on the file too"
```

#### legal-document.open-in-editor.r.a-locked-document-opens-read-only · A locked document opens read only
**When** somebody opens a document that is out for signature or signed, **the system shall** open it read only and **shall** label the control "Open in Word (read only)" rather than refuse it outright, so a locked document may still be read in its native editor without risking a new version on it.

```rule
id: legal-document.open-in-editor.r.a-locked-document-opens-read-only
ears: event
uses: [legal-document.f.locked, legal-document.f.editor-file]
cases: [outside]
states: [legal-document.s.out-for-signature, legal-document.s.signed]
status: decided
decision: dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder
questions: []
examples: [legal-document.open-in-editor.x.a-locked-document-opens-read-only]
proofs: []
sources:
  - pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
```

#### legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download · With no editor connected, Open in Word falls back to a download
**When** the workspace has connected neither SharePoint nor Google Docs, **the system shall** run screen.request-page.download in its place rather than show a control that cannot work, so the menu's wording and what pressing it does never disagree.

```rule
id: legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download
ears: event
uses: []
cases: [outside]
states: []
status: decided
decision: dec.2026-10-31.editor-file-lives-in-a-per-request-sharepoint-folder
questions: []
examples: [legal-document.open-in-editor.x.no-editor-connected-falls-back-to-download]
proofs: []
sources:
  - pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out"
```

#### legal-document.open-in-editor.r.who-may · Only a lawyer or a legal admin may open a document in an editor
**The system shall** offer Open in Word or Open in Google Docs to a lawyer or a legal admin only, that is to a person on the Legal side (the Legal access role, at any level; a Non-Legal Admin and a share role Admin do not count, dec.2026-11-19.side-and-level-roles-given-by-six-teams), the same two kinds of person every other document control is gated to, so this control is not the one place on the page a stakeholder reaches a document action the rest of the page refuses them.

```rule
id: legal-document.open-in-editor.r.who-may
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: []
examples: [legal-document.open-in-editor.x.a-stakeholder-does-not-see-the-control]
proofs: []
sources:
  - pm:answers.md "keep it lawyer and legal admin only, the same two roles every document control is gated to today"
  - pm:answers.md "is read as loose wording rather than a literal widening"
  - pm:request-2026-11-19-side-and-level-access.md "So now I would like to get this implemented um, everywhere in the complete application."
```

How a lawyer or a legal admin is known, for this control: since
dec.2026-11-19.side-and-level-roles-given-by-six-teams, the signed-in user holds the Legal access
side role, read against the ids in the settings row's `legalAccess` (`legalSideRoleIds`); an empty or
unreadable setting refuses. This answers q.legal-request-whether-the-role-gated-actions-move-to-the-team
for Open in Word: it reads the Legal side like every other gate. The member record is not read.
**The shipped read differs, a gap:** on 2026-11-01 Harshal Kotti chose the Legal
Brain app role Legal or Admin, and also chose to let the Legal role read users so the server can read
the caller's roles; Default Role cannot, so for anyone else the read fails and they are refused. That
read lets any Admin app role through, a share role Admin included, until it reads the side role.

The 2026-10-30 spec's own words — naming the request's deal team and legal — are read as loose
rather than literal: **this does not widen any other document control either.** The spec's wording
raised the question once, for every document action on the page at once; the answer settles it the
same way everywhere, rather than leaving the other controls to ask it again one at a time.

#### legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file · Open in Word opens the exact version on show, a comparison included
**When** somebody presses Open in Word, **the system shall** open the exact version the page is showing, an older version or a comparison as well as the newest, and **shall not** open another version's file in its place: the document's shared `editor-file` holds the newest version only, so nobody edits an old text inside it. Once every version is editable, the version opens as its own working Word file (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file), a version stored before then included, once it has its own editable doc (dec.2026-11-09.every-version-is-editable-the-stored-before-included). Until then an older version is given as its own Word file, as screen.request-page.download gives it (LB-491).

```rule
id: legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file
ears: event
uses: [legal-document.f.versions, legal-document.f.editor-file]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-open-in-word-opens-the-version-shown]
examples: [legal-document.open-in-editor.x.an-older-version-opens-as-its-own-file]
proofs: []
sources:
  - pm:answers.md "Every version is showing the same document, when opened in MS Word"
  - pm:answers.md "each version opens as itself in Word, not the latest one"
  - pm:request-2026-11-09-versioning-five-rulings.md "open in word should open the exact same version as shown in ui"
  - pm:answers.md "Open in Word opens the exact version shown on the page, a comparison included"
```

The PM ruled this a second time on 2026-11-09, as one of her four versioning changes, so it is the
product's demand and not only what the code happens to do: whatever version the page is showing is
the version Word opens, a comparison included. The stored-before carve-out this rule used to carry
went with q.legal-document-every-version-is-editable-independently (dec.2026-11-09.every-version-is-editable-the-stored-before-included).
The draft code for LB-561 drops the "added before every version could be edited" copy and opens the
version shown, making a stored version's own doc first.

```question
id: q.legal-document-open-in-word-opens-the-version-shown
blocks: [legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file]
ask: Must Open in Word open the exact version the page is showing, a comparison included, or may it open the document's shared file whatever version is on show?
options: [the exact version on show, a comparison included; the document's shared editor file, which holds the latest version, whatever is on show]
recommended: the exact version on show, a comparison included
default_if_no_answer: the exact version on show, a comparison included
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the exact version on show — pm:request-2026-11-09-versioning-five-rulings.md "open in word should open the exact same version as shown in ui" and pm:answers.md "Open in Word opens the exact version shown on the page, a comparison included". Apoorva Ankit, in chat, 2026-11-09, carried in on 2026-11-11. LB-491 already built it for an older version; her ruling makes it the product's demand and carries it to comparisons
```

#### legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file · Each version opens as its own working Word file, and its edits come back into that version
**When** a person who may open presses Open in Word while a version that has its own editable doc is on show, the newest or an older one, **the system shall** open that version's own working Word file — made from that version the first time it is opened, inside the request's folder, and reused by every later open of that version, so a second person joins the same file — and **shall** bring the edits made in it back into that version alone, as a Word session on the newest does (legal-document.edit-in-place.r.word-and-the-page-edit-at-once), even after newer versions were added. A version's working file **shall** stay that version's for good; two versions open in Word at once are two files, and neither touches the other. A version out for signature or signed opens read only (legal-document.open-in-editor.r.a-locked-document-opens-read-only); the document's other versions open as their own working files, since only the version sent is locked (legal-document.r.the-signing-lock-covers-the-version-sent). Not built yet: today a document has one working Word file, the newest version's.

```rule
id: legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file
ears: event
uses: [legal-document.f.versions, legal-document.f.editor-file, legal-document.f.artifact-id]
cases: [same-time, outside]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.open-in-editor.x.ana-opens-v1-in-word]
proofs: []
sources:
  - pm:answers.md "each version opens as its own working Word file, and edits come back into that version"
```

#### legal-document.open-in-editor.r.the-band-names-the-version · What the document row says while a version other than the newest is open in Word
**While** somebody has a version open in Word that is not the newest, or two versions of one document are open in Word at once, **the system shall** show on the document's row what q.legal-document-open-in-editor-the-band-names-the-version decides. Today the row shows one "Editing in Word since … by …" line, for the one file a document has. The recommended option: one line per version open in Word, naming it, "Editing v<n> in Word since … by …". Not built yet.

```rule
id: legal-document.open-in-editor.r.the-band-names-the-version
ears: state
uses: [legal-document.f.editor-file, legal-document.f.versions]
cases: [same-time]
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.open-in-editor.x.v1-and-v3-in-word-at-once]
proofs: []
sources:
  - pm:answers.md "each version opens as its own working Word file, and edits come back into that version"
```

#### legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file · While a document is open in Word, the request page re-reads it on its own
**While** a document on the request has a live `editor-file`, **the system shall** re-read the request's documents and comments when the window gets focus again and once a minute, so an edit or a thread that comes back from Word shows without a reload (a session's edits land on the newest version's live doc, or, once every version is editable, on the version its file was made from, never as a version, legal-document.reclaim-as-version.r.a-session-close-makes-no-version).

```rule
id: legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file
ears: state
uses: [legal-document.f.editor-file]
cases: [changed-while-open]
states: []
status: decided
decision: dec.2026-11-19.the-page-re-reads-on-focus-and-each-minute
questions: [q.legal-document-open-in-editor-re-read-while-open]
examples: [legal-document.open-in-editor.x.words-from-word-show-without-a-reload]
proofs: []
sources:
  - fe:clavia/intake/RequestPage.tsx "const editingInWord = docs.some((d) => d.editor || d.wordSessions?.length)"
  - pm:answers.md "yes: the page re-reads when the window gets focus again, and once a minute"
```

#### legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later · While Word has the file, its changes reach Word after everyone closes it, and the page shows no note
**While** somebody has a document open in Word and the shared `editor-file` does not have every word on the page yet, **the system shall** make the file again from the page at the next Open in Word after everyone has closed it, reading any Word text not read yet first, so nothing typed on either side is lost, and **shall not** show a note about it on the request page (LB-598). The file is behind when `editor-file.behind` is set, when Open in Word answers `behind`, or when a save lands on the page during the session.

```rule
id: legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later
ears: state
uses: [legal-document.f.editor-file]
cases: [changed-while-open]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-word-behind-band-removed]
examples: [legal-document.open-in-editor.x.page-edits-reach-word-after-everyone-closes-it]
proofs: []
sources:
  - pm:answers.md "Edits made in the app while someone has it open in Word reach Word at the next open, after everyone closes it."
  - pm:answers.md "Remove the band that says “Changes made here reach Word after everyone closes it.”: the page shows it at no time."
  - pm:answers.md "Word's unread edits are read first, then the file is made again, so nothing typed in Word is lost"
```

The page used to say "Changes made here reach Word after everyone closes it." above the latest
version (LB-514). The PM removed that band on LB-598: it shows at no time, to anyone. The document
row's "Editing in Word since … by …" line is unchanged. Why a file was not made again
(`editor-file.rebuildError`) is shown to legal by the next rule.

#### legal-document.open-in-editor.r.a-failed-rebuild-shows-its-reason · When Word cannot make the file again, a note above the latest version tells legal why
**If** Open in Word cannot make the Word file again from the page, **then the system shall** show a note above the latest version that gives the reason in plain words, to legal only.

```rule
id: legal-document.open-in-editor.r.a-failed-rebuild-shows-its-reason
ears: unwanted
uses: [legal-document.f.editor-file]
cases: [changed-while-open]
states: []
status: decided
decision: dec.2026-11-19.a-failed-rebuild-shows-its-reason-to-legal
questions: [q.legal-document-word-rebuild-error-shown]
examples: [legal-document.open-in-editor.x.legal-reads-why-word-could-not-make-the-file]
proofs: []
sources:
  - pm:answers.md "yes: a note above the latest version gives the reason in plain words, for legal only"
```

```example
id: legal-document.open-in-editor.x.legal-reads-why-word-could-not-make-the-file
rules: [legal-document.open-in-editor.r.a-failed-rebuild-shows-its-reason]
case: changed-while-open
states: []
given:
  - the Word copy of v3 of the Northwind NDA has tracked changes the page does not have
when: Ana in legal presses Open in Word, and the Word file cannot be made again
then:
  - a note above the latest version tells Ana why, in plain words
  - Roger, who asked for the request and is not in legal, sees no note
proof: none
```

The PM chose this on LB-677 (2026-11-19). Today the page says nothing: `editor-file.rebuildError` is kept and
not shown. A person who is not legal sees no note.

#### legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection · Word sync signs in to SharePoint through one workspace connection
**The system shall** open, sync and write every document's Word file through one SharePoint connection of the workspace, the same one for every request, every document and every person: not a connection of the request, and not the signed-in person's own. Today Legal Document | SharePoint names that one connection on every SharePoint step, and the request, the document and the intake settings store no connection of their own.

```rule
id: legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection
ears: ubiquitous
uses: [legal-document.f.editor-file]
cases: []
states: []
level: main
status: decided
decision: dec.2026-11-11.word-sync-pause-shows-instructions
questions: []
examples: [legal-document.open-in-editor.x.one-expired-sign-in-pauses-every-document]
proofs: []
sources:
  - pm:answers.md "popup with instructions on what to do"
  - be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_73.json "6a5dd9741001c143f099d23d"
```

#### legal-document.open-in-editor.r.an-expired-sign-in-pauses-every-session · An expired SharePoint sign-in pauses the Word sync of every document
**If** a Word sync meets the workspace's SharePoint sign-in expired or revoked, **then the system shall** mark that version's Word session paused, keep what changed on either side, and stop syncing it until the catch-up (legal-document.reconnect-editor); because every document signs in through the one workspace connection (legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection), every open Word session of every document pauses the same way. A pause is never a clash and never a failed sync of one file. Not built in anything deployed: only the v40 draft of the SharePoint automation, which nobody has deployed, marks a pause, and proving it needs a real expired sign-in.

```rule
id: legal-document.open-in-editor.r.an-expired-sign-in-pauses-every-session
ears: unwanted
uses: [legal-document.f.editor-file]
cases: [call-fails]
states: [legal-document.s.live]
level: main
status: decided
decision: dec.2026-11-11.word-sync-pause-shows-instructions
questions: []
examples: [legal-document.open-in-editor.x.one-expired-sign-in-pauses-every-document]
proofs: []
sources:
  - pm:answers.md "popup with instructions on what to do"
```

## 3. Examples

```example
id: legal-document.open-in-editor.x.first-open-makes-the-folder
rules: [legal-document.open-in-editor.r.a-requests-folder-is-made-once]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has never had any document opened in an editor
when: Ana presses Open in Word on the Northwind NDA
then:
  - a SharePoint folder is made for RQ-1052 and stored on the request
  - a file for the Northwind NDA is made inside that folder, from its current version
  - the document row shows "Editing in Word since just now by Ana"
proof: none
```

```example
id: legal-document.open-in-editor.x.second-open-joins-the-first
rules: [legal-document.open-in-editor.r.a-documents-file-is-made-once]
case: same-time
states: []
given:
  - Ana already has the Northwind NDA open in Word, inside RQ-1052's folder
when: Roger, also on the request, presses Open in Word on the same document
then:
  - Roger opens the same file Ana has open, not a second copy
  - the document row shows both names: "Editing in Word since … by Ana, Roger"
  - read back: reopening the request's folder in SharePoint afterward still shows exactly one file for the Northwind NDA, open to both Ana and Roger
proof: none
```

```example
id: legal-document.open-in-editor.x.a-stakeholder-does-not-see-the-control
rules: [legal-document.open-in-editor.r.who-may]
case: who-may
states: []
given:
  - Priya is on RQ-1052's deal team as a stakeholder, not a lawyer or a legal admin
when: Priya opens the request page
then:
  - she sees the document pane, but no Open in Word or Open in Google Docs control on it
  - the same is true of every other document control on the page — download, compare, email
proof: none
```

```example
id: legal-document.open-in-editor.x.a-locked-document-opens-read-only
rules: [legal-document.open-in-editor.r.a-locked-document-opens-read-only]
case: outside
states: [legal-document.s.out-for-signature]
given:
  - the Northwind NDA is out for signature
when: Ana presses "Open in Word (read only)"
then:
  - the file opens, and Word itself refuses her edits because the file was opened read only
  - no new version can come from this session
proof: none
```

```example
id: legal-document.open-in-editor.x.no-editor-connected-falls-back-to-download
rules: [legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download]
case: outside
states: []
given:
  - the workspace has connected neither SharePoint nor Google Docs in Settings › Connectors
when: Ana presses Open in Word on the Northwind NDA
then:
  - the control downloads a .docx copy instead, exactly as screen.request-page.download does
  - no editor-folder and no editor-file are made, because there is nowhere to put either one
proof: none
```

```example
id: legal-document.open-in-editor.x.an-older-version-opens-as-its-own-file
rules: [legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file]
case: outside
states: []
given:
  - the Northwind NDA has three versions, v2 is a comparison of v1 with the counterparty's draft, and v3 is the latest
when: Ana picks v1 in the version menu and presses Open in Word, then does the same on v2
then:
  - Word opens with v1's text, not v3's; until every version is editable that is "Northwind NDA v1.docx", given to her as a copy
  - on v2, Word opens the comparison as shown, its differences as tracked changes
  - the shared SharePoint file is not opened for v1 or v2, and still holds v3
  - with v3 back on screen, Open in Word opens v3
proof: none
```

```example
id: legal-document.open-in-editor.x.words-from-word-show-without-a-reload
rules: [legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file]
case: changed-while-open
states: []
given:
  - Ana has the Northwind NDA open in Word, and RQ-1052's page open in another tab
  - Ana stops typing in Word, and her text is pulled onto v3, the newest version's live doc; no version is made
when: Ana goes back to the request page's tab
then:
  - the page re-reads the documents, and the Northwind NDA's v3 shows her text without a reload
  - read back: the version menu still ends at v3, and the comments pane holds any thread made in Word
proof: none
```

```example
id: legal-document.open-in-editor.x.page-edits-reach-word-after-everyone-closes-it
rules: [legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later]
case: changed-while-open
states: []
given:
  - Roger has the Northwind NDA open in Word
  - Ana has v3, the latest version, open on RQ-1052's page
when: Ana types a new sentence into v3 on the page
then:
  - the page shows no "Changes made here reach Word after everyone closes it." note, above v3 or anywhere
  - Roger's Word window does not get the sentence while he has it open
  - read back: once Roger closes Word and the session closes, Ana presses Open in Word, and the file holds her sentence and anything Roger typed
proof: none
```

```example
id: legal-document.open-in-editor.x.ana-opens-v1-in-word
rules: [legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - RQ-1750's Northwind NDA has v1, v2 and v3, all added after every version became editable; SharePoint is connected
when: Ana goes back to v1 and presses Open in Word, changes "one year" to "two years" in Word and closes it; then Roger goes back to v1 and presses Open in Word
then:
  - Word opens a file of v1 for Ana, not of v3
  - Roger opens the same v1 file Ana used, with "two years" in it
  - read back: Ana reloads the request page and v1 reads "two years"; v2 and v3 read as before
proof: none
```

```example
id: legal-document.open-in-editor.x.v1-and-v3-in-word-at-once
rules: [legal-document.open-in-editor.r.the-band-names-the-version]
case: same-time
states: [legal-document.s.live]
given:
  - the Northwind NDA has v1 and v3, both added after every version became editable
when: Ana has v1 open in Word and Roger has v3 open in Word, at once
then:
  - the document's row carries one line per version open in Word, naming the version, the time and the person, under q.legal-document-open-in-editor-the-band-names-the-version answered on 2026-11-19
  - read back: a lawyer on the request reloads its Documents tab and reads the line or lines on the NDA's row
proof: none
```

```example
id: legal-document.open-in-editor.x.one-expired-sign-in-pauses-every-document
rules: [legal-document.open-in-editor.r.word-sync-signs-in-through-one-workspace-connection, legal-document.open-in-editor.r.an-expired-sign-in-pauses-every-session]
case: call-fails
states: [legal-document.s.live]
given:
  - the Northwind NDA on RQ-1052 is open in Word at v1 and v3, and the MSA on RQ-1060 is open in Word at v2
  - the workspace's SharePoint sign-in expires
when: the next Word sync runs
then:
  - v1 and v3 of the NDA and v2 of the MSA are each marked paused; what was typed in Word stays in the files
  - each row shows "Word sync paused", and nothing is lost or counted as a clash
  - read back: opening RQ-1060 afterwards shows its MSA row paused too, though nobody touched RQ-1060
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.open-in-editor~legal-document.l.request | legal-document.l.request | keep | the request gains an editor folder if it did not have one; the document itself is unchanged apart from its new editor-file | legal-document.open-in-editor.r.a-requests-folder-is-made-once | decided | see legal-document.open-in-editor.r.a-requests-folder-is-made-once |

## 5. People part way through
No queue or wait state of its own, but opening a document steps `kind.legal-document-editor`, and
both its values have an outside effect — a real file is opened on a real SharePoint site or Google
drive — so each gets its own row rather than a blanket "none". Once every version is editable, a
Word session already open when it ships stays the session of the version its file was made from,
and its edits come back into that version
(legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file); for the version
that was the newest stored before then, see legal-document.add.r.the-last-version-stored-before.

| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-document.open-in-editor~kind.legal-document-editor.sharepoint | kind.legal-document-editor.sharepoint | n/a: not a wait state | the caller is taken straight into the opened file, in a new tab, with nothing left pending | n/a: see legal-document.open-in-editor.r.a-documents-file-is-made-once for what is written; there is no wait state for this step to leave anybody in | decided | see legal-document.open-in-editor.r.a-documents-file-is-made-once |
| legal-document.open-in-editor~kind.legal-document-editor.google | kind.legal-document-editor.google | n/a: not a wait state | the same — a Google Doc opens in a new tab with nothing left pending | n/a: see legal-document.open-in-editor.r.a-documents-file-is-made-once for what is written; there is no wait state for this step to leave anybody in | decided | see legal-document.open-in-editor.r.a-documents-file-is-made-once |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-document.open-in-editor.k.same-time | same-time | legal-document.open-in-editor.x.second-open-joins-the-first |
| legal-document.open-in-editor.k.copy | copy | n/a: opening a document creates no copy of the document row; the outside file is the only new thing, and legal-document.f.versions is untouched until somebody reclaims it |
| legal-document.open-in-editor.k.outside | outside | legal-document.open-in-editor.x.a-locked-document-opens-read-only |
| legal-document.open-in-editor.k.who-may | who-may | legal-document.open-in-editor.r.who-may |
| legal-document.open-in-editor.k.time | time | n/a: the open takes effect at once; nothing about it depends on when it happens |
| legal-document.open-in-editor.k.part-done | part-done | q.legal-document-open-in-editor-folder-made-then-file-fails |
| legal-document.open-in-editor.k.call-fails | call-fails | q.legal-document-open-in-editor-folder-made-then-file-fails |
| legal-document.open-in-editor.k.changed-while-open | changed-while-open | legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file |
| legal-document.open-in-editor.k.input-while-busy | input-while-busy | n/a: the outside case above is a refusal to allow edits inside the editor, not a refusal of the Open control itself, so nothing here is "busy" in the sense this case asks about |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-document.open-in-editor.t.menu-item | screen.request-page.open-in-word | "Open in Word", or "Open in Word (read only)" on a locked document | opens the document's one SharePoint file in a new tab, a view link when locked; with no SharePoint in the workspace, the Word copy (legal-document.download) | legal-document.open-in-editor.r.a-locked-document-opens-read-only | yes |

## 8. Open questions

```question
id: q.legal-document-open-in-word-an-older-version-how
blocks: [legal-document.open-in-editor.k.outside]
ask: An older version now opens as itself (LB-491), but it is given as a downloaded Word file, while the latest version opens in Word for the web. That was the developers' reading, not the PM's words. Is a download right for an older version, or should it open in Word for the web, read only, like the latest one does?
options: [a download of that version's own Word file, as built, with a note saying the shared file holds the latest version (recommended); open it in Word for the web, read only, as its own file, which needs Legal Document | SharePoint to take a version]
recommended: a download of that version's own Word file, as built, with a note saying the shared file holds the latest version
default_if_no_answer: a download of that version's own Word file, as built
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: neither option as written - pm:answers.md "every older version is an independent file and carries all the actions of its own, the same ones the latest version has". She gave it on Atlas LB-674. It is wider than both options, which offered a download or a read-only view, and it reads with feat.every-version-editable rather than against it
```

```question
id: q.legal-document-open-in-word-an-older-version
blocks: [legal-document.open-in-editor.k.outside]
ask: Open in Word opens the document's one shared SharePoint file, which holds the latest version. With an older version on screen, pressing Open in Word still opens that latest text, so every version looks the same in Word. Should an older version open as itself?
options: [yes: an older version is given as its own Word file, as Download gives it, and the shared file stays the latest version only (recommended); no: Open in Word is offered on the latest version only, and is off with a reason on an older one]
recommended: yes: an older version is given as its own Word file, as Download gives it, and the shared file stays the latest version only
default_if_no_answer: yes: an older version is given as its own Word file
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: yes — pm:answers.md "Every version is showing the same document, when opened in MS Word", filed as a bug, and pm:answers.md "each version opens as itself in Word, not the latest one". Carried by legal-document.open-in-editor.r.an-older-version-opens-as-its-own-file
```

```question
id: q.legal-document-open-in-editor-who-may
blocks: [legal-document.open-in-editor.k.who-may]
ask: screen.request-page.open-in-word is offered today to a lawyer or a legal admin, the same two roles every document control is offered to. The 2026-10-30 spec says who may open it is "The request's Deal Team and Legal". Is a stakeholder on the deal team meant to get this control too, which no document control offers them today?
options: [yes: the deal team and legal both, matching the spec, which widens every document control on this page and not just this one (recommended); no: lawyer and legal admin only, as every document control is gated today, and the spec's wording is read as loose rather than literal; deferred to the broader who-may-read-a-request question (q.legal-request-who-may-read), since access is not enforced on this app at all today]
recommended: yes: the deal team and legal both, matching the spec, which widens every document control on this page and not just this one
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: no — keep it lawyer and legal admin only, pm:answers.md "the same two roles every document control is gated to today". The spec's wording, pm:answers.md "is read as loose wording rather than a literal widening", so this answer also settles it for every other document control on the page rather than leaving them to ask again. Carried by legal-document.open-in-editor.r.who-may
```

```question
id: q.legal-document-open-in-editor-folder-made-then-file-fails
blocks: [legal-document.open-in-editor.k.part-done]
ask: Opening a document can write two things in one run: the request's editor-folder, when this is the request's first ever open, and the document's own editor-file. If the folder is made but creating the file inside it then fails (a connector error, a name clash), is the half-made folder kept for the next attempt to reuse, or rolled back?
options: [keep the folder and retry only the file; the folder is harmless on its own and every later document on the request needs it anyway (recommended); roll back the folder too, so a failed open leaves no trace; leave it to whichever the platform's own two-step write naturally does, and record that once there is code to read]
recommended: keep the folder and retry only the file; the folder is harmless on its own and every later document on the request needs it anyway
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "leave it to whatever the platform's own two-step write naturally does, recorded once there is code to read". Not the recommended option. This book asserts neither target: whether a half-made folder is kept or rolled back is for whoever writes legal-document.open-in-editor to record from the real write's own behaviour, the same way q.legal-document-contract-never-written leaves its own split for the developers to close
```

```question
id: q.legal-document-open-in-editor-re-read-while-open
blocks: [legal-document.open-in-editor.k.changed-while-open]
ask: While a document is open in Word, Word's text and comments come back into Clavia on their own (every 5 minutes, once the file has been idle 10). Should the request page re-read the documents and comments by itself while that is so, so they show without a reload, and how often?
options: [yes: when the window gets focus again, and once a minute, as the SharePoint hand-off of 1 Nov 2026 asks (recommended); yes: only when the window gets focus again; no: the person reloads the page]
recommended: yes: when the window gets focus again, and once a minute, as the SharePoint hand-off of 1 Nov 2026 asks
default_if_no_answer: yes: when the window gets focus again, and once a minute, as the SharePoint hand-off of 1 Nov 2026 asks
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: option A as this page writes them - pm:answers.md "yes: the page re-reads when the window gets focus again, and once a minute". She answered it on Atlas LB-672 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position. Recorded as dec.2026-11-19.the-page-re-reads-on-focus-and-each-minute.
level: edge
```

```question
id: q.legal-document-word-gets-page-changes-after-close
blocks: [legal-document.open-in-editor.k.changed-while-open]
ask: Open in Word made the SharePoint file once and reused it after, so edits made on the page after the first open never reached Word. While someone has the file open in Word, SharePoint refuses a new file over it. When do edits made on the page reach Word, and what does the page say meanwhile?
options: [at the next open, after everyone closes it, and the band says "Changes made here reach Word after everyone closes it." (recommended); at once, by keeping the file closed to Word while the page is typed into]
recommended: at the next open, after everyone closes it, and the band says "Changes made here reach Word after everyone closes it."
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes — pm:answers.md "Edits made in the app while someone has it open in Word reach Word at the next open, after everyone closes it", and Word's text is read first, pm:answers.md "so nothing typed in Word is lost". Carried by legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later
```

```question
id: q.legal-document-word-behind-band-removed
blocks: [legal-document.open-in-editor.k.changed-while-open]
ask: While somebody is in Word and the Word file lacks the page's newest words, the request page shows "Changes made here reach Word after everyone closes it." above the latest version (LB-514). Should the page keep showing that band?
options: [no: remove it, the page shows it at no time (recommended); yes: keep it]
recommended: no: remove it, the page shows it at no time
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: no — pm:answers.md "Remove the band that says “Changes made here reach Word after everyone closes it.”: the page shows it at no time." Carried by legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later
```

```question
id: q.legal-document-word-rebuild-error-shown
blocks: [legal-document.open-in-editor.k.changed-while-open, legal-document.open-in-editor.r.a-failed-rebuild-shows-its-reason]
ask: Open in Word sometimes cannot make the Word file again from the page: Word's copy has tracked changes the page does not have (for example an upload read before LB-506, with 44 of them), or SharePoint did not take the new file. The file then opens as it is, and `editorFile.rebuildError` says why. Should the request page show that reason, and where?
options: [yes: a note above the latest version gives the reason in plain words, for legal only (recommended); yes: as a tooltip on the row's "Editing in Word" line only, as Word's sync error is today; no: the page shows nothing]
recommended: yes: a note above the latest version gives the reason in plain words, for legal only
default_if_no_answer: no: the page shows nothing
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: option A as this page writes them - pm:answers.md "yes: a note above the latest version gives the reason in plain words, for legal only". She answered it on Atlas LB-677 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position. Recorded as dec.2026-11-19.a-failed-rebuild-shows-its-reason-to-legal.
level: edge
```

```question
id: q.legal-document-open-in-editor-the-band-names-the-version
blocks: [legal-document.open-in-editor.r.the-band-names-the-version]
ask: Once every version is editable, each version opens as its own working Word file. Today a document's row shows one "Editing in Word since … by …" line, for its one file. What does the row show while a version other than the newest is open in Word, or two versions are open at once?
options: [one line per version open in Word, naming it: "Editing v<n> in Word since … by …" (recommended); one line for the document, naming the people, with no version]
recommended: one line per version open in Word, naming it: "Editing v<n> in Word since … by …"
default_if_no_answer: one line per version open in Word, naming it: "Editing v<n> in Word since … by …"
door: two-way
level: edge
who: [product]
status: answered
answer: option A as this page writes them - pm:answers.md "one line per version open in Word, naming the version, the time and the person". She answered it on Atlas LB-673 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position
answer: none
```
