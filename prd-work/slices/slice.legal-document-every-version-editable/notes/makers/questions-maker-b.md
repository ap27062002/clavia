---
slice: slice.legal-document-every-version-editable
kind: questions
made_by: make-decisions
date: 2026-11-11
---

# Questions for the person: slice.legal-document-every-version-editable (maker-b)

7 one-way questions. 2 are open (batch 1) and block 2 case rows, 1 book rule and 2 hard parts; they wait on the PM, Apoorva Ankit. 5 were answered by a person on 2026-11-10 or 2026-11-11 and are carried by decision pages in the book (batch 2). While batch 1 waits, each default holds: it stores nothing new and sends nothing (the Word line stays one per person per document, and a closed tab asks nobody).

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-document-restart-approval-on-tab-close | legal-document.edit-in-place.r.restart-approval-after-a-closed-tab, legal-document.edit-in-place.k.approval-clear-on-every-save-path | ask it the next time they open that request | don't ask: the waiting approval stays as it is and nothing is sent, as today |
| 1 | q.legal-document-word-edit-line-per-version | legal-document.edit-in-place.k.word-edit-line-per-version | one Word line per person per version per 10 minutes, naming the version, as the page line does | keep today: one Word line per person per document per 10 minutes, naming no version |
| 2 | q.every-version-editable-approvals | legal-document.edit-in-place.k.approval-clear-on-every-save-path | answered by Apoorva Ankit, 2026-11-10 | answered |
| 2 | q.legal-document-edit-in-place-a-word-edit-and-an-approval | legal-document.edit-in-place.k.approval-clear-on-every-save-path | answered by Sujal Aggarwal, 2026-11-11 | answered |
| 2 | q.every-version-editable-comments | legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-comment.sync-comment~kind.legal-comment-origin.in-google | answered by Apoorva Ankit, 2026-11-10 | answered |
| 2 | q.every-version-editable-history-and-delete | legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way | answered by Apoorva Ankit, 2026-11-10 | answered |
| 2 | q.legal-document-delete-each-versions-word-file | legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way | answered by Sujal Aggarwal, 2026-11-11 | answered |

## q.legal-document-restart-approval-on-tab-close

```question
id: q.legal-document-restart-approval-on-tab-close
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place.k.approval-clear-on-every-save-path, hp.approval-clear-has-no-version-path]
ask: A person who typed into a version that has an approval waiting is asked "Restart the approval?" when they leave the document (legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval). When they close the browser tab or reload instead, the page's own question cannot show. Once every version is editable this can happen on any editable version, not only the newest. What then?
options: [ask it the next time they open that request; don't ask: the waiting approval stays as it is and nothing is sent, as today; show the browser's own "leave page?" warning]
recommended: ask it the next time they open that request
default_if_no_answer: don't ask: the waiting approval stays as it is and nothing is sent, as today
reference: pm:answers.md "done editing = when they leave the document (close the pane, switch document or version, leave the page) after edits"
reference_option: ask it the next time they open that request
door: one-way
door_tests:
- stored data: yes, asking at the next open needs a new stored mark per person and version (edited while an approval waited, not yet asked)
- people part way: yes, approvers already asked about a version keep answering on words that changed until the editor is asked
- deletes data: no, nothing is removed under any option
- sends to real people: yes, when the editor picks Restart approval at the next open, the approvers are told the ask was withdrawn and asked again
- money: no, nothing is charged
- law or privacy: yes, under the default an approver may approve contract words they never saw, a legal sign-off on the wrong text
- permissions: no, the same people may edit and approve under every option
blocks: [legal-document.edit-in-place.r.restart-approval-after-a-closed-tab, legal-document.edit-in-place.k.approval-clear-on-every-save-path]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
v4 of the Northwind NDA waits for approval from Priya. Ana (legal) types into v4, it saves, and she closes the browser tab before leaving the document any other way. The page's own "Restart the approval?" question never shows. Row: legal-document.edit-in-place.k.approval-clear-on-every-save-path. Hard part: hp.approval-clear-has-no-version-path, which notes the tab-close case now applies to every editable version. Book rule: legal-document.edit-in-place.r.restart-approval-after-a-closed-tab (status unknown).

### 2. Who is hurt, and how many
Each approver of a version with an approval waiting (1 or more per ask), and each legal person who edits such a version and closes the tab. The number of versions with an approval waiting is unknown: count on the tenant. Once every version is editable, every version added since and the last version stored before can be in this state, not only the newest.

### 3. What the reference product does
The PM team is the reference. Vinay Khatri relayed the PM's rule: pm:answers.md "done editing = when they leave the document (close the pane, switch document or version, leave the page) after edits". A closed tab is a way of leaving the page, so the PM wants the person asked after edits; but the page's own question cannot show while the tab closes, and the PM was never asked how to ask then. Asking at the next open is the only option that still puts the same Restart or Keep question to the person; the browser warning asks only "leave page?" and cannot carry Restart approval. The question is open in the book (q.legal-document-restart-approval-on-tab-close, default wait).

### 4. What our code does today
The ask on leaving is decided but not built: legal-document.edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval says "Not built yet", so today nobody is asked anything and a waiting approval stays as it is after any edit. legal-document.edit-in-place.r.restart-approval-after-a-closed-tab is status unknown.

### 5. Options
1. Ask it the next time they open that request: the page keeps a mark that Ana edited v4 while its approval waited, and asks Restart approval or Keep it when she next opens the request.
2. Don't ask: the waiting approval stays as it is and nothing is sent, as today.
3. Show the browser's own "leave page?" warning: the browser asks whether to leave, but cannot offer Restart approval.

### 6. Cost to people part way through
Priya, asked about v4 and not yet answered: under 1 she keeps the ask until Ana next opens the request and picks; under 2 she approves words she never saw; under 3 she gets nothing new, and Ana, if she stays, is asked on the page. Ana, who closed the tab: under 1 she is asked days later, perhaps after Priya already approved; under 2 and 3 she is never asked once the tab is gone.

### 7. Data shape and undo
Option 1 stores a new mark per person and version, read on the next open; dropping it later loses the asks still waiting. Options 2 and 3 store nothing. A Restart approval that went out cannot be taken back: the approvers have been told. One-way.

### 8. Law and privacy
An approval is a legal sign-off on contract words; option 2 lets a sign-off land on changed words. The mark of option 1 names the editor and the version only, data the Activity already holds (GDPR: no new personal data). The withdraw and re-ask are app notices to the approvers, not marketing: CAN-SPAM n/a.

### 9. Pick and why
Recommended: option 1. It keeps the PM's rule that a person who leaves after edits is asked, on the only path that can still ask the full question. Pre-mortem: 3 months later Priya approved v4 before Ana reopened the request, and Ana's late Restart approval withdrew a finished approval. Guard: at the next open the ask shows only while the approval still waits; once answered, the mark is dropped and nothing is asked.

### 10. Proof that it works
Given v4 of document D1 waits for approval from Priya, and Ana types into v4 and it saves
When Ana closes the tab, and later opens request R1 again while Priya has not answered
Then Ana is asked "v4 is waiting for approval from Priya. You edited it. Restart the approval?" with Restart approval and Keep it, and nothing is sent to Priya until Ana picks Restart approval

## q.legal-document-word-edit-line-per-version

```question
id: q.legal-document-word-edit-line-per-version
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place.k.word-edit-line-per-version, hp.word-edit-line-per-document]
ask: Once every version is editable, each version opens as its own Word file. The request's Activity writes at most one "edited <title> in Word" line per person per document per 10 minutes (dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting), and that line names no version, while the page's edited line is now one per person per version per 10 minutes naming the version (dec.2026-11-11.one-edit-line-per-version). Should the Word line follow the page line?
options: [one Word line per person per version per 10 minutes, naming the version, as the page line does; keep today: one Word line per person per document per 10 minutes, naming no version]
recommended: one Word line per person per version per 10 minutes, naming the version, as the page line does
default_if_no_answer: keep today: one Word line per person per document per 10 minutes, naming no version
reference: pm:answers.md "an edit to an older version writes the usual edited line naming the version"
reference_option: one Word line per person per version per 10 minutes, naming the version, as the page line does
door: one-way
door_tests:
- stored data: yes, each Word Activity line would store the version it names, and the 10-minute check would read lines by version as well as by document
- people part way: yes, a person with a version open in Word when the build ships, inside a 10-minute burst, gets a new line on the next sync where today none would be written
- deletes data: no, no line is removed under either option; keep today only never records which version was edited
- sends to real people: no, an Activity line stays inside the app and nobody is messaged
- money: no, nothing is charged
- law or privacy: no, the line names the same person as today; the version number is not personal data
- permissions: no, the same people read the Activity under both options
blocks: [legal-document.edit-in-place.k.word-edit-line-per-version]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Roger (legal) opens v2 and v3 of the Northwind NDA in Word, each its own file, and edits both within 10 minutes. Today the Word sync writes one "edited Northwind NDA in Word" line for Roger, naming no version. Row: legal-document.edit-in-place.k.word-edit-line-per-version. Hard part: hp.word-edit-line-per-document (the Word line is written by a different automation with the per-document burst rule, and is not in the book).

### 2. Who is hurt, and how many
Every reader of a request's Activity, and every person who edits more than one version of a document in Word within 10 minutes. At most one extra line per person per extra version per 10 minutes. The number of such edits is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit's "10 A": pm:answers.md "an edit to an older version writes the usual edited line naming the version". The Word line is the edited line a Word edit writes, so read plainly the PM wants it to name the version. The page line's burst was then set per version: pm:answers.md "one line per person per version per 10 minutes, so each line names one version". Neither answer was given about the Word line by name (dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting kept the per-document Word line before every version was editable), so this stays a question.

### 4. What our code does today
The Word sync counts lines per document: be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "Word edit lines on this request in the last 10 minutes". The page line's rule is legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document, decided by dec.2026-11-11.one-edit-line-per-version.

### 5. Options
1. One Word line per person per version per 10 minutes, naming the version, as the page line does.
2. Keep today: one Word line per person per document per 10 minutes, naming no version.

### 6. Cost to people part way through
Roger, with v2 open in Word when the build ships and a Word line already written in the last 10 minutes: under 1 his next sync into v3 writes a new line naming v3; under 2 nothing new is written. A reader of the Activity: under 1 sees which version changed; under 2 cannot tell v2's edit from v3's.

### 7. Data shape and undo
Option 1 stores the version on each new Word line; lines written before stay without one, and going back means ignoring the field, with no loss. Option 2 stores nothing new, but the version of each Word edit is never recorded and cannot be found later. One-way, because the lines written under either option stay as written.

### 8. Law and privacy
n/a: the line names the same person and the same document as today; a version number is not personal data. GDPR: no new personal data. No message is sent, so CAN-SPAM n/a.

### 9. Pick and why
Recommended: option 1. It matches the PM's "10 A" that the edited line names the version, and makes the Word line agree with the page line decided by dec.2026-11-11.one-edit-line-per-version. Pre-mortem: 3 months later a request's Activity shows two lines for one Word edit, one from the page timer and one from the close, because the two Word paths keyed the burst differently. Guard: one burst key (person, document, version) shared by the close and the timer sync, proven by the step below.

### 10. Proof that it works
Given Roger has v2 and v3 of document D1 each open in Word as its own file
When Roger edits v2, closes it, then edits v3 and closes it, all within 10 minutes
Then the request's Activity has exactly two "edited D1 in Word" lines by Roger, one naming v2 and one naming v3, and a second edit of v2 within the same 10 minutes adds no third line

## q.every-version-editable-approvals

```question
id: q.every-version-editable-approvals
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place.k.approval-clear-on-every-save-path, hp.approval-clear-has-no-version-path]
ask: Once every version is editable, what does an edit do to that version's approval?
options: [editing an approved version clears its approval, and a waiting approval asks to restart; the approval stays]
recommended: editing an approved version clears its approval, and a waiting approval asks to restart
default_if_no_answer: the approval stays
reference: pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart"
reference_option: editing an approved version clears its approval, and a waiting approval asks to restart
door: one-way
door_tests:
- stored data: yes, the clear rewrites the stored approval on a version (both the ap and the older approval keys of legal-document.f.versions)
- people part way: yes, approvers already asked about a version, and versions already approved, change state under people part way through an approval
- deletes data: yes, a cleared approval is a record that is removed from the version and does not come back by undoing the edit
- sends to real people: yes, a waiting approval asks to restart, and Restart approval withdraws the ask and asks the approvers again
- money: no, nothing is charged
- law or privacy: yes, an approval is a legal sign-off on contract words, and keeping it on changed words would show approval of words nobody approved
- permissions: no, the same people may edit and approve as today
blocks: [legal-document.edit-in-place.k.approval-clear-on-every-save-path]
who: the PM, Apoorva Ankit
batch: 2
status: answered
answer: Apoorva Ankit, 2026-11-10, Atlas LB-542 comment e_6af31a50fca19c09b4c26217, his words "7 A": the first option. Carried by dec.2026-11-10.an-edit-clears-a-versions-approval
```

### 1. Restate the case
Ana (legal) types one word into v2 of the Northwind NDA, which Bo approved; v3 is the newest. Row: legal-document.edit-in-place.k.approval-clear-on-every-save-path. Hard part: hp.approval-clear-has-no-version-path.

### 2. Who is hurt, and how many
Each approver (1 or more per ask) whose sign-off sits on a version later edited, and each legal person who edits it. The count of approved versions is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit answered "7 A": pm:answers.md "editing an approved version clears its approval, and a waiting approval asks to restart".

### 4. What our code does today
legal-document.edit-in-place.r.an-edit-clears-the-versions-approval is decided and not built: today an edit never touches an approval.

### 5. Options
1. Editing an approved version clears its approval, and a waiting approval asks to restart.
2. The approval stays.

### 6. Cost to people part way through
An approver who approved v2: under 1 the approval goes after an edit; under 2 it stays on words they never saw. A waiting ask: under 1 the editor is asked to restart on leaving.

### 7. Data shape and undo
Option 1 writes a cleared state onto the stored approval; it comes back only by approving again. One-way.

### 8. Law and privacy
An approval is a legal sign-off on contract words. GDPR: no new personal data; CAN-SPAM n/a.

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10, "7 A"). Pre-mortem: an Apply leaves v2 approved because only typing cleared it. Guard: every save path clears, proven one by one.

### 10. Proof that it works
Given v2 of D1 approved by Bo and v3 approved by Cy
When Ana types one word into v2 and it saves
Then v2 no longer shows approved and v3 still does

## q.legal-document-edit-in-place-a-word-edit-and-an-approval

```question
id: q.legal-document-edit-in-place-a-word-edit-and-an-approval
slice: slice.legal-document-every-version-editable
cases: [legal-document.edit-in-place.k.approval-clear-on-every-save-path, hp.approval-clear-has-no-version-path]
ask: Once every version is editable, editing an approved version clears its approval (dec.2026-11-10.an-edit-clears-a-versions-approval). Today a Word edit leaves a waiting approval as it is (dec.2026-11-03.an-edit-asks-before-restarting-an-approval). When a Word session's edits come back into an approved version, does that clear its approval too?
options: [yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything; no: a Word edit leaves the approval as it is, as it leaves a waiting approval]
recommended: yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything
default_if_no_answer: no: a Word edit leaves the approval as it is, as it leaves a waiting approval
reference: pm:answers.md "yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything"
reference_option: yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything
door: one-way
door_tests:
- stored data: yes, the Word sync rewrites the stored approval on the version its file came back into
- people part way: yes, a version already approved, and a Word session open on it when the build ships, lose the approval on the next words that come back
- deletes data: yes, the cleared approval is removed from the version and does not come back by undoing the words
- sends to real people: no, the chosen option sends nothing (nobody is asked to restart, and the cleared line sends no message)
- money: no, nothing is charged
- law or privacy: yes, an approval is a legal sign-off on contract words; the other option keeps it on words changed in Word
- permissions: no, the same people may open in Word and approve as today
blocks: [legal-document.edit-in-place.k.approval-clear-on-every-save-path]
who: the PM, Apoorva Ankit
batch: 2
status: answered
answer: Sujal Aggarwal, 2026-11-11, in chat: "yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything", the first option. Carried by dec.2026-11-11.a-word-edit-clears-an-approval
```

### 1. Restate the case
Roger (legal) edits approved v2 of the Northwind NDA in Word and closes the file; the words come back into v2. Row: legal-document.edit-in-place.k.approval-clear-on-every-save-path. Hard part: hp.approval-clear-has-no-version-path.

### 2. Who is hurt, and how many
Each approver (1 or more per ask) of a version later edited in Word, and each person who opens an approved version in Word. The count is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference; the answer row says pm:answers.md "yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything". It does not clash with pm:answers.md "editing in Word does not disturb a pending approval", which is about a waiting approval.

### 4. What our code does today
legal-document.edit-in-place.r.a-word-edit-and-an-approved-version is decided and not built; the Word sync never touches an approval today.

### 5. Options
1. Yes: a Word edit clears it, as any edit does, and nobody is asked to restart anything.
2. No: a Word edit leaves the approval as it is.

### 6. Cost to people part way through
An approver of v2: under 1 v2 stops showing approved once Roger's words come back; under 2 it still shows approved. A Word session open at the build: its next sync clears under 1.

### 7. Data shape and undo
Option 1 writes the cleared approval from the Word sync; it comes back only by approving again. One-way.

### 8. Law and privacy
An approval is a legal sign-off on contract words. GDPR: no new personal data; CAN-SPAM n/a: nothing is sent.

### 9. Pick and why
The person's answer: option 1 (Sujal Aggarwal, 2026-11-11). Pre-mortem: the timer sync writes the words without the clear. Guard: both Word paths clear, proven separately.

### 10. Proof that it works
Given v2 of D1 approved by Bo and Roger with v2 open in Word
When Roger changes a clause and closes the file
Then v2 no longer shows approved, and nobody is asked or told anything

## q.every-version-editable-comments

```question
id: q.every-version-editable-comments
slice: slice.legal-document-every-version-editable
cases: [legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-comment.sync-comment~kind.legal-comment-origin.in-word]
ask: Comments, once an older version can be edited. Asked in the same comment, question 5.
options: [a thread stays on its version, on its words; threads move to the newest version]
recommended: a thread stays on its version, on its words
default_if_no_answer: a thread stays on its version, on its words
reference: pm:answers.md "a thread stays on its version, on its words"
reference_option: a thread stays on its version, on its words
door: one-way
door_tests:
- stored data: no, a thread's version (legal-comment.f.version) and quote are stored as today and never change; the other option would rewrite them
- people part way: yes, comments typed into a Word file open when the build ships land on the version that file was made from, which now stays editable, and stay there
- deletes data: no, no thread is removed; the other option would move threads, not delete them
- sends to real people: no, nothing leaves the app beyond the Word sync each version's file already has
- money: no, nothing is charged
- law or privacy: no, a thread keeps the words and names it held; nobody new can read it
- permissions: no, the same people may read and write threads as today
blocks: [legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-comment.sync-comment~kind.legal-comment-origin.in-google]
who: the PM, Apoorva Ankit
batch: 2
status: answered
answer: Apoorva Ankit, 2026-11-10, Atlas LB-542 comment e_6af31a50fca19c09b4c26217, his words "5 A": the first option. Carried by dec.2026-11-10.a-thread-stays-on-its-version
```

### 1. Restate the case
Ana has thread T1 on clause 4 of v1 of the Northwind NDA; v3 is the newest. Roger types into v1's clause 4. Rows: legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-comment.sync-comment~kind.legal-comment-origin.in-google.

### 2. Who is hurt, and how many
Every person who comments on a version later edited; the request page reads 100 threads and the Word matcher 500. The count of threads on older versions is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit answered "5 A": pm:answers.md "a thread stays on its version, on its words".

### 4. What our code does today
A thread's version never changes: be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json "A thread's version never changes". Book rule: legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited.

### 5. Options
1. A thread stays on its version, on its words.
2. Threads move to the newest version.

### 6. Cost to people part way through
A comment typed into a Word file open at the build: under 1 it lands and stays on that file's version; under 2 it would move to the newest. Google has no session yet.

### 7. Data shape and undo
Option 1 stores nothing new. Option 2 would rewrite each thread's version, not undoable without the old values.

### 8. Law and privacy
n/a: the same words, names and readers; no erase and no message (GDPR not touched).

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10, "5 A"). Pre-mortem: an edit to the quoted paragraph loses the thread's place. Guard: the proof edits that very paragraph.

### 10. Proof that it works
Given thread T1 on clause 4 of v1 of D1, and v3 the newest
When Roger types into v1's clause 4 and it saves
Then T1 still hangs on v1, keeps its quote, and does not show on v3

## q.every-version-editable-history-and-delete

```question
id: q.every-version-editable-history-and-delete
slice: slice.legal-document-every-version-editable
cases: [legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way, hp.delete-stops-after-some-erases]
ask: Once every version is editable, what does an edit of an older version write to the Activity, and what does deleting a document erase?
options: [an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy; something else]
recommended: an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy
default_if_no_answer: something else
reference: pm:answers.md "an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy"
reference_option: an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy
door: one-way
door_tests:
- stored data: yes, each Activity line now stores which version it points at, and the delete must reach a doc per version stored on legal-document.f.versions
- people part way: yes, a person with an older version open when the document is deleted finds its doc gone
- deletes data: yes, a document's delete erases every version's editable doc for good
- sends to real people: no, nothing leaves the app; the erase calls go to the platform's own doc store
- money: no, nothing is charged
- law or privacy: yes, each editable doc holds the contract's words and names, and a delete that left any copy behind would break the erase the book promises (GDPR Art. 17)
- permissions: no, the same Legal role may delete a document as today
blocks: [legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way]
who: the PM, Apoorva Ankit
batch: 2
status: answered
answer: Apoorva Ankit, 2026-11-10, Atlas LB-542 comment e_6af31a50fca19c09b4c26217, his words "10 A": the first option. Carried by dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy
```

### 1. Restate the case
Ana fixes a word in v1 of the Northwind NDA; later Bo deletes the document, whose five versions each have an editable doc. Rows: legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way. Hard part: hp.delete-stops-after-some-erases.

### 2. Who is hurt, and how many
Every reader of the Activity, and every person whose words or name sit in a version's doc. A delete makes 2+2N outside calls for N versions; the count of docs is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference. Apoorva Ankit answered "10 A": pm:answers.md "an edit to an older version writes the usual edited line naming the version, and deleting a document erases every version's copy".

### 4. What our code does today
legal-document.delete.r.a-delete-erases-every-versions-editable-doc is decided and not built: today the live doc stays after the row is gone.

### 5. Options
1. The usual edited line naming the version, and a delete that erases every version's copy.
2. Something else.

### 6. Cost to people part way through
A person with v2 open during the delete: under 1 the page says its doc is gone. A delete that stops part way: under 1 the re-run finishes the rest.

### 7. Data shape and undo
Option 1 erases every version's doc for good; an erased doc cannot come back. One-way.

### 8. Law and privacy
GDPR Art. 17 (erasure): every copy of the contract's words must go with the document (legal-document.keep.for-ever). CAN-SPAM n/a.

### 9. Pick and why
The person's answer: option 1 (Apoorva Ankit, 2026-11-10, "10 A"). Pre-mortem: a run stops after two erases with the row gone. Guard: the row goes last and the re-run treats already gone as done.

### 10. Proof that it works
Given D1 with v1 to v5, each with its own doc, and a delete stopped after two erases
When the delete is run again
Then all five docs are erased and the row is gone

## q.legal-document-delete-each-versions-word-file

```question
id: q.legal-document-delete-each-versions-word-file
slice: slice.legal-document-every-version-editable
cases: [legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way, hp.delete-stops-after-some-erases]
ask: Once every version is editable, each version opened in Word has its own working Word file in the request's SharePoint folder. The PM chose that deleting a document erases every version's copy. Does that take each version's working Word file out of the request's folder too, and what if someone has one open in Word at that moment?
options: [yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file; no: the working files stay in the folder, and only the copies inside Clavia are erased]
recommended: yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file
default_if_no_answer: no: the working files stay in the folder, and only the copies inside Clavia are erased
reference: pm:answers.md "yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file"
reference_option: yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file
door: one-way
door_tests:
- stored data: no, no new field is stored; the files are already named by legal-document.f.editor-file
- people part way: yes, a person with a version's file open in Word when the document is deleted loses the session
- deletes data: yes, each version's working Word file is deleted from SharePoint for good
- sends to real people: yes, the delete is a write to another system (SharePoint), which other people with folder access see
- money: no, nothing is charged
- law or privacy: yes, the Word files hold the contract's words and names, and leaving them in the folder would break the erase the PM chose (GDPR Art. 17)
- permissions: no, the same Legal role may delete a document as today
blocks: [legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way]
who: the PM, Apoorva Ankit
batch: 2
status: answered
answer: Sujal Aggarwal, 2026-11-11, in chat: "yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file", the first option. Carried by dec.2026-11-11.a-delete-removes-each-versions-word-file
```

### 1. Restate the case
Bo deletes the Northwind NDA, whose v2 and v3 each have a working Word file in the request's folder; Roger has v2's file open. Rows: legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way. Hard part: hp.delete-stops-after-some-erases.

### 2. Who is hurt, and how many
Each person who can read the request's SharePoint folder, and each person with a version's file open at the delete. At most 1 file per version opened in Word; the count is unknown: count on the tenant.

### 3. What the reference product does
The PM team is the reference; the answer row says pm:answers.md "yes: each version's working Word file is deleted from the request's folder in the same run, and a session open on it ends with the file", following pm:answers.md "deleting a document erases every version's copy".

### 4. What our code does today
legal-document.delete.r.each-versions-word-file-on-delete is decided and not built; today the one Word file stays in the folder after a delete.

### 5. Options
1. Yes: each version's file is deleted in the same run, and a session open on it ends.
2. No: the files stay in the folder.

### 6. Cost to people part way through
Roger with v2's file open: under 1 his session ends with the file; under 2 he types into a file whose document is gone.

### 7. Data shape and undo
Option 1 deletes SharePoint files for good. Nothing new is stored. One-way.

### 8. Law and privacy
GDPR Art. 17 (erasure): the files hold the contract's words and names. CAN-SPAM n/a.

### 9. Pick and why
The person's answer: option 1 (Sujal Aggarwal, 2026-11-11). Pre-mortem: Roger's open session locks the file and the delete call fails. Guard: a refused file delete stops the run before the row goes, and the re-run tries again.

### 10. Proof that it works
Given D1 whose v2 and v3 each have a working Word file, and Roger with v2's file open
When Bo deletes D1
Then both files are gone from the folder, Roger's session ends, and the row goes last
