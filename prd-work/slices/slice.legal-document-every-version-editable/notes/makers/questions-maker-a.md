---
slice: slice.legal-document-every-version-editable
kind: questions
made_by: make-decisions
date: 2026-11-11
---

# Questions for the person: slice.legal-document-every-version-editable

5 one-way questions from maker-a. 2 are open (batch 1) for the PM, Apoorva Ankit, and block 3 case rows and 2 hard parts; while nobody answers, each default holds: Add writes nothing more, deletes nothing and sends nothing, and checks callers as it does today. 3 were answered by Sujal Aggarwal in chat on 2026-11-11 and are carried by decision pages in the book (batch 2).

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-document-add-a-doc-left-when-the-version-write-fails | legal-document.add.k.doc-made-row-write-fails, legal-document.add~legal-document.l.request | the same run erases both, the stored file and the editable doc, the doc once the platform erase call is proven to exist (o.06) | keep today: write nothing and delete nothing |
| 1 | q.legal-document-add-who-may | legal-document.add.k.any-caller-makes-a-doc, legal-document.add.k.who-may | the people on the request — legal, the person who asked and the deal team — and nobody else | keep today: Add checks nothing about who calls it |
| 2 | q.legal-document-add-the-last-version-stored-before | legal-document.add.r.the-last-version-stored-before | answered by Sujal Aggarwal, 2026-11-11 | answered |
| 2 | q.legal-document-edit-in-place-burst-per-version | legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document | answered by Sujal Aggarwal, 2026-11-11 | answered |
| 2 | q.legal-document-edit-in-place-a-cleared-approval-who-is-told | legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval | answered by Sujal Aggarwal, 2026-11-11 | answered |

## q.legal-document-add-a-doc-left-when-the-version-write-fails

```question
id: q.legal-document-add-a-doc-left-when-the-version-write-fails
slice: slice.legal-document-every-version-editable
cases: [legal-document.add~legal-document.l.request, legal-document.add.k.doc-made-row-write-fails, hp.half-made-add-leaves-orphans]
ask: Once every version is editable, adding a version stores the uploaded file, makes the version's own editable doc, and then writes the version onto the document. If the run stops part way (the doc cannot be made, or the doc is made but the version write fails or loses a race), no version is added, and what it already made is named by nothing: the uploaded stored file, and the editable doc if it was made. Both hold the file's words, and no document delete can ever reach them. What should happen to them?
options: [the same run erases both, the stored file and the editable doc, the doc once the platform erase call is proven to exist (o.06); both are recorded on the document row as made but unused, so the document's delete erases them later; keep today: write nothing and delete nothing]
recommended: the same run erases both, the stored file and the editable doc, the doc once the platform erase call is proven to exist (o.06)
default_if_no_answer: keep today: write nothing and delete nothing
reference: pm:answers.md "undo everything and tell the person the submission failed"
reference_option: the same run erases both, the stored file and the editable doc, the doc once the platform erase call is proven to exist (o.06)
door: one-way
door_tests:
- stored data: yes, the second option writes a new list of made-but-unused files and docs on the document row, a new stored shape
- people part way: no, an add runs at once and holds nobody in a wait
- deletes data: yes, the first option erases a stored file and an editable doc in the same run, and the second erases them later with the document
- sends to real people: no, nothing leaves the app under any option
- money: no, nothing is charged
- law or privacy: yes, both left items hold the contract's words; under the default no delete can ever reach them, against the erase promise of dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy (GDPR Art. 17)
- permissions: no, the same people may add and delete
blocks: [legal-document.add.k.doc-made-row-write-fails, legal-document.add~legal-document.l.request]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Roger uploads v5 to document D1 on request R1 after the build. The run stores the file F5, then either the doc call fails, or it makes doc A5 and the write of v5 onto D1's version list fails or loses a race. Under dec.2026-11-11.a-version-whose-doc-cannot-be-made-adds-nothing no version is added and Roger is told to try again; F5, and A5 when it was made, are named by nothing. Rows: legal-document.add~legal-document.l.request, legal-document.add.k.doc-made-row-write-fails. Hard part: hp.half-made-add-leaves-orphans.

### 2. Who is hurt, and how many
The person whose contract words are in F5 and A5, and the client whose deal it is: a delete of D1 or R1 never reaches them. Each failed add leaves one file, and one doc when the doc was made; a retry that fails again leaves more. Unknown: count of failed doc calls and failed version writes on the tenant.

### 3. What the reference product does
The PM team is the reference. For a half-done create the PM ruled: pm:answers.md "undo everything and tell the person the submission failed" (q.obj-lb-request-create-half-done). For a document's delete Apoorva Ankit's 10A: pm:answers.md "deleting a document erases every version's copy". Together they point to the first option: a half-done add is undone, and no copy of the words outlives the document. Neither was asked about a file or doc left by a failed add, and the first option needs an erase call the app's platform door may not have (o.06), so this stays a question. Pages opened, all silent on a failed add: pm:request-2026-11-02-row-menu-delete.md, pm:request-2026-11-02-version-popover.md, pm:request-2026-11-10-doc-playbook-ask.md, pm:request-2026-11-04-attach-any-version.md, pm:request-2026-11-03-lb-319-document-menu.md.

### 4. What our code does today
A failed doc call keeps no new handle: be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "a refused or failed doc call keeps no new artifact id". The platform door takes no erase: be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json "method must be GET, POST or PUT". Book rule: legal-document.add.r.a-versions-editable-doc-cannot-be-made.

### 5. Options
1. The same run erases both, the stored file and the editable doc; the doc once the platform erase call is proven (o.06).
2. Both are recorded on the document row as made but unused, and the document's delete erases them later.
3. Keep today: write nothing and delete nothing.

### 6. Cost to people part way through
Nobody waits on an add. Roger, retrying: under every option he is told to try again and his retry is a new add; under 1 nothing is left from the failed try, under 2 the row lists it, under 3 it stays on the platform with no name.

### 7. Data shape and undo
Option 1 erases a file and a doc for good: cannot come back, but nothing names them. Option 2 adds a new list to the document row: a stored shape change. Option 3 changes nothing and can be replaced by 1 or 2 later, though the items left meanwhile stay unnamed unless someone finds them.

### 8. Law and privacy
GDPR Art. 17: a client's erase request on R1 cannot reach F5 or A5 under option 3. legal-document.keep.for-ever promises a delete destroys a document's words for good; option 3 breaks that promise for every failed add.

### 9. Pick and why
Recommended: option 1, the PM's undo-everything rule, and the only option that leaves no copy behind. Pre-mortem: three months later the platform still has no erase call for a doc, so option 1 erases the file and leaves the doc. Guard: the build proves the erase call first (o.06); if it does not exist, the PM is asked again between options 2 and 3.

### 10. Proof that it works
Given document D1 on request R1 with v1 to v4, and the write of the version list set to fail after the doc is made
When Roger uploads a .docx as a new version
Then D1 still has v1 to v4, Roger is told the version could not be added, and neither the uploaded file nor the doc made for it can be found on the platform afterwards

## q.legal-document-add-who-may

```question
id: q.legal-document-add-who-may
slice: slice.legal-document-every-version-editable
cases: [legal-document.add.k.any-caller-makes-a-doc, hp.add-makes-docs-for-any-caller]
ask: `Legal Document | Add` checks nothing about who is calling: anybody who can call it can add a document or a version to any request, and once every version is editable each call also makes a lasting editable doc of the file's words. The Documents tab shows its controls to legal, and the New Request dialog lets the person asking attach their paper. Who may add a document, or a new version, to a request?
options: [the people on the request — legal, the person who asked and the deal team — and nobody else; legal only, plus the person who asked while they submit; anybody who may open the request; keep today: Add checks nothing about who calls it]
recommended: the people on the request — legal, the person who asked and the deal team — and nobody else
default_if_no_answer: keep today: Add checks nothing about who calls it
reference: pm:answers.md "only the people on a request may post to it: the person who asked, the person it is assigned to, the deal team, and legal"
reference_option: the people on the request — legal, the person who asked and the deal team — and nobody else
door: one-way
door_tests:
- stored data: no, who may add changes no stored shape
- people part way: no, an add runs at once; nobody is part way through one
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, a caller off the request can today put a lasting editable copy of a file's words on any request
- permissions: yes, the options decide who may add, a server check that does not exist today
blocks: [legal-document.add.k.any-caller-makes-a-doc, legal-document.add.k.who-may]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Zed, who is on no part of request R1, calls `Legal Document | Add` directly with a file and R1's id. Today the call succeeds; after the build it also makes a lasting editable doc of the file's words on R1. Who may add? Row: legal-document.add.k.any-caller-makes-a-doc. Hard part: hp.add-makes-docs-for-any-caller.

### 2. Who is hurt, and how many
Every request: a direct caller can add to any of them (unknown: count of people who can reach the automation on the tenant). The legal team of a request, which would find a document nobody on the request put there.

### 3. What the reference product does
The PM team is the reference. For posting on a request Apoorva Ankit ruled: pm:answers.md "only the people on a request may post to it: the person who asked, the person it is assigned to, the deal team, and legal". For typing into a document Vinay Khatri ruled: pm:answers.md "legal side only: the assignee, the request owner and the legal deal team edit". The posting answer is closest to adding a file, and it is the recommended option; the editing answer pulls toward legal only. Neither was asked about Add, so the PM decides. Page opened: pm:request-2026-11-02-who-may-change-a-request.md, about a request's status and assignee, silent on Add.

### 4. What our code does today
Add checks nothing about who calls it (hp.add-makes-docs-for-any-caller); the book's case row legal-document.add.k.who-may points at this question, and the page's who_may lists lawyer, legal admin and requester with no server check.

### 5. Options
1. The people on the request: legal, the person who asked and the deal team, and nobody else.
2. Legal only, plus the person who asked while they submit.
3. Anybody who may open the request.
4. Keep today: Add checks nothing about who calls it.

### 6. Cost to people part way through
Nobody is part way through an add. A deal team member who uploads a version today: under 1 and 3 keeps doing so; under 2 is refused from now on.

### 7. Data shape and undo
No option changes a stored shape. A refusal can be lifted later with no loss; documents added meanwhile by callers off the request stay under option 4.

### 8. Law and privacy
GDPR Art. 5(1)(f) (integrity and confidentiality): under option 4 anybody who can call the automation can put a lasting copy of a file on a client's request. No message is sent.

### 9. Pick and why
Recommended: option 1, the PM's rule for posting on a request, which matches who works on a request. Pre-mortem: three months later a deal team member adds a version legal did not expect, and it is the newest a signer gets. Guard: the PM may pick option 2; the Version line on the Activity names who added it under every option.

### 10. Proof that it works
Given request R1 with Ana as legal, Roger as the person who asked, Dee on the deal team, and Zed on no part of R1
When each of them calls `Legal Document | Add` with a .docx for R1
Then Ana's, Roger's and Dee's files are added as documents, and Zed's call is refused with the reason and adds nothing

## q.legal-document-add-the-last-version-stored-before

```question
id: q.legal-document-add-the-last-version-stored-before
slice: slice.legal-document-every-version-editable
cases: [legal-document.open-in-editor~kind.legal-document-editor.google, legal-document.open-in-editor~kind.legal-document-editor.sharepoint, legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-comment.sync-comment~kind.legal-comment-origin.in-word, hp.word-sessions-open-at-deploy]
ask: The PM chose that only versions added from now on are editable, and versions stored today stay read only (dec.2026-11-10.only-new-versions-get-an-editable-copy). On every document, the newest version stored today holds the document's one live doc, and may have words typed into it in place. When the first new version is added on top of it, what becomes of that version?
options: [it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own; it becomes read only like the other versions stored before, and the words typed into it are kept on it, read only, as "v<n> with edits" (legal-document.edit-in-place.r.typed-text-stays-on-its-version)]
recommended: it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own
default_if_no_answer: it becomes read only like the other versions stored before, and the words typed into it are kept on it, read only, as "v<n> with edits" (legal-document.edit-in-place.r.typed-text-stays-on-its-version)
reference: pm:answers.md "it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own"
reference_option: it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own
door: one-way
door_tests:
- stored data: yes, the document's one live doc handle becomes the handle of that one version in the versions list, a new stored shape for every document already in the store
- people part way: yes, a person with that version open in Word when the build ships gets their words back into it instead of a refusal, and a person typing into it keeps typing into it after a new upload
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the words stay in the same live doc they are in today, and the document's delete erases it
- permissions: no, the same legal people may type into it
blocks: [legal-document.add.r.the-last-version-stored-before]
who: Sujal Aggarwal
batch: 2
status: answered
answer: Sujal Aggarwal, in chat, 2026-11-11, the recommended option: it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own. Carried by dec.2026-11-11.the-last-stored-version-keeps-its-live-doc
```

### 1. Restate the case
Document D1 has v1 to v3 stored before the build; v3 holds the live doc with words Ana typed. Roger uploads v4 after the build. Rows: the two editor kind rows and the two comment origin rows. Hard part: hp.word-sessions-open-at-deploy.

### 2. Who is hurt, and how many
Every document already stored, one version each (unknown: count on the tenant), and people with that version open in Word at deploy.

### 3. What the reference product does
The PM team is the reference: pm:answers.md "it keeps that live doc as its own editable doc, so it stays editable with the words typed into it, and the new version gets an editable doc of its own". The 1B answer covers the other versions stored before.

### 4. What our code does today
An upload after typing takes a "v<n> with edits" snapshot: legal-document.edit-in-place.r.typed-text-stays-on-its-version.

### 5. Options
1. The version keeps its live doc and stays editable (answered).
2. It becomes read only with a "v<n> with edits" snapshot.

### 6. Cost to people part way through
A Word session on v3 open at deploy: its words come back into v3 under 1, are refused under 2.

### 7. Data shape and undo
Under 1 the live doc handle moves to v3's entry; under 2 a snapshot is written. Both are one-way.

### 8. Law and privacy
GDPR Art. 17: v3's words stay in a live doc the document's delete erases.

### 9. Pick and why
The person's answer: option 1. See dec.2026-11-11.the-last-stored-version-keeps-its-live-doc for the pre-mortem and guard.

### 10. Proof that it works
Given D1 with v3 stored before the build holding the live doc with Ana's typed words
When Roger uploads v4
Then v3 opens editable with Ana's words, no "v3 with edits" exists, and v4 has its own editable doc

## q.legal-document-edit-in-place-burst-per-version

```question
id: q.legal-document-edit-in-place-burst-per-version
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place~legal-activity.l.request, hp.edit-line-burst-key-has-no-version]
ask: Once every version is editable, an edit to an older version writes the usual edited line, naming the version (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy). The burst rule is one line per person per document per 10 minutes. When one person edits two versions of a document within 10 minutes, is that one line or two? And does an edit to an older version set the document's last editor, as any save does today?
options: [one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save; one line per person per document per 10 minutes as today, naming the version of its first save, and the last editor is set as on any save; one line per person per version, and only an edit to the newest version sets the last editor]
recommended: one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save
default_if_no_answer: one line per person per document per 10 minutes as today, naming the version of its first save, and the last editor is set as on any save
reference: pm:answers.md "one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save"
reference_option: one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save
door: one-way
door_tests:
- stored data: yes, the Activity history line's burst lookup and its pointer now carry the version
- people part way: no, an edit burst holds nobody in a wait
- deletes data: no, nothing is removed
- sends to real people: no, an Activity line sends nothing
- money: no, nothing is charged
- law or privacy: no, the line names the same person and document as today
- permissions: no, the same people may edit
blocks: [legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document]
who: Sujal Aggarwal
batch: 2
status: answered
answer: Sujal Aggarwal, in chat, 2026-11-11, the recommended option: one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save. Carried by dec.2026-11-11.one-edit-line-per-version
```

### 1. Restate the case
Ana edits v2 then v5 of D1 within 10 minutes. One edited line or two? Row: legal-document.edit-in-place~legal-activity.l.request. Hard part: hp.edit-line-burst-key-has-no-version.

### 2. Who is hurt, and how many
Readers of a request's Activity; each person who edits two versions within 10 minutes (unknown: count on the tenant).

### 3. What the reference product does
The PM team is the reference: pm:answers.md "one line per person per version per 10 minutes, so each line names one version, and the last editor is set as on any save". 10A asks that the line name the version.

### 4. What our code does today
The burst lookup keys on document and person: be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json "str(asMap(p.ref).docId) == docId".

### 5. Options
1. One line per person per version (answered).
2. One line per person per document, as today.
3. One line per version, and only the newest sets the last editor.

### 6. Cost to people part way through
Nobody waits on a line; a burst open at deploy ends within 10 minutes.

### 7. Data shape and undo
Per-version lines stay in the history once written. One-way.

### 8. Law and privacy
n/a: no new personal data.

### 9. Pick and why
The person's answer: option 1. See dec.2026-11-11.one-edit-line-per-version.

### 10. Proof that it works
Given D1 with v2 and v5 editable
When Ana saves into v2 and 4 minutes later into v5
Then R1's Activity has two lines by Ana, one naming v2 and one naming v5

## q.legal-document-edit-in-place-a-cleared-approval-who-is-told

```question
id: q.legal-document-edit-in-place-a-cleared-approval-who-is-told
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place~legal-activity.l.request, hp.edit-line-burst-key-has-no-version]
ask: Once every version is editable, an edit to an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). What does the clear write to the request's Activity, and is anybody told?
options: [one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody; the same line, and the approvers are told by the app's usual notice, as a withdrawn approval tells them; no line and no message: the version simply no longer shows as approved]
recommended: one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody
default_if_no_answer: no line and no message: the version simply no longer shows as approved
reference: pm:answers.md "one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody"
reference_option: one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody
door: one-way
door_tests:
- stored data: yes, the request's Activity gains a new kind of history line
- people part way: yes, approvers who already approved a version find it no longer approved after an edit
- deletes data: no, this choice only adds a line
- sends to real people: no, the chosen option sends nothing; only the turned-down second option tells the approvers
- money: no, nothing is charged
- law or privacy: no, the line names the version and the editor
- permissions: no, the same people may edit and approve
blocks: [legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval]
who: Sujal Aggarwal
batch: 2
status: answered
answer: Sujal Aggarwal, in chat, 2026-11-11, the recommended option: one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody. Carried by dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody
```

### 1. Restate the case
Bo approved v2 of D1; Ana types into v2 and the approval clears. What is written, and is Bo told? Row: legal-document.edit-in-place~legal-activity.l.request. Hard part: hp.edit-line-burst-key-has-no-version.

### 2. Who is hurt, and how many
Approvers of an edited version (1 or more per approval); unknown: count of approved versions on the tenant.

### 3. What the reference product does
The PM team is the reference: pm:answers.md "one Activity line saying that the edit cleared that version's approval, naming the version, and no message to anybody". 7A sets the clear itself.

### 4. What our code does today
Today an edit never touches an approval: legal-document.edit-in-place.r.an-edit-clears-the-versions-approval.

### 5. Options
1. One line, no message (answered).
2. The same line and a notice to the approvers.
3. No line and no message.

### 6. Cost to people part way through
Bo sees the line on the Activity under 1, gets a notice under 2, sees only the missing approval under 3.

### 7. Data shape and undo
A new Activity line kind under 1 and 2; a notice under 2 cannot be taken back. One-way.

### 8. Law and privacy
n/a: no message is sent and no new personal data is kept.

### 9. Pick and why
The person's answer: option 1. See dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody.

### 10. Proof that it works
Given v2 of D1 approved by Bo
When Ana types into v2 and the save lands
Then v2 is no longer approved, R1's Activity has one line naming v2, and Bo has no new notice
