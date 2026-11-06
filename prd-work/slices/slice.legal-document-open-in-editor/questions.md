---
slice: slice.legal-document-open-in-editor
kind: questions
made_by: make-decisions
date: 2026-11-06
---

# Questions for the person: slice.legal-document-open-in-editor

Seven questions are open, three for the PM (Apoorva Ankit) and two for backend (Naman Kumar) in batch 1, two for the PM in batch 2; one more (q.legal-document-word-gets-page-changes-after-close) is the PM's answered question, kept here so its decision page has its answer. While nobody answers, the band ships as built: it shows from the stored `behind` and from the saving tab, with no reason text, no new server write, and no one-off write over live sessions; and the book keeps the rebuild as the PM answered it on LB-514 while q.legal-document-word-rebuild-drops-layout asks whether her yes covers the Word file losing its layout.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-document-word-behind-marked-by-every-writer | legal-document.open-in-editor.k.behind-seen-by-another-viewer | the server sets editorFile.behind on every live-doc write while a Word session is live | keep today |
| 1 | q.legal-document-open-in-word-two-opens-after-close | legal-document.open-in-editor.k.two-opens-rebuild | hold them together | keep today |
| 1 | q.legal-document-open-in-editor-re-read-while-open | legal-document.open-in-editor.k.word-opened-elsewhere | re-read on focus and once a minute, also while no document is in Word yet | keep today |
| 1 | q.legal-document-word-sessions-live-at-release | legal-document.open-in-editor.k.sessions-live-before-lb-514 | keep today: no note for sessions live at release | keep today |
| 1 | q.legal-document-word-rebuild-error-shown | hp.rebuild-refused-band-stays-without-reason | add the reason in plain words, for legal only | keep today |
| 2 | q.legal-document-word-rebuild-drops-layout | legal-document.open-in-editor.k.rebuild-drops-layout | no: make the file again only once it keeps the layout | wait |
| 2 | q.legal-document-google-page-changes-while-open | legal-document.open-in-editor~kind.legal-document-editor.google | wait until Open in Google Docs is built | wait |
| 2 | q.legal-document-word-gets-page-changes-after-close | legal-document.open-in-editor~kind.legal-document-editor.sharepoint | at the next open, after everyone closes it | answered |

## q.legal-document-word-behind-marked-by-every-writer

```question
id: q.legal-document-word-behind-marked-by-every-writer
slice: slice.legal-document-open-in-editor
cases: [legal-document.open-in-editor.k.behind-seen-by-another-viewer, hp.behind-known-only-to-the-saving-tab]
ask: While somebody has a document open in Word, the page shows "Changes made here reach Word after everyone closes it." only in the browser tab that saved, because nothing on the server marks the file behind when the newest version's live doc is written. A second legal viewer, the same person after a reload, or anyone after a Clavia chat edit or an accept or reject of a tracked change sees no note though Word lacks those words. Should every write into the newest version's live doc during a live Word session set `editorFile.behind` on the record, or should the page and Open in Word compare the live doc's revision with `editorFile.liveRev`, so every legal viewer sees the note?
options: [the server sets editorFile.behind on every live-doc write while a Word session is live, page save, chat edit and accept or reject alike; the page and Open in Word's join compare the live doc's revision with editorFile.liveRev and write nothing new; keep today]
recommended: the server sets editorFile.behind on every live-doc write while a Word session is live, page save, chat edit and accept or reject alike
default_if_no_answer: keep today
reference: silent: who marks the Word file behind when the live doc is written by a chat edit, an accept or reject, or another viewer
read:
- pm:answers.md
- pm:request-2026-11-05-concurrent-editing.md
- pm:request-2026-11-01-word-sharepoint-sync-audit.md
- pm:request-2026-10-31-sharepoint.md
searched: [behind, liveRev, chat edit, accept or reject, every viewer]
reference_option: none
door: one-way
door_tests:
- stored data: yes, the first option makes the chat edit, accept or reject, and page save automations write `editorFile.behind`, which they never wrote before
- people part way: yes, people in a Word session live when it ships would start seeing the note mid-session on other viewers' screens
- deletes data: no, nothing is removed under any option
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, `behind` is a yes or no about the file and names nobody
- permissions: no, the same people may type, chat and accept or reject
blocks: [legal-document.open-in-editor.k.behind-seen-by-another-viewer]
who: backend, Naman Kumar
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana has D1 in Word. Raj saves on the page in tab T1, so T1 shows the note. Mia (legal) opens RQ-1 in
another tab, or Clavia's chat edits D1, or Raj accepts a tracked change. Mia's page shows no note,
though Ana's Word file lacks those words. Row legal-document.open-in-editor.k.behind-seen-by-another-viewer;
hard part hp.behind-known-only-to-the-saving-tab.

### 2. Who is hurt, and how many
Every legal viewer other than the saving tab, during every Word session with page, chat or accept and
reject writes: unknown, count on the tenant.

### 3. What the reference product does
Silent. The PM said when the page's edits reach Word and what the band says, not which writer marks
the file behind. Pages read: pm:answers.md, pm:request-2026-11-05-concurrent-editing.md,
pm:request-2026-11-01-word-sharepoint-sync-audit.md, pm:request-2026-10-31-sharepoint.md.

### 4. What our code does today
The page learns "behind" only in the tab that saved: fe:clavia/intake/RequestPage.tsx "if (doc.editor) knowWordBehind(doc)".
The server sets `behind` only in the open: be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "F('behind', true), F('rebuildError', say)".

### 5. Options
- The server sets `behind` on every live-doc write during a Word session. Every viewer reads it.
- The page and Open in Word compare the live doc's revision with `editorFile.liveRev`. No new write, but every reader must compute it the same way.
- Keep today: the note shows from the stored flag and the saving tab only.

### 6. Cost to people part way through
Ana in Word: the same file under every option. Mia and other viewers in a live session: under the
first two options they start seeing the note once a write lands; under keep today they keep seeing nothing.

### 7. Data shape and undo
First option: three automations write one more key on the editor file. Undo: stop writing it; stale
`true` values stay until the next open clears them. Second option: nothing stored. Keep today: nothing.

### 8. Law and privacy
n/a: `behind` is a yes or no about a file; GDPR is not touched.

### 9. Pick and why
The server write, because one stored flag gives every viewer and Open in Word the same answer.
Pre-mortem: a new writer of the live doc is added later and forgets the flag. Guard: one helper that
every live-doc write calls.

### 10. Proof that it works
Given D1 is open in Word by Ana and Mia (legal) has RQ-1 open in a second browser
When Clavia's chat writes an edit into D1's latest version
Then Mia's page shows "Changes made here reach Word after everyone closes it." after its next re-read, without Mia saving anything

## q.legal-document-open-in-word-two-opens-after-close

```question
id: q.legal-document-open-in-word-two-opens-after-close
slice: slice.legal-document-open-in-editor
cases: [legal-document.open-in-editor.k.two-opens-rebuild, hp.two-opens-rebuild-at-once]
ask: When two people press Open in Word at the same moment after everyone has closed the document, both opens read Word's unread text and both make the Word file again. Each writes the whole editor file with only its own opener, so the first drops out of "Editing in Word by", Word's text can be read twice (two "edited in Word" Activity lines), and the second upload can fail and leave the note showing on a file just made from the page. Should the two opens be held together so only one makes the file and the other joins it?
options: [hold them together: the first open makes the file, the second waits and joins it, and openedBy is written person by person; keep today]
recommended: hold them together: the first open makes the file, the second waits and joins it, and openedBy is written person by person
default_if_no_answer: keep today
reference: silent: what two Open in Word presses at the same moment after everyone closed the file do
read:
- pm:answers.md
- pm:request-2026-11-05-concurrent-editing.md
- pm:request-2026-11-01-word-sharepoint-sync-audit.md
- pm:request-2026-10-31-sharepoint.md
searched: [two opens, same moment, openedBy, rebuild, join]
reference_option: none
door: one-way
door_tests:
- stored data: yes, holding the opens together changes how `editorFile.openedBy` is written (person by person instead of the whole list)
- people part way: yes, the two openers get one shared file instead of two rebuilds
- deletes data: yes, under keep today the second write drops the first opener from `openedBy`
- sends to real people: no, the SharePoint upload happens under both options
- money: no, nothing is charged
- law or privacy: no, `openedBy` already names who has the file open; no new person is stored
- permissions: no, the same people may open in Word
blocks: [legal-document.open-in-editor.k.two-opens-rebuild]
who: backend, Naman Kumar
batch: 1
status: open
answer: none
```

### 1. Restate the case
D1 is closed by everyone. Ana and Raj press Open in Word within the same second. Both runs read Word's
unread text and both make the file again. Raj's write replaces Ana's `openedBy`. Row
legal-document.open-in-editor.k.two-opens-rebuild; hard part hp.two-opens-rebuild-at-once.

### 2. Who is hurt, and how many
Two or more people opening the same closed document within a few seconds: unknown, count on the tenant.

### 3. What the reference product does
Silent. Pages read: pm:answers.md, pm:request-2026-11-05-concurrent-editing.md,
pm:request-2026-11-01-word-sharepoint-sync-audit.md, pm:request-2026-10-31-sharepoint.md.

### 4. What our code does today
Each open writes the whole list with its own opener:
be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "openedBy: [asMap(pk.me) + [at: now]]".

### 5. Options
- Hold them together: one run makes the file, the other joins it.
- Keep today: both may rebuild; the next close and open puts it right.

### 6. Cost to people part way through
Ana and Raj: under hold together both are in "Editing in Word by" and Word's text is read once. Under
keep today Ana drops off the list, and the note may show on a file just made.

### 7. Data shape and undo
Hold together: `openedBy` is added to person by person, behind a lock or a re-read before write.
Undo by removing the lock; no stored row is rewritten. Keep today: nothing new.

### 8. Law and privacy
GDPR: `openedBy` is already personal and already stored; neither option stores more about anyone.

### 9. Pick and why
Hold them together, so the screen names every opener and Word's text is read once. Pre-mortem: the
second open waits too long and people press again. Guard: the second run joins as soon as the first
upload is done, with a short limit and the file opened as it is after it.

### 10. Proof that it works
Given D1 has a closed editor session and Word text not yet read
When Ana and Raj press Open in Word within one second
Then D1's "Editing in Word by" names both, Activity has one "edited in Word" line, and no "Changes made here reach Word" note shows

## q.legal-document-open-in-editor-re-read-while-open

```question
id: q.legal-document-open-in-editor-re-read-while-open
slice: slice.legal-document-open-in-editor
cases: [legal-document.open-in-editor.k.word-opened-elsewhere, hp.band-misses-word-opened-elsewhere]
ask: While a document is open in Word, Word's text and comments come back into Clavia on their own. Should the request page re-read the documents and comments by itself, so they show without a reload, and how often? Today it re-reads on focus and once a minute only once the page already shows a document in Word, so a page opened before a colleague pressed Open in Word never learns of it and shows no note.
options: [re-read on focus and once a minute, also while no document is in Word yet, so a colleague's Open in Word and its note show; keep today; re-read only when the window gets focus again; no: the person reloads the page]
recommended: re-read on focus and once a minute, also while no document is in Word yet, so a colleague's Open in Word and its note show
default_if_no_answer: keep today
reference: silent: how often the request page re-reads while a document is open in Word
read:
- pm:answers.md
- pm:request-2026-10-31-sharepoint.md
- pm:request-2026-11-01-word-sharepoint-sync-audit.md
- pm:request-2026-11-03-word-comment-sync-speed.md
- pm:request-2026-11-05-concurrent-editing.md
searched: [re-read, reload, focus, once a minute, without a reload]
reference_option: none
door: one-way
door_tests:
- stored data: no, a re-read stores nothing
- people part way: yes, a person typing on the page when a re-read brings Word's text gets the editor drawn again (its key holds `wordMark`), so words not yet saved may drop; re-reading more pages more often widens that
- deletes data: no, nothing stored is removed
- sends to real people: no, the re-read stays inside the app
- money: no, nothing is charged
- law or privacy: no, the page re-reads what the person may already read
- permissions: no, the same people see the same documents
blocks: [legal-document.open-in-editor.k.word-opened-elsewhere]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Raj opens RQ-1 while nobody has D1 in Word. Ana then presses Open in Word. Raj's page never re-reads,
so it never shows "Editing in Word" or the note. Row legal-document.open-in-editor.k.word-opened-elsewhere;
hard part hp.band-misses-word-opened-elsewhere. This is the PM's open question in the book (rule
legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file).

### 2. Who is hurt, and how many
Every legal person with a request page open when a colleague first opens one of its documents in
Word: unknown, count on the tenant.

### 3. What the reference product does
Silent. Pages read: pm:answers.md, pm:request-2026-10-31-sharepoint.md,
pm:request-2026-11-01-word-sharepoint-sync-audit.md, pm:request-2026-11-03-word-comment-sync-speed.md,
pm:request-2026-11-05-concurrent-editing.md. None says how often the page re-reads.

### 4. What our code does today
fe:clavia/intake/RequestPage.tsx "if (!editingInWord) return" — the re-read starts only once a live
session is on screen. Book rule legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file is unknown.

### 5. Options
- Re-read on focus and once a minute, also with no document in Word yet.
- Keep today: on focus and once a minute, only while the page shows a document in Word.
- Re-read only on focus.
- No re-read: the person reloads.

### 6. Cost to people part way through
Raj, with the page open: under the pick he sees Ana's Open in Word and the note within a minute.
Under keep today he sees nothing until he reloads. A person typing when a re-read lands with new Word
text gets the editor drawn again under every re-read option.

### 7. Data shape and undo
Nothing stored. Undo by changing the timer in the next build.

### 8. Law and privacy
n/a: the page re-reads records the person may already read; GDPR is not touched.

### 9. Pick and why
Re-read also with no document in Word yet, so the note reaches the people the PM's answer is for.
Pre-mortem: many open pages re-reading every minute slow the tenant. Guard: re-read only while the
window is visible.

### 10. Proof that it works
Given Raj (legal) has RQ-1 open and no document of RQ-1 is in Word
When Ana presses Open in Word on D1 and Raj waits one minute without reloading
Then Raj's page shows "Editing in Word since … by Ana"

## q.legal-document-word-sessions-live-at-release

```question
id: q.legal-document-word-sessions-live-at-release
slice: slice.legal-document-open-in-editor
cases: [legal-document.open-in-editor.k.sessions-live-before-lb-514, hp.sessions-live-before-lb-514-show-no-band]
ask: Somebody may have a document open in Word when the note "Changes made here reach Word after everyone closes it." ships. For those sessions nothing marks the file behind, so the page shows no note though page edits made since the first open are not in Word. They reach Word at the next open after everyone closes it. But a session in which nobody typed in Word is never closed today (the deployed timer runs once a minute, its idle test counts whole minutes with a default of 10, and it never closes a session no Word text came back from), so for such a session that next open never comes: the document shows no note and Word does not get the page's edits until slice.word-sync-timer-and-session-close is built. How many: unknown, count on the tenant at release (editor files with `openedBy` set, no `reclaimedAt`, and no Word text since the open). Is that fine for the people already in Word, or should the note show for every session that is live at release?
options: [keep today: no note for sessions live at release, which catch up at the next open after everyone closes, while a session nobody typed in waits for slice.word-sync-timer-and-session-close to close it; show the note for every session live at release, which needs the backend to mark those files behind once]
recommended: keep today: no note for sessions live at release, which catch up at the next open after everyone closes, while a session nobody typed in waits for slice.word-sync-timer-and-session-close to close it
default_if_no_answer: keep today: no note for sessions live at release, which catch up at the next open after everyone closes, while a session nobody typed in waits for slice.word-sync-timer-and-session-close to close it
reference: pm:answers.md "Edits made in the app while someone has it open in Word reach Word at the next open, after everyone closes it"
reference_option: keep today: no note for sessions live at release, which catch up at the next open after everyone closes, while a session nobody typed in waits for slice.word-sync-timer-and-session-close to close it
door: one-way
door_tests:
- stored data: yes, the second option is a one-off backfill that marks the editor file of every live session behind
- people part way: yes, people in a Word session live at release get no note under the first option
- deletes data: no, both options keep every word; the next open reads Word's text first
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, `behind` names nobody
- permissions: no, the same people may open and type
blocks: [legal-document.open-in-editor.k.sessions-live-before-lb-514]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana opened D1 in Word before LB-514 shipped, and Raj had saved on the page since. After release, Raj's
new tab shows no note for D1, though Ana's Word lacks his words. Row
legal-document.open-in-editor.k.sessions-live-before-lb-514; hard part hp.sessions-live-before-lb-514-show-no-band.

### 2. Who is hurt, and how many
People in Word sessions live at release, and legal viewers of those documents: unknown, count on the
tenant (editor files with `openedBy` set and no `reclaimedAt` at release).

### 3. What the reference product does
pm:answers.md "Edits made in the app while someone has it open in Word reach Word at the next open,
after everyone closes it". That holds for those sessions too; only the note is missing for one session.

### 4. What our code does today
The note shows from the stored flag, which the open writes only since PR #407:
be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "F('behind', true), F('rebuildError', say)".

### 5. Options
- Keep today: no note for that session; the next closed-session open catches up by the `liveRev` check.
- A one-off backend write marks every live session's file behind, so the note shows at once.

### 6. Cost to people part way through
Ana in Word: the same file under both options. Raj: under keep today he sees no note for the sessions
live at release. Where somebody typed in Word, the session closes and the next open catches up. Where
nobody typed in Word, the session is never closed today (pm:answers.md "the deployed timer runs once a
minute"; finders findings.2), so that document shows no note and Word lacks the page's edits until
slice.word-sync-timer-and-session-close closes it; that can be days, not one session. Count at release:
editor files with `openedBy` set, no `reclaimedAt`, and no Word text since the open. Under the one-off
write Raj sees the note at once on all of them, but Word still lacks the page's edits until the session
closes.

### 7. Data shape and undo
Keep today: nothing stored. One-off write: rewrites the editor file of every live session; a data move,
which old code cannot undo.

### 8. Law and privacy
n/a: `behind` is a yes or no about a file; GDPR is not touched.

### 9. Pick and why
Keep today: no stored row is rewritten, and where the session closes the words still reach Word.
Pre-mortem: a session live at release in which nobody typed in Word is never closed, so it lasts days
and Raj thinks Ana has his words. The 30-second idle the PM asked for is not deployed (the timer runs
once a minute and counts whole minutes, default 10), so it is no guard today. Guard: count those
sessions at release (the query in step 6) and give the count to the PM with this question; closing them
is slice.word-sync-timer-and-session-close's. If the count is not 0, the second option is the better pick
and the PM should choose it.

### 10. Proof that it works
Given D1's editor file has `openedBy` set, no `behind` and no `liveRev`, and the page has words Word lacks
When everyone closes D1 and Raj presses Open in Word
Then the Word file is made again from the page and has Raj's words, and the page shows no "Changes made here reach Word" note

## q.legal-document-word-rebuild-error-shown

```question
id: q.legal-document-word-rebuild-error-shown
slice: slice.legal-document-open-in-editor
cases: [hp.rebuild-refused-band-stays-without-reason]
ask: Open in Word sometimes cannot make the Word file again from the page: Word's copy has tracked changes the page does not have, or SharePoint did not take the new file. The file then opens as it is, and `editorFile.rebuildError` says why. Should the request page show that reason, and where?
options: [yes: after "Changes made here reach Word after everyone closes it." the note adds the reason in plain words, for legal only; yes: as the note's tooltip only, as Word's sync error is today; keep today]
recommended: yes: after "Changes made here reach Word after everyone closes it." the note adds the reason in plain words, for legal only
default_if_no_answer: keep today
reference: silent: whether the page shows why a Word file could not be made again
read:
- pm:answers.md
- pm:request-2026-10-31-sharepoint.md
- pm:request-2026-11-01-word-sharepoint-sync-audit.md
- pm:request-2026-11-05-concurrent-editing.md
- pm:request-2026-11-03-edit-in-place.md
searched: [rebuildError, could not be made, reason, SharePoint did not take, tracked changes the page does not have]
reference_option: none
door: one-way
door_tests:
- stored data: no, `rebuildError` is already stored by the open; showing it stores nothing
- people part way: no, the file opens the same way under every option
- deletes data: no, nothing is removed
- sends to real people: no, the reason stays on the page
- money: no, nothing is charged
- law or privacy: yes, `rebuildError` carries raw SharePoint error text, which for a locked file can name the account holding the lock, and up to three quotes of contract words; showing it puts that on screen
- permissions: no, the same people see the document
blocks: [hp.rebuild-refused-band-stays-without-reason]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
Ana closes D1; Word's copy has 2 tracked changes the page lacks. Raj presses Open in Word. The file
opens as it is, `behind` stays true and `rebuildError` says why. Raj's page shows the note with no
reason, at every session. Hard part hp.rebuild-refused-band-stays-without-reason. This is the PM's
open question in the book.

### 2. Who is hurt, and how many
Legal viewers of documents whose rebuild was refused: 8 documents on orbit (hard-parts.md), more on the
tenant unknown.

### 3. What the reference product does
Silent. Pages read: pm:answers.md, pm:request-2026-10-31-sharepoint.md,
pm:request-2026-11-01-word-sharepoint-sync-audit.md, pm:request-2026-11-05-concurrent-editing.md,
pm:request-2026-11-03-edit-in-place.md.

### 4. What our code does today
The open stores the reason, with raw error text and contract words:
be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "F('behind', true), F('rebuildError', say)".
The page does not show it (book note under legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later).

### 5. Options
- Add the reason in plain words after the note, for legal only.
- Show it as the note's tooltip only.
- Keep today: the note alone.

### 6. Cost to people part way through
Ana in Word and Raj: the file is the same under every option; only what Raj reads differs.

### 7. Data shape and undo
Nothing new stored. Undo by hiding the text in the next build.

### 8. Law and privacy
GDPR: a SharePoint lock error can carry the account of the person holding the file; showing it is
processing that person's data for a new purpose. A plain-words reason with no raw error avoids it.

### 9. Pick and why
The plain-words reason for legal, mapped from the kind of refusal, never the raw error. Pre-mortem: a
raw SharePoint error with an email reaches the screen. Guard: map each refusal kind to a fixed sentence.

### 10. Proof that it works
Given D1's editor file has `behind` true and `rebuildError` "the Word file could not be made: " followed by a raw SharePoint lock error that names the lock holder's account ana.k@example.test and quotes the contract words "the Supplier shall indemnify the Customer"
When Raj (legal) opens RQ-1 on D1's latest version
Then the note says "Changes made here reach Word after everyone closes it." followed by the one fixed plain-words sentence for a locked file, and the page shows neither ana.k@example.test nor "the Supplier shall indemnify the Customer" anywhere

## q.legal-document-word-rebuild-drops-layout

```question
id: q.legal-document-word-rebuild-drops-layout
slice: slice.legal-document-open-in-editor
cases: [legal-document.open-in-editor.k.rebuild-drops-layout, hp.rebuild-drops-layout-and-tracked-changes]
ask: On LB-514 you said yes to edits made on the page reaching Word at the next open after everyone closes it, with Word's unread edits read first "so nothing typed in Word is lost". To do that, Open in Word makes the shared Word file again from the page. The page does not carry the Word file's page layout, headers, footers or fonts (your LB-506 answer keeps them out of the page), and today it does not carry clause numbering either. So each time the file is made again, the shared Word file loses its page layout, headers, footers, fonts and clause numbering; for example a counterparty's paper loses its letterhead and its clause numbers. No typed words are lost. Does your LB-514 yes also cover the Word file losing these at each rebuild?
options: [no: the Word file is made again only once it keeps its page layout, headers, footers, fonts and clause numbering (built in slice.legal-document-sharepoint-open), and until then Open in Word opens the file as it is and the note stays; yes: the loss is accepted, and the file is made again from the page as built since PR 407; wait]
recommended: no: the Word file is made again only once it keeps its page layout, headers, footers, fonts and clause numbering (built in slice.legal-document-sharepoint-open), and until then Open in Word opens the file as it is and the note stays
default_if_no_answer: wait
reference: silent: whether the PM's LB-514 yes covers the Word file losing its page layout, headers, footers, fonts and clause numbering when it is made again from the page
read:
- pm:answers.md
- pm:request-2026-11-05-concurrent-editing.md
- pm:request-2026-11-03-edit-in-place.md
- pm:request-2026-11-01-word-sharepoint-sync-audit.md
- pm:request-2026-10-31-sharepoint.md
- pm:request-2026-11-05-comparison-redline-is-tracked-changes.md
searched: [headers, footers, layout, clause numbering, made again, rebuild]
reference_option: none
door: one-way
door_tests:
- stored data: yes, the shared Word file in SharePoint is written over with one made from the page, and its layout, headers, footers, fonts and numbering are not kept
- people part way: yes, people who open the document in Word after a rebuild, and anyone holding a link to the shared file, get a file without the layout it had
- deletes data: yes, the Word file's page layout, headers, footers, fonts and clause numbering are lost at each rebuild and cannot be got back from the page
- sends to real people: yes, the rebuild is a write to another system: it replaces the SharePoint file that other people have links to
- money: no, nothing is charged
- law or privacy: no, the file names the same people as before; what it loses is layout, not personal data
- permissions: no, the same people may open in Word and type on the page
blocks: [legal-document.open-in-editor.k.rebuild-drops-layout]
who: the PM, Apoorva Ankit
batch: 2
status: open
answer: none
```

### 1. Restate the case
Roger uploaded a counterparty's paper D1 with a letterhead, footers and numbered clauses. Ana opened D1
in Word, Raj typed a sentence on the page, and everyone closed Word. Trigger: Raj presses Open in Word.
Result today: the file is made again from the page, with Raj's sentence and Ana's words, but with no
letterhead, footers, fonts or clause numbers. Row legal-document.open-in-editor.k.rebuild-drops-layout;
hard part hp.rebuild-drops-layout-and-tracked-changes.

### 2. Who is hurt, and how many
Every document whose Word file has been made again from the page: unknown, count on the tenant (editor
files with `rebuiltAt` set). Every person who opens those files in Word, and any counterparty who gets
one: unknown.

### 3. What the reference product does
Silent on this loss. Her LB-514 yes names the words: pm:answers.md "Word's unread edits are read first,
then the file is made again, so nothing typed in Word is lost". Her LB-506 answer keeps the layout out of
the page: pm:answers.md "Page layout, headers, footers and fonts stay out." Neither says the Word file may
lose them. Pages read: pm:answers.md, pm:request-2026-11-05-concurrent-editing.md,
pm:request-2026-11-03-edit-in-place.md, pm:request-2026-11-01-word-sharepoint-sync-audit.md,
pm:request-2026-10-31-sharepoint.md, pm:request-2026-11-05-comparison-redline-is-tracked-changes.md (it
asks for a comparison's differences as Word tracked changes, and says nothing of layout).

### 4. What our code does today
The open makes the file again from the page and stamps it:
be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "if (rebuild) { ef.rebuiltAt = now".
The page keeps layout out by rule legal-document.edit-in-place.r.the-page-follows-the-files-layout.

### 5. Options
- No: make the file again only once it keeps its layout, headers, footers, fonts and numbering; until
  then open the file as it is and keep the note.
- Yes: the loss is accepted; the file is made again as built.
- Wait: the book keeps the rebuild as answered, and the loss stays open.

### 6. Cost to people part way through
Ana and Raj, after everyone closed D1: under "no" they open the file as it is, with its layout, and the
note says the page's words have not reached Word yet. Under "yes" they get the page's words and lose the
layout. A person with a link to the file: under "yes" the file they open next has changed under them.

### 7. Data shape and undo
Under "yes" each rebuild writes over the Word file; the lost layout cannot be got back from the page.
SharePoint's own version history may hold the old file, but nothing in the app reads it. Under "no"
nothing is written over until the rebuild keeps the layout.

### 8. Law and privacy
GDPR: n/a: no personal data is added or removed; the file names the same people. CAN-SPAM, Gmail and
Yahoo: n/a: no message is sent. A contract file that loses its clause numbers can change what the parties
read, which is why the PM decides.

### 9. Pick and why
"No", because the PM's yes named words, not layout, and a contract that loses its letterhead and clause
numbers can go out wrong. Pre-mortem: 3 months later the page's words never reach Word because the
layout-keeping rebuild was never built. Guard: slice.legal-document-sharepoint-open owns that build, and
the note keeps saying the words have not reached Word.

### 10. Proof that it works
Given D1's Word file has a header, a footer and numbered clauses, D1's session is closed (`reclaimedAt` later than `openedAt`), SharePoint has released the file, and the page has a sentence T the Word file lacks
When Raj (legal) presses Open in Word
Then under the recommended option the Word file opens with its header, footer and numbered clauses unchanged, it is not made again, and the page still shows "Changes made here reach Word after everyone closes it."

## q.legal-document-google-page-changes-while-open

```question
id: q.legal-document-google-page-changes-while-open
slice: slice.legal-document-open-in-editor
cases: [legal-document.open-in-editor~kind.legal-document-editor.google, hp.google-sessions-have-no-rule]
ask: The note "Changes made here reach Word after everyone closes it." covers Word only. When Open in Google Docs is built, and somebody has a document open in a Google Doc while the page is typed into, do the page's edits reach the Google Doc at once, or after everyone closes it with the same kind of note?
options: [wait: decide it when Open in Google Docs is built, and until then the note shows for Word sessions only; the same as Word, edits reach the Google Doc after everyone closes it and the page shows the same note; at once, live, with no note]
recommended: wait: decide it when Open in Google Docs is built, and until then the note shows for Word sessions only
default_if_no_answer: wait: decide it when Open in Google Docs is built, and until then the note shows for Word sessions only
reference: silent: when page edits reach an open Google Doc
read:
- pm:answers.md
- pm:request-2026-10-31-comments.md
- pm:request-2026-11-01-word-sharepoint-sync-audit.md
- pm:request-2026-11-05-concurrent-editing.md
- pm:request-2026-10-31-sharepoint.md
searched: [Google Docs, Google Doc, both editors, at once, after everyone closes]
reference_option: none
door: one-way
door_tests:
- stored data: yes, the second option makes a Google open write `behind` on the editor file, a shape no Google session has today
- people part way: no, nobody is in a Google Doc session today; Open in Google Docs is not built
- deletes data: no, nothing is removed
- sends to real people: yes, the "at once" option writes each page save into the Google Doc, a write to another system
- money: no, nothing is charged
- law or privacy: no, the note names nobody
- permissions: no, the same people may type and open
blocks: [legal-document.open-in-editor~kind.legal-document-editor.google]
who: the PM, Apoorva Ankit
batch: 2
status: open
answer: none
```

### 1. Restate the case
Once Open in Google Docs exists, Ana opens D1 in a Google Doc and Raj types on the page. Do Raj's words
reach Ana's Google Doc at once, or after everyone closes it? Row
legal-document.open-in-editor~kind.legal-document-editor.google; hard part hp.google-sessions-have-no-rule.

### 2. Who is hurt, and how many
Nobody today: 0 Google sessions, since Open in Google Docs is not built (ours: no-code-yet).

### 3. What the reference product does
Silent on page edits reaching a Google Doc. pm:answers.md names Google Docs for comment sync and idle
time only. Pages read: pm:answers.md, pm:request-2026-10-31-comments.md,
pm:request-2026-11-01-word-sharepoint-sync-audit.md, pm:request-2026-11-05-concurrent-editing.md,
pm:request-2026-10-31-sharepoint.md.

### 4. What our code does today
The band's live test does not read the provider: fe:data/intakeRecords.ts "export const editorFileBehind = (f: LegalEditorFile".

### 5. Options
- Wait: decide with Open in Google Docs; until then the note is Word only.
- The same as Word: after everyone closes it, with the same note.
- At once, live, with no note.

### 6. Cost to people part way through
None today under any option: no Google session exists.

### 7. Data shape and undo
Wait: nothing stored. Same as Word: Google opens write `behind`. At once: each page save writes into the Google Doc, which cannot be taken back.

### 8. Law and privacy
n/a: no Google session exists and the note names nobody; GDPR is not touched.

### 9. Pick and why
Wait, because nothing for Google is built and the PM can decide with it. Pre-mortem: Google is built and
the Word sentence shows on a Google session. Guard: the Word-only gate is built with Open in Google Docs.

### 10. Proof that it works
Given D1's editor file names provider google with a live session and `behind` true
When Raj (legal) opens RQ-1 on D1's latest version
Then the page shows no "Changes made here reach Word after everyone closes it." note

## q.legal-document-word-gets-page-changes-after-close

```question
id: q.legal-document-word-gets-page-changes-after-close
slice: slice.legal-document-open-in-editor
cases: [legal-document.open-in-editor~kind.legal-document-editor.sharepoint]
ask: Open in Word made the SharePoint file once and reused it after, so edits made on the page after the first open never reached Word. While someone has the file open in Word, SharePoint refuses a new file over it. When do edits made on the page reach Word, and what does the page say meanwhile?
options: [at the next open, after everyone closes it, and the band says "Changes made here reach Word after everyone closes it."; at once, by keeping the file closed to Word while the page is typed into; wait]
recommended: at the next open, after everyone closes it, and the band says "Changes made here reach Word after everyone closes it."
default_if_no_answer: wait
reference: pm:answers.md "Edits made in the app while someone has it open in Word reach Word at the next open, after everyone closes it"
reference_option: at the next open, after everyone closes it, and the band says "Changes made here reach Word after everyone closes it."
door: one-way
door_tests:
- stored data: yes, the editor file gains `behind` and `rebuildError`
- people part way: yes, a person already in Word keeps the file they opened and gets the page's edits only at the next open after everyone closes it
- deletes data: yes, the rebuild replaces the Word file with one made from the live doc, which has no page layout, headers, footers, fonts or clause numbering; Word's unread text is read first, so no typed words are lost; the layout loss is asked in q.legal-document-word-rebuild-drops-layout
- sends to real people: yes, the rebuild is a write to another system: it replaces the shared SharePoint file other people have links to; no email or message goes
- money: no, nothing is charged
- law or privacy: no, the note names nobody
- permissions: no, the same people may open and type
blocks: [legal-document.open-in-editor~kind.legal-document-editor.sharepoint]
who: the PM, Apoorva Ankit
batch: 2
status: answered
answer: at the next open, after everyone closes it, and the band says "Changes made here reach Word after everyone closes it." — Apoorva Ankit, 2026-11-06 (Atlas LB-514 comment e_6aece9a32a78505607a6cfdd; pm:answers.md row q.legal-document-word-gets-page-changes-after-close)
```

### 1. Restate the case
Ana has D1 in Word; Raj saves on the page. Raj's words reach Ana's Word at the next open after
everyone closes it, and the page says so. Row legal-document.open-in-editor~kind.legal-document-editor.sharepoint.

### 2. Who is hurt, and how many
People in Word while the page is typed into: unknown, count on the tenant.

### 3. What the reference product does
pm:answers.md "Edits made in the app while someone has it open in Word reach Word at the next open,
after everyone closes it". Answered by the PM.

### 4. What our code does today
be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_25.json "F('behind', true), F('rebuildError', say)".

### 5. Options
- At the next open after everyone closes it, with the band.
- At once, by locking Word out while the page is typed into.

### 6. Cost to people part way through
Ana keeps her open file; she gets Raj's words at the next open.

### 7. Data shape and undo
`behind` and `rebuildError` on the editor file; dropping them loses no words. The rebuild itself writes
over the Word file and drops its layout, headers, footers, fonts and numbering, which cannot be got back;
that is q.legal-document-word-rebuild-drops-layout.

### 8. Law and privacy
GDPR: the editor file is already personal; the new keys name nobody.

### 9. Pick and why
The PM's answer. The decision page is dec.2026-11-06.word-gets-page-changes-after-close.

### 10. Proof that it works
Given D1 is open in Word by Ana alone, Ana has typed sentence S in Word, and Raj (legal) is on D1's latest version, not locked
When Raj saves sentence T on the page
Then the note shows and Ana's open Word file lacks T
When Ana closes Word, D1's session is closed (`editorFile.reclaimedAt` later than `openedAt`), SharePoint has released the file, and Raj presses Open in Word
Then the Word file holds S and T, no version is added, and the note is gone
