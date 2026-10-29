# Questions for the product team

The agent wrote the book and every question in it. Please confirm or correct each choice.
This file is made by pm_questions.py. Do not edit it; it is rewritten on each run.

## How to answer

1. Copy the answer line of a question into answers.md.
2. Put your name and the date (yyyy-mm-dd) in it.
3. Write your answer in plain words. You may pick an option or write your own.

## Counts

- Open questions: 41
- One-way doors (cannot be undone): 13
- Two-way doors (can change later): 28
- Answered, not yet carried into the book: 0

## Choices that cannot be undone (one-way doors)

### Part 3: templates

#### legal-template

1. Templates are maintained on screens that keep their own list inside the browser, and drafts are made from a stored object nothing writes. One of the two has to become the record. Which is the template library, and who may change it? (q.legal-template-who-writes-one)

   Options:
   - the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes (recommended)
   - the browser list stays the library and the stored object goes, with a draft made from whatever the screens hold at the time
   - both stay, with the stored object as the approved copy that drafts read and the screens as a place to draft a new template before it is approved

   If you say nothing: we wait for your answer
   This decides: legal-template.conflict.screens-read-another-store, legal-template.s.live, legal-template.s.not-live, legal-template.f.live
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-template-who-writes-one | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 4: requests

#### legal-activity

2. The stored object declares `mentions` as a list of plain strings; two automations write a list of objects holding a person's id and their own name. So a person's name is kept in an undeclared shape, in a field the store marks as neither personal nor encrypted, for ever and with nothing masked or erased — and nothing in the app reads it back. What should a mention store on an activity line? (q.legal-activity-mentions-shape)

   Options:
   - the person's id only, so the name is read from the member record at the time of drawing and no copy of it is kept on the line (recommended)
   - the id and the name together, as the automations write today, with the field declared that way and marked personal so an erase could at least find it
   - the name only, as a plain string, which is the shape the object declares today
   - nothing: drop the field from this object, because no screen reads it and the mention is already carried in the words of `what`

   If you say nothing: the id and the name together, as the automations write today, with the field declared that way and marked personal so an erase could at least find it
   This decides: legal-activity.conflict.mentions-is-a-list-of-people, legal-activity.f.mentions, legal-activity.history.thread, legal-activity.keep.with-request
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-mentions-shape | <your name> | <yyyy-mm-dd> | <your answer> |`

3. Four stored names carry over from the superseded thread object with a different shape behind each: `who` was a member id and is now an embedded person, `via` was a closed list of seven channels and is now a free string, `rule` was a key to a routing rule and is now a built sentence, and the contract key was renamed. Both objects are in the store at once. Should the new names be told apart from the old ones? (q.legal-activity-stored-names-reused)

   Options:
   - leave them: the old object is superseded and nobody will join the two, and renaming a field after rows exist costs more than the confusion (recommended)
   - rename on the new object, so no stored name means two things while both objects exist
   - keep the names and put the closed list back on `via`, which is the one of the four where the loss is a check rather than a shape

   If you say nothing: leave them: the old object is superseded and nobody will join the two, and renaming a field after rows exist costs more than the confusion
   This decides: legal-activity.conflict.stored-names-reused-with-new-shapes, legal-activity.f.who, legal-activity.f.via, legal-activity.f.rule, legal-activity.f.contract
   Who should answer: the PM, Apoorva Ankit, with whoever owns the stored objects
   Answer line: `| q.legal-activity-stored-names-reused | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-comment

4. The PM settled that deleting a request takes the request, its thread, its documents and their versions away for good. Comments are not in that list, and they hang on both a request and a document. What does a request delete, or a document delete, do to a comment thread? (q.legal-comment-a-request-delete-and-its-comments)

   Options:
   - cascade from both: a comment goes with its document, and every comment on a request goes with the request, so the delete is the erasure the keep rule says it is (recommended)
   - cascade from the request only, with a comment on a deleted document kept because it is evidence of what was said about that version
   - keep them, and the thread is left pointing at a document that has gone

   If you say nothing: cascade from both: a comment goes with its document, and every comment on a request goes with the request, so the delete is the erasure the keep rule says it is
   This decides: legal-comment.l.request, legal-comment.l.document
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-a-request-delete-and-its-comments | <your name> | <yyyy-mm-dd> | <your answer> |`

5. The PM settled that a stakeholder and the person who asked never see a comment or an internal note. `legal_activity` has an `internal` flag that the screen honours; `legal_comment` has nothing of the kind on any of its sixteen fields, and the activity line a comment writes leaves the flag unset too. How is a comment kept off a requester's page once anything reads the object? (q.legal-comment-internal-mark)

   Options:
   - a comment is never for the requester, by its kind, so no flag is needed and the read for the requester never touches the object at all (recommended)
   - `legal_comment` gets an `internal` flag like the thread's, so one mechanism covers both and a comment could one day be shared deliberately
   - the boundary is the authority check alone: a comment read refuses anybody who is not on the request, and no flag is stored

   If you say nothing: a comment is never for the requester, by its kind, so no flag is needed and the read for the requester never touches the object at all
   This decides: legal-comment.conflict.nothing-marks-a-comment-internal, legal-comment.history.activity-line, legal-comment.keep.with-request, legal-comment.f.text
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-internal-mark | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-document

6. A document declares a Contract column, indexed as a foreign key, and nothing writes it. The automation that opens a contract from a request copies the request's documents into the two retired document objects instead of pointing the live rows at the contract. Which of the two is the target? (q.legal-document-contract-never-written)

   Options:
   - point the live document rows at the contract and stop copying them, so one document has one row whatever part of the app is looking at it (recommended)
   - keep the copy into the retired objects, and take the Contract column off the document
   - keep both, because the contract part of the app reads its own copies and the request part reads these rows

   If you say nothing: we wait for your answer
   This decides: legal-document.conflict.contract-is-never-written, legal-document.f.contract-id, legal-document.l.contract
   Who should answer: the PM, Apoorva Ankit, with whoever owns the Contracts part
   Answer line: `| q.legal-document-contract-never-written | <your name> | <yyyy-mm-dd> | <your answer> |`

7. dec.2026-10-28.delete-is-a-hard-delete says a delete takes the request, its thread, its documents and their versions away for good, and the PM confirmed on 2026-10-29 that the decision stands and that a soft-delete flag on a request is the code being wrong. Deleting one document on its own is not the same operation, and nothing settles it: the code sets a removed flag and offers a restore. Is a document's own Delete meant to be the same permanent delete? (q.legal-document-delete-is-a-flag)

   Options:
   - yes, the same as the request's: deleting a document takes the row and every version on it away for good, so the restore goes and the flag is a defect like the request's
   - no: a document's own Delete is a hide with an undo, which is what the flag and the restore are, and the permanent delete is the request's alone (recommended)
   - no, and it is renamed on every screen, so nobody reads the word delete as permanent on a document

   If you say nothing: we wait for your answer
   This decides: legal-document.conflict.delete-is-a-flag, legal-document.f.removed, legal-document.s.removed
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-delete-is-a-flag | <your name> | <yyyy-mm-dd> | <your answer> |`

8. Every write to a document puts one activity row on the request's thread, and its words carry the version's name, which is whatever the person saving it typed. May an activity row keep a typed value copied off a document, on the same ground that dec.2026-10-29.nothing-is-masked-access-is-the-protection keeps the request's own typed words? (q.legal-document-history-personal)

   Options:
   - yes, on the same ground: nothing on a request or its thread is masked or erased, and a version line is unreadable without the name it quotes (recommended)
   - the row keeps the version number and drops the name, so the thread reads as a sequence without quoting anybody's words
   - the row keeps the name until the document is deleted and the name goes with it

   If you say nothing: we wait for your answer
   This decides: legal-document.conflict.history-personal, legal-document.history.version-line
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-history-personal | <your name> | <yyyy-mm-dd> | <your answer> |`

9. A requester's page shows only the documents marked shared, and nothing anywhere ever marks one. So a requester can never see a document, however ready it is. Who marks a document shared, and when? (q.legal-document-nothing-shares-one)

   Options:
   - a person in legal marks each document shared, one at a time, and nothing is shared until they do (recommended)
   - a document is shared when it is sent out for signature, so the final copy appears on the requester's page by itself
   - every document on a request is visible to the person who asked, and the column comes out

   If you say nothing: we wait for your answer
   This decides: legal-document.conflict.nothing-shares-one, legal-document.f.shared
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-nothing-shares-one | <your name> | <yyyy-mm-dd> | <your answer> |`

10. dec.2026-10-28.delete-is-a-hard-delete says deleting a request takes its documents and their versions away for good. In the layer the app reads now, deleting a request sets a flag on the request itself and nothing touches its documents at all, so a deleted request's documents stay in the store with their request key still pointing at it. What is meant to happen to a document when its request goes? (q.legal-document-when-the-request-goes)

   Options:
   - cascade: the request's delete takes every document on it and every version of each, which is what dec.2026-10-28.delete-is-a-hard-delete says and what no code does (recommended)
   - block: a request with a document on it may not be deleted until its documents are dealt with one by one
   - keep: the documents stay and lose their request, so a record of what was drafted survives the request being removed

   If you say nothing: we wait for your answer
   This decides: legal-document.l.request, legal-document.keep.for-ever
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-when-the-request-goes | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 9: settings

#### legal-intake-settings

11. Two columns on the settings row are free-shape objects with no keys declared and no reader or writer anywhere: Signing and Channels. What is each meant to hold? The book will not guess, so until this is answered their meanings say only that they cannot be read. (q.legal-intake-settings-free-shape-objects)

   Options:
   - Signing holds the workspace's signing defaults — the provider, whether signers sign in turn, the reminder days — and Channels holds nothing, because the connectors already have a record of their own and the column comes off (recommended)
   - both come off the row: signing defaults belong on the signing rules part of the settings window, and the channels belong on the connector record
   - both stay and are given declared keys, so the shape is readable from the object rather than from whatever first writes them

   If you say nothing: we wait for your answer
   This decides: legal-intake-settings.conflict.free-shape-objects, legal-intake-settings.f.signing, legal-intake-settings.f.channels
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-intake-settings-free-shape-objects | <your name> | <yyyy-mm-dd> | <your answer> |`

12. The routing rules that decide who owns a request, how far Clavia goes on its own and when it is due are read out of the settings row's design.settings part. A routing rule record of its own also exists, and it is what the Routing rules screen reads. Which of the two is the rules? (q.legal-intake-settings-routing-rules-live-in-two-places)

   Options:
   - the routing rule record is the rules: the create run reads it in order, and the copy inside the settings window goes (recommended)
   - the settings window part is the rules, and the routing rule record goes, with the screen reading and writing the window part instead
   - the record is the rules and the window part becomes a cache the save keeps in step, so a reader of either sees the same rules

   If you say nothing: we wait for your answer
   This decides: legal-intake-settings.conflict.routing-rules-live-in-two-places, legal-intake-settings.f.design
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-intake-settings-routing-rules-live-in-two-places | <your name> | <yyyy-mm-dd> | <your answer> |`

13. Nine columns on the settings row are read by no automation. Five of them are shown on the Channels screen as though they govern what Clavia does with every ask — the acknowledgement, its words, and the three update switches — and four more are read by nothing at all: ignore non-asks, ask for missing details, who may ask, the company name and the portal address. Which of them does Intake have to honour, and what does who-may-ask hold? That last half matters beyond tidiness: it decides whether the column is marked personal. (q.legal-intake-settings-unread-columns)

   Options:
   - all of them are honoured: the automations read each one, the acknowledgement and the updates stop being promises, and who-may-ask holds a role word such as anyone or only named requesters (recommended)
   - the five on the Channels screen are honoured and the other four come off the row, so the screen stops showing what nothing reads
   - none are honoured for now: all nine come off the row, and the behaviour they describe is written into the automations where it already is

   If you say nothing: we wait for your answer
   This decides: legal-intake-settings.conflict.switches-reach-nothing, legal-intake-settings.f.ack, legal-intake-settings.f.ack-text, legal-intake-settings.f.updates, legal-intake-settings.f.ignore, legal-intake-settings.f.ask, legal-intake-settings.f.who-may-ask, legal-intake-settings.f.company, legal-intake-settings.f.portal-base-url, legal-intake-settings.keep.with-the-workspace
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-intake-settings-unread-columns | <your name> | <yyyy-mm-dd> | <your answer> |`

## Choices we can change later (two-way doors)

### Part 0: front

#### feat

14. How deep should Intake settings be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). What is worth knowing before answering: the settings row is read live by the Channels, Request details and Routing rules screens, and Channels and Request details each say in their own code that they offer no Save, because the one save that exists writes a column Intake never reads. So a feature written at any depth is mostly a record of settings a legal admin can see and cannot change. The two things that do write — the request-number counter the create run raises, and the one routing-rule toggle — belong to two different objects, only one of which is this part's. (q.settings-depth)

   Options:
   - small, covering what the settings row holds and the one save that exists
   - medium, adding why two screens offer no save and what the one save does not reach (recommended)
   - full, which would mean writing every one of the row's 22 columns as something a person can set, most of which nothing sets
   - out this run, leaving the thing page and its two action pages as the whole of part-9-settings until a run reaches it

   If you say nothing: small, covering what the settings row holds and the one save that exists, with the depth staying open
   This decides: feat.settings-intake
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.settings-depth | <your name> | <yyyy-mm-dd> | <your answer> |`

15. How deep should the template library be written? Depth is small (the happy path only), medium (plus refusals and links) or full (every case answered for every action). One fact decides most of the answer: nothing anywhere in this app writes a template. The stored object has nine columns and three readers, and the Templates screens a person actually uses keep their own list inside the browser and never touch it, so there is no write to describe and no refusal to describe either. Who owns the library is a separate and prior question, q.legal-template-who-writes-one on the Template page, and answering that one will change what this part has to cover; this question is only how much to write in the meantime. (q.templates-depth)

   Options:
   - small, covering the stored template and the three automations that read it, and come back when q.legal-template-who-writes-one is answered (recommended)
   - medium, adding what each reader refuses and how a template reaches a draft
   - full, which would mean writing the library the screens imply rather than the one the store holds
   - out this run, leaving the thing page as the whole of part-3-templates until a run reaches it

   If you say nothing: small, covering the stored template and the three automations that read it, and come back when q.legal-template-who-writes-one is answered, with the depth staying open
   This decides: feat.templates-library
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.templates-depth | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 1: chat

#### canvas

16. A playbook opened from the Playbooks address or from a project page opens full screen and can never be put beside anything: no full-screen control is drawn on it, and the branch of the code that would have offered the conversation from that control cannot be reached, because nothing ever puts such a canvas out of full screen. Should a playbook that took the window over be able to sit beside something, and if so beside what? (q.canvas-a-list-canvas-can-never-leave-full-screen)

   Options:
   - it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted (recommended)
   - the full-screen control is drawn on it too, and pressing it puts the playbook beside the Playbooks list it was opened over, so the list and the playbook are read together
   - the control is drawn and pressing it does what the unreachable branch intended, which is to go to the playbook's conversation — the same thing Edit with Chat does, from a second control

   If you say nothing: it stays full screen and the only way to a conversation is Edit with Chat, which is already on the header, and the unreachable branch is deleted
   This decides: A playbook opened from a list has no way back to sitting beside anything; canvas.set-expanded.t.missing-on-a-list-canvas (canvas.set-expanded.r.a-playbook-opened-from-a-list-can-never-leave-full-screen, canvas.set-expanded.t.missing-on-a-list-canvas)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.canvas-a-list-canvas-can-never-leave-full-screen | <your name> | <yyyy-mm-dd> | <your answer> |`

17. A bot turn's artifact card can name five kinds of thing — playbook, template, contract, doc and request — and the canvas takes two of them. A card for a template or a contract navigates to that thing's own page instead of opening beside the conversation, and that navigation closes whatever canvas was open, so reading a template the chat just pointed at costs both the canvas and the conversation. A card for a doc is declared and never produced. Should all five open in the canvas? (q.chat-three-card-kinds-leave-the-chat)

   Options:
   - all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation (recommended)
   - the two that open stay as they are, and the other three say where they are taking you before they go, so at least the loss is not a surprise
   - the three that leave keep the conversation open behind them, which means the route-change rule stops closing the canvas and some other test takes over
   - as today, and the book says plainly that the canvas follows the flow for two kinds out of five

   If you say nothing: all five open in the canvas, so the canvas always follows the flow and nothing the chat points at is reached by leaving the conversation
   This decides: The canvas shows whatever the running flow is working on; A turn can card five kinds of thing; the canvas takes two of them; canvas.conflict.five-card-kinds-two-canvas-kinds; canvas.f.kind; kind.canvas.playbook; kind.canvas.request (canvas.r.the-canvas-follows-the-flow, canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card, canvas.conflict.five-card-kinds-two-canvas-kinds, canvas.f.kind, kind.canvas.playbook, kind.canvas.request)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.chat-three-card-kinds-leave-the-chat | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 3: templates

#### legal-template

18. A template says which request type it is for, and the code that picks a standard template for a request type ignores it and uses a map of types to template keys written into the automation. Which should decide? (q.legal-template-request-type-picks-nothing)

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

19. `msg.subject` and `msg.body` are declared on the object and read by the screen, and no saved automation writes either. The words of a reply or a note go into `what` instead. Should the field be filled or dropped? (q.legal-activity-msg-writer)

   Options:
   - drop it: the words live in `what` and one home for the message is enough (recommended)
   - fill it: a reply or a note writes its subject and body here and `what` goes back to being the composed sentence only, which is what the field was declared for
   - keep it unwritten for messages that arrive from a channel with a real subject line, and say on the record that nothing in the app fills it yet

   If you say nothing: drop it: the words live in `what` and one home for the message is enough
   This decides: legal-activity.conflict.msg-is-read-but-nothing-writes-it, legal-activity.f.msg
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-msg-writer | <your name> | <yyyy-mm-dd> | <your answer> |`

20. A line may carry `ref.docId` with a version number beside it. The object declares no foreign key on it and the reader could not resolve it. `Legal Intake | Change Comment` fills it from the `legal_document` row it has just read, which is evidence but not a promise; `Legal Intake | Add Note` fills it from whatever the caller passes, unchecked. What does it name? (q.legal-activity-ref-docid-target)

   Options:
   - a `legal_document` row, which is what Change Comment puts there (recommended)
   - a version of a document rather than the document itself, with `v` naming the version inside it
   - anything the caller passes, with no target promised

   If you say nothing: a `legal_document` row, which is what Change Comment puts there
   This decides: legal-activity.l.document, legal-activity.f.ref
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-ref-docid-target | <your name> | <yyyy-mm-dd> | <your answer> |`

21. Moving a request into Waiting sets the side waited on to the requester, whatever side was named before, and moving it out of Waiting clears the side only where the side was the requester. So a request parked on the counterparty loses that fact when it is paused, and a request parked on legal keeps it after it has been un-paused. What should a status move do to the side? (q.legal-activity-update-field-a-stale-waiting-side)

   Options:
   - a move into Waiting leaves whatever side is named and only sets the requester when no side is named, and a move out of Waiting clears whichever side is named (recommended)
   - a move into Waiting always sets the requester as it does today and a move out always clears, whichever side was named, so the side never outlives the status
   - the side is left entirely alone by a status move and is only ever set or cleared by naming it, so the two are independent and a screen is what keeps them in step

   If you say nothing: a move into Waiting leaves whatever side is named and only sets the requester when no side is named, and a move out of Waiting clears whichever side is named
   This decides: Moving into Waiting parks it on the requester, and leaving it only clears that one side; legal-request.f.waiting-on; legal-request.s.waiting-for-counterparty; legal-request.s.waiting-for-legal (legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared, legal-request.f.waiting-on, legal-request.s.waiting-for-counterparty, legal-request.s.waiting-for-legal)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-update-field-a-stale-waiting-side | <your name> | <yyyy-mm-dd> | <your answer> |`

22. Eighteen of the twenty fields this run accepts write a line on the request's thread; the main document and the obligations write none, so both can be changed with nothing anywhere recording that they were. The thread is the whole of a request's history. Should those two write a line as well? (q.legal-activity-update-field-silent-changes)

   Options:
   - both write a line, so every change a request undergoes is on its thread and the history has no holes in it (recommended)
   - neither writes a line, and the book says plainly that these two columns have no history, because the obligations keep their own history on the Obligations page and the main document is a pointer rather than a fact about the work
   - the main document writes a line and the obligations do not, because a change of main document is a change a reader of the thread would want to see and an obligations list is its own record

   If you say nothing: both write a line, so every change a request undergoes is on its thread and the history has no holes in it
   This decides: Most changes write their own line, and two write none; legal-request.f.main-document-id; legal-request.f.obligations (legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line, legal-request.f.main-document-id, legal-request.f.obligations)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-update-field-silent-changes | <your name> | <yyyy-mm-dd> | <your answer> |`

23. The ladder a request walks is worked out from the kind of work and the paper when the request is made, and then stored. This run can change both of those and cannot change the ladder, so a question that turns out to be a contract review keeps the three rungs of a question for the rest of its life. What should happen to the ladder when the kind of work or the paper changes? (q.legal-activity-update-field-type-change-and-the-ladder)

   Options:
   - the ladder is worked out again from the new pair and the rung is moved to the nearest one it has, so the request's path always matches what it actually is
   - the ladder is worked out again only while the request is still on its first rung, and after that it is frozen, so nobody's view of a request in flight changes under them (recommended)
   - the ladder stays as it is and the book says so, because the path a request was put on is part of its history and a new path is a new request

   If you say nothing: the ladder is worked out again only while the request is still on its first rung, and after that it is frozen, so nobody's view of a request in flight changes under them
   This decides: Changing the kind of work later leaves the request on the ladder it started on; legal-request.f.pipe; legal-request.f.type; legal-request.f.paper (legal-activity.legal-intake-update-field.r.a-type-change-leaves-the-request-on-the-old-ladder, legal-request.f.pipe, legal-request.f.type, legal-request.f.paper)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-update-field-type-change-and-the-ladder | <your name> | <yyyy-mm-dd> | <your answer> |`

24. Every activity line carries `who.userId`, and nothing on the record says which table that id belongs to. The object declares no foreign key on it, the reader could not resolve it, and the automations take it straight from the platform's signed-in user. What does it name, and must a stored one resolve? (q.legal-activity-who-userid-target)

   Options:
   - the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it (recommended)
   - the `OBJ_lb_member` row of the person, so a line can be joined back to the legal team's own record
   - whatever the caller passed, with no target promised and no check

   If you say nothing: the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it
   This decides: legal-activity.l.who, legal-activity.f.who
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-who-userid-target | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-comment

25. The stored name `assignee` holds a platform user id on `legal_comment`, a platform user id on `legal_request` that the book marks personal and leaves a question against, and a member row of `OBJ_lb_member` on the superseded `OBJ_lb_request`. Which record stands behind it, and is a user id a personal value? (q.legal-comment-assignee-target)

   Options:
   - the platform's own user, on every object that uses the name, and a bare user id is not a personal value on its own (recommended)
   - the platform's own user, and a user id counts as a personal value, so every object marks it so and an erase has to reach it
   - the legal team's own member row, with the platform id translated to it on write, so the book has one record for a person

   If you say nothing: the platform's own user, on every object that uses the name, and a bare user id is not a personal value on its own
   This decides: legal-comment.conflict.assignee-means-three-things, legal-comment.f.assignee, legal-comment.l.assignee
   Who should answer: the PM, Apoorva Ankit, with whoever owns the stored objects
   Answer line: `| q.legal-comment-assignee-target | <your name> | <yyyy-mm-dd> | <your answer> |`

26. Every comment carries `author.userId`, and nothing on the record says which table that id belongs to. The object declares no foreign key on it and the automation takes it straight from the platform's signed-in user. What does it name, and must a stored one resolve? (q.legal-comment-author-userid-target)

   Options:
   - the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it (recommended)
   - the `OBJ_lb_member` row of the person, so a comment can be joined back to the legal team's own record
   - whatever the caller passed, with no target promised and no check

   If you say nothing: the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it
   This decides: legal-comment.l.author, legal-comment.f.author
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-author-userid-target | <your name> | <yyyy-mm-dd> | <your answer> |`

27. The backend has a full comment store and one automation with eight operations on it, and nothing in the app calls or reads any of it. Comments ride on documents, which dec.2026-10-28.intake-documents-out put out of scope against a feature that was then a message with nothing behind it. Is a comment in or out, now that the store and the operations exist? (q.legal-comment-has-no-caller)

   Options:
   - out, and the book records the store as built and unreached, so nobody takes its existence for a feature (recommended)
   - in, at small depth: the screens are built against the automation that already exists, and this page's rules become the specification for them
   - in, and the store is redesigned first, because what exists guards four of its eight operations and none of them against the request

   If you say nothing: out, and the book records the store as built and unreached, so nobody takes its existence for a feature
   This decides: legal-comment.conflict.no-screen-reaches-it, legal-comment.s.open
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-has-no-caller | <your name> | <yyyy-mm-dd> | <your answer> |`

28. A comment's `mentions` hold a `userId` beside a name, and nothing says which table the id belongs to. The object declares no foreign key on it, an entry is kept when either half is filled, and the first entry becomes the thread's assignee — which is stored against the platform's own `USER` table. So one field feeds another whose target is declared, while declaring none itself. What does a mention's id name? (q.legal-comment-mentions-userid-target)

   Options:
   - the platform's own user id, the same table the assignee is declared against, which is what feeding the assignee from it implies (recommended)
   - the `OBJ_lb_member` row of the person, with the assignee then needing a translation it does not have today
   - whatever the caller passed, with no target promised and no check

   If you say nothing: the platform's own user id, the same table the assignee is declared against, which is what feeding the assignee from it implies
   This decides: legal-comment.l.mentions, legal-comment.f.mentions
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-mentions-userid-target | <your name> | <yyyy-mm-dd> | <your answer> |`

29. Every reply inside a comment thread carries its own `author.userId`, in the same four-key person shape as the thread's author, and the object declares no foreign key on it. The authority test for editing a reply compares it with the signed-in user's id. What does it name? (q.legal-comment-reply-author-userid-target)

   Options:
   - the platform's own user id, which is what the authority test compares it with (recommended)
   - the `OBJ_lb_member` row of the person, with the authority test then comparing two different kinds of id
   - whatever the caller passed, with no target promised and no check

   If you say nothing: the platform's own user id, which is what the authority test compares it with
   This decides: legal-comment.l.reply-author, legal-comment.f.replies
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-reply-author-userid-target | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-document

30. The Last edited map on a document holds a platform user id and a name. Nothing writes it and nothing reads it, so the code does not show what record the id points at. What should it point at, and should it be written at all? (q.legal-document-last-edited-by)

   Options:
   - the platform user, as the id already suggests, written by the save-version automation whenever a person saves one
   - the legal team member record, so a document's last editor reads the same way as a request's assignee
   - nothing: the column comes out, because the newest version already carries who made it and when (recommended)

   If you say nothing: nothing: the column comes out, because the newest version already carries who made it and when
   This decides: legal-document.l.last-edited-by, legal-document.f.last-edited
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-last-edited-by | <your name> | <yyyy-mm-dd> | <your answer> |`

31. A document carries the id of the envelope it went out in. The signing automation keeps the envelopes as a list on the request, not as a record of their own, so the id points at an item inside another record's JSON. What should it point at? (q.legal-document-signing-envelope)

   Options:
   - an item in the request's own envelope list, which is what it points at today, so the pair is data and not a link into a record
   - a record of its own for an envelope, so several documents in one envelope share a row and the signers hang off it (recommended)
   - the signing provider's own envelope handle only, so the pair is an outside handle and not a link into this app

   If you say nothing: an item in the request's own envelope list, which is what it points at today, so the pair is data and not a link into a record
   This decides: legal-document.l.signing-envelope, legal-document.f.signing, legal-document.s.out-for-signature
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-signing-envelope | <your name> | <yyyy-mm-dd> | <your answer> |`

32. A document's `source` column holds whose paper it is, as one of ours, theirs or clavia, and it is free text. A request's `source` column holds which channel the ask arrived on, and it is a pick list. One stored name, two unrelated meanings, on two records a reader reads side by side. Should the document's column be renamed, and should it become a closed list? (q.legal-document-source-means-two-things)

   Options:
   - rename it to whose and declare the three values as a closed list, so the name says what it holds and a fourth word cannot be stored (recommended)
   - rename it to whose and leave it free text, because a comparison may yet want a fourth word
   - leave the name alone and write the clash down, because renaming a stored column costs more than the confusion does

   If you say nothing: leave the name alone and write the clash down, because renaming a stored column costs more than the confusion does
   This decides: legal-document.conflict.source-means-two-things, legal-document.f.source
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-source-means-two-things | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-request

33. The deal facts and the other side's contact each carry a CRM key. Does this app keep a record either of them could point at, or are they outside handles kept so a reader can open the row in the CRM? (q.legal-request-crm-id-target)

   Options:
   - outside handles only, so each is data and not a link into this app (recommended)
   - a stored record of the deal and of the contact, which the older layer kept, so each is a link into this app
   - outside handles for now, with a question for the Contracts part when a deal record is written

   If you say nothing: outside handles only, so each is data and not a link into this app
   This decides: legal-request.l.deal-crm, legal-request.l.contact-crm
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-crm-id-target | <your name> | <yyyy-mm-dd> | <your answer> |`

34. The deal facts embedded on a request carry an owner's user key beside the deal's CRM key. Whose system is that owner key from — the platform's users, like the three keys on the request itself, or the CRM the deal came from, like the key next to it? (q.legal-request-deal-owner-target)

   Options:
   - the CRM's own user, so the pair of keys belongs together and neither is a link into this app (recommended)
   - the platform's user, so it is the same kind of key as the submitter and the owner of the request
   - nothing stored yet: no code writes it, and the column is to come out rather than be answered for

   If you say nothing: the CRM's own user, so the pair of keys belongs together and neither is a link into this app
   This decides: legal-request.l.deal-owner
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-deal-owner-target | <your name> | <yyyy-mm-dd> | <your answer> |`

35. The due source column describes four values in its own description — a rule, a type's default, a person by hand, and the agent — and declares no list, so nothing checks what is written. The answered intent is that the source records the requester whenever they asked for a date, even when the matched rule's floor overrode it, and there is no requester among the four. Nothing writes the column today. Which values does it hold, and are they a declared list? (q.legal-request-due-source-values)

   Options:
   - the four in the description plus a requester, declared as a pick list so nothing else can be written (recommended)
   - the four in the description only, with the requester's own date kept in a column of its own instead, which is where the answered intent already puts it
   - leave it a plain string and let each writer choose its own word, which means no screen can ever rely on the value

   If you say nothing: the four in the description only, with the requester's own date kept in a column of its own instead, which is where the answered intent already puts it
   This decides: legal-request.conflict.due-source-values, legal-request.f.due-source
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-due-source-values | <your name> | <yyyy-mm-dd> | <your answer> |`

36. Three keys on a request name a person by their platform user id: the submitter inside the submitter map, each deal-team entry, and the owner. The owner's column declares a foreign key to the platform's own USER reference and declares it unenforced; the other two declare nothing at all. What is on the other end of these keys, as far as this book is concerned? (q.legal-request-platform-user-target)

   Options:
   - the platform's own user record, which this app does not store and this book does not page, so each row is data with an outside handle and not a link into this app (recommended)
   - the legal team's member record, which Settings keeps, so each row is a link into this app and a member going should be answered for
   - both, with the platform key kept beside a member row the adapter matches it to

   If you say nothing: the platform's own user record, which this app does not store and this book does not page, so each row is data with an outside handle and not a link into this app
   This decides: legal-request.l.submitter, legal-request.l.deal-team-member, legal-request.l.assignee
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-platform-user-target | <your name> | <yyyy-mm-dd> | <your answer> |`

37. A request has a Resolved by column. It is declared with a title and nothing else, no automation writes or reads it, and the frontend does not carry it, so what it is for could not be read off any file. What does it hold? (q.legal-request-resolved-by-meaning)

   Options:
   - who finished the ask, as a person, which makes it personal and a second copy of a name on the row
   - how the ask was finished, as a word like Clavia or a lawyer, which the handling column already holds in another form
   - nothing: it is left over, and it comes out (recommended)

   If you say nothing: nothing: it is left over, and it comes out
   This decides: legal-request.f.resolved-by
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-resolved-by-meaning | <your name> | <yyyy-mm-dd> | <your answer> |`

38. Seven stored names on a request are also stored names on another page of this book, with a different shape on each: the counterparty, the deal and the submitter are embedded objects here and were keys on the retired record; the stage is a position counted from zero here and was a named rung there; the source is a closed list here and plain words on a document; the owner is marked personal here and not on a comment; and the contract key is described three different ways on three live pages. What does the book do with them? (q.legal-request-same-names-different-shapes)

   Options:
   - treat each one as two different columns that happen to share a word, because the retired record and this one are two stores and the sibling pages describe their own columns, and bring only the three live legal pages into line with each other (recommended)
   - split the three embedded shapes — the person, the counterparty facts and the deal facts — into things of their own, which is what the structure rule asks for, and leave the rest as columns that share a word
   - declare the shared shapes on the object so the store itself says they are the same, and page each one, which is the same answer as the one above with the store changed to match

   If you say nothing: treat each one as two different columns that happen to share a word, because the retired record and this one are two stores and the sibling pages describe their own columns, and bring only the three live legal pages into line with each other
   This decides: legal-request.conflict.same-names-different-shapes, legal-request.f.counterparty, legal-request.f.deal, legal-request.f.submitter, legal-request.f.stage, legal-request.f.assignee, legal-request.f.contract-id, legal-request.f.source
   Who should answer: the PM, Apoorva Ankit, with the developers who own the objects
   Answer line: `| q.legal-request-same-names-different-shapes | <your name> | <yyyy-mm-dd> | <your answer> |`

39. Three columns on a request hold free JSON with no keys declared and nothing in the code that reads an entry: the thread the ask arrived in, which the create run copies through whole; the first pass, which nothing writes at all; and the obligations, which the change-one-field run stores whole without looking inside. Because the shapes are unreadable, each is marked personal on the cautious side and none of them can be said to hold an id or not. What is each one's shape? (q.legal-request-undeclared-json-shapes)

   Options:
   - declare each shape on the object, so a reader and a check can both see what is in it and whether a key points at a record (recommended)
   - leave them as free JSON and say in the book that the shape is the callers' to agree, which means no personal mark and no link row on any of them can ever be verified
   - take out the two nothing writes — the first pass and the obligations — and declare only the thread

   If you say nothing: leave them as free JSON and say in the book that the shape is the callers' to agree, which means no personal mark and no link row on any of them can ever be verified
   This decides: legal-request.f.thread, legal-request.f.first-pass, legal-request.f.obligations
   Who should answer: the PM, Apoorva Ankit, with the developers who own the object
   Answer line: `| q.legal-request-undeclared-json-shapes | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 9: settings

#### legal-intake-settings

40. Documents are made two different ways. The agent's draft path sends its templates and files to this automation, which makes a document for each and stores a count that matches. The form sends neither: it submits the request, which stores a count of nought, and then calls the document automation itself once per template and once per file. So a request made from the form says it has no documents while having several. Which way is the one to keep, and what is the count for? (q.legal-intake-settings-create-document-count-is-a-promise)

   Options:
   - the form sends its templates and files to this automation like the agent does, so one run owns both the documents and the count (recommended)
   - the form keeps making its own documents and this automation stops storing a count at all, with the number of documents counted from the document rows whenever it is shown
   - both ways stay and the count is written by the document automation each time it makes one, so whoever made it the number is right

   If you say nothing: the form sends its templates and files to this automation like the agent does, so one run owns both the documents and the count
   This decides: Each document is a separate call, and one that fails does not stop the rest; legal-request.f.document-count (legal-intake-settings.legal-intake-create-request.r.each-document-is-its-own-call, legal-request.f.document-count)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-intake-settings-create-document-count-is-a-promise | <your name> | <yyyy-mm-dd> | <your answer> |`

41. The settings row declares a Split asks switch. The PM settled on 2026-10-29, under dec.2026-10-27.pm-is-the-reference, that three asks in one message go into one request and that splitting is not something the product does, so the switch has nothing to turn on. This is not reopening that: it asks only what happens to the column. (q.legal-intake-settings-split-switch)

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
