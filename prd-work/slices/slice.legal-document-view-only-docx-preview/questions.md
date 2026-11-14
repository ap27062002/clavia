---
slice: slice.legal-document-view-only-docx-preview
kind: questions
made_by: make-decisions
date: 2026-11-13
---

# Questions for the person: slice.legal-document-view-only-docx-preview

Seven questions, all one-way, all for the PM (Apoorva Ankit). They block the view-only pane going live: it reverses
rules the PM decided (typing in place, Accept and Reject in the app, the editor beside a chat, comments on selected
words) and shows tracked changes to more people. While nobody answers, nothing is decided: the draft PR waits, and
the build switch DOCUMENT_EDITING stays as built (off) only in the draft.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-document-view-only-docx-preview | legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place, legal-document.edit-in-place.r.the-page-follows-the-files-layout | yes: the pane shows the Word file read only, every edit is made in Word | wait |
| 1 | q.legal-document-view-only-accept-reject-in-word | legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change, legal-document.accept-reject-change.r.accept-all-and-reject-all, legal-document.accept-reject-change.r.show-clean-copy | yes: marks only in the app, accept or reject in Word | wait |
| 1 | q.legal-document-view-only-chat-panel | legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat | the Word file read only, Clavia's changes as marks, Open in Word to accept or reject | wait |
| 1 | q.legal-comment-view-only-anchored-comments | legal-comment.r.the-pane-beside-a-document-holds-the-version-on-screen | yes: threads in the pane without a highlight; a quoted comment is made in Word | wait |
| 1 | q.legal-document-view-only-tracked-changes-for-everyone | legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place | yes: every version's tracked changes for everyone who can open it | wait |
| 2 | q.legal-document-view-only-word-comments | legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place | off: no Word comment is drawn in the view | wait |
| 2 | q.legal-document-view-only-ask-and-playbook-on-the-file | legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place | yes: accept the loss while the view is read only | wait |

## q.legal-document-view-only-docx-preview

```question
id: q.legal-document-view-only-docx-preview
slice: slice.legal-document-view-only-docx-preview
cases: [hp.decided-rules-reversed, hp.typed-versions, hp.export-on-click]
ask: Vinay Khatri asked for the document pane to only show the version's Word file, drawn by docx-preview with the platform's tweaks, read only, and to take out typing in the app where it costs the Word look. That reverses dec.2026-11-03.a-document-is-typed-into-in-place and option 2 of q.legal-document-the-page-is-closer-to-the-file. Should the request page stop editing in place, with every edit made in Word (Open in Word), while Download, Compare and the version list stay? He added on 2026-11-12: for now view only, writing later; tracked changes always shown (no hide/clean view). He added on 2026-11-13: the editor's code is kept, hidden behind one build switch, DOCUMENT_EDITING, off by default; turning the switch on brings today's editing back unchanged. Whether a file's own Word comments are drawn is asked on its own, in q.legal-document-view-only-word-comments; this question does not settle it.
options: [yes: the pane shows the Word file read only (each version shows its stored file; when the live doc has words the newest version's file lacks, a line says so and Show with latest edits makes the Word file with them, as Download makes it, only on that click; a file's own Word comments are not drawn), and every edit is made in Word, while typing in place, Show changes and the Saving line go; keep typing in place as decided, and draw the read-only views with the platform's docx-preview tweaks only; a Word view by default with an Edit button that opens today's editor]
recommended: yes: the pane shows the Word file read only (each version shows its stored file; when the live doc has words the newest version's file lacks, a line says so and Show with latest edits makes the Word file with them, as Download makes it, only on that click; a file's own Word comments are not drawn), and every edit is made in Word, while typing in place, Show changes and the Saving line go
default_if_no_answer: wait
reference: pm:request-2026-11-11-view-only-docx-preview.md "scrap the edit part if it is taking the word experience away"
read:
- pm:request-2026-11-11-view-only-docx-preview.md
searched: [view only, docx-preview, edit part, typed into in place, writing later]
reference_option: yes: the pane shows the Word file read only (each version shows its stored file; when the live doc has words the newest version's file lacks, a line says so and Show with latest edits makes the Word file with them, as Download makes it, only on that click; a file's own Word comments are not drawn), and every edit is made in Word, while typing in place, Show changes and the Saving line go
door: one-way
door_tests:
- stored data: no, the live doc, its tracked changes, the snapshots and the threads are kept as they are under every option
- people part way: yes, legal people typing into the newest version today lose the place they type, and versions typed into before the next upload open on their stored file
- deletes data: no, nothing is removed; typed words stay in the live doc and its snapshots
- sends to real people: no, the view only reads files and nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the same people open the same versions
- permissions: yes, it takes away a right the PM gave the legal side (dec.2026-11-03.only-legal-types-into-a-document): who may type into the document in the app
blocks: [legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place, legal-document.edit-in-place.r.the-page-follows-the-files-layout]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only (dec.2026-11-13.the-request-document-is-view-only)
```

### 1. Restate the case
Ana (legal) opens request RQ-1 and its newest version v3. Today she types into v3 in place. With the change, the
pane draws v3's Word file read only, and she edits in Word. Hard parts hp.decided-rules-reversed, hp.typed-versions,
hp.export-on-click.

### 2. Who is hurt, and how many
Every legal person who types into a request's document in the app: unknown, count on the tenant. Requesters only read,
so they lose nothing.

### 3. What the reference product does
Legal Brain copies no other product; the PM team is the reference. The ask came from Vinay Khatri:
pm:request-2026-11-11-view-only-docx-preview.md "scrap the edit part if it is taking the word experience away",
pm:request-2026-11-11-view-only-docx-preview.md "we are going to only viewing and will allow write later" and
pm:request-2026-11-11-view-only-docx-preview.md "can we make it hidden for now so that when this requirement comes we dont have to do all this again".
The PM has not confirmed it in pm:answers.md.

### 4. What our code does today
The book holds typing in place as decided (legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place).
The draft adds one switch: fe:clavia/intake/documentEditing.ts "export const DOCUMENT_EDITING: boolean = import.meta.env.VITE_DOCUMENT_EDITING === '1'".
Off, the pane is view only: fe:clavia/intake/RequestPage.tsx "const typesHere = DOCUMENT_EDITING && !snapEdits".

### 5. Options
- View only, every edit in Word (as asked, as built with the switch off).
- Keep typing in place, use the platform's docx-preview tweaks only for read-only views.
- A Word view by default with an Edit button that opens today's editor.

### 6. Cost to people part way through
View only: Ana, half way through typing in v3, finds no place to type and must Open in Word. A version typed into
before the next upload opens on its stored file, with Show with latest edits to see the typed words. Keep typing: no
change. Edit button: one more click for Ana.

### 7. Data shape and undo
Nothing stored changes under any option. The switch is a build setting, so going back is a rebuild with
VITE_DOCUMENT_EDITING=1 and a deploy, with no loss.

### 8. Law and privacy
n/a: the same people open the same versions; no personal data is added, moved or shown to someone new.

### 9. Pick and why
Where it lands: nothing changes in the book until the PM answers. On an answer, legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place and legal-document.edit-in-place.r.the-page-follows-the-files-layout get the chosen option as their new sentence.
Recommend view only, as Vinay Khatri asked, with the editor kept behind the switch. Pre-mortem: three months later
legal works in Word only and words typed in the live doc before the switch are missed. Guard: the "This shows the file
as uploaded" line and Show with latest edits.

### 10. Proof that it works
Given request RQ-1 with version v3 that has a Word file, and the build with DOCUMENT_EDITING off
When Ana (legal) opens RQ-1
Then the pane draws v3's Word file, offers no place to type, and Open in Word, Download and Compare still work

## q.legal-document-view-only-accept-reject-in-word

```question
id: q.legal-document-view-only-accept-reject-in-word
slice: slice.legal-document-view-only-docx-preview
cases: [hp.decided-rules-reversed]
ask: With the document pane read only (q.legal-document-view-only-docx-preview), Show changes with Accept and Reject, Accept all and Reject all, and Show clean copy have no place in the app. Tracked changes still show in the Word file's view as red and green marks with their authors (LB-581). Should accepting and rejecting move to Word only? Vinay Khatri added on 2026-11-12: for now view only, writing later; tracked changes always shown (no hide/clean view). Show clean copy would then not come back in the app.
options: [yes: tracked changes are shown in the app as marks only, and are accepted or rejected in Word (Open in Word); keep Show changes with Accept and Reject in the app beside the read-only view]
recommended: yes: tracked changes are shown in the app as marks only, and are accepted or rejected in Word (Open in Word)
default_if_no_answer: wait
reference: silent: whether accepting and rejecting tracked changes moves from the app to Word
read:
- pm:request-2026-11-11-view-only-docx-preview.md
- pm:answers.md
searched: [accept, reject, clean copy, accept all, Open in Word]
reference_option: none
door: one-way
door_tests:
- stored data: no, the tracked changes stay in the live doc as they are
- people part way: yes, a legal person with changes waiting to be accepted in the app must now finish them in Word
- deletes data: no, nothing is removed; no change is accepted or rejected by the switch
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the same people see the same changes
- permissions: yes, it takes away the legal side's right to accept or reject in the app (legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change)
blocks: [legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change, legal-document.accept-reject-change.r.accept-all-and-reject-all, legal-document.accept-reject-change.r.show-clean-copy]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only (dec.2026-11-13.the-request-document-is-view-only)
```

### 1. Restate the case
Ana (legal) opens RQ-1. Clavia proposed 4 tracked changes in v3. Today she clicks Show changes and accepts 2, rejects
2. With the change she sees the 4 marks and opens the file in Word to accept or reject them. Hard part
hp.decided-rules-reversed.

### 2. Who is hurt, and how many
Every legal person who accepts or rejects changes in the app: unknown, count on the tenant.

### 3. What the reference product does
Silent. The PM team is the reference, and no PM words say where accepting and rejecting happen. I read
pm:request-2026-11-11-view-only-docx-preview.md and pm:answers.md for accept, reject, clean copy and Open in Word.
Vinay Khatri's words say the view only views and tracking stays on; they do not name Accept or Reject. The
recommended option is my reading of the request, not the PM's words.

### 4. What our code does today
The view draws every tracked change: fe:clavia/shared/docxView/render.ts "renderChanges: true,". With the switch off the
Playbook and Ask tabs offer no Accept: fe:clavia/intake/documentEditing.ts "return editing ? blocked : VIEW_ONLY_REASON".

### 5. Options
- Marks only in the app, accept or reject in Word (as asked).
- Keep Show changes with Accept and Reject beside the read-only view.

### 6. Cost to people part way through
Marks only: Ana's 4 waiting changes stay waiting; she finishes them in Word. Keep: no change for her.

### 7. Data shape and undo
Nothing stored changes. Going back is turning the switch on, which brings Accept and Reject back unchanged.

### 8. Law and privacy
n/a: no new person sees a change, and nothing is deleted.

### 9. Pick and why
Where it lands: nothing changes in the book until the PM answers. On an answer, legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change, legal-document.accept-reject-change.r.accept-all-and-reject-all and legal-document.accept-reject-change.r.show-clean-copy get the chosen option as their new sentence.
Recommend marks only, as asked. Pre-mortem: a requester's document waits weeks because legal forgets to open Word.
Guard: the marks stay drawn, so the waiting changes are visible on every open.

### 10. Proof that it works
Given RQ-1's live doc holds 4 tracked changes by Clavia, and the build with DOCUMENT_EDITING off
When Ana (legal) opens RQ-1
Then the 4 changes are drawn as marks by "Clavia", no Accept, Reject or Show clean copy control is shown, and Open in Word is offered

## q.legal-document-view-only-chat-panel

```question
id: q.legal-document-view-only-chat-panel
slice: slice.legal-document-view-only-docx-preview
cases: [hp.decided-rules-reversed]
ask: Clavia's proposed edits from a chat still land in the live doc as tracked changes. With the document read only in the app (q.legal-document-view-only-docx-preview), the panel beside the chat can show them as marks in the Word file's view but cannot accept or reject them. What should the panel do?
options: [show the document's Word file read only, Clavia's changes as marks by "Clavia", with Open in Word to accept or reject them there; keep the editor with Accept and Reject in this panel only]
recommended: show the document's Word file read only, Clavia's changes as marks by "Clavia", with Open in Word to accept or reject them there
default_if_no_answer: wait
reference: pm:request-2026-11-11-view-only-docx-preview.md "only support view functionality in the preview with docx-preview"
read:
- pm:request-2026-11-11-view-only-docx-preview.md
searched: [chat, side panel, view only, preview]
reference_option: show the document's Word file read only, Clavia's changes as marks by "Clavia", with Open in Word to accept or reject them there
door: one-way
door_tests:
- stored data: no, Clavia's edits land in the live doc as tracked changes, as today
- people part way: yes, a chat with proposed edits waiting in the panel loses its Accept and Reject in the app
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the same people see the same document
- permissions: yes, it takes away the legal side's right to accept or reject Clavia's edits beside the chat
blocks: [legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only (dec.2026-11-13.the-request-document-is-view-only)
```

### 1. Restate the case
Ana asks Clavia in a chat to tighten clause 7 of RQ-1. Clavia proposes 2 edits. Today the editor opens beside the chat
with Accept and Reject. With the change the panel shows the Word file with 2 marks by "Clavia" and Open in Word. Hard
part hp.decided-rules-reversed.

### 2. Who is hurt, and how many
Every legal person who reviews Clavia's edits beside a chat: unknown, count on the tenant.

### 3. What the reference product does
The PM team is the reference. Vinay Khatri's words: pm:request-2026-11-11-view-only-docx-preview.md "only support view functionality in the preview with docx-preview".
They do not name the chat panel; the request's plain reading names it ("the document pane and the chat's side panel stay view only").

### 4. What our code does today
The panel beside a chat draws the same view: fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx uses VersionDocxView with the switch off.
The book's rule legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat is decided as the editor.

### 5. Options
- Read-only Word view with Clavia's marks and Open in Word (as asked).
- Keep the editor with Accept and Reject in this panel only.

### 6. Cost to people part way through
Read only: edits Clavia already proposed stay as tracked changes, finished in Word. Keep: no change.

### 7. Data shape and undo
Nothing stored changes. Going back is turning the switch on.

### 8. Law and privacy
n/a: no new person sees anything, nothing is deleted.

### 9. Pick and why
Where it lands: nothing changes in the book until the PM answers. On an answer, legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat gets the chosen option as its new sentence.
Recommend read only, the same as the request page, so the two places agree. Pre-mortem: people stop using chat edits
because accepting them needs Word. Guard: the marks are named "Clavia", so they are easy to find in Word.

### 10. Proof that it works
Given Clavia proposed 2 edits to RQ-1 from chat C1, and the build with DOCUMENT_EDITING off
When Ana opens the request document beside C1
Then the panel draws the Word file with 2 marks by "Clavia", offers Open in Word, and shows no Accept or Reject

## q.legal-comment-view-only-anchored-comments

```question
id: q.legal-comment-view-only-anchored-comments
slice: slice.legal-document-view-only-docx-preview
cases: [hp.frame-cannot-be-selected]
ask: With the document drawn as the Word file in a sealed, script-free frame (q.legal-document-view-only-docx-preview), selecting words in it cannot start a comment on those words, and a thread's quote is not highlighted on the page. Threads still list, reply and resolve in the pane, a new thread can be started without a quote. The Word file's own comments are not drawn in the view (q.legal-document-view-only-word-comments). Is that acceptable?
options: [yes: threads in the pane without a highlight on the page, and a quoted comment is made in Word, where it comes back as a thread; no: keep selecting words to comment, which needs the frame to be readable by the page]
recommended: yes: threads in the pane without a highlight on the page, and a quoted comment is made in Word, where it comes back as a thread
default_if_no_answer: wait
reference: silent: whether a comment may still start from words selected in the document when the view is read only
read:
- pm:request-2026-11-11-view-only-docx-preview.md
- pm:answers.md
searched: [comment, selected words, anchored, highlight, quote]
reference_option: none
door: one-way
door_tests:
- stored data: no, threads keep their stored quote and anchor
- people part way: yes, threads already anchored to words lose their highlight on the page
- deletes data: no, no thread or quote is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the same people read the same threads
- permissions: no, the same people may comment, reply and resolve
blocks: [legal-comment.r.the-pane-beside-a-document-holds-the-version-on-screen]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana selects "30 days" in clause 4 of RQ-1 v3 to comment on it. Today a thread starts with that quote, highlighted on
the page. In the drawn Word file the selection cannot be read. Hard part hp.frame-cannot-be-selected.

### 2. Who is hurt, and how many
Every person who comments on selected words, and every thread with a quote: unknown, count on the tenant.

### 3. What the reference product does
Silent. The PM team is the reference, and no PM words say what happens to comments on selected words in a
read-only view. I read pm:request-2026-11-11-view-only-docx-preview.md and pm:answers.md for comment, selected
words, anchored, highlight and quote. The request names no comment; the recommended option is my reading of it.

### 4. What our code does today
The frame is sealed: fe:clavia/shared/docxView/DocxView.tsx "sandbox=\"allow-popups allow-popups-to-escape-sandbox\"".
With the switch off, selection comments work only on a plain-text version: fe:clavia/intake/documentPane.ts "if (!editing) return !s.drawsWord && s.hasBlocks".

### 5. Options
- Threads in the pane without a highlight; a quoted comment is made in Word (as built).
- Keep selecting words to comment, which needs a frame the page can read.

### 6. Cost to people part way through
Yes: threads already anchored keep their quote in the pane but lose the page highlight. No: no change, after a new
frame is built.

### 7. Data shape and undo
Nothing stored changes. Turning the switch on brings the editor's selection comments back.

### 8. Law and privacy
n/a: no new reader of any thread; nothing is deleted.

### 9. Pick and why
Where it lands: nothing changes in the book until the PM answers. On an answer, legal-comment.r.the-pane-beside-a-document-holds-the-version-on-screen gets the chosen option as its new sentence.
Recommend yes, as built. Pre-mortem: reviewers write vague comments with no quote and legal cannot tell which clause
is meant. Guard: the thread shows its stored quote in the pane.

### 10. Proof that it works
Given RQ-1 v3 has a Word file and thread T1 quoting "30 days", and the build with DOCUMENT_EDITING off
When Ana opens RQ-1 and selects words in the drawn file
Then no comment box opens from the selection, T1 lists in the pane with its quote, and Ana can reply to and resolve T1

## q.legal-document-view-only-tracked-changes-for-everyone

```question
id: q.legal-document-view-only-tracked-changes-for-everyone
slice: slice.legal-document-view-only-docx-preview
cases: [hp.tracked-changes-for-everyone]
ask: In the view-only pane (q.legal-document-view-only-docx-preview), every version's tracked changes are drawn for everyone who can open it, older stored versions and requesters included, following Vinay Khatri's "we will be keeping the tracking on right now always". On main an older version's Word preview drew none of its tracked changes, and a requester read the live doc with people's tracked edits plain and only Clavia's drawn. Should everyone see every version's tracked changes, with who made each and when?
options: [yes: every version's tracked changes for everyone who can open it, with author and date on hover; only the legal side sees people's tracked changes, requesters see the words as they now read; older versions drawn without their tracked changes, as on main]
recommended: yes: every version's tracked changes for everyone who can open it, with author and date on hover
default_if_no_answer: wait
reference: pm:request-2026-11-11-view-only-docx-preview.md "we will be keeping the tracking on right now always"
read:
- pm:request-2026-11-11-view-only-docx-preview.md
- pm:request-2026-11-05-comparison-redline-is-tracked-changes.md
searched: [tracking on, tracked changes, requester, author, older version]
reference_option: yes: every version's tracked changes for everyone who can open it, with author and date on hover
door: one-way
door_tests:
- stored data: no, the files and the live doc are read as they are
- people part way: yes, requesters with a request open now see legal's tracked edits they did not see before
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the names of the legal people who made each change and when are newly shown to requesters, which is personal data shown to a new reader
- permissions: yes, it changes who may see people's tracked edits
blocks: [legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: yes — pm:answers.md "every version's tracked changes show to everyone who can open it". Apoorva Ankit, Atlas LB-537, 2026-11-14; carried by dec.2026-11-14.every-versions-tracked-changes-show-to-everyone
```

### 1. Restate the case
Roger (requester) opens RQ-1 v2, an older version Ana edited with 3 tracked changes. On main he saw the words plain.
With the change he sees 3 marks with "Ana" and the date on hover. Hard part hp.tracked-changes-for-everyone.

### 2. Who is hurt, and how many
Every requester, and every legal person whose name is on a tracked change: unknown, count on the tenant.

### 3. What the reference product does
The PM team is the reference. Vinay Khatri's words: pm:request-2026-11-11-view-only-docx-preview.md "we will be keeping the tracking on right now always".
They say tracking is always on; they do not say who sees whose changes. pm:request-2026-11-05-comparison-redline-is-tracked-changes.md
covers the comparison file, not the version view.

### 4. What our code does today
fe:clavia/shared/docxView/render.ts "renderChanges: true," for every file drawn, with no per-person switch.

### 5. Options
- Everyone sees every version's tracked changes with author and date (as built).
- Only the legal side sees people's changes; requesters read the words plain.
- Older versions drawn without their tracked changes, as on main.

### 6. Cost to people part way through
Everyone: Roger, mid-review, now sees legal's edits and names. Legal only: no change for Roger. Old versions plain:
no change on older versions.

### 7. Data shape and undo
Nothing stored changes. A change already seen cannot be unseen, so showing it is not undone by going back.

### 8. Law and privacy
GDPR Art. 5(1)(c) data minimisation: an author's name and edit time is personal data shown to a new reader (the
requester). The PM must confirm that requesters may see it.

### 9. Pick and why
Where it lands: nothing changes in the book until the PM answers. On an answer, legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place gets a sentence on who sees whose tracked changes; no rule says that today, so the answer also becomes a new rule on legal-document/edit-in-place.md, written by write-prd.
Recommend everyone, as built and as "tracking on right now always" reads. Pre-mortem: a requester reads legal's draft
wording that legal meant to reject, and quotes it to the other side. Guard: legal rejects in Word before a version is
uploaded, and the PM may pick legal-only.

### 10. Proof that it works
Given RQ-1 v2 holds 3 tracked changes by Ana, and the build with DOCUMENT_EDITING off
When Roger (requester) opens RQ-1 v2
Then the pane draws the 3 changes as marks, and hovering one shows "Ana" and its date
And given RQ-1's live doc (newest version v3) holds 2 tracked changes typed by Ana and 1 by Clavia
When Roger opens RQ-1 on v3 and clicks Show with latest edits
Then the pane draws all 3 as marks, Ana's 2 named "Ana" and Clavia's 1 named "Clavia", where main drew only Clavia's

## q.legal-document-view-only-word-comments

```question
id: q.legal-document-view-only-word-comments
slice: slice.legal-document-view-only-docx-preview
cases: [hp.tracked-changes-for-everyone]
ask: In the view-only pane (q.legal-document-view-only-docx-preview), should a Word file's own comments be drawn? The platform's viewer draws them as marks with their text on hover. A stored file carries every Word comment written into it, so drawing them would show each one to everyone who opens the version, where Download gives each person only the threads they may read (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned). The draft draws none.
options: [off: no Word comment is drawn in the view, and threads are read in the comments pane; on for the legal side only; on for everyone, each person seeing only the threads they may read, which needs the file made per person on every view]
recommended: off: no Word comment is drawn in the view, and threads are read in the comments pane
default_if_no_answer: wait
reference: silent: whether a Word file's own comments are drawn in the view, and for whom
read:
- pm:request-2026-11-11-view-only-docx-preview.md
- pm:request-2026-11-03-word-comment-sync-speed.md
- pm:request-2026-11-05-comparison-redline-is-tracked-changes.md
- pm:answers.md
searched: [Word comments, comment marker, renderComments, who may read a thread, view only]
reference_option: none
door: one-way
door_tests:
- stored data: no, the stored files and the threads are read as they are
- people part way: yes, the second and third options newly show comments inside files people already opened
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, the third option shows to a requester comments written for legal, which is private data shown to a new reader
- permissions: yes, it decides who may read a Word comment inside a file
blocks: [legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place]
who: the PM, Apoorva Ankit
batch: 2
status: answered
answer: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only (dec.2026-11-13.the-request-document-is-view-only)
```

### 1. Restate the case
Ana (legal) wrote 2 Word comments in RQ-1 v3's file before upload, one meant for legal only. Roger (requester) opens
v3. Should the view draw those 2 comments? Hard part hp.tracked-changes-for-everyone.

### 2. Who is hurt, and how many
Every person who opens a version whose file holds Word comments: unknown, count on the tenant.

### 3. What the reference product does
Silent. The PM team is the reference, and no PM words say whether a file's own Word comments are drawn in the view.
I read pm:request-2026-11-11-view-only-docx-preview.md, pm:request-2026-11-03-word-comment-sync-speed.md,
pm:request-2026-11-05-comparison-redline-is-tracked-changes.md and pm:answers.md. The first names the question but in
the agent's words, not the PM's.

### 4. What our code does today
fe:clavia/shared/docxView/render.ts "renderComments: false," for every file drawn.
Download gives each person only the threads they may read (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned).

### 5. Options
- Off, as built: threads are read in the comments pane.
- On for the legal side only.
- On for everyone, filtered per person, which needs the file made per person on every view.

### 6. Cost to people part way through
Off: no change from the draft. On for legal: legal sees comments inside files they already opened. On for everyone:
Roger newly sees comments filtered to him, with a wait on each open while the file is made.

### 7. Data shape and undo
Off and legal only store nothing. The third option writes a file per person on every view; going back stops the
writes but leaves those files. A comment already seen cannot be unseen.

### 8. Law and privacy
GDPR Art. 5(1)(c) data minimisation: a comment written for legal, with its author's name, is personal data; showing it
to a requester is a new reader. The PM must decide who may read it.

### 9. Pick and why
Where it lands: nothing changes in the book until the PM answers. On an answer, legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place gets a sentence on whether Word comments are drawn, and for whom; no rule says that today, so the answer also becomes a new rule on legal-document/edit-in-place.md, written by write-prd.
Recommend off, as built, until who may read them is settled. Pre-mortem: legal misses a colleague's Word comment
because it is not drawn. Guard: the comment comes back as a thread in the pane when the file is synced.

### 10. Proof that it works
Given RQ-1 v3's file holds 2 Word comments by Ana, and the build with DOCUMENT_EDITING off
When Roger (requester) and then Ana (legal) open RQ-1 v3
Then neither sees a Word comment mark in the drawn file, and each sees in the pane only the threads they may read

## q.legal-document-view-only-ask-and-playbook-on-the-file

```question
id: q.legal-document-view-only-ask-and-playbook-on-the-file
slice: slice.legal-document-view-only-docx-preview
cases: [hp.frame-cannot-be-selected]
ask: In the view-only pane (q.legal-document-view-only-docx-preview), the Word file sits in a sealed, script-free frame the page cannot read or select in. So Ask Clavia's question about the selected words and its go-to-clause, and the Playbook pane's clause highlight, do nothing on a version drawn as its Word file; they still work on a version shown as plain text. Is that acceptable?
options: [yes: accept the loss while the view is read only, and Ask and Playbook answer about the whole document; no: keep the editor's page under the Ask and Playbook tabs; no: a frame the page can read (same origin, still no scripts), built later]
recommended: yes: accept the loss while the view is read only, and Ask and Playbook answer about the whole document
default_if_no_answer: wait
reference: pm:request-2026-11-11-view-only-docx-preview.md "only support view functionality in the preview with docx-preview"
read:
- pm:request-2026-11-11-view-only-docx-preview.md
- pm:request-2026-11-10-doc-playbook-ask.md
searched: [ask, playbook, selected words, go to clause, highlight]
reference_option: yes: accept the loss while the view is read only, and Ask and Playbook answer about the whole document
door: one-way
door_tests:
- stored data: no, nothing stored changes under any option
- people part way: yes, a person mid-review with the Playbook tab open loses the clause highlight and go-to-clause they used a moment ago
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the same people use the same tabs
- permissions: no, the same people may use Ask and Playbook
blocks: [legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place]
who: the PM, Apoorva Ankit
batch: 2
status: answered
answer: view only: each version shown as its Word file read only, a file's own Word comments not drawn, Ask about selected words and the Playbook highlight stop on the Word view, accepted for now, tracked changes settled in Word, the chat panel read only (dec.2026-11-13.the-request-document-is-view-only)
```

### 1. Restate the case
Ana opens RQ-1 v3 (a Word file), opens the Playbook tab and clicks the "Limitation of liability" finding. Today the
clause is highlighted and scrolled to. In the drawn Word file nothing moves. Hard part hp.frame-cannot-be-selected.

### 2. Who is hurt, and how many
Every person using Ask about selected words, go-to-clause, or the Playbook highlight on a version with a Word file:
unknown, count on the tenant.

### 3. What the reference product does
The PM team is the reference. Vinay Khatri's words: pm:request-2026-11-11-view-only-docx-preview.md "only support view functionality in the preview with docx-preview".
pm:request-2026-11-10-doc-playbook-ask.md asks for the Ask and Playbook tabs on a document, and does not say what they
do on a sealed view.

### 4. What our code does today
The frame is sealed: fe:clavia/shared/docxView/DocxView.tsx "sandbox=\"allow-popups allow-popups-to-escape-sandbox\"".
The page reads blocks only off a drawn file: fe:clavia/intake/documentPane.ts "if (!editing) return !s.drawsWord && s.hasBlocks".

### 5. Options
- Accept the loss while view only (as built).
- Keep the editor's page under the Ask and Playbook tabs.
- A frame the page can read (same origin, no scripts), built later.

### 6. Cost to people part way through
Accept: Ana's open Playbook tab still lists findings but cannot point to them. Editor page: the tabs keep working,
with two different views of one document. Readable frame: no loss, after a later build.

### 7. Data shape and undo
Nothing stored changes. Each option can be undone by a deploy.

### 8. Law and privacy
n/a: no new reader, nothing deleted; the frame stays script-free under every option.

### 9. Pick and why
Where it lands: nothing changes in the book until the PM answers. On an answer, legal-document.edit-in-place.r.the-newest-version-is-typed-into-in-place gets a sentence on what Ask and Playbook do on a drawn Word file; no Ask or Playbook rule holds it today, so the answer also becomes a new rule on legal-document/edit-in-place.md, written by write-prd.
Recommend accept the loss, as built. Pre-mortem: legal stops using the Playbook tab because findings cannot be found
on the page. Guard: the finding shows the clause text in the tab, and the readable frame stays an option.

### 10. Proof that it works
Given RQ-1 v3 has a Word file and the Playbook tab lists finding F1, and the build with DOCUMENT_EDITING off
When Ana clicks F1
Then the tab shows F1's clause text, the drawn file does not change, and no write is sent to /api/doc
