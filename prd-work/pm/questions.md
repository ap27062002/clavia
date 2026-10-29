# Questions for the product team

The agent wrote the book and every question in it. Please confirm or correct each choice.
This file is made by pm_questions.py. Do not edit it; it is rewritten on each run.

## How to answer

1. Copy the answer line of a question into answers.md.
2. Put your name and the date (yyyy-mm-dd) in it.
3. Write your answer in plain words. You may pick an option or write your own.

## Counts

- Open questions: 52
- One-way doors (cannot be undone): 6
- Two-way doors (can change later): 46
- Answered, not yet carried into the book: 0

## Choices that cannot be undone (one-way doors)

### Part 4: requests

#### legal-activity

1. `Legal Intake | Change Deal Team` checks nothing about who is calling: unlike Update Field and Add Note, it has no member or role test, so anybody who can call it can add or remove anybody on any request. Who may change a request's deal team? (q.legal-activity-change-deal-team-who-may)

   Options:
   - legal, and the person the request is assigned to, and nobody else (recommended)
   - legal and the person who asked
   - anybody who may post on the request

   If you say nothing: we wait for your answer
   This decides: legal-activity.legal-intake-change-deal-team.k.who-may
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-change-deal-team-who-may | <your name> | <yyyy-mm-dd> | <your answer> |`

2. The store declares a line's `mentions` as a list of strings, and `Legal Intake | Add Note` writes a list of maps with a user id and a name. Which shape is right? (q.legal-activity-mentions-shape)

   Options:
   - maps with a user id and a name, as the code writes and as a comment's mentions are, and the store's declaration is changed to match (recommended)
   - a list of user ids only, and the name is looked up when the line is shown
   - a list of names only

   If you say nothing: we wait for your answer
   This decides: legal-activity.conflict.mentions-shape, legal-activity.f.mentions
   Who should answer: the agent team that owns the Legal Intake automations (LB-68), with the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-mentions-shape | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-comment

3. dec.2026-10-29.kept-for-ever-and-only-free-text-masked settled that a request and its thread are kept for ever, with free text masked once the request is done. A comment thread is a record of its own on a document, with a person's words and the replies to them. How long is it kept, and are its words masked once the request is done? (q.legal-comment-keep)

   Options:
   - as long as its request, which is for ever, with its words and its replies masked once the request is done, as free text is on the thread (recommended)
   - as long as its request, with nothing masked
   - deleted with its document

   If you say nothing: we wait for your answer
   This decides: legal-comment.keep.with-request
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-comment-keep | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-document

4. dec.2026-10-29.kept-for-ever-and-only-free-text-masked settled that a request and its thread are kept for ever. It says nothing of the request's documents, which are records of their own with every version and the editable doc. How long is a document kept, and is anything in it masked once the request is done? (q.legal-document-keep)

   Options:
   - as long as its request, which is for ever, with nothing masked: a document is the work itself, not free text about it (recommended)
   - as long as its request, with the versions' personal values masked once the request is done
   - for a period of its own, after which the versions and the editable doc are erased

   If you say nothing: we wait for your answer
   This decides: legal-document.keep.with-request
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-document-keep | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-request

5. The PM answered that a stored key must point at a row that exists (pm:answers.md:22), for the retired record's five keys. This record keeps no key at all for the counterparty, the deal or the person who asked, and a thread line keeps none for the person who acted: it copies their facts onto the row when the request is made, so the facts do not change when the counterparty or the deal does. The only ids it still stores that point at a record are the templates and the contract. Does the answer carry over as it stands? (q.legal-request-copied-facts-not-keys)

   Options:
   - yes: the rule now reaches the ids this record still stores, the templates and the contract, and copied facts are allowed (recommended)
   - no: the counterparty and the deal go back to being keys, so the facts stay in one place
   - copied facts are allowed, and each is also given the key of the record it came from

   If you say nothing: we wait for your answer
   This decides: legal-request.conflict.copied-facts-not-keys, legal-activity.conflict.copied-person
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-copied-facts-not-keys | <your name> | <yyyy-mm-dd> | <your answer> |`

6. `Legal Intake | Update Draft` tests nobody: whoever is signed in to the chat becomes the person who asked, and any call that names a draft can change it. Who may change a draft request? (q.legal-request-update-draft-who-may)

   Options:
   - only the person who started the chat, through the assistant (recommended)
   - anybody in legal as well
   - anybody signed in, as today

   If you say nothing: we wait for your answer
   This decides: legal-request.legal-intake-update-draft.k.who-may
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-update-draft-who-may | <your name> | <yyyy-mm-dd> | <your answer> |`

## Choices we can change later (two-way doors)

### Part 4: requests

#### kind

7. A status row is written marked for the requester, and it carries the note the lawyer typed with the move in the same field a message uses. So the person who asked reads every status move and every word typed beside it. Was that meant? Since the PM's answer at `pm:answers.md:24 "say both, as two entries"`, a move that stops a request waiting writes two such rows rather than one, both marked for the requester, so whatever is decided here is decided twice over for that move. Each option moves rows on three pages, which is why they are all in the blocks list above: keeping the note off the row changes what obj-lb-request.history.status-moves says it copies and what obj-lb-request.lb-intake-change-status.r.writes-the-move writes; making a status row internal changes obj-lb-request-activity.f.portal's meaning, the condition obj-lb-request-activity.c.requester-may-see, and obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind, which today says the flag comes from the kind and would then have a second writer that ignores the kind. (q.obj-lb-request-activity-status-rows-reach-the-requester)

   Options:
   - yes for the move, no for the note: a status row stays marked for the requester and its note is kept off it (recommended)
   - yes for both: the note beside a status move is written for the requester to read, and the screen that takes it says so
   - no: a status row is internal like a comment, and the requester is told where things stand by the plain-language words on their own view instead
   - the person moving the status chooses, as the composer does for what they say

   If you say nothing: yes for the move, no for the note: a status row stays marked for the requester and its note is kept off it
   This decides: kind.obj-lb-request-activity-kind.status; obj-lb-request.history.status-moves; An allowed move is written and logged; obj-lb-request-activity.f.portal; obj-lb-request-activity.c.requester-may-see; One flag decides who may read it (kind.obj-lb-request-activity-kind.status, obj-lb-request.history.status-moves, obj-lb-request.lb-intake-change-status.r.writes-the-move, obj-lb-request-activity.f.portal, obj-lb-request-activity.c.requester-may-see, obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-status-rows-reach-the-requester | <your name> | <yyyy-mm-dd> | <your answer> |`

8. Three of the nine kinds — version, email and clavia — are declared on the stored object and written by nothing saved. The timeline the walkthrough describes needs all three: the original email, each new document version, and the line for every step Clavia took. Do they stay in the list? (q.obj-lb-request-activity-three-unwritten-kinds)

   Options:
   - all three stay, and each is written when the part that owns it is written: documents for version, channels for email, the unattended first pass for clavia (recommended)
   - version and email stay, and clavia is dropped, because Clavia's own steps are events like anybody else's
   - all three are dropped from the list until something writes them, and added back with the part that needs them

   If you say nothing: all three stay, and each is written when the part that owns it is written: documents for version, channels for email, the unattended first pass for clavia
   This decides: kind.obj-lb-request-activity-kind.version, kind.obj-lb-request-activity-kind.email, kind.obj-lb-request-activity-kind.clavia
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-three-unwritten-kinds | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-activity

9. `Legal Intake | Add Note` writes the thread line and then moves the request's last activity time, as two writes. If the second fails, the line stands and the list does not move the request up. What should happen? (q.legal-activity-add-note-half-done)

   Options:
   - the line stands, and the last activity time is written again until it lands (recommended)
   - the line is taken back and the person is told the post failed
   - nothing: a stale last activity time is accepted

   If you say nothing: the line stands, and the last activity time is written again until it lands
   This decides: legal-activity.legal-intake-add-note.k.part-done
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-activity-add-note-half-done | <your name> | <yyyy-mm-dd> | <your answer> |`

10. The run reads the deal team, adds or takes off one entry, and writes the whole list back. Two people changing one deal team at the same moment can each write a list that leaves out the other's change. What should happen? (q.legal-activity-change-deal-team-same-time)

   Options:
   - the second run reads the list again just before it writes and adds or removes its one entry there (recommended)
   - the second run is refused and told the deal team changed
   - nothing: the last write wins

   If you say nothing: the second run reads the list again just before it writes and adds or removes its one entry there
   This decides: legal-activity.legal-intake-change-deal-team.k.same-time
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-activity-change-deal-team-same-time | <your name> | <yyyy-mm-dd> | <your answer> |`

11. The PM chose that a deal-team entry carries the part the person plays (pm:answers.md:9 "carrying the part they play"). Since PR (q.legal-activity-change-deal-team-title-from-the-member-row)

   Options:
   - copy the member's title and side, and let the adder change them on the row afterwards (recommended)
   - the member's title is enough, as the screen does today
   - ask for the part on this deal before adding, as the screen did before

   If you say nothing: copy the member's title and side, and let the adder change them on the row afterwards
   This decides: A deal-team member is an entry on the request with the part they play (legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-change-deal-team-title-from-the-member-row | <your name> | <yyyy-mm-dd> | <your answer> |`

12. A line about a document version carries `ref.docId`. The store does not declare it as a key. Is it the id of a legal-document row, and what should a line show when that document is removed? (q.legal-activity-doc-ref)

   Options:
   - a legal-document id
   - a removed document leaves the line as it was, with its words (recommended)
   - a legal-document id, and the line is hidden when the document is removed
   - the id of the editable doc artifact, not of the document row
   - a legal-document id; a removed document leaves the line as it was, with its words (recommended)

   If you say nothing: a legal-document id; a removed document leaves the line as it was, with its words
   This decides: legal-activity.l.document
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-activity-doc-ref | <your name> | <yyyy-mm-dd> | <your answer> |`

13. Each line copies who acted as a map with a `userId`. The store does not say what that id names, and nothing reads it back as a key. Is it a platform user id, and what happens to a line when that user is removed from the tenant? (q.legal-activity-person-ids)

   Options:
   - a platform user id
   - when the user is removed the line keeps the id and the name it copied, as dec.2026-10-29.kept-for-ever-and-only-free-text-masked keeps names (recommended)
   - a platform user id, and removing the user clears the id but keeps the name
   - a member id of the legal team
   - a platform user id; when the user is removed the line keeps the id and the name it copied, as dec.2026-10-29.kept-for-ever-and-only-free-text-masked keeps names (recommended)

   If you say nothing: a platform user id; when the user is removed the line keeps the id and the name it copied, as dec.2026-10-29.kept-for-ever-and-only-free-text-masked keeps names
   This decides: legal-activity.l.who
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-activity-person-ids | <your name> | <yyyy-mm-dd> | <your answer> |`

14. `Legal Intake | Update Field` and `Legal Intake | Change Deal Team` each write the request and then the thread line, as two writes. If the line fails after the field is written, the change stands with nothing on the thread saying so. What should happen? (q.legal-activity-update-field-half-done)

   Options:
   - the field change stands and the line is written again until it lands, so the thread catches up (recommended)
   - the field change is undone and the person is told the change failed
   - nothing: a change with no line is accepted

   If you say nothing: the field change stands and the line is written again until it lands, so the thread catches up
   This decides: legal-activity.legal-intake-update-field.k.part-done, legal-activity.legal-intake-change-deal-team.k.part-done
   Who should answer: the agent team that owns the Legal Intake automations (LB-68), with the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-update-field-half-done | <your name> | <yyyy-mm-dd> | <your answer> |`

15. When a request leaves Waiting, `Legal Intake | Update Field` clears the side it waits on only when that side is the person who asked. A wait on legal or on the other side stays stored after the status has moved on. Should leaving Waiting clear any side? (q.legal-activity-update-field-other-waits)

   Options:
   - yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it (recommended)
   - no: only the requester's wait is cleared, as today
   - the side is kept as a record of the last wait, and screens show it only while the status is Waiting

   If you say nothing: yes: leaving Waiting clears whichever side is stored, and the second line the PM asked for names it
   This decides: legal-activity.legal-intake-update-field~legal-request.s.waiting-on-legal, legal-activity.legal-intake-update-field~legal-request.s.waiting-on-counterparty
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-activity-update-field-other-waits | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-comment

16. A thread stores four kinds of person id: its author, each person mentioned, each reply's author and its assignee. Only the assignee is declared, as a tenant user, and not enforced. What do the other three name, and what happens to a thread when that user is removed from the tenant? (q.legal-comment-person-ids)

   Options:
   - all four are platform user ids
   - a removed user leaves the thread as it was, with the names it copied (recommended)
   - all four are platform user ids, and a removed user is cleared from the assignee only
   - they are member ids of the legal team
   - all four are platform user ids; a removed user leaves the thread as it was, with the names it copied (recommended)

   If you say nothing: all four are platform user ids; a removed user leaves the thread as it was, with the names it copied
   This decides: legal-comment.l.author, legal-comment.l.mentions, legal-comment.l.reply-author, legal-comment.l.assignee
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-comment-person-ids | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-document

17. A document stores three ids the store does not declare as keys: who last edited it (`lastEdited.userId`), its signature envelope (`signing.envelopeId`) and its editable doc (`artifactId`). What does each name? (q.legal-document-outside-ids)

   Options:
   - a platform user id, the signing provider's own envelope handle, and the platform's doc artifact
   - none is a record of this app, so each stays as data (recommended)
   - the same, except that the envelope id names one of the request's signature requests
   - leave all three unread until documents come into the book
   - a platform user id, the signing provider's own envelope handle, and the platform's doc artifact; none is a record of this app, so each stays as data (recommended)

   If you say nothing: a platform user id, the signing provider's own envelope handle, and the platform's doc artifact; none is a record of this app, so each stays as data
   This decides: legal-document.l.last-edited-by, legal-document.l.signing-envelope, legal-document.l.artifact
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-document-outside-ids | <your name> | <yyyy-mm-dd> | <your answer> |`

18. A request's `source` is a closed list of channels; a document's `source` is plain text. What does a document's source hold, and should it be a closed list too? (q.legal-document-source-values)

   Options:
   - read what the `Legal Document
   - …` automations write when documents come into the book, and make it a closed list of those values (recommended); leave it as plain text; rename it, so one stored name does not mean two things
   - read what the `Legal Document | …` automations write when documents come into the book, and make it a closed list of those values (recommended)

   If you say nothing: read what the `Legal Document | …` automations write when documents come into the book, and make it a closed list of those values
   This decides: legal-document.conflict.source-is-text
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-document-source-values | <your name> | <yyyy-mm-dd> | <your answer> |`

19. Each version of a document carries maps the store declares no keys for: who made it, a drive item, a comparison, an approval, and the lists it was sent in. Which of these hold ids, and of what? (q.legal-document-version-ids)

   Options:
   - read the `Legal Document
   - …` automations when documents come into the book, and write a link row for each id found (recommended); none of them holds an id of this app; each holds a platform user id for a person and nothing else
   - read the `Legal Document | …` automations when documents come into the book, and write a link row for each id found (recommended)

   If you say nothing: read the `Legal Document | …` automations when documents come into the book, and write a link row for each id found
   This decides: legal-document.f.versions
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-document-version-ids | <your name> | <yyyy-mm-dd> | <your answer> |`

#### legal-request

20. The deal and the contact each carry a `crmId`. Nothing in the export reads one. Are they handles of the outside CRM only, or ids of a record this app keeps? (q.legal-request-crm-ids)

   Options:
   - handles of the outside CRM only, so each is data and not a link into this app (recommended)
   - the deal's id names a row of `OBJ_lb_deal`, and the contact's names nothing in this app
   - both name records this app keeps

   If you say nothing: handles of the outside CRM only, so each is data and not a link into this app
   This decides: legal-request.l.deal-crm, legal-request.l.contact-crm
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-request-crm-ids | <your name> | <yyyy-mm-dd> | <your answer> |`

21. Where a due date came from is plain text on this record, and its description names rule, type_default, manual and agent. The answer to q.obj-lb-request-due-source-when-the-floor-wins was given in the retired record's words, requester, rule and default. Should `dueSource` be a closed list, and with which values? (q.legal-request-due-source-values)

   Options:
   - a closed list of the four values the description names, and the answer is re-read in those words (recommended)
   - a closed list of the retired record's three values
   - leave it as plain text

   If you say nothing: a closed list of the four values the description names, and the answer is re-read in those words
   This decides: legal-request.conflict.due-source-is-text
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.legal-request-due-source-values | <your name> | <yyyy-mm-dd> | <your answer> |`

22. Several fields of a request are plain strings or free maps whose contents the store does not declare. `mainDocumentId` and `playbookId` are plain strings; `Legal Intake | Update Field` stores whatever string it is given for the main document and checks nothing. `linkedTo` is a list of strings. `thread`, `summary`, `firstPass`, `fields`, `sources` and the items of `obligations` declare no keys, and a signature request carries lists of documents and signers with no declared keys. Which of these hold ids, and of what? (q.legal-request-loose-ids)

   Options:
   - `mainDocumentId` names a legal-document, `playbookId` a playbook, `linkedTo` other requests by id, and the free maps hold no ids of this app
   - each is confirmed by reading the automations that write them once LB-103 re-exports them (recommended)
   - the same, except that `linkedTo` holds request numbers rather than ids
   - leave all of them as data with no link until a screen reads one
   - `mainDocumentId` names a legal-document, `playbookId` a playbook, `linkedTo` other requests by id, and the free maps hold no ids of this app; each is confirmed by reading the automations that write them once LB-103 re-exports them (recommended)

   If you say nothing: `mainDocumentId` names a legal-document, `playbookId` a playbook, `linkedTo` other requests by id, and the free maps hold no ids of this app; each is confirmed by reading the automations that write them once LB-103 re-exports them
   This decides: legal-request.l.main-document, legal-request.l.playbook, legal-request.f.thread, legal-request.f.linked-to, legal-request.f.summary, legal-request.f.first-pass, legal-request.f.envelopes, legal-request.f.fields, legal-request.f.obligations, legal-request.f.sources
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-request-loose-ids | <your name> | <yyyy-mm-dd> | <your answer> |`

23. A request stores five kinds of person id - the person who asked, each deal-team member, the deal owner, the assignee and each follower - and the store declares none of them as a key except the assignee, which it points at the tenant's users without enforcing it. The code reads the followers as platform user ids (`fe:data/intakeRecords.ts:628 "`followers` holds **platform user ids**"`). What do the five name, and what happens to a request when that user is removed from the tenant? (q.legal-request-person-ids)

   Options:
   - all five are platform user ids
   - when the user is removed the request keeps the id and the name it copied, as dec.2026-10-29.kept-for-ever-and-only-free-text-masked keeps names (recommended)
   - all five are platform user ids, and removing a user clears the id but keeps the copied name
   - they are member ids of the legal team, not platform users, and the store should say so
   - all five are platform user ids; when the user is removed the request keeps the id and the name it copied, as dec.2026-10-29.kept-for-ever-and-only-free-text-masked keeps names (recommended)

   If you say nothing: all five are platform user ids; when the user is removed the request keeps the id and the name it copied, as dec.2026-10-29.kept-for-ever-and-only-free-text-masked keeps names
   This decides: legal-request.l.submitter, legal-request.l.deal-team-member, legal-request.l.deal-owner, legal-request.l.assignee, legal-request.l.followers
   Who should answer: the agent team that owns the Legal Intake automations (LB-68), with the PM, Apoorva Ankit
   Answer line: `| q.legal-request-person-ids | <your name> | <yyyy-mm-dd> | <your answer> |`

24. `Legal Intake | Update Draft` looks for the chat's draft and makes one when it finds none, and then names the chat after it, as separate steps. Two calls in one chat at once could each find no draft and make two; and a run that stores the facts and then fails to name the chat leaves the chat with an old name. What should happen? (q.legal-request-update-draft-same-time)

   Options:
   - one draft per chat is guaranteed by finding it again just before making one, and a failed rename is left for the next call to fix (recommended)
   - the second call is refused while the first runs
   - nothing: two drafts in one chat are accepted

   If you say nothing: one draft per chat is guaranteed by finding it again just before making one, and a failed rename is left for the next call to fix
   This decides: legal-request.legal-intake-update-draft.k.same-time, legal-request.legal-intake-update-draft.k.part-done
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-request-update-draft-same-time | <your name> | <yyyy-mm-dd> | <your answer> |`

#### obj-lb-request

25. What do the values in split_ids point at? The field says they are request numbers of asks made from the same message, and nothing in the code reads or writes it, so the target is not shown anywhere. (q.intake-split-ids-target)

   Options:
   - other requests, by their request number, so the row is a link to this same thing (recommended)
   - a separate record for the one incoming message, with the requests hanging off it
   - nothing stored: a list of numbers kept for a person to read

   If you say nothing: other requests, by their request number, so the row is a link to this same thing
   This decides: obj-lb-request.l.split-from
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.intake-split-ids-target | <your name> | <yyyy-mm-dd> | <your answer> |`

26. Are the thread and message ids inside thread_ref handles of an outside system only, or does this app keep a record of the incoming thread they could point at? (q.intake-thread-ref-target)

   Options:
   - outside handles only, so the pair is data and not a link into this app (recommended)
   - a stored record of the incoming message, held by the Channels part of Settings
   - both, with the outside handle kept beside a stored record

   If you say nothing: outside handles only, so the pair is data and not a link into this app
   This decides: obj-lb-request.l.thread, obj-lb-request.l.thread-message
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.intake-thread-ref-target | <your name> | <yyyy-mm-dd> | <your answer> |`

27. The conversation is the way the walkthrough went through, and it stores nothing. Should the conversation call the create automation, and if so at which moment? (q.obj-lb-request-ai-path-reaches-the-automation)

   Options:
   - the conversation calls the create automation when the person submits, and the number it shows is the stored one (recommended)
   - the conversation keeps its draft in the browser and the person is handed to the form to submit it
   - the conversation stores a draft request on the server from the first answer, and submitting only moves it out of draft

   If you say nothing: the conversation calls the create automation when the person submits, and the number it shows is the stored one
   This decides: The conversation does not reach this automation; obj-lb-request.lb-intake-create-request.t.ai-submit (obj-lb-request.lb-intake-create-request.r.conversation-stores-nothing, obj-lb-request.lb-intake-create-request.t.ai-submit)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-ai-path-reaches-the-automation | <your name> | <yyyy-mm-dd> | <your answer> |`

28. A request page or a list row stays open while somebody else changes the same request, and nothing tells it. The one thing that re-reads request data is a successful write from that same tab, which re-reads every list and detail of the objects it names (`fe:lib/data.ts:202 "Re-read every list and detail of the named objects"`). There is no polling, no subscription and no refetch-on-focus set anywhere in this app, so a screen left open shows what it first read until its own person writes, navigates or reloads. Two of the writes then read from that stale copy and lose the other person's change. Following replaces the whole follower list rather than adding to it (`fe:clavia/intake/common.tsx:206 "value: toggleFollower(r.followers, me)"`), so one person's follow silently unfollows everybody who started following since the page loaded. And the status move's own no-op test reads the stale status (`fe:clavia/intake/common.tsx:159 "if (statusOf(r) === status) return false"`), so it cannot tell that the status has already been moved and writes the move again. Typed text is safe either way: unsaved edits live in the screen's own state, which a re-read does not touch. What should an open screen do when another person changes the record on it? (q.obj-lb-request-another-writer-changes-it-while-open)

   Options:
   - the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes (recommended)
   - every write that replaces a list is turned into an add or a remove at the server, so a stale copy cannot lose another person's change, and the screen is otherwise left to go stale
   - the screen follows the record and redraws whenever anybody writes to it, leaving unsaved text alone
   - nothing changes: a screen goes stale until its own person writes, and a follower lost that way is accepted

   If you say nothing: the screen re-reads the record when it comes back into view and when what it holds is more than a few seconds old, and a write that replaces a whole list reads that list fresh immediately before it writes
   This decides: obj-lb-request.assign.k.changed-while-open, obj-lb-request.follow.k.changed-while-open, obj-lb-request.lb-intake-change-status.k.changed-while-open, obj-lb-request.lb-intake-check-details.k.changed-while-open, obj-lb-request.lb-intake-route-request.k.changed-while-open
   Who should answer: the PM, Apoorva Ankit, with whoever owns the Intake screens
   Answer line: `| q.obj-lb-request-another-writer-changes-it-while-open | <your name> | <yyyy-mm-dd> | <your answer> |`

29. The routing rules decide who owns a request, and a picker lets a person decide instead. When somebody picks an owner by hand and the routing rules are then run again, which wins? Today the routing run always wins: obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee answers new-for-all with status today, under obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins. Options 1 and 3 both overturn that row, so answering this question changes the route page as well as this one. (q.obj-lb-request-assign-beats-the-rules)

   Options:
   - a hand-picked owner is kept, and running the rules again leaves it alone unless somebody asks for it to be overwritten
   - the rules always win when they are run, and the hand-picked owner is overwritten
   - a hand-picked owner is kept and the rules may still change the handling and the due date (recommended)

   If you say nothing: a hand-picked owner is kept and the rules may still change the handling and the due date
   This decides: Picking a person points the request at them and logs it; The same picker takes a request off somebody; obj-lb-request.assign.k.same-time; obj-lb-request.assign~obj-lb-request.l.assignee; obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee; The first rule in order whose every condition fits decides (obj-lb-request.assign.r.points-it-at-the-person-picked, obj-lb-request.assign.r.unassign-is-the-same-control, obj-lb-request.assign.k.same-time, obj-lb-request.assign~obj-lb-request.l.assignee, obj-lb-request.lb-intake-route-request~obj-lb-request.l.assignee, obj-lb-request.lb-intake-route-request.r.first-rule-that-fits-wins)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-assign-beats-the-rules | <your name> | <yyyy-mm-dd> | <your answer> |`

30. Who may a request be given to? The walkthrough says the picker searches the legal team and says nothing about who else might appear in it. The member record carries a side, so the side is testable; nothing tests it today, because nothing picks an owner at all. Who may do the picking is settled by this page's who_may and by obj-lb-request.r.who-may, not here. (q.obj-lb-request-assign-who-may-be-picked)

   Options:
   - any member on the legal side, and the picker offers nobody else (recommended)
   - any member on the legal side, and a legal admin may also pick somebody outside it, recorded as an override
   - any member at all, on the grounds that who may work a request is a matter for the people in it and not for a stored test

   If you say nothing: any member on the legal side, and the picker offers nobody else
   This decides: Only somebody on the legal side may be given a request; obj-lb-request.assign.x.a-requester-cannot-be-given-it (obj-lb-request.assign.r.only-the-legal-side-may-be-picked, obj-lb-request.assign.x.a-requester-cannot-be-given-it)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-assign-who-may-be-picked | <your name> | <yyyy-mm-dd> | <your answer> |`

31. Four of the five intake automations resolve the acting member and refuse somebody who may not touch the request. This one does not, so anybody signed in can run it on any request and change what it stores. Should it be gated like the others? (q.obj-lb-request-check-details-gate)

   Options:
   - gate it like the others, and refuse a caller who may not touch the request (recommended)
   - leave it ungated, because it only rewrites a list it worked out itself from the request
   - leave it ungated when the create automation calls it, and gate it when a person calls it from a screen

   If you say nothing: gate it like the others, and refuse a caller who may not touch the request
   This decides: This one run never asks who is calling it; obj-lb-request.lb-intake-check-details.k.who-may (obj-lb-request.lb-intake-check-details.r.runs-without-resolving-the-actor, obj-lb-request.lb-intake-check-details.k.who-may)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-check-details-gate | <your name> | <yyyy-mm-dd> | <your answer> |`

32. A due date of zero skips the date test: it is neither refused nor stored, and the request gets the provisional date under a source saying nobody asked. Zero is both a real instant and the usual way a caller says no date. Which should it mean? (q.obj-lb-request-create-due-zero)

   Options:
   - no date: carry on as today, and say so in the connector contract so nobody sends zero meaning the epoch (recommended)
   - a bad date: refuse it, so a caller that meant no date has to leave the field out
   - a date: store it and record the requester as the source, which makes a nonsense due date visible rather than silent

   If you say nothing: no date: carry on as today, and say so in the connector contract so nobody sends zero meaning the epoch
   This decides: A payload the object cannot hold is refused before anything is written; A date the caller gives wins over the provisional one; obj-lb-request.lb-intake-create-request.x.due-of-zero (obj-lb-request.lb-intake-create-request.r.refuses-a-bad-payload, obj-lb-request.lb-intake-create-request.r.due-date-and-where-it-came-from, obj-lb-request.lb-intake-create-request.x.due-of-zero)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-create-due-zero | <your name> | <yyyy-mm-dd> | <your answer> |`

33. The decided answer is that a failed submission undoes everything it wrote. One run writes four stored things and then calls two further automations, and nothing in the saved definitions rolls a write back. Can the platform undo a run that has already written, and if not, what should stand in for an undo? (q.obj-lb-request-create-undo-is-achievable)

   Options:
   - yes, the platform can roll the whole run back, and the rule is built as decided
   - no: the run deletes what it wrote itself, in reverse order, before it reports the failure (recommended)
   - no: the request is written last, after the documents and the thread entry, so a failure before that point leaves nothing a person can see

   If you say nothing: no: the run deletes what it wrote itself, in reverse order, before it reports the failure
   This decides: A run that cannot finish leaves nothing stored; obj-lb-request.lb-intake-create-request.k.part-done (obj-lb-request.lb-intake-create-request.r.a-failed-run-leaves-nothing-behind, obj-lb-request.lb-intake-create-request.k.part-done)
   Who should answer: whoever builds the automations, with the PM
   Answer line: `| q.obj-lb-request-create-undo-is-achievable | <your name> | <yyyy-mm-dd> | <your answer> |`

34. Who may delete a request? The walkthrough showed Delete on every row of the list and on every request menu, with nothing said about who sees it. (q.obj-lb-request-delete-who-may)

   Options:
   - a legal admin only (recommended)
   - a legal admin, and the lawyer the request is assigned to
   - anybody who may touch the request, which includes the person who asked, for their own request only

   If you say nothing: a legal admin only
   This decides: Only a legal admin may delete a request; obj-lb-request.delete.k.who-may (obj-lb-request.delete.r.only-an-admin-deletes, obj-lb-request.delete.k.who-may)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-delete-who-may | <your name> | <yyyy-mm-dd> | <your answer> |`

35. The answer above makes the due source record who answered rather than where the stored number came from: when the floor bites, the source says the requester and the stored date is the rule's. That was chosen deliberately, so that the detail check stops asking for a date somebody has already given. The cost is that nobody auditing how a due date was set can read it off this field any more. How should the stored date's real origin be recorded? (q.obj-lb-request-due-source-hides-the-real-origin)

   Options:
   - a fourth value on the due source, for a date the requester asked for that the floor moved, so the one field still says where the number came from
   - a second field holding the date the person actually asked for, beside the stored one, leaving the source to say who answered (recommended)
   - nothing more: the activity thread already says which rule fitted and what it set, and that is the audit trail

   If you say nothing: nothing more: the activity thread already says which rule fitted and what it set, and that is the audit trail
   This decides: The rule's working days are a floor the requester may exceed and never undercut; obj-lb-request.f.due-source; kind.obj-lb-request-due-source.requester (obj-lb-request.lb-intake-route-request.r.a-date-the-requester-asked-for-is-kept, obj-lb-request.f.due-source, kind.obj-lb-request-due-source.requester)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-due-source-hides-the-real-origin | <your name> | <yyyy-mm-dd> | <your answer> |`

36. What does a follower actually get, and where? The walkthrough says Follow is how you get updates on a request, and nothing says which updates or by what route. (q.obj-lb-request-follow-what-arrives)

   Options:
   - the same updates the person who asked gets: picked up, waiting on you, and done (recommended)
   - every activity entry that is not an internal note
   - only a status move, and nothing about documents or messages

   If you say nothing: the same updates the person who asked gets: picked up, waiting on you, and done
   This decides: The same item takes the mark off again; obj-lb-request.follow.k.outside (obj-lb-request.follow.r.the-same-control-stops-following, obj-lb-request.follow.k.outside)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-follow-what-arrives | <your name> | <yyyy-mm-dd> | <your answer> |`

37. Every write from an Intake screen is a call that leaves the browser and takes time, and what the screen does with a second press meanwhile is not one answer but five. Nothing is ever locked record-wide or page-wide: each control holds its own busy flag, so a running follow leaves the status control, the assignee picker and the composer on the same request all live. Adding a stakeholder is the only place where a whole sub-form goes dead, text boxes included (`fe:clavia/intake/RequestPage.tsx:1158 "disabled={teamPending || assigning}"`). The submit form disables its button and tests the flag again in the handler before it calls (`fe:clavia/intake/RequestForm.tsx:142 "if (!can || isPending) return"`), while its own fields stay typeable and Cancel stays live. Follow, the assignee picker, the status control and Check again disable their own button only and test nothing in the handler, so a second route in through a dropdown's items is unguarded (`fe:clavia/intake/common.tsx:235 "disabled={isPending}"`). Re-routing disables nothing at all and guards in the handler alone, deliberately, because the menu closes on select and a label nobody can see is no label (`fe:clavia/intake/RequestPage.tsx:524 "if (!r || routing) return"`). And Mark as Completed on a list row throws its busy flag away altogether, so nothing on screen changes and a second press starts a second move (`fe:clavia/intake/IntakeListScreen.tsx:114 "const { move } = useStatusMove(index)"`). What should a screen do with new input while its own call is still running? (q.obj-lb-request-input-while-a-call-runs)

   Options:
   - each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice (recommended)
   - the whole record goes dead while any write on it runs, and the screen shows one busy state rather than each control showing its own
   - new input is held and sent when the call ends, so nothing a person did is lost and nothing is sent twice
   - nothing changes: a second press starts a second call, and the automations are left to make a repeat harmless

   If you say nothing: each control keeps its own busy state, as today, and every handler tests that flag again before it calls, so a press that slips past a missing disabled state is dropped instead of sent twice
   This decides: obj-lb-request.assign.k.input-while-busy, obj-lb-request.follow.k.input-while-busy, obj-lb-request.lb-intake-change-status.k.input-while-busy, obj-lb-request.lb-intake-check-details.k.input-while-busy, obj-lb-request.lb-intake-create-request.k.input-while-busy, obj-lb-request.lb-intake-route-request.k.input-while-busy
   Who should answer: the PM, Apoorva Ankit, with whoever owns the Intake screens
   Answer line: `| q.obj-lb-request-input-while-a-call-runs | <your name> | <yyyy-mm-dd> | <your answer> |`

38. A member's name is kept for ever and nothing erases it. The name a status row holds sits in a field of its own, and the name composed into the routing sentence sits inside free words where no field marks it, so a former employee's name is in every request they ever touched and no operation in the book or the code takes it out. Staff have erasure rights of their own, and the only erasure that exists is a legal admin deleting the whole request. How does a member's name leave the record when that member must be erased? This got harder on 2026-10-29, and the recommended option below no longer answers it. People are now copied into the rows rather than pointed at: the request carries the submitter as a map of platform user id, name, email address and team, and every activity row carries who acted as a map of id and name. Building a name at read time from the member record reaches none of that — there is no reference left to build from, the copies are the record, and an email address on every request row is a second kind of personal value the option was never framed against. q.obj-lb-request-embedded-people-kept-for-ever settled that all of it is kept and that the exposure is accepted; it left this question open, and an option that erases anything at all now has to reach a map on a request row, a map on every thread entry and a name inside a sentence. (q.obj-lb-request-member-name-erasure)

   Options:
   - an erase of its own: given a member, the system finds every row holding their name and blanks the name while leaving the rest of the row, including the name inside a routing sentence
   - stop storing the name and build it at read time from the member record, so erasing the member erases the name everywhere at once (recommended)
   - nothing is built: a member who must be erased is met by deleting every request they touched, which takes those requests away from everybody else too

   If you say nothing: an erase of its own: given a member, the system finds every row holding their name and blanks the name while leaving the rest of the row, including the name inside a routing sentence
   This decides: A history row keeps every name for ever, and masks its free text once the request is done; obj-lb-request.keep.for-ever; obj-lb-request.history.status-moves; obj-lb-request.history.routed (obj-lb-request.r.history-keeps-its-names-and-masks-free-text, obj-lb-request.keep.for-ever, obj-lb-request.history.status-moves, obj-lb-request.history.routed)
   Who should answer: the PM, Apoorva Ankit, with whoever owns records in legal
   Answer line: `| q.obj-lb-request-member-name-erasure | <your name> | <yyyy-mm-dd> | <your answer> |`

39. The run reads at most two hundred routing rules that are switched on. Past that a rule can never fit, and the request reads as though no rule existed for it. Is two hundred a product limit or a read cap to be removed? (q.obj-lb-request-route-rule-read-cap)

   Options:
   - a read cap to remove: page through every rule that is switched on (recommended)
   - a product limit to state and enforce, refusing a two hundred and first rule from being switched on
   - leave the cap and warn on the Routing rules page when more than two hundred are switched on

   If you say nothing: a read cap to remove: page through every rule that is switched on
   This decides: Only the first two hundred rules that are switched on are ever read; obj-lb-request.lb-intake-route-request.x.the-two-hundred-and-first-rule (obj-lb-request.lb-intake-route-request.r.reads-at-most-two-hundred-rules, obj-lb-request.lb-intake-route-request.x.the-two-hundred-and-first-rule)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-route-rule-read-cap | <your name> | <yyyy-mm-dd> | <your answer> |`

40. A stakeholder is to take part in the conversation freely, and the page they would take part on is the requester view, which has no authority check of its own: its route sits outside the shell and its activity read filters on the request alone, so anybody holding a request number already sees every row. Granting a third kind of person a seat there widens who reaches that page. Must the boundary be fixed before a stakeholder is given one? (q.obj-lb-request-stakeholder-boundary-first)

   Options:
   - yes: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it (recommended)
   - yes, and further: a stakeholder takes part on the request page rather than the requester view, so no new person is sent to an ungated page
   - no: give stakeholders a seat now and fix the boundary as its own piece of work

   If you say nothing: yes: the requester view resolves who is asking and refuses a stranger before any stakeholder is given a seat on it
   This decides: A stakeholder takes part on the requester's side of the thread and sees nothing else (obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-stakeholder-boundary-first | <your name> | <yyyy-mm-dd> | <your answer> |`

41. The masking is the free text only, named as the words a requester typed and the bodies of messages. The request carries four more personal values the answer does not reach: the address typed over the counterparty's own, the AI summary and its bullets, which name the people the request is about in Clavia's words rather than the requester's, the people copied on a signature request, and the seeded source state, which holds a whole request's people and activity verbatim. Which of those does the masking reach? (q.obj-lb-request-what-else-is-masked-at-completion)

   Options:
   - all of them: anything personal on the request is masked once it is done, and the named two were examples rather than the list (recommended)
   - the typed address and the seeded source state as well, because both hold words a person typed, and not the AI summary, which is the record of what Clavia decided
   - only the two named, and the other four stay for ever like a member's name

   If you say nothing: only the two named, and the other four stay for ever like a member's name
   This decides: A history row keeps every name for ever, and masks its free text once the request is done; obj-lb-request.keep.for-ever; obj-lb-request.f.source-json; obj-lb-request.f.ai-summary-intro; obj-lb-request.f.address (obj-lb-request.r.history-keeps-its-names-and-masks-free-text, obj-lb-request.keep.for-ever, obj-lb-request.f.source-json, obj-lb-request.f.ai-summary-intro, obj-lb-request.f.address)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-what-else-is-masked-at-completion | <your name> | <yyyy-mm-dd> | <your answer> |`

#### obj-lb-request-activity

42. The run writes the activity row first and then stamps the request as updated. If it stops between the two, the timeline has the post and the request's updated moment is behind it. What should a half-finished run leave? (q.obj-lb-request-activity-half-written)

   Options:
   - the row stands and the stamp is retried, because a post that is on the timeline is the thing that matters (recommended)
   - the two writes go together, so a failed stamp takes the row back out
   - the stamp is dropped from this action, and the request's updated moment is worked out from the newest row on its timeline

   If you say nothing: the row stands and the stamp is retried, because a post that is on the timeline is the thing that matters
   This decides: obj-lb-request-activity.lb-intake-post-activity.k.part-done
   Who should answer: the PM, Apoorva Ankit, with whoever owns the automations
   Answer line: `| q.obj-lb-request-activity-half-written | <your name> | <yyyy-mm-dd> | <your answer> |`

43. Posting leaves the browser and takes time, and the two composers answer a second send differently. The request page's composer turns its send button off while the post runs but leaves the box typeable and Enter wired to send (`fe:clavia/intake/RequestPage.tsx:1014 "disabled={!note.trim() || posting}"`, `fe:clavia/intake/RequestPage.tsx:1008 "if (e.key === 'Enter' && !e.shiftKey)"`), and the handler behind both tests only that there are words, so Enter pressed during a post in flight starts a second one with the same words — the box is cleared on success and not before. The kind buttons stay live through it too, and the mark that decides who may read the row follows the kind. The requester view's Send Answer turns off the same way and does test the flag again in its handler (`fe:clavia/intake/RequesterPortal.tsx:156 "if (!body || isPending) return"`), so the same press is dropped there rather than sent. What should a composer do with a second send while the first is still running? (q.obj-lb-request-activity-input-while-a-call-runs)

   Options:
   - the box and Enter go dead with the button while the post runs, and the handler tests the flag again, so one press is one row wherever it is pressed (recommended)
   - the handler test alone is added to the request page's composer, matching the requester view, and the box stays typeable
   - the second send is held and posted when the first finishes, so nothing typed is lost
   - nothing changes: two presses may write two rows, and a duplicate entry is left for whoever reads the thread

   If you say nothing: the box and Enter go dead with the button while the post runs, and the handler tests the flag again, so one press is one row wherever it is pressed
   This decides: obj-lb-request-activity.lb-intake-post-activity.k.input-while-busy
   Who should answer: the PM, Apoorva Ankit, with whoever owns the Intake screens
   Answer line: `| q.obj-lb-request-activity-input-while-a-call-runs | <your name> | <yyyy-mm-dd> | <your answer> |`

44. Seven automations write activity rows and build the primary key three ways. Two of them add the clock and can never collide; the routing run builds the request key and the order number alone, so two runs at once compute the same key and one row cannot be stored. What shape should the key be? Two other questions can each decide this same mechanism and should be answered together with it, not apart from it: q.obj-lb-request-activity-seq-collides, whose recommended answer is a unique index on the request and the order number, which only works if no writer puts the clock in the key; and q.obj-lb-request-route-same-time, one of whose options puts the clock in the key in its own words. Answering any one of the three alone can leave the other two saying something different. (q.obj-lb-request-activity-key-shape)

   Options:
   - one shape for every writer, the request or contract key with the order number and the clock, so no two runs can ever collide (recommended)
   - one shape with no clock, and a retry on the write when the key is taken, so the key stays the short readable handle the store's help text declares
   - the store hands out the key, and no automation builds one
   - leave the three shapes as they are, and let the routing run lose a row when two people route at once

   If you say nothing: one shape for every writer, the request or contract key with the order number and the clock, so no two runs can ever collide
   This decides: One primary key, three constructions, and only one of them was safe against two runs at once — superseded; obj-lb-request-activity.conflict.key-shape; obj-lb-request-activity.f.activity-key (obj-lb-request-activity.r.key-is-built-three-ways, obj-lb-request-activity.conflict.key-shape, obj-lb-request-activity.f.activity-key)
   Who should answer: the PM, Apoorva Ankit, with whoever owns the automations
   Answer line: `| q.obj-lb-request-activity-key-shape | <your name> | <yyyy-mm-dd> | <your answer> |`

45. The `links` field is titled "Linked requests" and holds a list of plain strings. Which records do those strings name, and by which handle? Nothing in the app fills the field today, and the inventory gives it no target. (q.obj-lb-request-activity-links-target)

   Options:
   - request keys of obj-lb-request, the same handle people say out loud (recommended)
   - stored row ids of obj-lb-request
   - activity keys of other rows in this same table
   - anything the caller passes, with no target promised

   If you say nothing: request keys of obj-lb-request, the same handle people say out loud
   This decides: obj-lb-request-activity.l.links, obj-lb-request-activity.f.links
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-links-target | <your name> | <yyyy-mm-dd> | <your answer> |`

46. The walkthrough's comment box lets you name a colleague with an at sign while writing an internal note. The live box is a plain text area with nothing of the kind. What should naming a colleague do? (q.obj-lb-request-activity-mentions)

   Options:
   - the box offers the legal team and the deal team to pick from, the name is stored in the words, and the person named is told, as the prototype's own comment box does (recommended)
   - the box offers names to pick from and stores them, and nobody is told, so the name is only something to read
   - nothing: the box stays plain text and an at sign is just a character

   If you say nothing: the box offers the legal team and the deal team to pick from, the name is stored in the words, and the person named is told, as the prototype's own comment box does
   This decides: Naming a colleague in a note is not settled (obj-lb-request-activity.lb-intake-post-activity.r.mentions)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-mentions | <your name> | <yyyy-mm-dd> | <your answer> |`

47. "Internal notes are never sent" rests on one boolean on one row. LB-85 has since moved the requester view's read behind that boolean, so an unmarked row no longer leaves the server — the first of the options below is what the code does now, taken by the developers rather than chosen as the product's rule. What is still to settle is which of the four the product means, because the flag is written by several automations and only one of them reads a kind, and because the view is still served by the same general read as every other screen rather than by a call of its own. Should the mark plus that one clause be the whole boundary? (q.obj-lb-request-activity-portal-is-the-only-boundary)

   Options:
   - the read for the requester view asks the server for marked rows only, so an unmarked row never leaves the server (recommended)
   - the flag stays the only test, and a proof is written that posts one note and checks it is not in the read
   - the requester view is served by its own call that returns only the fields and rows a requester may have
   - nothing changes: the flag and the browser filter are enough

   If you say nothing: the read for the requester view asks the server for marked rows only, so an unmarked row never leaves the server
   This decides: One flag decides who may read it; The requester view asks the server for the marked rows only; obj-lb-request-activity.c.requester-may-see (obj-lb-request-activity.lb-intake-post-activity.r.portal-comes-from-the-kind, obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows, obj-lb-request-activity.c.requester-may-see)
   Who should answer: the PM, Apoorva Ankit, with whoever owns the app's reads
   Answer line: `| q.obj-lb-request-activity-portal-is-the-only-boundary | <your name> | <yyyy-mm-dd> | <your answer> |`

48. A timeline read returns the 200 oldest rows and no more. On a long request the newest entries — including a reply the person who asked is waiting on — reach no screen, and nothing says they are missing. What should a read promise? (q.obj-lb-request-activity-read-cap)

   Options:
   - page through the whole timeline, newest page first, so nothing is ever out of reach (recommended)
   - keep one read but take the 200 newest rows instead of the oldest, and say on screen that older entries are not shown
   - raise the cap to a number no real request reaches and warn in the logs when one gets near it
   - leave the cap as it is, and say nothing: a request with 200 entries is not a case the product serves

   If you say nothing: page through the whole timeline, newest page first, so nothing is ever out of reach
   This decides: A timeline read takes the newest 50, and a control asks for the ones before them (obj-lb-request-activity.r.read-caps-at-200)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-read-cap | <your name> | <yyyy-mm-dd> | <your answer> |`

49. The walkthrough says the person who asked hears back where they asked, and that internal notes never do. Posting a reply today writes a row and sends nothing. Should posting a reply send it to the channel the ask arrived on? (q.obj-lb-request-activity-reply-goes-back-to-the-thread)

   Options:
   - yes: a reply is sent back to the original thread, and a comment and a note never are (recommended)
   - yes, but only the three moments the walkthrough names: when legal picks it up, when legal is waiting on the requester, and when it is done
   - no: the requester view is the only place a reply is read, and the acknowledgement already carries its link
   - the person posting chooses, with sending back as what the box does unless they say otherwise

   If you say nothing: yes: a reply is sent back to the original thread, and a comment and a note never are
   This decides: A reply is written, not sent (obj-lb-request-activity.lb-intake-post-activity.r.sends-nothing-outward)
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-reply-goes-back-to-the-thread | <your name> | <yyyy-mm-dd> | <your answer> |`

50. Two posts landing together are given the same order number, because the number is the highest one read plus one. A comment in the screen code names ticket LB-52 as the open fix; nothing that runs names it, and the book could not confirm from the code that the ticket exists, so read the ticket as the comment's word and not as a commitment. What should the order number promise? Two things to weigh first. A unique index only works if no writer puts the clock in the key, and two of the seven writers do, so this question, q.obj-lb-request-activity-key-shape and q.obj-lb-request-route-same-time decide one mechanism between them and should be answered together. And making the number unique would leave the second and third tiebreaks of obj-lb-request-activity.r.ordered-by-seq, the clock and the row id, as dead letter. (q.obj-lb-request-activity-seq-collides)

   Options:
   - a unique index on request and order number, so the second write is refused and tried again with the next number (recommended; this is what the code comment says LB-52 covers, unconfirmed) (recommended)
   - the number is taken from a counter the store keeps, so two writes can never share one
   - the number stops being a promise, and the timeline is ordered by the clock alone, with the number kept only for reading
   - nothing changes: two rows may share a number and the clock breaks the tie, which is what the two writers that put the clock in the key already rely on

   If you say nothing: a unique index on request and order number, so the second write is refused and tried again with the next number
   This decides: The order number was read and then added to, so two posts could collide — superseded; The order was `seq`, then `at`, then the row id — superseded (obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one, obj-lb-request-activity.r.ordered-by-seq)
   Who should answer: the PM, Apoorva Ankit, with whoever owns LB-52
   Answer line: `| q.obj-lb-request-activity-seq-collides | <your name> | <yyyy-mm-dd> | <your answer> |`

51. May the `what` line of a timeline row name a person, as the walkthrough's entries do ("wrote to Tom")? Today every writer picks `what` from a fixed set of sentences, so the field is marked not personal and is copied into the history row freely. (q.obj-lb-request-activity-what-names-people)

   Options:
   - no: `what` stays a fixed sentence, and any name goes in to_name or who_label, which are already marked personal (recommended)
   - yes: `what` may name a person, and the field is marked personal, which brings it under the same keeping period as the message
   - yes, and the name is filled in by the screen at reading time from to_name, so the stored line still carries none

   If you say nothing: no: `what` stays a fixed sentence, and any name goes in to_name or who_label, which are already marked personal
   This decides: obj-lb-request-activity.conflict.what-names-people, obj-lb-request-activity.f.what
   Who should answer: the PM, Apoorva Ankit
   Answer line: `| q.obj-lb-request-activity-what-names-people | <your name> | <yyyy-mm-dd> | <your answer> |`

### Part 9: settings

#### legal-intake-settings

52. Four maps on the settings row declare no keys: `automationIds`, `signing`, `channels` and `design`. Which hold ids of other records, and is the settings row's `signing` the same shape as a document's? (q.legal-intake-settings-free-json)

   Options:
   - read `Legal Intake
   - Settings` once LB-103 re-exports it, write a link row for each id it stores, and give the settings `signing` its own name if its shape is not a document's (recommended); none of them holds an id of a record of this app, and `automationIds` holds platform automation ids only; leave them unread until the Settings part is written
   - read `Legal Intake | Settings` once LB-103 re-exports it, write a link row for each id it stores, and give the settings `signing` its own name if its shape is not a document's (recommended)

   If you say nothing: read `Legal Intake | Settings` once LB-103 re-exports it, write a link row for each id it stores, and give the settings `signing` its own name if its shape is not a document's
   This decides: legal-intake-settings.f.automation-ids, legal-intake-settings.f.signing, legal-intake-settings.f.channels, legal-intake-settings.f.design, legal-intake-settings.conflict.signing-name
   Who should answer: the agent team that owns the Legal Intake automations (LB-68)
   Answer line: `| q.legal-intake-settings-free-json | <your name> | <yyyy-mm-dd> | <your answer> |`

## Answered, not yet carried into the book

None.
