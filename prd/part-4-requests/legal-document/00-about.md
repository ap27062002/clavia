---
id: legal-document
kind: thing
title: Legal document
part: part-4-requests
features: [feat.intake-documents]
stored_as: legal_document
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Legal document

## 1. What it is
A document on a request - their paper, our draft, or a comparison of two versions - with its versions, newest last. Its text is not on this row: it lives in an editable doc that `artifactId` names.

Documents are out of this book's run (dec.2026-10-28.intake-documents-out), so the actions that write this record are not-written rows on part-0-front/features.md. The record is still written whenever a request is: `Legal Intake | Create Request` adds a document per attachment. This page gives the stored shape so the links into it, from the request, its thread and its comments, have a home.

## 2. Fields
The store declares 13 fields, every one optional.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.f.request-id | request | `requestId` | id | no | no | legal-document.l.request | the request the document is on | be:entities/ENTITY_TYPE/legal_document_4.json:54 "requestId" |
| legal-document.f.title | title | `title` | text | no | no | n/a: not an id | the document's name | be:entities/ENTITY_TYPE/legal_document_4.json:66 "title" |
| legal-document.f.kind | kind | `kind` | choice | no | no | n/a: not an id | a document or a comparison; the closed list is kind.legal-document-kind | be:entities/ENTITY_TYPE/legal_document_4.json:73 "kind" |
| legal-document.f.source | source | `source` | text | no | no | n/a: not an id | where the document came from, as plain text; see legal-document.conflict.source-is-text | be:entities/ENTITY_TYPE/legal_document_4.json:91 "source" |
| legal-document.f.shared | shared with the requester | `shared` | bool | no | no | n/a: not an id | true lets the person who asked see it | be:entities/ENTITY_TYPE/legal_document_4.json:98 "shared" |
| legal-document.f.current-version | current version | `currentVersion` | number | no | no | n/a: a version number, not an id | which version is the current one | be:entities/ENTITY_TYPE/legal_document_4.json:104 "currentVersion" |
| legal-document.f.signing | signing | `signing` | json | no | no | legal-document.l.signing-envelope | where the document stands with signing, as a state and an envelope id | be:entities/ENTITY_TYPE/legal_document_4.json:110 "signing" |
| legal-document.f.locked | locked | `locked` | bool | no | no | n/a: not an id | true stops the document being edited | be:entities/ENTITY_TYPE/legal_document_4.json:123 "locked" |
| legal-document.f.artifact-id | artifact | `artifactId` | id | no | no | legal-document.l.artifact | the editable doc that holds the document's text | be:entities/ENTITY_TYPE/legal_document_4.json:129 "artifactId" · be:entities/ENTITY_TYPE/legal_document_4.json:18 "its text is the editable doc artifactId names" |
| legal-document.f.last-edited | last edited | `lastEdited` | json | no | yes | legal-document.l.last-edited-by | who last edited it and when, as a map of user id, name, time and version | be:entities/ENTITY_TYPE/legal_document_4.json:136 "lastEdited" |
| legal-document.f.removed | removed | `removed` | bool | no | no | n/a: not an id | true takes the document off the request and keeps the row | be:entities/ENTITY_TYPE/legal_document_4.json:155 "removed" |
| legal-document.f.versions | versions | `versions` | json | no | yes | q.legal-document-version-ids | every version, newest last: its number and name, whose it is, who made it, its file, its comparison, its tracked changes, its approval and where it was sent | be:entities/ENTITY_TYPE/legal_document_4.json:161 "versions" |
| legal-document.f.contract-id | contract | `contractId` | id | no | no | legal-document.l.contract | set when the document belongs to a contract | be:entities/ENTITY_TYPE/legal_document_4.json:300 "contractId" |

## 3. States
None: the store gives a document no status field. `locked` and `removed` are flags, and where it stands with signing is a value inside `signing`.

## 4. Part-way states
None: a document holds nobody part way through anything. Who is waiting to sign is held on the request's signature requests.

## 5. Part-way things that reach it
None: no link carries a wait into a document.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-document.l.request | legal-request | `requestId` | one | nothing | id only | cascade legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | n/a: a request has no archived state | n/a: requests are never merged | n/a: the actions that write a document are not written; see the Not written table on part-0-front/features.md | be:entities/ENTITY_TYPE/legal_document_4.json:62 "ENTITY_ID:legal_request" · be:entities/ENTITY_TYPE/legal_document_4.json:64 "foreignKeyConstraintEnforced" |
| legal-document.l.last-edited-by | unknown | `lastEdited.userId` | one | nothing | id only | unknown q.legal-document-outside-ids | unknown q.legal-document-outside-ids | unknown q.legal-document-outside-ids | n/a: the actions that write a document are not written | be:entities/ENTITY_TYPE/legal_document_4.json:141 "userId" |
| legal-document.l.signing-envelope | unknown | `signing.envelopeId` | one | nothing | id only | unknown q.legal-document-outside-ids | unknown q.legal-document-outside-ids | unknown q.legal-document-outside-ids | n/a: the actions that write a document are not written | be:entities/ENTITY_TYPE/legal_document_4.json:118 "envelopeId" |
| legal-document.l.artifact | unknown | `artifactId` | one | nothing | id only | unknown q.legal-document-outside-ids | unknown q.legal-document-outside-ids | unknown q.legal-document-outside-ids | n/a: the actions that write a document are not written | be:entities/ENTITY_TYPE/legal_document_4.json:129 "artifactId" |
| legal-document.l.contract | n/a: a contract, stored in `OBJ_lb_contract`, whose thing page belongs to part-7-contracts and is not written | `contractId` | one | nothing | id only | n/a: no action in the inventory deletes a contract | n/a: contracts have no archive in the store | n/a: contracts are never merged | n/a: the actions that write a document are not written | be:entities/ENTITY_TYPE/legal_document_4.json:308 "ENTITY_ID:OBJ_lb_contract" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-comment.l.document | [legal-comment](../legal-comment/00-about.md) | id only | n/a: no automation in the export deletes a document; taking one off sets its `removed` flag and keeps the row | n/a: a document has no archived state | n/a: documents are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-request.delete (Delete a request for good) | legal-document.l.request | cascade | A deleted request's documents and comments go with it, and a contract opened from it blocks the delete | legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | [open](../../answers/legal-request-delete.md) |
| legal-request.delete (Delete a request for good) | legal-document.l.request | cascade | every document on the request is deleted with its versions | legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | [open](../../answers/legal-request-delete.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: documents are out of this run, so no rule here shares a test.

## 9. Always-true rules
None: documents are out of this run (dec.2026-10-28.intake-documents-out).

## 10. Actions
Every action that writes a document is a not-written row on part-0-front/features.md, because documents are out of this run.

| verb | action | source |
|---|---|---|
| create | n/a: not written: documents are out of this run. `Legal Document \| Add` adds one, and `Legal Intake \| Create Request` adds one per attachment | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:371 "Legal Document \| Add" |
| update | n/a: not written: documents are out of this run. `Legal Document \| Change` changes one | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:93 "Legal Document \| Change" |
| delete | n/a: no automation in the export deletes a document; `removed` takes one off the request and keeps the row | be:entities/ENTITY_TYPE/legal_document_4.json:155 "removed" |
| archive | n/a: a document has no archived state | be:entities/ENTITY_TYPE/legal_document_4.json:18 "A document on a request" |
| restore | n/a: not written: documents are out of this run | be:entities/ENTITY_TYPE/legal_document_4.json:155 "removed" |
| move | n/a: a document is written with its request and never moved to another | be:entities/ENTITY_TYPE/legal_document_4.json:54 "requestId" |
| copy | n/a: not written: documents are out of this run. A comparison is a document of its own made by `Legal Document \| Compare`, not a copy | be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_0.json:209 "Legal Document \| Compare" |
| merge | n/a: documents are never merged; a new version goes onto the same document | be:entities/ENTITY_TYPE/legal_document_4.json:18 "with its versions, newest last" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-document.history.version-lines | n/a: not written: documents are out of this run; today the writers are the `Legal Document \| …` automations and `Legal Intake \| Signing` | one legal-activity line of kind.legal-activity-ev.version, saying which version of which document was added, published or sent | legal-document.f.title | yes: the line keeps the document's title in its words | for as long as the request's thread, which is for ever | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1571 "ev: 'version'" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-document.keep.with-request | No PM answer says how long a document is kept, and no automation in the export deletes one or sweeps one away: taking a document off a request sets `removed` and keeps the row, its versions and the editable doc. Whether a document follows its request's keeping is q.legal-document-keep. | duty.intake-keep-request | be:entities/ENTITY_TYPE/legal_document_4.json:155 "removed" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-document.conflict.source-is-text | a request keeps its `source` as a closed list of channels | a document keeps its `source` as plain text, with no list, so the same stored name holds different things on the two records | q.legal-document-source-values | be:entities/ENTITY_TYPE/legal_request_1.json:251 "source" · be:entities/ENTITY_TYPE/legal_document_4.json:91 "source" |

## 14. Open questions

```question
id: q.legal-document-outside-ids
blocks: [legal-document.l.last-edited-by, legal-document.l.signing-envelope, legal-document.l.artifact]
ask: A document stores three ids the store does not declare as keys: who last edited it (`lastEdited.userId`), its signature envelope (`signing.envelopeId`) and its editable doc (`artifactId`). What does each name?
options: [a platform user id, the signing provider's own envelope handle, and the platform's doc artifact; none is a record of this app, so each stays as data (recommended); the same, except that the envelope id names one of the request's signature requests; leave all three unread until documents come into the book]
recommended: a platform user id, the signing provider's own envelope handle, and the platform's doc artifact; none is a record of this app, so each stays as data
default_if_no_answer: a platform user id, the signing provider's own envelope handle, and the platform's doc artifact; none is a record of this app, so each stays as data
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: open
answer: none
```

```question
id: q.legal-document-version-ids
blocks: [legal-document.f.versions]
ask: Each version of a document carries maps the store declares no keys for: who made it, a drive item, a comparison, an approval, and the lists it was sent in. Which of these hold ids, and of what?
options: [read the `Legal Document | …` automations when documents come into the book, and write a link row for each id found (recommended); none of them holds an id of this app; each holds a platform user id for a person and nothing else]
recommended: read the `Legal Document | …` automations when documents come into the book, and write a link row for each id found
default_if_no_answer: read the `Legal Document | …` automations when documents come into the book, and write a link row for each id found
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: open
answer: none
```

```question
id: q.legal-document-keep
blocks: [legal-document.keep.with-request]
ask: dec.2026-10-29.kept-for-ever-and-only-free-text-masked settled that a request and its thread are kept for ever. It says nothing of the request's documents, which are records of their own with every version and the editable doc. How long is a document kept, and is anything in it masked once the request is done?
options: [as long as its request, which is for ever, with nothing masked: a document is the work itself, not free text about it (recommended); as long as its request, with the versions' personal values masked once the request is done; for a period of its own, after which the versions and the editable doc are erased]
recommended: as long as its request, which is for ever, with nothing masked: a document is the work itself, not free text about it
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-document-source-values
blocks: [legal-document.conflict.source-is-text]
ask: A request's `source` is a closed list of channels; a document's `source` is plain text. What does a document's source hold, and should it be a closed list too?
options: [read what the `Legal Document | …` automations write when documents come into the book, and make it a closed list of those values (recommended); leave it as plain text; rename it, so one stored name does not mean two things]
recommended: read what the `Legal Document | …` automations write when documents come into the book, and make it a closed list of those values
default_if_no_answer: read what the `Legal Document | …` automations write when documents come into the book, and make it a closed list of those values
door: two-way
who: the agent team that owns the Legal Intake automations (LB-68)
status: open
answer: none
```
