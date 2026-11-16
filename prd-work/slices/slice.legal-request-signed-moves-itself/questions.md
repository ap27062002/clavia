---
slice: slice.legal-request-signed-moves-itself
kind: questions
made_by: make-decisions
date: 2026-11-15
skill_version: git:3c1df3f5 files:a85c1012
---

# Questions for the person: slice.legal-request-signed-moves-itself

3 questions, all for the PM, Apoorva Ankit. Each blocks one row or hard part of this slice. None blocks the four rules this slice builds (the automatic move, the Status filter, the row menu, the banner): nothing runs on a default while they wait, so old fully signed requests stay where they are, a request that signs itself stays Signed, and the request page's ⋯ Mark as Completed stays as built.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-request-requests-signed-before-the-move | legal-activity.legal-intake-update-field.k.signed-before-the-move | leave them where they are, and give legal a one-time list of those requests to close each by hand from the status menu | wait |
| 1 | q.legal-request-a-request-that-signs-itself-by-mistake | legal-request.r.a-request-that-signs-itself-by-mistake | nothing: it stands as Signed, and anything further is a new request | wait |
| 1 | q.request-page-more-mark-completed-stays | legal-activity.legal-intake-update-field.k.page-menu-mark-completed | it stays as a by-hand close, the status control's own move to Signed with the same guards | wait |

## q.legal-request-requests-signed-before-the-move

```question
id: q.legal-request-requests-signed-before-the-move
slice: slice.legal-request-signed-moves-itself
cases: [legal-activity.legal-intake-update-field.k.signed-before-the-move, hp.fully-signed-before-the-deploy]
ask: The signing run moves a request to Signed only when a signature lands. Requests whose last document was signed before the move went live read Out for signature with everything signed, get no such event, and stay in the Open view. With the row's Mark as Completed and the ready banner gone, legal closes each from the status menu or the request page. Should each be moved to Signed once, by a one-time run, or left for legal to close by hand? Signed is final: nothing moves a request off it. A one-time run would not cover a request stuck the same way later, when its last unsigned document is deleted without a signing event; legal closes those by hand until slice.legal-document-signing-run-page takes it. How many requests are stored as Out for signature with every document signed is not read yet: the main session reads that count on QA and writes it here before this card goes out.
options: [leave them where they are, and give legal a one-time list of those requests to close each by hand from the status menu; move each one to Signed once, with a Clavia line on its thread saying everything was signed]
recommended: leave them where they are, and give legal a one-time list of those requests to close each by hand from the status menu
default_if_no_answer: wait
reference: pm:request-2026-11-14-signed-moves-itself.md "once all the documents inside the request is signed move the status to signed automtically"
reference_option: move each one to Signed once, with a Clavia line on its thread saying everything was signed
differs_from_reference: the PM's words, read as a state, say a fully signed request is Signed, which the one-time move does. The recommendation leaves them because from 2026-11-03 to 2026-11-14 her own S-30 ruling had legal close each request by hand, so a fully signed request still open today may be one legal chose to keep open, and a one-time run would make that final for them with nobody pressing, while what a request that moved to Signed by mistake allows is still open (q.legal-request-a-request-that-signs-itself-by-mistake). Legal gets a one-time list of them and can close each one in two clicks from the status menu
door: one-way
door_tests:
- stored data: yes, the one-time move is a data move that changes the stored status of old rows; deploying old code does not put them back
- people part way: yes, requests legal is still working on under the by-hand rule would be moved into the final status while they are part way through
- deletes data: no, neither option removes a request, a document or a thread line; the move adds one Clavia line
- sends to real people: no, under either option no bell or email goes; the one-time run must not fire the everyone-signed message, which is a limit to write into the run if it is chosen
- money: no, nothing is charged
- law or privacy: yes, Signed marks a contract as executed, and the one-time move would mark old requests executed with nobody pressing; that is the same legal record question q.legal-request-a-request-that-signs-itself-by-mistake answers yes, and no field is copied or shown to anyone new under either option
- permissions: no, the same lawyers and legal admins may close a request by hand under either option; Signed refuses every move off it today already
blocks: [legal-activity.legal-intake-update-field.k.signed-before-the-move]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: nothing to move: the app is in development and no request on it is real (Harshal Kotti, 2026-11-16)
```

### 1. Restate the case
RQ-9's two documents were both signed on 2026-11-10, while the S-30 rule had the run write "mark it completed when you are ready" and leave the status. RQ-9 reads Out for signature and sits in the Open view. The automatic move now goes live, but it only runs when a signature lands, and RQ-9 will get no more signatures. Should a one-time run move RQ-9 (and every request like it) to Signed, or does legal close it by hand? Row legal-activity.legal-intake-update-field.k.signed-before-the-move, hard part hp.fully-signed-before-the-deploy.

### 2. Who is hurt, and how many
Each assignee whose request is fully signed and still open. The count is not read yet: this run may not read the tenant. It is the number of requests stored as signature (Out for signature) whose every document to sign is signed; the S-30 rule ran from 2026-11-03 to the deploy, so these are the requests signed in that window and not closed by hand. The main session reads that count on QA and writes it in the ask before the PM card goes out. The requester of each, who sees it as not finished. Legal admins, whose Open view holds them.

### 3. What the reference product does
The PM team is the reference. Her words: pm:request-2026-11-14-signed-moves-itself.md "once all the documents inside the request is signed move the status to signed automtically". Read as a state, a fully signed request should read Signed, which the one-time move gives. She said nothing about requests signed before the change went live; the book's rule is written as an event (legal-request.r.a-fully-signed-request-moves-itself, "When the last document ... is signed").

### 4. What our code does today
The saved signing run keeps the by-hand branch: be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "S-30: everything signed does not close the request". So every request fully signed under it reads Out for signature (legal-request.x.everything-signed-and-nobody-moved-it). Done refuses every move off it (legal-activity.legal-intake-update-field.r.done-is-the-end).

### 5. Options
1. Leave them where they are, and give legal a one-time list of those requests (a saved search or a one-off report, read once, sending nothing). Legal closes each by hand from the status menu (or the request page's ⋯ menu while it stays).
2. Move each one to Signed once, by a one-time run, with a Clavia line on its thread saying everything was signed. The run sends no bell or email.

### 6. Cost to people part way through
A lawyer working on RQ-9 under the by-hand rule: under option 1 nothing changes, and RQ-9 stays in Open until she closes it. Under option 2 RQ-9 is final the morning after the run, she cannot move it back, and any work she meant to do happens under the Signed filter. A requester waiting on RQ-9 sees it finished under option 2, unfinished under option 1.

### 7. Data shape and undo
Option 1 stores nothing new. Option 2 changes the stored status of every such request and adds a thread line each. Done is final and refuses every move off it, so option 2 cannot be undone, by code or by hand. One-way door.

### 8. Law and privacy
No GDPR, CAN-SPAM, Gmail or Yahoo duty applies: no field is copied, shown to anyone new or sent anywhere under either option, and the Clavia line names no person. But Signed marks a contract as executed, so option 2 marks old requests executed with nobody pressing. That is a legal record choice for the PM, the same one q.legal-request-a-request-that-signs-itself-by-mistake carries, so the law or privacy door test says yes.

### 9. Pick and why
Option 1. The move is into the one status nobody can leave, and these requests were left open under a rule that told legal to close them by hand, so some may be open on purpose. Two clicks per request is a small cost next to a final move nobody chose.
Pre-mortem: it is 3 months later and it failed because the old fully signed requests were never closed: with no banner and no row item nothing reminds legal, and the Open view fills with requests that are done. Guard: the count is read on QA and written in the ask before the card goes out, and option 1 itself carries the one-time list for legal, so each request is closed by a person and none is forgotten.

### 10. Proof that it works
Option 1:
Given RQ-9 has two documents, both signed before the deploy, and reads Out for signature in the Open view
When the automatic move goes live, a day passes with no new signature on RQ-9, and legal opens the one-time list
Then RQ-9 still reads Out for signature in the Open view and is on the list; a legal admin moves it to Signed from the status menu, after which it leaves the Open view and is listed under the Signed filter

Option 2:
Given RQ-9 has two documents, both signed before the deploy, and reads Out for signature in the Open view
When the one-time run goes through the requests stored as Out for signature with every document signed
Then RQ-9 reads Signed and is listed under the Signed filter, not in Open; its thread has exactly one new Clavia line saying everything was signed; no everyone-signed bell or email goes to its assignee or requester; and a request with one document still unsigned is left at Out for signature

## q.legal-request-a-request-that-signs-itself-by-mistake

```question
id: q.legal-request-a-request-that-signs-itself-by-mistake
slice: slice.legal-request-signed-moves-itself
cases: [hp.done-is-final-after-an-automatic-move]
ask: Signed is the end and nothing reopens it, and from 2026-11-14 a request moves itself there once its documents are signed. You keep it under the Signed filter so legal can finish work still open on it — but the signed papers themselves are locked for ever, so that work cannot touch them. What should a request that signed itself too soon allow: another document, a note, a comment and an email, with the status standing at Signed? Or should the status be able to move back, which would mean Signed is no longer the end? Your own answers pull apart here: on 2026-10-28 you said "no: Done is the end, and Reopen is taken off the row menu", and on 2026-10-30, about a change to Signed, you said "the only way back is to set the status again by hand". The app follows the first today and refuses every move off Signed; this answer settles which one holds.
options: [nothing: it stands as Signed, and anything further is a new request; the assignee may move it back, which would mean Signed is no longer the end; it waits a short while before moving, so somebody who is watching can stop it]
recommended: nothing: it stands as Signed, and anything further is a new request
default_if_no_answer: wait
reference: pm:answers.md "no: Done is the end, and Reopen is taken off the row menu"
reference_option: nothing: it stands as Signed, and anything further is a new request
door: one-way
door_tests:
- stored data: no, none of the options adds a field; a waiting time would be a setting of the run
- people part way: yes, a request that signed itself while legal still had work on it is part way through, and each option gives that person a different result
- deletes data: no, nothing is removed under any option
- sends to real people: yes, the waiting option holds the everyone-signed bell and email back, and the move-back option would need the requester told that a Signed request is open again
- money: no, nothing is charged
- law or privacy: yes, Signed marks a contract as executed; whether a signed request can be reopened is a legal record question the PM owns
- permissions: yes, the move-back option gives the assignee a move that legal-activity.legal-intake-update-field.r.done-is-the-end refuses to everyone today
blocks: [legal-request.r.a-request-that-signs-itself-by-mistake]
who: the PM, Apoorva Ankit
batch: 1
status: open
answer: none
```

### 1. Restate the case
RQ-1613's two documents are both signed, but Grace, the assignee, still has a side letter to add. The last signature lands and RQ-1613 moves itself to Signed. Signed is final. What may Grace still do, and can anything take the request back? Hard part hp.done-is-final-after-an-automatic-move; the book question is open on legal-request.r.a-request-that-signs-itself-by-mistake. This slice only carries it; it does not decide it.

### 2. Who is hurt, and how many
Each assignee whose request signs itself while work is still open on it: unknown: count on the tenant. The requester, who sees a finished request. This slice does not change the count: it only builds the move the PM already ruled.

### 3. What the reference product does
The PM team is the reference, and her rows pull apart on whether Signed can be left. Row q.obj-lb-request-reopen-a-done-request (2026-10-28): pm:answers.md "no: Done is the end, and Reopen is taken off the row menu". Row q.legal-activity-update-field-status-undo (2026-10-30), about a change to Cancelled or to Signed: pm:answers.md "the only way back is to set the status again by hand". S-30 (q.legal-request-signing-done-by-hand) chose by-hand closing because Done is final. The 2026-10-28 row is the one that states the rule: it answers the reopen question directly, the book's legal-activity.legal-intake-update-field.r.done-is-the-end is decided from it, and the code follows it. The 2026-10-30 row was about Undo, yet its words allow a way back by hand, so the clash is put in the ask for the PM to settle with option 2 in view. On the other half of the question, what work a signed request allows, she is silent: her reason pm:answers.md "keep the request under signed filter so that legal can do their incomplete work there" does not say what that work is (pm:request-2026-11-14-signed-moves-itself.md "She has not said what happens").

### 4. What our code does today
Update Field refuses every move off done: be:entities/WORKFLOW_DEFINITION/6adca4097922217b4163b717_12.json "Done is the end: it cannot be moved" (legal-activity.legal-intake-update-field.r.done-is-the-end). The signing run sends nothing more for signature once done: be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "nothing more goes out for signature".

### 5. Options
1. Nothing: it stands as Signed, and anything further is a new request (the book's recommended).
2. The assignee may move it back, which would mean Signed is no longer the end.
3. It waits a short while before moving, so somebody who is watching can stop it.

### 6. Cost to people part way through
Grace with a side letter still to add: under option 1 she raises a new request for it; under option 2 she moves RQ-1613 back and adds it, and the requester sees it open again; under option 3 she stops the move if she sees it in time, and if she does not, she is where option 1 leaves her.

### 7. Data shape and undo
Option 1 stores nothing new. Option 2 changes the done-is-the-end rule and lets a status leave the final one. Option 3 adds a wait to the run and holds the everyone-signed message. Each changes what people part way through get, and a message sent cannot come back. One-way door.

### 8. Law and privacy
n/a: no field is copied or shown to anyone new; whether an executed contract's request may reopen is a legal record choice for the PM, not a GDPR, CAN-SPAM, Gmail or Yahoo duty.

### 9. Pick and why
Recommend option 1, as the book does: it keeps Signed the end, which is the rule the PM gave and the code holds, and it adds no new move or wait. Not decided here: it is the PM's one-way door.
Pre-mortem: it is 3 months later and it failed because legal raised duplicate requests for small follow-ups on signed contracts, and the Signed filter filled with requests split in two. Guard: ask the PM what "incomplete work" she meant on a Signed request (another document, a note, a comment, an email) before she picks.

### 10. Proof that it works
Option 1:
Given RQ-1613 has two documents and the first is signed
When the second is signed and RQ-1613 moves itself to Signed, and the assignee then tries to move it to Negotiation from the status menu
Then the move is refused for the assignee and for a legal admin, RQ-1613 stays Signed and is listed under the Signed filter

Option 2:
Given RQ-1613 moved itself to Signed when its second document was signed
When the assignee moves it to Negotiation from the status menu
Then RQ-1613 reads Negotiation and is back in the Open view, the thread has one line for the move, and its signed documents stay locked

Option 3:
Given RQ-1613 has two documents and the first is signed, and the wait before the move is set
When the second is signed and the assignee stops the move inside the wait
Then RQ-1613 stays Out for signature, no everyone-signed bell or email goes, and with nobody stopping it a second request moves to Signed once the wait ends

## q.request-page-more-mark-completed-stays

```question
id: q.request-page-more-mark-completed-stays
slice: slice.legal-request-signed-moves-itself
cases: [legal-activity.legal-intake-update-field.k.page-menu-mark-completed, hp.by-hand-closes-left]
ask: The 2026-11-14 ruling takes Mark as Completed off the list row and takes the ready banner away, because a fully signed request now moves itself to Signed. The request page's ⋯ menu still offers Mark as Completed first while a request is open (screen.request-page.more-mark-completed), and the ruling does not name it. Does it stay as a by-hand close, or go like the row's item? Who may press it does not change.
options: [it stays as a by-hand close, the status control's own move to Signed with the same guards; it goes like the list row's item, and the status menu's Signed is the only by-hand close left]
recommended: it stays as a by-hand close, the status control's own move to Signed with the same guards
default_if_no_answer: wait
asked_by: person: Harshal Kotti, 2026-11-15
reference: pm:request-2026-10-28.md "menu: Mark as Completed, Open Requester View, Share, Copy Link, and Delete Request"
reference_option: it stays as a by-hand close, the status control's own move to Signed with the same guards
door: one-way
door_tests:
- stored data: no, a menu item is drawn or not; the move it starts is the status control's own and stores the same status
- people part way: no, nobody is part way through a menu item; a request already open keeps every other way to close it
- deletes data: no, neither option removes a request or a thread line
- sends to real people: no, the item starts the same move as the status menu, with the same bell and email as today under either option
- money: no, nothing is charged
- law or privacy: no, no field is copied or shown to anyone new
- permissions: no, the assignee or a legal admin may close a request from the status menu under either option; the item is a shortcut to that same move
blocks: [legal-activity.legal-intake-update-field.k.page-menu-mark-completed]
who: the PM, Apoorva Ankit
batch: 1
status: answered
answer: it goes, like the list row's item (Harshal Kotti, 2026-11-16, reading the PM's "there is no mark as completed")
```

### 1. Restate the case
Grace opens RQ-5, an open request, and opens the ⋯ menu on the request page. Its first item is Mark as Completed, which moves RQ-5 to Signed (done) by hand. The PM's 2026-11-14 ruling took the row's item and the banner away and did not name this one. Does it stay? Row legal-activity.legal-intake-update-field.k.page-menu-mark-completed, hard part hp.by-hand-closes-left. Harshal Kotti asked on 2026-11-15 that the PM decide it; LB-838 leaves it out of this build.

### 2. Who is hurt, and how many
Each assignee and legal admin who closes a request by hand from the request page: unknown: count on the tenant. Requests whose last document was deleted unsigned, or that were fully signed before the deploy (q.legal-request-requests-signed-before-the-move), need a by-hand close; the status menu covers them under either option.

### 3. What the reference product does
The PM team is the reference. Two quotes pull apart. Her request of 2026-10-28 put the item in the menu: pm:request-2026-10-28.md "menu: Mark as Completed, Open Requester View, Share, Copy Link, and Delete Request". Her ruling of 2026-11-14, with the status menu in front of her, opens pm:request-2026-11-14-signed-moves-itself.md "there is no mark as completed follow this". The 2026-10-28 line states what the ⋯ menu holds; the 2026-11-14 line was said about the status menu and the automatic move, and the request file reads it as "not there", not "must never be". So the 2026-10-28 line states the rule for this menu until she says otherwise, and that is why it is asked.

### 4. What our code does today
fe:clavia/intake/RequestPage.tsx "label: 'Mark as Completed', icon: 'use' as const, run" offers it first while the request is open, to the assignee or a legal admin (today.md t.08). It calls the shared move: fe:clavia/intake/common.tsx "export function useStatusMove()" (today.md h.02). The book writes it as built: screen.request-page.more-mark-completed.

### 5. Options
1. It stays as a by-hand close: the status control's own move to Signed, with the same guards and toast (the 2026-10-28 request, today).
2. It goes like the list row's item, and the status menu's Signed is the only by-hand close left.

### 6. Cost to people part way through
Nobody is part way through a menu item. Under option 1 Grace closes RQ-5 from ⋯ or the status menu; under option 2 only from the status menu. A request already open loses nothing either way.

### 7. Data shape and undo
Nothing is stored differently: the item starts the same status move the status menu makes. A menu item can be put back with no loss. Two-way by its tests; asked of the PM because a person asked it.

### 8. Law and privacy
n/a: the item shows no new field and sends nothing new; the same bell and email go as for the status menu's Signed.

### 9. Pick and why
Recommend option 1: it is the PM's own 2026-10-28 menu and today's code, a by-hand close is still needed for the requests the automatic move never reaches, and removing it was not in her 2026-11-14 words. Not decided here: the person asked that the PM decide it.
Pre-mortem: it is 3 months later and it failed because legal pressed Mark as Completed on requests still out for signature, finalising them by hand before the last signature. Guard: the item keeps the status control's guards (legal-activity.legal-intake-update-field.r.done-with-unsigned-documents-is-refused), and the PM is told that when she answers.

### 10. Proof that it works
Given RQ-5 is open, assigned to Grace, and Grace is signed in
When Grace opens the request page's ⋯ menu
Then under option 1 the first item is Mark as Completed, and pressing it moves RQ-5 to Signed with the status menu's guards and toast; under option 2 the menu has no Mark as Completed and the status menu still offers Signed
