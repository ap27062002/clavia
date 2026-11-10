---
id: book.answer-legal-document-add
kind: generated
title: What happens when someone does this: Add a document to a request, or a new version to a document, and only a Word .docx
status: generated
---

# What happens when: Add a document to a request, or a new version to a document, and only a Word .docx

Action `legal-document.add`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-4-requests/legal-document/add.md](../part-4-requests/legal-document/add.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`), Requester (`actor.requester`).
- **Started from:** "Upload a document, with Uploading… while the file goes up and Adding… while it is put on the request" on Request page (the bottom of the Documents tab); "Upload v<n>: the file, its size and v<n> of <document>; Version name, filled with Our revision or <counterparty's first name>’s markup; Comment, optional; Cancel and Upload" on Request page (a dialog over the page, opened by screen.request-page.version-upload-new or screen.request-page.doc-menu-upload-new. Whose version it is is guessed from the file name and not asked: the counterparty's first name, markup, comments or redline in it reads as theirs, and the guess only fills the name, which can be changed).
- **Where the code starts it:** `screen.request-page.upload-document`, `screen.request-page.version-upload-dialog`, `screen.request-form.submit`.
- **Its own rules:** 9 (6 decided, 2 today, 1 unknown).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** legal-activity.l.request → keep; legal-document.l.request → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

`Legal Document | Add` brings a document onto a request. Given a request, it makes a new document from an uploaded file or from a template's first draft; given a document, it puts the uploaded file on it as the next version. Three controls reach it: Upload a document at the bottom of the Documents tab, Upload in the Upload v<n> dialog that Upload a New Version opens from a document's ⋯ menu and from its version menu, and Submit Request on the New Request dialog. Submit Request calls it once per template picked and once per file put under Their paper.

Since 2026-10-30 the only file it takes is a Word .docx ([dec.2026-10-30.documents-are-docx-only](../decisions/dec.2026-10-30.documents-are-docx-only.md), LB-192). That rule, its refusal and its words are what this page was written for. The rest of the action is written as the code does it today, at the depth the refusal needs; nothing about it is decided here beyond the .docx rule, and what is unsettled is asked in section 8.

(from [part-4-requests/legal-document/add.md](../part-4-requests/legal-document/add.md))

## 2. Rules it follows

#### legal-document.add.r.refuses-a-file-that-is-not-a-docx · A file that is not a .docx is refused, and nothing is written
**If** the file to add is not a Word .docx — its name does not end in `.docx`, in any case, or it carries a file type that is neither Word's .docx type nor the generic `application/octet-stream` — **then the system shall** refuse it before it reads, uploads or writes anything, saying `Only Word .docx files can be added. <file name> was not added.`, and **shall** do the same for a new version as for a new document. On the screen the refusal comes before the upload, so a refused file never reaches storage; in a pick of several files the .docx files are added and the refused ones are named in one message.
- Status: decided.
- Example legal-document.add.x.a-pdf-is-refused: Given RQ-1052 has one document, the Northwind NDA. When Ana picks Northwind-MSA.pdf under Upload a document, and later Clavia, asked in the chat, calls the same automation with Northwind-SOW.rtf. Then the screen says "Only Word .docx files can be added. Northwind-MSA.pdf was not added." and uploads nothing; the automation answers Clavia with "Only Word .docx files can be added. Northwind-SOW.rtf was not added." and writes nothing; RQ-1052 still has one document and no new thread line.
- Example legal-document.add.x.a-mixed-pick-adds-only-the-docx: Given Roger is filling in New Request and picks three files under Their paper at once. When the three are Northwind-NDA.DOCX, Northwind-NDA.pdf and Notes.txt. Then one message says "Only Word .docx files can be added. Northwind-NDA.pdf and Notes.txt were not added."; Northwind-NDA.DOCX is uploaded and, on Submit Request, becomes the request's document.

#### legal-document.add.r.a-file-becomes-a-document-or-the-next-version · A file becomes a new document, or the next version of the one it was put on
**When** a .docx is added to a request, **the system shall** make one document titled with the file's name less its extension, holding the file as version 1; **when** it is added to a document, **the system shall** put it on that document as the next version, named for whose paper it is; **and** in both cases it **shall** write one Version line on the request's thread.
- Status: today.
- Example legal-document.add.x.a-docx-is-the-next-version: Given the Northwind NDA on RQ-1052 has two versions, and a comparison of them sits beside it. When Ana picks Upload a New Version on the NDA with Northwind-NDA-v3.docx and uploads it as Northwind's markup, then does the same on the comparison with Northwind-NDA-marked.docx. Then the NDA gets version 3, named as Northwind's markup, and one Version line goes on the thread; the comparison gets its next version the same way, with its own Version line; today the deployed automation refuses the comparison and writes nothing, which is the gap and not the rule; read back: the NDA's version badge on the Documents tab, opened next, reads v3.

#### legal-document.add.r.the-first-version-is-named-for-the-document · A document's first version reads "<document name> v1"
**When** a document's first version has no name a person gave it, **the system shall** name it for the document, "<document name> v1" — the document's title without its file extension, then v1 — wherever the request page names a version: the version list, the version button's tip, the line above an older version, and the Compare, Send for signature and Email pickers. **The system shall** show a name a person gave v1, by Rename v1 or on upload, as given, and **shall** leave every later version's name as it is.
- Status: decided; open: q.legal-document-the-first-version-is-named-for-the-document.
- Example legal-document.add.x.each-first-version-is-named-for-its-document: Given RQ-1001 has Mutual NDA, drafted from the template, and acme-schedule, uploaded; each has one version, stored as "First draft" and "Uploaded". When Ana opens the version list of each, then uploads v2 of Mutual NDA as Our revision and renames acme-schedule's v1 to "Kim's schedule". Then Mutual NDA's list reads v1 Mutual NDA v1, and acme-schedule's reads v1 acme-schedule v1 · Latest; no two documents share a v1 name; with v2 on, Mutual NDA's list reads v2 Our revision · Latest and v1 Mutual NDA v1, and picking v1 says "You are looking at Mutual NDA v1."; acme-schedule's v1 then reads Kim's schedule; read back: after a reload of RQ-1001, the Compare and Send for signature pickers name the same versions Mutual NDA v1 and Kim's schedule.

#### legal-document.add.r.refuses-a-deleted-document · No version goes on a deleted document
**If** the document a new version is put on has been deleted, **then the system shall** refuse and write nothing; **if** neither a request nor a document is named, **or** neither a template nor a file is given, **then it shall** refuse too.
- Status: today.
- Example legal-document.add.x.a-docx-is-the-next-version: Given the Northwind NDA on RQ-1052 has two versions, and a comparison of them sits beside it. When Ana picks Upload a New Version on the NDA with Northwind-NDA-v3.docx and uploads it as Northwind's markup, then does the same on the comparison with Northwind-NDA-marked.docx. Then the NDA gets version 3, named as Northwind's markup, and one Version line goes on the thread; the comparison gets its next version the same way, with its own Version line; today the deployed automation refuses the comparison and writes nothing, which is the gap and not the rule; read back: the NDA's version badge on the Documents tab, opened next, reads v3.

#### legal-document.add.r.a-comparison-takes-new-versions · A comparison takes new versions like any document
**The system shall** take a new version on a comparison document exactly as on any other document — the same upload, the same naming, the same Version line — and **shall not** refuse one for its kind.
- Status: decided.
- Example legal-document.add.x.a-docx-is-the-next-version: Given the Northwind NDA on RQ-1052 has two versions, and a comparison of them sits beside it. When Ana picks Upload a New Version on the NDA with Northwind-NDA-v3.docx and uploads it as Northwind's markup, then does the same on the comparison with Northwind-NDA-marked.docx. Then the NDA gets version 3, named as Northwind's markup, and one Version line goes on the thread; the comparison gets its next version the same way, with its own Version line; today the deployed automation refuses the comparison and writes nothing, which is the gap and not the rule; read back: the NDA's version badge on the Documents tab, opened next, reads v3.

#### legal-document.add.r.each-new-version-gets-its-own-editable-doc · Each version added once every version is editable gets its own editable doc
**When** a version is added once every version is editable — a new document's first version, from a file or from a template's first draft, or the next version of a document — **the system shall** make that version its own editable doc from its words and keep the handle with that version, so it can still be typed into after newer versions come; the version before **shall** keep its own editable doc and its words as they are, and **shall not** have its text replaced by the new version's. A version stored before every version was editable **shall** get no editable doc of its own and stay read only, except the newest of them, which keeps the document's live doc (legal-document.add.r.the-last-version-stored-before). Not built yet: today a document has one editable doc, the newest version's, and an upload replaces its text.
- Status: decided; open: q.every-version-editable-storage.
- Example legal-document.add.x.v4-keeps-its-own-doc-when-v5-comes: Given the Northwind NDA's newest version is v4, added after every version became editable, and Ana changed "two years" to "three years" in it in place. When Roger uploads Northwind-NDA-v5.docx with Upload a New Version. Then the version menu ends at v5, and v5 shows the uploaded file's words, editable; v4 still shows "three years", and is still editable; read back: Ana reloads the request page, opens v4 and types "(mutual)" into its title, and it saves to v4; v5 is unchanged.

#### legal-document.add.r.a-new-version-is-the-next-after-the-newest · A new version is always the next after the newest, whichever version is on show
**When** a new version is uploaded to a document while an older version is on show, **the system shall** add it as the next number after the newest, exactly as when the newest is on show, and **shall** leave every older version, and the words typed into it, as they are. Not built yet as a case of its own: today only the newest can be typed into.
- Status: decided; open: q.every-version-editable-saving.
- Example legal-document.add.x.an-upload-while-v2-is-on-show: Given the Northwind NDA has v1, v2 and v3, all added after every version became editable; Ana has v2 on show and has typed into it. When Ana uploads Northwind-NDA-v4.docx with Upload a New Version from the version menu. Then the new version is v4, after v3, not a v2.1 or a new v3; v2 keeps Ana's typed words; read back: after a reload the version menu reads v4, v3, v2, v1, and v2 still shows Ana's words.

#### legal-document.add.r.the-last-version-stored-before · The newest version stored before every version was editable keeps its live doc and stays editable
**When** the first version is added to a document after every version became editable, on top of a newest version that was stored before then and holds the document's one live doc, **the system shall** keep that live doc as that version's own editable doc, with the words typed into it in place, so the version stays editable like one added since, and **shall** give the new version an editable doc of its own (legal-document.add.r.each-new-version-gets-its-own-editable-doc); no snapshot is taken and nothing is read only. Every other version stored before stays read only. Not built yet.
- Status: decided; open: q.legal-document-add-the-last-version-stored-before.
- Example legal-document.add.x.v3-was-the-newest-when-the-feature-came: Given the Acme MSA's newest version is v3, stored before every version became editable; Ana typed into it in place since. When Roger uploads v4, the first version added since every version became editable. Then v3 keeps the document's live doc as its own, with Ana's words, and stays editable; v4 gets its own editable doc (legal-document.add.r.each-new-version-gets-its-own-editable-doc); read back: after a reload the version menu ends at v4, and v3 opens with Ana's words in it, editable; v2 and v1 open read only.

#### legal-document.add.r.a-versions-editable-doc-cannot-be-made · The new version's editable doc cannot be made
**If** the file of a new version is stored but its own editable doc cannot be made, **then the system shall** do what q.legal-document-add-a-versions-editable-doc-cannot-be-made decides. The recommended option: nothing is added, the stored file is not named by any version, and the person is told why and may try again. Not built yet.
- Status: unknown; open: q.legal-document-add-a-versions-editable-doc-cannot-be-made.
- Example legal-document.add.x.the-editable-doc-fails: Given the Northwind NDA's newest version is v4. When Roger uploads v5, and making v5's editable doc fails after its file is stored. Then whether v5 is added at all, and what Roger is told, waits on q.legal-document-add-a-versions-editable-doc-cannot-be-made.

## 3. What happens to linked things

### Links this action changes

- **legal-activity.l.request** (legal-activity → legal-request): **keep**. The request keeps its thread and gains one Version line; a refused file writes no line.
  - Rule [legal-document.add.r.a-file-becomes-a-document-or-the-next-version](../part-4-requests/legal-document/add.md) · A file becomes a new document, or the next version of the one it was put on (its words are above).
- **legal-document.l.request** (legal-document → legal-request): **keep**. The request is not changed; it gains a document or one of its documents gains a version, and a refused file changes nothing.
  - Rule [legal-document.add.r.a-file-becomes-a-document-or-the-next-version](../part-4-requests/legal-document/add.md) · A file becomes a new document, or the next version of the one it was put on (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Version (kind.legal-activity-ev.version). Triggers that listen: none.

## 6. History rows it writes

- A person's history row of type Version (kind.legal-activity-ev.version); see [kind.legal-activity-ev.version](../part-4-requests/kinds-legal-activity-ev.md).

## 7. Other cases

- **call-fails**: [legal-document.add.r.a-versions-editable-doc-cannot-be-made](../part-4-requests/legal-document/add.md) · The new version's editable doc cannot be made (unknown; open: q.legal-document-add-a-versions-editable-doc-cannot-be-made).
- **changed-while-open**: n/a, settled by dec.2026-10-29.a-stale-write-is-refused, which answered q.obj-lb-request-another-writer-changes-it-while-open.
- **copy**: n/a, a document is never copied; a second draft is a second version on the same row.
- **deleted-link**: [legal-document.add.r.refuses-a-deleted-document](../part-4-requests/legal-document/add.md) · No version goes on a deleted document (today).
- **empty-input**: [legal-document.add.r.refuses-a-deleted-document](../part-4-requests/legal-document/add.md) · No version goes on a deleted document (today).
- **input-while-busy**: n/a, settled by dec.2026-10-29.one-call-at-a-time-per-control, which answered q.obj-lb-request-input-while-a-call-runs; Upload a document is disabled while a file goes up and while it is added.
- **outside**: [legal-document.add.x.a-pdf-is-refused](../part-4-requests/legal-document/add.md). Given RQ-1052 has one document, the Northwind NDA. When Ana picks Northwind-MSA.pdf under Upload a document, and later Clavia, asked in the chat, calls the same automation with Northwind-SOW.rtf. Then the screen says "Only Word .docx files can be added. Northwind-MSA.pdf was not added." and uploads nothing; the automation answers Clavia with "Only Word .docx files can be added. Northwind-SOW.rtf was not added." and writes nothing; RQ-1052 still has one document and no new thread line.
- **same-time**: [q.legal-document-add-same-time](../part-4-requests/legal-document/add.md). Open question: A new version reads the document's version list, adds one and writes the whole list back. Two people putting a version on one document at the same moment can each write a list that leaves out the other's. What should happen?
- **time**: n/a, the document or version is written at once.
- **who-may**: [q.legal-document-add-who-may](../part-4-requests/legal-document/add.md). Open question: `Legal Document | Add` checks nothing about who is calling: anybody who can call it can add a document or a version to any request. The Documents tab shows its controls to legal, and the New Request dialog lets the person asking attach their paper. Who may add a document, or a new version, to a request?

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.every-version-editable-saving](../part-0-front/features.md) (one-way door, answered): Saving, once every version can change. Asked in the same comment, question 2. If no answer: wait.
- [q.every-version-editable-storage](../part-0-front/features.md) (one-way door, answered): Each version needs its own editable copy. Asked of Apoorva Ankit in Atlas LB-542 comment e_6af318082a78505607d04675 (2026-11-10), question 1. If no answer: wait.
- [q.legal-document-add-the-last-version-stored-before](../part-4-requests/legal-document/add.md) (one-way door, answered): The PM chose that only versions added from now on are editable, and versions stored today stay read only (dec.2026-11-10.only-new-versions-get-an-editable-copy). On every document, the newest version stored today holds the document's one live doc, and may have words typed into it in place. When the first new version is added on top of it, what becomes of that version? If no answer: wait.
- [q.legal-document-add-who-may](../part-4-requests/legal-document/add.md) (one-way door, open): `Legal Document | Add` checks nothing about who is calling: anybody who can call it can add a document or a version to any request. The Documents tab shows its controls to legal, and the New Request dialog lets the person asking attach their paper. Who may add a document, or a new version, to a request? If no answer: wait.
- [q.legal-document-comparisons-stay-editable](../part-4-requests/legal-document/add.md) (one-way door, answered): The book carried "A comparison is read-only: it takes no new version" as a today rule, sourced from the backend alone — the code's own behaviour with no PM decision behind it. Is a comparison read-only, or does it take new versions like any document? If no answer: wait.
- [q.legal-document-add-a-versions-editable-doc-cannot-be-made](../part-4-requests/legal-document/add.md) (two-way door, open): Once every version is editable, adding a version stores its file and then makes its own editable doc. If the file is stored and the editable doc cannot be made, what happens? If no answer: nothing is added: no version names the stored file, the person is told the version could not be added and why, and may try again.
- [q.legal-document-add-same-time](../part-4-requests/legal-document/add.md) (two-way door, open): A new version reads the document's version list, adds one and writes the whole list back. Two people putting a version on one document at the same moment can each write a list that leaves out the other's. What should happen? If no answer: the second run reads the list again just before it writes and adds its one version there.
- [q.legal-document-only-docx](../part-4-requests/legal-document/add.md) (two-way door, answered): Which files may be added to a request as a document or as a new version of one? The pickers offered .docx, .doc, .pdf, .rtf, .txt and .odt, and the editing is built around a Word .docx. If no answer: only Word .docx, as a new document and as a new version, refused on the screen and on the server, with what is already stored left as it is.
- [q.legal-document-the-first-version-is-named-for-the-document](../part-4-requests/legal-document/add.md) (two-way door, answered): Every document on a request shows the same name on its first version — "First draft" for a template, "Uploaded" for a file — so the version lists read alike (LB-437). What should a first version be called? If no answer: the document's name and v1, "<document name> v1", with a name a person gives v1 kept as given.
- [q.legal-document-their-paper-stays-docx-only](../part-4-requests/legal-document/add.md) (two-way door, answered): Counterparty paper often arrives as a PDF, and the reference's Their paper tile on the New Request form says Word or PDF (LB-473). Ours says Upload a Word .docx and takes nothing else, under q.legal-document-only-docx. Should Their paper take a PDF? If no answer: keep .docx only, as decided: editing, version compare, Word comments and signing all work on a .docx.
- [q.obj-lb-request-another-writer-changes-it-while-open](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaced the whole follower list rather than adding to it (the Follow button, since taken out by LB-90, sent the list it had read with one id toggled), so one person's follow silently unfollowed everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (before LB-127 the hook read `if (statusOf(r) === status) return false`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it? If no answer: the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes.
- [q.obj-lb-request-input-while-a-call-runs](../part-4-requests/obj-lb-request/00-about.md) (two-way door, answered): Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx "disabled={teamPending || assigning"`). The submit form disables its button and tests the flag again in the handler before it calls (before LB-127 the handler read `if (!can || isPending) return`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx "disabled={isPending || !may}"`). Re-routing disabled nothing at all and guarded in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label; that control left the request menu with LB-440. And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx "const { move } = useStatusMove()"`). What should a screen do with new input while its own call is still running? If no answer: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice.

See also: [the legal-document page](../part-4-requests/legal-document/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
