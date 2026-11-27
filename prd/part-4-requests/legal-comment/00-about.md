---
id: legal-comment
kind: thing
title: Legal comment
part: part-4-requests
features: [feat.intake-documents, feat.every-version-editable]
stored_as: legal_comment
parent: none
held_by: []
runs: no
status: draft
old_ids: [legal-comment.r.a-name-an-edit-takes-out-stays-mentioned -> legal-comment.r.an-edit-replaces-the-mentions, legal-comment.x.an-edit-that-drops-roger-keeps-him -> legal-comment.x.an-edit-that-drops-roger-takes-him-off]
---

# Legal comment

## 1. What it is
A comment thread on one version of a request document: the quoted words it is about, who it is for,
who has it, and the replies
(`be:entities/ENTITY_TYPE/legal_comment_11.json "columnCounts"`).
One row is a whole thread — the first comment and every reply to it live in the same row, the
replies as a list inside it — so a reply is not a record of its own and has no id the store issued.

One automation owns it. `Legal Intake | Change Comment` starts a thread, replies to one, resolves it,
reopens it, sets its status, edits it, deletes it, edits or deletes a single reply, and hands a
thread to someone or to nobody
(`be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "op must be reply, resolve, reopen, status, edit, delete, editReply, deleteReply or assign"`).
Two more automations read the object and none other writes it.

**This was true when first written, and no longer is.** `LB-162` has since wired `CommentsPane` into
the request page for real, calling `Legal Intake | Change Comment` to reply, resolve, reopen and
assign (`fe:clavia/intake/RequestPage.tsx "CommentsPane"`, q.legal-comment-word-sync-scope). The
PM has since confirmed the feature is in (pm:answers.md "in — wire it up"), and this book's own
[sync-comment](sync-comment.md) action builds Word/Google sync on top under
dec.2026-10-31.comment-word-sync-in-full. What is not yet re-verified is whether `create`, `edit`,
`delete`, `editReply` and `deleteReply` — the operations `CommentsPane` is not known to call — still
have no caller; see `f.comment-action-table-rows-need-a-caller-pass` and
legal-comment.conflict.no-screen-reaches-it. Comments ride on documents, which
dec.2026-10-28.intake-documents-out had put out of this book's scope and
dec.2026-10-30.intake-documents-back-in brought back; what the first decision was weighed against was
a message with nothing behind it, and this is a real store, now with a real caller on at least part
of it.

**Nothing on the stored object is required.** Its schema declares `"required": []`
(`be:entities/ENTITY_TYPE/legal_comment_11.json "required"`), so the "required" column reads `no`
on every row below; what the automation always fills is said in each meaning instead.

**Selecting words on a drawn Word file (2026-11-13).** While the DOCUMENT_EDITING build switch is off, the default, a version drawn as its Word file cannot be selected in, so a thread there is started from the pane without a quote; with the switch on, the editor's page takes a selection as before. The PM decides in q.legal-comment-view-only-anchored-comments.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-comment.f.request-id | request | `requestId` | id | no | no | legal-comment.l.request | the request the thread belongs to, copied from the document row the comment was started on. The store declares the foreign key and switches the constraint off | be:entities/ENTITY_TYPE/legal_comment_11.json "ENTITY_ID:legal_request" · be:entities/ENTITY_TYPE/legal_comment_11.json "foreignKeyConstraintEnforced" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "Map c = [requestId: str(doc.requestId), documentId: doc.id" |
| legal-comment.f.document-id | document | `documentId` | id | no | no | legal-comment.l.document | the document the thread is on, taken from the row the automation has just read. The store declares the foreign key and switches the constraint off | be:entities/ENTITY_TYPE/legal_comment_11.json "ENTITY_ID:legal_document" · be:entities/ENTITY_TYPE/legal_comment_11.json "foreignKeyConstraintEnforced" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "return [ok: false, error: 'no such document']" |
| legal-comment.f.version | version | `version` | number | no | no | n/a: not an id | which version of the document the thread hangs on. The caller may name it; when they do not, the automation takes the document's current version, and failing that 1. It is never changed afterwards, so a thread stays attached to the version it was written against even after a newer one is saved | be:entities/ENTITY_TYPE/legal_comment_11.json "version" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "int v = (p.version instanceof Number) ? (p.version as int) : ((doc.currentVersion instanceof Number) ? doc.currentVersion as int : 1)" |
| legal-comment.f.quote | quoted words | `quote` | text | no | no | n/a: not an id | the words of the document the comment is about, cut to the first 400 characters. It is marked not personal because it is text of a contract rather than anything a person said about themselves — but it is free text taken out of a document, so nothing guarantees it holds no name; see legal-comment.conflict.nothing-marks-a-comment-internal | be:entities/ENTITY_TYPE/legal_comment_11.json "quote" · be:entities/ENTITY_TYPE/legal_comment_11.json "textarea" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "quote: str(p.quote).take(400)" |
| legal-comment.f.block-id | paragraph | `blockId` | text | no | no | n/a: not an id | which paragraph of the document version the quoted words sit in, as the caller passed it. Nothing checks it against the document | be:entities/ENTITY_TYPE/legal_comment_11.json "blockId" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "blockId: str(p.blockId)" |
| legal-comment.f.clause | clause | `clause` | text | no | no | n/a: not an id | which clause of the contract the comment is about, as the caller passed it. Nothing checks it either | be:entities/ENTITY_TYPE/legal_comment_11.json "clause" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "clause: str(p.clause)" |
| legal-comment.f.author | person | `author` | json | no | yes | legal-comment.l.author | who wrote the first comment of the thread, copied into the row as an object of `userId`, `name`, `email` and `team`. It is a copy and not a pointer, so no change to a member row reaches it, and it is marked personal because two of those keys are a person's own full name and their own email address held in clear. A run the agent made writes `name: 'Clavia'` with the signed-in person kept underneath in `onBehalfOf`. It is also the only authority test the object has: see legal-comment.c.mine and legal-comment.r.only-its-author-may-edit-or-delete-it | be:entities/ENTITY_TYPE/legal_comment_11.json "author" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "Map me = [userId: meId, name: meName, email: meEmail]" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "[name: 'Clavia', agent: true, onBehalfOf: me]" |
| legal-comment.f.text | comment | `text` | text | no | yes | n/a: not an id | the comment itself, free text exactly as it was typed. An empty one is refused, both when the thread is started and when it is edited. It is kept whole and for ever, with nothing masked and nothing erased — see legal-comment.r.a-thread-is-kept-whole-and-for-ever | be:entities/ENTITY_TYPE/legal_comment_11.json "text" · be:entities/ENTITY_TYPE/legal_comment_11.json "textarea" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "if (!text) return [ok: false, error: 'an empty comment']" |
| legal-comment.f.mentions | mentioned | `mentions` | json | no | yes | legal-comment.l.mentions | the people the comment names, each an object of `userId` and `name`. An entry is kept only when one of the two is filled. It is marked personal because a person's own name is stored there. The first mentioned person's name is put in front of the words of the activity line the same run writes. Since version 15 a mention no longer makes that person the assignee | be:entities/ENTITY_TYPE/legal_comment_11.json "mentions" · be:entities/ENTITY_TYPE/legal_comment_11.json "name" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "String to = mentions ? ('@' + str(mentions[0].name) + ' ') : ''" |
| legal-comment.f.assignee | assigned to | `assignee` | id | no | no | legal-comment.l.assignee | who has the thread to answer, as a user id. It is set from the caller's `assignTo` or `assignee` only, never from a mention (since version 15); a reply may move it to somebody else, and `assign` hands it to someone or to nobody. The store declares the reference as the platform's own `USER` table and switches the constraint off | be:entities/ENTITY_TYPE/legal_comment_11.json "assignee" · be:entities/ENTITY_TYPE/legal_comment_11.json "USER" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "if (str(to.userId)) { set('assignee', str(to.userId)); set('assigneeName', str(to.name)) }" |
| legal-comment.f.assignee-name | assigned to, in words | `assigneeName` | text | no | yes | n/a: not an id | the name of whoever has the thread, copied in beside their id. It is a person's own name held as text, which is why it is marked personal, and it is a copy: nothing re-reads it from a member row and nothing takes it out again | be:entities/ENTITY_TYPE/legal_comment_11.json "assigneeName" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "c.assignee = str(asg.userId); c.assigneeName = str(asg.name)" |
| legal-comment.f.status | status | `status` | choice | no | no | n/a: not an id | where the thread stands: open, replied or resolved. The three stored values are the states in section 3. A new thread opens at open, a reply moves it to replied, and the resolve and reopen operations move it the two ways between resolved and open; an operation of its own may also set any of the three directly | be:entities/ENTITY_TYPE/legal_comment_11.json "status" · be:entities/ENTITY_TYPE/legal_comment_11.json "oneOf" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "if (!(str(p.status) in ['open', 'replied', 'resolved'])) return [ok: false, error: 'status must be open, replied or resolved']" |
| legal-comment.f.replies | replies | `replies` | json | no | yes | legal-comment.l.reply-author | every reply in the thread, as a list inside the row. Each one carries an id the automation makes from the clock, the author as the same four-key person object as legal-comment.f.author, the typed words, the moment and whether it has been edited. It is marked personal because every reply holds its author's own name and email address beside free text they typed. A reply is not a row of its own, so the store issued none of these ids and nothing indexes them | be:entities/ENTITY_TYPE/legal_comment_11.json "replies" · be:entities/ENTITY_TYPE/legal_comment_11.json "author" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "Map rep = [id: 'r' + now, author: by, text: str(p.text), at: now, edited: false]" |
| legal-comment.f.at | written at | `at` | date | no | no | n/a: not an id | the moment the thread was started, in epoch milliseconds from the server's own clock | be:entities/ENTITY_TYPE/legal_comment_11.json "at" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "def nowMs = { System.currentTimeMillis() }" |
| legal-comment.f.edited-at | edited at | `editedAt` | date | no | no | n/a: not an id | the moment the first comment of the thread was last edited. It is written only by the edit operation, so a thread never edited leaves it empty. There is no record of what the words said before the edit: the edit overwrites legal-comment.f.text in place | be:entities/ENTITY_TYPE/legal_comment_11.json "editedAt" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "set('text', str(p.text)); set('editedAt', now)" |
| legal-comment.f.removed | removed | `removed` | bool | no | no | n/a: not an id | whether the thread has been deleted. The delete operation sets it true and the row stays stored with every word in it; nothing sets it back, and the automation refuses every later operation on such a row. See legal-comment.s.removed and legal-comment.r.a-deleted-thread-is-kept-and-hidden | be:entities/ENTITY_TYPE/legal_comment_11.json "removed" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "set('removed', true)" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "error: 'no such comment'" |
| legal-comment.f.origin | origin | `origin` | choice | no | no | n/a: not an id | not built yet (`ours: no-code-yet`). Where the thread's first comment was written: the closed list is on [kinds-legal-comment-origin.md](../kinds-legal-comment-origin.md). A thread started in Clavia is `internal`; one that arrived through the sync carries the editor it came from, or `external` when its author has no Clavia account at all | pm:request-2026-10-31-sharepoint.md "make workflows to fetch comments from Word or send them there" |
| legal-comment.f.external-id | external id | `externalId` | text | no | no | n/a: not an id | not built yet (`ours: no-code-yet`). The native comment's own id inside the Word or Google file this thread syncs with, so a reply or a resolve on either side finds the same thread on the other. Empty on a thread with status legal-comment.f.origin = internal that nothing has synced out yet. Not a foreign key this store enforces — it names an id in an outside file, the same way legal-document.f.artifact-id names one in the platform's own doc store | pm:request-2026-10-31-sharepoint.md "make workflows to fetch comments from Word or send them there" |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-comment.s.open | Open | the thread is waiting for somebody to answer it | `status = open` | a new thread (`CommentsPane`'s `add`) starts here; a resolved or replied thread also reaches it back through `reopen`, which `CommentsPane` calls for real | that reopen call would carry a thread out of this state on a reply and on a resolve | no | be:entities/ENTITY_TYPE/legal_comment_11.json "open" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "status: 'open'" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "set('status', 'open')" · fe:clavia/intake/CommentsPane.tsx "op: 'add'," |
| legal-comment.s.replied | Replied | somebody has answered the thread and it is not resolved | `status = replied` | a reply, which `CommentsPane` calls for real | that reply call, resolving the thread, or reopening it would be the ways out | no | be:entities/ENTITY_TYPE/legal_comment_11.json "replied" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "replies << rep; set('replies', replies); set('status', 'replied')" · fe:clavia/intake/CommentsPane.tsx "op: 'reply'," |
| legal-comment.s.resolved | Resolved | the point the thread was raised about is settled | `status = resolved` | resolve, which `CommentsPane` calls for real | reopening it, also called for real; no screen control replies to a resolved thread, so that way out is not reachable | no | be:entities/ENTITY_TYPE/legal_comment_11.json "resolved" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "set('status', 'resolved')" · fe:clavia/intake/CommentsPane.tsx "await changeComment({ op: to, commentId: comment.id })" |
| legal-comment.s.removed | Removed | the thread has been deleted, and the row with every word in it is still stored | `removed = true` | n/a: for the same reason. That automation sets the flag on a delete, and only for the person who wrote the thread | n/a: nothing sets the flag back and no operation is accepted on such a row, so this state is never left | yes | be:entities/ENTITY_TYPE/legal_comment_11.json "removed" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "set('removed', true)" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "error: 'no such comment'" |

## 4. Part-way states
None: a comment thread holds nobody part way through anything that moves on its own. The thread
waits for a person, but nothing in the record runs on a timer, and no automation picks a waiting
thread up (`be:entities/ENTITY_TYPE/legal_comment_11.json "supportsWebhook"` is the only outside
trigger the object offers, and nothing on disk subscribes to it).

## 5. Part-way things that reach it
None: this thing has no part-way state, so nothing reaches one through it.

## 6. Links it stores
Both cascades are the PM's answer of 2026-10-30 and neither is performed by any code: nothing in any automation deletes a `legal_comment` row at all. legal-comment.r.a-delete-takes-the-comments-with-it states both in full.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-comment.l.request | legal-request | `requestId` | one | foreign key | id only | cascade legal-comment.r.a-delete-takes-the-comments-with-it | n/a: a request has no archive and no archived state; it is moved to Done instead | n/a: requests are never merged; no automation on disk merges one | n/a: a comment thread is never copied; the only create builds a fresh row from the document and the caller's words | be:entities/ENTITY_TYPE/legal_comment_11.json "ENTITY_ID:legal_request" · be:entities/ENTITY_TYPE/legal_comment_11.json "foreignKeyConstraintEnforced" |
| legal-comment.l.document | legal-document | `documentId` | one | foreign key | id only | cascade legal-comment.r.a-delete-takes-the-comments-with-it | n/a: a document has no archive and no archived state; it has a removed flag of its own instead | n/a: documents are never merged; no automation on disk merges one | n/a: a comment thread is never copied | be:entities/ENTITY_TYPE/legal_comment_11.json "ENTITY_ID:legal_document" · be:entities/ENTITY_TYPE/legal_comment_11.json "foreignKeyConstraintEnforced" |
| legal-comment.l.author | n/a: the platform's own `USER` table, which is not an object of this app and has no page in this book | `author.userId` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a comment thread is never copied | be:entities/ENTITY_TYPE/legal_comment_11.json "userId" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "Map me = [userId: meId, name: meName, email: meEmail]" |
| legal-comment.l.mentions | unknown | `mentions[].userId` | many | nothing | id only | unknown q.legal-comment-mentions-userid-target-is-the-developers-call | unknown q.legal-comment-mentions-userid-target-is-the-developers-call | unknown q.legal-comment-mentions-userid-target-is-the-developers-call | n/a: a comment thread is never copied | be:entities/ENTITY_TYPE/legal_comment_11.json "userId" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "List mentions = asList(p.mentions).collect { asMap(it) }" |
| legal-comment.l.reply-author | n/a: the platform's own `USER` table, which is not an object of this app and has no page in this book | `replies[].author.userId` | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a comment thread is never copied | be:entities/ENTITY_TYPE/legal_comment_11.json "author" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "Map rep = [id: 'r' + now, author: by, text: str(p.text), at: now, edited: false]" |
| legal-comment.l.assignee | n/a: the platform's own `USER` table, which is not an object of this app and has no page in this book; the Not written table on part-0-front/features.md carries it | `assignee` | one | foreign key | id only | n/a: the platform's users are not this app's records and no action in this book deletes one | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a comment thread is never copied | be:entities/ENTITY_TYPE/legal_comment_11.json "USER" · be:entities/ENTITY_TYPE/legal_comment_11.json "foreignKeyConstraintEnforced" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Sync a comment with Word or Google Docs](../../answers/legal-comment-sync-comment.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-document.delete (Delete a document) | legal-comment.l.document | cascade | Deleting a document or a request destroys its comments for good | legal-comment.r.a-delete-takes-the-comments-with-it | [open](../../answers/legal-document-delete.md) |
| legal-request.delete (Delete a request for good) | legal-comment.l.request | cascade | Deleting a document or a request destroys its comments for good | legal-comment.r.a-delete-takes-the-comments-with-it | [open](../../answers/legal-request-delete.md) |
| legal-document.delete (Delete a document) | legal-comment.l.document | cascade | every comment thread on the document is deleted in the same run, before the document row | legal-document.delete.r.a-delete-takes-the-threads-and-the-row | [open](../../answers/legal-document-delete.md) |
| legal-request.delete (Delete a request for good) | legal-comment.l.request | cascade | every comment on the request's documents is deleted | legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | [open](../../answers/legal-request-delete.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| Editor connector (outside) (`actor.editor-connector`) | legal-comment.sync-comment | [open](../../answers/legal-comment-sync-comment.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-comment.c.mine | the thread, or the reply, is the caller's own | the signed-in user's id equals the `userId` of the author object, or the `userId` inside that author's `onBehalfOf` — so an agent run made on a person's behalf counts as that person's. When nobody is signed in the test is false for everything. It is the only authority test anywhere on this object | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "def isMine = { Object author -> Map a = asMap(author); meId" |

## 9. Always-true rules

#### legal-comment.r.only-its-author-may-edit-or-delete-it · Only the person who wrote it may change or delete it
**If** somebody who did not write a comment or a reply asks to edit or delete it, **the system shall** refuse and change nothing, so the words of a thread are only ever rewritten by the person who typed them.

```rule
id: legal-comment.r.only-its-author-may-edit-or-delete-it
ears: unwanted
uses: [legal-comment.f.author, legal-comment.f.text, legal-comment.f.replies]
cases: [who-may]
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved]
status: today
decision: none
questions: []
examples: [legal-comment.x.a-stranger-cannot-edit-a-comment]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "only its author can edit a comment"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "only its author can delete a thread"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "only its author can change a reply"
```

**Hidden in Phase 1, not removed.** No screen reaches this while comments are read only in Phase 1 (legal-comment.r.phase-1-comments-are-read-only, dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only); the rule stands, and comes back with the build switch in Phase 2.

**`delete` also has a second way in, dormant until Word sync lands.** The automation's own delete
branch lets whoever imported a Word-synced thread remove it too — `boolean importer = meId &&
str(asMap(asMap(c.word).importedBy).userId) == meId` — but `legal-comment.f.origin` and the
`word`/`importedBy` shape it reads are both `ours: no-code-yet`, so `c.word` is never set today and
this branch can never fire in practice. It is recorded here so the day `word` sync is built, the
delete rule's own "only its author" sentence does not quietly stop being the whole story.

**This is the only thing the object guards, and the guard is narrow.** It covers four of the eight
operations — edit, delete, editReply and deleteReply. Replying, resolving, reopening and setting the
status are tested against nobody at all, so anyone who can call the automation with a comment id can
reply on a thread, resolve it or reopen it. Nothing anywhere asks whether the caller may touch the
request the thread hangs on.

#### legal-comment.r.a-name-an-edit-adds-is-a-mention · A name added by editing a comment is a mention, as on a new comment
**When** the author of a comment edits it and names somebody who is not yet mentioned in it, **the system shall** add them to the comment's mentions, so they may read the comment and reply to it exactly as if they had been named when it was first written.

```rule
id: legal-comment.r.a-name-an-edit-adds-is-a-mention
ears: event
uses: [legal-comment.f.mentions, legal-comment.f.text, legal-comment.f.author]
cases: [who-may]
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-comment-a-name-an-edit-adds]
examples: [legal-comment.x.ana-names-roger-by-editing]
proofs: []
sources:
  - pm:answers.md "Does an @mention added by an edit work like a first mention"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "if (added) set('mentions', had + added)"
  - fe:clavia/intake/CommentsPane.tsx "mentioned={mentions ? comment.mentions : undefined}"
```

**Hidden in Phase 1, not removed.** No screen reaches this while comments are read only in Phase 1 (legal-comment.r.phase-1-comments-are-read-only, dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only); the rule stands, and comes back with the build switch in Phase 2.

**Until LB-434 an edit kept only the words.** `op edit` saved the new text and the time of the edit and dropped any
mentions it was sent, so a person named in an edit could not see the comment. Since Change Comment version 16 it adds
each name it is sent that the comment does not already have, matched by user id, or by name when there is no id. A
mention brings no notice with it, on an edit or on a new comment: nothing in this backend sends one.

**On the screen.** Edit comment on a thread's ⋯ opens the edit box with the same @ list the new-comment box has
(one shared picker in the comments pane, not a second copy). Save sends the new words and, as `mentions`, every person
whose `@Name` is still in them: the ones the comment already named and anyone picked while editing. A name the edit
takes out is not sent, and that person comes off the comment (the rule below). A reply's edit box has no list, because a
reply stores no mention. A playbook's comments name nobody, so their edit box has none either.

#### legal-comment.r.an-edit-replaces-the-mentions · An edit's names replace the comment's mentions
**When** the author of a comment edits it and the new words no longer name somebody who was mentioned, **the system shall** take that person out of the comment's mentions, so the names in the edit are the whole list and a person whose name is gone no longer sees the comment.

```rule
id: legal-comment.r.an-edit-replaces-the-mentions
ears: event
uses: [legal-comment.f.mentions, legal-comment.f.text]
cases: [who-may]
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved]
status: decided
decision: dec.2026-11-19.an-edit-replaces-the-mentions
questions: [q.legal-comment-a-name-an-edit-takes-out]
examples: [legal-comment.x.an-edit-that-drops-roger-takes-him-off]
proofs: []
sources:
  - pm:answers.md "no: the names in the edit replace the list, and a person whose name is gone loses the comment"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "if (added) set('mentions', had + added)"
```

**Hidden in Phase 1, not removed.** No screen reaches this while comments are read only in Phase 1 (legal-comment.r.phase-1-comments-are-read-only, dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only); the rule stands, and comes back with the build switch in Phase 2.

**The PM decided against what the code does today** (LB-660, 2026-11-19). Today the backend only adds names and never
removes one, so the person keeps the thread. The PM chose the other way: the edit's names replace the list, so a person
whose name is gone loses the comment. The code quote above is what has to change.

```example
id: legal-comment.x.ana-names-roger-by-editing
rules: [legal-comment.r.a-name-an-edit-adds-is-a-mention]
case: who-may
states: [legal-comment.s.open]
given:
  - Ana in legal wrote a comment on v2 of the Northwind NDA that names nobody
when: Ana edits it to "@Roger can you confirm the start date?" and picks Roger from the list
then:
  - the comment's words change, and Roger is in its mentions
  - Roger, who asked for the request and is not in legal, now reads that comment on his page and may reply to it
  - Roger is sent nothing: the comment is there when he next looks
proof: none
```

```example
id: legal-comment.x.an-edit-that-drops-roger-takes-him-off
rules: [legal-comment.r.an-edit-replaces-the-mentions]
case: who-may
states: [legal-comment.s.open]
given:
  - Ana's comment names Roger, and Roger can read it
when: Ana edits it and takes "@Roger" out of the words
then:
  - the comment's words change, and Roger is no longer in its mentions
  - Roger no longer sees the comment on his page, and cannot reply to it
proof: none
```

#### legal-comment.r.a-deleted-thread-is-kept-and-hidden · Deleting a thread marks it and keeps every word
**When** the author deletes a comment thread, **the system shall** mark the row removed and keep it stored with every word in it, and **shall** refuse every later operation on it, so the words are out of reach but not gone.

```rule
id: legal-comment.r.a-deleted-thread-is-kept-and-hidden
ears: event
uses: [legal-comment.f.removed, legal-comment.f.text, legal-comment.f.replies]
cases: []
states: [legal-comment.s.removed]
status: today
decision: none
questions: []
examples: [legal-comment.x.a-deleted-thread-is-kept-and-hidden]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "set('removed', true)"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "error: 'no such comment'"
  - be:entities/ENTITY_TYPE/legal_comment_11.json "removed"
```

**Hidden in Phase 1, not removed.** No screen reaches this while comments are read only in Phase 1 (legal-comment.r.phase-1-comments-are-read-only, dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only); the rule stands, and comes back with the build switch in Phase 2.

Nothing clears the flag, so there is no undo and no restore: the thread's words, its author's name
and email, every reply and every mentioned person's name all stay stored for ever and only stop
being offered. No automation on disk deletes a `legal_comment` row outright — every write node on
this object is a create, a get or a field update
(`be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "storage_by_unifyapps_update_record_fields_by_id"`).

#### legal-comment.r.a-reply-moves-the-thread-to-replied · A reply moves the thread to Replied and may hand it on
**When** somebody replies on a comment thread, **the system shall** add the reply to the thread, move its status to Replied, and move the thread to the person the reply names when it names one — so a thread always says whether it has been answered and who has it next.

```rule
id: legal-comment.r.a-reply-moves-the-thread-to-replied
ears: event
uses: [legal-comment.f.replies, legal-comment.f.status, legal-comment.f.assignee, legal-comment.f.assignee-name]
cases: []
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved]
status: today
decision: none
questions: []
examples: [legal-comment.x.a-reply-moves-the-thread-to-replied]
proofs: []
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "replies << rep; set('replies', replies); set('status', 'replied')"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "if (str(to.userId)) { set('assignee', str(to.userId)); set('assigneeName', str(to.name)) }"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "an empty reply"
```

**Hidden in Phase 1, not removed.** No screen reaches this while comments are read only in Phase 1 (legal-comment.r.phase-1-comments-are-read-only, dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only); the rule stands, and comes back with the build switch in Phase 2.

A reply with no words is refused before anything is written. The move to Replied happens from every
status, including Resolved, so replying on a resolved thread reopens the question without going
through the reopen operation.

#### legal-comment.r.a-thread-is-kept-whole-and-for-ever · A comment thread is kept whole and for ever: nothing is masked, swept or erased
**The system shall** keep every comment thread, and every word in it, for as long as its request, which is for ever: no thread is swept away at any date, nothing in one is masked at any point, and no name is ever taken out — so every typed comment, every reply, each author's full name and email address, and every mentioned person's name read back exactly as they were written.

```rule
id: legal-comment.r.a-thread-is-kept-whole-and-for-ever
ears: ubiquitous
uses: [legal-comment.f.author, legal-comment.f.text, legal-comment.f.mentions, legal-comment.f.replies, legal-comment.f.assignee-name, legal-comment.f.quote]
cases: []
states: []
status: decided
decision: dec.2026-10-29.nothing-is-masked-access-is-the-protection
questions: []
examples: [legal-comment.x.a-thread-is-kept-whole-and-for-ever]
proofs: []
sources:
  - pm:answers.md "kept for ever and nothing sweeps them away"
  - pm:answers.md "nothing takes a name out: it stays"
  - pm:answers.md "nothing is masked at all: masking is the wrong tool"
```

The PM settled this of a request and its thread, hours apart and in two decisions:
dec.2026-10-29.kept-for-ever-and-only-free-text-masked kept everything for ever, and
dec.2026-10-29.nothing-is-masked-access-is-the-protection then dropped masking altogether on the
ground that who may reach a request is the right protection. A comment thread hangs on a request
through legal-comment.l.request and is swept away by nothing, so the same answer reaches it.

**And this object is further from that protection than the thread is.** `legal_activity` at least
carries a flag saying a line is internal; `legal_comment` carries nothing of the kind, so the record
itself cannot say that a comment is for legal only — which is what the PM's answer on who may read
one requires (`pm:answers.md "never see a comment or an internal note"`). That gap is
legal-comment.conflict.nothing-marks-a-comment-internal, and legal-comment.keep.with-request
records the same hole from the keeping side. The store marks none of the values either:
`piiFields` and `encryptedFields` are both empty
(`be:entities/ENTITY_TYPE/legal_comment_11.json "piiFields"` and
`be:entities/ENTITY_TYPE/legal_comment_11.json "encryptedFields"`).

#### legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned · A comment is legal's own, and a mention is what lets the person who asked read one
**Where** the person who asked is mentioned in a comment, **the system shall** show them that comment and let them reply to it, and **shall** show them nothing else of the thread — so a mention is not only a notice: it is what grants sight of one comment, and everything nobody named them in stays legal's own.

```rule
id: legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned
ears: optional
uses: [legal-comment.f.mentions, legal-comment.f.text, legal-comment.f.replies, legal-comment.f.author]
cases: [who-may]
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-comment.x.a-mention-is-what-lets-the-requester-read-a-comment]
proofs: []
sources:
  - pm:answers.md "a comment is hidden from the person who asked unless they are tagged or mentioned in it"
  - pm:answers.md "where they are mentioned they may read that comment and reply to it, and otherwise they see nothing of the thread"
  - pm:answers.md "a mention is not only a notice: it is what grants a person sight of one comment"
```

**This is a new requirement and not a confirmation of what the book already said.** Before 2026-10-30 the book had the person who asked reading no comment at all. A mention is now an access mechanism: naming somebody in a comment lets them read that comment, which is a thing no field on this record can express and no screen performs.

**Built 2026-11-01** (chg.2026-11-01.comments-follow-who-may-read): the three consequences below were the work, and all three are now done. The comments pane and the requester view read through `Legal Intake \| List Comments (gated)`, which returns legal every thread and anyone else only the threads that mention them or that they wrote, and leaves out the threads of a deleted document. `Legal Intake \| Change Comment` refuses a start, a reply or a status change the person may not make, and the screens draw only the controls the person can use. Legal was read as the Legal or Admin app role (decided by Harshal Kotti, 2026-11-01); since dec.2026-11-19.side-and-level-roles-given-by-six-teams legal is the Legal side, the Legal access role at any level, read from the settings row's `legalAccess`, and a Non-Legal Admin or a share role Admin is not legal. The code's read of the app roles is a gap until it reads the side role. The paragraphs below are kept as the record of what was missing.

**Three consequences follow, and all three were work nobody had done.**

* **The requester's view must read exactly the comments this person is mentioned in.** Today it reads none: no screen queries `legal_comment` at all (legal-comment.conflict.no-screen-reaches-it). So the read that has to exist is a new one — a filter on the mention list, per person — and the view that would run it is the one route in this app with no authority check on it (`f.requester-view-leaks-every-request`).
* **A requester replying needs the reply path to resolve who they are.** The reply is the one operation this rule gives somebody outside legal, and the automation that performs a reply tests nobody: it takes the comment id and the words and writes. Nothing asks whether the caller is on the request, let alone whether they are mentioned in the comment they are answering.
* **Four of the eight operations on this record test nobody.** Reply, resolve, reopen and set-status are ungated; only edit, delete, editReply and deleteReply ask whose the comment is (legal-comment.r.only-its-author-may-edit-or-delete-it). Reply is one of the four, so the operation this rule hands to a requester is in the ungated half. `f.four-of-eight-comment-operations-test-nobody` is the row the developers work from.

#### legal-comment.r.a-delete-takes-the-comments-with-it · Deleting a document or a request destroys its comments for good
**When** a document or a request is deleted, **the system shall** destroy every comment thread on it in the same run and for good, so nothing of a thread is left hidden or orphaned behind a record that has gone.

```rule
id: legal-comment.r.a-delete-takes-the-comments-with-it
ears: event
uses: [legal-comment.f.request-id, legal-comment.f.document-id, legal-comment.f.text, legal-comment.f.replies]
cases: []
states: [legal-comment.s.removed]
status: decided
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [legal-comment.x.a-delete-takes-the-comments-with-it]
proofs: []
sources:
  - pm:answers.md "a comment goes with its document, and every comment on a request goes with the request"
  - pm:answers.md "Nothing is left hidden or orphaned behind a request that no longer exists"
```

Comments were simply not in the delete list before — the list named the request, its thread, its documents and their versions — and they are in it now (`pm:answers.md "Comments were simply not named in the delete list before; they are in it now"`), which is what makes the delete the erasure legal-comment.keep.with-request says it is. A thread already marked removed goes too: the flag hides a row and keeps every word, so only the cascade reaches those words. **No code performs any of it:** nothing in any automation deletes a `legal_comment` row at all.

```example
id: legal-comment.x.a-stranger-cannot-edit-a-comment
rules: [legal-comment.r.only-its-author-may-edit-or-delete-it]
case: who-may
states: [legal-comment.s.open]
given:
  - Ana started a comment thread on v2 of the Northwind NDA
  - Roger is signed in and holds the thread's id
when: Roger asks to edit Ana's comment, and then to delete the thread
then:
  - both are refused and the stored row is unchanged
  - Roger may still reply on the same thread, resolve it and reopen it, because none of those is tested against anybody
proof: none
```

```example
id: legal-comment.x.a-deleted-thread-is-kept-and-hidden
rules: [legal-comment.r.a-deleted-thread-is-kept-and-hidden]
case: n/a: an always-true rule, not a case
states: [legal-comment.s.removed]
given:
  - Ana's thread on v2 of the Northwind NDA has her comment and two replies
when: Ana deletes the thread, and then asks to reopen it
then:
  - the row is marked removed and every word of the comment and both replies is still stored
  - the reopen is refused, because the automation treats a removed row as no such comment
  - nothing anywhere clears the mark, so there is no way back
proof: none
```

```example
id: legal-comment.x.a-reply-moves-the-thread-to-replied
rules: [legal-comment.r.a-reply-moves-the-thread-to-replied]
case: n/a: an always-true rule, not a case
states: [legal-comment.s.resolved]
given:
  - a thread on v2 of the Northwind NDA was resolved yesterday
when: Roger replies on it and names Ana as the person to answer
then:
  - the reply is added to the thread and its status becomes Replied
  - the thread is handed to Ana, by id and by name
  - a resolved thread is therefore reopened by a reply, without anybody using the reopen operation
proof: none
```

```example
id: legal-comment.x.a-thread-is-kept-whole-and-for-ever
rules: [legal-comment.r.a-thread-is-kept-whole-and-for-ever]
case: n/a: an always-true rule, not a case
states: []
given:
  - a thread on v2 of the Northwind NDA was written by Ana Flores, with her work email on the row, and names Roger as mentioned
  - Roger replied once, and his own name and email are on the reply
  - Ana leaves the company a year later and asks to be erased
when: the request is marked done, the thread is resolved, and then a year passes
then:
  - every word of the comment and of the reply still reads back, because nothing is masked at any point
  - Ana's and Roger's names and email addresses still read back, because no operation takes a name out
  - no thread is swept away at any date, and Ana's request cannot be met by any operation that exists
  - nothing in the record says the thread is for legal only, so nothing could keep it off a requester's page if one were ever built
proof: none
```

```example
id: legal-comment.x.a-mention-is-what-lets-the-requester-read-a-comment
rules: [legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned]
case: who-may
states: [legal-comment.s.open]
given:
  - Ana in legal has two comment threads on v2 of the Northwind NDA
  - the first names Roger, who asked for the request; the second names nobody outside legal
when: Roger opens his own page for RQ-1052
then:
  - he reads the first comment, and may reply to it
  - he sees nothing of the second, and nothing tells him it exists
  - his reply is refused on the second thread with "you can reply only to a comment that mentions you", and he cannot resolve or reopen either one
  - before 2026-11-01 he read neither, because no screen queried the comment record at all
proof: none
```

```example
id: legal-comment.x.a-delete-takes-the-comments-with-it
rules: [legal-comment.r.a-delete-takes-the-comments-with-it]
case: n/a: an always-true rule, not a case
states: [legal-comment.s.removed]
given:
  - RQ-1052 has two documents, with four comment threads between them, one of them already marked removed
when: Ana deletes one document, and later a legal admin deletes RQ-1052
then:
  - the document's own comment threads go with it, for good
  - the request's delete takes every remaining thread, the removed one among them
  - nothing is left in the store holding RQ-1052's number or that document's id
  - today none of it happens: no automation deletes a comment row anywhere
proof: none
```

#### legal-comment.r.origin-does-not-change-who-may-read-it · Where a comment came from does not change who may read it
**The system shall** test a comment's visibility the same way whatever legal-comment.f.origin holds, so a comment synced in from Word or Google Docs, including one written by somebody with no Clavia account at all, is legal's own unless the person who asked is mentioned in it — exactly as an internal comment already is, and no more open and no more closed.

```rule
id: legal-comment.r.origin-does-not-change-who-may-read-it
ears: ubiquitous
uses: [legal-comment.f.origin, legal-comment.f.mentions]
cases: [who-may]
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-comment.x.an-external-comment-is-read-the-same-way-as-an-internal-one]
proofs: []
sources:
  - pm:answers.md "unchanged: an External comment is marked by who wrote it and nothing more"
  - pm:answers.md "legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned still decides who may read it, mention by mention, with no special case for a comment that arrived with no Clavia account behind it"
```

**Not built yet (`ours: no-code-yet`).** `legal-comment.f.origin` does not exist in the store, so
there is nothing today to apply this rule to; it is written now so that when the sync lands, the
read it needs does not have to guess whether External gets its own carve-out. `legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned` is the whole of the test; this rule only says
that `origin` is never a second one.

```example
id: legal-comment.x.an-external-comment-is-read-the-same-way-as-an-internal-one
rules: [legal-comment.r.origin-does-not-change-who-may-read-it]
case: who-may
states: [legal-comment.s.open]
given:
  - the counterparty's own lawyer, who has no Clavia account, writes a comment in the shared Google Doc for v2 of the Northwind NDA, and it syncs in with origin in-google and its author marked external
  - that comment names Roger, who asked for the request; a second External comment on the same version names nobody outside legal
when: Roger opens his own page for RQ-1052
then:
  - he reads the first comment and may reply to it, exactly as he would an internal one that named him
  - he sees nothing of the second, External or not, because nobody named him in it
  - being External changed nothing about who may read either one
proof: none
```

#### legal-comment.r.a-resolve-or-reopen-shows-who-and-when · A resolved or reopened thread names who did it and when, on the thread itself
**When** a thread is resolved or reopened, **the system shall** show a line on the thread naming the person who did it and when, echoing the same who and when the activity line already carries, so a reader does not have to leave the thread to find out.

```rule
id: legal-comment.r.a-resolve-or-reopen-shows-who-and-when
ears: event
uses: [legal-comment.f.status]
cases: []
states: [legal-comment.s.resolved]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-comment.x.a-resolve-or-reopen-shows-who-and-when]
proofs: []
sources:
  - pm:answers.md "add a line on the thread itself, echoing the who and when the activity line already carries, with no new stored field needed"
```

**Not built yet (`ours: no-code-yet`).** Neither build shows this today: both the real backend and
the prototype already write the who and when into one activity line on resolve and reopen (section
11 below, and `legal-comment.r.a-resolve-or-reopen-shows-who-and-when`'s own sources), but neither
screen renders it back onto the thread. No new stored field is needed — the line reads the same
activity row the history rule already writes.

```example
id: legal-comment.x.a-resolve-or-reopen-shows-who-and-when
rules: [legal-comment.r.a-resolve-or-reopen-shows-who-and-when]
case: outside
states: [legal-comment.s.resolved]
given:
  - Ana's thread on v2 of the Northwind NDA is open
when: Grace resolves it on 24 October
then:
  - the thread shows a line reading "Resolved by Grace · 24 Oct"
  - the same fact is also the activity line's own who and at
  - read back: reopening the Comments tab shows the "Resolved by Grace · 24 Oct" line on the thread
proof: none
```

#### legal-comment.r.resolving-or-reopening-notifies-author-and-assignee · Resolving or reopening a thread tells its author and its assignee
**When** a thread is resolved or reopened, **the system shall** notify both the thread's author and its current assignee, so neither has to open the request to learn the thread moved.

```rule
id: legal-comment.r.resolving-or-reopening-notifies-author-and-assignee
ears: event
uses: [legal-comment.f.author, legal-comment.f.assignee]
cases: []
states: [legal-comment.s.resolved]
status: decided
decision: dec.2026-11-01.resolve-reopen-notifies-author-and-assignee
questions: []
examples: [legal-comment.x.resolving-notifies-author-and-assignee]
proofs: []
sources:
  - pm:answers.md "tell both the author and the assignee"
```

**Not built anywhere (`ours: no-code-yet`).** Neither the real backend nor the prototype sends
anything on resolve or reopen today; this is new work, not a gap in something that already runs.
What channel carries the notice — email, a push, an in-app badge — is not settled by this rule or by
the PM's answer; it is for whoever builds it to pick, the same way other not-yet-built mechanisms in
this book are left to the developers once nothing in the product or the request names a channel.

```example
id: legal-comment.x.resolving-notifies-author-and-assignee
rules: [legal-comment.r.resolving-or-reopening-notifies-author-and-assignee]
case: outside
states: [legal-comment.s.resolved]
given:
  - Ana's thread on v2 of the Northwind NDA is assigned to Grace
when: Roger resolves it
then:
  - Ana, the thread's author, is notified it was resolved
  - Grace, the thread's assignee, is notified too
  - read back: nothing today notifies either of them, because this rule is not built yet
proof: none
```

#### legal-comment.r.deleting-a-thread-confirms-and-offers-undo · Deleting a thread asks first, and still offers Undo after
**When** somebody asks to delete a thread, **the system shall** ask them to confirm before it acts, and **shall** still offer Undo once it has, so a delete is neither a silent one-click action nor one with no way back.

```rule
id: legal-comment.r.deleting-a-thread-confirms-and-offers-undo
ears: event
uses: [legal-comment.f.removed]
cases: []
states: [legal-comment.s.removed]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-comment.x.deleting-confirms-and-offers-undo]
proofs: []
sources:
  - pm:answers.md "both: confirm first, and still offer Undo after"
```

**Hidden in Phase 1, not removed.** No screen reaches this while comments are read only in Phase 1 (legal-comment.r.phase-1-comments-are-read-only, dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only); the rule stands, and comes back with the build switch in Phase 2.

**Not built as such anywhere.** The prototype's own Delete thread confirms nothing and only offers
Undo after (`proto:src/modules-work.js "pbToast('Thread deleted'"`); the real backend's delete
has neither a confirm step nor an Undo — it is a true one-way soft delete today
(`legal-comment.r.a-deleted-thread-is-kept-and-hidden`: "nothing clears the flag, so there is no undo
and no restore"). Offering Undo on the real backend needs a new operation this automation does not
have, since nothing today clears the `removed` flag; this rule is the target both screens owe, not a
description of either one.

```example
id: legal-comment.x.deleting-confirms-and-offers-undo
rules: [legal-comment.r.deleting-a-thread-confirms-and-offers-undo]
case: outside
states: [legal-comment.s.removed]
given:
  - Ana's thread on v2 of the Northwind NDA is open
when: Ana asks to delete it
then:
  - a dialog asks her to confirm before anything is deleted
  - once she confirms, the thread is marked removed and a toast offers Undo
  - pressing Undo within the window restores the thread exactly as it was
  - read back: not clicking Undo leaves the thread removed and hidden, as legal-comment.r.a-deleted-thread-is-kept-and-hidden already says
proof: none
```

#### legal-comment.r.resolving-clears-the-assignee · Resolving a thread's "task" means clearing who has it to answer
**When** a thread is resolved, **the system shall** clear its assignee, so the one thing on this record that stands in for a task — who has it to answer — reads back empty once the thread no longer needs one.

```rule
id: legal-comment.r.resolving-clears-the-assignee
ears: event
uses: [legal-comment.f.assignee, legal-comment.f.assignee-name, legal-comment.f.status]
cases: []
states: [legal-comment.s.resolved]
status: decided
decision: dec.2026-11-01.resolve-will-tie-to-an-assigned-task
questions: []
examples: [legal-comment.x.resolving-clears-the-assignee]
proofs: []
sources:
  - pm:answers.md "the assignee field is the task: resolving a thread clears legal-comment.f.assignee, and nothing new is built"
```

**Hidden in Phase 1, not removed.** No screen reaches this while comments are read only in Phase 1 (legal-comment.r.phase-1-comments-are-read-only, dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only); the rule stands, and comes back with the build switch in Phase 2.

**Not built yet (`ours: no-code-yet`).** Neither build clears the assignee on resolve today: the real
backend's `resolve` branch only sets `status`, and the prototype's `wcSet` does the same. No separate
task record is built or planned — this rule is the whole of what "ties to an assigned task" means on
this object.

```example
id: legal-comment.x.resolving-clears-the-assignee
rules: [legal-comment.r.resolving-clears-the-assignee]
case: outside
states: [legal-comment.s.resolved]
given:
  - Ana's thread on v2 of the Northwind NDA is assigned to Grace
when: Roger resolves it
then:
  - the thread's status becomes Resolved
  - its assignee is cleared, and Grace no longer has it to answer
  - read back: reopening the Comments tab shows the thread resolved with no assignee shown
proof: none
```

#### legal-comment.r.anyone-on-the-request-may-resolve-or-reopen · Anyone who can reach the request may resolve, reopen or set a thread's status
**When** a person who can reach the request resolves a thread, opens it again or sets its status, **the system shall** do it, whether or not they are in legal or wrote the thread, as dec.2026-11-01.resolve-reopen-stays-ungated first settled.

```rule
id: legal-comment.r.anyone-on-the-request-may-resolve-or-reopen
ears: event
uses: [legal-comment.f.status]
cases: [who-may]
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved]
status: decided
decision: dec.2026-11-19.anyone-on-the-request-may-resolve-or-reopen
questions: [q.legal-comment-resolve-reopen-gate-now-shipped]
examples: [legal-comment.x.roger-resolves-a-thread-he-did-not-write]
proofs: []
sources:
  - pm:answers.md "go back to the decision: the gate is reverted and anyone who can reach the request may close a thread, open it again or set its status"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "case 'resolve': if (!legal && !isMine(c.author)) return [ok: false, error: 'only legal can resolve or reopen a comment']"
```

```example
id: legal-comment.x.roger-resolves-a-thread-he-did-not-write
rules: [legal-comment.r.anyone-on-the-request-may-resolve-or-reopen]
case: who-may
states: [legal-comment.s.open]
given:
  - Ana in legal wrote a thread on v2 of the Northwind NDA that names Roger
  - Roger asked for the request and is not in legal
when: Roger resolves the thread
then:
  - the thread is resolved
  - Roger is not refused
proof: none
```

**The PM decided against what the code does today** (LB-663, 2026-11-19). Since its version 8, the automation has
refused resolve, reopen and status to anyone who is not in legal and did not write the thread. The PM chose to go back
to the 2026-11-01 decision, so that gate comes out. Her answer covers resolve, reopen and status only. The gates on
`create` and `reply` that shipped with it are not part of this answer.

**Hidden in Phase 1, not removed.** No screen reaches this while comments are read only in Phase 1 (legal-comment.r.phase-1-comments-are-read-only).

#### legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags · All of Legal reads every comment; a Non-Legal reader reads the ones they are tagged in, and everyone may reply to what they see
**The system shall** show every comment to everyone on the Legal side (the Legal access role, dec.2026-11-19.side-and-level-roles-given-by-six-teams), whatever their level, on every request they may read (legal-request.r.who-may-read-a-request); **shall** show a Non-Legal reader only the comments they are mentioned in — a Junior Non-Legal only their own, a Senior Non-Legal every one they are tagged in — and **shall** let each person reply to whatever it shows them. A mention stays the one mechanism that grants a Non-Legal person sight of a comment (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned); this rule says who sits on each side of that line, per the matrix on dec.2026-11-01.teams-and-roles-decide-visibility, which it does not restate.

```rule
id: legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags
ears: ubiquitous
uses: [legal-comment.f.mentions, legal-comment.f.author, legal-comment.f.replies]
cases: [who-may]
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved]
status: decided
decision: dec.2026-11-01.teams-and-roles-decide-visibility
questions: []
examples: [legal-comment.x.a-junior-non-legal-reads-only-their-own]
proofs: []
sources:
  - pm:request-2026-11-01-teams-roles-visibility.md "junir legal and legal admin can see all the comments"
  - pm:request-2026-11-01-teams-roles-visibility.md "a junior non legal can see only their messages of request and"
  - pm:request-2026-11-01-teams-roles-visibility.md "a senior non legal can see all the messages of them tasgged and the comments"
  - pm:request-2026-11-01-teams-roles-visibility.md "they are tagged and all can post their replied respectively"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

**Senior Legal is inferred, not stated — the inference stays marked on this row.** The PM's words
name "junir legal and legal admin"; a Senior on the Legal side is read as included because every
narrower reading has a senior seeing less than their junior, which the request file itself calls
absurd (`pm:request-2026-11-01-teams-roles-visibility.md "senior legal is read as included because every narrower"`).
If the PM ever means the narrower thing, this is the row to reopen.

**How it sits with what was already settled.** The 2026-10-30 mention ruling made a mention the
grant of sight for the person who asked; today's words keep that mechanism and give it its full
audience — every Non-Legal reader, requester or stakeholder, junior or senior, reads mention by
mention, and all of Legal reads everything with no per-document gate. The shipped v8 reply gate
("you can reply to a comment that mentions you") already points the same way. None of it is a level
test in code: the backend's one notion of "legal" is a caller who holds an app Legal role (since
dec.2026-11-02.no-member-records; before that, a member whose role was admin or lawyer), and
nothing reads a Senior or a Junior — decided, no code. Since
dec.2026-11-19.side-and-level-roles-given-by-six-teams the side and the level are the two roles one of
six teams gives, so that app Legal role read is a gap until the code reads the Legal access role.

```example
id: legal-comment.x.a-junior-non-legal-reads-only-their-own
rules: [legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags]
case: who-may
states: [legal-comment.s.open]
given:
  - v2 of the Northwind NDA has three comment threads, written by Ana in legal
  - the first tags Priya, a Junior Non-Legal; the second tags Mei, a Senior Non-Legal; the third tags nobody outside legal
when: Ana, Mei and Priya each open the comments
then:
  - Ana reads all three, and so would any Legal admin, senior or junior
  - Mei reads the second, the one she is tagged in, and may reply to it
  - Priya reads the first, the one that is her own, and may reply to it; she sees nothing of the other two
  - nobody is told a comment they cannot read exists
proof: none
```

#### legal-comment.r.a-non-legal-assignee-may-read-and-reply · A Non-Legal person a thread is assigned to is tagged, so they read it and may reply
**When** a thread is assigned to a Non-Legal person who is not mentioned in it — by Assign, by a reply that hands it over, or on a new thread — **the system shall** add that person to the thread's mentions, so they read it and may reply to it as anyone it names may, and keep them there after the thread is resolved or handed to somebody else; a legal assignee is not added, since legal reads every thread.

```rule
id: legal-comment.r.a-non-legal-assignee-may-read-and-reply
ears: event
uses: [legal-comment.f.assignee, legal-comment.f.mentions, legal-comment.f.replies]
cases: [who-may]
states: [legal-comment.s.open, legal-comment.s.replied]
status: decided
decision: dec.2026-11-06.a-non-legal-assignee-is-tagged
questions: [q.legal-comment-a-non-legal-assignee-may-reply]
examples: [legal-comment.x.a-non-legal-assignee-replies]
proofs: []
sources:
  - pm:request-2026-11-07-lb-523-requester-view.md "when a non legal signed person is tagged / assigned they are not yet able to respond to that message/comment"
  - pm:answers.md "When legal assigns a thread to a Non-Legal person, should that also tag them, so they can see it and reply? This is the recommended option.>> yes"
  - pm:answers.md "during their replies they can mention anyone from the deal team"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "if (str(to.userId) && !asgLegal)"
```

**Built on the server (PR #420).** `Legal Intake | Change Comment` v18, deployed as v13 on 2026-11-07,
looks up the app roles of the person a thread is handed to (`n_asgIf`, then `n_asgR`). When they hold no
Legal role (today the app's Legal role; the decided test is the Legal access side role,
dec.2026-11-19.side-and-level-roles-given-by-six-teams, so this lookup is a gap), or the lookup fails, and the thread does not yet name them, they join its `mentions`: on `op: "assign"`, on a reply
whose `assignTo` names them, and on a new thread. Someone already mentioned, a legal assignee and an
unassign add nobody. The mention is the one grant of sight
(legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned), so the gated read and the reply
gate need no change: the thread reaches the assignee under Messages and `mayReply` gives them a reply
box. Resolving clears the assignee (legal-comment.r.resolving-clears-the-assignee) but not the mention,
so they keep the thread. Someone assigned while off the deal team is asked about first:
legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them.

```question
id: q.legal-comment-a-non-legal-assignee-may-reply
blocks: [legal-comment.r.a-non-legal-assignee-may-read-and-reply]
ask: On LB-523 you said a Non-Legal person who is tagged or assigned cannot respond to a comment. A tagged (mentioned) person may already read and reply. A thread can also be assigned to a Non-Legal person without naming them, and today they cannot see it at all, because on 2026-11-01 you ruled that a Non-Legal reader sees only what they are tagged in (pm:answers.md:185 and :186), so a mention is the one grant of sight. How should an assignment reach them? Note: resolving a thread clears its assignee (pm:answers.md:173), and an assignee off the deal team cannot open the request at all.
options: [assigning a thread to a Non-Legal person also @mentions them, so the mention stays the one grant of sight and they keep the thread after a resolve or a reassign, and an assignee off the deal team is handled like a tag off the deal team: legal is asked to add them first, and if legal declines the assignment is not saved (recommended); the assignee field itself grants sight and reply but not resolve or reopen, widening the 2026-11-01 rule, and the thread leaves their view when legal resolves or reassigns it; no, an assignment is a label, and legal must also @mention the person by hand]
recommended: assigning a thread to a Non-Legal person also @mentions them, so the mention stays the one grant of sight and they keep the thread after a resolve or a reassign, and an assignee off the deal team is handled like a tag off the deal team: legal is asked to add them first, and if legal declines the assignment is not saved
default_if_no_answer: no, an assignment is a label, and legal must also @mention the person by hand
level: main
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, the recommended option — pm:answers.md "When legal assigns a thread to a Non-Legal person, should that also tag them, so they can see it and reply? This is the recommended option.>> yes". Recorded as dec.2026-11-06.a-non-legal-assignee-is-tagged.
```

```question
id: q.legal-comment-a-doc-comment-tag-outside-the-deal-team
blocks: [legal-comment.f.mentions, legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned]
ask: On LB-523 you said a tagged Non-Legal person cannot respond. One reason is that legal can @mention anyone in a document comment, but only legal, the person who asked and the deal team can open the request at all, so someone tagged while off the deal team gets "Request not found". A note on the request already asks legal to add such a person to the deal team before the tag lands (your answer of 2026-11-01). Should a document comment work the same way?
options: [yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team (recommended); a tag in a document comment lets that person open the request and see that one comment, without joining the deal team; leave it as it is, and legal adds them to the deal team by hand]
recommended: yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team
default_if_no_answer: leave it as it is, and legal adds them to the deal team by hand
level: main
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, the recommended option — pm:answers.md "When a doc comment tags someone outside the deal team, should legal be asked to add them to the deal team first, as with notes? >> yes". Recorded as dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them; the rule is legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them.
```

```question
id: q.legal-comment-threads-assigned-before-the-tag
blocks: [legal-comment.f.mentions, legal-comment.r.old-assigned-threads-are-tagged-once]
ask: Since 7 Nov, assigning a thread to a Non-Legal person also tags them, as you chose on LB-523. Threads that were assigned to a Non-Legal person before that, and do not tag them, still do not reach them. Should those old threads be tagged now, once, for the person they are assigned to?
options: [no: only assignments from now on tag; for an old thread legal assigns it again or tags the person, which tags them then (recommended); yes: tag every open thread's Non-Legal assignee once, now, so each reaches the person it is with]
recommended: no: only assignments from now on tag; for an old thread legal assigns it again or tags the person, which tags them then
default_if_no_answer: no: only assignments from now on tag; for an old thread legal assigns it again or tags the person, which tags them then
level: main
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: option C as this page writes them - pm:answers.md "yes: tag every open thread Non-Legal assignee once, now, so each reaches the person it is with". She answered it on Atlas LB-664 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position. Recorded as dec.2026-11-19.old-assigned-threads-are-tagged-once.
```

```example
id: legal-comment.x.a-non-legal-assignee-replies
rules: [legal-comment.r.a-non-legal-assignee-may-read-and-reply]
case: who-may
states: [legal-comment.s.open]
given:
  - Ana in legal has a thread on v2 of the Northwind NDA that names nobody outside legal
  - Ana assigns it to Mei, a Non-Legal person on the request's deal team
when: Mei opens her requester view
then:
  - the thread names Mei, and she sees it under Messages
  - she may reply to it, with no Resolve or Reopen
  - after Ana resolves it, Mei still sees it
  - had Ana assigned it to Grace in legal, Grace would not be added to its mentions
proof: none
```

#### legal-comment.r.old-assigned-threads-are-tagged-once · Every open thread already assigned to a Non-Legal person tags that person, once
**When** this rule is first built, **the system shall** add, once, the Non-Legal assignee of every open thread that does not already name them to that thread's mentions, so threads assigned before 7 Nov 2026 reach the person they are with, as legal-comment.r.a-non-legal-assignee-may-read-and-reply does for new ones.

```rule
id: legal-comment.r.old-assigned-threads-are-tagged-once
ears: event
uses: [legal-comment.f.assignee, legal-comment.f.mentions]
cases: [who-may]
states: [legal-comment.s.open, legal-comment.s.replied]
status: decided
decision: dec.2026-11-19.old-assigned-threads-are-tagged-once
questions: [q.legal-comment-threads-assigned-before-the-tag]
examples: [legal-comment.x.mei-gets-her-old-thread]
proofs: []
sources:
  - pm:answers.md "yes: tag every open thread Non-Legal assignee once, now, so each reaches the person it is with"
```

```example
id: legal-comment.x.mei-gets-her-old-thread
rules: [legal-comment.r.old-assigned-threads-are-tagged-once]
case: who-may
states: [legal-comment.s.open]
given:
  - on 3 Nov 2026 Ana assigned an open thread to Mei, a Non-Legal person on the deal team
  - the thread does not name Mei, so she cannot see it
when: the one-time tag runs
then:
  - Mei is in the thread's mentions and sees it under Messages
  - Mei is sent no notice
proof: none
```

This is a one-time change to threads people are already part way through. A resolved thread is not touched: its
assignee was cleared when it was resolved (legal-comment.r.resolving-clears-the-assignee). The tag sends no notice,
the same as every mention.

#### legal-comment.r.a-tag-in-legals-reply-is-a-mention · A person tagged in a reply to a comment is mentioned on the thread
**When** somebody replies on a comment thread and tags somebody in the reply — a Legal writer anyone, a Non-Legal writer only somebody on the deal team — **the system shall** add each person tagged to the thread's mentions, as a tag on a new thread does, so they read the thread and may reply to it.

```rule
id: legal-comment.r.a-tag-in-legals-reply-is-a-mention
ears: event
uses: [legal-comment.f.mentions, legal-comment.f.replies]
cases: [who-may]
states: [legal-comment.s.open, legal-comment.s.replied]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-comment.x.ana-tags-mei-in-a-reply]
proofs: []
sources:
  - pm:request-2026-11-07-lb-523-requester-view.md "when a non legal signed person is tagged / assigned they are not yet able to respond to that message/comment"
  - pm:request-2026-11-01-teams-roles-visibility.md "they are tagged and all can post their replied respectively"
  - pm:request-2026-11-01-teams-roles-visibility.md "during their replies they can also mention anyone from the deal team and thus the receiver acc to"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "(legal ? asList(p.mentions).collect { asMap(it) } : [])"
  - fe:clavia/intake/mentions.ts "export function replyMentions"
```

**Hidden in Phase 1, not removed.** No screen reaches this while comments are read only in Phase 1 (legal-comment.r.phase-1-comments-are-read-only, dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only); the rule stands, and comes back with the build switch in Phase 2.

**Until LB-523 a tag in a reply was words only.** `Legal Intake | Change Comment` ignored `mentions` on
`op: "reply"`, so a person legal tagged in a reply never saw the thread, and their own reply was refused.
Since v18 (deployed v13, PR #420) the run adds the tags a Legal writer's reply sends to the thread's
`mentions`, de-duplicated as an edit's are (legal-comment.r.a-name-an-edit-adds-is-a-mention). A reply
itself still stores no mention: the tag lives on the thread.

**The Non-Legal half is not built (`ours: no-code-yet`).** The PM's words let a Non-Legal writer tag
anyone on the deal team in a reply, as a note's reply does
(legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them). Change
Comment v18 drops every tag a Non-Legal writer's reply sends, and the app sends none, so such a tag stays
words: `f.a-non-legal-reply-tag-is-dropped` in `prd-work/findings.md`. A Non-Legal writer can still
reach one person through a reply, by handing the thread to them: the run tags a Non-Legal assignee
whoever hands it over (`if (str(to.userId) && !asgLegal)`), and the app lets that through only for
somebody on the deal team (legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them), which is
the reach the PM's words give.

**On the screen.** On the request page, the reply box's @ list sends the people still named in the words
with the reply, for a Legal writer only (`replyMentions`); its line under the list says "They are named in the comment. Nobody
is notified yet.", as a new comment's does. For a Non-Legal writer the box sends none, and the line says
"The name goes into the words only. Tick Assign to to hand the thread over." The requester view's reply
sends no tags for anyone, legal previewing included: legal tags from the request page. Someone tagged while
off the deal team is asked about first: legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them.

```example
id: legal-comment.x.ana-tags-mei-in-a-reply
rules: [legal-comment.r.a-tag-in-legals-reply-is-a-mention]
case: who-may
states: [legal-comment.s.replied]
given:
  - Ana in legal has a thread on v2 of the Northwind NDA that names only Roger, the person who asked
  - Mei is a Non-Legal stakeholder on the deal team
when: Ana replies "@Mei can you confirm the signatory?"
then:
  - the thread names Roger and Mei, and Mei sees it under Messages and may reply
  - had Roger written "@Mei" in his own reply, the PM's words would add Mei too; today the run drops it, so she would not see the thread (f.a-non-legal-reply-tag-is-dropped)
proof: none
```

#### legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them · A comment that tags or hands the thread to someone off the deal team asks legal to add them first
**When** a Legal writer posts a comment or a reply that tags somebody who is not on the deal team, or hands a thread to them, **the system shall** ask first whether to add them to the deal team, add them on a yes and only then save the comment, the reply or the hand-over, and save nothing on a no; **when** a Non-Legal writer hands a thread to somebody off the deal team, **the system shall** refuse it and save nothing.

```rule
id: legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them
ears: event
uses: [legal-comment.f.mentions, legal-comment.f.assignee]
cases: [who-may, outside, part-done]
states: [legal-comment.s.open, legal-comment.s.replied]
status: decided
decision: dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them
questions: [q.legal-comment-a-doc-comment-tag-outside-the-deal-team]
examples: [legal-comment.x.ana-tags-priya-off-the-deal-team]
proofs: []
sources:
  - pm:answers.md "When a doc comment tags someone outside the deal team, should legal be asked to add them to the deal team first, as with notes? >> yes"
  - pm:answers.md "Someone from legal who tags someone outside the deal team gets an alert to add them to the deal team"
  - fe:clavia/intake/mentions.ts "export function commentNamed"
  - fe:clavia/intake/CommentsPane.tsx "const throughDealTeam = "
```

**Hidden in Phase 1, not removed.** No screen reaches this while comments are read only in Phase 1 (legal-comment.r.phase-1-comments-are-read-only, dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only); the rule stands, and comes back with the build switch in Phase 2.

**The note box's step, reused.** The people who count as on the deal team, the words and the add are the
note box's own (legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them):
the person who asked, the request's assignee and its stakeholders, matched by user id or by email. The
comments pane asks about the people a new comment or a reply tags and the person it hands the thread to,
and the person picked on a thread's "Assigned to" menu, since assigning a Non-Legal person tags them. The
requester view's comment reply asks about the person it hands the thread to, the same way: that is where a
Non-Legal reader replies, and legal previewing it
(legal-comment.r.a-non-legal-assignee-may-read-and-reply). Legal gets "Add to the deal team?", naming
each of them: "… is not on the deal team of RQ-…. Add them so they can read and reply. The tag lands once
they are on it." with Add and post, or, for a hand-over from the menu, "The thread is theirs once they
are on it." with Add and assign. On the yes each person is added through `Legal Intake | Change Deal
Team` `op: "add"`, as the Deal Team tab's Add a stakeholder does, and then the comment, reply or
hand-over is sent. Cancel sends nothing and gives the words back to the box. An add that fails stops
there, says who could not be added and the run's reason, and keeps the words; anyone added before it
stays added. A Non-Legal writer's tags are not sent today (legal-comment.r.a-tag-in-legals-reply-is-a-mention), so
only their hand-over is checked, in the requester view, and one to somebody off the deal team is refused with "… is not on the deal team, so they cannot be
tagged here." Handing a thread back to its own author is never asked about: only legal starts a thread,
and legal reads every request. The app makes the check: Change Comment stores whatever it is sent. The app cannot tell a
legal colleague from anyone else, so a lawyer off the deal team is asked about too, as in the note box.

```example
id: legal-comment.x.ana-tags-priya-off-the-deal-team
rules: [legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them]
case: outside
states: [legal-comment.s.open]
given:
  - RQ-1047's deal team is Roger, who asked, and Mei; Priya is on neither
  - Ana in legal writes a comment on the MSA "@Priya please check the cap" and ticks Assign to
when: Ana presses Comment
then:
  - "Add to the deal team?" names Priya, and nothing is saved yet
  - on Add and post, Priya is on the deal team, then the comment is saved naming her and is with her
  - on Cancel, nothing is saved and Ana's words are back in the box
  - had Mei been the one named, the comment would have been saved at once
proof: none
```

#### legal-comment.r.every-comment-stays-internal · A note has no Internal or For them choice: every comment stays internal
**When** someone writes a note on a clause, **the system shall** offer no choice between Internal and For them, and shall keep every comment internal, as the store does today, so anything meant for the other side is written as a redline comment on an apply and nowhere else.

```rule
id: legal-comment.r.every-comment-stays-internal
ears: event
uses: [legal-comment.f.text]
cases: []
states: [legal-comment.s.open]
status: decided
decision: dec.2026-11-19.every-comment-stays-internal
questions: [q.legal-comment-what-for-them-does]
examples: [legal-comment.x.a-clause-note-has-no-for-them-choice]
proofs: []
sources:
  - pm:answers.md "drop the choice and keep every comment internal, as the store does today"
```

```example
id: legal-comment.x.a-clause-note-has-no-for-them-choice
rules: [legal-comment.r.every-comment-stays-internal]
states: [legal-comment.s.open]
given:
  - Ana in legal reviews a clause of the Northwind NDA
when: she writes a note on the clause
then:
  - the box offers no Internal or For them choice
  - the note is kept as legal's own comment
proof: none
```

The review screen asks Internal or For them today, and the choice is kept nowhere. The PM chose to take the choice
off the screen (LB-665, 2026-11-19). No field is added to the comment.

#### legal-comment.r.the-request-page-carries-a-comments-tab · The request page carries a Comments tab, every thread on the request in one place
**When** any document on a request has a comment, **the system shall** show a Comments tab on the request page, holding every thread on the request in one list — a document switcher saying how many open comments each document has, a status filter over Open, Replied and Resolved with counts, a person filter that includes Not assigned, and a text search — as section 8.8 of the 2026-10-30 Intake spec (`prd-work/spec/requests-prd-2026-10-30.md`, §8.8) describes it, which this rule points at rather than restates. What a reader sees inside it is legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags's slice, not everything.

```rule
id: legal-comment.r.the-request-page-carries-a-comments-tab
ears: event
uses: [legal-comment.f.document-id, legal-comment.f.status, legal-comment.f.assignee]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-comment.x.the-comments-tab-rolls-the-threads-up]
proofs: []
sources:
  - pm:answers.md "log the comments tab in and raise to devs"
  - pm:answers.md "the pane, the store, the per-version anchoring and the filters all exist"
```

**The tab is now built.** The request page's tabs are Overview, Documents, Comments, Details, Deal Team and Activity — `fe:clavia/intake/RequestPage.tsx "type Tab = 'summary' \| 'docs' \| 'comments' \| 'details' \| 'team' \| 'activity'"`; the Signatures tab LB-286 added is gone since LB-540 (screen.request-page.tab-signatures) — and Comments shows only once the request has a comment: `fe:clavia/intake/RequestPage.tsx "k !== 'comments' \|\| comments.length > 0 \|\| tab === 'comments'"`. Whether it holds everything §8.8 lists is for this rule's proof to show. The gap `f.no-comments-tab-on-the-request-page` in `prd-work/findings.md` is marked built.

```example
id: legal-comment.x.the-comments-tab-rolls-the-threads-up
rules: [legal-comment.r.the-request-page-carries-a-comments-tab]
case: n/a: the rule's own event, a request whose documents have comments
states: []
given:
  - RQ-1047 has two documents; the MSA has three comment threads, two open, and the NDA has one, resolved
when: Grace opens RQ-1047
then:
  - a Comments tab shows beside Activity, and opening it lists all four threads
  - the document switcher reads "MSA (2) · NDA (0)" by open count, and All documents shows four
  - filtering by Resolved shows one thread; searching a word in a thread's text finds it
proof: none
```

#### legal-comment.r.the-pane-beside-a-document-holds-the-version-on-screen · The pane beside a document, and its counts, hold the version on screen only
**While** a document is open in the request page's document pane, **the system shall** list in the comments pane beside it only the threads made on that document's version on screen, with no line for and no mention of any other version's threads, and **shall** count on the pane's toolbar button and on that document's row in the Documents tab only the unresolved threads of the version each one shows — the version on screen for the document that is open, the newest for any other — while the Comments tab keeps listing every version's threads as legal-comment.r.the-request-page-carries-a-comments-tab says. A thread made on no version is in none of these.

```rule
id: legal-comment.r.the-pane-beside-a-document-holds-the-version-on-screen
ears: state
uses: [legal-comment.f.document-id, legal-comment.f.status]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-comment.x.an-older-versions-threads-stay-out-of-the-pane]
proofs: []
sources:
  - pm:answers.md "in the comments third pane, the comments for only the document and the version opened in the left document pane should show"
  - pm:answers.md "for now leave the comments tab as it is"
```

**Hidden in Phase 1, not removed.** No screen reaches this while the side pane is off in Phase 1 (legal-comment.r.phase-1-the-side-pane-is-off, dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only); the rule stands, and comes back with the build switch in Phase 2.

```example
id: legal-comment.x.an-older-versions-threads-stay-out-of-the-pane
rules: [legal-comment.r.the-pane-beside-a-document-holds-the-version-on-screen]
case: n/a: the rule's own state, a document open in the pane
states: []
given:
  - the One-way NDA on RQ-1709 has v1 and v2; v1 has three open threads and v2 has two
when: Grace opens the Documents tab, then the NDA's comment count
then:
  - the NDA's row reads 2, and the pane opens on v2 with its comments pane listing the two v2 threads and nothing about v1
  - the toolbar button reads 2; switching to v1 makes it read 3, and the pane then lists the three v1 threads only
  - the Comments tab still lists all five threads
proof: none
```

#### legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited · A thread stays on its version, on its words, when that version is edited
**When** a version a thread hangs on is typed into, applied to or otherwise edited, once every version is editable, **the system shall** keep the thread on that version and on the paragraph it quotes, and **shall not** move it to another version, nor copy it onto a newer one; the thread keeps the words it quoted when it was made (legal-comment.f.quote). Not built yet as a case of its own: until every version is editable only the newest version is edited.

```rule
id: legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited
ears: event
uses: [legal-comment.f.version, legal-comment.f.block-id, legal-comment.f.quote]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-comment.x.a-thread-on-v1-stays-when-v1-is-edited]
proofs: []
sources:
  - pm:answers.md "a thread stays on its version, on its words"
  - be:entities/ENTITY_TYPE/legal_comment_11.json "version"
```

```example
id: legal-comment.x.a-thread-on-v1-stays-when-v1-is-edited
rules: [legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited]
case: n/a: the main path, not a case
states: []
given:
  - the Northwind NDA on RQ-1750 has v1 and v2, both added after every version became editable; Roger's open thread on v1 quotes "one year" in its term clause
when: Ana opens v1 and changes "one year" to "two years" in that clause, and it saves
then:
  - Roger's thread is still on v1, beside the term clause, still quoting "one year"
  - the comments pane on v2 does not list it
  - read back: after a reload the comments pane on v1 lists Roger's thread on the term clause, and the Comments tab names it as v1's
proof: none
```

#### legal-comment.r.phase-1-the-side-pane-is-off · Phase 1: no side pane beside the document; comments are read in the Comments tab
**While** the request page is built for Phase 1 (the SIDE_PANE build switch off, the default), **the system shall not** draw the side pane beside a request's document, with its Comments, Playbook and Ask Clavia tabs, nor any way into it: no Comment button in the document bar, and no Comment beside selected words. A document row's comment count **shall** open the request's Comments tab on that document, on the version it counted, instead. The pane is kept, not removed: Phase 2 turns the switch on.

```rule
id: legal-comment.r.phase-1-the-side-pane-is-off
ears: state
uses: [legal-comment.f.document-id, legal-comment.f.status]
cases: []
states: []
status: decided
decision: dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only
questions: [q.legal-comment-phase-1-side-pane-off]
examples: [legal-comment.x.phase-1-the-count-opens-the-comments-tab]
proofs: []
sources:
  - pm:answers.md "the side pane next to the document (Comments, Playbook and Ask) is off, all of it"
  - fe:clavia/intake/commentWriting.ts "export const SIDE_PANE: boolean = import.meta.env.VITE_SIDE_PANE === '1'"
  - fe:clavia/intake/RequestPage.tsx "{SIDE_PANE && cmtShown && !chgOpen && ("
  - fe:clavia/intake/RequestPage.tsx "if (rowCommentsOpen() === 'tab') {"
```

```example
id: legal-comment.x.phase-1-the-count-opens-the-comments-tab
rules: [legal-comment.r.phase-1-the-side-pane-is-off]
case: n/a: the rule's own state, the Phase 1 build
states: []
given:
  - RQ-1047's MSA has two open threads on its newest version
when: Grace opens the Documents tab and presses the MSA's comment count, 2
then:
  - the Comments tab opens on the MSA and lists its threads
  - the document bar has no Comment button, and nothing opens beside the document
  - selecting words in the document offers no Comment
proof: none
```

#### legal-comment.r.phase-1-comments-are-read-only · Phase 1: comments are read only, and their statuses stay live
**While** the request page is built for Phase 1 (the COMMENT_WRITING build switch off, the default), **the system shall** show every thread a person may read (legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags, unchanged) with its replies nested under it, its mentions drawn as names, who it is assigned to and its status, filtered by status with counts, by assignee and by document as the Comments tab filters, and **shall not** offer any write on it: no new comment, no reply box or @mention input, no resolve or reopen, no edit, no delete, no reassign, on the request page and in the requester view alike. **While** the Comments tab is on screen and the browser tab is in view, **the system shall** read the comments again once a minute (the comments alone; the documents too only while one is open in Word), and at once when the window comes back into view, so a status or a reply made elsewhere (Word, another person) shows without a reload. With no thread, the tab says Comments on this document show here. Writing comes back in Phase 2 with the switch on.

```rule
id: legal-comment.r.phase-1-comments-are-read-only
ears: state
uses: [legal-comment.f.status, legal-comment.f.replies, legal-comment.f.mentions, legal-comment.f.assignee]
cases: []
states: [legal-comment.s.open, legal-comment.s.replied, legal-comment.s.resolved]
status: decided
decision: dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only
questions: [q.legal-comment-phase-1-side-pane-off]
examples: [legal-comment.x.phase-1-a-thread-reads-but-takes-no-reply]
proofs: []
sources:
  - pm:answers.md "comments stay in the Comments tab, read only"
  - fe:clavia/intake/commentWriting.ts "if (!writing) return { canReply: false, canChangeStatus: false }"
  - fe:clavia/intake/CommentsPane.tsx "{...commentRights(comment, legal, meId, writing)}"
  - fe:clavia/intake/RequesterPortal.tsx "{...commentRights(c, isLegal, meId)}"
  - fe:clavia/intake/commentWriting.ts "return s.visible && (s.editingInWord || s.commentsTab)"
```

```example
id: legal-comment.x.phase-1-a-thread-reads-but-takes-no-reply
rules: [legal-comment.r.phase-1-comments-are-read-only]
case: n/a: the rule's own state, the Phase 1 build
states: [legal-comment.s.replied]
given:
  - on RQ-1047, Grace's thread names Matt and is assigned to him; Matt replied "Two years is fine." from Word
when: Grace opens the Comments tab and opens the thread
then:
  - Matt's reply shows nested under the thread, and Matt shows as a name, with Assigned to Matt
  - there is no reply box, no status menu, no ⋯ and no Change assignee
  - when Matt resolves the thread in Word, the tab shows it Resolved within a minute, with no reload
proof: none
```

#### legal-comment.r.phase-1-the-document-keeps-its-other-actions · Phase 1: the document's other actions stay on
**While** the request page is built for Phase 1, with editing and comment writing off, **the system shall** keep on the request page, as they are, upload a new version, Compare, Open in Word, delete a document, and signing.

```rule
id: legal-comment.r.phase-1-the-document-keeps-its-other-actions
ears: state
uses: [legal-comment.f.document-id]
cases: []
states: []
status: decided
decision: dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only
questions: [q.legal-comment-phase-1-keeps-the-document-actions]
examples: [legal-comment.x.phase-1-a-new-version-still-uploads]
proofs: []
sources:
  - pm:answers.md "upload a new version, Compare, Open in Word, delete a document and signing stay on"
```

```example
id: legal-comment.x.phase-1-a-new-version-still-uploads
rules: [legal-comment.r.phase-1-the-document-keeps-its-other-actions]
case: n/a: the rule's own state, the Phase 1 build
states: []
given:
  - RQ-1047's MSA has v1, and Grace is its assignee
when: Grace uploads v2, compares v1 with v2, opens v2 in Word, and sends v2 for signature
then:
  - each works as before Phase 1; only the side pane and comment writing are gone
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: called for real — `CommentsPane` sends `op: 'add'` (`f.comment-action-table-rows-need-a-caller-pass`) — but this book still has no action page naming it, and a not-written row on part-0-front/features.md accounts for it | fe:clavia/intake/CommentsPane.tsx "op: 'add'," · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "storage_by_unifyapps_create_record" |
| update | n/a: a mixed row. `reply`, `resolve` and `reopen` are each called for real by `CommentsPane`; `edit`, `delete`, `editReply`, `deleteReply` and the free-form `status` op are not called by anything (`f.comment-action-table-rows-need-a-caller-pass`). All seven are field updates by the same one automation, none with an action page of its own | fe:clavia/intake/CommentsPane.tsx "op: 'reply'," · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "storage_by_unifyapps_update_record_fields_by_id" |
| delete | n/a: the `delete` op is not called by anything today (see `update`, above). It sets a flag and keeps the row, which is legal-comment.r.a-deleted-thread-is-kept-and-hidden, and no write node on this object is a true delete | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "set('removed', true)" |
| archive | n/a: no archive. The flag the delete operation sets is the only thing of the kind, and nothing reads it as an archive; the object declares no other state and keeps no versions | be:entities/ENTITY_TYPE/legal_comment_11.json "removed" · be:entities/ENTITY_TYPE/legal_comment_11.json "versioningEnabled" |
| restore | n/a: nothing to restore. No operation clears the removed flag, and the automation refuses every operation on a row that carries it | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "error: 'no such comment'" |
| move | n/a: a thread cannot move to another document or another version; `documentId` and `version` are written with the row and never updated | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "Map c = [requestId: str(doc.requestId), documentId: doc.id" |
| copy | n/a: never copied. The one create builds a fresh row from the document row and the caller's words, and no code path was found that reads one thread to write another | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "Map c = [requestId: str(doc.requestId), documentId: doc.id" |
| merge | n/a: never merged. Two threads on the same paragraph stay two rows; no code path was found that folds them together | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "blockId: str(p.blockId)" |
| sync with Word or Google Docs | legal-comment.sync-comment | pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out" |

**This no longer reads `n/a` across the board, and that is itself the finding worth keeping.**
One automation, `Legal Intake | Change Comment` (`6add009cf14ba609d4f88640`), owns all eight
operations on a comment thread — start, reply, edit, status, resolve, reopen, assign and delete.
`CommentsPane.tsx`, wired into the request page under LB-162, calls four of them for real: `add`,
`reply`, `resolve` and `reopen`. The other four — `edit`, `delete`, `editReply`, `deleteReply` —
have no caller anywhere in the app, and neither does the free-form `status` op. None of the eight
has an action page of its own in this book yet; `f.comment-action-table-rows-need-a-caller-pass`
in `prd-work/findings.md` is where that pass is owed, and
`f.comment-resolve-reopen-status-test-nobody` is where the authorization gap this reopens is
recorded — `edit`, `delete`, `editReply` and `deleteReply` already check the caller is the
thread's or reply's own author; `resolve`, `reopen` and `status` check nothing at all.

This is why the thing has a page and no action page for most of its eight operations. An action no
screen, kind, actor or other action starts is not written up as one; it is a not-written row on
part-0-front/features.md, and the finished reading of the automation is kept whole in
`prd-work/notes/uncalled-legal-automations.md` so that it can go straight back into the book on the
day a caller lands for the rest. The rules in heading 9 above are what the store itself declares and
what that automation would enforce, and they are the measure the gap is judged against;
`f.the-whole-comment-store-has-no-caller` in `prd-work/findings.md` is the gap, narrowed now to the
four operations `CommentsPane` does not call.

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-comment.history.activity-line | n/a: this book has no action of this thing for a history row to name, because nothing calls the one automation that writes here — see the note under the Actions table. That the line keeps the words and the name it copies is dec.2026-10-29.nothing-is-masked-access-is-the-protection, which names this row. The row below says what that automation would write, so that the record it promises is on paper before a caller arrives | one `legal_activity` line, of a kind from kind.legal-activity-ev — see legal-activity. It is written for starting a thread, replying, resolving, reopening and deleting, and for nothing else: an edit, a free-form status set and a change to one reply leave no line at all. **Corrected 2026-11-01**: this row previously left reopening out of the list; the automation's own `reopen` branch sets `what = 'reopened a comment on v' + c.version` exactly as `resolve` does, so it writes a line the same way | legal-comment.f.text, legal-comment.f.mentions, legal-comment.f.version, legal-comment.f.document-id | yes: the line keeps the first 140 characters of the typed comment and the name of the first mentioned person in front of them, so both read back after the thread row itself is marked removed, and after the member row behind the name is gone | for ever, like the line it writes: nothing sweeps an activity line away and nothing in one is masked or erased — see legal-activity.keep.with-request and legal-comment.r.a-thread-is-kept-whole-and-for-ever | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "what: 'commented on v' + v + ' of ' + str(doc.title) + ': ' + to + text.take(140)" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "what = 'reopened a comment on v' + c.version; break" · be:entities/ENTITY_TYPE/legal_comment_11.json "piiFields" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-comment.keep.with-request | A comment thread lives as long as the request it hangs on, which under dec.2026-10-29.kept-for-ever-and-only-free-text-masked is for ever: no date falls and nothing sweeps a thread away. Nothing in one is masked, at completion or ever, because masking was dropped whole under dec.2026-10-29.nothing-is-masked-access-is-the-protection (pm:answers.md "nothing is masked at all: masking is the wrong tool"), and no name is taken out of one, with no erasure path and none to be built (pm:answers.md "nothing takes a name out: it stays"). Deleting a thread does not change this: the flag hides the row and keeps every word (legal-comment.r.a-deleted-thread-is-kept-and-hidden). So each author's own full name and email address, every mentioned person's name, the name of whoever has the thread, every typed comment and every reply read back for as long as the row exists. The store marks none of it: `piiFields` and `encryptedFields` are both empty. The protection is meant to be who may reach a request (pm:answers.md "Who may reach a request is the protection") and on this object there is less of it than on the thread: four of the eight operations test nobody, none of them tests the request, and no field says a comment is internal at all (legal-comment.conflict.nothing-marks-a-comment-internal). What a delete takes with it was settled on 2026-10-30: a comment goes with its document and every comment on a request goes with the request, for good (legal-comment.r.a-delete-takes-the-comments-with-it), so the book now does have an erase that reaches a comment — and it is the only one, and no code performs it. The protection was widened the same day rather than narrowed: a mention now grants the person mentioned sight of that one comment and a reply to it (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned), so the words a comment holds are meant to reach somebody outside legal on a read that does not exist yet. | duty.intake-keep-request | be:entities/ENTITY_TYPE/legal_comment_11.json "piiFields" · be:entities/ENTITY_TYPE/legal_comment_11.json "encryptedFields" · pm:answers.md "kept for ever and nothing sweeps them away" · pm:answers.md "nothing is masked at all: masking is the wrong tool" · pm:answers.md "nothing takes a name out: it stays" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-comment.conflict.nothing-marks-a-comment-internal | the PM settled that a stakeholder and the person who asked read the requester-visible layer only and never see a comment or an internal note, so a comment is legal's own | the record has nothing that says so, and since 2026-10-30 it is further from saying so than before. `legal_activity` carries an `internal` flag and the screen withholds a line unless it is exactly false; `legal_comment` declares no flag of the kind on any of its sixteen fields. A flag would not be enough in any case: the PM made a mention grant sight of one comment, so what the read has to resolve is a person against a mention list, per comment, and no screen reads the object at all. legal-comment.history.activity-line then copies the first 140 characters of the comment and a mentioned person's name into an activity line whose own flag is left unset. **Since LB-163 the gap has a second half, and it is a different reader.** The review screen asks whether a note on a clause is Internal or For them, where "them" is the counterparty and not the person who asked — an audience no answer in the book has ever reached. `legal_activity.internal` is no help even as a model, because its "them" is the requester: the screen shows a line to them only when the flag is exactly false. So the object cannot say a comment is legal's own, and cannot say the one thing the review screen now asks either | settled as to what the product must do about the person who asked, and the record still cannot express it: the PM ruled on 2026-10-30 (pm:answers.md "a mention is not only a notice: it is what grants a person sight of one comment"), carried by legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned. The row stays as the record of the distance between that rule and the store, which the rule's own three consequences set out. Unsettled, and asked for the first time by q.legal-comment-what-for-them-does: what a comment marked for the other side is, and whether it is stored at all | pm:answers.md "never see a comment or an internal note" · be:entities/ENTITY_TYPE/legal_comment_11.json "columnCounts" · be:entities/ENTITY_TYPE/legal_activity_16.json "internal" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "what: 'commented on v' + v + ' of ' + str(doc.title) + ': ' + to + text.take(140)" |
| legal-comment.conflict.assignee-means-three-things | `assignee` on this object is declared against the platform's own `USER` table and is marked not personal here, because it is an id and the name beside it has a field of its own | the same stored name on `legal_request` is a platform user id too but is marked personal there and names a question for its target, and on the superseded `OBJ_lb_request` it was a member row of `OBJ_lb_member`. So one stored name is a platform user on two objects and a member row on a third, with two different personal marks across them, which is read wrong by anybody joining them. What sits behind `assignee` should be one answer for all three | q.legal-comment-assignee-target | be:entities/ENTITY_TYPE/legal_comment_11.json "USER" · be:entities/ENTITY_TYPE/legal_request_21.json "legal_request" · be:entities/ENTITY_TYPE/OBJ_lb_request_12.json "OBJ_lb_request" |
| legal-comment.conflict.no-screen-reaches-it | the backend has a whole object for comments, with sixteen fields, a status ladder, replies, mentions and an assignee, and one automation that performs eight operations on it | **this is no longer the distance it was: LB-162 gave the object a caller and a reader, and what is left is narrower, but it is not as narrow as "all eight".** The comments pane on the request page reads the object directly and calls the automation for four of its eight operations — `add`, `reply`, `resolve` and `reopen` — so the store, those four operations and the authority refusals `add`/`reply` carry are reached. `edit`, `delete`, `editReply` and `deleteReply` have no caller anywhere in the app today; see legal-comment.conflict.resolve-reopen-untested-edit-delete-are for what that leaves untested. What is still unreachable beyond that is everything the review side needs: a comment hangs on a `legal_document` and the `add` operation refuses without one, while a contract under review keeps its paper in `OBJ_lb_request_document`, so a note on a review clause cannot become a comment at all; and nothing on the object says who a comment is for, which is the gap legal-comment.conflict.nothing-marks-a-comment-internal records and q.legal-comment-what-for-them-does now asks about. The scope question this row was raised under is therefore answered by events rather than by a ruling: comments came in with dec.2026-10-30.intake-documents-back-in and were built | q.legal-comment-has-no-caller | fe:clavia/intake/RequestPage.tsx "<CommentsPane" · fe:clavia/intake/CommentsPane.tsx "await changeComment({ op: to, commentId: comment.id })" · fe:data/callables.ts "callable 6add009cf14ba609d4f88640" · fe:data/intakeRecords.ts "object: requestRowId ? ENTITY.legalComment : ''," · fe:clavia/intake/RequestPage.tsx "useRequestComments(r?.id)" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "return [ok: false, error: 'no such document']" |
| legal-comment.conflict.resolve-reopen-untested-edit-delete-are | the PM settled on 2026-11-01 (pm:answers.md:168, dec.2026-11-01.resolve-reopen-stays-ungated) that resolve, reopen and the free-form status op stay open to anyone who can reach the request, closing the authorization gap `f.comment-resolve-reopen-status-test-nobody` recorded | **the automation has since shipped the opposite.** Version 8 of `Legal Intake \| Change Comment` (deployed 5, saved after the PM's answer) now refuses `resolve`, `reopen` and `status` to anyone who is not "legal" (a member whose role was admin or lawyer; since version 12, under dec.2026-11-02.no-member-records, a caller holding an app Legal role) or the thread's own author — `if (!legal && !isMine(c.author)) return [ok: false, error: 'only legal can resolve or reopen a comment']` — and `reply` and `create` gained their own new gates too (`reply`: legal, mentioned, or the thread's author; `create`: legal only) | settled: the PM went back to her 2026-11-01 answer on LB-663, so the gate comes out (dec.2026-11-19.anyone-on-the-request-may-resolve-or-reopen, legal-comment.r.anyone-on-the-request-may-resolve-or-reopen); the shipped code still has it | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "case 'resolve': if (!legal && !isMine(c.author)) return [ok: false, error: 'only legal can resolve or reopen a comment']" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "case 'reopen': if (!legal && !isMine(c.author)) return [ok: false, error: 'only legal can resolve or reopen a comment']" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "if (!legal) return [ok: false, error: 'only legal can start a comment thread; you can reply to a comment that mentions you']" |

## 14. Open questions

```question
id: q.legal-comment-author-userid-target
blocks: [legal-comment.l.author, legal-comment.f.author]
ask: Every comment carries `author.userId`, and nothing on the record says which table that id belongs to. The object declares no foreign key on it and the automation takes it straight from the platform's signed-in user. What does it name, and must a stored one resolve?
options: [the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it (recommended); the `OBJ_lb_member` row of the person, so a comment can be joined back to the legal team's own record; whatever the caller passed, with no target promised and no check]
recommended: the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it
default_if_no_answer: the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "the platform's own user id, as the signed-in session gives it, with nothing in this app enforcing it, and a bare user id is not a personal value on its own". The same answer as legal-comment.conflict.assignee-means-three-things gave `assignee`'s own bare id. The embedded `author` object as a whole stays marked personal regardless, since it also carries a name and an email in clear
```

```question
id: q.legal-comment-mentions-userid-target
blocks: [legal-comment.l.mentions, legal-comment.f.mentions]
ask: A comment's `mentions` hold a `userId` beside a name, and nothing says which table the id belongs to. The object declares no foreign key on it, an entry is kept when either half is filled, and the first entry becomes the thread's assignee — which is stored against the platform's own `USER` table. So one field feeds another whose target is declared, while declaring none itself. What does a mention's id name?
options: [the platform's own user id, the same table the assignee is declared against, which is what feeding the assignee from it implies (recommended); the `OBJ_lb_member` row of the person, with the assignee then needing a translation it does not have today; whatever the caller passed, with no target promised and no check]
recommended: the platform's own user id, the same table the assignee is declared against, which is what feeding the assignee from it implies
default_if_no_answer: the platform's own user id, the same table the assignee is declared against, which is what feeding the assignee from it implies
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "developers' call". None of the three listed options is chosen. The open remainder is carried forward as q.legal-comment-mentions-userid-target-is-the-developers-call
```

```question
id: q.legal-comment-mentions-userid-target-is-the-developers-call
blocks: [legal-comment.l.mentions, legal-comment.f.mentions]
ask: A comment's `mentions` hold a `userId` beside a name, and nothing says which table the id belongs to. The object declares no foreign key on it, an entry is kept when either half is filled, and the first entry becomes the thread's assignee — which is stored against the platform's own `USER` table. So one field feeds another whose target is declared, while declaring none itself. What does a mention's id name?
options: [the platform's own user id, the same table the assignee is declared against, which is what feeding the assignee from it implies (recommended); the `OBJ_lb_member` row of the person, with the assignee then needing a translation it does not have today; whatever the caller passed, with no target promised and no check]
recommended: the platform's own user id, the same table the assignee is declared against, which is what feeding the assignee from it implies
default_if_no_answer: the platform's own user id, the same table the assignee is declared against, which is what feeding the assignee from it implies
door: two-way
who: whoever next touches this code — not the PM's, under pm:answers.md:128
status: answered
answer: option A as this page writes them - pm:answers.md "the platform user id, the same table the assignee is declared against, which is the app its own user list". She answered it on Atlas LB-662 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position
answer: none
```

```question
id: q.legal-comment-the-pane-shows-the-version-on-screen
blocks: [legal-comment.r.the-pane-beside-a-document-holds-the-version-on-screen]
ask: A comment stays on the version it was made on. The pane beside a document listed the version on screen first and then every other version's threads under an "On other versions" line, and the document row's count and the toolbar badge counted every unresolved thread on the document whatever its version (LB-441). Where should other versions' threads stop showing?
options: [the pane and every count, the Comments tab keeping an All versions choice (recommended); everywhere, the Comments tab too; the pane only, every count over all versions; the pane beside the document and the counts on the document row and the toolbar, with the Comments tab left as it is]
recommended: the pane and every count, the Comments tab keeping an All versions choice
default_if_no_answer: the pane and every count, the Comments tab keeping an All versions choice
door: two-way
who: QA for the PM, Hitansh Chandra
status: answered
answer: the fourth option — pm:answers.md "for now leave the comments tab as it is". The document row's count and the pane toolbar's count hold the selected version only, and the comments pane beside the document holds that document's version on screen with no other version shown or hinted at
```

```question
id: q.legal-comment-reply-author-userid-target
blocks: [legal-comment.l.reply-author, legal-comment.f.replies]
ask: Every reply inside a comment thread carries its own `author.userId`, in the same four-key person shape as the thread's author, and the object declares no foreign key on it. The authority test for editing a reply compares it with the signed-in user's id. What does it name?
options: [the platform's own user id, which is what the authority test compares it with (recommended); the `OBJ_lb_member` row of the person, with the authority test then comparing two different kinds of id; whatever the caller passed, with no target promised and no check]
recommended: the platform's own user id, which is what the authority test compares it with
default_if_no_answer: the platform's own user id, which is what the authority test compares it with
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "the platform's own user id, which is what the authority test compares it with". The same answer as the thread's own author. The embedded `author` object on a reply stays marked personal regardless, since it also carries a name and an email in clear
```

```question
id: q.legal-comment-internal-mark
blocks: [legal-comment.conflict.nothing-marks-a-comment-internal, legal-comment.history.activity-line, legal-comment.keep.with-request, legal-comment.f.text]
ask: The PM settled that a stakeholder and the person who asked never see a comment or an internal note. `legal_activity` has an `internal` flag that the screen honours; `legal_comment` has nothing of the kind on any of its sixteen fields, and the activity line a comment writes leaves the flag unset too. How is a comment kept off a requester's page once anything reads the object?
options: [a comment is never for the requester, by its kind, so no flag is needed and the read for the requester never touches the object at all (recommended); `legal_comment` gets an `internal` flag like the thread's, so one mechanism covers both and a comment could one day be shared deliberately; the boundary is the authority check alone: a comment read refuses anybody who is not on the request, and no flag is stored]
recommended: a comment is never for the requester, by its kind, so no flag is needed and the read for the requester never touches the object at all
default_if_no_answer: a comment is never for the requester, by its kind, so no flag is needed and the read for the requester never touches the object at all
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: none of the three as written, and the answer adds a requirement the question had not contemplated — pm:answers.md "a comment is hidden from the person who asked unless they are tagged or mentioned in it; where they are mentioned they may read that comment and reply to it, and otherwise they see nothing of the thread". So a mention is an access mechanism and not only a notice: pm:answers.md "it is what grants a person sight of one comment, and the thread stays legal's own by default". Carried by legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned, which sets out the three consequences — a requester read that must match on the mention list and today reads nothing, a reply path that has to resolve who is replying, and the four of eight operations that test nobody
```

```question
id: q.legal-comment-has-no-caller
blocks: [legal-comment.conflict.no-screen-reaches-it, legal-comment.s.open]
ask: The backend has a full comment store and one automation with eight operations on it, and nothing in the app calls or reads any of it. Comments ride on documents, which came back into scope on 2026-10-30 under dec.2026-10-30.intake-documents-back-in without anything being said about comments. Is a comment in or out, now that the store and the operations exist and a mention is meant to let a requester read one?
options: [out, and the book records the store as built and unreached, so nobody takes its existence for a feature (recommended); in, at small depth: the screens are built against the automation that already exists, and this page's rules become the specification for them; in, and the store is redesigned first, because what exists guards four of its eight operations and none of them against the request]
recommended: out, and the book records the store as built and unreached, so nobody takes its existence for a feature
default_if_no_answer: out, and the book records the store as built and unreached, so nobody takes its existence for a feature
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the second option, not the recommended one — pm:answers.md "in — wire it up". By the time this was asked, the premise had already moved past "out": LB-162 wired `CommentsPane` into the request page for real (q.legal-comment-word-sync-scope), and this book's own [sync-comment](sync-comment.md) action and dec.2026-10-31.comment-word-sync-in-full had already started building past "small depth" into full two-way Word/Google sync. This answer confirms that direction rather than reopening it. What it leaves unfinished: whether every one of the eight `Legal Intake | Change Comment` operations now has a real caller, or only the reply/resolve/reopen/assign path `CommentsPane` is known to exercise, is not re-verified by this answer — see `f.comment-action-table-rows-need-a-caller-pass`
```

```question
id: q.legal-comment-a-request-delete-and-its-comments
blocks: [legal-comment.l.request, legal-comment.l.document]
ask: The PM settled that deleting a request takes the request, its thread, its documents and their versions away for good. Comments are not in that list, and they hang on both a request and a document. What does a request delete, or a document delete, do to a comment thread?
options: [cascade from both: a comment goes with its document, and every comment on a request goes with the request, so the delete is the erasure the keep rule says it is (recommended); cascade from the request only, with a comment on a deleted document kept because it is evidence of what was said about that version; keep them, and the thread is left pointing at a document that has gone]
recommended: cascade from both: a comment goes with its document, and every comment on a request goes with the request, so the delete is the erasure the keep rule says it is
default_if_no_answer: cascade from both: a comment goes with its document, and every comment on a request goes with the request, so the delete is the erasure the keep rule says it is
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: cascade from both, permanently, the recommended option — pm:answers.md "they go too, and permanently: a comment goes with its document, and every comment on a request goes with the request". The reason given: pm:answers.md "Comments were simply not named in the delete list before; they are in it now, so the delete is the erasure the keep rule says it is", and pm:answers.md "Nothing is left hidden or orphaned behind a request that no longer exists". Carried by legal-comment.r.a-delete-takes-the-comments-with-it under dec.2026-10-28.delete-is-a-hard-delete
```

```question
id: q.legal-comment-what-for-them-does
blocks: [legal-comment.conflict.nothing-marks-a-comment-internal, legal-comment.f.text, legal-comment.r.every-comment-stays-internal]
ask: The review screen now asks, before a note on a clause is written, whether it is Internal or For them, which is the product's position on commenting: a note is either your team's or the other side's. What the book has never said is what the second one DOES. It is a different reader from every audience settled so far — pm:answers.md:21 and the answer to q.legal-comment-internal-mark are both about the person who asked, an inside colleague, and between them they settle that a comment is legal's own unless somebody is mentioned in it. The other side is the counterparty, outside the company altogether, and nothing in the book has ever said a comment may reach them. The app can already put a real comment into a Word file, but only from the add-in and only because an apply mode asked for one, never because a note was marked for anybody. So the choice is on screen, means nothing yet, and is kept nowhere. What is a note marked For them?
options: [a mark and nothing more - a field for it is added to the comment so the choice is kept at all, which nothing does today; it then tells your own team that this wording is meant for the other side, and nothing sends it anywhere, so writing into the Word file stays something the add-in does on an apply (recommended); the note becomes a real comment in the next version sent out, which makes the mark an instruction and moves the drafting of what a counterparty reads into this box; drop the choice and keep every comment internal, as the store does today, so anything meant for the other side is written as a redline comment on an apply and nowhere else]
recommended: a mark and nothing more - a field for it is added to the comment so the choice is kept at all, which nothing does today; it then tells your own team that this wording is meant for the other side, and nothing sends it anywhere, so writing into the Word file stays something the add-in does on an apply
default_if_no_answer: a mark and nothing more - a field for it is added to the comment so the choice is kept at all, which nothing does today; it then tells your own team that this wording is meant for the other side, and nothing sends it anywhere, so writing into the Word file stays something the add-in does on an apply
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: option D as this page writes them - pm:answers.md "drop the choice and keep every comment internal, as the store does today". She answered it on Atlas LB-665 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position. Recorded as dec.2026-11-19.every-comment-stays-internal.
```

```question
id: q.legal-comment-assignee-target
blocks: [legal-comment.conflict.assignee-means-three-things, legal-comment.f.assignee, legal-comment.l.assignee]
ask: The stored name `assignee` holds a platform user id on `legal_comment`, a platform user id on `legal_request` that the book marks personal and leaves a question against, and a member row of `OBJ_lb_member` on the superseded `OBJ_lb_request`. Which record stands behind it, and is a user id a personal value?
options: [the platform's own user, on every object that uses the name, and a bare user id is not a personal value on its own (recommended); the platform's own user, and a user id counts as a personal value, so every object marks it so and an erase has to reach it; the legal team's own member row, with the platform id translated to it on write, so the book has one record for a person]
recommended: the platform's own user, on every object that uses the name, and a bare user id is not a personal value on its own
default_if_no_answer: the platform's own user, on every object that uses the name, and a bare user id is not a personal value on its own
door: two-way
who: the PM, Apoorva Ankit, with whoever owns the stored objects
status: answered
answer: the recommended option — pm:answers.md "the platform's own user, on every object that uses the name, and a bare user id is not a personal value on its own". `legal_comment`'s own `assignee` already matched this before the question was asked: platform user, not personal. Carried by legal-comment.conflict.assignee-means-three-things; what this means for `legal_request`'s own differently-marked `assignee` is the separate q.legal-request-same-names-different-shapes, not reopened here
```

```question
id: q.legal-comment-word-sync-scope
blocks: [legal-comment.conflict.no-screen-reaches-it]
ask: LB-162 has since shipped a real comment thread on a document's version — `CommentsPane` is wired into the request page, calls `Legal Intake | Change Comment` for real, and reply, resolve, reopen and assign all write the stored row
(`fe:clavia/intake/RequestPage.tsx "<CommentsPane"`). So q.legal-comment-has-no-caller's "nothing reaches it" no longer holds as stated; that question and legal-comment.conflict.no-screen-reaches-it both need a pass of their own to say so. But what LB-162 built is Clavia's own thread: the quote a comment anchors on is found in text Clavia rendered from the document's own markdown
(`fe:clavia/intake/CommentsPane.tsx "version's markdown in the browser"`), and nothing in it reads or writes an actual Word file. The PM's request today is that the comments feature fetch, for a version, the comments already in the Word file for that version, and send a comment made in Clavia back onto that same version in Word
(`pm:request-2026-10-31.md "is just UI and nothing else"` · `pm:request-2026-10-31.md "fetching, for a particular version, the comments that are in Word for that version"` · `pm:request-2026-10-31.md "sending, on that version, the comments made from inside the app"`).
A fuller two-way sync was sketched once already, in the 2026-10-30 Intake spec's section 9.9, as requirement WD-3: both directions, two editors (SharePoint Word and Google Docs), seven sync rows and six edge cases, none of it with a book row yet
(`prd-work/notes/spec-vs-book-2026-10-30.md:163 "nothing. 'google doc' appears nowhere in prd/"`). Is WD-3 the comments feature now, at that depth, or is a narrower first slice wanted?
options: [WD-3 in full: both directions, both editors, as the 2026-10-30 spec's section 9.9 lays it out (recommended); fetch only — a version's existing Word or Google comments show in Clavia's panel, tagged where they came from, but a comment made in Clavia is not sent back yet; one editor only for now, both directions, with the other editor's sync a later slice; hold this open until Open in Word itself is built (WD-1/WD-2), since nothing can sync with an editor Clavia cannot yet open a file in]
recommended: WD-3 in full: both directions, both editors, as the 2026-10-30 spec's section 9.9 lays it out
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: full two-way, both editors — dec.2026-10-31.comment-word-sync-in-full, pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out". The answer also brings WD-1 and WD-2 in, pm:answers.md "because two-way comment sync has nothing to sync with until a document can actually be opened and edited in one of the two". Not written by this answer: the things, actions, kinds and roughly 25 rules the sync itself needs — see the decision page
```

**The eight questions below come from a 2026-11-01 walkthrough of the prototype's own Resolve,
Reopen and Delete thread controls** (`prd-work/pm/request-2026-11-01-comment-resolve-reopen.md`),
tested live on the Marcus Lee thread of RQ-1049. The prototype's own way is the recommended option
on each, per this book's rule for a screens source, except where it conflicts with something the
real backend already enforces.

```question
id: q.legal-comment-reopen-target-status
blocks: [legal-comment.s.open, legal-comment.s.replied]
ask: Reopening a resolved thread that already has replies moves it to Open, the same as reopening one with none — both the real backend (`case 'reopen': set('status', 'open')`) and the prototype (`wcSet(c, 'open')`) always reopen to Open. The walkthrough asks whether a thread with replies should reopen to Replied instead, so its icon says something happened, since Open shows no mark at all (`proto:src/modules-work.js "open is the default and shows nothing; Replied and Resolved show their mark"`).
options: [keep reopening to Open always, the way both the prototype and the real backend already do it (recommended); reopen to Replied when the thread already has a reply, and to Open only when it has none]
recommended: keep reopening to Open always, the way both the prototype and the real backend already do it
default_if_no_answer: keep reopening to Open always, the way both the prototype and the real backend already do it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: keep reopening to Open always, pm:answers.md "always Open, the way both the prototype and the real backend already do it". The recommended option
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "what = 'reopened a comment on v' + c.version; break"
  - proto:src/modules-work.js "const was = c.status; c.status = status;"
```

```question
id: q.legal-comment-resolve-reopen-record
blocks: [legal-comment.history.activity-line]
ask: Resolving or reopening a thread already writes one `legal_activity` line naming who did it and when — the real backend's `activity: [..., who: by, ..., at: now]`, and the prototype's own `add({ what: ... })` on the same call. Neither shows that inside the thread itself; the walkthrough asks for a minimum of a line such as "Resolved by Grace · 24 Oct" on the thread. Is the Activity-tab entry enough, or does the thread also need its own line?
options: [add a line on the thread itself, echoing the who and when the activity line already carries, with no new stored field needed (recommended); the Activity tab is the record; the thread shows only its current status mark, as both builds do today]
recommended: add a line on the thread itself, echoing the who and when the activity line already carries, with no new stored field needed
default_if_no_answer: the Activity tab is the record; the thread shows only its current status mark, as both builds do today
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: add a line on the thread itself, pm:answers.md "add a line on the thread itself, echoing the who and when the activity line already carries, with no new stored field needed". The recommended option. Carried by legal-comment.r.a-resolve-or-reopen-shows-who-and-when
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "activity: [requestId: str(c.requestId), who: by, ev: 'event', what: what, ref: [docId: str(c.documentId), v: c.version], at: now]"
  - proto:src/modules-work.js "add({ what:"
```

```question
id: q.legal-comment-resolve-reopen-notify
blocks: [legal-comment.f.author, legal-comment.f.assignee]
ask: Neither build sends anything when a thread is resolved or reopened — not an email, not a push, nothing: the real backend's returned `activity` row is a store write, not a message, and the prototype's `wcSet` only toasts the person who pressed the control. Should the thread's author, its assignee, or both be told?
options: [nobody is told, the way both builds do it today (recommended); tell the assignee only, since they are the one holding the thread; tell the author only, since it was raised on their behalf; tell both]
recommended: nobody is told, the way both builds do it today
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: tell both the author and the assignee, pm:answers.md "tell both the author and the assignee". Not the recommended option. See dec.2026-11-01.resolve-reopen-notifies-author-and-assignee, carried by legal-comment.r.resolving-or-reopening-notifies-author-and-assignee
```

```question
id: q.legal-comment-resolve-reopen-permissions
blocks: [legal-comment.conflict.resolve-reopen-untested-edit-delete-are]
ask: `resolve`, `reopen` and the free-form `status` op test nobody — anybody who can call the automation can resolve, reopen or set the status of any thread on any request they can reach, authored by anyone. The prototype agrees for resolve and reopen, and goes further: its own Delete thread checks nobody either, where the real backend limits delete to the thread's own author. Who may resolve or reopen someone else's thread: anyone, only the author and assignee, or only the deal team? The counterparty most likely should not be able to.
options: [only the thread's own author or its current assignee, the same narrower circle `edit` and `delete` already use on this object (recommended); the deal team as a whole, wider than author/assignee but narrower than everyone; anyone who can already reach the request, the way both builds do it today; leave it for devs]
recommended: only the thread's own author or its current assignee, the same narrower circle edit and delete already use on this object
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: anyone who can already reach the request, the way both builds do it today, pm:answers.md "anyone who can already reach the request, the way both builds do it today". Not the recommended option: this closes the question rather than leaving it open. See dec.2026-11-01.resolve-reopen-stays-ungated
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "what = 'resolved a comment on v' + c.version; break"
  - proto:src/modules-work.js "Reopen thread"
```

```question
id: q.legal-comment-resolve-ties-to-assigned-task
blocks: [legal-comment.f.assignee]
ask: A thread may carry an assignee, the person who has it to answer. Neither build ties resolving a thread to any task record, because neither build has one: `legal_comment` names no task, and no task object names a comment. Should resolving a thread also tick off whatever task it is attached to, and the reverse?
options: [no such link exists today and none is added; resolving and the assignee stay as they are (recommended); add the link, once a task record this app tracks separately from the comment exists to tie it to]
recommended: no such link exists today and none is added; resolving and the assignee stay as they are
default_if_no_answer: no such link exists today and none is added; resolving and the assignee stay as they are
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: add the link, pm:answers.md "add the link, once a task record this app tracks separately from the comment exists to tie it to". Not the recommended option. See dec.2026-11-01.resolve-will-tie-to-an-assigned-task, which leaves what "its assigned task" names to a fresh question, q.legal-comment-which-task-record-resolve-ties-to
```

```question
id: q.legal-comment-which-task-record-resolve-ties-to
blocks: [legal-comment.f.assignee]
ask: dec.2026-11-01.resolve-will-tie-to-an-assigned-task settled that resolving a thread should tick off its assigned task, but no part of this book has a task thing a comment could point at. `legal-comment.f.assignee` is itself the closest thing to "a task" this object carries today — the person who has the thread to answer. Does "its assigned task" mean this assignee field, so resolving simply clears it, or is a separate task record wanted, built once one exists?
options: [the assignee field is the task: resolving a thread clears legal-comment.f.assignee, and nothing new is built (recommended); a separate task record, once this app has one, with the comment and the task each naming the other]
recommended: the assignee field is the task: resolving a thread clears legal-comment.f.assignee, and nothing new is built
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the assignee field is the task, pm:answers.md "the assignee field is the task: resolving a thread clears legal-comment.f.assignee, and nothing new is built". The recommended option. Carried by legal-comment.r.resolving-clears-the-assignee
```

```question
id: q.legal-comment-delete-confirmation
blocks: [legal-comment.r.a-deleted-thread-is-kept-and-hidden]
ask: The prototype's own Delete thread asks nothing first; it removes the thread at once and offers Undo afterward in a toast, the same pattern Resolve and Reopen already use (`proto:src/modules-work.js "pbToast('Thread deleted'"`). The walkthrough asks whether Delete should confirm before it acts instead. Confirm first, or keep the Undo-after pattern the other two controls already use?
options: [keep the Undo-after pattern, matching Resolve and Reopen, with no confirmation step (recommended); ask "Delete this thread?" before it acts, with no Undo needed once confirmed; both: confirm first, and still offer Undo after]
recommended: keep the Undo-after pattern, matching Resolve and Reopen, with no confirmation step
default_if_no_answer: keep the Undo-after pattern, matching Resolve and Reopen, with no confirmation step
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: both — confirm first, and still offer Undo after, pm:answers.md "both: confirm first, and still offer Undo after". Not the recommended option. Carried by legal-comment.r.deleting-a-thread-confirms-and-offers-undo
sources:
  - proto:src/modules-work.js "pbToast('Thread deleted'"
```

```question
id: q.legal-comment-highlight-on-resolve
blocks: [legal-comment.s.resolved]
ask: Resolving the focused thread clears its focus (`if (cmtFocus === c.id) cmtFocus = null;`), which is why the document's own highlight on its quoted words disappears at that moment — not because a resolved thread cannot be highlighted. Clicking a resolved thread from the list later re-focuses it and restores the same highlight (`markFocus` tests nothing about status). Is defocusing on resolve, with the highlight returning only when the thread is reopened by name from the list, the intended rule?
options: [yes: defocus on resolve is intended, and clicking a resolved thread from the list already restores its highlight, so nothing changes (recommended); no: resolving should briefly flash the highlight once more before it clears, so the last thing seen is what was just settled]
recommended: yes, defocus on resolve is intended, and clicking a resolved thread from the list already restores its highlight, so nothing changes
default_if_no_answer: yes, defocus on resolve is intended, and clicking a resolved thread from the list already restores its highlight, so nothing changes
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, intended, pm:answers.md "yes, defocus on resolve is intended, and clicking a resolved thread from the list already restores its highlight, so nothing changes". The recommended option
sources:
  - proto:src/modules-work.js "if (cmtFocus === c.id) cmtFocus = null;"
  - proto:src/modules-work.js "if (window.CSS?.highlights) CSS.highlights.delete('rqp-wc');"
```

```question
id: q.legal-comment-resolved-threads-hidden-by-default
blocks: [legal-comment.s.resolved]
ask: Resolved threads sit in "All statuses" alongside open ones by default — the prototype's own filter starts at `cmtF = 'all'` (`proto:src/modules-work.js:3395`), the same default the real app's `CommentsPane` draws. Should resolved threads be hidden unless filtered for, or grouped at the bottom, instead of mixed in?
options: [keep "All statuses" as the default, the way both builds already draw it (recommended); hide resolved threads unless the Resolved filter is picked; keep them visible but always sort them to the bottom of the list]
recommended: keep "All statuses" as the default, the way both builds already draw it
default_if_no_answer: keep "All statuses" as the default, the way both builds already draw it
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: keep "All statuses" as the default, pm:answers.md "as the default, the way both builds already draw it". The recommended option
sources:
  - proto:src/modules-work.js "cmtF = 'all'"
```

```question
id: q.legal-comment-resolve-reopen-gate-now-shipped
blocks: [legal-comment.conflict.resolve-reopen-untested-edit-delete-are, legal-comment.r.anyone-on-the-request-may-resolve-or-reopen]
ask: dec.2026-11-01.resolve-reopen-stays-ungated settled, from the PM's own answer, that resolve, reopen and the free-form status op stay open to anyone who can reach the request. Version 8 of `Legal Intake | Change Comment` — saved after that answer — now refuses all three to anyone who is not "legal" (then a member whose role was admin or lawyer; since version 12 a caller holding an app Legal role, dec.2026-11-02.no-member-records) or the thread's own author, and gives `create` and `reply` their own new gates too. The decision and the shipped code disagree. Does the decided answer stand, so the new gate on resolve/reopen/status is a code error to be reverted, or does the shipped gate reflect a later call the PM wants to keep, overriding dec.2026-11-01.resolve-reopen-stays-ungated?
options: [the decided answer stands: revert resolve/reopen/status to ungated, matching dec.2026-11-01.resolve-reopen-stays-ungated; keep the shipped gate: legal or the thread's own author may resolve, reopen or set status, and the decision is superseded (recommended, since it is already built and deployed); keep the shipped gate for resolve/reopen/status, but revisit create's new "legal only" gate and reply's new mention/author/legal gate separately, since neither was asked about before]
recommended: keep the shipped gate: legal or the thread's own author may resolve, reopen or set status, and the decision is superseded, since it is already built and deployed
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: option A as this page writes them - pm:answers.md "go back to the decision: the gate is reverted and anyone who can reach the request may close a thread, open it again or set its status". She answered it on Atlas LB-663 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position. Recorded as dec.2026-11-19.anyone-on-the-request-may-resolve-or-reopen.
sources:
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "case 'resolve': if (!legal && !isMine(c.author)) return [ok: false, error: 'only legal can resolve or reopen a comment']"
  - be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_24.json "if (!legal) return [ok: false, error: 'only legal can start a comment thread; you can reply to a comment that mentions you']"
```

```question
id: q.legal-comment-role-visibility
blocks: [legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags]
ask: The mention ruling of 2026-10-30 says a mention is what grants the person who asked sight of one comment. It names one reader. What does each team and role read of the comments — does all of Legal read everything, and what does a Non-Legal junior or senior read beyond the requester's mention-by-mention layer?
options: [all of Legal reads every comment whatever their role; a Non-Legal reader reads only the comments they are tagged in, a junior only their own and a senior everything they are tagged in, and everyone may reply to what they can see (recommended); only legal admins read everything and other legal roles read a narrower set; Non-Legal visibility stays exactly the 2026-10-30 requester ruling with no role split]
recommended: all of Legal reads every comment whatever their role; a Non-Legal reader reads only the comments they are tagged in, a junior only their own and a senior everything they are tagged in, and everyone may reply to what they can see
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, in the PM's own words — pm:answers.md "junior legal and legal admin can see all the comments; senior legal is read as included by inference, not stated — every narrower reading has a senior seeing less than their junior, and the inference stays marked on the row". Decided by dec.2026-11-01.teams-and-roles-decide-visibility; carried by legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags, which keeps the inference mark for Senior Legal
```

```question
id: q.legal-comment-the-request-page-carries-a-comments-tab
blocks: [legal-comment.r.the-request-page-carries-a-comments-tab]
ask: Comments work on each document — the pane is live, per-version, filtered, and the store round-trips — but the request page has no Comments tab, so there is no place to see every thread on a request at once. The spec's §8.8 describes that tab: all threads in one list, a document switcher with open counts, a status filter with counts, a person filter, search, shown only once any document has a comment. Is the tab owed now, or is the per-document pane enough?
options: [the tab is owed now, as §8.8 describes it, over the pane that already works; the per-document pane is enough and the tab waits; the tab waits for the Word-sync work to settle first]
recommended: the tab is owed now, as §8.8 describes it, over the pane that already works
default_if_no_answer: the tab is owed now, as §8.8 describes it, over the pane that already works
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, in her own words — pm:answers.md "log the comments tab in and raise to devs". Answered 2026-11-02, straight after the artifact walk confirmed the tab exists in neither build. legal-comment.r.the-request-page-carries-a-comments-tab carries it, and f.no-comments-tab-on-the-request-page is the dev gap: one tab over an existing working pane
```

```question
id: q.legal-comment-a-name-an-edit-adds
blocks: [legal-comment.r.a-name-an-edit-adds-is-a-mention]
ask: A comment's author can edit its words, but an edit saved only the words, so somebody named in an edit was not mentioned and could not see the comment (LB-434). Does an @mention added by an edit work like a first mention?
options: [yes: the person is mentioned as if named in the first words, and may read the comment and reply (recommended); no: the name stays in the words only, with no sight of the comment; an edit cannot name anybody, and a reply is how to bring somebody in]
recommended: yes: the person is mentioned as if named in the first words, and may read the comment and reply
default_if_no_answer: no: the name stays in the words only, with no sight of the comment
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes — pm:answers.md "Does an @mention added by an edit work like a first mention". Her reply on LB-434 repeats the question with its recommended yes and nothing else, and the ticket reads it as yes. A first mention brings no notice today, so neither does this one.
```

```question
id: q.legal-comment-a-name-an-edit-takes-out
blocks: [legal-comment.r.an-edit-replaces-the-mentions]
ask: When an edit takes somebody's name out of a comment, do they keep sight of it?
options: [yes: they stay in the comment's mentions, so an edit takes nothing away (recommended); no: the edit's names replace the mentions, and a person whose name is gone loses the comment]
recommended: yes: they stay in the comment's mentions, so an edit takes nothing away
default_if_no_answer: yes: they stay in the comment's mentions, so an edit takes nothing away
door: one-way
who: the PM, Apoorva Ankit and Hitansh Chandra
status: answered
answer: option B as this page writes them - pm:answers.md "no: the names in the edit replace the list, and a person whose name is gone loses the comment". She answered it on Atlas LB-660 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position. Recorded as dec.2026-11-19.an-edit-replaces-the-mentions.
```

```question
id: q.legal-comment-view-only-anchored-comments
blocks: [legal-comment.r.the-pane-beside-a-document-holds-the-version-on-screen]
ask: With the document drawn as the Word file in a sealed, script-free frame (q.legal-document-view-only-docx-preview), selecting words in it cannot start a comment on those words, and a thread's quote is not highlighted on the page. Threads still list, reply and resolve in the pane, a new thread can be started without a quote. The Word file's own comments are not drawn in the view (q.legal-document-view-only-word-comments). Is that acceptable?
options: [yes: threads in the pane without a highlight on the page; a quoted comment is made in Word, where it comes back as a thread (recommended, follows the request); no: keep selecting words to comment, which needs the frame to be readable by the page]
recommended: yes: threads in the pane without a highlight on the page; a quoted comment is made in Word, where it comes back as a thread
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
level: main
```

```question
id: q.legal-comment-phase-1-side-pane-off
blocks: [legal-comment.r.phase-1-the-side-pane-is-off, legal-comment.r.phase-1-comments-are-read-only]
ask: "Right panel off" means the side area next to the document with Comments, Playbook and Ask. Turn all of it off? Comments stay in the Comments tab.
options: [yes: the side pane and every way it opens are off in Phase 1; comments are read, read only, in the Comments tab (recommended); keep the side pane, read only]
recommended: yes: the side pane and every way it opens are off in Phase 1; comments are read, read only, in the Comments tab
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "the side pane next to the document (Comments, Playbook and Ask) is off, all of it". Apoorva Ankit on Atlas LB-506, 2026-11-14, her words "yes". Carried by dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only
level: main
```

```question
id: q.legal-comment-phase-1-keeps-the-document-actions
blocks: [legal-comment.r.phase-1-the-document-keeps-its-other-actions]
ask: Editing and writing comments are off. Should these stay on: upload a new version, Compare, Open in Word, delete a document, and signing?
options: [yes, keep all five (recommended); turn some of them off too]
recommended: yes, keep all five
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "upload a new version, Compare, Open in Word, delete a document and signing stay on". Apoorva Ankit on Atlas LB-506, 2026-11-14, her words "yes, keep all five". Carried by dec.2026-11-14.phase-1-side-pane-off-and-comments-read-only
level: main
```
