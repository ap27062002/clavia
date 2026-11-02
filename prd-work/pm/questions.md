# Questions for the product team

The agent wrote the book and every question in it. Please confirm or correct each choice.
This file is made by pm_questions.py. Do not edit it; it is rewritten on each run.

## How to answer

1. Copy the answer line of a question into answers.md.
2. Put your name and the date (yyyy-mm-dd) in it.
3. Write your answer in plain words. You may pick an option or write your own.

## Counts

- Open questions: 25
- One-way doors (cannot be undone): 12
- Two-way doors (can change later): 13
- Answered, not yet carried into the book: 0

## Choices that cannot be undone (one-way doors)

### Part 1: chat

#### chat-thread

1. Delete on a conversation's row in the rail or on the History page asks once — "This will permanently delete this chat and its messages. This can't be undone." — and then deletes the conversation and its messages on the platform for good, as the enterprise chat does. Nothing keeps a copy and nothing can bring it back. Is that what a chat's delete should do in Legal Brain? (q.chat-history-delete-is-permanent)

   Options:
   - yes: a confirmed delete erases the conversation and its messages for good, as the enterprise chat does (recommended)
   - no: Delete archives the conversation, and only an admin can erase one for good
   - no: Delete hides the conversation with an undo for a short time, and erases it after that

   If you say nothing: we wait for your answer
   This decides: Delete chat erases the conversation and its messages for good (chat-thread.r.deleting-a-listed-chat-is-for-ever)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-history-delete-is-permanent | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 4: requests

#### legal-activity

2. Who may change a request's status, assign it, and mark it completed? The book says three things today. The screen rows for those controls list only lawyers and legal admins, but their only source is the app's code. This action's who_may lists the requester as well. And dec.2026-10-31.intake-people-are-platform-users lets any signed-in user change any field of any request until roles exist, which is what the server and the screens do now: a requester sees the status menu, the assignee picker and Mark as Completed on their own requests, and the server takes the change. No PM answer says who may do these three things. (q.legal-activity-update-field-who-may-change-status-assignee-done)

   Options:
   - only lawyers and legal admins: the controls are hidden from everyone else, as Delete already is, and once roles exist the server refuses anyone else too (recommended)
   - lawyers and legal admins, and the requester on their own request
   - any signed-in user, as today, until roles exist

   If you say nothing: any signed-in user, as today, until roles exist
   This decides: Any signed-in user may change a field, until roles exist; screen.intake-list.status-option; screen.intake-list.assignee-option; screen.intake-list.row-mark-completed; screen.request-page.assignee-option; screen.request-page.more-mark-completed; screen.request-page.status-option-cancelled (legal-activity.legal-intake-update-field.r.any-signed-in-user-may-change, screen.intake-list.status-option, screen.intake-list.assignee-option, screen.intake-list.row-mark-completed, screen.request-page.assignee-option, screen.request-page.more-mark-completed, screen.request-page.status-option-cancelled)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-update-field-who-may-change-status-assignee-done | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-comment

3. dec.2026-11-01.resolve-reopen-stays-ungated settled, from the PM's own answer, that resolve, reopen and the free-form status op stay open to anyone who can reach the request. Version 8 of `Legal Intake | Change Comment` — saved after that answer — now refuses all three to anyone who is not "legal" (a member whose role is admin or lawyer) or the thread's own author, and gives `create` and `reply` their own new gates too. The decision and the shipped code disagree. Does the decided answer stand, so the new gate on resolve/reopen/status is a code error to be reverted, or does the shipped gate reflect a later call the PM wants to keep, overriding dec.2026-11-01.resolve-reopen-stays-ungated? (q.legal-comment-resolve-reopen-gate-now-shipped)

   Options:
   - the decided answer stands: revert resolve/reopen/status to ungated, matching dec.2026-11-01.resolve-reopen-stays-ungated
   - keep the shipped gate: legal or the thread's own author may resolve, reopen or set status, and the decision is superseded (recommended, since it is already built and deployed)
   - keep the shipped gate for resolve/reopen/status, but revisit create's new "legal only" gate and reply's new mention/author/legal gate separately, since neither was asked about before
   - keep the shipped gate: legal or the thread's own author may resolve, reopen or set status, and the decision is superseded, since it is already built and deployed (recommended)

   If you say nothing: we wait for your answer
   This decides: legal-comment.conflict.resolve-reopen-untested-edit-delete-are
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-resolve-reopen-gate-now-shipped | <your name> | <yyyy-mm-dd> | <your answer> |`

4. The review screen now asks, before a note on a clause is written, whether it is Internal or For them, which is the product's position on commenting: a note is either your team's or the other side's. What the book has never said is what the second one DOES. It is a different reader from every audience settled so far — pm:answers.md:21 and the answer to q.legal-comment-internal-mark are both about the person who asked, an inside colleague, and between them they settle that a comment is legal's own unless somebody is mentioned in it. The other side is the counterparty, outside the company altogether, and nothing in the book has ever said a comment may reach them. The app can already put a real comment into a Word file, but only from the add-in and only because an apply mode asked for one, never because a note was marked for anybody. So the choice is on screen, means nothing yet, and is kept nowhere. What is a note marked For them? (q.legal-comment-what-for-them-does)

   Options:
   - a mark and nothing more - a field for it is added to the comment so the choice is kept at all, which nothing does today
   - it then tells your own team that this wording is meant for the other side, and nothing sends it anywhere, so writing into the Word file stays something the add-in does on an apply (recommended)
   - the note becomes a real comment in the next version sent out, which makes the mark an instruction and moves the drafting of what a counterparty reads into this box
   - drop the choice and keep every comment internal, as the store does today, so anything meant for the other side is written as a redline comment on an apply and nowhere else
   - a mark and nothing more - a field for it is added to the comment so the choice is kept at all, which nothing does today; it then tells your own team that this wording is meant for the other side, and nothing sends it anywhere, so writing into the Word file stays something the add-in does on an apply (recommended)

   If you say nothing: a mark and nothing more - a field for it is added to the comment so the choice is kept at all, which nothing does today; it then tells your own team that this wording is meant for the other side, and nothing sends it anywhere, so writing into the Word file stays something the add-in does on an apply
   This decides: legal-comment.conflict.nothing-marks-a-comment-internal, legal-comment.f.text
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-what-for-them-does | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-document

5. `Legal Document | Add` checks nothing about who is calling: anybody who can call it can add a document or a version to any request. The Documents tab shows its controls to legal, and the New Request dialog lets the person asking attach their paper. Who may add a document, or a new version, to a request? (q.legal-document-add-who-may)

   Options:
   - the people on the request — legal, the person who asked and the deal team — and nobody else (recommended)
   - legal only, plus the person who asked while they submit
   - anybody who may open the request

   If you say nothing: we wait for your answer
   This decides: legal-document.add.k.who-may
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-add-who-may | <your name> | <yyyy-mm-dd> | <your answer> |`

6. The server counts a member as legal by role alone (admin or lawyer) and never reads the member's status, so a lawyer who was invited and has not joined, or a member taken off, still gets every thread in a downloaded Word file. Should only a member whose status is member count as legal? (q.legal-document-download-invited-legal)

   Options:
   - only a member whose status is member counts as legal, and an invited or removed member reads like anyone else (recommended)
   - the role alone decides, whatever the status

   If you say nothing: we wait for your answer
   This decides: The copy holds every thread for legal, and only their own for anyone else (legal-document.download.r.the-copy-holds-only-threads-the-person-may-read)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-download-invited-legal | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 7: contracts

#### obj-lb-contract-review-clause

7. On the web Review screen, Track changes off would let a person change a clause's words with no suggestion card and no mark, so the other side would see the new words but not that they changed. Is an untracked edit allowed at all in a legal review? (q.obj-lb-contract-review-clause-untracked-edit-allowed)

   Options:
   - yes, but every untracked edit still writes a history row with the words before and after (recommended)
   - no, every edit is tracked, and the Track changes control is not offered on the web
   - yes, only for the people the PM names, once roles exist

   If you say nothing: we wait for your answer
   This decides: Track changes decides whether an edit is a suggestion or a direct change (obj-lb-contract-review-clause.edit-clause.r.track-changes-decides-what-an-edit-becomes)
   Who should answer: the PM team
   Answer line: `| q.obj-lb-contract-review-clause-untracked-edit-allowed | <your name> | <yyyy-mm-dd> | <your answer> |`

8. Where should the web Review screen save accepted, rejected and edited text while a review is in progress, and when a review is finished? The Word add-in never makes a version: it edits the open .docx through Word, and Word's own save is the only history; the backend keeps only the analysis. The web has no Word file, its text is one block of HTML on a document version, and no code splits it by clause yet. Whatever is picked, the Word add-in writes the same contract and review-clause rows, so a new field there changes its records too. (q.obj-lb-contract-review-clause-where-redline-work-is-saved)

   Options:
   - keep the working state on one record per review (each clause's current text, its open suggestions and its original), write one history row per accept, reject and edit, and on Finish review save a NEW document version with the reviewed text, as text only until the Doc API can make the .docx from it, never overwriting an earlier version (recommended)
   - overwrite the counterparty version's text in place as each change is decided, with no new version, the way the Word add-in leaves Word's file as the only copy
   - keep the working state in the browser only, and save nothing until Finish review makes a new version

   If you say nothing: we wait for your answer
   This decides: Redline work in progress is kept in one place; obj-lb-contract-review-clause.c.has-open-changes; obj-lb-contract-review-clause.history.redline-line; obj-lb-contract-review-clause.keep.with-the-contract; Accept makes one change part of the text; Reject drops one change from the text; Accept all takes every open change, clause by clause; Reject all drops every open change, clause by clause; An edit changes one clause's wording; Restore original puts the counterparty version back; Finish review saves the reviewed text as a new version (obj-lb-contract-review-clause.r.redline-work-is-kept-in-one-place, obj-lb-contract-review-clause.c.has-open-changes, obj-lb-contract-review-clause.history.redline-line, obj-lb-contract-review-clause.keep.with-the-contract, obj-lb-contract-review-clause.accept-suggestion.r.accept-takes-the-change, obj-lb-contract-review-clause.reject-suggestion.r.reject-drops-the-change, obj-lb-contract-review-clause.accept-all.r.accept-all-takes-every-open-change, obj-lb-contract-review-clause.reject-all.r.reject-all-drops-every-open-change, obj-lb-contract-review-clause.edit-clause.r.an-edit-changes-one-clause, obj-lb-contract-review-clause.restore-original.r.restore-puts-their-version-back, obj-lb-document-version.finish-review.r.finish-saves-a-new-version)
   Who should answer: the PM team
   Answer line: `| q.obj-lb-contract-review-clause-where-redline-work-is-saved | <your name> | <yyyy-mm-dd> | <your answer> |`

9. Who may accept, reject, edit and restore clauses on the web Review screen, and press Finish review? Today every review write needs a member row. Intake moved to "any signed-in user may act until roles exist" (dec.2026-10-31.intake-people-are-platform-users), but that decision left contracts and reviews on member rows. (q.obj-lb-contract-review-clause-who-may-redline)

   Options:
   - any signed-in user, as Intake does until roles exist (recommended)
   - only the lawyer the contract or its request is assigned to
   - only lawyers and legal admins, which needs roles first

   If you say nothing: we wait for your answer
   This decides: Who may accept, reject and edit (obj-lb-contract-review-clause.r.who-may-redline)
   Who should answer: the PM team
   Answer line: `| q.obj-lb-contract-review-clause-who-may-redline | <your name> | <yyyy-mm-dd> | <your answer> |`

#### obj-lb-document-version

10. While the Doc API is down, Finish review can save the reviewed text only as text. When the Doc API answers again, a .docx can be made from a saved version. Which version is the one sent out to the other side? (q.obj-lb-document-version-which-version-becomes-the-docx)

   Options:
   - the newest version Finish review saved, made into a .docx when someone asks for the file, and earlier versions are never sent unless picked by hand (recommended)
   - a person picks the version to send each time, from the version list
   - every version Finish review saved while the Doc API was down is turned into a .docx at once, and the newest is sent

   If you say nothing: we wait for your answer
   This decides: Once the Doc API answers, the .docx is made from a saved version (obj-lb-document-version.finish-review.r.the-docx-comes-from-a-saved-version)
   Who should answer: the PM team
   Answer line: `| q.obj-lb-document-version-which-version-becomes-the-docx | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 9: settings

#### legal-intake-settings

11. When the date a person asks for lands on a weekend or a holiday, it now moves back to the working day before it (dec.2026-11-01.a-needed-by-on-a-day-off-moves-back, decided by the developer). The same column holds a termination's notice deadline, so a notice deadline on a Sunday is now kept as the Friday before. Is that right for every kind of request, or should a legal deadline be kept as stated? (q.legal-intake-settings-notice-deadline-on-a-day-off)

   Options:
   - every needed-by date, notice deadlines included, moves back to the working day before (recommended)
   - a notice deadline is kept exactly as stated and only other needed-by dates move back
   - no date moves: every needed-by date is kept as stated, weekend or not

   If you say nothing: we wait for your answer
   This decides: A date the person asked for is resolved, kept in its own column, and floored by the rule's days; legal-request.f.needed-by (legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored, legal-request.f.needed-by)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-intake-settings-notice-deadline-on-a-day-off | <your name> | <yyyy-mm-dd> | <your answer> |`

12. A lawyer can set a request's due date by hand, and the source then reads manual. Running the routing rules again on purpose (again = true) recomputes the due date from the rule and the date the person asked for, so it can replace the lawyer's date and relabel its source as requester or rule. This was already so for a rule with working days before LB-94. Which should win when a request is routed again? (q.legal-intake-settings-re-route-and-a-hand-set-due)

   Options:
   - a due date set by hand stays, with its source, and routing again changes only the owner and the handling (recommended)
   - routing again recomputes the due date as today, and a person sets it by hand again afterwards if they want
   - routing again keeps the later of the hand-set date and the recomputed one, and the source names whichever won

   If you say nothing: we wait for your answer
   This decides: A date the person asked for is resolved, kept in its own column, and floored by the rule's days; legal-request.f.due-source (legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored, legal-request.f.due-source)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-intake-settings-re-route-and-a-hand-set-due | <your name> | <yyyy-mm-dd> | <your answer> |`

## Choices we can change later (two-way doors)

### Part 0: front

#### feat

13. How deep should Intake settings be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). What is worth knowing before answering: the settings row is read live by the Channels, Request details and Routing rules screens, and Channels and Request details each say in their own code that they offer no Save, because the one save that exists writes a column Intake never reads. So a feature written at any depth is mostly a record of settings a legal admin can see and cannot change. The two things that do write — the request-number counter the create run raises, and the one routing-rule toggle — belong to two different objects, only one of which is this part's. (q.settings-depth)

   Options:
   - small, covering what the settings row holds and the one save that exists
   - medium, adding why two screens offer no save and what the one save does not reach (recommended)
   - full, which would mean writing every one of the row's 22 columns as something a person can set, most of which nothing sets
   - out this run, leaving the thing page and its two action pages as the whole of part-9-settings until a run reaches it

   If you say nothing: small, covering what the settings row holds and the one save that exists, with the depth staying open
   This decides: feat.settings-intake
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.settings-depth | <your name> | <yyyy-mm-dd> | <your answer> |`

14. How deep should the web Review redline be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). Every action page is written today with all its cases named, but every behaviour waits on a PM question. (q.web-review-redline-depth)

   Options:
   - medium: the happy path, the refusals, two people at once and the history, with the rest answered as the questions close (recommended)
   - full for every action
   - small, the happy path only, until the Doc API answers

   If you say nothing: medium: the happy path, the refusals, two people at once and the history, with the rest answered as the questions close
   This decides: feat.web-review-redline
   Who should answer: the PM team
   Answer line: `| q.web-review-redline-depth | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 1: chat

#### canvas

15. A playbook opened from the Playbooks address or from a project page opens full screen and can never be put beside anything: no full-screen control is drawn on it, and the branch of the code that would have offered the conversation from that control cannot be reached, because nothing ever puts such a canvas out of full screen. Should a playbook that took the window over be able to sit beside something, and if so beside what? (q.canvas-a-list-canvas-can-never-leave-full-screen)

   Options:
   - it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted (recommended)
   - the full-screen control is drawn on it too, and pressing it puts the playbook beside the Playbooks list it was opened over, so the list and the playbook are read together
   - the control is drawn and pressing it does what the unreachable branch intended, which is to go to the playbook's conversation — the same thing Edit with Chat does, from a second control

   If you say nothing: it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted
   This decides: A playbook opened from a list has no way back to sitting beside anything; canvas.set-expanded.t.missing-on-a-list-canvas (canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen, canvas.set-expanded.t.missing-on-a-list-canvas)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.canvas-a-list-canvas-can-never-leave-full-screen | <your name> | <yyyy-mm-dd> | <your answer> |`

16. A bot turn's artifact card can name five kinds of thing — playbook, template, contract, doc and request — and the canvas takes two of them. A card for a template or a contract navigates to that thing's own page instead of opening beside the conversation, and that navigation closes whatever canvas was open, so reading a template the chat just pointed at costs both the canvas and the conversation. A card for a doc is declared and never produced. Should all five open in the canvas? (q.chat-three-card-kinds-leave-the-chat)

   Options:
   - all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation (recommended)
   - the two that open stay as they are, and the other three say where they are taking you before they go, so at least the loss is not a surprise
   - the three that leave keep the conversation open behind them, which means the route-change rule stops closing the canvas and some other test takes over
   - as today, and the book says plainly that the canvas follows the flow for two kinds out of five

   If you say nothing: all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation
   This decides: The canvas shows whatever the running flow is working on; A turn can card five kinds of thing; the canvas takes two of them; canvas.conflict.five-card-kinds-two-canvas-kinds; canvas.f.kind; kind.canvas.playbook; kind.canvas.request (canvas.r.the-canvas-follows-the-flow, canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card, canvas.conflict.five-card-kinds-two-canvas-kinds, canvas.f.kind, kind.canvas.playbook, kind.canvas.request)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-three-card-kinds-leave-the-chat | <your name> | <yyyy-mm-dd> | <your answer> |`

#### chat-thread

17. Since 2026-10-31 the rail's History lists only the person's conversations with the Clavia agent, as the enterprise chat's does. The conversations this app still keeps in the browser — one from Ask Clavia on a vault, a project's chats, a template's Create Draft — are no longer listed anywhere. A vault's comes back if the same question is asked again, a project's from the project page, but a template's draft conversation has no way back once it is left. Should History list them? (q.chat-history-leaves-out-the-chat-store)

   Options:
   - no: History lists only the agent's conversations, and each surface that still starts a conversation in the browser moves to the agent, so everything lands in one list (recommended)
   - yes: History lists the browser's conversations too, under the agent's, as it did before
   - no, and until those surfaces move, each one gets its own way back, as the vault's ask has

   If you say nothing: no, and until those surfaces move, each one gets its own way back, as the vault's ask has
   This decides: History is one list, of the person's conversations with the agent (chat-thread.r.history-lists-only-the-agents-conversations)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-history-leaves-out-the-chat-store | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 4: requests

#### legal-comment

18. A comment's `mentions` hold a `userId` beside a name, and nothing says which table the id belongs to. The object declares no foreign key on it, an entry is kept when either half is filled, and the first entry becomes the thread's assignee — which is stored against the platform's own `USER` table. So one field feeds another whose target is declared, while declaring none itself. What does a mention's id name? (q.legal-comment-mentions-userid-target-is-the-developers-call)

   Options:
   - the platform's own user id, the same table the assignee is declared against, which is what feeding the assignee from it implies (recommended)
   - the `OBJ_lb_member` row of the person, with the assignee then needing a translation it does not have today
   - whatever the caller passed, with no target promised and no check

   If you say nothing: the platform's own user id, the same table the assignee is declared against, which is what feeding the assignee from it implies
   This decides: legal-comment.l.mentions, legal-comment.f.mentions
   Who should answer: whoever next touches this code — not the PM's, under pm:answers.md:128
   Answer line: `| q.legal-comment-mentions-userid-target-is-the-developers-call | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-document

19. A new version reads the document's version list, adds one and writes the whole list back. Two people putting a version on one document at the same moment can each write a list that leaves out the other's. What should happen? (q.legal-document-add-same-time)

   Options:
   - the second run reads the list again just before it writes and adds its one version there (recommended)
   - the second run is refused and told the document changed
   - nothing: the last write wins

   If you say nothing: the second run reads the list again just before it writes and adds its one version there
   This decides: legal-document.add.k.same-time
   Who should answer: the developers who own the Legal Document automations (LB-68)
   Answer line: `| q.legal-document-add-same-time | <your name> | <yyyy-mm-dd> | <your answer> |`

20. While a document is open in Word, Word's text and comments come back into Clavia on their own (every 5 minutes, once the file has been idle 10). Should the request page re-read the documents and comments by itself while that is so, so they show without a reload, and how often? (q.legal-document-open-in-editor-re-read-while-open)

   Options:
   - yes: when the window gets focus again, and once a minute, as the SharePoint hand-off of 1 Nov 2026 asks (recommended)
   - yes: only when the window gets focus again
   - no: the person reloads the page

   If you say nothing: yes: when the window gets focus again, and once a minute, as the SharePoint hand-off of 1 Nov 2026 asks
   This decides: legal-document.open-in-editor.k.changed-while-open
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-open-in-editor-re-read-while-open | <your name> | <yyyy-mm-dd> | <your answer> |`

21. A document carries the id of the envelope it went out in. The signing automation keeps the envelopes as a list on the request, not as a record of their own, so the id points at an item inside another record's JSON. What should it point at? (q.legal-document-signing-envelope-is-the-developers-call)

   Options:
   - an item in the request's own envelope list, which is what it points at today, so the pair is data and not a link into a record
   - a record of its own for an envelope, so several documents in one envelope share a row and the signers hang off it (recommended)
   - the signing provider's own envelope handle only, so the pair is an outside handle and not a link into this app

   If you say nothing: an item in the request's own envelope list, which is what it points at today, so the pair is data and not a link into a record
   This decides: legal-document.l.signing-envelope, legal-document.f.signing, legal-document.s.out-for-signature
   Who should answer: whoever next touches this code — not the PM's, under pm:answers.md:131
   Answer line: `| q.legal-document-signing-envelope-is-the-developers-call | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 7: contracts

#### obj-lb-contract-review-clause

22. Two people have the same contract open in Review. One accepts a suggestion on a clause; the other, whose screen is not yet reloaded, rejects the same suggestion or edits the same clause. What should happen? (q.obj-lb-contract-review-clause-two-people-same-clause)

   Options:
   - the second write is refused because the clause changed since it was loaded, and the screen reloads that clause, as dec.2026-10-29.a-stale-write-is-refused does elsewhere (recommended)
   - the last write wins
   - the first person to open a clause's editor holds it until they save or cancel

   If you say nothing: the second write is refused because the clause changed since it was loaded, and the screen reloads that clause, as dec.2026-10-29.a-stale-write-is-refused does elsewhere
   This decides: Two people deciding one clause at once (obj-lb-contract-review-clause.r.a-stale-redline-is-refused)
   Who should answer: the PM team
   Answer line: `| q.obj-lb-contract-review-clause-two-people-same-clause | <your name> | <yyyy-mm-dd> | <your answer> |`

23. What does Restore original cover, and what does it do to the history? It puts the counterparty version's words back and opens their suggestions again. (q.obj-lb-contract-review-clause-what-restore-original-undoes)

   Options:
   - one clause at a time, from that clause's own control, and it writes one more history row and deletes none (recommended)
   - the whole contract at once, and it writes one history row and deletes none
   - the whole contract at once, and it clears the redline history too

   If you say nothing: one clause at a time, from that clause's own control, and it writes one more history row and deletes none
   This decides: Restore original puts the counterparty version back (obj-lb-contract-review-clause.restore-original.r.restore-puts-their-version-back)
   Who should answer: the PM team
   Answer line: `| q.obj-lb-contract-review-clause-what-restore-original-undoes | <your name> | <yyyy-mm-dd> | <your answer> |`

#### obj-lb-document-version

24. Today's Review has Complete review, which refuses while any clause is ungraded and writes a first-pass summary, and saves no text. The redline adds Finish review, which saves the reviewed text as a new version. Are they one button or two, and may Finish review run while suggestions are still open? (q.obj-lb-document-version-finish-and-complete-review)

   Options:
   - two buttons: Complete review stays for grading, Finish review saves the text, and Finish review refuses while any suggestion is open (recommended)
   - one button: Finish review does both and refuses while any clause is ungraded or any suggestion is open
   - two buttons, and Finish review saves with open suggestions still marked in the text

   If you say nothing: two buttons: Complete review stays for grading, Finish review saves the text, and Finish review refuses while any suggestion is open
   This decides: Finishing with open suggestions (obj-lb-document-version.finish-review.r.open-changes-are-asked-about)
   Who should answer: the PM team
   Answer line: `| q.obj-lb-document-version-finish-and-complete-review | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 9: settings

#### legal-intake-settings

25. The settings row declares a Split asks switch. The PM settled on 2026-10-29, under dec.2026-10-27.pm-is-the-reference, that three asks in one message go into one request and that splitting is not something the product does, so the switch has nothing to turn on. This is not reopening that: it asks only what happens to the column. (q.legal-intake-settings-split-switch)

   Options:
   - the column comes off the row, so nothing in the store suggests splitting is a thing a workspace can ask for (recommended)
   - the column stays and is documented as never read, so a workspace upgrading from the reference product does not lose a value it had set
   - the column stays and is read, which would reopen a settled answer and is named here only so the option is not hidden

   If you say nothing: the column stays and is documented as never read, so a workspace upgrading from the reference product does not lose a value it had set
   This decides: legal-intake-settings.conflict.the-split-switch-was-decided-away, legal-intake-settings.f.split
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-intake-settings-split-switch | <your name> | <yyyy-mm-dd> | <your answer> |`

## Answered, not yet carried into the book

None.
