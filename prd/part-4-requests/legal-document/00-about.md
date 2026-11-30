---
id: legal-document
kind: thing
title: Legal document
part: part-4-requests
features: [feat.intake-documents, feat.request-doc-playbook-ask, feat.every-version-editable]
stored_as: legal_document
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Legal document

## 1. What it is
One document hanging off one request: the other side's paper, a draft of ours, Clavia's first draft from a template, or a comparison of two of them. Its wording is not kept here — the row holds a handle to the editable doc the platform stores, and a list of versions, newest last.

Documents are back in scope, by [dec.2026-10-30.intake-documents-back-in](../../decisions/dec.2026-10-30.intake-documents-back-in.md), which reversed the decision of 2026-10-28 that had put them out. One of the seven automations that write this record, `Legal Document | Add`, has had its page since LB-192 ([add.md](add.md)); the other six are still not-written rows on [features.md](../../part-0-front/features.md), and each of those rows now says the page is owed rather than that the feature is out: writing them is a pass of its own and is not this one. What this pass did carry in is the PM's answers of 2026-10-30 to four of the one-way doors on the record itself, so section 9 now holds four rules where it held none. The table was written before any of that, because `Legal Intake | Create Request` adds one row of it per attachment and per template picked, so a reader of the request's own page meets this record whether or not the feature is written.

## 2. Fields
The store declares 13 fields, every one of them optional.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.f.request-id | request | `requestId` | id | no | no | legal-document.l.request | the request this document hangs off. Declared a foreign key to the request object, and the constraint is switched off, so a key with no row behind it is stored without complaint | be:entities/ENTITY_TYPE/legal_document_14.json "requestId" · be:entities/ENTITY_TYPE/legal_document_14.json "foreignKeyConstraintEnforced" |
| legal-document.f.title | title | `title` | text | no | no | n/a: not an id | what the document is called in the request's document list. For a template draft it is the template's own title; for an uploaded file it is the file name with its extension taken off. On legal-document.add no person types it (legal-document.add.r.a-file-becomes-a-document-or-the-next-version): it is set from the uploaded file's name (or the template's title); a person may change it later only by a rename (legal-document.update). No screen control writes it: legal-document.update.r.a-title-rename-writes-one-field sets it from a backend call alone | be:entities/ENTITY_TYPE/legal_document_14.json "title" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "title = doc.title ? str(doc.title) : fname.replaceAll" |
| legal-document.f.kind | kind | `kind` | choice | no | no | n/a: not an id | whether the row is a document or a comparison of two of them; the closed list is on [kinds-legal-document-kind.md](../kinds-legal-document-kind.md). A comparison takes new versions like any document (legal-document.add.r.a-comparison-takes-new-versions, the PM's 2026-11-04 ruling); the add automation still refuses one today, the developers' gap | be:entities/ENTITY_TYPE/legal_document_14.json "kind" · pm:request-2026-11-04-comparisons-stay-editable.md "keep comparisons editable" |
| legal-document.f.source | whose it is | `source` | text | no | no | n/a: not an id | whose paper the document is, as one of three words the code writes: `ours`, `theirs` or `clavia`. The object titles the column Source and declares no list, so nothing stops a fourth word being stored. A template draft is Clavia's, an upload follows the request's own paper. On legal-document.add no person types it (legal-document.add.r.a-file-becomes-a-document-or-the-next-version): it is set from whose paper the upload is, picked as a choice (Our revision, Their paper) | be:entities/ENTITY_TYPE/legal_document_14.json "source" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "source: whose, shared: false, currentVersion: 1, locked: false, removed: false" · fe:data/intakeRecords.ts "whose it is: ours \| theirs \| clavia" |
| legal-document.f.shared | shared with the requester | `shared` | bool | no | no | n/a: not an id | a column nothing uses. It was declared to mean that the person who asked may see this document on their own page, and the PM dropped the idea of sharing whole on 2026-10-30: everyone on a request sees every document on it (legal-document.r.everyone-on-the-request-sees-every-document). The column stays declared and stays among the columns a query may filter on, and no reader, no writer and no rule in this book turns on it. Every row is still created false | be:entities/ENTITY_TYPE/legal_document_14.json "Shared with the requester" · be:entities/ENTITY_TYPE/legal_document_14.json "shared" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "shared: false" · pm:answers.md "legal_document.shared becomes a column nothing uses" |
| legal-document.f.current-version | current version | `currentVersion` | number | no | no | n/a: not an id | which numbered version in `versions` is the one being worked on; it is set to the new version's own number each time one is saved | be:entities/ENTITY_TYPE/legal_document_14.json "currentVersion" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "fieldName: 'properties.currentVersion', setValue: n" |
| legal-document.f.signing | signing | `signing` | json | no | no | legal-document.l.signing-envelope | where the document stands with the signers: a state of `out`, `signed`, `declined` or `voided`, and the handle of the envelope it went out in | be:entities/ENTITY_TYPE/legal_document_14.json "signing" · be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "sg = [state: top, envelopeId: str(asMap(pick).envelopeId), versions: lockedNs]" |
| legal-document.f.locked | locked | `locked` | bool | no | no | n/a: not an id | true while the document is out for signature or signed, so no new version may be saved over it; a declined or voided envelope puts it back to false. The lock covers only the version or versions sent for signature or signed, the PM's 2026-11-09 ruling (dec.2026-11-09.the-signing-lock-covers-the-version-sent, legal-document.r.the-signing-lock-covers-the-version-sent). The stored flag is one for the whole document, and the deployed code reads it so, locking every version at once (f.2026-11-09-the-signing-lock-locks-every-version-in-code in `prd-work/findings.md`). The draft build for LB-561 (#506) reads it per version, from each version's own signing state or lock or a stored lock naming that version, and treats a lock naming no version as covering them all; Signing names no version yet, so all stay locked in practice until LB-595 (f.2026-11-12-a-document-lock-naming-no-version-locks-all) — which key names the version is the developers' to store | be:entities/ENTITY_TYPE/legal_document_14.json "locked" · be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "(out, signed and expired lock it; declined and voided unlock it; signed stays locked for good)" · pm:request-2026-11-09-versioning-five-rulings.md "Only the version sent >> my answer include this also" |
| legal-document.f.artifact-id | artifact | `artifactId` | id | no | no | legal-document.l.artifact | the handle of the editable doc the platform stores, which is where the wording actually lives; the object's own description says the text is the editable doc this names. Once every version is editable (feat.every-version-editable, not built yet), every version keeps the handle of its own editable doc with the version (legal-document.add.r.each-new-version-gets-its-own-editable-doc) — the versions stored before included, since the PM's 2026-11-09 ruling overruled the stored-before carve-out of dec.2026-11-10.only-new-versions-get-an-editable-copy, so the developers owe the stored versions their docs (f.2026-11-09-old-versions-have-no-editable-doc in `prd-work/findings.md`); which key holds each handle is the developers' | be:entities/ENTITY_TYPE/legal_document_14.json "artifactId" · be:entities/ENTITY_TYPE/legal_document_14.json "its text is the editable doc artifactId names" |
| legal-document.f.last-edited | last edited | `lastEdited` | json | no | yes | legal-document.l.last-edited-by | declared to hold who last edited the wording and when: a platform user id, that person's name, a moment and a version number. It holds a person's name, so it is personal. Written on every in-place save by `Legal Document \| Record Edit` (userId, name, at, and `n`, the live doc's revision), per dec.2026-11-03.each-edit-records-its-editor; a Word session's edits land on the live doc with no version (legal-document.reclaim-as-version.r.a-session-close-makes-no-version), and how they stamp this field is the developers' mechanics; nothing on screen reads it yet | be:entities/ENTITY_TYPE/legal_document_14.json "lastEdited" · be:entities/ENTITY_TYPE/legal_document_14.json "name" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "fieldName: 'properties.lastEdited'" |
| legal-document.f.removed | removed | `removed` | bool | no | no | n/a: not an id | a column the product is not meant to have. Until 2026-11-03 a document's delete set it true and offered a restore; since then the delete takes the row away (legal-document.delete.r.a-delete-takes-the-threads-and-the-row) and nothing sets it. It is still true on the documents hidden before then, which were left as they are | be:entities/ENTITY_TYPE/legal_document_14.json "removed" · be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "if (d.removed == true) return [ok: false, error: 'already deleted']" · pm:answers.md "Leave them: documents hidden by the old flag before 2026-11-03 stay as they are" |
| legal-document.f.versions | versions | `versions` | list | no | yes | n/a: the ids inside a version are the file handles of an outside store, which no thing page stands behind; once every version is editable every version also holds its own editable doc's handle, the stored-before ones included, the link legal-document.l.artifact | every saved version of the document, newest last, each with its number, its name, whose it is, who made it, the file or the preview file it came from, the note typed with it, its tracked changes, its comparison marks, its approval and its moment. Once every version is editable (feat.every-version-editable, not built yet), every version also keeps the handle of its own editable doc, so it can be typed into after newer versions come — the versions stored before included, since the PM ruled on 2026-11-09 that every version is editable (pm:answers.md "every version of a document is editable, the versions stored before included"), overruling the stored-before carve-out of dec.2026-11-10.only-new-versions-get-an-editable-copy; the developers owe the stored versions their docs. It is personal: `by` holds a person's id and name, `note` holds words a person typed, and a file's name is whatever the person called it | be:entities/ENTITY_TYPE/legal_document_14.json "versions" · be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "Map by = whose == 'clavia' ? [name: 'Clavia'] : [userId: userId, name: userName]" |
| legal-document.f.contract-id | contract | `contractId` | id | no | no | legal-document.l.contract | declared a foreign key to the contract object, with the constraint switched off, for the contract a document ends up under. Nothing writes it: the automation that opens a contract from a request copies the request's documents into the retired document and version objects instead. legal-document.conflict.contract-is-never-written is that gap | be:entities/ENTITY_TYPE/legal_document_14.json "contractId" · be:entities/ENTITY_TYPE/legal_document_14.json "ENTITY_ID:OBJ_lb_contract" |
| legal-document.f.editor-file | editor file | `editorFile` | json | no | yes | legal-document.l.editor-session-users | written by Legal Document \| SharePoint since 2026-11-01 for Word, and read by the request page; not yet for Google Docs. The live editing session on this document: which provider the `editorFile.provider` key names — the closed list is on [kinds-legal-document-editor.md](../kinds-legal-document-editor.md) — the file's id inside the request's own folder (legal-request.f.editor-folder), who has it open right now as a list of platform users under `openedBy`, when it was opened, when it was last synced, whether the connector is live or needs reconnecting, whether the file lacks words on the page (`behind`, set while somebody is in Word and cleared when the next open makes the file again) and why the last open could not make it again (`rebuildError`), both since LB-514 (legal-document.open-in-editor.r.the-page-says-word-gets-its-changes-later). Personal, because it names the people who have the file open. It is not a version, and closing it makes none: a session's edits land on the newest version's live doc, and versions come from uploads alone (legal-document.reclaim-as-version.r.a-session-close-makes-no-version). Once every version is editable (feat.every-version-editable, not built yet), each version opens as its own working Word file and its session's edits come back into that version (legal-document.open-in-editor.r.each-version-opens-as-its-own-working-word-file); how the sessions of several versions are kept on the row is the developers'. LB-561's build (PRs #497 and #506, not merged) keeps each version's session under `editorFile.versions["<n>"]`, keyed by the version's stored number, with the same keys as the top-level session (`openedAt`, `openedBy`, `addinAt`, `addinSeenAt`), so `openedBy` names people per version too; a session opened before stays at the top level | pm:request-2026-10-31-sharepoint.md "you will be able to open in Word, or make workflows to fetch comments from Word or send them there" |

## 3. States
Two stored places hold a state. `removed` says whether the document is still in the list. `signing.state` says where it stands with the signers, and a document that has never gone out for signature has no signing state at all. The enters-by and leaves-by cells name the automation in words, because every action on this thing is a not-written row rather than a page.

The first two rows are what the store does today and not what the product is meant to do. Under [dec.2026-10-28.delete-is-a-hard-delete](../../decisions/dec.2026-10-28.delete-is-a-hard-delete.md), as the PM extended it to a single document on 2026-10-30, a deleted document has no state to be in: the row is gone. Both rows are kept because they are the shape a reader meets in the store, and `f.document-delete-is-a-flag-with-a-restore` in `prd-work/findings.md` is the gap.

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-document.s.live | In the list | the document is one of the request's documents | `removed = false` | `Legal Document \| Add` (legal-document.add), which creates every row with the flag false | `Legal Document \| Change`, told to delete | no | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "removed: false" |
| legal-document.s.removed | Deleted | hidden by the old flag before 2026-11-03: the list stops showing it, while the row and its versions stay in the store. A document deleted since then has no row and no state | `removed = true` | nothing since 2026-11-03 | nothing: a restore is refused | no | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "already deleted" |
| legal-document.s.out-for-signature | Out for signature | the document has gone to the signers and is locked against a new version | `signing.state = out` | `Legal Intake \| Signing`, when the envelope is sent | `Legal Intake \| Signing`, when the envelope completes, is declined or is voided | no | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "markV(d.id, it.v, 'out', envId)" |
| legal-document.s.signed | Signed | every side has signed, and the document stays locked | `signing.state = signed` | `Legal Intake \| Signing`, when the envelope completes | n/a: nothing in any automation moves a signed document to another signing state | yes | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "markV(d.id, y.v, 'signed', e.id)" |
| legal-document.s.declined | Declined | a signer refused, and the document is unlocked so a new version may be saved | `signing.state = declined` | `Legal Intake \| Signing`, when a signer declines | `Legal Intake \| Signing`, when a later envelope is sent | no | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "markV(id, asMap(it).v, 'declined', e.id)" |
| legal-document.s.voided | Voided | the envelope was withdrawn, and the document is unlocked again | `signing.state = voided` | `Legal Intake \| Signing`, when the envelope is voided | `Legal Intake \| Signing`, when a later envelope is sent | no | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "markV(id, asMap(it).v, 'voided', e.id)" |

## 4. Part-way states
None: a document holds nobody part way through anything. A signer waiting to sign is held on the envelope the signing automation keeps on the request, not on the document, which carries only the state that envelope last put on it.

## 5. Part-way things that reach it
None: no link carries a wait from another thing into a document, and this thing has no action page that could own a part-way row.

## 6. Links it stores
Two of the five rows say `to: unknown`, and each names a question of its own. The map of who last edited the wording holds a platform user id and a name, and nothing writes or reads it, so what record stands behind that id cannot be read off the code at all. The envelope id names the envelope the document went out in, which the signing automation keeps as a list on the request rather than as a record of its own, so there is no row anywhere for it to point at today.

The request row's own answer is a cascade, which the PM closed again in as many words on 2026-10-30 and which legal-document.r.a-request-delete-takes-every-document-and-version states in full. No code performs it: a request's delete sets a flag on the request and touches no document.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-document.l.request | legal-request | `requestId` | one | nothing | id only | cascade legal-document.r.a-request-delete-takes-every-document-and-version | n/a: a request has no archive and no archived state | n/a: requests are never merged | n/a: a document is never copied; a second draft is a second version of the same document | be:entities/ENTITY_TYPE/legal_document_14.json "ENTITY_ID:legal_request" · be:entities/ENTITY_TYPE/legal_document_14.json "foreignKeyConstraintEnforced" · pm:answers.md "deleting a request destroys every document on it and every version of each" |
| legal-document.l.last-edited-by | n/a: the platform's own `USER` table, which is not an object of this app and has no page in this book | `lastEdited.userId` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a document is never copied | be:entities/ENTITY_TYPE/legal_document_14.json "userId" |
| legal-document.l.signing-envelope | unknown | `signing.envelopeId` | one | nothing | id only | unknown q.legal-document-signing-envelope-is-the-developers-call | unknown q.legal-document-signing-envelope-is-the-developers-call | unknown q.legal-document-signing-envelope-is-the-developers-call | n/a: a document is never copied | be:entities/ENTITY_TYPE/legal_document_14.json "envelopeId" |
| legal-document.l.contract | n/a: a contract, stored in `OBJ_lb_contract`, whose thing page is not written this run | `contractId` | one | nothing | id only | n/a: nothing writes this column, so no contract's delete can reach a document through it; legal-document.conflict.contract-is-never-written names the gap | n/a: contracts have no archive in this app | n/a: contracts are never merged | n/a: a document is never copied | be:entities/ENTITY_TYPE/legal_document_14.json "ENTITY_ID:OBJ_lb_contract" |
| legal-document.l.artifact | n/a: the platform's own stored doc record, which is the `e-artifact-detail` not-written row on the features page | `artifactId`; once every version is editable, also each version's own handle inside `versions`, the versions stored before included (the key is the developers') | one per document today; one per version once every version is editable | nothing | id only | n/a: nothing in this app deletes a platform doc record by itself; a document's own delete takes its docs with it, which is that action's ripple (legal-document.delete~legal-document.l.artifact) | n/a: a platform doc record has no archive in this app | n/a: a platform doc record is never merged by this app | n/a: a document is never copied | be:entities/ENTITY_TYPE/legal_document_14.json "artifactId" |
| legal-document.l.editor-session-users | n/a: the platform's own user table, not this app's record | `editorFile.openedBy`; once every version is editable, also each version's `editorFile.versions.<n>.openedBy` (LB-561's build) | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | n/a: a document is never copied | pm:request-2026-10-31-sharepoint.md "you will be able to open in Word, or make workflows to fetch comments from Word or send them there" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Accept or reject the tracked changes in a request's document](../../answers/legal-document-accept-reject-change.md), [Add a document to a request, or a new version to a document, and only a Word .docx](../../answers/legal-document-add.md), [Apply a suggested wording to a clause of a request's document](../../answers/legal-document-apply-suggestion.md), [Ask Clavia about a request's document in its side pane](../../answers/legal-document-ask-in-pane.md), [Delete a document](../../answers/legal-document-delete.md), [Download a version as a Word file with the comments the person may read](../../answers/legal-document-download.md), [Type into a request's document on the request page](../../answers/legal-document-edit-in-place.md), [Open a document in Word or Google Docs](../../answers/legal-document-open-in-editor.md), [Clavia proposes edits to a request's document from a chat](../../answers/legal-document-propose-edits-by-chat.md), [Close an idle editor session](../../answers/legal-document-reclaim-as-version.md), [Catch Word up after the workspace's SharePoint sign-in is renewed](../../answers/legal-document-reconnect-editor.md), [Ask Clavia for other wording on a playbook suggestion (Edit with AI)](../../answers/legal-document-refine-suggestion.md), [Run a playbook on a request's document from its side pane](../../answers/legal-document-run-playbook.md), [Save a document's live doc as its next version](../../answers/legal-document-save-version.md), [Track the changes typed into a request's document](../../answers/legal-document-track-changes.md), [Undo an applied suggestion on a request's document](../../answers/legal-document-undo-suggestion.md), [Rename a document or one of its versions](../../answers/legal-document-update.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| legal-comment.l.document | [legal-comment](../legal-comment/00-about.md) | id only | cascade legal-comment.r.a-delete-takes-the-comments-with-it | n/a: a document has no archive and no archived state; it has a removed flag of its own instead | n/a: documents are never merged; no automation on disk merges one |
| legal-email.l.attachment-document | [legal-email](../legal-email/00-about.md) | id only | keep legal-email.r.an-email-outlives-its-document | n/a: documents have no archive | n/a: documents are never merged |
| legal-email.l.document | [legal-email](../legal-email/00-about.md) | id only | keep legal-email.r.an-email-outlives-its-document | n/a: documents have no archive | n/a: documents are never merged |
| legal-request.l.main-document | [legal-request](../legal-request/00-about.md) | id only | clear legal-document.delete.r.a-delete-takes-the-threads-and-the-row | n/a: documents have no archive | n/a: documents are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (legal-request). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| legal-request.delete (Delete a request for good) | legal-document.l.request | cascade | A request's delete takes every document on it and every version of each | legal-document.r.a-request-delete-takes-every-document-and-version | [open](../../answers/legal-request-delete.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.l.main-document | keep | the document row is neither read nor written: the run stores whatever handle it is given, so a request can be pointed at a document that does not exist | n/a: the document row itself is not touched, and this book has no document action page yet: the seven are owed under dec.2026-10-30.intake-documents-back-in | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.take-channel-reply (Bring the asker's answer in a joined thread back into the request) | legal-document.l.request | keep | a file the requester says to add becomes a document, or the next version of one when the person who posted it says so, pointing at the joined request; a no to the version question makes it a document of its own, and a file not added stays on the line only; no other document is touched (dec.2026-11-21.clavia-asks-before-adding-a-thread-file, dec.2026-11-21.a-thread-file-not-added-stays-on-the-line) | legal-activity.take-channel-reply.r.a-file-in-a-reply-is-added-to-the-request | [open](../../answers/legal-activity-take-channel-reply.md) |
| legal-comment.sync-comment (Sync a comment with Word or Google Docs) | legal-comment.l.document | keep | the document is unaffected; only the comment thread is created or updated | legal-comment.sync-comment.r.a-native-comment-becomes-a-thread | [open](../../answers/legal-comment-sync-comment.md) |
| legal-email.create (Draft and hand a document email to Outlook) | legal-email.l.attachment-document | keep | each attached document's row and chosen version are read, never written, by this action | legal-email.create.r.any-version-may-be-attached | [open](../../answers/legal-email-create.md) |
| legal-email.create (Draft and hand a document email to Outlook) | legal-email.l.document | keep | the document row is neither read for anything but its versions nor written | legal-email.create.r.any-version-may-be-attached | [open](../../answers/legal-email-create.md) |
| legal-request.delete (Delete a request for good) | legal-document.l.request | cascade | every document on the request is deleted with its versions; a version's editable copy the platform cannot erase stays inside the platform, out of the app's reach, until it is purged (legal-request.delete.r.goes-ahead-while-a-copy-cannot-be-erased, dec.2026-11-14.a-delete-goes-ahead-and-the-copies-wait-for-a-platform-purge) | legal-request.delete.r.takes-the-documents-and-comments-and-waits-for-a-contract | [open](../../answers/legal-request-delete.md) |
| legal-request.raise-from-mail (Raise a request from a mail to legal's shared address once the sender confirms) | legal-document.l.request | keep | each new document points at the new request, a first draft from the template picked on a mail ask on our template and a self-serve NDA draft included (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked, dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack); no other document is touched | legal-request.raise-from-mail.r.only-the-mails-files-become-documents | [open](../../answers/legal-request-raise-from-mail.md) |
| legal-request.submit-slack-form (Submit the Slack or Teams request form and raise the request from it) | legal-document.l.request | keep | each new document points at the new request; no other document is touched | legal-request.submit-slack-form.r.uploaded-files-become-documents | [open](../../answers/legal-request-submit-slack-form.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-counterparty | clear | a wait on the other side is cleared when the status leaves Waiting, and a second line says the other side is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-legal | clear | a wait on legal is cleared when the status leaves Waiting, and a second line says legal is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-requester | clear | the person who asked is put into the wait when the status becomes Waiting from another status, and taken out of it when the status leaves Waiting, with a second line saying so | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the made a draft for <counterparty> (removed on 2026-11-28, dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out) kind on Template activity events (`kind.legal-template-activity.draft-made`) | legal-document.add | [open](../../answers/legal-document-add.md) |
| Clavia (agent) (`actor.clavia`) | legal-document.propose-edits-by-chat | [open](../../answers/legal-document-propose-edits-by-chat.md) |
| Editor connector (outside) (`actor.editor-connector`) | legal-document.reclaim-as-version | [open](../../answers/legal-document-reclaim-as-version.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: a condition is a test several rules share, and the six rules below share none. Each stands on the whole record rather than on a test of it: three are about what a delete takes or who may read what, which no stored value on this record decides, and the two about the .docx format test a file's name on its way in, which is the add action's own refusal and not a test other rules reuse.

## 9. Always-true rules

The first four rules here are the PM's answers of 2026-10-30 to four one-way doors on this record. When they were written not one of them was what the code does; since LB-85 the first one is, because the requester's page reads every document on the request, and the other three still each name the gap beneath them, kept as a row in `prd-work/findings.md`. The next two are the owner's answer of the same day on which files a document may be (LB-192, [dec.2026-10-30.documents-are-docx-only](../../decisions/dec.2026-10-30.documents-are-docx-only.md)), a two-way door; the server and the screen both do them today. The last is the PM's ruling of 2026-11-05 on what a comparison is made of, which the code does not do yet.

#### legal-document.r.everyone-on-the-request-sees-every-document · Everyone on a request sees every document on it, draft or not
**The system shall** show every document on a request to everyone who is on that request, with no document ever marked or held back, so reaching the request is the whole of what decides who reads a draft.

```rule
id: legal-document.r.everyone-on-the-request-sees-every-document
ears: ubiquitous
uses: [legal-document.f.shared, legal-document.f.versions]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.x.everyone-on-the-request-sees-every-document]
proofs: []
sources:
  - pm:answers.md "nobody marks a document shared, because the idea of sharing goes"
  - pm:answers.md "everyone on a request sees every document on it, and reaching the request is the whole protection"
  - pm:answers.md "a draft is visible while it is being written"
```

The idea of marking one document for one reader is gone, not deferred. A draft is visible from the moment somebody starts writing it, with no ready state and no moment of release, and `legal-document.f.shared` becomes a declared column that nothing uses.

**The code does this now.** LB-85 took the `shared` filter out of the requester's page, in the browser and in the read, so the page lists every document on the request (`fe:clavia/intake/RequesterPortal.tsx "THE DOCUMENT READ IS NOT NARROWED, on purpose."`). Nothing reads or writes the column any more, and every row is still created with it false.

**The PM was shown that this reads as an asymmetry, and chose it.** A comment on the same request stays hidden unless the person is named in it (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned), and a document does not. The ground given was that the two are different things: `pm:answers.md "a comment is a discussion and a document is the work itself"`.

**What this answer widens, in plain words.** This rule and the one about comments both rest on access being tested, and on this product access is not tested at all. The requester view is a route outside the app shell whose read filters on the request number alone and resolves nobody, so anybody holding or guessing a request number reads that request's page (`f.requester-view-leaks-every-request`). Until that is closed, what sits behind the missing boundary is no longer only the internal notes it was before this answer: it is **every draft document on every request**, including the half-written ones, with the counterparty's name and the commercial terms in them. The answer did not create that hole and the PM did not pretend otherwise — `pm:answers.md "this widens that hole rather than resting on a boundary that exists"` — but it is the sharpest consequence of the day's answers and the place a reader will meet it is here.

#### legal-document.r.a-documents-own-delete-is-permanent · Deleting one document destroys it and every version on it, with no undo
**When** somebody deletes one document on a request, **the system shall** take the row and every version on it away for good in the same run, and **shall** offer no restore, so one rule covers a request and a single document alike.

```rule
id: legal-document.r.a-documents-own-delete-is-permanent
ears: event
uses: [legal-document.f.removed, legal-document.f.versions]
cases: []
states: []
status: decided
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [legal-document.x.a-documents-own-delete-is-permanent]
proofs: []
sources:
  - pm:answers.md "permanently, like a request: a document's own Delete destroys the row and every version on it for good, with no undo"
  - pm:answers.md "One rule covers a request and a single document alike"
```

**Until 2026-11-03 the code did the opposite, and that was one gap and not two.** Since then the server's delete is permanent, and since 2026-11-04 both screens are too (legal-document.delete, legal-request.delete). What follows is the record of the gap. `legal_document.removed` was a flag with a restore behind it, exactly as `legal_request.removed` is, so the two soft deletes were two code gaps measured against this one ruling rather than two different product decisions (`pm:answers.md "these are now two code gaps against one decision and not two decisions"`). `f.document-delete-is-a-flag-with-a-restore` and `f.update-field-delete-is-soft` in `prd-work/findings.md` are the two rows.

**What the answer costs, put to the PM and accepted.** A mis-click loses drafting history that nobody can recover: every version of the document, every note typed with a version, and the comparison rows made from it (`pm:answers.md "a mis-click loses drafting history that nobody can recover"`).

#### legal-document.r.a-request-delete-takes-every-document-and-version · A request's delete takes every document on it and every version of each
**When** a request is deleted, **the system shall** destroy every document on it and every version of each in the same run, along with the request's thread and its comments, so nothing is left behind naming a request that has gone.

```rule
id: legal-document.r.a-request-delete-takes-every-document-and-version
ears: event
uses: [legal-document.f.request-id, legal-document.f.versions]
cases: []
states: []
status: decided
decision: dec.2026-10-28.delete-is-a-hard-delete
questions: []
examples: [legal-document.x.a-request-delete-takes-every-document-and-version]
proofs: []
sources:
  - pm:answers.md "deleting a request destroys every document on it and every version of each, along with its thread and its comments"
  - pm:answers.md "it is now closed explicitly rather than left to be inferred"
```

This is what [dec.2026-10-28.delete-is-a-hard-delete](../../decisions/dec.2026-10-28.delete-is-a-hard-delete.md) already said; what 2026-10-30 adds is that it was closed in as many words rather than read out of a list. **Nothing in the new layer performs any of it:** a request's delete sets a flag on the request and touches no document, so the whole cascade is owed by the code (`pm:answers.md "the whole cascade is owed by the code"`).

#### legal-document.r.a-version-line-keeps-the-name-it-quotes · A thread line may keep a version name a person typed
**When** a document is written to, **the system shall** put the version's own name into the words of the activity line it leaves on the request's thread, and **shall** neither mask it nor take it out later, so the thread reads as what happened rather than as a sequence of numbers.

```rule
id: legal-document.r.a-version-line-keeps-the-name-it-quotes
ears: event
uses: [legal-document.f.title, legal-document.f.versions]
cases: []
states: []
status: decided
decision: dec.2026-10-29.nothing-is-masked-access-is-the-protection
questions: []
examples: [legal-document.x.a-version-line-keeps-the-name-it-quotes]
proofs: []
sources:
  - pm:answers.md "an activity line may keep a typed value copied off a document"
  - pm:answers.md "a version line reads as nothing without the name it quotes"
  - pm:answers.md "nothing is masked at all: masking is the wrong tool"
```

The ground is the same one the rest of the thread stands on: nothing on a request or its thread is masked or erased. **Taken knowingly.** Whatever a person types as a version name — a counterparty, a price, a deal detail — sits in the permanent thread with no route to take it out (`pm:answers.md "sits in the permanent thread with no route to take it out"`).

#### legal-document.r.a-signed-document-shows-a-card-not-a-preview · A signed document shows a card saying it is signed and where the copy is, never a preview
**While** the version on show is the signed one, **the system shall** show a card in the document panel in place of the preview — because what comes back from signing is a PDF and the panel previews Word files, so there is nothing for it to draw — and that card **shall** say that the document is signed, who signed it and when, and where the final copy now lives. **When** the signed copy is filed, the card **shall** name where it is filed, the file and the envelope it came from, and offer Open in Repository and Download PDF; **while** it is being filed, the card **shall** show at once, with the file, the envelope and Download PDF, and say "Filing in the Repository…" as a status line in it, never a card in front of the signed copy and never a blank preview, until the filing ends filed or not filed; and **if** the filing failed, the card **shall** say that everyone signed and the signed copy is safe on the request, give the reason it could not be filed, and offer Try again and Download signed PDF.

```rule
id: legal-document.r.a-signed-document-shows-a-card-not-a-preview
ears: state
uses: [legal-document.f.versions, legal-document.f.kind]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-a-signed-document-shows-a-card, q.legal-document-where-the-certificate-sits-on-the-signed-card, q.legal-document-filing-shows-as-a-line-on-the-signed-card]
examples: [legal-document.x.the-signed-pdf-shows-a-card]
proofs: []
sources:
  - pm:request-2026-11-15-the-signed-document-panel.md "after a document is signed it comes back as a signed pdf and since in preview we have a docx previewer the right preview breaks"
  - pm:answers.md "instead of a broken preview the panel shows a card: the document is signed, who signed it, and where the final copy now lives"
  - pm:answers.md "Filing as a status, not a blocker"
```

The card is written for any signing service and any kind of document, though Part 1 has DocuSign
alone. Where the signed copy is filed is the import part-6-vault already writes
(legal-repository-import.add-signed-in-clavia); **signed but not filed is a state that import does
not have**, and whether it is held on the row or worked out when the panel looks for a Repository
record and finds none is the developers' — which also decides whether Try again retries the import
or makes a fresh call.

**LB-862: what is built.** The card shows in place of the broken preview, saying that everyone
signed, through which service, and who signed and when (envelopeCard.ts `envelopeForDoc`;
`app/src/clavia/intake/SignedDocumentCard.tsx`). For legal it also shows where the copy is filed,
as q.legal-document-how-the-signed-card-finds-its-filing-state was answered: pm:answers.md "should open that in repository".
The card asks the read-only automation `Legal Repository | Filing` with the envelope's DocuSign
envelope id, and draws this document's filing in one of three states. Filed: "Signed and filed",
the Repository, the file and the envelope, with Open in Repository, which opens the Repository
record. Filing (LB-1047): the signed card at once, with the file, the envelope and Download PDF, and
"Filing in the Repository…" as a status line, read again every few seconds for its first two
minutes from when the signed copy was kept, then every half minute until it ends; the Repository
ends every filing, filed or not filed (LB-1044), so the line never goes with no word. Not filed: everyone signed, the signed copy is safe on the request, and the
reason, with Download signed PDF. The lookup adds no stored data: the automation reads the import
rows Clavia already writes (legal-repository-import.add-signed-in-clavia). Download PDF saves the
stored signed PDF through the link `Legal Document | Word Comments` answers, never a Word file
made at the click (legal-document.download). Anyone outside legal, a refused or failed read, and a
document with no filing see the plain card: who signed and when, with Download PDF, and no
Repository on it.

**Not built yet** (f.2026-11-17-signed-card-filing-leftovers):
- Try again on the not-filed card: the Repository has no call that files a signed copy again.
- Words of their own for a filing whose Repository record is gone: it shows the not-filed card.
- Where it is filed when the request has no counterparty: the filed sentence stops at "in the
  Repository", because the filing answer carries no counterparty. Vinay Khatri, the developer,
  chose to ship it so on 17 Nov.
- An envelope with no DocuSign id (Clavia e-sign, Adobe Acrobat Sign): there is nothing to look up,
  so it shows the plain card.
- The signed card while DOCUMENT_EDITING is on: it shows only in the view-only pane, with editing
  off.

A draft version under a signed document keeps previewing, with Open in Word off on any version of a
signed document (legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one,
below).

```example
id: legal-document.x.the-signed-pdf-shows-a-card
rules: [legal-document.r.a-signed-document-shows-a-card-not-a-preview]
case: outside
states: []
given:
  - the Mutual NDA on RQ-1644 was signed by everyone through DocuSign on 15 Nov, and the signed PDF is filed
when: Grace opens the document
then:
  - the panel shows the card, not a preview: signed by everyone on 15 Nov, filed in the Repository under Northwind Ltd
  - it names the file and the envelope it came from, and offers Open in Repository and Download PDF
  - read back: while it was still being filed the same panel showed the signed card at once, with the file, the envelope, Download PDF and the line Filing in the Repository…, and never a blank preview; had the filing failed it would have said so, with the signed copy still safe on the request
proof: none
```

#### legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one · A draft version opened after signing previews as before, under a banner saying it is not the signed copy
**When** somebody picks a draft version of a signed document from the version picker, **the system shall** show the Word preview as it always did, **shall** put a banner above it saying that this is the draft and not the signed version and that the signed copy is in the Repository, with a way to open the signed copy beside it, and **shall** leave Open in Word off with the reason that a signed document cannot be edited (legal-request.r.a-signed-document-stays-locked-for-good).

```rule
id: legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one
ears: event
uses: [legal-document.f.versions]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-a-signed-document-shows-a-card]
examples: [legal-document.x.a-draft-opened-after-signing]
proofs: []
sources:
  - pm:request-2026-11-15-the-signed-document-panel.md "under a banner saying it is not the signed version"
  - pm:answers.md "the Word preview does show under a banner saying it is not the signed version, with Open in Word off because a signed document cannot be edited"
```

```example
id: legal-document.x.a-draft-opened-after-signing
rules: [legal-document.r.a-draft-under-a-signed-document-says-it-is-not-the-signed-one]
case: outside
states: []
given:
  - the Mutual NDA is signed, and v1 — the draft it was signed from — is still under it
when: Grace picks v1 from the version picker
then:
  - the Word preview of v1 shows, as it always did
  - a banner above it says this is draft v1 and not the signed version, and offers to open the signed copy
  - Open in Word is off, and says why: a signed document cannot be edited
  - read back: going back to the signed version shows the card again, not a preview
proof: none
```

```question
id: q.legal-document-a-signed-document-shows-a-card
blocks: [legal-document.r.a-signed-document-shows-a-card-not-a-preview]
ask: A signed document comes back as a PDF and the panel previews Word files, so the preview breaks. What should the panel show instead?
options: [a card saying the document is signed, who signed it and where the final copy lives, in the state its filing is in; a PDF previewer beside the Word one, so the signed copy is read in the panel; the preview of the draft it was signed from, with a note that it is signed]
recommended: a card saying the document is signed, who signed it and where the final copy lives, in the state its filing is in
default_if_no_answer: a card saying the document is signed, who signed it and where the final copy lives, in the state its filing is in
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the card — pm:request-2026-11-15-the-signed-document-panel.md "this artifact right screen shows a generic state as in this artifact", with the four states Apoorva's artifact gives. Apoorva Ankit, 2026-11-15. A draft version picked afterwards still previews, under a banner saying it is not the signed copy
```

```question
id: q.legal-document-where-the-certificate-sits-on-the-signed-card
blocks: [legal-document.r.a-signed-document-shows-a-card-not-a-preview]
ask: The book keeps DocuSign's certificate of completion beside the signed copy, and lets anyone who can see the request download it (legal-request.r.the-certificate-stays-beside-the-signed-copy). Your card offers Open in Repository and Download PDF and names no certificate. Where should it be?
options: [on the card, as a second download beside the signed PDF; on the Repository record only, reached through Open in Repository; in the document's ⋯ menu, off the card]
recommended: on the card, as a second download beside the signed PDF
default_if_no_answer: on the card, as a second download beside the signed PDF
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the Repository record, not the card. Apoorva's word, on LB-862 (Atlas e_91d5cf78939848f2bb316218): "repository record". It already reads this way: the certificate stays off SignedDocumentCard, on the document's ⋯ menu (envelopeCard.ts `docSigningMenu`'s Download certificate), unchanged by LB-862. Apoorva Ankit, 16 Nov.
```

```question
id: q.legal-document-how-the-signed-card-finds-its-filing-state
blocks: [legal-document.r.a-signed-document-shows-a-card-not-a-preview]
ask: LB-862 (Atlas e_91d5cf78939848f2bb316218): the card should show Filed, Filing or Not filed, with a button to open the copy in the Repository. Sujal Aggarwal's question of 16 Nov (comment e_6afb21e85d90531144c6b8ee): should the page look the document up by its DocuSign id, with no new stored data, or should the request keep a "filed" flag, which changes stored data, or should these states be left out for now? It followed Vinay Khatri's first asking, which Apoorva Ankit did not understand: pm:answers.md "ye nhi smjha @vinay_khatri"
options: [the page looks the document up by its DocuSign envelope id, with no new stored data | the request keeps a filed flag, written when the import finishes (a stored data change) | leave the filing states out for now]
recommended: the page looks the document up by its DocuSign envelope id, with no new stored data
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: show the filing states, and open the filed copy in the Repository — pm:answers.md "should open that in repository" (Apoorva Ankit, 16 Nov, LB-862 comments e_6afb228af370ac581d02d658 and e_6afb22945d90531144c6bfc7). Apoorva named no way to find the filing; Vinay Khatri, the developer, built the recommended lookup (dec.2026-11-17.the-signed-card-looks-up-its-filing). The door is one-way only for the filed-flag option; the option taken changes no stored data shape
```

```question
id: q.legal-document-filing-shows-as-a-line-on-the-signed-card
blocks: [legal-document.r.a-signed-document-shows-a-card-not-a-preview]
ask: LB-1047 (Atlas e_e5e22c78927d441c92befedc): while a signed copy is filed in the Repository, the panel shows the full working card in place of the signed card, so the signed copy, its file, its envelope and Download PDF are hidden until the filing ends, and the card goes with no word when the app stops asking. Should the signed card show at once, with the filing as a status line in it that ends saying filed or not filed and why, or should the working card stay in front of it?
options: [the signed card at once, with "Filing in the Repository…" as a line in it, then filed with a link, or not filed with the reason | the working card in front of the signed card while it is filed, as today]
recommended: the signed card at once, with "Filing in the Repository…" as a line in it, then filed with a link, or not filed with the reason
default_if_no_answer: the signed card at once, with "Filing in the Repository…" as a line in it, then filed with a link, or not filed with the reason
door: two-way
level: main
who: the PM
status: answered
answer: the signed card at once, with the filing as a status line in it — pm:answers.md "Filing as a status, not a blocker" (Hitansh Chandra, QA, on LB-1047, 24 Nov). Filed keeps the design's filed card, with Open in Repository as the link to the document; not filed keeps the not-filed card with the reason
```

#### legal-document.r.a-document-and-each-version-is-a-docx-file · A document and each version of it is a Word .docx file
**The system shall** add a file to a request as a document, or to a document as a new version, only when it is a Word .docx file, and **shall** refuse every other format — .doc, .pdf, .rtf, .txt and .odt among them — on the screen and on the server alike, so no route into the store takes another format.

```rule
id: legal-document.r.a-document-and-each-version-is-a-docx-file
ears: ubiquitous
uses: [legal-document.f.versions, legal-document.f.title]
cases: []
states: []
status: decided
decision: dec.2026-10-30.documents-are-docx-only
questions: []
examples: [legal-document.x.a-document-and-each-version-is-a-docx-file]
proofs: []
sources:
  - pm:answers.md "yes it is aligned with the docx we will only take that"
  - pm:answers.md "a new version of an existing document must be a .docx too"
  - pm:answers.md "it is enforced on the screen and on the server"
```

The reason is the editing: the editable doc, the versions, Compare and the redline are built around a Word .docx. A file is a .docx when its name ends in `.docx`, in any case. The refusal, its words, the controls that show them and what is built today are on [legal-document.add](add.md), the one action that brings a file in: see legal-document.add.r.refuses-a-file-that-is-not-a-docx. A template's first draft brings no file in and is not tested.

#### legal-document.r.a-stored-document-in-another-format-stays-as-it-is · A document already stored in another format stays as it is
**The system shall** leave every document already on a request that is not a .docx exactly as it is — listed, shown and downloadable as before — and **shall** neither convert, hide nor delete it because of the .docx rule, which tests only new uploads and new versions.

```rule
id: legal-document.r.a-stored-document-in-another-format-stays-as-it-is
ears: ubiquitous
uses: [legal-document.f.versions, legal-document.f.removed]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-30.documents-are-docx-only
questions: []
examples: [legal-document.x.a-stored-document-in-another-format-stays-as-it-is]
proofs: []
sources:
  - pm:answers.md "documents already stored that are not a .docx stay listed and downloadable as they are"
  - pm:answers.md "only new uploads and new versions are restricted, so nothing stored is changed or deleted"
```

#### legal-document.r.a-comparison-is-born-as-tracked-changes · A comparison's differences are Word tracked changes
**When** a comparison is created, **the system shall** store it as a Word document whose differences are tracked changes, so Open in Word shows each difference as a change to accept or reject, and the person edits the document there like any document (legal-document.add.r.a-comparison-takes-new-versions).

```rule
id: legal-document.r.a-comparison-is-born-as-tracked-changes
ears: event
uses: [legal-document.f.kind, legal-document.f.versions]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.x.a-comparison-opens-in-word-as-tracked-changes]
proofs: []
sources:
  - pm:request-2026-11-05-comparison-redline-is-tracked-changes.md "should have tracked change which can be opened in word and edited"
  - pm:answers.md "a comparison carries its differences as tracked changes in the stored Word file"
```

**The code agrees since 2026-11-06 (LB-492).** A comparison's Word file carries each difference as a
real Word tracked change, an insertion or a deletion by the newer version's author and dated when that
version was made, which Word's Review accepts or rejects
(`be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json "the newer version's author and date sign every tracked change in the comparison's Word file"`).
Before that the file carried its differences as coloured ink, strikethrough and underline that
nothing in Word could accept or reject (`f.2026-11-05-comparison-redline-is-ink-not-tracked-changes`
in `prd-work/findings.md`, closed). A version is compared as it reads with its own open tracked
changes made, so a mark already on either side never shows as words
(`be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json "a version reads with its open tracked changes made: a deletion's words go, an insertion's stay, no mark is a word (LB-492)"`).
What the ruling did not settle is in
q.legal-document-a-comparison-is-tracked-changes's answer: how the tracked-changes .docx is
produced is the developers', and what is done to it in Word comes back as a new version through the
per-version sync like any edit.

```example
id: legal-document.x.a-comparison-opens-in-word-as-tracked-changes
rules: [legal-document.r.a-comparison-is-born-as-tracked-changes]
case: n/a: an always-true rule, not a case
states: [legal-document.s.live]
given:
  - Ana compares v2 with v3 of the Northwind NDA and keeps the comparison as its own document
when: she picks Open in Word on the comparison
then:
  - Word opens the stored file with every difference as a tracked change — v3's new words as insertions, v2's lost words as deletions
  - she accepts some, rejects one and types a sentence, and what she did comes back as the comparison's next version, like any edit
  - today the stored file carries the differences as coloured ink instead, with nothing to accept or reject, which is the gap and not the rule
proof: none
```

#### legal-document.r.the-signing-lock-covers-every-version · While any version is out for signature or signed, every version is locked
**While** any version of a document is out for signature or signed, **the system shall** lock every version of that document, the older ones as well as the newest: none **shall** be typed into, take an apply or an undo, settle a tracked change or take Word's words, and each **shall** show the read-only line of legal-document.edit-in-place.r.a-read-only-document-says-why, which for a legal reader is "Out for signature or signed, so it is read only.". A declined or voided envelope unlocks every version again. (This was her own "8 A" of 2026-11-10; the PM overruled it on 2026-11-09's chat rulings, carried in on 2026-11-11: legal-document.r.the-signing-lock-covers-the-version-sent is what holds now.)

```rule
id: legal-document.r.the-signing-lock-covers-every-version
ears: state
uses: [legal-document.f.locked, legal-document.f.signing, legal-document.f.versions]
cases: [locked]
states: [legal-document.s.out-for-signature, legal-document.s.signed]
level: edge
status: removed
decision: none
questions: []
examples: [legal-document.x.a-signed-nda-locks-v1-too]
proofs: []
sources:
  - pm:answers.md "while any version is out for signature or signed, every version of that document is locked"
  - be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_18.json "[signing: [state: 'out', envelopeId: envId], locked: true]"
```

The flag is the document's own (legal-document.f.locked), so the code locks every version today, which is now the gap and not the rule (f.2026-11-09-the-signing-lock-locks-every-version-in-code in `prd-work/findings.md`). The rule is kept as the record of what the whole-document lock was.

#### legal-document.r.the-signing-lock-covers-the-version-sent · Only the version sent for signature or signed is locked
**While** a version of a document is out for signature or signed, **the system shall** lock that version alone: it **shall not** be typed into, take an apply or an undo, settle a tracked change or take Word's words, and it **shall** show the read-only line of legal-document.edit-in-place.r.a-read-only-document-says-why, "Out for signature or signed, so it is read only."; every other version of the document **shall** stay editable, and each may be emailed or sent for signature independently (legal-request.r.a-send-offers-every-version). A declined or voided envelope unlocks the version it carried; a signed version stays locked for good. Whether a new version may be uploaded while an envelope is out is not this rule's: legal-request.r.an-envelope-out-blocks-delete-and-new-versions still refuses it, on its own ground that signers sign exactly the version that went out.

```rule
id: legal-document.r.the-signing-lock-covers-the-version-sent
ears: state
uses: [legal-document.f.locked, legal-document.f.signing, legal-document.f.versions]
cases: [locked]
states: [legal-document.s.out-for-signature, legal-document.s.signed]
level: edge
status: decided
decision: dec.2026-11-09.the-signing-lock-covers-the-version-sent
questions: [q.legal-document-the-signing-lock-covers-the-version-sent]
examples: [legal-document.x.v3-out-v1-still-edits]
proofs: []
sources:
  - pm:request-2026-11-09-versioning-five-rulings.md "Only the version sent >> my answer include this also"
  - pm:answers.md "only the version sent for signature or signed is locked; every other version of the document stays editable and sendable independently"
```

The PM ruled on 2026-11-09 with the whole-document lock in front of him: asked "When Sending for
signature: lock every version (the PRD today) or only the versions sent", he answered "Only the
version sent" (dec.2026-11-09.the-signing-lock-covers-the-version-sent). The stored flag is one for
the whole document, so the deployed code still locks every version
(f.2026-11-09-the-signing-lock-locks-every-version-in-code). The per-version read is drafted, but it
can only narrow the lock once Signing records which version went out; that is an open item for the
developers, not a rule (f.2026-11-12-a-document-lock-naming-no-version-locks-all in `prd-work/findings.md`).

#### legal-document.r.a-comparison-shows-each-version-as-it-stands-now · A comparison takes each version as it stands now, so it follows later edits
**When** a comparison of two versions is made or shown, **the system shall** take each side as it stands at that moment, with what has been typed into it since it was added, and not as the version was when it was added, so a comparison follows later edits to either version. A comparison already kept as its own document stays as it was saved: making it again is a fresh Compare, a user's own act (legal-document.r.versions-come-from-a-users-own-act-alone; the re-make on open was overruled, see the removed legal-document.r.how-a-kept-comparison-follows-later-edits). The code already reads the newest version as it is now and an older one as it was stored, which agrees for as long as only the newest can be typed into; reading an edited older version as it stands now is not built yet.

```rule
id: legal-document.r.a-comparison-shows-each-version-as-it-stands-now
ears: event
uses: [legal-document.f.kind, legal-document.f.versions]
cases: []
states: [legal-document.s.live]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-document.x.a-comparison-of-an-edited-v1]
proofs: []
sources:
  - pm:answers.md "comapre always takes the present state of the doc"
  - pm:answers.md "a comparison always takes the present state of each version, so it follows later edits"
  - be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json "that doc as it is now, an older one its snapshot as it was named"
```

#### legal-document.r.versions-come-from-a-users-own-act-alone · A new version comes only from a user's own act
**The system shall** add a version to a document only on a user's own act — an upload (legal-document.add), or a comparison kept — and never by itself: no open, no timer and no sync makes a version (typing makes none, legal-document.edit-in-place.r.typing-makes-no-version; a Word session's close makes none, legal-document.reclaim-as-version.r.a-session-close-makes-no-version; and the re-make of a kept comparison on open is overruled, below).

```rule
id: legal-document.r.versions-come-from-a-users-own-act-alone
ears: ubiquitous
uses: [legal-document.f.versions, legal-document.f.kind]
cases: []
states: [legal-document.s.live]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-document-versions-come-from-uploads-alone]
examples: [legal-document.x.an-opened-comparison-makes-no-version]
proofs: []
sources:
  - pm:request-2026-11-09-versioning-five-rulings.md "Only a user uploaded version/compariosn should be a new version"
  - pm:answers.md "a new version comes only from a user's own act: an upload, or a kept comparison"
```

What replaces the re-make she did not say: the plain reading, recorded with her answer, is that a
kept comparison stays as it was saved and re-comparing is a fresh user action, the mechanics the
developers'.

#### legal-document.r.how-a-kept-comparison-follows-later-edits · A kept comparison is made again as its next version when next opened
**When** a kept comparison is opened after either version it was made from was edited since it was made, **the system shall** make the comparison again from both versions as they stand now, as its own next version, so what people typed into it stays on its earlier version. (The PM overruled this on 2026-11-09, carried in on 2026-11-11: an open is not a user's act that makes a version, legal-document.r.versions-come-from-a-users-own-act-alone. It was never built, so nothing in the code has to be unbuilt.)

```rule
id: legal-document.r.how-a-kept-comparison-follows-later-edits
ears: event
uses: [legal-document.f.kind, legal-document.f.versions]
cases: [changed-while-open]
states: [legal-document.s.live]
level: edge
status: removed
decision: dec.2026-11-11.a-kept-comparison-is-made-again-as-its-next-version
questions: [q.legal-document-a-kept-comparison-follows-later-edits]
examples: [legal-document.x.a-kept-comparison-after-v1-is-edited]
proofs: []
sources:
  - pm:answers.md "the comparison is made again from both versions as they stand now, as its own next version, the next time it is opened after either changed"
  - pm:answers.md "comapre always takes the present state of the doc"
```

```example
id: legal-document.x.a-signed-nda-locks-v1-too
rules: [legal-document.r.the-signing-lock-covers-every-version]
case: locked
states: [legal-document.s.out-for-signature]
given:
  - the Northwind NDA has v1, v2 and v3, all added after every version became editable; v3 went out for signature
when: Ana opens v1 and tries to type into it, and presses Apply on a card of a run on v1 (legal-document.apply-suggestion)
then:
  - under the removed whole-document lock, v1 could not be typed into, its line read "Out for signature or signed, so it is read only.", and Apply was off on every card
  - kept only as the record of the removed rule: since dec.2026-11-09.the-signing-lock-covers-the-version-sent, v1 stays editable (legal-document.x.v3-out-v1-still-edits)
proof: none
```

```example
id: legal-document.x.v3-out-v1-still-edits
rules: [legal-document.r.the-signing-lock-covers-the-version-sent]
case: locked
states: [legal-document.s.out-for-signature]
given:
  - the Northwind NDA has v1, v2 and v3, each with its own editable doc; v3 went out for signature
when: Ana opens v3 and tries legal-document.edit-in-place on it, then opens v1 and types into it
then:
  - v3 refuses legal-document.edit-in-place, and the line above it reads "Out for signature or signed, so it is read only."
  - v1 is editable as before, takes typing and an apply, and may be emailed or sent for signature itself
  - read back: after the envelope is voided, v3 is editable again; had it been signed, v3 would stay locked for good
  - today the code locks v1 and v2 with v3, one flag on the document, which is the gap and not the rule
proof: none
```

```example
id: legal-document.x.an-opened-comparison-makes-no-version
rules: [legal-document.r.versions-come-from-a-users-own-act-alone]
case: n/a: an always-true rule, not a case
states: [legal-document.s.live]
given:
  - Ana compared v1 with v2 of the Northwind NDA and kept the comparison as its own document; she has since typed into v1
when: Roger opens the kept comparison a week later
then:
  - the comparison reads exactly as it was saved, and its version menu is as it was: opening it made no version
  - Roger runs Compare on v1 and v2 again, his own act, and keeps the result — that is a new version
  - read back: the kept comparison's earlier versions are untouched
proof: none
```

```example
id: legal-document.x.a-comparison-of-an-edited-v1
rules: [legal-document.r.a-comparison-shows-each-version-as-it-stands-now]
case: n/a: the main path, not a case
states: [legal-document.s.live]
given:
  - the Northwind NDA has v1 and v2, both added after every version became editable; v1's term clause read "one year" when it was added, and Ana has since typed "two years" into it, and it saved
when: Ana compares v1 with v2
then:
  - the comparison shows v1's term clause as "two years", not "one year"
  - read back: after Roger types "three years" into v2's term clause and it saves, Ana compares v1 with v2 again, and the new comparison shows v2's term clause as "three years"
proof: none
```

```example
id: legal-document.x.a-kept-comparison-after-v1-is-edited
rules: [legal-document.r.how-a-kept-comparison-follows-later-edits]
case: changed-while-open
states: [legal-document.s.live]
given:
  - Ana compared v1 with v2 of the Northwind NDA and the comparison is kept as its own document; Roger typed a note into it
when: Ana edits v1's term clause afterwards
then:
  - the next time the comparison is opened, it gets a new version made from v1 as it stands now and v2
  - Roger's note stays on the comparison's earlier version
  - read back: the comparison's version menu shows the new version as the newest, and the version before it still holds Roger's note
proof: none
```

```example
id: legal-document.x.everyone-on-the-request-sees-every-document
rules: [legal-document.r.everyone-on-the-request-sees-every-document]
case: n/a: an always-true rule, not a case
states: [legal-document.s.live]
given:
  - RQ-1052 has two documents on it, a Clavia first draft half rewritten and the other side's paper
  - Roger asked for the request; Ana in legal is drafting; Priya was added to the deal team
when: each of the three opens the request
then:
  - all three see both documents, the half-rewritten draft among them, and nothing offers to mark either one shared
  - Ana cannot hold the draft back until she is happy with it, because there is no state for that and no control for it
  - a stranger who guesses the request number sees both as well, because the requester view tests nobody
proof: none
```

```example
id: legal-document.x.a-documents-own-delete-is-permanent
rules: [legal-document.r.a-documents-own-delete-is-permanent]
case: n/a: an always-true rule, not a case
states: []
given:
  - the Northwind NDA on RQ-1052 has four versions, the third of them the one that went out
when: Ana deletes that document, meaning to delete the comparison row beside it
then:
  - the row and all four versions are gone for good, and nothing offers to put them back
  - the drafting history of that paper cannot be recovered from this app by anybody
  - today the code instead sets a flag and offers a restore, which is the gap and not the rule
proof: none
```

```example
id: legal-document.x.a-request-delete-takes-every-document-and-version
rules: [legal-document.r.a-request-delete-takes-every-document-and-version]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has three documents, nine versions between them, a thread of forty lines and two comment threads
when: a legal admin deletes RQ-1052
then:
  - all three documents, all nine versions, every thread line and both comment threads are gone in the same run
  - nothing is left in the store holding RQ-1052's number
  - today none of it happens: a flag is set on the request and the documents stay exactly where they were
proof: none
```

```example
id: legal-document.x.a-version-line-keeps-the-name-it-quotes
rules: [legal-document.r.a-version-line-keeps-the-name-it-quotes]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana saves a version of the Northwind NDA and names it "Northwind — Priya's price cut"
when: the line is written, the request is marked done, and a year passes
then:
  - the thread line still reads back with that name in it, word for word
  - no operation anywhere can take the name out of the line, and none is to be built
  - reaching RQ-1052 is the only thing that keeps the line from a reader
proof: none
```

```example
id: legal-document.x.a-document-and-each-version-is-a-docx-file
rules: [legal-document.r.a-document-and-each-version-is-a-docx-file]
case: n/a: an always-true rule, not a case
states: []
given:
  - RQ-1052 has one document, the Northwind NDA, a .docx with two versions
when: Ana adds Northwind-MSA.pdf on the Documents tab, then picks Upload a New Version on the NDA with Northwind-NDA-v3.doc, then asks Clavia in the chat to attach Northwind-SOW.rtf
then:
  - all three are refused with the same words, and none of the three is written
  - the NDA still has two versions, and RQ-1052 still has one document
  - Northwind-NDA-v3.docx, picked the same way, becomes the NDA's third version
proof: none
```

```example
id: legal-document.x.a-stored-document-in-another-format-stays-as-it-is
rules: [legal-document.r.a-stored-document-in-another-format-stays-as-it-is]
case: n/a: an always-true rule, not a case
states: [legal-document.s.live]
given:
  - RQ-1040 has a PDF document, Need_To_Read, added before 2026-10-30
when: Ana opens RQ-1040's Documents tab after the .docx rule is live
then:
  - Need_To_Read is listed, shows in the pane, and downloads exactly as before
  - nothing has converted it, hidden it or deleted it
  - a new version of Need_To_Read may only be a .docx
proof: none
```

## 10. Actions
Seven automations write this object. One has a page, [legal-document.add](add.md), written for LB-192 so the .docx refusal and its words had a home; for the other six each cell names what writes the row and says the page is owed, rather than an action id this book has not defined. Writing the seven is a pass of its own under [dec.2026-10-30.intake-documents-back-in](../../decisions/dec.2026-10-30.intake-documents-back-in.md); this pass carried in the four answers in section 9 and nothing more.

| verb | action | source |
|---|---|---|
| create | legal-document.add | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "Legal Document \| Add" |
| update | legal-document.update | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "Legal Document \| Change" |
| delete | legal-document.delete | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "op must be rename, delete or restore" |
| archive | n/a: a document has no archive; the object declares no archived state and the removed flag is the only way one leaves the list | be:entities/ENTITY_TYPE/legal_document_14.json "removed" |
| restore | n/a: `Legal Document \| Change`, told to restore, refuses with "A deleted document cannot be brought back." — the operation the product is not meant to have, under dec.2026-10-28.delete-is-a-hard-delete; see legal-document.delete.r.nothing-brings-a-deleted-document-back | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "A deleted document cannot be brought back." |
| move | n/a: a document belongs to one request and moves nowhere; nothing writes its request column after the row is created | be:entities/ENTITY_TYPE/legal_document_14.json "requestId" |
| copy | n/a: a document is never copied; a second draft is a second version on the same row | be:entities/ENTITY_TYPE/legal_document_14.json "versions" |
| merge | n/a: two documents are never merged; a comparison of two of them is a third row of its own kind | be:entities/ENTITY_TYPE/legal_document_14.json "comparison" |
| save a version | legal-document.save-version | pm:answers.md "Save as Version in the version menu freezes it as the next version" |
| type into it in place | legal-document.edit-in-place | pm:answers.md "the document is typed into directly, as in the reference, with no Edit, Save or Cancel button" |
| track the changes typed | legal-document.track-changes | pm:answers.md "track changes will track our manual changes when on" |
| accept or reject a tracked change | legal-document.accept-reject-change | pm:answers.md "the show changes will show the changes done by agent with a prompt to accept and reject those changes" |
| Clavia proposes edits from a chat | legal-document.propose-edits-by-chat | pm:answers.md "Both: Clavia may propose edits to a request's document from the request page's Ask chat and from the main New Chat" |
| compare | n/a: `Legal Document \| Compare` writes a comparison row. Its page is owed and not written yet | be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_38.json "Legal Document \| Compare" |
| approve | n/a: `Legal Document \| Approval` writes the approval onto a version. Its page is owed and not written yet | be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_22.json "Legal Document \| Approval" |
| send for signature | n/a: `Legal Intake \| Signing` sets the signing state and the lock. Its page is owed and not written yet; it also writes the request, so the request's own page names the fields it sets there | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_37.json "Legal Intake \| Signing" |
| take what a chat turn produced | n/a: `Legal Intake \| After Turn` saves what an assistant turn wrote as a new version. Its page is owed and not written yet | be:entities/WORKFLOW_DEFINITION/6adf523fdc9159704c39f9f3_18.json "Legal Intake \| After Turn" |
| open in an editor | legal-document.open-in-editor | pm:request-2026-10-31-sharepoint.md "you will be able to open in Word, or make workflows to fetch comments from Word or send them there" |
| close an idle editor session (a version until 2026-11-05) | legal-document.reclaim-as-version | pm:request-2026-11-05-concurrent-editing.md "this is wrong it should be the same version" |
| reconnect after a token expires | legal-document.reconnect-editor | pm:request-2026-10-31-sharepoint.md "you will be able to open in Word, or make workflows to fetch comments from Word or send them there" |
| download a version with its comments | legal-document.download | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_69.json "op write: a Word copy for the person asking, made now and stored nowhere, with the threads they may see" |
| run a playbook on it, from its side pane | legal-document.run-playbook | pm:request-2026-11-10-doc-playbook-ask.md "Playbook runs a playbook analysis on the request's live document" |
| apply a playbook suggestion or a clause card from its side pane | legal-document.apply-suggestion | pm:request-2026-11-10-doc-playbook-ask.md "Apply as tracked change / Apply without tracking / Apply with comment, Undo" |
| undo an applied suggestion | legal-document.undo-suggestion | pm:request-2026-11-10-doc-playbook-ask.md "Apply with comment, Undo" |
| ask Clavia for other wording on a suggestion (Edit with AI) | legal-document.refine-suggestion | pm:request-2026-11-10-doc-playbook-ask.md "Edit with AI" |
| ask Clavia about it, from its side pane | legal-document.ask-in-pane | pm:request-2026-11-10-doc-playbook-ask.md "Ask Clavia is a chat with Clavia (clavia_agent) that has document tools" |

## 11. History rule
Every automation that writes a document writes one row on the request's activity thread beside it, which is the `legal_activity` record and its own page. The automation is named in words below, because none of the seven has a page yet.

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-document.history.version-line | n/a: every one of the seven automations above, each a not-written row whose page is owed | one activity row with an event of `version`, whose words name the document and the version: `deleted <title>`, `renamed v2 from <old> to <new>`, `added v3 of <title>` | legal-document.f.title · legal-document.f.versions | yes, for ever: the row keeps the title and the version name it copied, and under dec.2026-10-29.nothing-is-masked-access-is-the-protection nothing masks either and nothing erases either. The PM closed that expressly for a document on 2026-10-30, knowing what a typed version name can hold | for ever, until the request is deleted, which takes the thread with it under dec.2026-10-28.delete-is-a-hard-delete | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "ev: 'version', what: what" · pm:answers.md "an activity line may keep a typed value copied off a document" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-document.keep.for-ever | A document and every version on it are kept as long as the request they hang off, which is for ever: nothing sweeps either away on a timer. Nothing is masked and nothing is dropped at any point, under dec.2026-10-29.nothing-is-masked-access-is-the-protection, so the values a version carries — who made it, what they typed in the note, what they called the file — stay in clear for as long as the row does. Once every version is editable, each version's own editable doc goes with the document's delete too (legal-document.delete.r.a-delete-erases-every-versions-editable-doc). There are now two erasures and both are a person pressing Delete, under dec.2026-10-28.delete-is-a-hard-delete: a legal admin deleting the whole request, which the PM closed again on 2026-10-30 as destroying every document on it and every version of each; and somebody deleting one document, which the same answers settled as destroying that row and its versions for good with no undo. A document's own delete has been permanent in the code since 2026-11-03 (legal-document.delete.r.a-delete-takes-the-threads-and-the-row, dec.2026-11-03.a-document-delete-is-permanent-and-legal-only); a request's delete still sets a flag on the request and touches no document, so that erasure the store does not yet do. And the protection the rest of it rests on is who may reach the request, which is also not built: the requester view resolves nobody, and since the PM dropped sharing on 2026-10-30 what sits behind that missing boundary is every draft on every request. | n/a: no duty on the goals page names a document; duty.intake-keep-request names a request and its activity thread | pm:answers.md "a request and its activity thread are kept for ever and nothing sweeps them away" · pm:answers.md "nothing is masked at all: masking is the wrong tool and it is dropped" · pm:answers.md "a document's own Delete destroys the row and every version on it for good, with no undo" · pm:answers.md "deleting a request destroys every document on it and every version of each" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-document.conflict.nothing-shares-one | the object declares a Shared with the requester column, and the requester's own page filters its document list down to the rows marked shared, so the whole feature of showing a requester their documents rests on that one flag | every row is created with the flag false and no automation ever sets it true, so the filter can never match and a requester's page shows nothing but its empty line. Nothing on any screen writes it either | settled: the PM dropped sharing whole on 2026-10-30 (pm:answers.md "the idea of sharing goes"). Source b wins and source a was never the product: everyone on a request sees every document on it, legal-document.r.everyone-on-the-request-sees-every-document is the rule, and the column and the filter both become dead code. LB-85 then took the filter out of the requester's page, so only the unused column is left, and the row stays as the record of a feature that was never the product | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json "shared: false" · fe:clavia/intake/RequesterPortal.tsx "so `legal_document.shared` is a column nothing sets, and filtering on it showed the" |
| legal-document.conflict.contract-is-never-written | the object declares legal-document.f.contract-id, a Contract column, as a foreign key to the contract object, and indexes it, so a document is meant to be findable from the contract it ended up under | the automation that opens a contract from a request writes the key back onto the request and copies the request's documents into the retired document and version objects, so it never writes this column; no other automation writes it, and no screen reads it | q.legal-document-contract-never-written, which the PM handed to the developers on 2026-10-30 (pm:answers.md "the developers' call") with the drift in front of them. This book asserts neither target, so the conflict stands as read and the choice is theirs | be:entities/ENTITY_TYPE/legal_document_14.json "ENTITY_ID:OBJ_lb_contract" · be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_17.json "copies the request's legal_document rows into OBJ_lb_request_document / OBJ_lb_document_version" |
| legal-document.conflict.delete-is-a-flag | dec.2026-10-28.delete-is-a-hard-delete, a one-way door the PM closed on 2026-10-28 and confirmed again on 2026-10-29, says a delete takes the request, its thread, its documents and their versions away for good | until 2026-11-03 the code's own delete of one document set a removed flag and offered a restore that put it back | settled, and built on the server since 2026-11-03: the delete takes the row, every version and the comment threads, and refuses a restore (legal-document.delete.r.a-delete-takes-the-threads-and-the-row, dec.2026-11-03.a-document-delete-is-permanent-and-legal-only). The screen half is built since 2026-11-04 (LB-329): Delete asks first, says it cannot be undone, and offers no Undo (legal-document.delete.t.delete-item) | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "op must be rename, delete or restore" · pm:answers.md "take the request, its thread, its documents and their versions away for good at once" |
| legal-document.conflict.source-means-two-things | legal-document.f.source is a column named `source` whose meaning on this record is whose paper the document is: ours, theirs or Clavia's. The frontend says so in as many words where it reads the row | a request stores a column of the same name, `source`, whose meaning is which channel the ask arrived on — Slack, Outlook, a form — and it is a declared pick list where this one is free text. A reader who meets both records on one screen meets one stored name with two unrelated meanings and two different shapes | settled: the developers' call (pm:answers.md "developers' call"). None of the three listed options is chosen; this book asserts neither a rename nor a leave-as-is | be:entities/ENTITY_TYPE/legal_document_14.json "source" · fe:data/intakeRecords.ts "whose it is: ours \| theirs \| clavia" |
| legal-document.conflict.change-tests-nobody | `Legal Document \| Change` is the only automation that renames, deletes or restores a document, and the screens that call it gate their two controls to a lawyer or a legal admin | the automation itself tested nobody calling it: a caller with a documentId and an op reached rename, delete or restore with no check on who they are | settled two ways. A delete is the Legal side's only (the Legal access role, dec.2026-11-19.side-and-level-roles-given-by-six-teams; the server still reads the app's Legal roles, a gap), tested on the server since 2026-11-03 (legal-document.delete.r.only-legal-may-delete, dec.2026-11-03.a-document-delete-is-permanent-and-legal-only, which narrows dec.2026-10-31.simple-request-accessibility for this one operation). A rename stays with whoever may reach the request, under dec.2026-10-31.simple-request-accessibility, and the server still tests that nowhere (q.legal-request-where-the-read-boundary-sits, still open) | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "Only legal can delete a document." |
| legal-document.conflict.history-personal | the activity row each of the seven automations writes carries the document's title and the version's name into its words, and the version name a person typed is part of a field this page marks personal | the book's own rule is that history never copies a personal field. dec.2026-10-29.nothing-is-masked-access-is-the-protection settles that nothing on a request or its thread is masked or erased, which keeps the copy there rather than taking it out, and leaves who may reach the request as the only protection on it | settled: the PM ruled on 2026-10-30 that a version line may keep the name it quotes, on that same ground (pm:answers.md "a version line reads as nothing without the name it quotes"). Source b wins under dec.2026-10-29.nothing-is-masked-access-is-the-protection, and the row stays as the record of what the book's own rule gave up | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_34.json "renamed v' + n + ' from ' + old + ' to ' + str(p.name)" |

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
status: answered
answer: the first option, not the recommended one — pm:answers.md "the platform user, as the id already suggests, written by the save-version automation whenever a person saves one". Decided, not built, and the named mechanism needs correcting: `Legal Document | Save Version` has no caller at all, so whichever real version-creating action lands a save — today that is [reclaim-as-version](reclaim-as-version.md), on an idle timeout or a closed session — is where this would actually need to write, not the uncalled automation the option names. Settled on 2026-11-03 by dec.2026-11-03.each-edit-records-its-editor: every in-place save writes it, through `Legal Document | Record Edit`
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
status: answered
answer: the developers' call — pm:answers.md "developers' call". None of the three listed options is chosen. The open remainder is carried forward as q.legal-document-signing-envelope-is-the-developers-call
```

```question
id: q.legal-document-signing-envelope-is-the-developers-call
blocks: [legal-document.l.signing-envelope, legal-document.f.signing, legal-document.s.out-for-signature]
ask: A document carries the id of the envelope it went out in. The signing automation keeps the envelopes as a list on the request, not as a record of their own, so the id points at an item inside another record's JSON. What should it point at?
options: [an item in the request's own envelope list, which is what it points at today, so the pair is data and not a link into a record; a record of its own for an envelope, so several documents in one envelope share a row and the signers hang off it; the signing provider's own envelope handle only, so the pair is an outside handle and not a link into this app]
recommended: a record of its own for an envelope, so several documents in one envelope share a row and the signers hang off it
default_if_no_answer: an item in the request's own envelope list, which is what it points at today, so the pair is data and not a link into a record
door: two-way
who: whoever next touches this code — not the PM's, under pm:answers.md:131
status: answered
answer: option B as this page writes them - pm:answers.md "a record of its own for each envelope, shared by its documents and its signers". She answered it on Atlas LB-675 on 2026-11-19. Atlas showed a shorter list of options than this page, so the letter she typed there is not the letter here; the answer was matched by what the option says, not by its position
answer: none
level: edge
```

```question
id: q.legal-document-nothing-shares-one
blocks: [legal-document.conflict.nothing-shares-one, legal-document.f.shared]
ask: A requester's page showed only the documents marked shared, and nothing anywhere ever marked one. Who marks a document shared, and when?
options: [a person in legal marks each document shared, one at a time, and nothing is shared until they do; a document is shared when it is sent out for signature, so the final copy appears on the requester's page by itself; every document on a request is visible to the person who asked, and the column comes out]
recommended: a person in legal marks each document shared, one at a time, and nothing is shared until they do
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: nobody, because the idea of sharing goes — pm:answers.md "nobody marks a document shared, because the idea of sharing goes" and pm:answers.md "everyone on a request sees every document on it, and reaching the request is the whole protection". The third option, with one addition the option did not have: a draft is visible while it is being written, and `legal_document.shared` stays declared as a column nothing uses. Carried by legal-document.r.everyone-on-the-request-sees-every-document, which also records the two things the PM took knowingly — the asymmetry beside legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned, and that this widens a boundary that does not exist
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
status: answered
answer: the developers hold this — pm:answers.md "the developers' call". None of the three options was taken and the book asserts no target. What was put to the PM before they handed it over is on the record, because this is a one-way door: pm:answers.md "a document edited in Intake and the same document read from a contract are already two separate rows that can disagree, and every contract opened adds another pair". They delegated with that in front of them, so the delegation cannot be read as the drift never having been named. legal-document.conflict.contract-is-never-written stands as the record of the split, and `f.a-document-never-reaches-its-contract` in `prd-work/findings.md` is the row the developers work from
```

```question
id: q.legal-document-delete-is-a-flag
blocks: [legal-document.conflict.delete-is-a-flag, legal-document.f.removed, legal-document.s.removed]
ask: dec.2026-10-28.delete-is-a-hard-delete says a delete takes the request, its thread, its documents and their versions away for good, and the PM confirmed on 2026-10-29 that the decision stands and that a soft-delete flag on a request is the code being wrong. Deleting one document on its own is not the same operation. Is a document's own Delete meant to be the same permanent delete?
options: [yes, the same as the request's: deleting a document takes the row and every version on it away for good, so the restore goes and the flag is a defect like the request's; no: a document's own Delete is a hide with an undo, which is what the flag and the restore are, and the permanent delete is the request's alone; no, and it is renamed on every screen, so nobody reads the word delete as permanent on a document]
recommended: no: a document's own Delete is a hide with an undo, which is what the flag and the restore are, and the permanent delete is the request's alone
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, the same as the request's — pm:answers.md "permanently, like a request: a document's own Delete destroys the row and every version on it for good, with no undo" and pm:answers.md "One rule covers a request and a single document alike". Not the recommended option. So the two soft deletes in the code are pm:answers.md "two code gaps against one decision and not two decisions", and the cost was put and accepted: pm:answers.md "a mis-click loses drafting history that nobody can recover". Carried by legal-document.r.a-documents-own-delete-is-permanent under dec.2026-10-28.delete-is-a-hard-delete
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
status: answered
answer: yes, the first option, on exactly that ground — pm:answers.md "an activity line may keep a typed value copied off a document" and pm:answers.md "a version line reads as nothing without the name it quotes", under dec.2026-10-29.nothing-is-masked-access-is-the-protection. Taken knowingly: pm:answers.md "sits in the permanent thread with no route to take it out". Carried by legal-document.r.a-version-line-keeps-the-name-it-quotes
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
status: answered
answer: cascade, the recommended option, and confirmed in as many words rather than inferred — pm:answers.md "deleting a request destroys every document on it and every version of each, along with its thread and its comments". What 2026-10-30 adds is that dec.2026-10-28.delete-is-a-hard-delete pm:answers.md "is now closed explicitly rather than left to be inferred", and that pm:answers.md "the whole cascade is owed by the code". Carried by legal-document.r.a-request-delete-takes-every-document-and-version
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
status: answered
answer: the developers' call — pm:answers.md "developers' call". None of the three listed options is chosen; this book asserts neither a rename nor a leave-as-is. Whoever next touches this code should record which way it goes
```

```question
id: q.legal-document-compare-is-in
blocks: [feat.intake-documents.scope.compare]
ask: Compare is built and was hidden. Should the version menu show it?
options: [yes: show Compare in the version menu and the document's menu, as the reference has it (recommended); no: keep it hidden]
recommended: yes: show Compare in the version menu and the document's menu, as the reference has it
default_if_no_answer: yes: show Compare in the version menu and the document's menu, as the reference has it
door: two-way
who: Vinay Khatri, for the PM
status: answered
answer: the first option — pm:answers.md "also show here compare take reference form clavia main"
level: main
```

```question
id: q.legal-document-a-comparison-is-tracked-changes
blocks: [legal-document.r.a-comparison-is-born-as-tracked-changes]
ask: A comparison is saved as a Word file whose differences are coloured ink — strikethrough and underline on the marks — so Word shows a picture of the redline and nothing in it can be accepted or rejected. Should a comparison's differences be real Word tracked changes instead?
options: [yes: the stored file carries the differences as tracked changes, so Open in Word shows each as a change to accept or reject and the document is edited there like any document; no: the ink is enough, and the comparison is read in Word rather than worked in]
recommended: no: the ink is enough, and the comparison is read in Word rather than worked in
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, tracked changes — pm:request-2026-11-05-comparison-redline-is-tracked-changes.md "should have tracked change which can be opened in word and edited" and pm:answers.md "a comparison carries its differences as tracked changes in the stored Word file". Not the recommended option. The ink the code writes today is the developers' gap (f.2026-11-05-comparison-redline-is-ink-not-tracked-changes in prd-work/findings.md). She did not say how the tracked-changes .docx is produced — the mechanics are the developers' — or that Word's accepts and rejects need a new path back: they come as a new version through the per-version sync like any edit. Carried by legal-document.r.a-comparison-is-born-as-tracked-changes
```

```question
id: q.legal-document-a-kept-comparison-follows-later-edits
blocks: [legal-document.r.how-a-kept-comparison-follows-later-edits]
ask: The PM chose that a comparison always takes the present state of each version, so it follows later edits ("comapre always takes the present state of the doc"). A comparison is kept as a document of its own, and people type into it and add versions to it like any document (legal-document.add.r.a-comparison-takes-new-versions). When either version it was made from is edited later, what becomes of the kept comparison, and of what people typed into it?
options: [the comparison is made again from both versions as they stand now, as its own next version, the next time it is opened after either changed, so what people typed into it stays on its earlier version (recommended); the comparison is made again in place, and what people typed into it is lost; a kept comparison stays as it was made, and only a new Compare follows the later edits]
recommended: the comparison is made again from both versions as they stand now, as its own next version, the next time it is opened after either changed, so what people typed into it stays on its earlier version
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "the comparison is made again from both versions as they stand now, as its own next version, the next time it is opened after either changed". Sujal Aggarwal, in chat, 2026-11-11. Recorded as dec.2026-11-11.a-kept-comparison-is-made-again-as-its-next-version. Overruled by the PM's versioning rulings of 2026-11-09 (pm:request-2026-11-09-versioning-five-rulings.md, carried in on 2026-11-11): an open makes no version (legal-document.r.versions-come-from-a-users-own-act-alone, q.legal-document-versions-come-from-uploads-alone), and what replaces the re-make she did not say — the plain reading is that a kept comparison stays as it was saved and re-comparing is a fresh user action
```

```question
id: q.legal-document-versions-come-from-uploads-alone
blocks: [legal-document.r.versions-come-from-a-users-own-act-alone]
ask: What makes a new version of a document? The book had versions from uploads alone, plus one rule that made a kept comparison again as its own next version the next time it was opened after either side changed — a version from no user action.
options: [a new version comes only from a user's own act, an upload or a kept comparison, and the re-make on open goes; keep the re-make on open as the one system-made version]
recommended: a new version comes only from a user's own act, an upload or a kept comparison, and the re-make on open goes
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: a new version comes only from a user's own act — pm:request-2026-11-09-versioning-five-rulings.md "Only a user uploaded version/compariosn should be a new version" and pm:answers.md "a new version comes only from a user's own act: an upload, or a kept comparison". Apoorva Ankit, in chat, 2026-11-09, carried in on 2026-11-11. It confirms the standing model and overrules legal-document.r.how-a-kept-comparison-follows-later-edits, never built. She did not say what replaces the re-make; the plain reading is that a kept comparison stays as it was saved and re-comparing is a fresh user action, the mechanics the developers'
```

```question
id: q.legal-document-the-signing-lock-covers-the-version-sent
blocks: [legal-document.r.the-signing-lock-covers-the-version-sent]
ask: When sending for signature, is every version of the document locked (the book until now, his "8 A" of 2026-11-10) or only the versions sent?
options: [every version of the document is locked while any is out for signature or signed; only the version sent is locked, and every other version stays editable and sendable independently]
recommended: every version of the document is locked while any is out for signature or signed
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: only the version sent — pm:request-2026-11-09-versioning-five-rulings.md "Only the version sent >> my answer include this also" and pm:answers.md "only the version sent for signature or signed is locked; every other version of the document stays editable and sendable independently". Apoorva Ankit, in chat, 2026-11-09, carried in on 2026-11-11, overriding his own "8 A" (q.every-version-editable-signing). A signed version stays locked for good. He did not say a new version may land while an envelope is out: legal-request.r.an-envelope-out-blocks-delete-and-new-versions stands on its own ground. Recorded as dec.2026-11-09.the-signing-lock-covers-the-version-sent
```
