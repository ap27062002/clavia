---
id: legal-comment
kind: thing
title: Legal comment
part: part-4-requests
features: [feat.intake-documents]
stored_as: legal_comment
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Legal comment

## 1. What it is
A comment thread on one version of a request's document: the words it is about, who it is for, who has it, and the replies. `Legal Intake | Change Comment` starts a thread and replies to, resolves, reopens, edits or deletes one, and writes a line on the request's thread for each.

Documents are out of this book's run (dec.2026-10-28.intake-documents-out), and a comment hangs off a document, so this page gives the stored shape and the links. Nothing in the app calls `Legal Intake | Change Comment`, so it is a not-written row on part-0-front/features.md rather than an action page.

## 2. Fields
The store declares 16 fields, every one optional.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-comment.f.request-id | request | `requestId` | id | no | no | legal-comment.l.request | the request the document is on | be:entities/ENTITY_TYPE/legal_comment_0.json:76 "requestId" |
| legal-comment.f.document-id | document | `documentId` | id | no | no | legal-comment.l.document | the document the thread is on | be:entities/ENTITY_TYPE/legal_comment_0.json:88 "documentId" |
| legal-comment.f.version | version | `version` | number | no | no | n/a: a version number, not an id | which version of the document the thread is on | be:entities/ENTITY_TYPE/legal_comment_0.json:100 "version" |
| legal-comment.f.quote | quoted words | `quote` | text | no | no | n/a: not an id | the words of the document the thread is about | be:entities/ENTITY_TYPE/legal_comment_0.json:106 "quote" |
| legal-comment.f.block-id | paragraph | `blockId` | text | no | no | n/a: names a paragraph inside the document's text, not a record | the paragraph the quoted words are in | be:entities/ENTITY_TYPE/legal_comment_0.json:112 "blockId" |
| legal-comment.f.clause | clause | `clause` | text | no | no | n/a: not an id | the clause the words are in | be:entities/ENTITY_TYPE/legal_comment_0.json:119 "clause" |
| legal-comment.f.author | person | `author` | json | no | yes | legal-comment.l.author | who started the thread, copied in as a map of user id, name, email address and team | be:entities/ENTITY_TYPE/legal_comment_0.json:126 "author" |
| legal-comment.f.text | comment | `text` | text | no | yes | n/a: not an id | the words the person wrote | be:entities/ENTITY_TYPE/legal_comment_0.json:145 "text" |
| legal-comment.f.mentions | mentioned | `mentions` | json | no | yes | legal-comment.l.mentions | the people the comment mentions, each a map of user id and name | be:entities/ENTITY_TYPE/legal_comment_0.json:151 "mentions" |
| legal-comment.f.assignee | assigned to | `assignee` | id | no | yes | legal-comment.l.assignee | the platform user the thread is for; the first person mentioned, unless someone is named | be:entities/ENTITY_TYPE/legal_comment_0.json:167 "assignee" |
| legal-comment.f.assignee-name | assigned to (name) | `assigneeName` | text | no | yes | n/a: a name, not an id | the name of the person the thread is for | be:entities/ENTITY_TYPE/legal_comment_0.json:179 "assigneeName" |
| legal-comment.f.status | status | `status` | choice | no | no | n/a: not an id | where the thread stands; the three values are the states below | be:entities/ENTITY_TYPE/legal_comment_0.json:186 "status" |
| legal-comment.f.replies | replies | `replies` | json | no | yes | legal-comment.l.reply-author | the replies, each with its own id, its author, its words, when, and whether it was edited | be:entities/ENTITY_TYPE/legal_comment_0.json:208 "replies" |
| legal-comment.f.at | written at | `at` | date | no | no | n/a: not an id | when the thread was started | be:entities/ENTITY_TYPE/legal_comment_0.json:250 "at" |
| legal-comment.f.edited-at | edited at | `editedAt` | date | no | no | n/a: not an id | when the comment was last edited | be:entities/ENTITY_TYPE/legal_comment_0.json:258 "editedAt" |
| legal-comment.f.removed | removed | `removed` | bool | no | no | n/a: not an id | true takes the thread away and keeps the row | be:entities/ENTITY_TYPE/legal_comment_0.json:266 "removed" |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-comment.s.open | Open | the thread wants an answer | `status = open` | `Legal Intake \| Change Comment`, when it starts a thread or reopens one | `Legal Intake \| Change Comment`, on a reply or a resolve | no | be:entities/ENTITY_TYPE/legal_comment_0.json:195 "open" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "status: 'open', replies: []" |
| legal-comment.s.replied | Replied | someone has answered it | `status = replied` | `Legal Intake \| Change Comment`, on a reply | `Legal Intake \| Change Comment`, on a resolve or a reopen | no | be:entities/ENTITY_TYPE/legal_comment_0.json:199 "replied" |
| legal-comment.s.resolved | Resolved | the thread is settled | `status = resolved` | `Legal Intake \| Change Comment`, on a resolve | `Legal Intake \| Change Comment`, on a reopen | no | be:entities/ENTITY_TYPE/legal_comment_0.json:203 "resolved" · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "case 'resolve': set('status', 'resolved')" |

## 4. Part-way states
None: a thread waits on someone through its assignee, which is a field, not a run a person moves through.

## 5. Part-way things that reach it
None: no link carries a wait into a thread.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-comment.l.request | legal-request | `requestId` | one | nothing | id only | cascade legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | n/a: a request has no archived state | n/a: requests are never merged | n/a: no automation writes a thread from another thread | be:entities/ENTITY_TYPE/legal_comment_0.json:84 "ENTITY_ID:legal_request" · be:entities/ENTITY_TYPE/legal_comment_0.json:86 "foreignKeyConstraintEnforced" |
| legal-comment.l.document | legal-document | `documentId` | one | nothing | id only | n/a: no automation in the export deletes a document; taking one off sets its `removed` flag and keeps the row | n/a: a document has no archived state | n/a: documents are never merged | n/a: no automation writes a thread from another thread | be:entities/ENTITY_TYPE/legal_comment_0.json:96 "ENTITY_ID:legal_document" · be:entities/ENTITY_TYPE/legal_comment_0.json:98 "foreignKeyConstraintEnforced" |
| legal-comment.l.author | unknown | `author.userId` | one | nothing | id only | unknown q.legal-comment-person-ids | unknown q.legal-comment-person-ids | unknown q.legal-comment-person-ids | n/a: no automation writes a thread from another thread | be:entities/ENTITY_TYPE/legal_comment_0.json:131 "userId" |
| legal-comment.l.mentions | unknown | `mentions[].userId` | many | nothing | id only | unknown q.legal-comment-person-ids | unknown q.legal-comment-person-ids | unknown q.legal-comment-person-ids | n/a: no automation writes a thread from another thread | be:entities/ENTITY_TYPE/legal_comment_0.json:158 "userId" |
| legal-comment.l.reply-author | unknown | `replies[].author.userId` | many | nothing | id only | unknown q.legal-comment-person-ids | unknown q.legal-comment-person-ids | unknown q.legal-comment-person-ids | n/a: no automation writes a thread from another thread | be:entities/ENTITY_TYPE/legal_comment_0.json:224 "userId" |
| legal-comment.l.assignee | n/a: a platform user of the tenant (`USER`), which is not a record of this app and has no page | `assignee` | one | nothing | id only | unknown q.legal-comment-person-ids | unknown q.legal-comment-person-ids | unknown q.legal-comment-person-ids | n/a: no automation writes a thread from another thread | be:entities/ENTITY_TYPE/legal_comment_0.json:175 "USER" · be:entities/ENTITY_TYPE/legal_comment_0.json:177 "foreignKeyConstraintEnforced" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-request.delete (Delete a request for good) | legal-comment.l.request | cascade | A deleted request's documents and comments go with it, and a contract opened from it blocks the delete | legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | [open](../../answers/legal-request-delete.md) |
| legal-request.delete (Delete a request for good) | legal-comment.l.request | cascade | every comment on the request's documents is deleted | legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | [open](../../answers/legal-request-delete.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no action page writes a thread, so no rule shares a test.

## 9. Always-true rules
None: every rule about a thread is about one change to it, and the automation that makes them is not written.

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: not written: nothing in the app calls `Legal Intake \| Change Comment`, whose add op starts a thread; see the Not written table on part-0-front/features.md | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:179 "Legal Intake \| Change Comment" |
| update | n/a: not written: the same automation replies to, resolves, reopens and edits a thread, and nothing in the app calls it | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:179 "Legal Intake \| Change Comment" |
| delete | n/a: not written, and not a delete: the same automation sets `removed`, only for the thread's author, and keeps the row | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "only its author can delete a thread" |
| archive | n/a: a thread has no archived state; resolved is the nearest, and it can be reopened | be:entities/ENTITY_TYPE/legal_comment_0.json:186 "status" |
| restore | n/a: no op in the automation sets `removed` back to false | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "op must be reply, resolve, reopen, status, edit, delete, editReply or deleteReply" |
| move | n/a: a thread is on one version of one document and never moved | be:entities/ENTITY_TYPE/legal_comment_0.json:17 "A comment thread on one version of a request document" |
| copy | n/a: no automation writes a thread from another thread | be:entities/ENTITY_TYPE/legal_comment_0.json:17 "A comment thread on one version of a request document" |
| merge | n/a: threads are never merged | be:entities/ENTITY_TYPE/legal_comment_0.json:17 "A comment thread on one version of a request document" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-comment.history.event-lines | n/a: not written: today the writer is `Legal Intake \| Change Comment`, which nothing in the app calls | one legal-activity line of kind.legal-activity-ev.event per change, whose words name the version and the document and, for a new thread or a reply, carry the first 140 characters of what was written and the first person mentioned | legal-comment.f.text · legal-comment.f.mentions · legal-document.f.title · dec.2026-10-29.kept-for-ever-and-only-free-text-masked | yes, for ever: the line keeps the words it copied. Under dec.2026-10-29.kept-for-ever-and-only-free-text-masked the words are free text, to be masked once the request is done, and a name stays | for ever, under dec.2026-10-29.kept-for-ever-and-only-free-text-masked | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:418 "what: 'commented on v' + v + ' of ' + str(doc.title)" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-comment.keep.with-request | No PM answer says how long a thread is kept, and no automation in the export deletes one or sweeps one away: deleting a thread sets `removed` and keeps the row, its words and its replies. Whether a thread follows its request's keeping is q.legal-comment-keep. | duty.intake-keep-request | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_0.json:665 "set('removed', true)" |

## 13. Conflicts
None: no two sources disagree about a thread.

## 14. Open questions

```question
id: q.legal-comment-person-ids
blocks: [legal-comment.l.author, legal-comment.l.mentions, legal-comment.l.reply-author, legal-comment.l.assignee]
ask: A thread stores four kinds of person id: its author, each person mentioned, each reply's author and its assignee. Only the assignee is declared, as a tenant user, and not enforced. What do the other three name, and what happens to a thread when that user is removed from the tenant?
options: [all four are platform user ids; a removed user leaves the thread as it was, with the names it copied (recommended); all four are platform user ids, and a removed user is cleared from the assignee only; they are member ids of the legal team]
recommended: all four are platform user ids; a removed user leaves the thread as it was, with the names it copied
default_if_no_answer: all four are platform user ids; a removed user leaves the thread as it was, with the names it copied
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: open
answer: none
```

```question
id: q.legal-comment-keep
blocks: [legal-comment.keep.with-request]
ask: dec.2026-10-29.kept-for-ever-and-only-free-text-masked settled that a request and its thread are kept for ever, with free text masked once the request is done. A comment thread is a record of its own on a document, with a person's words and the replies to them. How long is it kept, and are its words masked once the request is done?
options: [as long as its request, which is for ever, with its words and its replies masked once the request is done, as free text is on the thread (recommended); as long as its request, with nothing masked; deleted with its document]
recommended: as long as its request, which is for ever, with its words and its replies masked once the request is done, as free text is on the thread
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```
