# Questions for the product team

The agent wrote the book and every question in it. Please confirm or correct each choice.
This file is made by pm_questions.py. Do not edit it; it is rewritten on each run.

## How to answer

1. Copy the answer line of a question into answers.md.
2. Put your name and the date (yyyy-mm-dd) in it.
3. Write your answer in plain words. You may pick an option or write your own.

## Counts

- Open questions: 40
- One-way doors (cannot be undone): 6
- Two-way doors (can change later): 34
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

2. `Legal Intake | Change Deal Team` checks nothing about who is calling: unlike Update Field and Add Note, it has no member or role test, so anybody who can call it can add or remove anybody on any request. Who may change a request's deal team? (q.legal-activity-change-deal-team-who-may)

   Options:
   - legal, and the person the request is assigned to, and nobody else (recommended)
   - legal and the person who asked
   - anybody who may post on the request

   If you say nothing: we wait for your answer
   This decides: legal-activity.legal-intake-change-deal-team.k.who-may
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-change-deal-team-who-may | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-document

3. `Legal Document | Add` checks nothing about who is calling: anybody who can call it can add a document or a version to any request. The Documents tab shows its controls to legal, and the New Request dialog lets the person asking attach their paper. Who may add a document, or a new version, to a request? (q.legal-document-add-who-may)

   Options:
   - the people on the request — legal, the person who asked and the deal team — and nobody else (recommended)
   - legal only, plus the person who asked while they submit
   - anybody who may open the request

   If you say nothing: we wait for your answer
   This decides: legal-document.add.k.who-may
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-add-who-may | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-request

4. `Legal Intake | Update Draft` tests nobody: whoever is signed in to the chat becomes the person who asked, and any call that names a draft can change it. The two runs beside it, `Legal Intake | Update Field` and `Legal Intake | Add Note`, both resolve the acting member and refuse a stranger; this one does not, and legal-request.legal-intake-update-draft.r.nobody-is-asked-who-is-calling is the record of that. Who may change a draft request? (q.legal-request-update-draft-who-may)

   Options:
   - only the person who started the chat, through the assistant (recommended)
   - anybody in legal as well
   - anybody signed in, as today

   If you say nothing: we wait for your answer
   This decides: legal-request.legal-intake-update-draft.k.who-may
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-update-draft-who-may | <your name> | <yyyy-mm-dd> | <your answer> |`

5. Whatever the answer on who may read, the app cannot enforce it today. Every screen reads through one data source that takes the object's name and the whole filter from the browser, so any signed-in person can send it by hand and read any object, and the same is true of the general create, update and delete data sources. Moving the screens onto reads that go through a gated automation does not close this by itself, because the general data source would still answer. Closing it needs the platform to refuse a direct read of `legal_request`, `legal_activity` and `legal_document` to people outside legal, which is a change to the tenant's roles (object permissions), and then the screens read through gated automations that run on legal's behalf. Which should it be? (q.legal-request-where-the-read-boundary-sits)

   Options:
   - take direct read and write of the legal objects away from every role but legal's through object permissions, and move the Intake list, the request page and the requester view onto gated read automations that apply the answer to q.legal-request-who-may-read (recommended)
   - keep the general data source open and move the screens onto gated automations only, accepting that a hand-made call still reads everything
   - keep things as they are and treat the browser's filters as enough

   If you say nothing: we wait for your answer
   This decides: Reading a request, its thread or its documents asks who is reading, at the server (legal-request.r.a-read-asks-who-is-reading)
   Who should answer: the PM, Apoorva Ankit, with whoever owns the tenant's roles
   Answer line: `| q.legal-request-where-the-read-boundary-sits | <your name> | <yyyy-mm-dd> | <your answer> |`

6. Nobody has decided who may read a request. The PM has said who may post on one (pm:answers.md:30, the person who asked, the person it is assigned to, the deal team and legal) and that a stakeholder reads only the rows marked for the requester's side (pm:answers.md:21), and dec.2026-10-29.only-people-on-the-request-may-post says in so many words that who may read is not settled there. Today anybody signed in can read every request, every internal note and every document. Who may read a request, its thread and its documents? (q.legal-request-who-may-read)

   Options:
   - legal (a lawyer or a legal admin on the member list) reads every request with its whole thread and every document
   - the person who asked and the deal team read only their own requests, and only the rows and documents marked for the requester's side
   - anybody else, and anybody with no member row, reads nothing and is not told whether the request exists (recommended)
   - the same, and the person it is assigned to reads the whole of that one request even when they are not legal
   - anybody signed in reads everything, which is what the code does today
   - legal only, and the requester view is closed to everybody else
   - legal (a lawyer or a legal admin on the member list) reads every request with its whole thread and every document; the person who asked and the deal team read only their own requests, and only the rows and documents marked for the requester's side; anybody else, and anybody with no member row, reads nothing and is not told whether the request exists (recommended)

   If you say nothing: we wait for your answer
   This decides: Reading a request, its thread or its documents asks who is reading, at the server (legal-request.r.a-read-asks-who-is-reading)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-who-may-read | <your name> | <yyyy-mm-dd> | <your answer> |`

## Choices we can change later (two-way doors)

### Part 0: front

#### feat

7. How deep should Intake settings be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). What is worth knowing before answering: the settings row is read live by the Channels, Request details and Routing rules screens, and Channels and Request details each say in their own code that they offer no Save, because the one save that exists writes a column Intake never reads. So a feature written at any depth is mostly a record of settings a legal admin can see and cannot change. The two things that do write — the request-number counter the create run raises, and the one routing-rule toggle — belong to two different objects, only one of which is this part's. (q.settings-depth)

   Options:
   - small, covering what the settings row holds and the one save that exists
   - medium, adding why two screens offer no save and what the one save does not reach (recommended)
   - full, which would mean writing every one of the row's 22 columns as something a person can set, most of which nothing sets
   - out this run, leaving the thing page and its two action pages as the whole of part-9-settings until a run reaches it

   If you say nothing: small, covering what the settings row holds and the one save that exists, with the depth staying open
   This decides: feat.settings-intake
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.settings-depth | <your name> | <yyyy-mm-dd> | <your answer> |`

8. How deep should the template library be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). One fact decides most of the answer: nothing anywhere in this app writes a template. The stored object has nine columns and three readers, and the Templates screens a person actually uses keep their own list inside the browser and never touch it, so there is no write to describe and no refusal to describe either. Who owns the library is a separate and prior matter, q.legal-template-who-writes-one on the Template page, which the PM deferred on 2026-10-30 to the Templates chapter itself; whatever that chapter settles will change what this part has to cover. This question is only how much to write in the meantime. (q.templates-depth)

   Options:
   - small, covering the stored template and the three automations that read it, and come back once the Templates chapter has settled who owns the library (recommended)
   - medium, adding what each reader refuses and how a template reaches a draft
   - full, which would mean writing the library the screens imply rather than the one the store holds
   - out this run, leaving the thing page as the whole of part-3-templates until a run reaches it

   If you say nothing: small, covering the stored template and the three automations that read it, and come back once the Templates chapter has settled who owns the library, with the depth staying open
   This decides: feat.templates-library
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.templates-depth | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 1: chat

#### canvas

9. A playbook opened from the Playbooks address or from a project page opens full screen and can never be put beside anything: no full-screen control is drawn on it, and the branch of the code that would have offered the conversation from that control cannot be reached, because nothing ever puts such a canvas out of full screen. Should a playbook that took the window over be able to sit beside something, and if so beside what? (q.canvas-a-list-canvas-can-never-leave-full-screen)

   Options:
   - it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted (recommended)
   - the full-screen control is drawn on it too, and pressing it puts the playbook beside the Playbooks list it was opened over, so the list and the playbook are read together
   - the control is drawn and pressing it does what the unreachable branch intended, which is to go to the playbook's conversation — the same thing Edit with Chat does, from a second control

   If you say nothing: it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted
   This decides: A playbook opened from a list has no way back to sitting beside anything; canvas.set-expanded.t.missing-on-a-list-canvas (canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen, canvas.set-expanded.t.missing-on-a-list-canvas)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.canvas-a-list-canvas-can-never-leave-full-screen | <your name> | <yyyy-mm-dd> | <your answer> |`

10. A bot turn's artifact card can name five kinds of thing — playbook, template, contract, doc and request — and the canvas takes two of them. A card for a template or a contract navigates to that thing's own page instead of opening beside the conversation, and that navigation closes whatever canvas was open, so reading a template the chat just pointed at costs both the canvas and the conversation. A card for a doc is declared and never produced. Should all five open in the canvas? (q.chat-three-card-kinds-leave-the-chat)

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

11. Since 2026-10-31 the rail's History lists only the person's conversations with the Clavia agent, as the enterprise chat's does. The conversations this app still keeps in the browser — one from Ask Clavia on a vault, a project's chats, a template's Create Draft — are no longer listed anywhere. A vault's comes back if the same question is asked again, a project's from the project page, but a template's draft conversation has no way back once it is left. Should History list them? (q.chat-history-leaves-out-the-chat-store)

   Options:
   - no: History lists only the agent's conversations, and each surface that still starts a conversation in the browser moves to the agent, so everything lands in one list (recommended)
   - yes: History lists the browser's conversations too, under the agent's, as it did before
   - no, and until those surfaces move, each one gets its own way back, as the vault's ask has

   If you say nothing: no, and until those surfaces move, each one gets its own way back, as the vault's ask has
   This decides: History is one list, of the person's conversations with the agent (chat-thread.r.history-lists-only-the-agents-conversations)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-history-leaves-out-the-chat-store | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 3: templates

#### legal-template

12. A template says which request type it is for, and the code that picks a standard template for a request type ignores it and uses a map of types to template keys written into the automation. Which should decide? (q.legal-template-request-type-picks-nothing)

   Options:
   - the column decides: the pick reads the live templates for the request's type and the map in the automation goes, so adding a template is enough to have it offered (recommended)
   - the map decides and the column comes off the template, so what is offered for a type is set in one place and a template carries no claim about it
   - the column decides and the map stays as the tie-break, for a type with more than one live template

   If you say nothing: the map decides, which is what happens today, and the column stays unread
   This decides: legal-template.conflict.request-type-is-not-what-picks-one, legal-template.f.request-type, legal-template.f.kind
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-template-request-type-picks-nothing | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 4: requests

#### legal-activity

13. The run reads the deal team, adds or takes off one entry, and writes the whole list back. Two people changing one deal team at the same moment can each write a list that leaves out the other's change. What should happen? (q.legal-activity-change-deal-team-same-time)

   Options:
   - the second run reads the list again just before it writes and adds or removes its one entry there (recommended)
   - the second run is refused and told the deal team changed
   - nothing: the last write wins

   If you say nothing: the second run reads the list again just before it writes and adds or removes its one entry there
   This decides: legal-activity.legal-intake-change-deal-team.k.same-time
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-activity-change-deal-team-same-time | <your name> | <yyyy-mm-dd> | <your answer> |`

14. The PM chose that a deal-team entry carries the part the person plays (pm:answers.md:9 "carrying the part they play"). Since PR (q.legal-activity-change-deal-team-title-from-the-member-row)

   Options:
   - copy the member's title and side, and let the adder change them on the row afterwards (recommended)
   - the member's title is enough, as the screen does today
   - ask for the part on this deal before adding, as the screen did before

   If you say nothing: copy the member's title and side, and let the adder change them on the row afterwards
   This decides: A deal-team member is an entry on the request with the part they play (legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-change-deal-team-title-from-the-member-row | <your name> | <yyyy-mm-dd> | <your answer> |`

15. `msg.subject` and `msg.body` are declared on the object and read by the screen, and no saved automation writes either. The words of a reply or a note go into `what` instead. Should the field be filled or dropped? (q.legal-activity-msg-writer)

   Options:
   - drop it: the words live in `what` and one home for the message is enough (recommended)
   - fill it: a reply or a note writes its subject and body here and `what` goes back to being the composed sentence only, which is what the field was declared for
   - keep it unwritten for messages that arrive from a channel with a real subject line, and say on the record that nothing in the app fills it yet

   If you say nothing: drop it: the words live in `what` and one home for the message is enough
   This decides: legal-activity.conflict.msg-is-read-but-nothing-writes-it, legal-activity.f.msg
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-msg-writer | <your name> | <yyyy-mm-dd> | <your answer> |`

16. A line may carry `ref.docId` with a version number beside it. The object declares no foreign key on it and the reader could not resolve it. `Legal Intake | Change Comment` fills it from the `legal_document` row it has just read, which is evidence but not a promise; `Legal Intake | Add Note` fills it from whatever the caller passes, unchecked. What does it name? (q.legal-activity-ref-docid-target)

   Options:
   - a `legal_document` row, which is what Change Comment puts there (recommended)
   - a version of a document rather than the document itself, with `v` naming the version inside it
   - anything the caller passes, with no target promised

   If you say nothing: a `legal_document` row, which is what Change Comment puts there
   This decides: legal-activity.l.document, legal-activity.f.ref
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-ref-docid-target | <your name> | <yyyy-mm-dd> | <your answer> |`

17. `Legal Intake | Update Field` writes the request's columns and then the thread lines, as two writes. If the lines fail after the columns are written, the change stands with nothing on the thread saying who made it or when, and a thread line is written once so it cannot be put right afterwards. What should happen? (q.legal-activity-update-field-half-done)

   Options:
   - the field change stands and the line is written again until it lands, so the thread catches up (recommended)
   - the field change is undone and the person is told the change failed
   - nothing: a change with no line is accepted

   If you say nothing: the field change stands and the line is written again until it lands, so the thread catches up
   This decides: The change and its line are two separate writes, in that order (legal-activity.legal-intake-update-field.r.the-change-and-its-line-are-two-steps)
   Who should answer: the agent team that owns the Legal Intake automations (LB-68), with the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-update-field-half-done | <your name> | <yyyy-mm-dd> | <your answer> |`

18. Eighteen of the twenty fields this run accepts write a line on the request's thread; the main document and the obligations write none, so both can be changed with nothing anywhere recording that they were. The thread is the whole of a request's history. Should those two write a line as well? (q.legal-activity-update-field-silent-changes)

   Options:
   - both write a line, so every change a request undergoes is on its thread and the history has no holes in it (recommended)
   - neither writes a line, and the book says plainly that these two columns have no history, because the obligations keep their own history on the Obligations page and the main document is a pointer rather than a fact about the work
   - the main document writes a line and the obligations do not, because a change of main document is a change a reader of the thread would want to see and an obligations list is its own record

   If you say nothing: both write a line, so every change a request undergoes is on its thread and the history has no holes in it
   This decides: Most changes write their own line, and two write none; legal-request.f.main-document-id; legal-request.f.obligations (legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line, legal-request.f.main-document-id, legal-request.f.obligations)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-update-field-silent-changes | <your name> | <yyyy-mm-dd> | <your answer> |`

19. The ladder a request walks is worked out from the kind of work and the paper when the request is made, and then stored. This run can change both of those and cannot change the ladder, so a question that turns out to be a contract review keeps the three rungs of a question for the rest of its life. What should happen to the ladder when the kind of work or the paper changes? (q.legal-activity-update-field-type-change-and-the-ladder)

   Options:
   - the ladder is worked out again from the new pair and the rung is moved to the nearest one it has, so the request's path always matches what it actually is
   - the ladder is worked out again only while the request is still on its first rung, and after that it is frozen, so nobody's view of a request in flight changes under them (recommended)
   - the ladder stays as it is and the book says so, because the path a request was put on is part of its history and a new path is a new request

   If you say nothing: the ladder is worked out again only while the request is still on its first rung, and after that it is frozen, so nobody's view of a request in flight changes under them
   This decides: Changing the kind of work later leaves the request on the ladder it started on; legal-request.f.pipe; legal-request.f.type; legal-request.f.paper (legal-activity.legal-intake-update-field.r.a-type-change-leaves-the-request-on-the-old-ladder, legal-request.f.pipe, legal-request.f.type, legal-request.f.paper)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-update-field-type-change-and-the-ladder | <your name> | <yyyy-mm-dd> | <your answer> |`

20. Every activity line carries `who.userId`, and nothing on the record says which table that id belongs to. The object declares no foreign key on it, the reader could not resolve it, and the automations take it straight from the platform's signed-in user. What does it name, and must a stored one resolve? (q.legal-activity-who-userid-target)

   Options:
   - the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it (recommended)
   - the `OBJ_lb_member` row of the person, so a line can be joined back to the legal team's own record
   - whatever the caller passed, with no target promised and no check

   If you say nothing: the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it
   This decides: legal-activity.l.who, legal-activity.f.who
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-who-userid-target | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-comment

21. The stored name `assignee` holds a platform user id on `legal_comment`, a platform user id on `legal_request` that the book marks personal and leaves a question against, and a member row of `OBJ_lb_member` on the superseded `OBJ_lb_request`. Which record stands behind it, and is a user id a personal value? (q.legal-comment-assignee-target)

   Options:
   - the platform's own user, on every object that uses the name, and a bare user id is not a personal value on its own (recommended)
   - the platform's own user, and a user id counts as a personal value, so every object marks it so and an erase has to reach it
   - the legal team's own member row, with the platform id translated to it on write, so the book has one record for a person

   If you say nothing: the platform's own user, on every object that uses the name, and a bare user id is not a personal value on its own
   This decides: legal-comment.conflict.assignee-means-three-things, legal-comment.f.assignee, legal-comment.l.assignee
   Who should answer: the PM, Apoorva Ankit, with whoever owns the stored objects
   Answer line: `| q.legal-comment-assignee-target | <your name> | <yyyy-mm-dd> | <your answer> |`

22. Every comment carries `author.userId`, and nothing on the record says which table that id belongs to. The object declares no foreign key on it and the automation takes it straight from the platform's signed-in user. What does it name, and must a stored one resolve? (q.legal-comment-author-userid-target)

   Options:
   - the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it (recommended)
   - the `OBJ_lb_member` row of the person, so a comment can be joined back to the legal team's own record
   - whatever the caller passed, with no target promised and no check

   If you say nothing: the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it
   This decides: legal-comment.l.author, legal-comment.f.author
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-author-userid-target | <your name> | <yyyy-mm-dd> | <your answer> |`

23. The backend has a full comment store and one automation with eight operations on it, and nothing in the app calls or reads any of it. Comments ride on documents, which came back into scope on 2026-10-30 under dec.2026-10-30.intake-documents-back-in without anything being said about comments. Is a comment in or out, now that the store and the operations exist and a mention is meant to let a requester read one? (q.legal-comment-has-no-caller)

   Options:
   - out, and the book records the store as built and unreached, so nobody takes its existence for a feature (recommended)
   - in, at small depth: the screens are built against the automation that already exists, and this page's rules become the specification for them
   - in, and the store is redesigned first, because what exists guards four of its eight operations and none of them against the request

   If you say nothing: out, and the book records the store as built and unreached, so nobody takes its existence for a feature
   This decides: legal-comment.conflict.no-screen-reaches-it, legal-comment.s.open
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-has-no-caller | <your name> | <yyyy-mm-dd> | <your answer> |`

24. A comment's `mentions` hold a `userId` beside a name, and nothing says which table the id belongs to. The object declares no foreign key on it, an entry is kept when either half is filled, and the first entry becomes the thread's assignee — which is stored against the platform's own `USER` table. So one field feeds another whose target is declared, while declaring none itself. What does a mention's id name? (q.legal-comment-mentions-userid-target)

   Options:
   - the platform's own user id, the same table the assignee is declared against, which is what feeding the assignee from it implies (recommended)
   - the `OBJ_lb_member` row of the person, with the assignee then needing a translation it does not have today
   - whatever the caller passed, with no target promised and no check

   If you say nothing: the platform's own user id, the same table the assignee is declared against, which is what feeding the assignee from it implies
   This decides: legal-comment.l.mentions, legal-comment.f.mentions
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-mentions-userid-target | <your name> | <yyyy-mm-dd> | <your answer> |`

25. Every reply inside a comment thread carries its own `author.userId`, in the same four-key person shape as the thread's author, and the object declares no foreign key on it. The authority test for editing a reply compares it with the signed-in user's id. What does it name? (q.legal-comment-reply-author-userid-target)

   Options:
   - the platform's own user id, which is what the authority test compares it with (recommended)
   - the `OBJ_lb_member` row of the person, with the authority test then comparing two different kinds of id
   - whatever the caller passed, with no target promised and no check

   If you say nothing: the platform's own user id, which is what the authority test compares it with
   This decides: legal-comment.l.reply-author, legal-comment.f.replies
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-reply-author-userid-target | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-document

26. A new version reads the document's version list, adds one and writes the whole list back. Two people putting a version on one document at the same moment can each write a list that leaves out the other's. What should happen? (q.legal-document-add-same-time)

   Options:
   - the second run reads the list again just before it writes and adds its one version there (recommended)
   - the second run is refused and told the document changed
   - nothing: the last write wins

   If you say nothing: the second run reads the list again just before it writes and adds its one version there
   This decides: legal-document.add.k.same-time
   Who should answer: the developers who own the Legal Document automations (LB-68)
   Answer line: `| q.legal-document-add-same-time | <your name> | <yyyy-mm-dd> | <your answer> |`

27. The Last edited map on a document holds a platform user id and a name. Nothing writes it and nothing reads it, so the code does not show what record the id points at. What should it point at, and should it be written at all? (q.legal-document-last-edited-by)

   Options:
   - the platform user, as the id already suggests, written by the save-version automation whenever a person saves one
   - the legal team member record, so a document's last editor reads the same way as a request's assignee
   - nothing: the column comes out, because the newest version already carries who made it and when (recommended)

   If you say nothing: nothing: the column comes out, because the newest version already carries who made it and when
   This decides: legal-document.l.last-edited-by, legal-document.f.last-edited
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-last-edited-by | <your name> | <yyyy-mm-dd> | <your answer> |`

28. A document carries the id of the envelope it went out in. The signing automation keeps the envelopes as a list on the request, not as a record of their own, so the id points at an item inside another record's JSON. What should it point at? (q.legal-document-signing-envelope)

   Options:
   - an item in the request's own envelope list, which is what it points at today, so the pair is data and not a link into a record
   - a record of its own for an envelope, so several documents in one envelope share a row and the signers hang off it (recommended)
   - the signing provider's own envelope handle only, so the pair is an outside handle and not a link into this app

   If you say nothing: an item in the request's own envelope list, which is what it points at today, so the pair is data and not a link into a record
   This decides: legal-document.l.signing-envelope, legal-document.f.signing, legal-document.s.out-for-signature
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-signing-envelope | <your name> | <yyyy-mm-dd> | <your answer> |`

29. A document's `source` column holds whose paper it is, as one of ours, theirs or clavia, and it is free text. A request's `source` column holds which channel the ask arrived on, and it is a pick list. One stored name, two unrelated meanings, on two records a reader reads side by side. Should the document's column be renamed, and should it become a closed list? (q.legal-document-source-means-two-things)

   Options:
   - rename it to whose and declare the three values as a closed list, so the name says what it holds and a fourth word cannot be stored (recommended)
   - rename it to whose and leave it free text, because a comparison may yet want a fourth word
   - leave the name alone and write the clash down, because renaming a stored column costs more than the confusion does

   If you say nothing: leave the name alone and write the clash down, because renaming a stored column costs more than the confusion does
   This decides: legal-document.conflict.source-means-two-things, legal-document.f.source
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-source-means-two-things | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-request

30. The deal facts and the other side's contact each carry a CRM key. Does this app keep a record either of them could point at, or are they outside handles kept so a reader can open the row in the CRM? (q.legal-request-crm-id-target)

   Options:
   - outside handles only, so each is data and not a link into this app (recommended)
   - a stored record of the deal and of the contact, which the older layer kept, so each is a link into this app
   - outside handles for now, with a question for the Contracts part when a deal record is written

   If you say nothing: outside handles only, so each is data and not a link into this app
   This decides: legal-request.l.deal-crm, legal-request.l.contact-crm
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-crm-id-target | <your name> | <yyyy-mm-dd> | <your answer> |`

31. The deal facts embedded on a request carry an owner's user key beside the deal's CRM key. Whose system is that owner key from — the platform's users, like the three keys on the request itself, or the CRM the deal came from, like the key next to it? (q.legal-request-deal-owner-target)

   Options:
   - the CRM's own user, so the pair of keys belongs together and neither is a link into this app (recommended)
   - the platform's user, so it is the same kind of key as the submitter and the owner of the request
   - nothing stored yet: no code writes it, and the column is to come out rather than be answered for

   If you say nothing: the CRM's own user, so the pair of keys belongs together and neither is a link into this app
   This decides: legal-request.l.deal-owner
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-deal-owner-target | <your name> | <yyyy-mm-dd> | <your answer> |`

32. A request's thread, its documents and its comments live in different objects, and the platform has no transaction across them. So a delete that fails part way cannot be rolled back: some rows are gone for good and the rest are not. The code answers this as safely as it can — guards before any write, children before the parent, the truth taken by re-counting, the request row kept if anything remains so nothing is orphaned, and a refusal naming what has already been destroyed. But the half-deleted state is real and a person can be left holding it. Is that acceptable for an action this page calls permanent? (q.legal-request-delete-is-not-atomic)

   Options:
   - accept it, because the mitigation keeps the request row and reports honestly, and a retry finishes the job (recommended)
   - make the delete reversible for a short window by writing the rows aside before removing them, so a part-way failure can be undone, which reopens dec.2026-10-28.delete-is-a-hard-delete
   - refuse the delete up front when a request has more rows than one run can take, so the failure cannot arise, at the cost of some requests never being deletable from the app

   If you say nothing: accept it, because the mitigation keeps the request row and reports honestly, and a retry finishes the job
   This decides: Deleting a request takes its whole thread; A deleted request's documents and comments go with it, and a contract opened from it blocks the delete (legal-request.delete.r.takes-the-thread, legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract)
   Who should answer: the PM, Apoorva Ankit, with whoever owns records in legal
   Answer line: `| q.legal-request-delete-is-not-atomic | <your name> | <yyyy-mm-dd> | <your answer> |`

33. The due source column describes four values in its own description — a rule, a type's default, a person by hand, and the agent — and declares no list, so nothing checks what is written. The answered intent is that the source records the requester whenever they asked for a date, even when the matched rule's floor overrode it, and there is no requester among the four. Nothing writes the column today. Which values does it hold, and are they a declared list? (q.legal-request-due-source-values)

   Options:
   - the four in the description plus a requester, declared as a pick list so nothing else can be written (recommended)
   - the four in the description only, with the requester's own date kept in a column of its own instead, which is where the answered intent already puts it
   - leave it a plain string and let each writer choose its own word, which means no screen can ever rely on the value

   If you say nothing: the four in the description only, with the requester's own date kept in a column of its own instead, which is where the answered intent already puts it
   This decides: legal-request.conflict.due-source-values, legal-request.f.due-source
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-due-source-values | <your name> | <yyyy-mm-dd> | <your answer> |`

34. Three keys on a request name a person by their platform user id: the submitter inside the submitter map, each deal-team entry, and the owner. The owner's column declares a foreign key to the platform's own USER reference and declares it unenforced; the other two declare nothing at all. What is on the other end of these keys, as far as this book is concerned? (q.legal-request-platform-user-target)

   Options:
   - the platform's own user record, which this app does not store and this book does not page, so each row is data with an outside handle and not a link into this app (recommended)
   - the legal team's member record, which Settings keeps, so each row is a link into this app and a member going should be answered for
   - both, with the platform key kept beside a member row the adapter matches it to

   If you say nothing: the platform's own user record, which this app does not store and this book does not page, so each row is data with an outside handle and not a link into this app
   This decides: legal-request.l.submitter, legal-request.l.deal-team-member, legal-request.l.assignee, legal-request.l.followers
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-platform-user-target | <your name> | <yyyy-mm-dd> | <your answer> |`

35. A request has a Resolved by column. It is declared with a title and nothing else, no automation writes or reads it, and the frontend does not carry it, so what it is for could not be read off any file. What does it hold? (q.legal-request-resolved-by-meaning)

   Options:
   - who finished the ask, as a person, which makes it personal and a second copy of a name on the row
   - how the ask was finished, as a word like Clavia or a lawyer, which the handling column already holds in another form
   - nothing: it is left over, and it comes out (recommended)

   If you say nothing: nothing: it is left over, and it comes out
   This decides: legal-request.f.resolved-by
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-resolved-by-meaning | <your name> | <yyyy-mm-dd> | <your answer> |`

36. Seven stored names on a request are also stored names on another page of this book, with a different shape on each: the counterparty, the deal and the submitter are embedded objects here and were keys on the retired record; the stage is a position counted from zero here and was a named rung there; the source is a closed list here and plain words on a document; the owner is marked personal here and not on a comment; and the contract key is described three different ways on three live pages. What does the book do with them? (q.legal-request-same-names-different-shapes)

   Options:
   - treat each one as two different columns that happen to share a word, because the retired record and this one are two stores and the sibling pages describe their own columns, and bring only the three live legal pages into line with each other (recommended)
   - split the three embedded shapes — the person, the counterparty facts and the deal facts — into things of their own, which is what the structure rule asks for, and leave the rest as columns that share a word
   - declare the shared shapes on the object so the store itself says they are the same, and page each one, which is the same answer as the one above with the store changed to match

   If you say nothing: treat each one as two different columns that happen to share a word, because the retired record and this one are two stores and the sibling pages describe their own columns, and bring only the three live legal pages into line with each other
   This decides: legal-request.conflict.same-names-different-shapes, legal-request.f.counterparty, legal-request.f.deal, legal-request.f.submitter, legal-request.f.stage, legal-request.f.assignee, legal-request.f.contract-id, legal-request.f.source
   Who should answer: the PM, Apoorva Ankit, with the developers who own the objects
   Answer line: `| q.legal-request-same-names-different-shapes | <your name> | <yyyy-mm-dd> | <your answer> |`

37. Three columns on a request hold free JSON with no keys declared and nothing in the code that reads an entry: the thread the ask arrived in, which the create run copies through whole; the first pass, which nothing writes at all; and the obligations, which the change-one-field run stores whole without looking inside. Because the shapes are unreadable, each is marked personal on the cautious side and none of them can be said to hold an id or not. What is each one's shape? (q.legal-request-undeclared-json-shapes)

   Options:
   - declare each shape on the object, so a reader and a check can both see what is in it and whether a key points at a record (recommended)
   - leave them as free JSON and say in the book that the shape is the callers' to agree, which means no personal mark and no link row on any of them can ever be verified
   - take out the two nothing writes — the first pass and the obligations — and declare only the thread

   If you say nothing: leave them as free JSON and say in the book that the shape is the callers' to agree, which means no personal mark and no link row on any of them can ever be verified
   This decides: legal-request.f.thread, legal-request.f.first-pass, legal-request.f.obligations
   Who should answer: the PM, Apoorva Ankit, with the developers who own the object
   Answer line: `| q.legal-request-undeclared-json-shapes | <your name> | <yyyy-mm-dd> | <your answer> |`

38. `Legal Intake | Update Draft` looks for the chat's draft and makes one when it finds none, and then renames the chat, as separate steps. Two calls in one chat at once could each find no draft and make two; and a run that stores the facts and then fails to rename the chat leaves the chat with an old name. The agent takes its turns one at a time, but the form beside the chat calls the same run, so an agent call and a form call can overlap. What should happen? (q.legal-request-update-draft-same-time)

   Options:
   - one draft per chat is guaranteed by finding it again just before making one, and a failed rename is left for the next call to fix (recommended)
   - the second call is refused while the first runs
   - nothing: two drafts in one chat are accepted

   If you say nothing: one draft per chat is guaranteed by finding it again just before making one, and a failed rename is left for the next call to fix
   This decides: legal-request.legal-intake-update-draft.k.same-time
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-request-update-draft-same-time | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 9: settings

#### legal-intake-settings

39. Documents are made two different ways. The agent's draft path sends its templates and files to this automation, which makes a document for each and stores a count that matches. The form sends neither: it submits the request, which stores a count of nought, and then calls the document automation itself once per template and once per file. So a request made from the form says it has no documents while having several. Which way is the one to keep, and what is the count for? (q.legal-intake-settings-create-document-count-is-a-promise)

   Options:
   - the form sends its templates and files to this automation like the agent does, so one run owns both the documents and the count (recommended)
   - the form keeps making its own documents and this automation stops storing a count at all, with the number of documents counted from the document rows whenever it is shown
   - both ways stay and the count is written by the document automation each time it makes one, so whoever made it the number is right

   If you say nothing: the form sends its templates and files to this automation like the agent does, so one run owns both the documents and the count
   This decides: Each document is a separate call, and one that fails does not stop the rest; legal-request.f.document-count (legal-intake-settings.legal-intake-create-request.r.each-document-is-its-own-call, legal-request.f.document-count)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-intake-settings-create-document-count-is-a-promise | <your name> | <yyyy-mm-dd> | <your answer> |`

40. The settings row declares a Split asks switch. The PM settled on 2026-10-29, under dec.2026-10-27.pm-is-the-reference, that three asks in one message go into one request and that splitting is not something the product does, so the switch has nothing to turn on. This is not reopening that: it asks only what happens to the column. (q.legal-intake-settings-split-switch)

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
