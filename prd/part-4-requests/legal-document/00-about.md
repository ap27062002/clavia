---
id: legal-document
kind: thing
title: Document on a request
part: part-4-requests
features: []
stored_as: legal_document
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Document on a request

## 1. What it is
One document hanging off one request: the other side's paper, a draft of ours, Clavia's first draft from a template, or a comparison of two of them. Its wording is not kept here — the row holds a handle to the editable doc the platform stores, and a list of versions, newest last.

The documents feature is out of scope by [dec.2026-10-28.intake-documents-out](../../decisions/dec.2026-10-28.intake-documents-out.md), so this page is the table and nothing more: the seven automations that write it are not-written rows on [features.md](../../part-0-front/features.md), and section 9 holds no rule. The table is still written because `Legal Intake | Create Request` adds one row of it per attachment and per template picked, so a reader of the request's own page meets this record whether or not the feature is written.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.f.request-id | request | `requestId` | id | no | no | legal-document.l.request | the request this document hangs off. Declared a foreign key to the request object, and the constraint is switched off, so a key with no row behind it is stored without complaint | be:entities/ENTITY_TYPE/legal_document_4.json:54 "requestId" · be:entities/ENTITY_TYPE/legal_document_4.json:64 "foreignKeyConstraintEnforced" |
| legal-document.f.title | title | `title` | text | no | no | n/a: not an id | what the document is called in the request's document list. For a template draft it is the template's own title; for an uploaded file it is the file name with its extension taken off | be:entities/ENTITY_TYPE/legal_document_4.json:66 "title" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1088 "title = doc.title ? str(doc.title) : fname.replaceAll" |
| legal-document.f.kind | kind | `kind` | choice | no | no | n/a: not an id | whether the row is a document or a comparison of two of them; the closed list is on [kinds-legal-document-kind.md](../kinds-legal-document-kind.md). A comparison is read-only: it takes no new version | be:entities/ENTITY_TYPE/legal_document_4.json:73 "kind" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1088 "a comparison is read-only: it takes no new version" |
| legal-document.f.source | whose it is | `source` | text | no | no | n/a: not an id | whose paper the document is, as one of three words the code writes: `ours`, `theirs` or `clavia`. The object titles the column Source and declares no list, so nothing stops a fourth word being stored. A template draft is Clavia's, an upload follows the request's own paper | be:entities/ENTITY_TYPE/legal_document_4.json:91 "source" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1571 "source: whose, shared: false, currentVersion: 1, locked: false, removed: false" · fe:data/intakeRecords.ts:147 "whose it is: ours \| theirs \| clavia" |
| legal-document.f.shared | shared with the requester | `shared` | bool | no | no | n/a: not an id | true means the person who asked may see this document on their own page. Every row is created false and no automation ever sets it true, so nothing is ever shared; legal-document.conflict.nothing-shares-one is that gap | be:entities/ENTITY_TYPE/legal_document_4.json:100 "Shared with the requester" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1571 "shared: false" |
| legal-document.f.current-version | current version | `currentVersion` | number | no | no | n/a: not an id | which numbered version in `versions` is the one being worked on; it is set to the new version's own number each time one is saved | be:entities/ENTITY_TYPE/legal_document_4.json:104 "currentVersion" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1571 "fieldName: 'properties.currentVersion', setValue: n" |
| legal-document.f.signing | signing | `signing` | json | no | no | legal-document.l.signing-envelope | where the document stands with the signers: a state of `out`, `signed`, `declined` or `voided`, and the handle of the envelope it went out in | be:entities/ENTITY_TYPE/legal_document_4.json:110 "signing" · be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_0.json:631 "[signing: [state: 'out', envelopeId: envId], locked: true]" |
| legal-document.f.locked | locked | `locked` | bool | no | no | n/a: not an id | true while the document is out for signature or signed, so no new version may be saved over it; a declined or voided envelope puts it back to false | be:entities/ENTITY_TYPE/legal_document_4.json:123 "locked" · be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_0.json:631 "[signing: [state: 'declined', envelopeId: e.id], locked: false]" |
| legal-document.f.artifact-id | artifact | `artifactId` | id | no | no | legal-document.l.artifact | the handle of the editable doc the platform stores, which is where the wording actually lives; the object's own description says the text is the editable doc this names | be:entities/ENTITY_TYPE/legal_document_4.json:129 "artifactId" · be:entities/ENTITY_TYPE/legal_document_4.json:18 "its text is the editable doc artifactId names" |
| legal-document.f.last-edited | last edited | `lastEdited` | json | no | yes | legal-document.l.last-edited-by | declared to hold who last edited the wording and when: a platform user id, that person's name, a moment and a version number. It holds a person's name, so it is personal. Nothing in the app or in any automation writes it, and nothing reads it | be:entities/ENTITY_TYPE/legal_document_4.json:136 "lastEdited" · be:entities/ENTITY_TYPE/legal_document_4.json:144 "name" |
| legal-document.f.removed | removed | `removed` | bool | no | no | n/a: not an id | true means the document has been deleted and the list stops showing it. It is a flag, not an erasure: the same automation sets it back to false, and nothing takes the row or its versions out of the store. legal-document.conflict.delete-is-a-flag is that tension | be:entities/ENTITY_TYPE/legal_document_4.json:155 "removed" · be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:246 "fieldName: 'properties.removed', setValue: del" |
| legal-document.f.versions | versions | `versions` | list | no | yes | n/a: the only ids inside a version are the file handles of an outside store, and no thing page in this book stands behind them | every saved version of the document, newest last, each with its number, its name, whose it is, who made it, the file or the preview file it came from, the note typed with it, its tracked changes, its comparison marks, its approval and its moment. It is personal: `by` holds a person's id and name, `note` holds words a person typed, and a file's name is whatever the person called it | be:entities/ENTITY_TYPE/legal_document_4.json:161 "versions" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1571 "Map by = whose == 'clavia' ? [name: 'Clavia'] : [userId: userId, name: userName]" |
| legal-document.f.contract-id | contract | `contractId` | id | no | no | legal-document.l.contract | declared a foreign key to the contract object, with the constraint switched off, for the contract a document ends up under. Nothing writes it: the automation that opens a contract from a request copies the request's documents into the retired document and version objects instead. legal-document.conflict.contract-is-never-written is that gap | be:entities/ENTITY_TYPE/legal_document_4.json:300 "contractId" · be:entities/ENTITY_TYPE/legal_document_4.json:308 "ENTITY_ID:OBJ_lb_contract" |

## 3. States
Two stored places hold a state. `removed` says whether the document is still in the list. `signing.state` says where it stands with the signers, and a document that has never gone out for signature has no signing state at all. The enters-by and leaves-by cells name the automation in words, because every action on this thing is a not-written row rather than a page.

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-document.s.live | In the list | the document is one of the request's documents | `removed = false` | `Legal Document \| Add`, which creates every row with the flag false | `Legal Document \| Change`, told to delete | no | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1571 "removed: false" |
| legal-document.s.removed | Deleted | the document has been deleted and the list stops showing it, while the row and its versions stay in the store | `removed = true` | `Legal Document \| Change`, told to delete, which refuses when the flag is already true | `Legal Document \| Change`, told to restore, which refuses when the flag is not true | no | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:246 "already deleted" |
| legal-document.s.out-for-signature | Out for signature | the document has gone to the signers and is locked against a new version | `signing.state = out` | `Legal Intake \| Signing`, when the envelope is sent | `Legal Intake \| Signing`, when the envelope completes, is declined or is voided | no | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_0.json:631 "[signing: [state: 'out', envelopeId: envId], locked: true]" |
| legal-document.s.signed | Signed | every side has signed, and the document stays locked | `signing.state = signed` | `Legal Intake \| Signing`, when the envelope completes | n/a: nothing in any automation moves a signed document to another signing state | yes | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_0.json:631 "[signing: [state: 'signed', envelopeId: e.id], locked: true]" |
| legal-document.s.declined | Declined | a signer refused, and the document is unlocked so a new version may be saved | `signing.state = declined` | `Legal Intake \| Signing`, when a signer declines | `Legal Intake \| Signing`, when a later envelope is sent | no | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_0.json:631 "[signing: [state: 'declined', envelopeId: e.id], locked: false]" |
| legal-document.s.voided | Voided | the envelope was withdrawn, and the document is unlocked again | `signing.state = voided` | `Legal Intake \| Signing`, when the envelope is voided | `Legal Intake \| Signing`, when a later envelope is sent | no | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_0.json:631 "[signing: [state: 'voided', envelopeId: e.id], locked: false]" |

## 4. Part-way states
None: a document holds nobody part way through anything. A signer waiting to sign is held on the envelope the signing automation keeps on the request, not on the document, which carries only the state that envelope last put on it.

## 5. Part-way things that reach it
None: no link carries a wait from another thing into a document, and this thing has no action page that could own a part-way row.

## 6. Links it stores
Two of the five rows say `to: unknown`, and each names the question that asks it. The map of who last edited the wording holds a platform user id and a name, and nothing writes or reads it, so what record stands behind that id cannot be read off the code at all. The envelope id names the envelope the document went out in, which the signing automation keeps as a list on the request rather than as a record of its own, so there is no row anywhere for it to point at today.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-document.l.request | legal-request | `requestId` | one | nothing | id only | unknown q.legal-document-when-the-request-goes | n/a: a request has no archive and no archived state | n/a: requests are never merged | n/a: a document is never copied; a second draft is a second version of the same document | be:entities/ENTITY_TYPE/legal_document_4.json:54 "requestId" |
| legal-document.l.last-edited-by | unknown | `lastEdited.userId` | one | nothing | id only | unknown q.legal-document-last-edited-by | unknown q.legal-document-last-edited-by | unknown q.legal-document-last-edited-by | n/a: a document is never copied | be:entities/ENTITY_TYPE/legal_document_4.json:141 "userId" |
| legal-document.l.signing-envelope | unknown | `signing.envelopeId` | one | nothing | id only | unknown q.legal-document-signing-envelope | unknown q.legal-document-signing-envelope | unknown q.legal-document-signing-envelope | n/a: a document is never copied | be:entities/ENTITY_TYPE/legal_document_4.json:118 "envelopeId" |
| legal-document.l.contract | n/a: a contract, stored in `OBJ_lb_contract`, whose thing page is not written this run | `contractId` | one | nothing | id only | n/a: nothing writes this column, so no contract's delete can reach a document through it; legal-document.conflict.contract-is-never-written names the gap | n/a: contracts have no archive in this app | n/a: contracts are never merged | n/a: a document is never copied | be:entities/ENTITY_TYPE/legal_document_4.json:308 "ENTITY_ID:OBJ_lb_contract" |
| legal-document.l.artifact | n/a: the platform's own stored doc record, which is the `e-artifact-detail` not-written row on the features page | `artifactId` | one | nothing | id only | n/a: nothing in this app deletes a platform doc record | n/a: a platform doc record has no archive in this app | n/a: a platform doc record is never merged by this app | n/a: a document is never copied | be:entities/ENTITY_TYPE/legal_document_4.json:129 "artifactId" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-comment.l.document | [legal-comment](../legal-comment/00-about.md) | id only | unknown q.legal-comment-a-request-delete-and-its-comments | n/a: a document has no archive and no archived state; it has a removed flag of its own instead | n/a: documents are never merged; no automation on disk merges one |
| legal-request.l.main-document | [legal-request](../legal-request/00-about.md) | id only | n/a: documents are out of this run under dec.2026-10-28.intake-documents-out, so no delete of one is written yet | n/a: documents have no archive | n/a: documents are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (legal-request). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.l.main-document | keep | the document row is neither read nor written: the run stores whatever handle it is given, so a request can be pointed at a document that does not exist | n/a: the document row itself is not touched, and documents are out of this run under dec.2026-10-28.intake-documents-out | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-for-counterparty | keep | the other side stays named as the one waited on after the status has left Waiting, so the requester's own view goes on telling them the other side owes the next move | legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-for-legal | keep | legal stays named as the side waited on after the status has left Waiting, for the same reason, and a later move into Waiting replaces it with the requester without saying so | legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-for-requester | clear | the person who asked stops being the one waited on the moment the status leaves Waiting, and is also made the one waited on whenever the status enters Waiting, whichever side was named before | legal-activity.legal-intake-update-field.r.waiting-sets-the-requester-and-only-the-requester-is-cleared | [open](../../answers/legal-activity-legal-intake-update-field.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: a condition is a test several rules share, and this page holds no rule, because every action on a document is a not-written row under [dec.2026-10-28.intake-documents-out](../../decisions/dec.2026-10-28.intake-documents-out.md).

## 9. Always-true rules
None: the documents feature is out of scope under [dec.2026-10-28.intake-documents-out](../../decisions/dec.2026-10-28.intake-documents-out.md), so no behaviour of a document is written as a rule this run. What each of the seven automations does is a not-written row on [features.md](../../part-0-front/features.md), and the facts above are the stored shape only.

## 10. Actions
Seven automations write this object and not one of them has a page, because the feature is out this run. Each cell therefore names what writes the row and the not-written reason, rather than an action id this book has not defined.

| verb | action | source |
|---|---|---|
| create | n/a: `Legal Document \| Add` creates a row, and it is a not-written row on the features page under dec.2026-10-28.intake-documents-out | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:371 "Legal Document \| Add" |
| update | n/a: `Legal Document \| Change` renames a document or a version, and it is a not-written row under dec.2026-10-28.intake-documents-out | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:93 "Legal Document \| Change" |
| delete | n/a: `Legal Document \| Change`, told to delete, sets the removed flag; it is a not-written row under dec.2026-10-28.intake-documents-out, and legal-document.conflict.delete-is-a-flag says what the flag is not | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:246 "op must be rename, delete or restore" |
| archive | n/a: a document has no archive; the object declares no archived state and the removed flag is the only way one leaves the list | be:entities/ENTITY_TYPE/legal_document_4.json:155 "removed" |
| restore | n/a: `Legal Document \| Change`, told to restore, puts the removed flag back to false; it is a not-written row under dec.2026-10-28.intake-documents-out | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:246 "not deleted" |
| move | n/a: a document belongs to one request and moves nowhere; nothing writes its request column after the row is created | be:entities/ENTITY_TYPE/legal_document_4.json:54 "requestId" |
| copy | n/a: a document is never copied; a second draft is a second version on the same row | be:entities/ENTITY_TYPE/legal_document_4.json:161 "versions" |
| merge | n/a: two documents are never merged; a comparison of two of them is a third row of its own kind | be:entities/ENTITY_TYPE/legal_document_4.json:86 "comparison" |
| save a version | n/a: `Legal Document \| Save Version` adds one version, and it is a not-written row under dec.2026-10-28.intake-documents-out | be:entities/WORKFLOW_DEFINITION/6adf4d0a923f9d23880fb640_0.json:229 "Legal Document \| Save Version" |
| compare | n/a: `Legal Document \| Compare` writes a comparison row, and it is a not-written row under dec.2026-10-28.intake-documents-out | be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_0.json:209 "Legal Document \| Compare" |
| approve | n/a: `Legal Document \| Approval` writes the approval onto a version, and it is a not-written row under dec.2026-10-28.intake-documents-out | be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json:101 "Legal Document \| Approval" |
| send for signature | n/a: `Legal Intake \| Signing` sets the signing state and the lock, and it is a not-written row under dec.2026-10-28.intake-documents-out; it also writes the request, so the request's own page names the fields it sets there | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_0.json:299 "Legal Intake \| Signing" |
| take what a chat turn produced | n/a: `Legal Intake \| After Turn` saves what an assistant turn wrote as a new version, and it is a not-written row under dec.2026-10-28.intake-documents-out | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_0.json:201 "Legal Intake \| After Turn" |

## 11. History rule
Every automation that writes a document writes one row on the request's activity thread beside it, which is the `legal_activity` record and its own page. The automation is named in words below, because none of the seven has a page this run.

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-document.history.version-line | n/a: every one of the seven automations above, each a not-written row under dec.2026-10-28.intake-documents-out | one activity row with an event of `version`, whose words name the document and the version: `deleted <title>`, `renamed v2 from <old> to <new>`, `added v3 of <title>` | legal-document.f.title · legal-document.f.versions | yes, for ever: the row keeps the title and the version name it copied, and under dec.2026-10-29.nothing-is-masked-access-is-the-protection nothing masks either and nothing erases either | for ever | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:246 "ev: 'version', what: what" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-document.keep.for-ever | A document and every version on it are kept as long as the request they hang off, which is for ever: nothing sweeps either away on a timer. Deleting a document sets its removed flag, which takes it out of the list and leaves the row and all its versions in the store, so that operation is not an erasure. Nothing is masked and nothing is dropped at any point, under dec.2026-10-29.nothing-is-masked-access-is-the-protection, so the values a version carries — who made it, what they typed in the note, what they called the file — stay in clear for as long as the row does. The one real erasure named anywhere is a legal admin deleting the whole request, under dec.2026-10-28.delete-is-a-hard-delete, which that decision says takes its documents and their versions away for good; q.legal-document-when-the-request-goes asks how that reaches a document, because nothing in the new layer cascades to one. So who may reach the request is the whole of the protection on any of it. | n/a: no duty on the goals page names a document; duty.intake-keep-request names a request and its activity thread, and the documents feature is out this run | pm:answers.md:26 "a request and its activity thread are kept for ever and nothing sweeps them away" · pm:answers.md:36 "nothing is masked at all: masking is the wrong tool and it is dropped" · pm:answers.md:8 "take the request, its thread, its documents and their versions away for good at once" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-document.conflict.nothing-shares-one | the object declares a Shared with the requester column, and the requester's own page filters its document list down to the rows marked shared, so the whole feature of showing a requester their documents rests on that one flag | every row is created with the flag false and no automation ever sets it true, so the filter can never match and a requester's page shows nothing but its empty line. Nothing on any screen writes it either | q.legal-document-nothing-shares-one | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:1571 "shared: false" · fe:clavia/intake/RequesterPortal.tsx:53 "filter((d) => d.shared === true)" |
| legal-document.conflict.contract-is-never-written | the object declares legal-document.f.contract-id, a Contract column, as a foreign key to the contract object, and indexes it, so a document is meant to be findable from the contract it ended up under | the automation that opens a contract from a request writes the key back onto the request and copies the request's documents into the retired document and version objects, so it never writes this column; no other automation writes it, and no screen reads it | q.legal-document-contract-never-written | be:entities/ENTITY_TYPE/legal_document_4.json:308 "ENTITY_ID:OBJ_lb_contract" · be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_2.json:28 "copies the request's legal_document rows into OBJ_lb_request_document / OBJ_lb_document_version" |
| legal-document.conflict.delete-is-a-flag | dec.2026-10-28.delete-is-a-hard-delete, a one-way door the PM closed on 2026-10-28 and confirmed again on 2026-10-29, says a delete takes the request, its thread, its documents and their versions away for good | the code's own delete of one document sets a removed flag and offers a restore that puts it back, so the row and every version on it stay in the store and the word delete means hidden from a list. Whether a document's own Delete is meant to be the same permanent delete as the request's is not settled anywhere | q.legal-document-delete-is-a-flag | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:246 "op must be rename, delete or restore" · pm:answers.md:8 "take the request, its thread, its documents and their versions away for good at once" |
| legal-document.conflict.source-means-two-things | legal-document.f.source is a column named `source` whose meaning on this record is whose paper the document is: ours, theirs or Clavia's. The frontend says so in as many words where it reads the row | a request stores a column of the same name, `source`, whose meaning is which channel the ask arrived on — Slack, Outlook, a form — and it is a declared pick list where this one is free text. A reader who meets both records on one screen meets one stored name with two unrelated meanings and two different shapes | q.legal-document-source-means-two-things | be:entities/ENTITY_TYPE/legal_document_4.json:91 "source" · fe:data/intakeRecords.ts:147 "whose it is: ours \| theirs \| clavia" |
| legal-document.conflict.history-personal | the activity row each of the seven automations writes carries the document's title and the version's name into its words, and the version name a person typed is part of a field this page marks personal | the book's own rule is that history never copies a personal field. dec.2026-10-29.nothing-is-masked-access-is-the-protection settles that nothing on a request or its thread is masked or erased, which keeps the copy there rather than taking it out, and leaves who may reach the request as the only protection on it | q.legal-document-history-personal | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_0.json:246 "renamed v' + n + ' from ' + old + ' to ' + str(p.name)" |

## 14. Open questions

```question
id: q.legal-document-last-edited-by
blocks: [legal-document.l.last-edited-by, legal-document.f.last-edited]
ask: The Last edited map on a document holds a platform user id and a name. Nothing writes it and nothing reads it, so the code does not show what record the id points at. What should it point at, and should it be written at all?
options: [the platform user, as the id already suggests, written by the save-version automation whenever a person saves one; the legal team member record, so a document's last editor reads the same way as a request's assignee; nothing: the column comes out, because the newest version already carries who made it and when]
recommended: nothing: the column comes out, because the newest version already carries who made it and when
default_if_no_answer: nothing: the column comes out, because the newest version already carries who made it and when
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-document-signing-envelope
blocks: [legal-document.l.signing-envelope, legal-document.f.signing, legal-document.s.out-for-signature]
ask: A document carries the id of the envelope it went out in. The signing automation keeps the envelopes as a list on the request, not as a record of their own, so the id points at an item inside another record's JSON. What should it point at?
options: [an item in the request's own envelope list, which is what it points at today, so the pair is data and not a link into a record; a record of its own for an envelope, so several documents in one envelope share a row and the signers hang off it; the signing provider's own envelope handle only, so the pair is an outside handle and not a link into this app]
recommended: a record of its own for an envelope, so several documents in one envelope share a row and the signers hang off it
default_if_no_answer: an item in the request's own envelope list, which is what it points at today, so the pair is data and not a link into a record
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-document-nothing-shares-one
blocks: [legal-document.conflict.nothing-shares-one, legal-document.f.shared]
ask: A requester's page shows only the documents marked shared, and nothing anywhere ever marks one. So a requester can never see a document, however ready it is. Who marks a document shared, and when?
options: [a person in legal marks each document shared, one at a time, and nothing is shared until they do; a document is shared when it is sent out for signature, so the final copy appears on the requester's page by itself; every document on a request is visible to the person who asked, and the column comes out]
recommended: a person in legal marks each document shared, one at a time, and nothing is shared until they do
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-document-contract-never-written
blocks: [legal-document.conflict.contract-is-never-written, legal-document.f.contract-id, legal-document.l.contract]
ask: A document declares a Contract column, indexed as a foreign key, and nothing writes it. The automation that opens a contract from a request copies the request's documents into the two retired document objects instead of pointing the live rows at the contract. Which of the two is the target?
options: [point the live document rows at the contract and stop copying them, so one document has one row whatever part of the app is looking at it; keep the copy into the retired objects, and take the Contract column off the document; keep both, because the contract part of the app reads its own copies and the request part reads these rows]
recommended: point the live document rows at the contract and stop copying them, so one document has one row whatever part of the app is looking at it
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit, with whoever owns the Contracts part
status: open
answer: none
```

```question
id: q.legal-document-delete-is-a-flag
blocks: [legal-document.conflict.delete-is-a-flag, legal-document.f.removed, legal-document.s.removed]
ask: dec.2026-10-28.delete-is-a-hard-delete says a delete takes the request, its thread, its documents and their versions away for good, and the PM confirmed on 2026-10-29 that the decision stands and that a soft-delete flag on a request is the code being wrong. Deleting one document on its own is not the same operation, and nothing settles it: the code sets a removed flag and offers a restore. Is a document's own Delete meant to be the same permanent delete?
options: [yes, the same as the request's: deleting a document takes the row and every version on it away for good, so the restore goes and the flag is a defect like the request's; no: a document's own Delete is a hide with an undo, which is what the flag and the restore are, and the permanent delete is the request's alone; no, and it is renamed on every screen, so nobody reads the word delete as permanent on a document]
recommended: no: a document's own Delete is a hide with an undo, which is what the flag and the restore are, and the permanent delete is the request's alone
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-document-history-personal
blocks: [legal-document.conflict.history-personal, legal-document.history.version-line]
ask: Every write to a document puts one activity row on the request's thread, and its words carry the version's name, which is whatever the person saving it typed. May an activity row keep a typed value copied off a document, on the same ground that dec.2026-10-29.nothing-is-masked-access-is-the-protection keeps the request's own typed words?
options: [yes, on the same ground: nothing on a request or its thread is masked or erased, and a version line is unreadable without the name it quotes; the row keeps the version number and drops the name, so the thread reads as a sequence without quoting anybody's words; the row keeps the name until the document is deleted and the name goes with it]
recommended: yes, on the same ground: nothing on a request or its thread is masked or erased, and a version line is unreadable without the name it quotes
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-document-when-the-request-goes
blocks: [legal-document.l.request, legal-document.keep.for-ever]
ask: dec.2026-10-28.delete-is-a-hard-delete says deleting a request takes its documents and their versions away for good. In the layer the app reads now, deleting a request sets a flag on the request itself and nothing touches its documents at all, so a deleted request's documents stay in the store with their request key still pointing at it. What is meant to happen to a document when its request goes?
options: [cascade: the request's delete takes every document on it and every version of each, which is what dec.2026-10-28.delete-is-a-hard-delete says and what no code does; block: a request with a document on it may not be deleted until its documents are dealt with one by one; keep: the documents stay and lose their request, so a record of what was drafted survives the request being removed]
recommended: cascade: the request's delete takes every document on it and every version of each, which is what dec.2026-10-28.delete-is-a-hard-delete says and what no code does
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: open
answer: none
```

```question
id: q.legal-document-source-means-two-things
blocks: [legal-document.conflict.source-means-two-things, legal-document.f.source]
ask: A document's `source` column holds whose paper it is, as one of ours, theirs or clavia, and it is free text. A request's `source` column holds which channel the ask arrived on, and it is a pick list. One stored name, two unrelated meanings, on two records a reader reads side by side. Should the document's column be renamed, and should it become a closed list?
options: [rename it to whose and declare the three values as a closed list, so the name says what it holds and a fourth word cannot be stored; rename it to whose and leave it free text, because a comparison may yet want a fourth word; leave the name alone and write the clash down, because renaming a stored column costs more than the confusion does]
recommended: rename it to whose and declare the three values as a closed list, so the name says what it holds and a fourth word cannot be stored
default_if_no_answer: leave the name alone and write the clash down, because renaming a stored column costs more than the confusion does
door: two-way
who: the PM, Apoorva Ankit
status: open
answer: none
```
