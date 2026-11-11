---
id: dec.2026-11-06.word-behind-band-place
kind: decision
title: The Word-is-behind note shows above the latest version in the document pane, only where the page can be typed into
status: agreed
---

# The Word-is-behind note shows above the latest version in the document pane, only where the page can be typed into

## 1. Question
The PM's answer names "the band" that says "Changes made here reach Word after everyone closes it."
but not where it stands or who sees it. The page already has the document row's "Editing in Word
since … by …" line and the edit gate's read-only reason above the version. Where does the note show,
and to whom, so each note shows once and no two Word notes say different things?

## 2. Choice

```decision
id: dec.2026-11-06.word-behind-band-place
slice: slice.legal-document-open-in-editor
question: Where does "Changes made here reach Word after everyone closes it." show on the request page, and to whom?
options: [a note above the latest version in the document pane, in the place the read-only reason uses, shown only when the page can be typed into (legal, latest version, not locked); a line on the document row next to "Editing in Word since … by …", shown to everyone who sees the row; a second sentence inside the "Editing in Word" line itself]
chosen: a note above the latest version in the document pane, in the place the read-only reason uses, shown only when the page can be typed into (legal, latest version, not locked)
reason: the note speaks to the person typing on the page about their own words, so it belongs where they type and only when they can type; on an older version or a locked document the words never reach Word, so a note there would promise what never happens
door: two-way
decided_by: agent: lb-514-decision-maker
date: 2026-11-06
answers: [q.legal-document-word-behind-band-place]
cases: [hp.three-notes-on-one-document]
changes: []
keeps_today: the book already says this place (legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later and the note under it) and the LB-514 build draws it so; the decision records that reading as decided
row_answer: keep
reference: silent: where the PM's band stands on the request page and who sees it
read:
- pm:answers.md
- pm:request-2026-11-03-edit-in-place.md
- pm:request-2026-11-05-concurrent-editing.md
- pm:request-2026-11-01-word-sharepoint-sync-audit.md
- pm:request-2026-10-31-sharepoint.md
searched: [band, Changes made here reach Word, Editing in Word, above the version, read-only reason]
reference_option: none
door_tests:
- stored data: no, the note only reads the editor file's `behind` and the page's own save; nothing new is stored
- people part way: no, a person in Word gets the same file at the same moment under every option; only where a line of text stands differs
- deletes data: no, nothing is removed
- sends to real people: no, the note is drawn on the page; nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the note names nobody; the names stay on the "Editing in Word" line as today
- permissions: no, the note follows the page's existing edit gate, so nobody gains or loses a right to type or open; it changes who sees a line of text, never what they may do
may_change_if: the PM says the note should also show to people who only read the page, the reconnect band (legal-document.reconnect-editor.t.band) needs the same place, or the PM wants the note to change while the document row also says "· Word’s edits are not coming back" (`editor.error` set); today both show, see step 5
```

## 3. Why

### 1. Restate the case
Raj (legal) has request RQ-1 open on the latest version of D1 while Ana has D1 open in Word, and Raj
has saved on the page. Trigger: the page draws D1. Result: one note "Changes made here reach Word after
everyone closes it." above the latest version, while the document row keeps its unchanged "Editing
in Word since … by …" line. Hard part: hp.three-notes-on-one-document.

### 2. Who is hurt, and how many
Every legal person who opens a request while a document is in Word and behind: unknown, count on the
tenant. Requesters and business readers see no note under the pick; they cannot type on the page, so
there is nothing of theirs that is behind.

### 3. What the reference product does
Silent. The PM's answer gives the words of "the band" and when it shows, not its place or audience.
Pages read: pm:answers.md, pm:request-2026-11-03-edit-in-place.md, pm:request-2026-11-05-concurrent-editing.md,
pm:request-2026-11-01-word-sharepoint-sync-audit.md, pm:request-2026-10-31-sharepoint.md. None says
where a Word note stands on the request page.

### 4. What our code does today
The book says the place in the note under legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later;
the LB-514 build drew it only where the page can be typed into. Since LB-598 (2026-11-11) the PM
removed the band: the page shows it at no time, so this place no longer applies
(chg.2026-11-11.lb-598-no-word-behind-band).

### 5. Options
- Above the latest version, where the read-only reason stands, only when the page can be typed into.
  The person typing sees it next to their words.
- On the document row next to "Editing in Word since … by …", for everyone who sees the row. Readers
  who cannot type would see a promise about words they never wrote.
- Inside the "Editing in Word" line. One line, but it would then show on older versions and locked documents too.

When the connector is failing (`editor.error` set), the document row adds "· Word’s edits are not
coming back" (fe:clavia/intake/RequestPage.tsx "Word’s edits are not coming back"). Under the pick the
note still shows above the latest version. The two do not say different things: the row speaks of
Word's words coming back to the page, the note of the page's words going to Word. If the next open's
rebuild is then refused too, what the note adds about why is q.legal-document-word-rebuild-error-shown,
not this decision. So under the pick a document shows at most the row line (with or without its
suffix) and one note, never two notes about the page's words.

### 6. Cost to people part way through
Ana, in Word: the same under every option; her file is made again at the next open after everyone
closes it. Raj, typing on the page: under the pick he sees the note where he types; under the other
two he may see it on a version he cannot change.

### 7. Data shape and undo
Nothing is stored. Moving the note to another place is a screen change alone, undone by the next build.
Two-way.

### 8. Law and privacy
n/a: the note names nobody and reads only `behind` and the page's own save; GDPR is not touched.

### 9. Pick and why
The note above the latest version, only where the page can be typed into, because it speaks about the
reader's own typing. Pre-mortem: 3 months later a legal admin says "I never saw the note". Most
likely cause: the edit gate refused them typing (a locked document) and so the note hid too. Guard:
the read-only reason shows in the same place, so they see why they cannot type.

### 10. Proof that it works
Given D1 on RQ-1 has a live Word session opened by Ana (`editorFile.openedBy` names Ana and no `reclaimedAt` is later than `openedAt`), D1's `editorFile.behind` is set to true on the record, D1 has 2 versions and is not locked, and neither Raj (legal) nor the requester has RQ-1 open in any tab
When Raj opens RQ-1 on D1's latest version, and the requester opens RQ-1 at the same time
Then D1's document row shows "Editing in Word since … by Ana", Raj sees "Changes made here reach Word after everyone closes it." once, above the latest version, and the requester sees no "Changes made here" note
When Raj moves to D1's older version
Then Raj sees no "Changes made here" note
