---
slice: slice.rail-sign-out-and-phase-menu
kind: questions
made_by: make-decisions
date: 2026-11-11
---

# Questions for the person: slice.rail-sign-out-and-phase-menu

Two questions for the PM, both one-way. While nobody answers, Sign out is the simplest platform logout and the browser keeps what it keeps today.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.rail-sign-out-browser-data | screen.rail.sign-out.k.browser-data | clear what is not kept per person and keep the per-person approval marks | keep them all as they are today |
| 1 | q.rail-sign-out-landing-and-unsaved-work | screen.rail.sign-out.k.unsaved-work | save what is unsaved first, then sign out and land on the sign-in page | yes: sign out at once and land on the sign-in page, as built |

## q.rail-sign-out-browser-data

```question
id: q.rail-sign-out-browser-data
slice: slice.rail-sign-out-and-phase-menu
cases: [screen.rail.sign-out.k.browser-data, hp.browser-data]
ask: Sign out ends the session. On a successful sign-out the platform clears its own local copies of open documents; a session that had already ended does not get that clean-up. What this app keeps in the browser stays: which chat each playbook and document last opened, the Word add-in's undo copies (real contract text, kept up to 14 days), the rail's fold, the tracked-typing choice, the language and, until the tab closes, the Legal admin switch. It also keeps per-person marks that ask someone to restart an approval after editing a version waiting for approval; clearing those loses that ask. Other open tabs are not signed out on screen until their next call. Should signing out clear what the browser keeps?
options: [clear everything the app keeps in the browser about the person, including the approval marks; clear what is not kept per person and keep the per-person approval marks; clear only the Legal admin switch and leave the rest; keep them all as they are today]
recommended: clear what is not kept per person and keep the per-person approval marks
default_if_no_answer: keep them all as they are today
reference: silent: signing out by name; the nearest answers are about leaving a page (q.legal-document-edit-saving, q.legal-document-edit-failed-save, q.legal-document-restart-approval-on-leave, q.obj-lb-playbook-delete-undo-window) and none says what a sign-out does
searched: sign out, logout, log out, signed out, leave the page, closed tab
read:
- pm:request-2026-11-11-lb-573-logout-and-hide-sections.md
- pm:answers.md
reference_option: none
door: one-way
door_tests:
- stored data: no, nothing stored on the server changes
- people part way: yes, clearing the per-person marks loses the ask to restart an approval for someone who edited a version waiting for approval
- deletes data: yes, clearing removes what the browser keeps, and it cannot be brought back
- sends to real people: no, nobody is messaged
- money: no, nothing is charged
- law or privacy: yes, on a shared computer the next person inherits the last one's browser data
- permissions: no, what the next person may read on the server does not change
blocks: [screen.rail.sign-out.k.browser-data]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: keep them all as they are today (dec.2026-11-14.sign-out-keeps-every-browser-value)
```

### 1. Restate the case
After Sign out, browser storage stays, so the next person on that browser inherits it.

### 2. Who is hurt, and how many
Anyone sharing a browser; how many is not known.

### 3. What the reference product does
Silent: the ticket says nothing, and the prototype only shows a toast.

### 4. What our code does today
Sign out ends the session and leaves storage alone (fe:data/mimicLegalAdmin.ts "const STORAGE_KEY = 'clavia.mimic-legal-admin'").

### 5. Options
Clear all; clear only the Legal admin switch; keep all.

### 6. Cost to people part way through
Someone who edited a version waiting for approval and signed out before answering: clearing the per-person marks loses the ask to restart it. Other open tabs are not told.

### 7. Data shape and undo
No stored shape changes. A clear cannot be undone, so it is the PM's to choose.

### 8. Law and privacy
GDPR storage limitation and confidentiality: the Word undo copies hold real contract text, which can name people, for up to 14 days. A bare user id is not a personal value on its own (pm:answers.md, q.legal-comment-author-userid-target). The PM decides.

### 9. Pick and why
Recommended: clear what is not kept per person and keep the approval marks. Kept as today until the PM answers. Also to settle: whether the identity provider's own session should end too.

### 10. Proof that it works
Given a person has signed out
When another person signs in on that browser
Then the Legal admin switch reads Off, the Word add-in holds no undo copy of the first person's document, and a playbook opens no chat the first person last opened

## q.rail-sign-out-landing-and-unsaved-work

```question
id: q.rail-sign-out-landing-and-unsaved-work
slice: slice.rail-sign-out-and-phase-menu
cases: [screen.rail.sign-out.k.unsaved-work, hp.no-action-page, hp.unsaved-typing]
ask: Sign out ends the session at once with no are-you-sure and lands on the app's own sign-in page; whoever signs in next starts at the app's first screen. A playbook delete still in its Undo window is sent first. The document editor is the only screen that warns about words not yet saved, and only for the last second or so of typing or a failed save; if the person presses Stay on that prompt the page has no session left and cannot save. Sign out also skips the question that asks them to restart an approval after editing. Is that what you want?
options: [yes: sign out at once and land on the sign-in page, as built; save what is unsaved first, then sign out and land on the sign-in page; always ask are you sure, then sign out; land somewhere else, and say where]
recommended: save what is unsaved first, then sign out and land on the sign-in page
default_if_no_answer: yes: sign out at once and land on the sign-in page, as built
reference: silent: signing out by name; the nearest answers are about leaving a page (q.legal-document-edit-saving, q.legal-document-edit-failed-save, q.legal-document-restart-approval-on-leave, q.obj-lb-playbook-delete-undo-window) and none says what a sign-out does
searched: sign out, logout, log out, signed out, leave the page, closed tab
read:
- pm:request-2026-11-11-lb-573-logout-and-hide-sections.md
- pm:answers.md
reference_option: none
door: one-way
door_tests:
- stored data: no, nothing stored on the server changes
- people part way: yes, someone typing in a document when they sign out is part way through
- deletes data: yes, unsaved typing can be lost
- sends to real people: no, nobody is messaged
- money: no, nothing is charged
- law or privacy: no, this is about the person's own typing
- permissions: no, who may sign out does not change
blocks: [screen.rail.sign-out.k.unsaved-work]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: save what is unsaved first, then always ask are you sure, then sign out and land on the sign-in page; the question looks like the app's other dialogs (dec.2026-11-14.sign-out-saves-then-always-asks-are-you-sure)
```

### 1. Restate the case
Sign out does not ask first. The editor's leave prompt comes after the session ended, and pressing Stay leaves a page that cannot save. The restart-approval question is skipped.

### 2. Who is hurt, and how many
Anyone with unsaved typing who presses Sign out.

### 3. What the reference product does
Silent: the ticket says nothing, and the prototype only shows a toast.

### 4. What our code does today
The editor warns on leaving (fe:clavia/intake/LiveDocEditor.tsx "window.addEventListener('beforeunload', warn)").

### 5. Options
Act at once; save first, then sign out; always ask; land elsewhere. Landing and unsaved work are one question because one press does both.

### 6. Cost to people part way through
The last second or so of typing can be lost, and the restart-approval ask is skipped. A playbook delete in its Undo window is sent first, as the PM's closed-tab answer asks.

### 7. Data shape and undo
No stored shape changes. Lost typing cannot be brought back.

### 8. Law and privacy
n/a: no law turns on the person's own unsaved typing.

### 9. Pick and why
Recommended: save first, then sign out. Built today: act at once, the simplest platform logout, until the PM says otherwise.

### 10. Proof that it works
Given a person has unsaved typing in a document
When they press Sign out
Then the words typed are on the document when it is opened again after signing back in

## Points to raise with the PM (does not block)
- The toast's words, Could not sign out. Try again., are the developer's.
