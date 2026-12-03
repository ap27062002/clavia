---
id: legal-template
kind: thing
title: Legal template
part: part-3-templates
features: [feat.templates-library, feat.templates-list, feat.template-page, feat.template-review, feat.template-word-and-download, feat.use-template, feat.template-describe, feat.template-upload, feat.template-extract, feat.template-edit-with-chat]
stored_as: legal_template
parent: none
held_by: []
runs: no
status: draft
old_ids: [legal-template.r.in-word-mode-only-typing-moves-to-word -> legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, legal-template.x.roger-accepts-in-clavia-while-matt-is-in-word -> legal-template.x.roger-asks-clavia-while-matt-is-in-word, legal-template.r.wording-changes-in-clavia-and-in-word -> legal-template.r.wording-changes-in-clavia-only, legal-template.x.word-edits-wait-in-the-draft -> legal-template.x.typed-and-clavia-changes-go-into-the-draft]
---

# Legal template

## 1. What it is
One piece of the company's own standard paper: the approved wording of one kind of contract, with
the details that change from deal to deal left as named blanks, its fields
(legal-template.r.a-template-is-our-own-paper-with-named-blanks). A template is a Draft, Published or
Archived (legal-template.r.three-statuses). Everything people and Clavia change goes into its draft;
each change Clavia makes also saves a numbered version, not yet in use, and Publish puts the latest
version in use, so Intake and Use Template always draft from the last published
version (legal-template.r.every-change-goes-into-the-draft, legal-template.r.drafts-come-from-the-published-version).
It has an owner who never changes, a contract type from the Repository's list, a language, a
jurisdiction, a placeholder style, and the people it is shared with as Editors or Commenters.

Four things hang off it, each with its own page: its versions, published or saved by Clavia (legal-template-version),
its fields (legal-template-field, kept inside this row), the tracked changes made in Word that wait as
suggestions (legal-template-suggestion) and its comment threads (legal-template-comment). The chat it was made in
is its conversation (legal-template.l.conversation). People see it on two screens: the Templates list
and the template page, full page over the list or beside its conversation.

**What runs today, and what changes.** The store has a `legal_template` object with nine columns,
read by three automations. The Templates list and the template page now read it through the server, and
Publish writes it, and the request form's template picker reads the Published ones (LB-1580); Use Template
and the edit-mode setting still read a list kept in the browser (legal-template.conflict.screens-read-another-store). This page is rewritten from
Hitansh Chandra's request of 26 Nov 2026 for the PM team (pm:request-2026-11-26-templates.md "Templates is where the legal team keeps the company's"),
under dec.2026-11-26.owner-or-legal-admin-publishes, which ends the live switch and the Legal Admin
approval, and dec.2026-11-26.templates-use-the-contract-types, which ends the four kinds. The old
`live`, `kind`, `requestType` and `version` columns stay below as removed rows, so the pages that name
them still resolve. Nothing new here is built: every new rule is `decided` from the request or
`unknown` with a question, and every action page is `ours: no-code-yet`.

How Clavia drafts and changes a template is on conv.template-drafting and the flow pages; this page
holds the record, its statuses, who may do what, and the list and page behaviour that reads it.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.f.key | key | `key` | text | no | no | n/a: it is this record's own key, not a pointer | the record's own handle, the object's one unique key. It is what a request names a template by (legal-request.l.templates) and what `Legal Document \| Add` matches on when it makes a first draft. Written once when the template is made (by legal-template.start-describing, legal-template.upload-build-and-reply, legal-template.extract-build-and-reply or legal-template.clone) and never shown or changed: a rename changes the Name, never the key, so a request keeps pointing at the same template; Extract fills it itself when it saves each template of the confirmed grouping, and nobody keys it in there (legal-template.extract-build-and-reply.r.makes-one-draft-per-group) | be:entities/ENTITY_TYPE/legal_template_12.json "key" · be:entities/ENTITY_TYPE/legal_template_12.json "uniqueKey" |
| legal-template.f.title | Name | `title` | text | yes | no | n/a: not an id | the template's name: the first column of the list, the header, and the title in the document. Set when it is made, by the creator, by Clavia (conv.template-drafting.r.how-the-name-is-set) or as "<name> (copy)" by a clone; changed after by legal-template.update (typing in the title, or Name ▾ → Rename), straight by the owner, a Legal Admin or an Editor (legal-template.c.may-change, dec.2026-11-27.editors-edit-the-draft-directly). A draft may hold any name; two published templates never share one (legal-template.r.two-published-templates-never-share-a-name); Extract fills it itself when it saves each template of the confirmed grouping, and nobody keys it in there (legal-template.extract-build-and-reply.r.makes-one-draft-per-group) | pm:request-2026-11-26-templates.md "Typing in the title renames the template." · pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins" |
| legal-template.f.status | Status | `status` | choice: draft, published, archived | yes | no | n/a: a choice, not an id | where the template stands: one of the three states in section 3 (legal-template.r.three-statuses). Written by legal-template-version.publish (published), legal-template.archive (archived) and legal-template.restore (draft), and set to draft when a template is made. The list's Status cell and the Status row in Details offer only the allowed changes (legal-template.r.only-the-allowed-status-changes-are-offered). Ends the old `live` switch under dec.2026-11-26.owner-or-legal-admin-publishes | pm:request-2026-11-26-templates.md "Three statuses in this version:" |
| legal-template.f.type | Type | `type` | choice: mutual_nda, one_way_nda, msa, dpa, sow, order_form, notice_of_non_renewal, other | yes | no | n/a: a choice, not an id | the contract type: one of the seven types the Repository uses, or Other, from the one list kind.legal-repository-type (legal-template.r.the-type-is-one-of-the-contract-types). Never blank: Clavia sets the closest at 50% confidence or more, else Other (conv.template-drafting.r.how-the-type-is-set); changed after in Details by legal-template.set-detail, straight by the owner, a Legal Admin or an Editor. Several published templates may share one (legal-template.r.several-published-templates-may-share-a-type). Ends the four kinds under dec.2026-11-26.templates-use-the-contract-types | pm:request-2026-11-26-templates.md "The types are the company's **contract types, defined in Settings**." · pm:request-2026-11-26-templates.md "Till the time we build settings, please take them from repository." |
| legal-template.f.language | Language | `language` | text | no | no | n/a: words, not an id | the language the template is written in, one value from the searchable list of languages in Details. Set by Clavia when the template is made, and left blank when Clavia is unsure (conv.template-drafting.r.how-the-language-is-set, conv.template-drafting.r.never-writes-a-detail-it-is-unsure-of); changed after by legal-template.set-detail, straight by the owner, a Legal Admin or an Editor; set-detail stores only a language picked from that list, never words of its own (legal-template.set-detail.r.the-language-list). Read by the Language filter, grouping and search, and by Submit with AI to pick the template that fits; Extract fills it itself when it saves each template of the confirmed grouping, and nobody keys it in there (legal-template.extract-build-and-reply.r.makes-one-draft-per-group) | pm:request-2026-11-26-templates.md "an unclear language or governing law leaves the detail blank" · pm:request-2026-11-26-templates.md "Clavia never writes a value it is not sure of" |
| legal-template.f.jurisdiction | Jurisdiction | `jurisdiction` | text | no | no | n/a: words, not an id | the law the template is written for, one value from the searchable list with flags, regions included, in Details. Set by Clavia from the governing law, blank when it is left as a field or unclear (conv.template-drafting.r.how-the-jurisdiction-is-set); changed after by legal-template.set-detail, straight by the owner, a Legal Admin or an Editor; set-detail stores only a jurisdiction picked from that list, never words of its own (legal-template.set-detail.r.jurisdiction-list-with-flags-and-regions). Read by the Jurisdiction filter and grouping, and by Submit with AI; Extract fills it itself when it saves each template of the confirmed grouping, and nobody keys it in there (legal-template.extract-build-and-reply.r.makes-one-draft-per-group) | pm:request-2026-11-26-templates.md "Anyone who can edit changes these later in the template's Details tab." |
| legal-template.f.placeholder-style | Placeholder Style | `placeholderStyle` | choice: square, parentheses, curly, double, merge | yes | no | n/a: a choice, not an id | how blanks look in the wording, in its Word file and in documents drafted from it: square `[x]` (the default), parentheses `(x)`, curly `{x}`, double `{{x}}`, merge `«x»`; the closed list is kinds-legal-template-placeholder-style.md. Set by Clavia when the template is made (conv.template-drafting.r.how-the-placeholder-style-is-set); changed after under the Fields list by legal-template.set-placeholder-style, by the owner or a Legal Admin | pm:request-2026-11-26-templates.md "Five styles, chosen under the Fields list; the choice restyles every placeholder in the template, in Word files and in documents drafted from it." |
| legal-template.f.field-list | Fields | `fieldList` | list | no | no | n/a: each item is a field held in this row (legal-template-field), with a key of its own inside the row; no item names another record | the template's named blanks, one item per field, each a legal-template-field: a name, an example when Clavia made it, and a key. Written by legal-template-field.add, legal-template-field.rename, legal-template-field.delete and legal-template-field.delete-placeholder, by Clavia's flows, and by legal-template.restore-a-version. Fields stay in this row, and each version keeps its own copy (dec.2026-11-29.template-fields-stay-in-the-row). An item also holds a `from` naming a request property to fill it from, which Intake's drafting reads as it stands (legal-template-field.f.from) | pm:request-2026-11-26-templates.md "A field is a named blank." · be:entities/ENTITY_TYPE/legal_template_12.json "fieldList" |
| legal-template.f.blocks | Wording | `blocks` | list | no | no | n/a: a paragraph's `id` is its own handle inside this row, and names no other record | the draft's wording, paragraph by paragraph, with its placeholders. Every change goes here, never into a version (legal-template.r.every-change-goes-into-the-draft): typing by the owner or a Legal Admin (legal-template.update), Clavia's changes (legal-template.edit-with-chat-land-the-change), an accepted suggestion (legal-template-suggestion.accept) and Restore this version (legal-template.restore-a-version). It is shown laid out as the template's Word file (legal-template.r.the-wording-is-laid-out-as-its-word-file). The draft's wording is the template's Word file, kept in the app's own file storage; these paragraphs keep its text, paragraph by paragraph, for search, placeholders and Clavia, and are written together with the file. The file is kept in Clavia and edited only there, in Clavia's own .docx editor or by asking Clavia in the chat; it is never opened in Word or copied to SharePoint (dec.2026-12-03.templates-have-no-open-in-word) | pm:request-2026-11-26-templates.md "Everything — typing in Clavia, edits in Word, changes asked of Clavia, accepted suggestions — goes into the template's" · be:entities/ENTITY_TYPE/legal_template_12.json "blocks" · pm:answers.md "The Word file is the draft wording and is always kept in the app own file storage" · pm:answers.md "blocks keeps its text paragraph by paragraph for search, placeholders and Clavia, written together with the file" · pm:answers.md "In Word mode a working copy opens in SharePoint, as Intake documents do, and goes back into the stored file when the session closes" · pm:answers.md "The Word file is always kept in Clavia: every template starts from a Word file imported into Clavia, so Clavia always has its own copy, with or without SharePoint." |
| legal-template.f.description | Description | `description` | text | no | no | n/a: not an id | one line about what the template is for. Written by Clavia when the template is made and copied by a clone; no screen shows it or changes it: the list's search reads it (legal-template.r.search-matches-name-type-owner-description-and-language); Extract fills it itself when it saves each template of the confirmed grouping, and nobody keys it in there (legal-template.extract-build-and-reply.r.makes-one-draft-per-group) | pm:request-2026-11-26-templates.md "Matches the template's **name, type, owner, description and language**" |
| legal-template.f.owner | Owner | `owner` | id | yes | yes | legal-template.l.owner | the person who made the template: whoever started the flow that made it, or whoever cloned it. Written once by the create flows and legal-template.clone, and by no other action: it never changes (legal-template.r.the-owner-never-changes). The owner may see and do everything on it that a Legal Admin may (legal-template.c.may-manage). Marked personal: it names a person | pm:request-2026-11-26-templates.md "Owner: the person who started the flow." · pm:request-2026-11-26-templates.md "A template's owner can't be changed." |
| legal-template.f.shared-with | Shared with | not stored on the template: its conversation's chat share is the one list (dec.2026-11-29.the-template-share-list-is-the-chat-share) | list | no | yes | n/a: each item is a user id and a role; the ids are the link legal-template.l.shared-with | the people the template is shared with, each with a role: Editor (edits the draft directly, in Clavia, like the owner and Legal Admins, and comments: dec.2026-11-27.editors-edit-the-draft-directly) or Commenter (reads the draft and comments, in Clavia only). Anyone in the company, Legal or Non-legal. It is one list with the conversation's chat share (legal-template.r.list-share-and-chat-share-are-one-list). Written by legal-template.share; the owner is always listed first and is not an item of it. A clone carries none of it. Marked personal: it names people | pm:request-2026-11-26-templates.md "People are added by name, anyone in the company, Legal or Non-legal, with a role:" · pm:request-2026-11-26-templates.md "List Share and chat share are one list." |
| legal-template.f.conversation | Conversation | `chatId` | id | no | no | legal-template.l.conversation | the chat that is this template's conversation: the chat it was made in (legal-template.r.the-chat-a-template-was-made-in-is-its-conversation), or, for a template with none (an older template, a clone), the chat chat-thread.template-thread starts the first time Edit with Chat is used. One chat may be the conversation of several templates made in it | pm:request-2026-11-26-templates.md "The chat a template was made in" · pm:request-2026-11-26-templates.md "Opens the template's conversation with the template beside it." |
| legal-template.f.created-on | Created | `createdOn` | date | yes | no | n/a: a timestamp, not an id | when the template was made. Written once by the create flows and legal-template.clone; shown in Details as "DD Mon YYYY" (legal-template.r.dates-on-the-template-page) | pm:request-2026-11-26-templates.md "On the template page:" |
| legal-template.f.last-updated | Last updated | `lastUpdated` | date | yes | no | n/a: a timestamp, not an id | when the wording, fields or details last changed, or the template was last published, archived or restored; using the template never moves it (legal-template.r.last-updated-moves-on-every-change-and-never-on-use). Set when the template is made; moved by every action that changes the draft, and by Publish, Archive and Restore, though they change no draft (legal-template.r.a-status-change-and-last-updated). A list column (legal-template.r.dates-in-the-list) and a Details row | pm:request-2026-11-26-templates.md "Every save moves Last updated." · pm:answers.md "Publish, Archive and Restore move Last updated, and each is logged in Activity" |
| legal-template.f.drafts-made | Drafts made | `draftsMade` | number | no | no | n/a: a count, not an id | **removed on 2026-11-28** (dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out): Templates no longer counts the documents drafted from a template, and nothing writes, stores or shows it; the id is kept for the record. As it stood before: how many documents were drafted from the template, 0 when it was made or cloned and one more on each document drafted from it | pm:answers.md "C: remove both" · pm:request-2026-11-26-templates.md "The template's **Drafts made** goes up by one" |
| legal-template.f.versions | Versions | not stored on the template: its versions | list | no | no | n/a: each version stores this template's id (legal-template-version.l.template); this row stores none of theirs | the template's versions, each a legal-template-version, newest first: v1, v2 and on, published or saved by Clavia. Each change Clavia makes to the draft adds one (legal-template-version.r.each-clavia-change-saves-a-version), and legal-template-version.publish adds one when the draft holds changes no version has; nothing changes or removes one while the template lives (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Whether each is a row of its own is q.legal-template-version-is-its-own-row. The version the list and Details show is worked out from these and the draft (legal-template.r.the-version-cell, legal-template.r.the-version-detail). Under dec.2026-11-26.word-edits-go-into-the-draft a Word session no longer adds a version | pm:request-2026-11-26-templates.md "Every published version is kept and can be opened read only (9.10)." · pm:request-2026-11-26-templates.md "Into the draft; Publish makes versions (Recommended)" · pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number." |
| legal-template.f.editor-file | Word file (removed) | `editorFile` | json | no | yes | legal-template.l.editor-session-users | removed under dec.2026-12-03.templates-have-no-open-in-word: templates have no Open in Word, so no Word file of a template is made in SharePoint and no session is followed. Before: the template's Word file and its open session: the provider (`editorFile.provider`, SharePoint only, kind.legal-template-editor), the file's id in the one shared library folder (legal-intake-settings.f.template-library-folder), who has it open now under `openedBy`, when it was opened and last synced, and whether the connection is live. The file is made once and reused (legal-template.open-in-editor). Personal, because it names the people who have the file open. A closed session's changes go into the draft, never into a version (legal-template.reclaim-into-the-draft, under dec.2026-11-26.word-edits-go-into-the-draft) The file in the library folder is a working copy of the stored Word file (legal-template.f.blocks), and goes back into it when the session closes (dec.2026-11-29.the-word-file-is-the-draft-wording) | pm:request-2026-11-26-templates.md "through the company's one SharePoint connection, the template's Word file is made once and reused" · pm:request-2026-10-31-sharepoint.md "templates need to be stored in SharePoint, and objects, and then used to open them in Word and draft" · pm:answers.md "In Word mode a working copy opens in SharePoint, as Intake documents do, and goes back into the stored file when the session closes" |
| legal-template.f.live | live (removed) | `live` | bool | no | no | n/a: not an id | removed under dec.2026-11-26.owner-or-legal-admin-publishes: whether a template may be offered is now its status, Published (legal-template.c.is-offered). Today the two automations that pick and list templates read only rows where it is true, and nothing in the app writes it; the column goes when the status is built (finding `f.legal-template-object-shape`) | be:entities/ENTITY_TYPE/legal_template_12.json "live" · pm:request-2026-11-26-templates.md "Replace both (Recommended)" |
| legal-template.f.kind | kind (removed) | `kind` | choice | no | no | n/a: not an id | removed under dec.2026-11-26.templates-use-the-contract-types: the four kinds (agreement, addendum, order form, letter, on the removed list kinds-legal-template-kind.md) are replaced by the contract type, legal-template.f.type. Today the lister hands it to its caller and nothing else reads it | be:entities/ENTITY_TYPE/legal_template_12.json "kind" · pm:request-2026-11-26-templates.md "contract types (the seven plus Other) replace the four kinds." |
| legal-template.f.request-type | request type (removed) | `requestType` | choice | no | no | n/a: not an id | removed: a template carries no request type. Which template a request gets is worked out by Clavia from the request's type, side, jurisdiction and language (legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits), under the answer of q.legal-template-request-type-picks-nothing. Today the column holds one of the seven request types as a label, and nothing reads it | be:entities/ENTITY_TYPE/legal_template_12.json "requestType" · pm:request-2026-11-26-templates.md "Submit with AI, upload both should both be able to understand the type" |
| legal-template.f.version | version (removed) | `version` | number | no | no | n/a: not an id | removed: one number on the row, overwritten each time, is replaced by the published versions (legal-template.f.versions) and the version worked out from them (legal-template.r.the-version-cell), under dec.2026-11-26.word-edits-go-into-the-draft. Today the lister hands it to its caller and nothing else reads it | be:entities/ENTITY_TYPE/legal_template_12.json "version" · pm:request-2026-11-26-templates.md "makes the next version (v1, v2…) from the draft and puts it in use." |

## 3. States
The status is stored in `status`. A Published template may also have unpublished changes waiting in
its draft; that is worked out, not a state (legal-template.c.has-unpublished-changes).

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| legal-template.s.draft | Draft | being written: never published, or brought back from the archive. Not offered in Intake or Use Template; the wording can change | `status = draft` | legal-template.start-describing, legal-template.upload-build-and-reply, legal-template.extract-build-and-reply and legal-template.clone (a new template is a Draft at v1); legal-template.restore, from Archived | legal-template-version.publish, to Published; legal-template.archive, to Archived; legal-template.delete | no | pm:request-2026-11-26-templates.md "It always comes back as a **Draft**." |
| legal-template.s.published | Published | its last published version is what new documents are drafted from, in Intake and Use Template. Changes made after publishing wait in the draft until the next Publish | `status = published` | legal-template-version.publish, from Draft, and again from Published to make the next version | legal-template.archive, to Archived; legal-template.delete. Never back to Draft by itself: there is no Unpublish (legal-template.r.there-is-no-unpublish) | no | pm:request-2026-11-26-templates.md "makes the next version (v1, v2…) from the draft and puts it in use." |
| legal-template.s.archived | Archived | kept for the record and offered to no one. Read only: its wording, fields and details do not change; its versions, comments and activity are kept | `status = archived` | legal-template.archive, from Draft or from Published | legal-template.restore, to Draft; legal-template.delete | no | pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity." |
| legal-template.s.live | Live (removed) | removed under dec.2026-11-26.owner-or-legal-admin-publishes; Published replaces it. It meant the `live` column was true | `live = true` | nothing: removed, and nothing in the app ever set it | nothing: removed | no | be:entities/ENTITY_TYPE/legal_template_12.json "live" |
| legal-template.s.not-live | Not live (removed) | removed under dec.2026-11-26.owner-or-legal-admin-publishes; Draft and Archived replace it. It meant the `live` column was false or empty | `live = false`, or empty | nothing: removed | nothing: removed | no | be:entities/ENTITY_TYPE/legal_template_12.json "live" |

## 4. Part-way states
None since 2026-12-03: templates have no Open in Word (dec.2026-12-03.templates-have-no-open-in-word), so
nobody is part way through a Word session of a template. The one state it had is kept below as removed.

| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| legal-template.s.open-in-word | Has the template open in Word (removed) | `editorFile.openedBy` names the person | nothing: removed under dec.2026-12-03.templates-have-no-open-in-word; nobody opens a template in Word. Before: legal-template.open-in-editor (the owner, a Legal Admin or an Editor, in Word as Word opens it: dec.2026-11-27.word-is-trusted-as-it-is) | nothing: removed. Before: the Word session closes or goes idle, and legal-template.reclaim-into-the-draft brings its changes into the draft, a change Word tracked as a waiting suggestion | pm:request-2026-11-26-templates.md "while it is open in Word the page in Clavia follows the changes; when the Word session closes, its changes come back into the" |

## 5. Part-way things that reach it
None: no other thing holds people part way through something that a template's actions reach. A
waiting suggestion is a state of the suggestion (legal-template-suggestion.s.waiting), reached through
legal-template-suggestion.l.template, and each template action that touches it says so in its ripple table.

## 6. Links it stores
A field's key, a paragraph's id and the placeholder style are handles inside this row, not links. The
contract type is one of eight fixed values, not a record.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| legal-template.l.owner | n/a: a platform user of the tenant, which is not a record of this app and has no page | `owner` | one | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; the id stays, and Legal Admins still do everything an owner may | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | clear legal-template.clone.r.the-copy-is-a-draft-v1-owned-by-the-cloner | pm:request-2026-11-26-templates.md "Owner: the person who started the flow." |
| legal-template.l.shared-with | n/a: a platform user of the tenant, which is not a record of this app and has no page | its conversation's chat share, the one list; the template row keeps nothing (dec.2026-11-29.the-template-share-list-is-the-chat-share) | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one; a user who is gone cannot sign in, so sees nothing | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | clear legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | pm:request-2026-11-26-templates.md "Removing someone takes their access away at once." |
| legal-template.l.conversation | chat-thread | `chatId` | one | nothing | id only | clear legal-template.r.a-deleted-conversation-clears-the-link | n/a: a conversation has no archive and no archived state | n/a: conversations are never merged | clear legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | pm:request-2026-11-26-templates.md "becomes that template's conversation" |
| legal-template.l.editor-session-users | n/a: a platform user of the tenant, which is not a record of this app and has no page | `editorFile.openedBy` (removed under dec.2026-12-03.templates-have-no-open-in-word, with legal-template.f.editor-file) | many | nothing | id only | n/a: the platform's users are not this app's records and no action in this book deletes one | n/a: the platform's users have no archive this book can see | n/a: the platform's users are never merged by this app | clear legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing | pm:request-2026-10-31-sharepoint.md "templates need to be stored in SharePoint, and objects, and then used to open them in Word and draft" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Archive a template, with Undo](../../answers/legal-template-archive.md), [Clone a template into a new draft](../../answers/legal-template-clone.md), [Add a template to the library](../../answers/legal-template-create.md), [Delete a template, after a dialog, with Undo](../../answers/legal-template-delete.md), [Describe a template and let Clavia draft it](../../answers/legal-template-describe.md), [Ask the questions a described template needs](../../answers/legal-template-describe-ask-the-questions.md), [Choose what a described template is based on, and draft it](../../answers/legal-template-describe-base-and-draft.md), [Name a described template, and use the files attached to it](../../answers/legal-template-describe-name-and-use-files.md), [Read a Describe ask: its kind, its language and its files](../../answers/legal-template-describe-read-the-ask.md), [Run Describe's six steps, and work out its case](../../answers/legal-template-describe-run-the-steps.md), [Use Describe's question sets, and what their answers set](../../answers/legal-template-describe-use-the-question-sets.md), [Download a template as a .docx](../../answers/legal-template-download.md), [Download the filled document from Use Template](../../answers/legal-template-download-filled.md), [Change a template by asking Clavia in its conversation](../../answers/legal-template-edit-with-chat.md), [Answer the other asks in a template's conversation](../../answers/legal-template-edit-with-chat-answer-other-asks.md), [Change a template's wording, fields or name by asking Clavia](../../answers/legal-template-edit-with-chat-change-wording-and-fields.md), [Land Clavia's change in the template beside the chat](../../answers/legal-template-edit-with-chat-land-the-change.md), [Extract a template from signed contracts](../../answers/legal-template-extract.md), [Build the extracted templates, and reply](../../answers/legal-template-extract-build-and-reply.md), [Check each signed contract before a template is built from it](../../answers/legal-template-extract-check-the-contracts.md), [Group the contracts, and ask which wording to keep](../../answers/legal-template-extract-group-and-ask.md), [Fill a template's fields with Clavia on Use Template](../../answers/legal-template-fill-with-clavia.md), [Create a draft document from a template](../../answers/legal-template-make-a-draft.md), [Open a template in Word](../../answers/legal-template-open-in-editor.md), [Bring a closed Word session's changes into the draft](../../answers/legal-template-reclaim-into-the-draft.md), [Restore an archived template as a draft](../../answers/legal-template-restore.md), [Restore an older version into the draft](../../answers/legal-template-restore-a-version.md), [Rework what a kept template says: its clauses, its law, its side or its form](../../answers/legal-template-rework-change-what-it-says.md), [Rework a kept template into variants, a companion, another country or another language](../../answers/legal-template-rework-make-variants-and-versions.md), [Rework a template in its conversation when the change is one of scope](../../answers/legal-template-rework-with-chat.md), [Change a template's type, jurisdiction or language in Details](../../answers/legal-template-set-detail.md), [Choose how a template's placeholders look](../../answers/legal-template-set-placeholder-style.md), [Share a template as Editor or Commenter](../../answers/legal-template-share.md), [Start describing a template, and get one Draft back](../../answers/legal-template-start-describing.md), [Send a change to a template in its conversation](../../answers/legal-template-start-editing-with-chat.md), [Start extracting a template from signed contracts](../../answers/legal-template-start-extracting.md), [Start a change of scope in a template's conversation](../../answers/legal-template-start-reworking-with-chat.md), [Start uploading existing templates, kept as they are](../../answers/legal-template-start-uploading.md), [Take a new version of a kept template, from an uploaded file, signed contracts or a described ask](../../answers/legal-template-take-a-new-version-from-a-file.md), [Type into a template's wording, or rename it](../../answers/legal-template-update.md), [Upload existing templates and keep them as they are](../../answers/legal-template-upload.md), [Build the uploaded templates, and reply](../../answers/legal-template-upload-build-and-reply.md), [Group uploaded files, name their templates, and follow the context note](../../answers/legal-template-upload-group-and-name.md), [Read each uploaded template file as the kind of file it is](../../answers/legal-template-upload-read-template-files.md), [Leave out, join or keep apart the uploaded files that are not one plain template](../../answers/legal-template-upload-sort-out-other-files.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| canvas.l.template | [canvas](../../part-1-chat/canvas/00-about.md) | id only | keep legal-template.r.a-deleted-templates-link-says-so | keep legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | n/a: templates are never merged; no template action folds two into one |
| legal-request.l.templates | [legal-request](../../part-4-requests/legal-request/00-about.md) | id only | keep legal-template.delete.r.a-deleted-template-is-offered-nowhere | keep legal-template.archive.r.an-archived-template-is-read-only-and-offered-nowhere | n/a: templates are never merged |
| legal-template-comment.l.template | [legal-template-comment](../legal-template-comment/00-about.md) | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged |
| legal-template-field.l.template | [legal-template-field](../legal-template-field/00-about.md) | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged |
| legal-template-suggestion.l.template | [legal-template-suggestion](../legal-template-suggestion/00-about.md) | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged |
| legal-template-version.l.template | [legal-template-version](../legal-template-version/00-about.md) | id only | cascade legal-template.delete.r.what-a-delete-takes | keep legal-template.archive.r.archive-keeps-versions-comments-and-activity | n/a: templates are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (legal-request). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| chat-thread.remove (Delete a conversation) | legal-template.l.conversation | clear | A deleted conversation clears the template's link to it | legal-template.r.a-deleted-conversation-clears-the-link | [open](../../answers/chat-thread-remove.md) |
| canvas.open-template (Open a template beside the conversation) | canvas.l.template | keep | nothing happens to the template: opening it in the canvas writes a handle into the browser's memory and changes no record. The template page inside the frame then reads it, and what it writes there is part-3's | canvas.open-template.r.a-template-opens-beside-the-conversation | [open](../../answers/canvas-open-template.md) |
| chat-thread.remove (Delete a conversation) | legal-template.l.conversation | clear | when the deleted chat is a template's conversation (or the conversation of several templates made in it), each template's link clears, the next Edit with Chat on it starts a new conversation as for a template with none (chat-thread.template-thread.r.a-template-with-no-conversation-gets-one), and its share list is kept on that new conversation. The chat's Delete in its title menu and in a History row's menu are the same delete | legal-template.r.a-deleted-conversation-clears-the-link | [open](../../answers/chat-thread-remove.md) |
| chat-thread.template-thread (Open the conversation a template is changed in) | legal-template.l.conversation | keep | the chat id the template keeps is read and left as it is; a template with none gets the new chat's id with the first message sent in it, once | chat-thread.template-thread.r.a-template-with-no-conversation-gets-one | [open](../../answers/chat-thread-template-thread.md) |
| legal-intake-settings.legal-intake-create-request (Submit a request) | legal-request.l.templates | keep | a template row is read for its key and whether it is offered, its live flag today and its Published status once Templates is built (legal-template.c.is-offered), and is never written; ticking it on a request changes nothing about the template itself, and the first draft made from it, from its last published version, is a document of its own; the request keeps the template's key in its templates, also when the template came as a paper on the gated path (legal-intake-settings.legal-intake-create-request.r.the-request-keeps-the-templates-its-papers-were-made-from) | n/a: the template row itself is not touched | [open](../../answers/legal-intake-settings-legal-intake-create-request.md) |
| legal-request.legal-intake-update-draft (Make and fill the assistant's draft request in a chat) | legal-request.l.templates | keep | no template row is written. Only Published templates are read, every one of them, each from its last published version: Clavia's pick is made only from them, and their blanks are listed for the person to fill. A template the draft names that is Archived or deleted before the submit is no longer available on the card (legal-request.r.a-picked-template-that-is-gone). Today the run reads the templates marked live, up to fifty, and a key the turn sends is stored as it comes, even one that names no template | legal-request.legal-intake-update-draft.r.submit-with-ai-picks-the-template-that-fits | [open](../../answers/legal-request-legal-intake-update-draft.md) |
| legal-request.raise-from-channel (Raise a request from a channel ask, and reply in the thread with its number and link) | legal-request.l.templates | keep | a template named in the thread, or the Published template that fits the ask by type, side, jurisdiction and language (legal-request.ask-for-missing-details.r.which-template), or the one the person named when several fit or none did (legal-request.ask-for-missing-details.r.no-template-or-several-match), is pointed at and never written, and its last published version becomes the first draft (dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way) | legal-request.raise-from-channel.r.what-the-request-holds | [open](../../answers/legal-request-raise-from-channel.md) |
| legal-request.raise-from-mail (Raise a request from a mail to legal's shared address once the sender confirms) | legal-request.l.templates | keep | on a mail ask on our template, the Published template that fits the ask by type, side, jurisdiction and language (legal-request.ask-for-missing-details.r.which-template), or the one the sender named when several fit or none did (legal-request.ask-for-missing-details.r.no-template-or-several-match), is pointed at and never written (dec.2026-11-27.a-typed-thread-picks-its-template-the-templates-books-way); its copy becomes the first draft (dec.2026-11-27.a-mail-ask-on-our-template-is-drafted-from-the-template-picked), and a self-serve NDA's template is read the same way (dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack) | legal-request.raise-from-mail.r.only-the-mails-files-become-documents | [open](../../answers/legal-request-raise-from-mail.md) |
| legal-request.submit-slack-form (Submit the Slack or Teams request form and raise the request from it) | legal-request.l.templates | keep | the chosen template is pointed at and never written; its last published version becomes the first draft | legal-request.submit-slack-form.r.a-chosen-template-becomes-the-first-draft | [open](../../answers/legal-request-submit-slack-form.md) |
| legal-template-comment.add (Start a comment thread on a template, on selected words or on the whole template) | legal-template-comment.l.template | keep | the template's wording, fields, details and Last updated stay as they were; only its Activity gains a line and its Comments count moves | legal-template-comment.add.r.writes-a-commented-line | [open](../../answers/legal-template-comment-add.md) |
| legal-template-comment.delete (Delete a comment thread on a template) | legal-template-comment.l.template | keep | the template's wording, fields, details and Last updated stay as they were; it has one thread fewer, its commented line stays with a deleted mark, and a line that a comment was deleted is added to its Activity | legal-template-comment.delete.r.the-commented-line-stays | [open](../../answers/legal-template-comment-delete.md) |
| legal-template-suggestion.accept (Accept a suggested change into the template's draft) | legal-template-suggestion.l.template | cascade | the template's draft takes the change, and its Last updated moves; nothing is published | legal-template-suggestion.accept.r.an-accepted-change-goes-into-the-draft | [open](../../answers/legal-template-suggestion-accept.md) |
| legal-template-suggestion.create (Keep a tracked change to a template as a suggested change) | legal-template-suggestion.l.template | keep | the template's draft, name, fields, details and Last updated stay as they were; the suggestion only points at it | legal-template-suggestion.create.r.a-suggestion-leaves-the-template-as-it-was | [open](../../answers/legal-template-suggestion-create.md) |
| legal-template-suggestion.reject (Reject a suggested change) | legal-template-suggestion.l.template | keep | the template's draft, name, fields, details and Last updated stay as they were; only its Activity gains a line | legal-template-suggestion.reject.r.a-rejected-change-leaves-the-draft-as-it-was | [open](../../answers/legal-template-suggestion-reject.md) |
| legal-template-version.publish (Publish a template, putting its latest version in use) | legal-request.l.templates | old-for-started | a request whose document was already drafted from the earlier version keeps that document; a draft made after the publish comes from version N | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | [open](../../answers/legal-template-version-publish.md) |
| legal-template-version.publish (Publish a template, putting its latest version in use) | legal-template-suggestion.l.template | keep | a suggestion still waiting stays waiting, marked as before, and is not in the version | legal-template-version.publish.r.only-accepted-wording-is-published | [open](../../answers/legal-template-version-publish.md) |
| legal-template-version.publish (Publish a template, putting its latest version in use) | legal-template-version.l.template | keep | version N is put in use, made now or saved by Clavia before; every earlier version is kept unchanged and still opens read only | legal-template-version.publish.r.publish-makes-the-next-version-and-puts-it-in-use | [open](../../answers/legal-template-version-publish.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-counterparty | clear | a wait on the other side is cleared when the status leaves Waiting, and a second line says the other side is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-legal | clear | a wait on legal is cleared when the status leaves Waiting, and a second line says legal is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-requester | clear | the person who asked is put into the wait when the status becomes Waiting from another status, and taken out of it when the status leaves Waiting, with a second line saying so | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-intake-settings.set-template-edit-mode (Choose in Settings › Templates whether templates are edited in Word or in Clavia) | legal-template.s.open-in-word | keep | someone in Word when the mode switches to Clavia keeps working until Word closes, and their changes come back into the draft | legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched | [open](../../answers/legal-intake-settings-set-template-edit-mode.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the archived kind on Template activity events (`kind.legal-template-activity.archived`) | legal-template.archive | [open](../../answers/legal-template-archive.md) |
| the Data Processing Agreement kind on Repository document types (`kind.legal-repository-type.dpa`) | legal-template.clone | [open](../../answers/legal-template-clone.md) |
| the Master Services Agreement kind on Repository document types (`kind.legal-repository-type.msa`) | legal-template.clone | [open](../../answers/legal-template-clone.md) |
| the Mutual Non-Disclosure Agreement kind on Repository document types (`kind.legal-repository-type.mutual-nda`) | legal-template.clone | [open](../../answers/legal-template-clone.md) |
| the Notice of Non-renewal kind on Repository document types (`kind.legal-repository-type.notice-of-non-renewal`) | legal-template.clone | [open](../../answers/legal-template-clone.md) |
| the One-way Non-Disclosure Agreement kind on Repository document types (`kind.legal-repository-type.one-way-nda`) | legal-template.clone | [open](../../answers/legal-template-clone.md) |
| the Order Form kind on Repository document types (`kind.legal-repository-type.order-form`) | legal-template.clone | [open](../../answers/legal-template-clone.md) |
| the Statement of Work kind on Repository document types (`kind.legal-repository-type.sow`) | legal-template.clone | [open](../../answers/legal-template-clone.md) |
| the cloned this from <name> (on the copy, naming the original) kind on Template activity events (`kind.legal-template-activity.cloned`) | legal-template.clone | [open](../../answers/legal-template-clone.md) |
| the action Choose what a described template is based on, and draft it (`legal-template.describe-base-and-draft`) | legal-template.describe-ask-the-questions | [open](../../answers/legal-template-describe-ask-the-questions.md) |
| the action Read a Describe ask: its kind, its language and its files (`legal-template.describe-read-the-ask`) | legal-template.describe-base-and-draft | [open](../../answers/legal-template-describe-base-and-draft.md) |
| the action Use Describe's question sets, and what their answers set (`legal-template.describe-use-the-question-sets`) | legal-template.describe-name-and-use-files | [open](../../answers/legal-template-describe-name-and-use-files.md) |
| the action Run Describe's six steps, and work out its case (`legal-template.describe-run-the-steps`) | legal-template.describe-read-the-ask | [open](../../answers/legal-template-describe-read-the-ask.md) |
| the action Start describing a template, and get one Draft back (`legal-template.start-describing`) | legal-template.describe-run-the-steps | [open](../../answers/legal-template-describe-run-the-steps.md) |
| the action Ask the questions a described template needs (`legal-template.describe-ask-the-questions`) | legal-template.describe-use-the-question-sets | [open](../../answers/legal-template-describe-use-the-question-sets.md) |
| the action Send a change to a template in its conversation (`legal-template.start-editing-with-chat`) | legal-template.edit-with-chat-answer-other-asks | [open](../../answers/legal-template-edit-with-chat-answer-other-asks.md) |
| the action Send a change to a template in its conversation (`legal-template.start-editing-with-chat`) | legal-template.edit-with-chat-change-wording-and-fields | [open](../../answers/legal-template-edit-with-chat-change-wording-and-fields.md) |
| the Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) kind on Template activity events (`kind.legal-template-activity.clavia-saved-a-version`) | legal-template.edit-with-chat-land-the-change | [open](../../answers/legal-template-edit-with-chat-land-the-change.md) |
| the action Send a change to a template in its conversation (`legal-template.start-editing-with-chat`) | legal-template.edit-with-chat-land-the-change | [open](../../answers/legal-template-edit-with-chat-land-the-change.md) |
| the Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) kind on Template activity events (`kind.legal-template-activity.clavia-saved-a-version`) | legal-template.extract-build-and-reply | [open](../../answers/legal-template-extract-build-and-reply.md) |
| the created the template (described, uploaded <file>, or built from N signed contracts) kind on Template activity events (`kind.legal-template-activity.created`) | legal-template.extract-build-and-reply | [open](../../answers/legal-template-extract-build-and-reply.md) |
| the action Group the contracts, and ask which wording to keep (`legal-template.extract-group-and-ask`) | legal-template.extract-build-and-reply | [open](../../answers/legal-template-extract-build-and-reply.md) |
| the action Start extracting a template from signed contracts (`legal-template.start-extracting`) | legal-template.extract-check-the-contracts | [open](../../answers/legal-template-extract-check-the-contracts.md) |
| the action Check each signed contract before a template is built from it (`legal-template.extract-check-the-contracts`) | legal-template.extract-group-and-ask | [open](../../answers/legal-template-extract-group-and-ask.md) |
| the made a draft for <counterparty> (removed on 2026-11-28, dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out) kind on Template activity events (`kind.legal-template-activity.draft-made`) | legal-template.make-a-draft | [open](../../answers/legal-template-make-a-draft.md) |
| the opened in Word kind on Template activity events (`kind.legal-template-activity.opened-in-word`) | legal-template.open-in-editor | [open](../../answers/legal-template-open-in-editor.md) |
| the SharePoint Word kind on Legal template editor kinds (`kind.legal-template-editor.sharepoint`) | legal-template.open-in-editor | [open](../../answers/legal-template-open-in-editor.md) |
| the Edit in Word kind on Where templates are edited (`kind.template-edit-mode.word`) | legal-template.open-in-editor | [open](../../answers/legal-template-open-in-editor.md) |
| the SharePoint Word kind on Legal template editor kinds (`kind.legal-template-editor.sharepoint`) | legal-template.reclaim-into-the-draft | [open](../../answers/legal-template-reclaim-into-the-draft.md) |
| the restored (back as a Draft) kind on Template activity events (`kind.legal-template-activity.restored`) | legal-template.restore | [open](../../answers/legal-template-restore.md) |
| the restored vN into the draft kind on Template activity events (`kind.legal-template-activity.version-restored`) | legal-template.restore-a-version | [open](../../answers/legal-template-restore-a-version.md) |
| the action Start a change of scope in a template's conversation (`legal-template.start-reworking-with-chat`) | legal-template.rework-change-what-it-says | [open](../../answers/legal-template-rework-change-what-it-says.md) |
| the action Start a change of scope in a template's conversation (`legal-template.start-reworking-with-chat`) | legal-template.rework-make-variants-and-versions | [open](../../answers/legal-template-rework-make-variants-and-versions.md) |
| the action Change a template by asking Clavia in its conversation (`legal-template.edit-with-chat`) | legal-template.rework-with-chat | [open](../../answers/legal-template-rework-with-chat.md) |
| the Data Processing Agreement kind on Repository document types (`kind.legal-repository-type.dpa`) | legal-template.set-detail | [open](../../answers/legal-template-set-detail.md) |
| the Master Services Agreement kind on Repository document types (`kind.legal-repository-type.msa`) | legal-template.set-detail | [open](../../answers/legal-template-set-detail.md) |
| the Mutual Non-Disclosure Agreement kind on Repository document types (`kind.legal-repository-type.mutual-nda`) | legal-template.set-detail | [open](../../answers/legal-template-set-detail.md) |
| the Notice of Non-renewal kind on Repository document types (`kind.legal-repository-type.notice-of-non-renewal`) | legal-template.set-detail | [open](../../answers/legal-template-set-detail.md) |
| the One-way Non-Disclosure Agreement kind on Repository document types (`kind.legal-repository-type.one-way-nda`) | legal-template.set-detail | [open](../../answers/legal-template-set-detail.md) |
| the Order Form kind on Repository document types (`kind.legal-repository-type.order-form`) | legal-template.set-detail | [open](../../answers/legal-template-set-detail.md) |
| the Other kind on Repository document types (`kind.legal-repository-type.other`) | legal-template.set-detail | [open](../../answers/legal-template-set-detail.md) |
| the Statement of Work kind on Repository document types (`kind.legal-repository-type.sow`) | legal-template.set-detail | [open](../../answers/legal-template-set-detail.md) |
| the changed <detail> to <value> (Type, Jurisdiction or Language) kind on Template activity events (`kind.legal-template-activity.detail-changed`) | legal-template.set-detail | [open](../../answers/legal-template-set-detail.md) |
| the action Send a change to a template in its conversation (`legal-template.start-editing-with-chat`) | legal-template.set-detail | [open](../../answers/legal-template-set-detail.md) |
| the changed placeholders to <style> kind on Template activity events (`kind.legal-template-activity.placeholder-style-changed`) | legal-template.set-placeholder-style | [open](../../answers/legal-template-set-placeholder-style.md) |
| the Curly braces: {Counterparty} kind on Template placeholder styles (`kind.legal-template-placeholder-style.curly`) | legal-template.set-placeholder-style | [open](../../answers/legal-template-set-placeholder-style.md) |
| the Double braces: {{Counterparty}} kind on Template placeholder styles (`kind.legal-template-placeholder-style.double`) | legal-template.set-placeholder-style | [open](../../answers/legal-template-set-placeholder-style.md) |
| the Merge fields: «Counterparty» kind on Template placeholder styles (`kind.legal-template-placeholder-style.merge`) | legal-template.set-placeholder-style | [open](../../answers/legal-template-set-placeholder-style.md) |
| the Parentheses: (Counterparty) kind on Template placeholder styles (`kind.legal-template-placeholder-style.parentheses`) | legal-template.set-placeholder-style | [open](../../answers/legal-template-set-placeholder-style.md) |
| the Square brackets (default): [Counterparty] kind on Template placeholder styles (`kind.legal-template-placeholder-style.square`) | legal-template.set-placeholder-style | [open](../../answers/legal-template-set-placeholder-style.md) |
| the action Send a change to a template in its conversation (`legal-template.start-editing-with-chat`) | legal-template.set-placeholder-style | [open](../../answers/legal-template-set-placeholder-style.md) |
| the build a template from precedents, or from a redline, replacing deal detail with placeholders — the document editor kind on The jobs Chat does, and the surface each one ends in (`kind.chat-job.template-from-precedents`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) kind on Template activity events (`kind.legal-template-activity.clavia-saved-a-version`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the created the template (described, uploaded <file>, or built from N signed contracts) kind on Template activity events (`kind.legal-template-activity.created`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Basis — "You already have Mutual NDA v4. What should I base the new one on?" kind on Every card a template flow asks with (`kind.template-card.basis`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Blanks card — which words become blanks kind on Every card a template flow asks with (`kind.template-card.blanks`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Clause numbering — "How should clauses be numbered?" kind on Every card a template flow asks with (`kind.template-card.clause-numbering`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Is that what you mean? — "<one or two sentences on what Clavia thinks it is>. Is that what you mean?" kind on Every card a template flow asks with (`kind.template-card.is-that-what-you-mean`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Jurisdiction — "<file> doesn't say which law governs it. Which jurisdiction is it for?" kind on Every card a template flow asks with (`kind.template-card.jurisdiction`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Kind — "What kind of document should it be?" kind on Every card a template flow asks with (`kind.template-card.kind`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Language — "Which language should <name> be in?" kind on Every card a template flow asks with (`kind.template-card.language`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Market samples not read — "I couldn't read market samples (<reason>). Draft from standard drafting anyway, or wait?" kind on Every card a template flow asks with (`kind.template-card.market-samples-not-read`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the New or version — "You already keep <name>. Make a new template, or a new version of <name>?" kind on Every card a template flow asks with (`kind.template-card.new-or-version`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Nothing reliable found — "I couldn't find reliable examples of a <type>, so I won't guess what it should contain. How should I go on?" kind on Every card a template flow asks with (`kind.template-card.nothing-reliable-found`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Our side — "Which side are we?" / "Who shares confidential information?" / "Who will you use it with?" kind on Every card a template flow asks with (`kind.template-card.our-side`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Permission — "You can't edit <name>. Ask <owner> to add you as an Editor, or make this a new template instead." kind on Every card a template flow asks with (`kind.template-card.permission`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Positions chosen by Clavia — for example governing law, liability cap, renewal, confidentiality period kind on Every card a template flow asks with (`kind.template-card.positions`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Schedules — "<file> has schedules (Pricing, Service levels). Keep them in the template?" kind on Every card a template flow asks with (`kind.template-card.schedules`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Stance — "How balanced should it be?" kind on Every card a template flow asks with (`kind.template-card.stance`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Where should I look? — "Where should I look before drafting?" kind on Every card a template flow asks with (`kind.template-card.where-to-look`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Which file to follow — "These files differ. Which should I follow?" kind on Every card a template flow asks with (`kind.template-card.which-file`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Which language wins — "Which language wins if the two differ?" kind on Every card a template flow asks with (`kind.template-card.which-language-wins`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 16. Another jurisdiction kind on The cases Clavia works out before it drafts a template (`kind.template-case.another-jurisdiction`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Edge: Something Clavia can't hold (a format, a language, a structure) kind on The cases Clavia works out before it drafts a template (`kind.template-case.cannot-hold`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 9. Change clauses or positions kind on The cases Clavia works out before it drafts a template (`kind.template-case.change-clauses`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 11. A change in the law kind on The cases Clavia works out before it drafts a template (`kind.template-case.change-in-the-law`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 15. Add a companion document kind on The cases Clavia works out before it drafts a template (`kind.template-case.companion-document`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Edge: Confidential details in signed contracts kind on The cases Clavia works out before it drafts a template (`kind.template-case.confidential-details`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 10. Health check of an old template kind on The cases Clavia works out before it drafts a template (`kind.template-case.health-check`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 1. A known type we don't have (Describe) kind on The cases Clavia works out before it drafts a template (`kind.template-case.known-type-we-dont-have`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Edge: A request that assumes a law Clavia can't find kind on The cases Clavia works out before it drafts a template (`kind.template-case.law-not-found`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Edge: A clause likely to be unenforceable or unlawful in that jurisdiction kind on The cases Clavia works out before it drafts a template (`kind.template-case.likely-unenforceable`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 3. A new business line, product or market (Describe) kind on The cases Clavia works out before it drafts a template (`kind.template-case.new-business-line`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Edge: It isn't a template kind on The cases Clavia works out before it drafts a template (`kind.template-case.not-a-template`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Edge: An official form that may not be edited (EU data transfer clauses) kind on The cases Clavia works out before it drafts a template (`kind.template-case.official-form`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Edge: A template like it already exists kind on The cases Clavia works out before it drafts a template (`kind.template-case.one-like-it-exists`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 8. The other side's form, turned into ours (Describe with the form attached) kind on The cases Clavia works out before it drafts a template (`kind.template-case.other-sides-form`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 17. Plain-English rewrite kind on The cases Clavia works out before it drafts a template (`kind.template-case.plain-english`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 7. A template or precedent plus changes (Describe with a file, or Edit with Chat) kind on The cases Clavia works out before it drafts a template (`kind.template-case.precedent-plus-changes`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 13. Short form from long form, or the reverse kind on The cases Clavia works out before it drafts a template (`kind.template-case.short-or-long-form`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 12. Our side flipped kind on The cases Clavia works out before it drafts a template (`kind.template-case.side-flipped`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Edge: Wording that may be someone else's (a customer's form, a licensed form) kind on The cases Clavia works out before it drafts a template (`kind.template-case.someone-elses-wording`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Edge: The sources disagree kind on The cases Clavia works out before it drafts a template (`kind.template-case.sources-disagree`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 14. Split into variants kind on The cases Clavia works out before it drafts a template (`kind.template-case.split-into-variants`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 18. Translation or a bilingual version kind on The cases Clavia works out before it drafts a template (`kind.template-case.translation`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 2. An unfamiliar or new type (Describe) kind on The cases Clavia works out before it drafts a template (`kind.template-case.unfamiliar-type`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 3. Deal values kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.deal-values`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 2. Drafting kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.drafting`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 4. Fields kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.fields`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 5. Jurisdiction kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.jurisdiction`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 6. Language kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.language`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 1. Plan and decisions kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.plan-and-decisions`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 7. Sources kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.sources`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 6. Balance — Always; a named default (balanced) allowed kind on The points Clavia settles before drafting any template (`kind.template-point.balance`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 10. Blanks — Always (the blanks card when a document is the start) kind on The points Clavia settles before drafting any template (`kind.template-point.blanks`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 8. Commercial positions — When relevant; often fields kind on The points Clavia settles before drafting any template (`kind.template-point.commercial-positions`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 4. Law, courts and language — Always for law and language; courts may use a named default kind on The points Clavia settles before drafting any template (`kind.template-point.law-courts-and-language`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 3. Our side — Always kind on The points Clavia settles before drafting any template (`kind.template-point.our-side`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 1. Purpose and use — Always kind on The points Clavia settles before drafting any template (`kind.template-point.purpose-and-use`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 13. Relation to templates we keep — Always when one is involved kind on The points Clavia settles before drafting any template (`kind.template-point.relation-to-our-templates`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 7. Risk positions — Always when the document allocates risk; from our templates where they exist, else asked kind on The points Clavia settles before drafting any template (`kind.template-point.risk-positions`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 11. Rules that apply by law — When relevant; never assumed not to apply kind on The points Clavia settles before drafting any template (`kind.template-point.rules-by-law`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 9. Structure — Always, lightly; a named default allowed. Always one full agreement kind on The points Clavia settles before drafting any template (`kind.template-point.structure`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 12. Style — A named default allowed: the company's own templates kind on The points Clavia settles before drafting any template (`kind.template-point.style`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 2. Document type and scope — Always kind on The points Clavia settles before drafting any template (`kind.template-point.type-and-scope`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 5. Where to look — Always (the Where should I look? question) kind on The points Clavia settles before drafting any template (`kind.template-point.where-to-look`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 6. Clavia's own drafting kind on Where Clavia's knowledge comes from, in order (`kind.template-source.clavias-drafting`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 2. The company's published templates, of this type and of others; a draft is never read (conv.template-drafting.r.only-published-templates-are-read) kind on Where Clavia's knowledge comes from, in order (`kind.template-source.company-templates`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 5. Market-standard samples kind on Where Clavia's knowledge comes from, in order (`kind.template-source.market-samples`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 1. The person's words and files in this chat kind on Where Clavia's knowledge comes from, in order (`kind.template-source.persons-words`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 3. The company's signed contracts in the Repository the person can open kind on Where Clavia's knowledge comes from, in order (`kind.template-source.signed-contracts`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 4. The law of the jurisdiction kind on Where Clavia's knowledge comes from, in order (`kind.template-source.the-law`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 6. Check kind on The six steps a template flow runs (`kind.template-step.check`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 4. Decide kind on The six steps a template flow runs (`kind.template-step.decide`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 5. Draft kind on The six steps a template flow runs (`kind.template-step.draft`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 3. Plan kind on The six steps a template flow runs (`kind.template-step.plan`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 2. Research kind on The six steps a template flow runs (`kind.template-step.research`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the 1. Understand kind on The six steps a template flow runs (`kind.template-step.understand`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the A. The deal's own values — ticked kind on The three groups a value falls in, for what becomes a field (`kind.template-value-group.deal-values`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the C. Standard legal wording — never offered kind on The three groups a value falls in, for what becomes a field (`kind.template-value-group.legal-wording`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the B. Positions that usually stay the same but sometimes change — unticked kind on The three groups a value falls in, for what becomes a field (`kind.template-value-group.positions`) | legal-template.start-describing | [open](../../answers/legal-template-start-describing.md) |
| the Is that what you mean? — "<one or two sentences on what Clavia thinks it is>. Is that what you mean?" kind on Every card a template flow asks with (`kind.template-card.is-that-what-you-mean`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the Replace a field — "What should stand where [<field>] was?" kind on Every card a template flow asks with (`kind.template-card.replace-a-field`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the Translate, or only the label — "The wording is in English. Translate it into German, make it bilingual, or only change the label?" kind on Every card a template flow asks with (`kind.template-card.translate-or-only-the-label`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the Which part — "Which section do you mean?" kind on Every card a template flow asks with (`kind.template-card.which-part`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the Whose words stay — "<Name> changed <section> since. Which should stay?" kind on Every card a template flow asks with (`kind.template-card.whose-words`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the Edge: Something Clavia can't hold (a format, a language, a structure) kind on The cases Clavia works out before it drafts a template (`kind.template-case.cannot-hold`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the Edge: Confidential details in signed contracts kind on The cases Clavia works out before it drafts a template (`kind.template-case.confidential-details`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the Edge: A request that assumes a law Clavia can't find kind on The cases Clavia works out before it drafts a template (`kind.template-case.law-not-found`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the Edge: A clause likely to be unenforceable or unlawful in that jurisdiction kind on The cases Clavia works out before it drafts a template (`kind.template-case.likely-unenforceable`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the Edge: An official form that may not be edited (EU data transfer clauses) kind on The cases Clavia works out before it drafts a template (`kind.template-case.official-form`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the Edge: Wording that may be someone else's (a customer's form, a licensed form) kind on The cases Clavia works out before it drafts a template (`kind.template-case.someone-elses-wording`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the Edge: The sources disagree kind on The cases Clavia works out before it drafts a template (`kind.template-case.sources-disagree`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 3. Deal values kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.deal-values`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 2. Drafting kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.drafting`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 4. Fields kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.fields`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 5. Jurisdiction kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.jurisdiction`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 6. Language kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.language`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 1. Plan and decisions kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.plan-and-decisions`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 7. Sources kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.sources`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 6. Clavia's own drafting kind on Where Clavia's knowledge comes from, in order (`kind.template-source.clavias-drafting`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 2. The company's published templates, of this type and of others; a draft is never read (conv.template-drafting.r.only-published-templates-are-read) kind on Where Clavia's knowledge comes from, in order (`kind.template-source.company-templates`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 5. Market-standard samples kind on Where Clavia's knowledge comes from, in order (`kind.template-source.market-samples`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 1. The person's words and files in this chat kind on Where Clavia's knowledge comes from, in order (`kind.template-source.persons-words`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 4. The law of the jurisdiction kind on Where Clavia's knowledge comes from, in order (`kind.template-source.the-law`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 6. Check kind on The six steps a template flow runs (`kind.template-step.check`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 5. Draft kind on The six steps a template flow runs (`kind.template-step.draft`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 1. Understand kind on The six steps a template flow runs (`kind.template-step.understand`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 2. Add a missing clause kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.add-a-missing-clause`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 5. Add a missing field kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.add-a-missing-field`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 1. Fix a drafting mistake kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.fix-a-drafting-mistake`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 4. Improve a weak clause kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.improve-a-weak-clause`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 8. Simplify wording kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.simplify-wording`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 7. Tidy fields kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.tidy-fields`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 6. Turn written text into a field kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.turn-text-into-a-field`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the 3. Update for a change in the law kind on The eight kinds of suggestion under a template reply (`kind.template-suggestion.update-for-the-law`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the A. The deal's own values — ticked kind on The three groups a value falls in, for what becomes a field (`kind.template-value-group.deal-values`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the C. Standard legal wording — never offered kind on The three groups a value falls in, for what becomes a field (`kind.template-value-group.legal-wording`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the B. Positions that usually stay the same but sometimes change — unticked kind on The three groups a value falls in, for what becomes a field (`kind.template-value-group.positions`) | legal-template.start-editing-with-chat | [open](../../answers/legal-template-start-editing-with-chat.md) |
| the build a template from precedents, or from a redline, replacing deal detail with placeholders — the document editor kind on The jobs Chat does, and the surface each one ends in (`kind.chat-job.template-from-precedents`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Blanks card — which words become blanks kind on Every card a template flow asks with (`kind.template-card.blanks`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Clause numbering — "How should clauses be numbered?" kind on Every card a template flow asks with (`kind.template-card.clause-numbering`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Doesn't fit — "<file> reads like a <what it is>, not a <type>. Leave it out, or use it anyway?" kind on Every card a template flow asks with (`kind.template-card.does-not-fit`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Grouping — which files make which templates, and the files left out with the reason kind on Every card a template flow asks with (`kind.template-card.grouping`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Is that what you mean? — "<one or two sentences on what Clavia thinks it is>. Is that what you mean?" kind on Every card a template flow asks with (`kind.template-card.is-that-what-you-mean`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Jurisdiction — "<file> doesn't say which law governs it. Which jurisdiction is it for?" kind on Every card a template flow asks with (`kind.template-card.jurisdiction`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Language — "Which language should <name> be in?" kind on Every card a template flow asks with (`kind.template-card.language`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Market samples not read — "I couldn't read market samples (<reason>). Draft from standard drafting anyway, or wait?" kind on Every card a template flow asks with (`kind.template-card.market-samples-not-read`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the New or version — "You already keep <name>. Make a new template, or a new version of <name>?" kind on Every card a template flow asks with (`kind.template-card.new-or-version`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Permission — "You can't edit <name>. Ask <owner> to add you as an Editor, or make this a new template instead." kind on Every card a template flow asks with (`kind.template-card.permission`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Schedules — "<file> has schedules (Pricing, Service levels). Keep them in the template?" kind on Every card a template flow asks with (`kind.template-card.schedules`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Where should I look? — "Where should I look before drafting?" kind on Every card a template flow asks with (`kind.template-card.where-to-look`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Which language wins — "Which language wins if the two differ?" kind on Every card a template flow asks with (`kind.template-card.which-language-wins`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Which wording wins — "Where the signed versions differ, which wording should <template> keep?"; in Upload, where grouped files differ (legal-template.upload-group-and-name.r.the-wording-question-in-upload) kind on Every card a template flow asks with (`kind.template-card.which-wording`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Edge: Something Clavia can't hold (a format, a language, a structure) kind on The cases Clavia works out before it drafts a template (`kind.template-case.cannot-hold`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Edge: Confidential details in signed contracts kind on The cases Clavia works out before it drafts a template (`kind.template-case.confidential-details`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Edge: A clause likely to be unenforceable or unlawful in that jurisdiction kind on The cases Clavia works out before it drafts a template (`kind.template-case.likely-unenforceable`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 6. Many signed contracts (Extract) kind on The cases Clavia works out before it drafts a template (`kind.template-case.many-signed-contracts`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Edge: An official form that may not be edited (EU data transfer clauses) kind on The cases Clavia works out before it drafts a template (`kind.template-case.official-form`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Edge: A template like it already exists kind on The cases Clavia works out before it drafts a template (`kind.template-case.one-like-it-exists`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 5. One signed contract (Extract) kind on The cases Clavia works out before it drafts a template (`kind.template-case.one-signed-contract`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Edge: Wording that may be someone else's (a customer's form, a licensed form) kind on The cases Clavia works out before it drafts a template (`kind.template-case.someone-elses-wording`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Edge: The sources disagree kind on The cases Clavia works out before it drafts a template (`kind.template-case.sources-disagree`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 3. Deal values kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.deal-values`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 2. Drafting kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.drafting`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 4. Fields kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.fields`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 5. Jurisdiction kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.jurisdiction`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 6. Language kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.language`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 1. Plan and decisions kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.plan-and-decisions`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 7. Sources kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.sources`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 6. Balance — Always; a named default (balanced) allowed kind on The points Clavia settles before drafting any template (`kind.template-point.balance`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 10. Blanks — Always (the blanks card when a document is the start) kind on The points Clavia settles before drafting any template (`kind.template-point.blanks`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 8. Commercial positions — When relevant; often fields kind on The points Clavia settles before drafting any template (`kind.template-point.commercial-positions`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 4. Law, courts and language — Always for law and language; courts may use a named default kind on The points Clavia settles before drafting any template (`kind.template-point.law-courts-and-language`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 3. Our side — Always kind on The points Clavia settles before drafting any template (`kind.template-point.our-side`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 1. Purpose and use — Always kind on The points Clavia settles before drafting any template (`kind.template-point.purpose-and-use`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 13. Relation to templates we keep — Always when one is involved kind on The points Clavia settles before drafting any template (`kind.template-point.relation-to-our-templates`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 7. Risk positions — Always when the document allocates risk; from our templates where they exist, else asked kind on The points Clavia settles before drafting any template (`kind.template-point.risk-positions`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 11. Rules that apply by law — When relevant; never assumed not to apply kind on The points Clavia settles before drafting any template (`kind.template-point.rules-by-law`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 9. Structure — Always, lightly; a named default allowed. Always one full agreement kind on The points Clavia settles before drafting any template (`kind.template-point.structure`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 12. Style — A named default allowed: the company's own templates kind on The points Clavia settles before drafting any template (`kind.template-point.style`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 2. Document type and scope — Always kind on The points Clavia settles before drafting any template (`kind.template-point.type-and-scope`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 5. Where to look — Always (the Where should I look? question) kind on The points Clavia settles before drafting any template (`kind.template-point.where-to-look`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 6. Clavia's own drafting kind on Where Clavia's knowledge comes from, in order (`kind.template-source.clavias-drafting`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 2. The company's published templates, of this type and of others; a draft is never read (conv.template-drafting.r.only-published-templates-are-read) kind on Where Clavia's knowledge comes from, in order (`kind.template-source.company-templates`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 5. Market-standard samples kind on Where Clavia's knowledge comes from, in order (`kind.template-source.market-samples`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 1. The person's words and files in this chat kind on Where Clavia's knowledge comes from, in order (`kind.template-source.persons-words`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 3. The company's signed contracts in the Repository the person can open kind on Where Clavia's knowledge comes from, in order (`kind.template-source.signed-contracts`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 4. The law of the jurisdiction kind on Where Clavia's knowledge comes from, in order (`kind.template-source.the-law`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 6. Check kind on The six steps a template flow runs (`kind.template-step.check`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 4. Decide kind on The six steps a template flow runs (`kind.template-step.decide`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 5. Draft kind on The six steps a template flow runs (`kind.template-step.draft`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 3. Plan kind on The six steps a template flow runs (`kind.template-step.plan`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 2. Research kind on The six steps a template flow runs (`kind.template-step.research`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the 1. Understand kind on The six steps a template flow runs (`kind.template-step.understand`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the A. The deal's own values — ticked kind on The three groups a value falls in, for what becomes a field (`kind.template-value-group.deal-values`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the C. Standard legal wording — never offered kind on The three groups a value falls in, for what becomes a field (`kind.template-value-group.legal-wording`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the B. Positions that usually stay the same but sometimes change — unticked kind on The three groups a value falls in, for what becomes a field (`kind.template-value-group.positions`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| Text recognition (program) (`actor.ocr`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| Signature check (program) (`actor.signature-check`) | legal-template.start-extracting | [open](../../answers/legal-template-start-extracting.md) |
| the Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) kind on Template activity events (`kind.legal-template-activity.clavia-saved-a-version`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Is that what you mean? — "<one or two sentences on what Clavia thinks it is>. Is that what you mean?" kind on Every card a template flow asks with (`kind.template-card.is-that-what-you-mean`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Market samples not read — "I couldn't read market samples (<reason>). Draft from standard drafting anyway, or wait?" kind on Every card a template flow asks with (`kind.template-card.market-samples-not-read`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the New or change, for another country — "Make a new template for Germany, or change this one?" kind on Every card a template flow asks with (`kind.template-card.new-or-change-for-a-country`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the New or change, for another language — "A new template in German, or change this one?" kind on Every card a template flow asks with (`kind.template-card.new-or-change-for-a-language`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Positions chosen by Clavia — for example governing law, liability cap, renewal, confidentiality period kind on Every card a template flow asks with (`kind.template-card.positions`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Where should I look? — "Where should I look before drafting?" kind on Every card a template flow asks with (`kind.template-card.where-to-look`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Which language wins — "Which language wins if the two differ?" kind on Every card a template flow asks with (`kind.template-card.which-language-wins`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 16. Another jurisdiction kind on The cases Clavia works out before it drafts a template (`kind.template-case.another-jurisdiction`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Edge: Something Clavia can't hold (a format, a language, a structure) kind on The cases Clavia works out before it drafts a template (`kind.template-case.cannot-hold`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 9. Change clauses or positions kind on The cases Clavia works out before it drafts a template (`kind.template-case.change-clauses`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 11. A change in the law kind on The cases Clavia works out before it drafts a template (`kind.template-case.change-in-the-law`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 15. Add a companion document kind on The cases Clavia works out before it drafts a template (`kind.template-case.companion-document`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 10. Health check of an old template kind on The cases Clavia works out before it drafts a template (`kind.template-case.health-check`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Edge: A request that assumes a law Clavia can't find kind on The cases Clavia works out before it drafts a template (`kind.template-case.law-not-found`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Edge: A clause likely to be unenforceable or unlawful in that jurisdiction kind on The cases Clavia works out before it drafts a template (`kind.template-case.likely-unenforceable`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Edge: An official form that may not be edited (EU data transfer clauses) kind on The cases Clavia works out before it drafts a template (`kind.template-case.official-form`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Edge: A template like it already exists kind on The cases Clavia works out before it drafts a template (`kind.template-case.one-like-it-exists`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 17. Plain-English rewrite kind on The cases Clavia works out before it drafts a template (`kind.template-case.plain-english`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 7. A template or precedent plus changes (Describe with a file, or Edit with Chat) kind on The cases Clavia works out before it drafts a template (`kind.template-case.precedent-plus-changes`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 13. Short form from long form, or the reverse kind on The cases Clavia works out before it drafts a template (`kind.template-case.short-or-long-form`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 12. Our side flipped kind on The cases Clavia works out before it drafts a template (`kind.template-case.side-flipped`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Edge: Wording that may be someone else's (a customer's form, a licensed form) kind on The cases Clavia works out before it drafts a template (`kind.template-case.someone-elses-wording`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Edge: The sources disagree kind on The cases Clavia works out before it drafts a template (`kind.template-case.sources-disagree`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 14. Split into variants kind on The cases Clavia works out before it drafts a template (`kind.template-case.split-into-variants`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 18. Translation or a bilingual version kind on The cases Clavia works out before it drafts a template (`kind.template-case.translation`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 3. Deal values kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.deal-values`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 2. Drafting kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.drafting`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 4. Fields kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.fields`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 5. Jurisdiction kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.jurisdiction`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 6. Language kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.language`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 1. Plan and decisions kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.plan-and-decisions`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 7. Sources kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.sources`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 6. Balance — Always; a named default (balanced) allowed kind on The points Clavia settles before drafting any template (`kind.template-point.balance`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 10. Blanks — Always (the blanks card when a document is the start) kind on The points Clavia settles before drafting any template (`kind.template-point.blanks`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 8. Commercial positions — When relevant; often fields kind on The points Clavia settles before drafting any template (`kind.template-point.commercial-positions`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 4. Law, courts and language — Always for law and language; courts may use a named default kind on The points Clavia settles before drafting any template (`kind.template-point.law-courts-and-language`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 3. Our side — Always kind on The points Clavia settles before drafting any template (`kind.template-point.our-side`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 1. Purpose and use — Always kind on The points Clavia settles before drafting any template (`kind.template-point.purpose-and-use`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 13. Relation to templates we keep — Always when one is involved kind on The points Clavia settles before drafting any template (`kind.template-point.relation-to-our-templates`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 7. Risk positions — Always when the document allocates risk; from our templates where they exist, else asked kind on The points Clavia settles before drafting any template (`kind.template-point.risk-positions`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 11. Rules that apply by law — When relevant; never assumed not to apply kind on The points Clavia settles before drafting any template (`kind.template-point.rules-by-law`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 9. Structure — Always, lightly; a named default allowed. Always one full agreement kind on The points Clavia settles before drafting any template (`kind.template-point.structure`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 12. Style — A named default allowed: the company's own templates kind on The points Clavia settles before drafting any template (`kind.template-point.style`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 2. Document type and scope — Always kind on The points Clavia settles before drafting any template (`kind.template-point.type-and-scope`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 5. Where to look — Always (the Where should I look? question) kind on The points Clavia settles before drafting any template (`kind.template-point.where-to-look`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 6. Clavia's own drafting kind on Where Clavia's knowledge comes from, in order (`kind.template-source.clavias-drafting`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 2. The company's published templates, of this type and of others; a draft is never read (conv.template-drafting.r.only-published-templates-are-read) kind on Where Clavia's knowledge comes from, in order (`kind.template-source.company-templates`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 5. Market-standard samples kind on Where Clavia's knowledge comes from, in order (`kind.template-source.market-samples`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 1. The person's words and files in this chat kind on Where Clavia's knowledge comes from, in order (`kind.template-source.persons-words`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 3. The company's signed contracts in the Repository the person can open kind on Where Clavia's knowledge comes from, in order (`kind.template-source.signed-contracts`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 4. The law of the jurisdiction kind on Where Clavia's knowledge comes from, in order (`kind.template-source.the-law`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 6. Check kind on The six steps a template flow runs (`kind.template-step.check`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 4. Decide kind on The six steps a template flow runs (`kind.template-step.decide`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 5. Draft kind on The six steps a template flow runs (`kind.template-step.draft`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 3. Plan kind on The six steps a template flow runs (`kind.template-step.plan`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 2. Research kind on The six steps a template flow runs (`kind.template-step.research`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the 1. Understand kind on The six steps a template flow runs (`kind.template-step.understand`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| Clavia (agent) (`actor.clavia`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the action Send a change to a template in its conversation (`legal-template.start-editing-with-chat`) | legal-template.start-reworking-with-chat | [open](../../answers/legal-template-start-reworking-with-chat.md) |
| the Blanks card — which words become blanks kind on Every card a template flow asks with (`kind.template-card.blanks`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Doesn't fit — "<file> reads like a <what it is>, not a <type>. Leave it out, or use it anyway?" kind on Every card a template flow asks with (`kind.template-card.does-not-fit`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Grouping — which files make which templates, and the files left out with the reason kind on Every card a template flow asks with (`kind.template-card.grouping`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the How to go on after research — keep the file as uploaded with the suggestions listed, apply the suggestions, make the changes yourself, or only replace placeholders; its words are legal-template.upload-group-and-name.r.the-how-to-go-on-card-words kind on Every card a template flow asks with (`kind.template-card.how-to-go-on-after-research`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Is that what you mean? — "<one or two sentences on what Clavia thinks it is>. Is that what you mean?" kind on Every card a template flow asks with (`kind.template-card.is-that-what-you-mean`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the New or version — "You already keep <name>. Make a new template, or a new version of <name>?" kind on Every card a template flow asks with (`kind.template-card.new-or-version`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Permission — "You can't edit <name>. Ask <owner> to add you as an Editor, or make this a new template instead." kind on Every card a template flow asks with (`kind.template-card.permission`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Which wording wins — "Where the signed versions differ, which wording should <template> keep?"; in Upload, where grouped files differ (legal-template.upload-group-and-name.r.the-wording-question-in-upload) kind on Every card a template flow asks with (`kind.template-card.which-wording`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Edge: Something Clavia can't hold (a format, a language, a structure) kind on The cases Clavia works out before it drafts a template (`kind.template-case.cannot-hold`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Edge: Confidential details in signed contracts kind on The cases Clavia works out before it drafts a template (`kind.template-case.confidential-details`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 4. An existing template in Word or PDF (Upload) kind on The cases Clavia works out before it drafts a template (`kind.template-case.existing-template-file`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Edge: A clause likely to be unenforceable or unlawful in that jurisdiction kind on The cases Clavia works out before it drafts a template (`kind.template-case.likely-unenforceable`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Edge: An official form that may not be edited (EU data transfer clauses) kind on The cases Clavia works out before it drafts a template (`kind.template-case.official-form`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Edge: A template like it already exists kind on The cases Clavia works out before it drafts a template (`kind.template-case.one-like-it-exists`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Edge: Wording that may be someone else's (a customer's form, a licensed form) kind on The cases Clavia works out before it drafts a template (`kind.template-case.someone-elses-wording`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Edge: The sources disagree kind on The cases Clavia works out before it drafts a template (`kind.template-case.sources-disagree`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 3. Deal values kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.deal-values`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 2. Drafting kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.drafting`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 4. Fields kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.fields`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 5. Jurisdiction kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.jurisdiction`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 6. Language kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.language`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 1. Plan and decisions kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.plan-and-decisions`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 7. Sources kind on The seven checks Clavia runs before it shows a draft (`kind.template-check.sources`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 6. Balance — Always; a named default (balanced) allowed kind on The points Clavia settles before drafting any template (`kind.template-point.balance`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 10. Blanks — Always (the blanks card when a document is the start) kind on The points Clavia settles before drafting any template (`kind.template-point.blanks`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 8. Commercial positions — When relevant; often fields kind on The points Clavia settles before drafting any template (`kind.template-point.commercial-positions`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 4. Law, courts and language — Always for law and language; courts may use a named default kind on The points Clavia settles before drafting any template (`kind.template-point.law-courts-and-language`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 3. Our side — Always kind on The points Clavia settles before drafting any template (`kind.template-point.our-side`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 1. Purpose and use — Always kind on The points Clavia settles before drafting any template (`kind.template-point.purpose-and-use`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 13. Relation to templates we keep — Always when one is involved kind on The points Clavia settles before drafting any template (`kind.template-point.relation-to-our-templates`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 7. Risk positions — Always when the document allocates risk; from our templates where they exist, else asked kind on The points Clavia settles before drafting any template (`kind.template-point.risk-positions`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 11. Rules that apply by law — When relevant; never assumed not to apply kind on The points Clavia settles before drafting any template (`kind.template-point.rules-by-law`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 9. Structure — Always, lightly; a named default allowed. Always one full agreement kind on The points Clavia settles before drafting any template (`kind.template-point.structure`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 12. Style — A named default allowed: the company's own templates kind on The points Clavia settles before drafting any template (`kind.template-point.style`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 2. Document type and scope — Always kind on The points Clavia settles before drafting any template (`kind.template-point.type-and-scope`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 2. The company's published templates, of this type and of others; a draft is never read (conv.template-drafting.r.only-published-templates-are-read) kind on Where Clavia's knowledge comes from, in order (`kind.template-source.company-templates`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 5. Market-standard samples kind on Where Clavia's knowledge comes from, in order (`kind.template-source.market-samples`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 1. The person's words and files in this chat kind on Where Clavia's knowledge comes from, in order (`kind.template-source.persons-words`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 4. The law of the jurisdiction kind on Where Clavia's knowledge comes from, in order (`kind.template-source.the-law`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 6. Check kind on The six steps a template flow runs (`kind.template-step.check`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 5. Draft kind on The six steps a template flow runs (`kind.template-step.draft`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 2. Research kind on The six steps a template flow runs (`kind.template-step.research`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the 1. Understand kind on The six steps a template flow runs (`kind.template-step.understand`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the A. The deal's own values — ticked kind on The three groups a value falls in, for what becomes a field (`kind.template-value-group.deal-values`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the C. Standard legal wording — never offered kind on The three groups a value falls in, for what becomes a field (`kind.template-value-group.legal-wording`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the B. Positions that usually stay the same but sometimes change — unticked kind on The three groups a value falls in, for what becomes a field (`kind.template-value-group.positions`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| Text recognition (program) (`actor.ocr`) | legal-template.start-uploading | [open](../../answers/legal-template-start-uploading.md) |
| the Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) kind on Template activity events (`kind.legal-template-activity.clavia-saved-a-version`) | legal-template.take-a-new-version-from-a-file | [open](../../answers/legal-template-take-a-new-version-from-a-file.md) |
| Clavia (agent) (`actor.clavia`) | legal-template.take-a-new-version-from-a-file | [open](../../answers/legal-template-take-a-new-version-from-a-file.md) |
| the action Group uploaded files, name their templates, and follow the context note (`legal-template.upload-group-and-name`) | legal-template.take-a-new-version-from-a-file | [open](../../answers/legal-template-take-a-new-version-from-a-file.md) |
| the action Group the contracts, and ask which wording to keep (`legal-template.extract-group-and-ask`) | legal-template.take-a-new-version-from-a-file | [open](../../answers/legal-template-take-a-new-version-from-a-file.md) |
| the action Read a Describe ask: its kind, its language and its files (`legal-template.describe-read-the-ask`) | legal-template.take-a-new-version-from-a-file | [open](../../answers/legal-template-take-a-new-version-from-a-file.md) |
| the Clavia saved vN, naming the person whose ask it was (with the version as a small vN tag) kind on Template activity events (`kind.legal-template-activity.clavia-saved-a-version`) | legal-template.upload-build-and-reply | [open](../../answers/legal-template-upload-build-and-reply.md) |
| the created the template (described, uploaded <file>, or built from N signed contracts) kind on Template activity events (`kind.legal-template-activity.created`) | legal-template.upload-build-and-reply | [open](../../answers/legal-template-upload-build-and-reply.md) |
| the action Group uploaded files, name their templates, and follow the context note (`legal-template.upload-group-and-name`) | legal-template.upload-build-and-reply | [open](../../answers/legal-template-upload-build-and-reply.md) |
| the action Leave out, join or keep apart the uploaded files that are not one plain template (`legal-template.upload-sort-out-other-files`) | legal-template.upload-group-and-name | [open](../../answers/legal-template-upload-group-and-name.md) |
| the action Start uploading existing templates, kept as they are (`legal-template.start-uploading`) | legal-template.upload-read-template-files | [open](../../answers/legal-template-upload-read-template-files.md) |
| the action Read each uploaded template file as the kind of file it is (`legal-template.upload-read-template-files`) | legal-template.upload-sort-out-other-files | [open](../../answers/legal-template-upload-sort-out-other-files.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-template.c.may-see | may see this template | the person is signed in and one of these holds: the template is Published (everyone sees a published template, whatever the sharing: legal-template.r.a-published-template-is-seen-by-everyone); or legal-template.c.may-see-the-draft holds. An Archived template is seen by the same people as a draft, the owner, Legal Admins and the people it is shared with, in All Status and Archived (dec.2026-11-27.an-archived-template-is-seen-as-a-draft). A Legal role sees every template it may see; a Non-legal person sees every published template and the drafts shared with them (legal-template.r.a-non-legal-person-sees-published-and-shared-drafts) | pm:request-2026-11-26-templates.md "shown to **everyone** signed in." · pm:request-2026-11-26-templates.md "Published templates are visible to everyone whatever the sharing; sharing decides who sees and works on the **draft**." · pm:answers.md "the same people as a draft: the owner, Legal Admins and the people it is shared with" |
| legal-template.c.may-see-the-draft | may see the draft | the person owns the template, is a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams), or is on its share list as Editor or Commenter (legal-template.f.shared-with). A Legal Senior or Junior who is none of these does not see another person's draft | pm:request-2026-11-26-templates.md "The owner, Legal Admins and Editors get the draft; everyone else the published version." · pm:request-2026-11-26-templates.md "anyone in the company, Legal or Non-legal, with a role:" |
| legal-template.c.may-use | may use this template | the template is offered (legal-template.c.is-offered) and the person may see it. Then Use Template is offered on its row, and Intake offers it. Use is always from the last published version | pm:request-2026-11-26-templates.md "Row ⋯ → **Use Template** — **Published templates only**, always from the **published version**." · pm:request-2026-11-26-templates.md "**Every published template** is offered in Intake" |
| legal-template.c.may-create | may create a template | the person is on the Legal side, at any level: a Legal Admin, a Legal Senior or a Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Non-legal person is not offered New Template, in any of its three ways, nor files dropped on the list. A share role on some template or chat never counts | pm:request-2026-11-26-templates.md "the page's only primary button, for Legal roles." |
| legal-template.c.may-manage | may manage this template | the person owns the template or is a Legal Admin. Then they may publish, archive, restore and delete it, restore an older version into the draft, change its status from the Status cell or Details, and accept or reject suggestions in Clavia, in any status the action allows. Editors and Commenters never may. Who shares is not this test: the owner, a Legal Admin or an Editor shares from list Share (legal-template.share.r.who-may) | pm:request-2026-11-26-templates.md "Publishing is done by the owner or a Legal Admin" · pm:request-2026-11-26-templates.md "By the owner or a Legal Admin only." |
| legal-template.c.may-change | may change the draft directly | the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia only (legal-template.r.wording-changes-in-clavia-only, dec.2026-12-03.templates-have-no-open-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly) | pm:request-2026-11-26-templates.md "The **owner and Legal Admins** type straight into it." · pm:request-2026-11-26-templates.md "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia." · pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins" |
| legal-template.c.may-suggest | may make a change that waits as a suggestion | legal-template.c.may-change holds for the person and the change is a tracked change, made while someone had Track changes on, in the template's Word file; Clavia's own .docx editor has no Track changes, so a change typed there never waits (legal-template.update.r.no-track-changes-in-the-clavia-editor). Nobody's change is a suggestion because of their role: an Editor's change goes into the draft as the owner's does, and only a tracked change waits as a suggestion (legal-template-suggestion), for the owner or a Legal Admin to accept or reject (dec.2026-11-27.editors-edit-the-draft-directly) | pm:request-2026-11-26-templates.md "suggested changes then come only from Word's own tracked changes when someone turns them on" · pm:request-2026-11-26-templates.md "Direct edits, no suggestions" |
| legal-template.c.may-comment | may comment | the person owns the template, is a Legal Admin, or is on its share list as Editor or Commenter. Comments are made in Clavia only. Whether anyone comments on an Archived template is legal-template-comment.r.an-archived-templates-threads-are-read-only | pm:request-2026-11-26-templates.md "Comments made by anyone are visible to everyone in the comments pane." · pm:request-2026-11-26-templates.md "Commenters comment in Clavia only." |
| legal-template.c.is-offered | is offered | the template is Published, so it has a last published version. Then it is offered in Intake (the New Request form's "Our templates", the Slack and Teams forms, Submit with AI) and in Use Template. A Draft, an Archived and a deleted template are offered nowhere | pm:request-2026-11-26-templates.md "A published template is what new documents are drafted from" · pm:request-2026-11-26-templates.md "Archived and deleted templates are no longer offered" |
| legal-template.c.is-read-only | is read only | the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too | pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity." · pm:request-2026-11-26-templates.md "Fields, Details and Activity are read only while an older version is on show." |
| legal-template.c.is-read-only-for-the-person | is read only for this person | legal-template.c.may-change does not hold for the person: a Commenter, and everyone else who may see the template. They read the wording in Clavia and change nothing (dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only) | pm:request-2026-11-26-templates.md "and everyone else read only." |
| legal-template.c.has-unpublished-changes | has unpublished changes | the template has a published version, and either Clavia has saved a newer version since (legal-template-version.r.each-clavia-change-saves-a-version) or a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish puts the latest version in use (legal-template-version.publish). Worked out when read; nothing stores it | pm:request-2026-11-26-templates.md "After v1 is published, the first change starts **v2** as unpublished changes." · pm:request-2026-11-26-templates.md "After v1 is published, the first change starts **v2** as unpublished changes." · pm:answers.md "yes: a version holds the name, type, language, jurisdiction and placeholder style too; Intake and Use Template read them from the last version, and Restore this version still writes back only the wording and fields" · pm:request-2026-11-26-templates.md "Intake keeps using the published version until Publish, which puts the latest version in use" |
| legal-template.c.wording-is-edited-in-word | the content is edited in Word (removed) | never: removed under dec.2026-12-03.templates-have-no-open-in-word; there is no edit mode and a template is edited only in Clavia (legal-template.r.wording-changes-in-clavia-only, which dec.2026-11-27.editors-edit-the-draft-directly set before). Before: the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then the template's content in Clavia, its wording, fields, placeholders, placeholder style and suggestions, is read only, for the owner and Legal Admins too; content changes are made in Word or by asking Clavia in the chat, and Open in Word opens Word (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). When it is `clavia`, the template is edited in Clavia's own .docx editor and through the chat, and there is no Open in Word button at all (dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). The mode always follows the setting: while it is `word` and the company's SharePoint connection has dropped, the content stays read only in Clavia, with a nudge to reconnect SharePoint, and is never edited in Clavia's editor until the connection is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it | pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only" · pm:answers.md "Edit in Clavia: edited in Clavia's own Word editor, and there is no Open in Word button at all." · pm:answers.md "If SharePoint drops while the toggle is Edit in Word, editing does not move to Clavia's editor: the content stays read only in Clavia, with a nudge to reconnect SharePoint, until it is back." |
| legal-template.c.name-is-free | the name is free | no other Published template has the same name, compared ignoring upper and lower case and spaces at the ends. A Draft or Archived template's name never counts. Tested at Publish for a template that is not Published, whether renamed on its page or by asking Clavia in Edit with Chat, so a draft may hold any name until then (legal-template.update.r.when-a-new-name-is-checked); tested at once when a Published template is renamed (legal-template.update.r.renaming-a-published-template) | pm:request-2026-11-26-templates.md "compared ignoring case and spaces at the ends" · pm:request-2026-11-26-templates.md "A draft may hold any name; the check is made at Publish." · pm:answers.md "renaming a Published template to another Published template's name is refused at once" |

## 9. Always-true rules

### What a template is, and its statuses

#### legal-template.r.a-template-is-our-own-paper-with-named-blanks · A template is our own paper with named blanks
**The system shall** keep each template as the company's own approved wording of one kind of contract, with every detail that changes from deal to deal left as a named blank, a field, such as [Counterparty] or [Effective date].

```rule
id: legal-template.r.a-template-is-our-own-paper-with-named-blanks
ears: ubiquitous
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.an-nda-with-its-blanks]
sources:
  - pm:request-2026-11-26-templates.md "Templates is where the legal team keeps the company's"
  - pm:request-2026-11-26-templates.md "the approved wording of each kind of contract, with the details that change from deal to deal left as named"
```

```example
id: legal-template.x.an-nda-with-its-blanks
rules: [legal-template.r.a-template-is-our-own-paper-with-named-blanks]
case: n/a: an always-true rule, not a case
states: []
given:
  - the template "Mutual NDA (UK)" reads "This agreement is made between Acme Ltd and [Counterparty] on [Effective date]."
when: Roger Bennett opens it
then:
  - the wording shows two placeholders, and the Fields tab lists Counterparty and Effective date
  - no deal's own name or date is in the wording
proof: none
```

#### legal-template.r.three-statuses · Three statuses: Draft, Published, Archived
**The system shall** give every template one of three statuses, Draft, Published or Archived, shall show no In Approval status in this version, and shall offer a template in Intake and Use Template only while it is Published.

```rule
id: legal-template.r.three-statuses
ears: ubiquitous
uses: [legal-template.f.status, legal-template.c.is-offered]
cases: []
states: [legal-template.s.draft, legal-template.s.published, legal-template.s.archived]
status: decided
decision: dec.2026-11-26.owner-or-legal-admin-publishes
questions: []
examples: [legal-template.x.three-templates-three-statuses]
sources:
  - pm:request-2026-11-26-templates.md "Three statuses in this version:"
  - pm:request-2026-11-26-templates.md "**In Approval** is not shown in this version."
  - pm:request-2026-11-26-templates.md "the owner or a Legal Admin publishes, with no approval in this version; Draft / Published / Archived and versions replace the live switch"
```

```example
id: legal-template.x.three-templates-three-statuses
rules: [legal-template.r.three-statuses]
case: n/a: an always-true rule, not a case
states: [legal-template.s.draft, legal-template.s.published, legal-template.s.archived]
given:
  - "Mutual NDA (UK)" is Published, "DPA (EU)" is a Draft, and "Old MSA" is Archived
when: Priya, a Non-legal requester, opens New Request in Intake
then:
  - "Our templates" offers only Mutual NDA (UK)
  - no template anywhere reads In Approval
proof: none
```

#### legal-template.r.there-is-no-unpublish · There is no Unpublish
**The system shall** offer no Unpublish: a Published template is taken out of use only by archiving it.

```rule
id: legal-template.r.there-is-no-unpublish
ears: ubiquitous
uses: [legal-template.f.status]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.taking-an-nda-out-of-use]
sources:
  - pm:request-2026-11-26-templates.md "There is **no Unpublish**: to take a template out of use, archive it."
```

```example
id: legal-template.x.taking-an-nda-out-of-use
rules: [legal-template.r.there-is-no-unpublish]
case: n/a: an always-true rule, not a case
states: [legal-template.s.published]
given:
  - Roger Bennett, a Legal Admin, opens the Published "Mutual NDA (UK)"
when: he opens the Publish button's box and the Name ▾ menu
then:
  - neither offers Unpublish
  - Name ▾ offers Archive, which takes it out of use
proof: none
```

#### legal-template.r.only-the-allowed-status-changes-are-offered · Only the status changes that make sense are offered
**When** the owner or a Legal Admin opens the Status cell of a template's row or the Status row in its Details, **the system shall** offer only the changes allowed for its status, Archived for a Draft or a Published template and Draft (Restore) for an Archived one, and never offer Published on a Draft, Draft on a Published template or Published on an Archived one; **if** such a change is sent anyway, from a page left open or a direct call, **then the system shall** refuse it on the server with "Use Publish to publish this template.", "Archive it, then restore it as a draft." or "Restore it to a draft first." and change nothing; to everyone else the Status is a plain mark and word.

```rule
id: legal-template.r.only-the-allowed-status-changes-are-offered
ears: complex
uses: [legal-template.f.status, legal-template.c.may-manage]
cases: [who-may, bad-input]
states: [legal-template.s.draft, legal-template.s.published, legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-12-02.status-menus-offer-only-allowed-changes
questions: []
examples: [legal-template.x.draft-to-published-is-refused, legal-template.x.an-editor-sees-a-plain-status]
sources:
  - pm:request-2026-11-26-templates.md "**Status changes** are made with actions (Publish, Archive, Restore) and also from the list's **Status cell** and the **Status** row in Details — but only the changes that make sense. By the owner or a Legal Admin only."
  - pm:request-2026-11-26-templates.md "but only the changes that make sense."
  - pm:request-2026-12-02-templates-status-menus.md "yes raise"
```

Until 2 Dec the rule read as if Published were offered on a draft and then refused, and the app does that;
Hitansh Chandra answered that a change that is not allowed is not offered at all
(dec.2026-12-02.status-menus-offer-only-allowed-changes). The three messages are kept only as the server's answer.

```example
id: legal-template.x.draft-to-published-is-refused
rules: [legal-template.r.only-the-allowed-status-changes-are-offered]
case: bad-input
states: [legal-template.s.draft]
given:
  - "DPA (EU)" is a Draft owned by Roger Bennett; a second tab of its page, opened by Roger last week, still shows an old Status menu
when: Roger opens its Status cell in the list; then, in the old tab, a change to Published is sent from the Status row he had opened there
then:
  - the Status cell's menu offers Archived only: no Published and no Draft
  - the change sent from the old tab is refused with "Use Publish to publish this template."
  - the status stays Draft and no version is made
  - read back: Roger reloads the list; "DPA (EU)" reads Draft, and its Status cell's menu still offers Archived only
proof: none
```

```example
id: legal-template.x.an-editor-sees-a-plain-status
rules: [legal-template.r.only-the-allowed-status-changes-are-offered]
case: who-may
states: [legal-template.s.published]
given:
  - Matt Rivera is an Editor of the Published "Mutual NDA (UK)"
when: he looks at its row in the list and at Details
then:
  - Status is a mark and the word Published, with no button and no menu
proof: none
```

### The draft and the published version

#### legal-template.r.every-change-goes-into-the-draft · Every change goes into the draft; Clavia's changes also save a version
**The system shall** put every change to a template, typing in Clavia, changes asked of Clavia, accepted suggestions and Restore this version, into its draft, shall have Clavia always work on the draft as it stands when the message is sent, and shall write a version when Clavia makes the template or changes it on an ask (legal-template-version.r.each-clavia-change-saves-a-version) and on Publish, never for typing by hand, an accepted suggestion or a Restore this version.

```rule
id: legal-template.r.every-change-goes-into-the-draft
ears: ubiquitous
uses: [legal-template.f.blocks, legal-template.f.field-list, legal-template.f.versions]
cases: []
states: []
status: decided
decision: dec.2026-11-27.an-agent-change-saves-a-version
questions: []
examples: [legal-template.x.typed-and-clavia-changes-go-into-the-draft]
sources:
  - pm:request-2026-11-26-templates.md "Everything — typing in Clavia, edits in Word, changes asked of Clavia, accepted suggestions — goes into the template's"
  - pm:request-2026-11-26-templates.md "Nothing of that makes a version."
  - pm:request-2026-11-26-templates.md "Into the draft; Publish makes versions (Recommended)"
  - pm:request-2026-11-26-templates.md "apart from publish, every change by an agent would also be considered as a new version."
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

```example
id: legal-template.x.typed-and-clavia-changes-go-into-the-draft
rules: [legal-template.r.every-change-goes-into-the-draft]
case: n/a: an always-true rule, not a case
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4
  - Roger Bennett types a change to its liability clause in Clavia's editor, then asks Clavia to shorten the notice clause
when: Clavia's reply ends
then:
  - both changes are in the draft; Clavia's change saved v5, marked as made by Clavia, holding the draft with Roger's typed change in it, and his typing saved no version
  - read back: Roger reloads the page; Details reads "v5 · v4 published", Versions ▸ lists v5 then v4 to v1, and Intake still drafts from v4
proof: none
```

#### legal-template.r.drafts-come-from-the-published-version · Documents are drafted from the last published version
**The system shall** draft every new document from a template's last published version, in Intake and with Use Template, never from its unpublished changes.

```rule
id: legal-template.r.drafts-come-from-the-published-version
ears: ubiquitous
uses: [legal-template.c.is-offered, legal-template.f.versions]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.v5-changes-are-not-drafted]
sources:
  - pm:request-2026-11-26-templates.md "A published template is what new documents are drafted from: in **Intake** (the request form, Slack, Teams and Submit with AI) and with **Use Template**."
  - pm:request-2026-11-26-templates.md "Intake and Use Template always use the **last published version**, never unpublished changes."
```

```example
id: legal-template.x.v5-changes-are-not-drafted
rules: [legal-template.r.drafts-come-from-the-published-version]
case: n/a: an always-true rule, not a case
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4, and its draft holds a new liability clause (v5, unpublished)
when: Priya makes a draft from it with Use Template
then:
  - the drafted document has v4's liability clause
proof: none
```

#### legal-template.r.use-template-shows-the-published-wording · Use Template shows the published wording, read only
**When** a person opens Use Template, **the system shall** show "New <template name> · from the template" with Open in Word and Create Draft, and below them the last published version's wording read only, each blank showing the value typed in its box or its bracketed name.

**Removed on 2026-11-27:** Use Template (section 12 of the request) is the Intake part's, as it already stands, not this feature's (Hitansh Chandra, for the PM team). The rule is kept for the record.

```rule
id: legal-template.r.use-template-shows-the-published-wording
ears: event
uses: [legal-template.c.may-use, legal-template.f.versions]
cases: []
states: [legal-template.s.published]
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.use-template-page-for-an-nda]
sources:
  - pm:request-2026-11-26-templates.md "from the template"
  - pm:request-2026-11-26-templates.md "**Open in Word** and **Create Draft**; below, the template read only, each blank showing the value typed or its bracketed name."
  - pm:request-2026-11-26-templates.md "Row ⋯ → **Use Template** — **Published templates only**, always from the **published version**."
```

```example
id: legal-template.x.use-template-page-for-an-nda
rules: [legal-template.r.use-template-shows-the-published-wording]
case: n/a: an always-true rule, not a case
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4 with the fields Counterparty and Effective date
when: Priya picks Use Template on its row and types "Northwind Ltd" in the Counterparty box
then:
  - the main side reads "New Mutual NDA (UK) · from the template"
  - the wording shows Northwind Ltd in every place of Counterparty and [Effective date] where nothing is typed, and none of it can be typed into
proof: none
```

#### legal-template.r.typing-in-a-box-fills-every-place · Typing in a box fills every place of that field
**While** Use Template is open, **the system shall** fill every place of a field at once as its box is typed in, light that field's places while its box has the focus, and move the focus to a field's box when a blank of it is clicked in the wording.

**Removed on 2026-11-27:** Use Template (section 12 of the request) is the Intake part's, as it already stands, not this feature's (Hitansh Chandra, for the PM team). The rule is kept for the record.

```rule
id: legal-template.r.typing-in-a-box-fills-every-place
ears: state
uses: [legal-template-field.r.filling-a-field-once-fills-every-place]
cases: []
states: []
status: removed
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.counterparty-in-three-places]
sources:
  - pm:request-2026-11-26-templates.md "Typing in a box fills every place of that field at once; focusing a box lights its places; clicking a blank in the wording jumps to its box."
```

```example
id: legal-template.x.counterparty-in-three-places
rules: [legal-template.r.typing-in-a-box-fills-every-place]
case: n/a: an always-true rule, not a case
states: []
given:
  - the published wording uses [Counterparty] in three places
when: Priya types "Northwind Ltd" in the Counterparty box, then clicks [Effective date] in the wording
then:
  - all three places read Northwind Ltd as she types
  - the focus moves to the Effective date box and its places light
proof: none
```

#### legal-template.r.wording-changes-in-clavia-only · The template is changed in Clavia only; the owner, Legal Admins and Editors change it directly
**The system shall** let a template's wording be changed by hand only in Clavia's own .docx editor on the template page, or by asking Clavia in the template's chat, with no Open in Word for anyone, the owner, Legal Admins and Editors changing the draft directly (an Editor as the owner does), and Commenters and everyone else only reading.

```rule
id: legal-template.r.wording-changes-in-clavia-only
ears: ubiquitous
uses: [legal-template.c.may-change, legal-template.c.is-read-only-for-the-person, legal-template.f.shared-with, legal-template.f.owner]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: decided
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.x.three-people-three-ways]
sources:
  - pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "please include here that we need to remove the Open in Word capability completely"
  - pm:request-2026-11-26-templates.md "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia."
  - pm:answers.md "Edit in Clavia: edited in Clavia's own Word editor, and there is no Open in Word button at all."
```

Before 2026-12-03 the rule was legal-template.r.wording-changes-in-clavia-and-in-word: the template was
changed in Word or in Clavia, as a company setting said (legal-intake-settings.set-template-edit-mode). Hitansh
Chandra removed Open in Word from Templates (dec.2026-12-03.templates-have-no-open-in-word), so every company works as Clavia mode
did, and the Editor's right to edit "in word as well as Clavia" now holds in Clavia only. Before 27 Nov Word's two
modes split the roles, Editing for the owner and Legal Admins and Reviewing for Editors; on 27 Nov Hitansh
Chandra changed the Editor's permissions (dec.2026-11-27.editors-edit-the-draft-directly).

```example
id: legal-template.x.three-people-three-ways
rules: [legal-template.r.wording-changes-in-clavia-only]
case: who-may
states: [legal-template.s.published]
given:
  - Roger Bennett owns "Mutual NDA (UK)"; Matt Rivera is its Editor; Lena is its Commenter
when: each types "thirty" over "30" in clause 4 in Clavia
then:
  - Roger's change is in the draft at once, and so is Matt's, with no mark: Matt changes the draft as Roger does
  - Lena's typing changes nothing
  - none of the three finds Open in Word in the header or in any menu
  - read back: Roger reloads the page; clause 4 reads "thirty", with no suggestion waiting
proof: none
```

#### legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features · The template is edited in a .docx editor with Word's main features, or through the chat
**The system shall** show the template's wording in a .docx editor of Clavia's own that has Word's main features, in which the owner, Legal Admins and Editors change the template directly, and shall let everything that changes the template be done either in the template itself or by asking Clavia in its chat (legal-template.start-editing-with-chat).

```rule
id: legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features
ears: ubiquitous
uses: [legal-template.c.may-change, legal-template.f.blocks]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.x.matt-edits-in-clavia-and-in-the-chat]
sources:
  - pm:request-2026-11-26-templates.md "If Clavia - then there would be native docx editor which would have all major functionalities from word, and everything can be don through the artefact or the chat via agent."
  - pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "please include here that we need to remove the Open in Word capability completely"
```

Until 2026-12-03 this held only while the company edited templates in Clavia. Templates have no Open in Word
since then (dec.2026-12-03.templates-have-no-open-in-word), so it always holds; the id keeps its old name. Which of Word's features the editor has is not listed; it has no Track changes, so a change made in
Clavia mode never waits as a suggestion (legal-template.update.r.no-track-changes-in-the-clavia-editor,
dec.2026-12-02.no-track-changes-in-the-clavia-editor).

```example
id: legal-template.x.matt-edits-in-clavia-and-in-the-chat
rules: [legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features]
case: n/a: an always-true rule, not a case
states: [legal-template.s.draft]
given:
  - Matt Rivera is an Editor of the Draft "DPA (EU)"
when: Matt makes clause 7's heading bold and adds a row to the fee table in the template, then asks Clavia in the chat to add a sub-processor clause
then:
  - the bold heading and the new row are in the draft as he made them, laid out as in Word
  - Clavia's clause lands in the draft and saves the next version, marked as made by Clavia
  - read back: Roger, the owner, reloads the page; the draft holds all three changes and no suggestion waits
proof: none
```

#### legal-template.r.in-word-mode-the-content-is-read-only-in-clavia · (removed) In Word mode the content is read only in Clavia; it is changed in Word or by asking Clavia in the chat
Removed on 2026-12-03 by dec.2026-12-03.templates-have-no-open-in-word: there is no Word mode; a template is edited only in Clavia (legal-template.r.wording-changes-in-clavia-only). As it was: **While** the company edits templates in Word (legal-template.c.wording-is-edited-in-word), **the system shall** show the template's content in Clavia read only, for everyone, the owner and Legal Admins too: its wording, its fields and placeholders (no Create, Rename, Delete or Delete Placeholder), its placeholder style, and its suggestions (no Accept or Reject), and refuse on the server a content change sent from the page; content changes are made in Word, where a name typed in brackets makes a field when it syncs, or by asking Clavia in the chat, whose changes sync into an open Word file live (legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word); Publish, Versions (view and Restore this version), Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work in Clavia.

```rule
id: legal-template.r.in-word-mode-the-content-is-read-only-in-clavia
ears: state
uses: [legal-template.c.wording-is-edited-in-word, legal-template.f.editor-file, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.placeholder-style]
cases: [locked, server-check, in-progress]
states: [legal-template.s.open-in-word]
level: edge
status: removed
decision: dec.2026-12-03.templates-have-no-open-in-word
questions: []
examples: [legal-template.x.roger-asks-clavia-while-matt-is-in-word]
sources:
  - pm:request-2026-11-26-templates.md "If word - then adding tags / placeholder inside clavia wont be possible through artefacts, basically no changes in the clavia artefaxct. But we can still change using the chat via agent.. so thats fine"
  - pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only; Publish, Versions (view and restore), Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work; content changes are made in Word or by asking Clavia in the chat."
  - pm:request-2026-11-26-templates.md "a name typed in brackets in Word makes a field when it syncs; in Clavia a field comes through the chat (Clavia), not the template's own controls."
```

```example
id: legal-template.x.roger-asks-clavia-while-matt-is-in-word
rules: [legal-template.r.in-word-mode-the-content-is-read-only-in-clavia]
case: in-progress
states: [legal-template.s.open-in-word]
given:
  - the company edits templates in Word; Roger Bennett owns "SaaS MSA"; Matt Rivera, its Editor, has it open in Word; a tracked change of Matt's, "60 days" in Termination, waits as a suggestion
when: Roger opens the page in Clavia, looks for Accept on Matt's mark and Rename on the field Customer, then asks Clavia in the chat to rename Customer to Client
then:
  - the mark has no Accept or Reject, and the Fields tab has no Rename, Delete or Create; Roger cannot type in the wording
  - Clavia renames the field in the draft, saves the next version, and Matt's open Word file shows every [Customer] as [Client] without a reload
  - Matt types "[Notice address]" in clause 12 in Word; when it syncs, the Fields tab lists Notice address
  - read back: Roger reloads the page; the draft holds [Client] and [Notice address], "60 days" still waits as Matt's suggestion, and Publish, Share and Details still work for him
proof: none
```

It had replaced an earlier reading under dec.2026-11-27.in-word-mode-clavias-controls-still-work-and-sync-live;
both went with Word mode.

#### legal-template.r.the-wording-is-laid-out-as-its-word-file · The wording is laid out as its Word file
**The system shall** show a template's wording in the middle of the template page laid out as its Word file, page by page: numbering, headings, bold and tables as in the file.

```rule
id: legal-template.r.the-wording-is-laid-out-as-its-word-file
ears: ubiquitous
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.an-msa-with-a-fee-table]
sources:
  - pm:request-2026-11-26-templates.md "**Middle:** the template's wording, laid out as its Word file, page by page."
  - pm:request-2026-11-26-templates.md "Shown as its Word file lays it out: numbering, headings, bold, tables, as in the file."
```

```example
id: legal-template.x.an-msa-with-a-fee-table
rules: [legal-template.r.the-wording-is-laid-out-as-its-word-file]
case: n/a: an always-true rule, not a case
states: []
given:
  - "Vendor MSA" has numbered clauses 1 to 14, bold headings and a fee table in clause 6
when: Roger opens it
then:
  - the page shows the same numbering, bold headings and the fee table, split into pages as Word would
proof: none
```

#### legal-template.r.last-updated-moves-on-every-change-and-never-on-use · Last updated moves on every change, never on use
**When** a change to a template's name, wording, fields, type, language, jurisdiction or placeholder style is saved to its draft, **the system shall** move its Last updated to that moment, and shall never move it when the template is used (Use Template, Create Draft, Intake), opened, shared, commented on, or downloaded.

```rule
id: legal-template.r.last-updated-moves-on-every-change-and-never-on-use
ears: event
uses: [legal-template.f.last-updated]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.a-draft-made-leaves-last-updated]
sources:
  - pm:request-2026-11-26-templates.md "Every save moves Last updated."
  - pm:request-2026-11-26-templates.md "Its Last updated does not change."
  - pm:request-2026-11-26-templates.md "Every save moves Last updated."
  - pm:request-2026-11-26-templates.md "Its Last updated does not change."
```

```example
id: legal-template.x.a-draft-made-leaves-last-updated
rules: [legal-template.r.last-updated-moves-on-every-change-and-never-on-use]
case: n/a: an always-true rule, not a case
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" was last updated on 24 Sep at 10:00
when: Priya makes a draft from it on 3 Nov, then Roger changes its Jurisdiction on 4 Nov at 14:05
then:
  - after Priya's draft it still reads 24 Sep
  - after Roger's change it reads 4 Nov, 14:05
proof: none
```

#### legal-template.r.a-status-change-and-last-updated · A status change moves Last updated
**When** a template is published, archived or restored, **the system shall** move its Last updated to that moment, as every save does, and write the change's Activity line (published, archived or restored).

```rule
id: legal-template.r.a-status-change-and-last-updated
ears: event
uses: [legal-template.f.last-updated, legal-template.f.status]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.archiving-on-5-nov]
sources:
  - pm:request-2026-11-26-templates.md "Every save moves Last updated."
  - pm:request-2026-11-26-templates.md "**Status changes** are made with actions (Publish, Archive, Restore) and also from the list's **Status cell** and the **Status** row in Details"
  - pm:answers.md "Publish, Archive and Restore move Last updated, and each is logged in Activity"
```

```example
id: legal-template.x.archiving-on-5-nov
rules: [legal-template.r.a-status-change-and-last-updated]
case: n/a: an always-true rule, not a case
states: [legal-template.s.archived]
given:
  - "Old MSA" was last updated on 2 Mar
when: Roger archives it on 5 Nov
then:
  - its Last updated reads 5 Nov, and Activity's first line reads "archived"
proof: none
```

### Names and types

#### legal-template.r.two-published-templates-never-share-a-name · Two published templates never share a name
**If** Publish would leave two Published templates with the same name, compared ignoring case and spaces at the ends, **the system shall** refuse it; a Draft or Archived template may hold any name, and Clavia gives a new template a number when its name is taken ("Mutual NDA (2)"). Two publishes at once are legal-template-version.publish.r.two-same-name-publishes-at-once, a rename of a Published template is legal-template.update.r.renaming-a-published-template, and when a rename is checked is legal-template.update.r.when-a-new-name-is-checked.

```rule
id: legal-template.r.two-published-templates-never-share-a-name
ears: unwanted
uses: [legal-template.c.name-is-free, legal-template.f.title, conv.template-drafting.r.a-taken-name-gets-a-number]
cases: [bad-input]
states: [legal-template.s.published]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.a-second-mutual-nda]
sources:
  - pm:request-2026-11-26-templates.md "Two **published** templates may not share a name (compared ignoring case and spaces at the ends). A draft may hold any name; the check is made at Publish."
  - pm:request-2026-11-26-templates.md "When Clavia names a new template and the name is taken, it adds a number:"
```

```example
id: legal-template.x.a-second-mutual-nda
rules: [legal-template.r.two-published-templates-never-share-a-name]
case: bad-input
states: [legal-template.s.draft, legal-template.s.published]
given:
  - "Mutual NDA" is Published
  - a Draft has been renamed by hand to " mutual nda "
when: its owner publishes it
then:
  - Publish is refused (legal-template-version.publish.r.a-taken-name-is-refused) and the draft stays a Draft
proof: none
```

#### legal-template.r.the-type-is-one-of-the-contract-types · The type is one of the Repository's contract types
**The system shall** take a template's type from the one list of contract types the Repository uses, Mutual Non-Disclosure Agreement, One-way Non-Disclosure Agreement, Master Services Agreement, Data Processing Agreement, Statement of Work, Order Form, Notice of Non-renewal and Other, until Settings manages contract types, shall show each type by that full name wherever a type is shown, as the Repository does, and shall offer that list, searchable, in the Type row of Details.

```rule
id: legal-template.r.the-type-is-one-of-the-contract-types
ears: ubiquitous
uses: [legal-template.f.type, kind.legal-repository-type.other]
cases: []
states: []
status: decided
decision: dec.2026-11-26.templates-use-the-contract-types
questions: [q.legal-template-where-the-contract-types-live, q.legal-repository-type-label-short-or-long]
examples: [legal-template.x.a-poc-agreement-is-other, legal-template.x.the-type-filter-shows-full-names]
sources:
  - pm:request-2026-11-26-templates.md "The types are the company's **contract types, defined in Settings**. The Repository picks from the same list."
  - pm:request-2026-11-26-templates.md "Until Settings manages them, the list is the seven the Repository uses — Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal — plus **Other**."
  - pm:request-2026-11-26-templates.md "Contract types are defined in **Settings**; the Repository picks from the same list."
  - pm:request-2026-11-26-templates.md "Till the time we build settings, please take them from repository. But keep note for future please."
  - pm:answers.md "long for both"
  - pm:request-2026-11-12-repository.md "NDA: Non-Disclosure Agreement, MSA: Master Services Agreement, DPA: Data Processing Agreement, SOW: Statement of Work"
```

```example
id: legal-template.x.the-type-filter-shows-full-names
rules: [legal-template.r.the-type-is-one-of-the-contract-types]
case: n/a: an always-true rule, not a case
states: []
given:
  - Roger sees three Published templates, of types `msa`, `dpa` and `mutual_nda`
when: Roger opens the Type filter of the Templates list
then:
  - it lists Data Processing Agreement, Master Services Agreement and Mutual Non-Disclosure Agreement, each with its count, never MSA, DPA or Mutual NDA
  - the Type column and the Type row of Details read the same full names, as the Repository's Type does
proof: none
```

```example
id: legal-template.x.a-poc-agreement-is-other
rules: [legal-template.r.the-type-is-one-of-the-contract-types]
case: n/a: an always-true rule, not a case
states: []
given:
  - Clavia drafts a proof-of-concept agreement, which matches none of the seven types at 50%
when: Roger opens the Type row in Details
then:
  - it reads Other, and its list offers the seven types and Other, the same list as a Repository document's Type
proof: none
```

#### legal-template.r.several-published-templates-may-share-a-type · Several published templates may share a type
**The system shall** let any number of Published templates share one contract type, each its own row and each offered in Intake.

```rule
id: legal-template.r.several-published-templates-may-share-a-type
ears: ubiquitous
uses: [legal-template.f.type, legal-template.c.is-offered]
cases: []
states: [legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.two-msas]
sources:
  - pm:request-2026-11-26-templates.md "Several published templates can share a type (a Vendor MSA and a SaaS MSA are both MSAs). Each is its own row and each is offered in Intake."
```

```example
id: legal-template.x.two-msas
rules: [legal-template.r.several-published-templates-may-share-a-type]
case: n/a: an always-true rule, not a case
states: [legal-template.s.published]
given:
  - "Vendor MSA" and "SaaS MSA" are both Published with type MSA
when: Priya opens "Our templates" on the New Request form
then:
  - both are offered, as two choices
proof: none
```

### Who may see and do what

#### legal-template.r.a-published-template-is-seen-by-everyone · A published template is seen by everyone
**While** a template is Published, **the system shall** show it to everyone signed in, whatever its sharing, and let everyone use it; its sharing decides only who sees and works on its draft.

```rule
id: legal-template.r.a-published-template-is-seen-by-everyone
ears: state
uses: [legal-template.c.may-see, legal-template.c.may-use]
cases: [who-may]
states: [legal-template.s.published]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.priya-sees-the-published-nda]
sources:
  - pm:request-2026-11-26-templates.md "Published templates are visible to everyone whatever the sharing; sharing decides who sees and works on the **draft**."
  - pm:request-2026-11-26-templates.md "**Every published template** is offered in Intake"
```

```example
id: legal-template.x.priya-sees-the-published-nda
rules: [legal-template.r.a-published-template-is-seen-by-everyone]
case: who-may
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4 and shared with nobody
  - Priya is Non-legal
when: she opens Templates
then:
  - its row is in her list, and Open and Download are on its ⋯
proof: none
```

#### legal-template.r.a-non-legal-person-sees-published-and-shared-drafts · A Non-legal person sees published templates and the drafts shared with them
**The system shall** show everyone the Templates page, show a Legal role every template it may see, and show a Non-legal person every Published template plus the drafts shared with them; a draft is seen only by its owner, Legal Admins and the people on its share list.

```rule
id: legal-template.r.a-non-legal-person-sees-published-and-shared-drafts
ears: ubiquitous
uses: [legal-template.c.may-see, legal-template.c.may-see-the-draft, legal-template.f.owner, legal-template.f.shared-with]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.priya-and-a-shared-draft, legal-template.x.a-senior-does-not-see-a-colleagues-draft]
sources:
  - pm:request-2026-11-26-templates.md "shown to **everyone** signed in."
  - pm:request-2026-11-26-templates.md "Published templates are visible to everyone whatever the sharing; sharing decides who sees and works on the **draft**."
  - pm:request-2026-11-26-templates.md "The owner, Legal Admins and Editors get the draft; everyone else the published version."
  - pm:request-2026-11-26-templates.md "anyone in the company, Legal or Non-legal, with a role:"
```

```example
id: legal-template.x.priya-and-a-shared-draft
rules: [legal-template.r.a-non-legal-person-sees-published-and-shared-drafts]
case: who-may
states: [legal-template.s.draft]
given:
  - "DPA (EU)" and "SoW (US)" are Drafts; only "DPA (EU)" is shared with Priya, as Commenter
when: Priya opens Templates
then:
  - she sees "DPA (EU)" and every Published template, and not "SoW (US)"
proof: none
```

```example
id: legal-template.x.a-senior-does-not-see-a-colleagues-draft
rules: [legal-template.r.a-non-legal-person-sees-published-and-shared-drafts]
case: who-may
states: [legal-template.s.draft]
given:
  - Grace, a Legal Senior, owns the Draft "SoW (US)" and shares it with no one
  - Nora is a Legal Junior; Roger is a Legal Admin
when: Nora and Roger open Templates
then:
  - Roger sees "SoW (US)"; Nora does not
proof: none
```

#### legal-template.r.a-commenter-reads-the-draft-and-comments-in-clavia-only · A Commenter sees the template and comments, in Clavia only
**The system shall** let a person shared as Commenter read the template's draft and comment on it, in Clavia only: they change nothing, and they see every waiting suggested change, as everyone who can see the draft does (legal-template-suggestion.r.who-sees-the-marks).

```rule
id: legal-template.r.a-commenter-reads-the-draft-and-comments-in-clavia-only
ears: ubiquitous
uses: [legal-template.c.may-comment, legal-template.c.is-read-only-for-the-person, legal-template.f.shared-with, legal-template-suggestion.r.who-sees-the-marks]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only
questions: []
examples: [legal-template.x.lena-comments-on-clause-4]
sources:
  - pm:request-2026-11-26-templates.md "**Commenter** — reads the draft and comments, in Clavia only."
  - pm:request-2026-11-26-templates.md "The commenter would only be able to see in Clavia, with open in word either not visible or staying disabled."
  - pm:answers.md "in Clavia too every suggested change is shown to everyone who can see the draft"
```

Until 2026-12-03 Open in Word was hidden from a Commenter
(dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only); since dec.2026-12-03.templates-have-no-open-in-word nobody has it,
and a template is read and changed in Clavia only for everyone.

```example
id: legal-template.x.lena-comments-on-clause-4
rules: [legal-template.r.a-commenter-reads-the-draft-and-comments-in-clavia-only]
case: who-may
states: [legal-template.s.draft]
given:
  - Lena is a Commenter on the Draft "DPA (EU)", and a suggested change of Matt Rivera's waits on it
when: Lena opens it, and then sends a change to clause 4 straight to the server
then:
  - she reads the draft with Matt's mark shown, can select words and comment, and cannot accept or reject it
  - the header shows her no Publish or Share, not even greyed out; the change she sends is refused
  - read back: Lena reloads the page; clause 4 is as it was, and her comment is there
proof: none
```

#### legal-template.r.the-owner-never-changes · The owner never changes
**The system shall** keep the person who made a template as its owner for as long as it lives, shall offer no action that changes the owner, and shall show the owner read only in Details.

```rule
id: legal-template.r.the-owner-never-changes
ears: ubiquitous
uses: [legal-template.f.owner]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.no-one-changes-the-owner]
sources:
  - pm:request-2026-11-26-templates.md "A template's owner can't be changed."
  - pm:request-2026-11-26-templates.md "never changes its owner or its status"
```

```example
id: legal-template.x.no-one-changes-the-owner
rules: [legal-template.r.the-owner-never-changes]
case: who-may
states: []
given:
  - Grace owns "SoW (US)"; Roger is a Legal Admin
when: Roger opens its Details and asks Clavia "make Roger the owner"
then:
  - the Owner row is read only, and Clavia answers "A template's owner can't be changed."
  - the owner is still Grace
proof: none
```

#### legal-template.r.list-share-and-chat-share-are-one-list · List share and chat share are one list
**The system shall** keep one share list for a template and its conversation: a person added as Admin or Contributor on the template's chat shows in list Share as Editor, a person added as Editor in list Share shows in the chat as Contributor, Commenter is the same in both, the owner is always listed first and cannot be removed, and removing a person takes their access away at once.

```rule
id: legal-template.r.list-share-and-chat-share-are-one-list
ears: ubiquitous
uses: [legal-template.f.shared-with, legal-template.f.conversation, legal-template.f.owner]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.added-in-the-chat-shows-in-share]
sources:
  - pm:request-2026-11-26-templates.md "**List Share and chat share are one list.** Someone added as Admin or Contributor on the template's chat appears in list Share as **Editor**; someone added as Editor in list Share appears in the chat as **Contributor**; **Commenter** is the same in both."
  - pm:request-2026-11-26-templates.md "The owner is always listed first and cannot be removed. Removing someone takes their access away at once."
```

```example
id: legal-template.x.added-in-the-chat-shows-in-share
rules: [legal-template.r.list-share-and-chat-share-are-one-list]
case: who-may
states: []
given:
  - Roger adds Matt Rivera as Contributor on the conversation of "Mutual NDA (UK)"
when: Roger opens Share on the template
then:
  - Matt is listed as Editor, under Roger, who is first
  - after Roger removes Matt there, Matt's next action on the draft is refused and he sees only the published version
proof: none
```

#### legal-template.r.every-control-shows-only-to-who-may · Every control shows only to the people who may use it
**The system shall** show each control of the Templates list, the template page, the New Template menu and each row ⋯ item included, only to the people who may use it.

```rule
id: legal-template.r.every-control-shows-only-to-who-may
ears: ubiquitous
uses: [legal-template.c.may-create, legal-template.c.may-manage, legal-template.c.may-change, legal-template.c.may-suggest, legal-template.c.may-comment, legal-template.c.may-use]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.priyas-row-menu]
sources:
  - pm:request-2026-11-26-templates.md "Every control is shown only to the people who may use it; the server checks every action."
  - pm:request-2026-11-26-templates.md "Each item shows only to the people who may use it:"
```

```example
id: legal-template.x.priyas-row-menu
rules: [legal-template.r.every-control-shows-only-to-who-may]
case: who-may
states: [legal-template.s.published]
given:
  - Priya, Non-legal, has no share on the Published "Mutual NDA (UK)"
when: she opens its row ⋯ and the Templates header
then:
  - the menu offers Open and Download only
  - the header has no New Template
proof: none
```

#### legal-template.r.the-server-checks-every-action · The server checks every action
**If** a call to change, publish, archive, restore, delete, clone, share, suggest, comment or use a template comes from a person who may not, **the system shall** refuse it on the server and change nothing, whatever the screen showed.

```rule
id: legal-template.r.the-server-checks-every-action
ears: unwanted
uses: [legal-template.c.may-manage, legal-template.c.may-change, legal-template.c.may-suggest, legal-template.c.may-comment, legal-template.c.may-use, legal-template.c.may-create]
cases: [who-may, server-check]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.a-commenter-calls-archive]
sources:
  - pm:request-2026-11-26-templates.md "Every control is shown only to the people who may use it; the server checks every action."
```

```example
id: legal-template.x.a-commenter-calls-archive
rules: [legal-template.r.the-server-checks-every-action]
case: who-may
states: [legal-template.s.draft]
given:
  - Lena is a Commenter on "DPA (EU)"
  - she sends the archive call for it straight to the server
when: the call arrives
then:
  - it is refused and "DPA (EU)" stays a Draft
proof: none
```

### The conversation, and what Clavia makes

#### legal-template.r.the-chat-a-template-was-made-in-is-its-conversation · The chat a template was made in is its conversation
**When** Clavia makes a template in a chat, **the system shall** make that chat the template's conversation; when one chat made several templates it is the conversation of all of them, and Edit with Chat on any of them opens that chat with that template beside it.

```rule
id: legal-template.r.the-chat-a-template-was-made-in-is-its-conversation
ears: event
uses: [legal-template.f.conversation, legal-template.l.conversation]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.three-templates-one-chat]
sources:
  - pm:request-2026-11-26-templates.md "The chat a template was made in **becomes that template's conversation**."
  - pm:request-2026-11-26-templates.md "When one chat made several templates, it is the conversation of all of them: Edit with Chat on any of them opens that chat with **that** template beside it"
```

```example
id: legal-template.x.three-templates-one-chat
rules: [legal-template.r.the-chat-a-template-was-made-in-is-its-conversation]
case: n/a: an always-true rule, not a case
states: [legal-template.s.draft]
given:
  - one Upload chat made "Vendor MSA", "Order Form" and "DPA (EU)"
when: Roger presses Edit with Chat on "Order Form"
then:
  - that same chat opens, with "Order Form" beside it
proof: none
```

#### legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1 · A template Clavia makes starts as a Draft at v1
**When** Clavia makes a template, by Describe, Upload or Extract, **the system shall** make it a Draft, shown as v1 and saved as version v1, made by Clavia and not in use until a Publish puts it or a later version in use (legal-template-version.r.each-clavia-change-saves-a-version), owned by the person who started the flow, add it to the top of the Templates list, and open it beside the chat.

```rule
id: legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1
ears: event
uses: [legal-template.f.status, legal-template.f.owner, legal-template.f.created-on, legal-template-version.f.number, legal-template-version.f.made-by]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-11-27.a-template-clavia-makes-is-v1
questions: []
examples: [legal-template.x.graces-nda-starts-at-v1]
sources:
  - pm:request-2026-11-26-templates.md "Status **Draft**, shown as **v1**. Owner: the person who started the flow. Drafts made: 0."
  - pm:request-2026-11-26-templates.md "the template Clavia made is v1, each Clavia change saves the next (v2, v3), and the first Publish puts the latest in use"
  - pm:request-2026-11-26-templates.md "It is added to the top of the Templates list (highlighted once), its card is posted in the chat, and the template opens **beside the chat**."
```

```example
id: legal-template.x.graces-nda-starts-at-v1
rules: [legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1]
case: n/a: an always-true rule, not a case
states: [legal-template.s.draft]
given:
  - Grace, a Legal Senior, describes a mutual NDA and Clavia drafts it
when: Clavia's reply ends
then:
  - "Mutual NDA Template" is a Draft, v1, owned by Grace, and Versions ▸ lists v1, which Clavia made
  - it opens beside the chat and is at the top of the list, highlighted
  - read back: Grace reloads the Templates list; Mutual NDA Template's Version cell reads v1, and Intake offers it nowhere until it is published
proof: none
```

#### legal-template.r.a-deleted-conversation-clears-the-link · A deleted conversation clears the template's link to it
**When** a template's conversation is deleted from History, **the system shall** clear the template's link to it, so Edit with Chat starts a new conversation as for a template with none, and keep the template's share list on that new conversation.

```rule
id: legal-template.r.a-deleted-conversation-clears-the-link
ears: event
uses: [legal-template.f.conversation, legal-template.f.shared-with]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.grace-deletes-the-nda-chat]
sources:
  - pm:answers.md "the link clears; Edit with Chat starts a new conversation, as for a template with none, and the share list is kept on it"
```

```example
id: legal-template.x.grace-deletes-the-nda-chat
rules: [legal-template.r.a-deleted-conversation-clears-the-link]
case: deleted-link
states: []
given:
  - "Mutual NDA (UK)" was made in Grace's chat, shared with Matt as Editor
when: Grace deletes that chat from History, then presses Edit with Chat on the template
then:
  - a new conversation opens for the template, and Matt is still an Editor on it
proof: none
```

### The list

#### legal-template.r.the-list-loads-as-the-intake-list-does · The list behaves as the Intake list
**The system shall** load, scroll, keep the page address, run search, refresh rows on a sort and show loading and error states on the Templates list exactly as the Intake list does (legal-request.r.the-intake-list-loads-in-three-reads, feat.intake-list.scope.paging, feat.intake-list.scope.search, screen.intake-list.column-sort, screen.intake-list.k.piece-fails), as the Repository list does (legal-repository-document.r.the-list-loads-as-the-intake-list-does).

```rule
id: legal-template.r.the-list-loads-as-the-intake-list-does
ears: ubiquitous
uses: [legal-request.r.the-intake-list-loads-in-three-reads, legal-repository-document.r.the-list-loads-as-the-intake-list-does]
cases: [loads-in-pieces]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.a-long-list-scrolls-like-intake]
sources:
  - pm:request-2026-11-26-templates.md "The list behaves as the Intake list: how it loads and scrolls, what the page address keeps, when search runs, how sorting refreshes rows, and the loading and error states. The Intake PRD is the reference."
  - pm:request-2026-11-26-templates.md "The list's look and behaviour follow the Intake list, so the pages feel like one app (section 8)."
```

```example
id: legal-template.x.a-long-list-scrolls-like-intake
rules: [legal-template.r.the-list-loads-as-the-intake-list-does]
case: loads-in-pieces
states: []
given:
  - the company has 180 templates Roger may see
when: he opens Templates, scrolls to the end, and reloads with "?status=published" in the address
then:
  - rows load and scroll as the Intake list's do, and the reload keeps the Published view
proof: none
```

#### legal-template.r.the-status-view-counts · The status view and its counts
**The system shall** offer a single-choice status view, All Status (the default), Draft, Published and Archived, each with its mark and the number of templates the person may see in it, with a search box at the top of the menu named "Search status", and shall make the button read the chosen view, and shall offer a Non-legal person only All Status and Published, and the Draft or the Archived row only while they are on the share list of a template that row holds (legal-template.r.a-non-legal-person-sees-published-and-shared-drafts). Until the first list read has answered, and after a read that failed, **the system shall** offer all four rows, each with a count of 0 or the last number it read. **While** the person is on a view whose row they are no longer offered, **the system shall** put them back on All Status (dec.2026-12-02.the-status-view-falls-back-and-the-toolbar-icons-take-the-prototypes-padding).

```rule
id: legal-template.r.the-status-view-counts
ears: ubiquitous
uses: [legal-template.f.status, legal-template.c.may-see, legal-template.c.may-see-the-draft]
cases: [figures, who-may]
states: [legal-template.s.draft, legal-template.s.published, legal-template.s.archived]
status: decided
decision: dec.2026-12-02.non-legal-status-view-hides-draft-and-archived
questions: []
examples: [legal-template.x.roger-picks-published, legal-template.x.nora-sees-no-draft-view]
sources:
  - pm:request-2026-11-26-templates.md "A single-choice menu: **All Status** (default), **Draft**, **Published**, **Archived**, each with its mark and a count. A search box sits at the top of the menu."
  - pm:request-2026-11-26-templates.md "The button reads the chosen view"
  - pm:request-2026-12-02-templates-status-menus.md "Hide these details from them"
```

```example
id: legal-template.x.roger-picks-published
rules: [legal-template.r.the-status-view-counts]
case: figures
states: [legal-template.s.published]
given:
  - Roger may see 12 templates: 4 Draft, 7 Published, 1 Archived
when: he opens the status view and picks Published
then:
  - the menu read All Status 12, Draft 4, Published 7, Archived 1
  - the button reads "Published" and the table shows the 7
proof: none
```

```example
id: legal-template.x.nora-sees-no-draft-view
rules: [legal-template.r.the-status-view-counts]
case: who-may
states: [legal-template.s.published, legal-template.s.draft]
given:
  - Nora is Non-legal; the company keeps 7 Published templates and 4 Drafts, none shared with her
when: Nora opens the status view; later Ana shares the Draft "Mutual NDA" with her as Editor, and Nora opens the status view again
then:
  - first the menu reads All Status 7 and Published 7, with no Draft row and no Archived row
  - after the share it reads All Status 8, Draft 1 and Published 7, with still no Archived row
  - read back: Nora reloads Templates; the menu reads All Status 8, Draft 1, Published 7
proof: none
```

#### legal-template.r.all-status-shows-archived-too · All Status shows archived templates too
**While** the status view is All Status, **the system shall** list every template the person may see, Archived ones included.

```rule
id: legal-template.r.all-status-shows-archived-too
ears: state
uses: [legal-template.c.may-see]
cases: []
states: [legal-template.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.old-msa-under-all-status]
sources:
  - pm:request-2026-11-26-templates.md "All Status shows every template the person may see, archived ones included."
```

```example
id: legal-template.x.old-msa-under-all-status
rules: [legal-template.r.all-status-shows-archived-too]
case: n/a: an always-true rule, not a case
states: [legal-template.s.archived]
given:
  - Roger owns the Archived "Old MSA"
when: he opens Templates on All Status
then:
  - "Old MSA" is in the table, with the Archived mark
proof: none
```

#### legal-template.r.a-filter-offers-only-values-in-use-with-counts · A filter offers only the values in use, with counts
**When** the Type, Owner, Language or Jurisdiction filter opens, **the system shall** show a search box and then only the values that exist on the templates the person can see, each with the number of templates that have it, as the Repository's filters do, and shall offer no value that no template has.

```rule
id: legal-template.r.a-filter-offers-only-values-in-use-with-counts
ears: event
uses: [legal-template.f.type, legal-template.f.owner, legal-template.f.language, legal-template.f.jurisdiction, legal-template.c.may-see]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.the-type-filter-has-no-dpa]
sources:
  - pm:request-2026-11-26-templates.md "Each opens a menu under it with a search box, then the values that exist on the templates the person can see, each with the number of templates that have it (as the Repository). A value no template has is not offered."
  - pm:request-2026-11-26-templates.md "**Jurisdiction**: multi-select, with flags, values in use, with counts."
```

```example
id: legal-template.x.the-type-filter-has-no-dpa
rules: [legal-template.r.a-filter-offers-only-values-in-use-with-counts]
case: figures
states: []
given:
  - Priya may see 5 templates: 3 MSA and 2 Mutual NDA
when: she opens the Type filter
then:
  - it offers MSA 3 and Mutual NDA 2, and no DPA
proof: none
```

#### legal-template.r.filters-tick-at-once-or-within-and-across · Ticks apply at once: OR within a filter, AND across
**When** a person ticks a value in a filter, **the system shall** apply it at once, read several ticks in one filter as OR, and combine different filters, the status view and the search with AND.

```rule
id: legal-template.r.filters-tick-at-once-or-within-and-across
ears: event
uses: [legal-template.f.type, legal-template.f.owner, legal-template.f.language, legal-template.f.status]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.msa-or-dpa-in-german]
sources:
  - pm:request-2026-11-26-templates.md "**Multi-select.** Ticking applies at once; several ticks in one filter mean OR; different filters, the status view and the search combine with AND."
```

```example
id: legal-template.x.msa-or-dpa-in-german
rules: [legal-template.r.filters-tick-at-once-or-within-and-across]
case: n/a: an always-true rule, not a case
states: []
given:
  - the view is Published
when: Roger ticks Master Services Agreement and Data Processing Agreement under Type, and German under Language
then:
  - the table shows the Published templates that are MSA or DPA and are in German, after each tick
proof: none
```

#### legal-template.r.owner-and-language-filter-order · The order of values in Owner and Language
**When** the Owner or Language filter opens, **the system shall** list the signed-in person first in Owner, as "<Name> (You)", and English first in Language, and the rest A to Z.

```rule
id: legal-template.r.owner-and-language-filter-order
ears: event
uses: [legal-template.f.owner, legal-template.f.language]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.grace-is-first]
sources:
  - pm:request-2026-11-26-templates.md "Owner lists the signed-in person first, as"
  - pm:request-2026-11-26-templates.md "Language lists English first; the rest A–Z."
```

```example
id: legal-template.x.grace-is-first
rules: [legal-template.r.owner-and-language-filter-order]
case: n/a: an always-true rule, not a case
states: []
given:
  - templates are owned by Roger Bennett, Grace Kim and Ana Silva, in English, French and German
when: Grace opens Owner, then Language
then:
  - Owner reads "Grace Kim (You)", Ana Silva, Roger Bennett
  - Language reads English, French, German
proof: none
```

#### legal-template.r.a-filter-reads-its-ticks · A filter reads its ticks
**When** a value is ticked in a filter, **the system shall** make the filter read "<Filter>: <value>", or "<Filter>: <value> +N" for more, and show "N selected · Clear" in its menu.

```rule
id: legal-template.r.a-filter-reads-its-ticks
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.type-msa-plus-one]
sources:
  - pm:request-2026-11-26-templates.md "Once something is ticked the filter reads"
  - pm:request-2026-11-26-templates.md "N selected · Clear"
```

```example
id: legal-template.x.type-msa-plus-one
rules: [legal-template.r.a-filter-reads-its-ticks]
case: n/a: an always-true rule, not a case
states: []
given:
  - nothing is ticked under Type
when: Roger ticks Master Services Agreement, then Data Processing Agreement
then:
  - the filter reads "Type: Master Services Agreement", then "Type: Master Services Agreement +1", and the menu shows "2 selected · Clear"
proof: none
```

#### legal-template.r.a-filter-menu-closes · A filter menu closes four ways
**When** a filter menu is open and the person clicks outside it, presses Escape, clicks the filter again or opens another filter, **the system shall** close it, keeping its ticks.

```rule
id: legal-template.r.a-filter-menu-closes
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.opening-owner-closes-type]
sources:
  - pm:request-2026-11-26-templates.md "A menu closes on a click outside, Escape, a second click on the filter, or another filter opening."
```

```example
id: legal-template.x.opening-owner-closes-type
rules: [legal-template.r.a-filter-menu-closes]
case: keyboard
states: []
given:
  - the Type menu is open with Master Services Agreement ticked
when: Roger clicks Owner
then:
  - the Type menu closes and still reads "Type: Master Services Agreement"; the Owner menu opens
proof: none
```

#### legal-template.r.an-added-filter-left-empty-goes · + Add offers Jurisdiction and Last updated; one left empty goes
**When** a person picks Jurisdiction or Last updated from + Add, **the system shall** add that filter to the bar and open it, offer under + Add only the filters not yet on the bar, and take the filter off the bar again when it closes with nothing chosen.

```rule
id: legal-template.r.an-added-filter-left-empty-goes
ears: event
uses: [legal-template.f.jurisdiction, legal-template.f.last-updated]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.jurisdiction-added-and-closed]
sources:
  - pm:request-2026-11-26-templates.md "Offers the filters not yet on the bar: **Jurisdiction** and **Last updated**. Picking one adds it to the bar and opens it; closing it with nothing chosen takes it off again."
```

```example
id: legal-template.x.jurisdiction-added-and-closed
rules: [legal-template.r.an-added-filter-left-empty-goes]
case: empty-input
states: []
given:
  - the bar holds Type, Owner and Language
when: Roger picks + Add → Jurisdiction, then presses Escape without ticking
then:
  - Jurisdiction appears open on the bar, then goes again; + Add still offers Jurisdiction and Last updated
proof: none
```

#### legal-template.r.the-custom-range-calendar · Last updated: the windows and the custom range
**When** a person opens Last updated, **the system shall** give the windows This week, This month, Past 3 months and Older, then Custom range…: a calendar in the menu with weeks from Monday, where the start is clicked first and the end second, its hint going "Pick a start date" → "<start> – pick an end" → "<start> – <end>", with Back and Apply (Apply off until both ends are set), and the filter showing a range of two or more days as "3–17 Nov", or "28 Oct – 3 Nov" across two months, and a range whose start and end are the same day as that single day, "3 Dec", never "3–3 Dec".

```rule
id: legal-template.r.the-custom-range-calendar
ears: event
uses: [legal-template.f.last-updated]
cases: [time]
states: []
status: decided
decision: dec.2026-12-02.a-one-day-range-reads-its-day
questions: []
examples: [legal-template.x.three-to-seventeen-november, legal-template.x.one-day-range]
sources:
  - pm:request-2026-11-26-templates.md "This week · This month · Past 3 months · Older · **Custom range…** (a calendar in the menu, Monday first: first click the start, second the end,"
  - pm:request-2026-11-26-templates.md "Pick a start date"
  - pm:request-2026-11-26-templates.md "<start> – pick an end"
  - pm:request-2026-11-26-templates.md "Apply off until both ends are picked). A range reads"
  - pm:request-2026-12-02-lb-1780-one-day-range.md "the first option: a one-day range reads its single day"
```

```example
id: legal-template.x.one-day-range
rules: [legal-template.r.the-custom-range-calendar]
case: time
states: []
given:
  - Roger opens Last updated → Custom range…
when: he clicks 3 Dec, then 3 Dec again, then Apply
then:
  - the calendar reads "Pick a start date", then "3 Dec – pick an end" with Apply off, then "3 Dec – 3 Dec" with Apply on
  - the filter reads "3 Dec", with the day once, and the table shows the templates last updated on 3 Dec
proof: none
```

```example
id: legal-template.x.three-to-seventeen-november
rules: [legal-template.r.the-custom-range-calendar]
case: time
states: []
given:
  - Roger opens Last updated → Custom range…
when: he clicks 3 Nov, then 17 Nov, then Apply
then:
  - the calendar reads "Pick a start date", then "3 Nov – pick an end" with Apply off, then "3 Nov – 17 Nov" with Apply on
  - the filter reads "3–17 Nov" and the table shows the templates last updated in that range
proof: none
```

#### legal-template.r.clear-filters-keeps-view-search-group-and-sort · Clear filters keeps the view, search, grouping and sort
**When** any filter is set, **the system shall** show Clear filters, and when it is pressed empty every filter while keeping the status view, the search, the grouping and the sort.

```rule
id: legal-template.r.clear-filters-keeps-view-search-group-and-sort
ears: event
uses: []
cases: [filter-cleared]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.clear-keeps-published-and-nda]
sources:
  - pm:request-2026-11-26-templates.md "Appears once any filter is set; empties every filter. It keeps the status view, search, grouping and sort."
```

```example
id: legal-template.x.clear-keeps-published-and-nda
rules: [legal-template.r.clear-filters-keeps-view-search-group-and-sort]
case: filter-cleared
states: []
given:
  - the view is Published, the search is "nda", the table is grouped by Type and sorted by Name, and "Type: Master Services Agreement" and "Language: German" are set
when: Roger presses Clear filters
then:
  - Type and Language are empty; Published, "nda", the grouping and the sort stay
  - Clear filters goes away
proof: none
```

#### legal-template.r.the-list-counts-follow-the-other-narrowing · The list's counts follow Intake's
**While** a filter or an added filter is set on the Templates list, **the system shall** count as the Intake list counts (legal-request.r.the-intake-list-counts-what-the-server-counts): beside each view of the status view, in each Status group heading and beside each filter choice, the total that a one-row read of that view, with the filters ticked now, states, of the templates the person may see and no deleted one, and draws each number while it loads, and before its first answer, as that Intake rule does.

```rule
id: legal-template.r.the-list-counts-follow-the-other-narrowing
ears: state
uses: [legal-template.c.may-see, legal-template.r.the-status-view-counts, legal-template.r.grouped-headings-and-their-order, legal-template.r.a-filter-offers-only-values-in-use-with-counts, legal-request.r.the-intake-list-counts-what-the-server-counts]
cases: [figures]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.counts-with-the-type-filter-on]
sources:
  - pm:request-2026-11-26-templates.md "A single-choice menu: **All Status** (default), **Draft**, **Published**, **Archived**, each with its mark and a count. A search box sits at the top of the menu."
  - pm:request-2026-11-26-templates.md "different filters, the status view and the search combine with AND."
  - pm:answers.md "follow intake"
```

The same number shows in three places, the status view, a Status group's heading and the filter
values, from three rules; the request does not say whether the filters narrow them, so the answer of
2026-11-27 ("follow intake") takes Intake's rule as it stands, and adds nothing to it.

```example
id: legal-template.x.counts-with-the-type-filter-on
rules: [legal-template.r.the-list-counts-follow-the-other-narrowing]
case: figures
states: [legal-template.s.draft, legal-template.s.published]
given:
  - Roger may see 3 Published and 2 Draft templates; 2 of the Published and 1 of the Drafts are MSAs
when: Roger ticks Master Services Agreement in the Type filter and groups the list by Status
then:
  - the status view reads All Status 3, Draft 1, Published 2 and Archived 0
  - the Draft heading reads 1 and the Published heading 2
  - until the counts answer, each of those places keeps the number it had before the tick (All Status 5, Draft 2, Published 3, Archived 0), drawn faint, as Intake's list does; 0 shows only on a list whose counts have never answered
  - read back: Roger reloads the list with Master Services Agreement still ticked; the status view again reads All Status 3, Draft 1, Published 2 and Archived 0
proof: none
```

#### legal-template.r.grouped-headings-and-their-order · Grouping: one level, headings that fold, and their order
**When** a person picks Status, Type, Owner, Language or Jurisdiction under Group By, **the system shall** group the table one level deep, with a heading per value showing its mark, its name ("None" when empty) and its count that folds or opens on a click, Status groups in the order Draft, Published, Archived, Language groups with English first, and the rest A to Z; No grouping is the default.

```rule
id: legal-template.r.grouped-headings-and-their-order
ears: event
uses: [legal-template.f.status, legal-template.f.type, legal-template.f.owner, legal-template.f.language, legal-template.f.jurisdiction]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.grouped-by-jurisdiction]
sources:
  - pm:request-2026-11-26-templates.md "An icon button; menu: **No grouping**, **Status**, **Type**, **Owner**, **Language**, **Jurisdiction**. One level only. Default: no grouping."
  - pm:request-2026-11-26-templates.md "Grouped, the table shows a heading per value with its mark, name ("
  - pm:request-2026-11-26-templates.md "and count; clicking a heading folds or opens it. Status groups follow Draft, Published, Archived; Language puts English first; the rest A–Z."
```

```example
id: legal-template.x.grouped-by-jurisdiction
rules: [legal-template.r.grouped-headings-and-their-order]
case: figures
states: []
given:
  - Roger may see 2 templates for Germany, 3 for the UK, and 1 with no jurisdiction
when: he groups by Jurisdiction and clicks the Germany heading
then:
  - headings read Germany 2, None 1, United Kingdom 3, A to Z with None by its name
  - the Germany group folds
proof: none
```

#### legal-template.r.the-default-columns · The default and added columns
**The system shall** show the columns Name (always first, never hidden), Status, Version, Owner and Last updated by default, and let a person add Type, Jurisdiction, Language and Fields (a count), reorder the shown ones by dragging, hide one with ×, and go back with Reset to default once changed.

```rule
id: legal-template.r.the-default-columns
ears: ubiquitous
uses: [legal-template.f.title, legal-template.f.status, legal-template.f.owner, legal-template.f.last-updated, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out
questions: []
examples: [legal-template.x.adding-drafts-made]
sources:
  - pm:answers.md "C: remove both"
  - pm:request-2026-11-26-templates.md "Default columns, in order: **Name** (always first, cannot be hidden) · **Status** · **Version** · **Owner** · **Last updated**."
  - pm:request-2026-11-26-templates.md "Can be added: **Type**, **Jurisdiction**, **Language**, **Fields** (count), **Drafts made**."
  - pm:request-2026-11-26-templates.md "The Columns menu lists shown columns (drag to reorder; × to hide), then"
  - pm:request-2026-11-26-templates.md "with the hidden ones, and **Reset to default** once changed."
```

```example
id: legal-template.x.adding-drafts-made
rules: [legal-template.r.the-default-columns]
case: n/a: an always-true rule, not a case
states: []
given:
  - Roger sees the five default columns
when: he opens Columns and reads Add a column, then adds Fields and drags it after Name
then:
  - Add a column lists Type, Jurisdiction, Language and Fields, and no Drafts made
  - the table shows Name, Fields, Status, Version, Owner, Last updated, and Reset to default appears
  - Name has no ×
proof: none
```

#### legal-template.r.the-column-choice-is-kept-for-the-person · The column choice is kept for the person
**When** a person changes the shown columns or their order, **the system shall** keep that choice on the server for that person, so their next visit to Templates shows it on any device, until they change it or press Reset to default.

```rule
id: legal-template.r.the-column-choice-is-kept-for-the-person
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.drafts-made-is-still-there-tomorrow]
sources:
  - pm:request-2026-11-26-templates.md "The choice is kept for the person."
  - pm:answers.md "on the server, per person, so they follow the person"
```

```example
id: legal-template.x.drafts-made-is-still-there-tomorrow
rules: [legal-template.r.the-column-choice-is-kept-for-the-person]
case: n/a: an always-true rule, not a case
states: []
given:
  - Roger added Fields yesterday
when: he opens Templates today
then:
  - Fields is still shown; Grace's list is unchanged by it
proof: none
```

#### legal-template.r.search-matches-name-type-owner-description-and-language · Search matches name, type, owner, description and language
**When** a person types in Search templates, **the system shall** match the template's name, type, owner, description and language, upper and lower case the same, running as the Intake list's search does (feat.intake-list.scope.search).

```rule
id: legal-template.r.search-matches-name-type-owner-description-and-language
ears: event
uses: [legal-template.f.title, legal-template.f.type, legal-template.f.owner, legal-template.f.description, legal-template.f.language]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.search-finds-a-description]
sources:
  - pm:request-2026-11-26-templates.md "Matches the template's **name, type, owner, description and language**, upper and lower case the same. It runs as Intake's search does (section 8)."
```

```example
id: legal-template.x.search-finds-a-description
rules: [legal-template.r.search-matches-name-type-owner-description-and-language]
case: n/a: an always-true rule, not a case
states: []
given:
  - "Vendor MSA" has the description "For suppliers who process our data"
when: Roger searches "SUPPLIERS"
then:
  - "Vendor MSA" is in the result
proof: none
```

#### legal-template.r.escape-clears-search-and-clear-filters-keeps-it · Escape clears the search; Clear filters keeps it
**When** Escape is pressed in the search box, **the system shall** clear the search; the search combines with the filters by AND, and Clear filters does not clear it.

```rule
id: legal-template.r.escape-clears-search-and-clear-filters-keeps-it
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.escape-empties-nda]
sources:
  - pm:request-2026-11-26-templates.md "Escape clears it. Search combines with the filters (AND); Clear filters does not clear it."
```

```example
id: legal-template.x.escape-empties-nda
rules: [legal-template.r.escape-clears-search-and-clear-filters-keeps-it]
case: keyboard
states: []
given:
  - the search holds "nda" and "Type: Mutual Non-Disclosure Agreement" is set
when: Roger presses Clear filters, then Escape in the search box
then:
  - after Clear filters the search still holds "nda"; after Escape it is empty
proof: none
```

#### legal-template.r.dates-in-the-list · Dates in the list
**The system shall** show a date in the list as "Today, 14:05", "Yesterday, 09:10" or "24 Sep", with the year when it is not this year.

```rule
id: legal-template.r.dates-in-the-list
ears: ubiquitous
uses: [legal-template.f.last-updated]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.four-dates]
sources:
  - pm:request-2026-11-26-templates.md "Yesterday, 09:10"
  - pm:request-2026-11-26-templates.md "with the year when it is not this year."
```

```example
id: legal-template.x.four-dates
rules: [legal-template.r.dates-in-the-list]
case: time
states: []
given:
  - today is 27 Nov 2026; four templates were last updated today at 14:05, yesterday at 09:10, on 24 Sep 2026 and on 2 Mar 2025
when: Roger opens the list
then:
  - Last updated reads "Today, 14:05", "Yesterday, 09:10", "24 Sep" and "2 Mar 2025"
proof: none
```

#### legal-template.r.dates-on-the-template-page · Dates on the template page
**The system shall** show every date on the template page as "DD Mon YYYY", the day padded to two digits, as "02 Dec 2026".

```rule
id: legal-template.r.dates-on-the-template-page
ears: ubiquitous
uses: [legal-template.f.created-on, legal-template.f.last-updated]
cases: [time]
states: []
status: decided
decision: dec.2026-12-02.the-versions-list-shows-no-draft-and-dates-carry-a-leading-zero
questions: []
examples: [legal-template.x.created-5-sep-2026]
sources:
  - pm:request-2026-12-02-templates-versions-list.md "day with a leading zero, short month, full year, for example '02 Dec 2026'"
  - pm:request-2026-11-26-templates.md "D Mon YYYY"
```

```example
id: legal-template.x.created-5-sep-2026
rules: [legal-template.r.dates-on-the-template-page]
case: time
states: []
given:
  - "Mutual NDA (UK)" was made on 05 Sep 2026 and last updated today
when: Roger opens Details
then:
  - Created reads "05 Sep 2026" and Last updated reads today's date the same way
proof: none
```

#### legal-template.r.the-version-cell · The Version cell
**The system shall** show in a row's Version cell the number of the version in use, the last published one, "v4", even when Clavia has saved a newer one; for a template never published, the newest version's number Clavia saved, or "v1" when it saved none.

```rule
id: legal-template.r.the-version-cell
ears: ubiquitous
uses: [legal-template.f.versions]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.v4-and-v1]
sources:
  - pm:request-2026-11-26-templates.md "A new template's draft is **v1**."
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

```example
id: legal-template.x.v4-and-v1
rules: [legal-template.r.the-version-cell]
case: figures
states: [legal-template.s.published, legal-template.s.draft]
given:
  - "Mutual NDA (UK)" is Published at v4, and Clavia has since saved v5 on Roger's ask; "DPA (EU)" was never published and Clavia saved no version of it
when: Roger opens the list
then:
  - the Version cells read v4 and v1
proof: none
```

#### legal-template.r.the-version-detail · The Version row in Details
**The system shall** show in Details' Version row the last published version, "v4", or "vN · v4 published" when the template has unpublished changes, N being the newest version Clavia saved while the draft is as that version stands ("v6 · v4 published" after Clavia saved v5 and v6), and otherwise the next number (legal-template-version.publish.r.changes-by-hand-after-a-clavia-version); for a template never published, "v1", or the newest version Clavia saved. Someone who sees only the published version, not the draft (legal-template.c.may-see-the-draft), reads only that version, "v4", and never a number Clavia saved after it (legal-template-version.r.who-sees-a-clavia-version).

```rule
id: legal-template.r.the-version-detail
ears: ubiquitous
uses: [legal-template.f.versions, legal-template.c.has-unpublished-changes, legal-template.c.may-see-the-draft]
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.v5-v4-published, legal-template.x.priya-reads-v4-in-details]
sources:
  - pm:request-2026-11-26-templates.md "After v1 is published, the first change starts **v2** as unpublished changes."
  - pm:request-2026-11-26-templates.md "A new template's draft is **v1**."
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

```example
id: legal-template.x.v5-v4-published
rules: [legal-template.r.the-version-detail]
case: figures
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4
when: Roger changes clause 4 by hand, then opens Details
then:
  - Version reads "v5 · v4 published"
proof: none
```

```example
id: legal-template.x.priya-reads-v4-in-details
rules: [legal-template.r.the-version-detail]
case: figures
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published at v4, and Clavia has saved v5 and v6 on Roger's asks; Priya, Non-legal, is on no share list of it
when: Priya opens the template and its Details tab
then:
  - Version reads "v4", with no "v6 · v4 published", and Versions ▸ lists v4 to v1 only
  - read back: Roger opens the same Details tab; it reads "v6 · v4 published"
proof: none
```

#### legal-template.r.long-text-is-cut-and-shown-on-hover · Long text is cut, and shown in full on hover
**The system shall** cut text that does not fit a cell with "…" and show it in full on hover.

```rule
id: legal-template.r.long-text-is-cut-and-shown-on-hover
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.a-long-name]
sources:
  - pm:request-2026-11-26-templates.md "Text that does not fit is cut with"
  - pm:request-2026-11-26-templates.md "and shows in full on hover."
```

```example
id: legal-template.x.a-long-name
rules: [legal-template.r.long-text-is-cut-and-shown-on-hover]
case: n/a: an always-true rule, not a case
states: []
given:
  - a template is named "Master Services Agreement for Cloud Hosting Customers in the European Union"
when: Roger points at its Name cell
then:
  - the cell reads "Master Services Agreement for Cloud…" and the hover shows the whole name
proof: none
```

#### legal-template.r.a-new-template-is-highlighted-once · A template just made is highlighted once
**When** a template is just made, by Clavia, by Clone or by an Undo that puts it back, **the system shall** highlight its row once: Clavia's at the top of the list, a clone's under the original, and one put back where it was.

```rule
id: legal-template.r.a-new-template-is-highlighted-once
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
remembers: the list in the person's open tab, until the next reload
examples: [legal-template.x.a-clone-under-its-original]
sources:
  - pm:request-2026-11-26-templates.md "A template just made (by Clavia, Clone or an Undo) is highlighted once."
  - pm:request-2026-11-26-templates.md "It is placed under the original and highlighted; the page stays on the list."
```

```example
id: legal-template.x.a-clone-under-its-original
rules: [legal-template.r.a-new-template-is-highlighted-once]
case: n/a: an always-true rule, not a case
states: [legal-template.s.draft]
given:
  - Grace clones "Vendor MSA" from its row
when: the clone is made
then:
  - "Vendor MSA (copy)" sits under "Vendor MSA", highlighted once, and the page stays on the list
proof: none
```

#### legal-template.r.the-list-sorts-newest-updated-first · The list sorts by Last updated, newest first
**The system shall** sort the Templates list by Last updated, newest first, until the person sorts by a heading.

```rule
id: legal-template.r.the-list-sorts-newest-updated-first
ears: ubiquitous
uses: [legal-template.f.last-updated]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.todays-change-on-top]
sources:
  - pm:request-2026-11-26-templates.md "**Default: Last updated, newest first.**"
```

```example
id: legal-template.x.todays-change-on-top
rules: [legal-template.r.the-list-sorts-newest-updated-first]
case: n/a: an always-true rule, not a case
states: []
given:
  - "DPA (EU)" was changed today and "Vendor MSA" yesterday
when: Roger opens Templates
then:
  - "DPA (EU)" is above "Vendor MSA"
proof: none
```

#### legal-template.r.every-heading-sorts · Every column heading sorts
**When** a person clicks a column heading, **the system shall** sort by it, A to Z on the first click (newest first for dates, largest first for numbers) and reversed on the second, with Status sorting Draft, Published, Archived.

```rule
id: legal-template.r.every-heading-sorts
ears: event
uses: [legal-template.f.status]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.sort-by-drafts-made]
sources:
  - pm:request-2026-11-26-templates.md "Every column heading sorts; first click A→Z (newest first for dates, largest first for numbers), second click reverses. Status sorts Draft, Published, Archived."
```

```example
id: legal-template.x.sort-by-drafts-made
rules: [legal-template.r.every-heading-sorts]
case: n/a: an always-true rule, not a case
states: []
given:
  - Fields is shown, with counts 12, 0 and 3
when: Roger clicks its heading twice
then:
  - the first click shows 12, 3, 0; the second 0, 3, 12
proof: none
```

#### legal-template.r.empty-no-templates-yet · No templates at all
**While** the person may see no template at all, **the system shall** show "No templates yet." with New Template for Legal roles.

```rule
id: legal-template.r.empty-no-templates-yet
ears: state
uses: [legal-template.c.may-see, legal-template.c.may-create]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.a-new-company]
sources:
  - pm:request-2026-11-26-templates.md "No templates yet."
  - pm:request-2026-11-26-templates.md "with New Template for Legal roles."
```

```example
id: legal-template.x.a-new-company
rules: [legal-template.r.empty-no-templates-yet]
case: empty-input
states: []
given:
  - no template exists yet
when: Grace (Legal Senior) and Priya (Non-legal) open Templates
then:
  - both see "No templates yet."; only Grace sees New Template with it
proof: none
```

#### legal-template.r.empty-nothing-under-a-status · A status view with nothing in it
**While** the chosen status view holds no template the person may see, **the system shall** show "Nothing under <Status>.".

```rule
id: legal-template.r.empty-nothing-under-a-status
ears: state
uses: [legal-template.f.status]
cases: [empty-input]
states: [legal-template.s.archived]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.nothing-under-archived]
sources:
  - pm:request-2026-11-26-templates.md "Nothing under <Status>."
```

```example
id: legal-template.x.nothing-under-archived
rules: [legal-template.r.empty-nothing-under-a-status]
case: empty-input
states: [legal-template.s.archived]
given:
  - no template is Archived
when: Roger picks Archived in the status view
then:
  - the table reads "Nothing under Archived."
proof: none
```

#### legal-template.r.empty-no-templates-match-these-filters · Filters on, nothing matches
**While** filters are set and no template matches them, **the system shall** show "No templates match these filters" and "Take a filter off, or clear them all to see every template." with Clear filters.

```rule
id: legal-template.r.empty-no-templates-match-these-filters
ears: state
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.dpa-in-french]
sources:
  - pm:request-2026-11-26-templates.md "No templates match these filters"
  - pm:request-2026-11-26-templates.md "Take a filter off, or clear them all to see every template."
```

```example
id: legal-template.x.dpa-in-french
rules: [legal-template.r.empty-no-templates-match-these-filters]
case: empty-input
states: []
given:
  - no template is a DPA in French
when: Roger sets "Type: Data Processing Agreement" and "Language: French"
then:
  - the table reads "No templates match these filters" with the line under it and Clear filters
proof: none
```

#### legal-template.r.empty-nothing-matches-the-search · Search, nothing matches
**While** a search finds no template, **the system shall** show "Nothing matches “<text>”" and "Try another word, or clear the search.".

```rule
id: legal-template.r.empty-nothing-matches-the-search
ears: state
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.search-for-lease]
sources:
  - pm:request-2026-11-26-templates.md "Nothing matches “<text>”"
  - pm:request-2026-11-26-templates.md "Try another word, or clear the search."
```

```example
id: legal-template.x.search-for-lease
rules: [legal-template.r.empty-nothing-matches-the-search]
case: empty-input
states: []
given:
  - no template mentions a lease
when: Roger searches "lease"
then:
  - the table reads "Nothing matches “lease”" and "Try another word, or clear the search."
proof: none
```

### The template page

#### legal-template.r.the-template-page-has-its-own-address · The template page has its own address
**When** a person opens a template from its row, with Enter on a focused row, or with ⋯ → Open, **the system shall** show the template page full page over the list, with the navigation still shown, at an address of its own, so a link opens it directly; a click on a row's ⋯ or Status button does not open it.

```rule
id: legal-template.r.the-template-page-has-its-own-address
ears: event
uses: [legal-template.f.key]
cases: [direct-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.a-pasted-link]
sources:
  - pm:request-2026-11-26-templates.md "Opens from a row, Enter on a row, or ⋯ → Open, full page over the list; the navigation stays. It has its own address, so a link opens it directly."
  - pm:request-2026-11-26-templates.md "Clicking a row (not its ⋯ or Status button) or Enter on a focused row opens the template page."
```

```example
id: legal-template.x.a-pasted-link
rules: [legal-template.r.the-template-page-has-its-own-address]
case: direct-link
states: [legal-template.s.published]
given:
  - Roger copied the link of "Mutual NDA (UK)" from Share
when: Grace pastes it into a new tab
then:
  - the template page opens straight away, with the navigation shown
proof: none
```

#### legal-template.r.the-list-comes-back-as-it-was · Back to the list brings it back as it was
**When** a person leaves the template page with ‹ ("Back to Templates"), × ("Close") or Escape, **the system shall** show the list as it was: its status view, filters, search, grouping and sort.

```rule
id: legal-template.r.the-list-comes-back-as-it-was
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.back-to-grouped-published]
sources:
  - pm:request-2026-11-26-templates.md "The list comes back as it was (view, filters, search, grouping, sort)."
  - pm:request-2026-11-26-templates.md "Back to Templates"
```

```example
id: legal-template.x.back-to-grouped-published
rules: [legal-template.r.the-list-comes-back-as-it-was]
case: keyboard
states: []
given:
  - the list is on Published, grouped by Type, with "Type: Master Services Agreement" set and the search "vendor"
when: Roger opens "Vendor MSA", then presses Escape
then:
  - the list shows Published, grouped by Type, "Type: Master Services Agreement" and "vendor", as before
proof: none
```

#### legal-template.r.a-dialog-while-its-call-runs · A dialog while its call runs, and after
**While** a Delete, Clone, Share, Upload or Extract dialog, or the Publish box, waits for the answer to its call, **the system shall** turn its main button off and show that it is working, close the dialog when the answer comes, keep it open with its message when the call is refused, and show the change on the screen behind, a new or restored row highlighted once.

```rule
id: legal-template.r.a-dialog-while-its-call-runs
ears: state
uses: []
cases: [dialogs]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.the-clone-dialog-waits]
sources:
  - pm:answers.md "the main button turns off and shows it is working; the dialog closes when the answer comes; a refusal keeps it open with its message; the screen behind shows the change, a new or restored row highlighted once"
```

```example
id: legal-template.x.the-clone-dialog-waits
rules: [legal-template.r.a-dialog-while-its-call-runs]
case: dialogs
states: []
given:
  - Roger presses Clone in the Clone dialog for "Mutual NDA (UK)"
when: the server takes two seconds to answer
then:
  - Clone is off and shows it is working; the dialog closes when the answer comes, and the copy's row is highlighted once in the list behind
proof: none
```

#### legal-template.r.the-template-page-loads-in-pieces · The template page loads in pieces
**When** the template page opens, **the system shall** draw the frame and the wording first, with a still placeholder in the side panel, the Comments count and the Versions list until each of their reads answers; a read that fails shows "Couldn't load" in its own place with Try again, and the rest of the page stays.

```rule
id: legal-template.r.the-template-page-loads-in-pieces
ears: event
uses: []
cases: [before-first-answer, loads-in-pieces, partly-loaded, piece-fails]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.the-versions-read-fails]
sources:
  - pm:answers.md "the frame and the wording first, with a still placeholder in the side panel, the Comments count and the Versions list until each read answers; a read that fails shows Couldn't load in its own place with Try again, and the rest stays"
```

```example
id: legal-template.x.the-versions-read-fails
rules: [legal-template.r.the-template-page-loads-in-pieces]
case: piece-fails
states: []
given:
  - Roger opens "Mutual NDA (UK)", and the read of its versions fails
when: the page has drawn
then:
  - the wording and the side panel show; the Versions list reads Couldn't load with Try again, and pressing it lists the versions
proof: none
```

#### legal-template.r.the-keys-follow-the-intake-list · The keys work as on the Intake list
**When** a person uses the keyboard on the Templates screens, **the system shall** work as the Intake list does: Tab reaches each control; ↑ ↓ move in a menu or list, Enter or Space picks, and Escape closes it, with focus going back to the control that opened it; in a dialog or box Enter presses its main button and Escape cancels; the arrow keys move between days in the calendar; and Undo is reached by Tab while its message shows.

```rule
id: legal-template.r.the-keys-follow-the-intake-list
ears: event
uses: [legal-template.r.escape-closes-the-innermost-first]
cases: [keyboard]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.roger-picks-a-status-with-the-keys]
sources:
  - pm:answers.md "as the Intake list does: Tab reaches each control"
  - pm:answers.md "in a dialog or box Enter presses its main button and Escape cancels; arrow keys move between days in the calendar; Undo is reached by Tab while its message shows"
```

```example
id: legal-template.x.roger-picks-a-status-with-the-keys
rules: [legal-template.r.the-keys-follow-the-intake-list]
case: keyboard
states: []
given:
  - Roger tabs to the status view on the Templates list
when: he presses Enter, ↓ twice, Enter, then opens it again and presses Escape
then:
  - the menu opens, Published is picked, and after Escape the menu closes with focus back on the status view
proof: none
```

#### legal-template.r.escape-closes-the-innermost-first · Escape closes the innermost first
**When** Escape is pressed on the template page while a menu, an editor, a picker or a dialog is open, or a field is selected, **the system shall** close that one first, or unselect the field, and leave the page only when nothing else is open.

```rule
id: legal-template.r.escape-closes-the-innermost-first
ears: event
uses: []
cases: [keyboard]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.three-escapes]
sources:
  - pm:request-2026-11-26-templates.md "If a menu, an editor, a picker or a dialog is open, Escape closes that first; with a field selected, Escape unselects it first."
```

```example
id: legal-template.x.three-escapes
rules: [legal-template.r.escape-closes-the-innermost-first]
case: keyboard
states: []
given:
  - Roger has Counterparty selected and the field list open at the cursor
when: he presses Escape three times
then:
  - the first closes the field list, the second unselects Counterparty, the third goes back to the list
proof: none
```

#### legal-template.r.a-deleted-templates-link-says-so · A deleted template's link says so
**When** a person opens a link to a template that has been deleted, **the system shall** show "This template has been deleted." (conv.deleted-link.r.a-deleted-link-reads-as-deleted).

```rule
id: legal-template.r.a-deleted-templates-link-says-so
ears: event
uses: [conv.deleted-link.r.a-deleted-link-reads-as-deleted]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.an-old-link-to-old-msa]
sources:
  - pm:request-2026-11-26-templates.md "This template has been deleted."
```

```example
id: legal-template.x.an-old-link-to-old-msa
rules: [legal-template.r.a-deleted-templates-link-says-so]
case: deleted-link
states: []
given:
  - "Old MSA" was deleted, and the Undo message has gone
when: Grace opens a link to it from an old chat
then:
  - the page says "This template has been deleted."
proof: none
```

#### legal-template.r.a-draft-you-may-not-see-says-ask-the-owner · A draft you may not see says to ask its owner
**When** a person opens a link to a template they may not see, **the system shall** show "You don't have access to this template. Ask its owner to share it." and show nothing of the template, its name included.

```rule
id: legal-template.r.a-draft-you-may-not-see-says-ask-the-owner
ears: event
uses: [legal-template.c.may-see]
cases: [who-may]
states: [legal-template.s.draft]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.nora-opens-graces-draft]
sources:
  - pm:request-2026-11-26-templates.md "to a draft the person may not see,"
  - pm:request-2026-11-26-templates.md "You don't have access to this template. Ask its owner to share it."
```

```example
id: legal-template.x.nora-opens-graces-draft
rules: [legal-template.r.a-draft-you-may-not-see-says-ask-the-owner]
case: who-may
states: [legal-template.s.draft]
given:
  - Grace's Draft "SoW (US)" is shared with no one
  - actor.link-guesser is Nora, a Legal Junior, who has its address
when: Nora opens it
then:
  - the page says "You don't have access to this template. Ask its owner to share it." and shows no name or wording
proof: none
```

#### legal-template.r.the-side-panel · The side panel and its three tabs
**The system shall** show on the template page's left a side panel with three tabs, Fields, Details and Activity, with no counts, that can be widened or narrowed by dragging its edge (a double-click resets it) and hidden or shown with the round knob on its edge ("Hide Side Panel" / "Show Side Panel").

```rule
id: legal-template.r.the-side-panel
ears: ubiquitous
uses: [legal-template.f.field-list]
cases: [figures]
states: []
status: decided
decision: dec.2026-12-02.template-side-tabs-show-no-counts
questions: []
examples: [legal-template.x.a-wider-panel]
sources:
  - pm:request-2026-11-26-templates.md "the side panel with three tabs"
  - pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "Follow the design"
  - pm:request-2026-11-26-templates.md "It can be widened or narrowed by dragging its edge (double-click resets) and hidden with the round knob on its edge"
  - pm:request-2026-11-26-templates.md "Hide Side Panel"
```

The request of 26 Nov had the tabs read "Fields (N)" and "Activity (N)"; Hitansh Chandra answered on
2026-12-02 to follow the design, whose tabs carry no counts (dec.2026-12-02.template-side-tabs-show-no-counts).

```example
id: legal-template.x.a-wider-panel
rules: [legal-template.r.the-side-panel]
case: figures
states: []
given:
  - "Mutual NDA (UK)" has 7 fields and 23 activity lines
when: Roger drags the panel's edge out, double-clicks it, then presses the knob
then:
  - the tabs read "Fields", "Details", "Activity", with no counts
  - the panel widens, goes back to its first width, then hides, and the knob reads "Show Side Panel"
proof: none
```

#### legal-template.r.one-side-open-at-a-time · One side open at a time
**When** the Comments pane opens, **the system shall** fold the side panel, and bring the side panel back when Comments closes.

```rule
id: legal-template.r.one-side-open-at-a-time
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.comments-fold-the-panel]
sources:
  - pm:request-2026-11-26-templates.md "Only one side is open at a time: opening Comments folds the side panel; closing it brings the panel back."
```

```example
id: legal-template.x.comments-fold-the-panel
rules: [legal-template.r.one-side-open-at-a-time]
case: n/a: an always-true rule, not a case
states: []
given:
  - the side panel is open on Fields
when: Roger presses Comments, then × on the pane
then:
  - the side panel folds while Comments shows, then comes back on Fields
proof: none
```

#### legal-template.r.the-hint-hides-for-good-for-that-person · (removed) The hint hides for good, for that person
Removed on 2026-12-03 by dec.2026-12-03.template-page-has-no-typing-hint: the template page shows no typing hint, so there is nothing to hide. As it was: **When** a person presses × on the hint "Type [Field name] anywhere to add a placeholder." above the wording, **the system shall** hide it for good for that person, on every template and on any device, keeping the choice on the server, and keep showing it to everyone else.

```rule
id: legal-template.r.the-hint-hides-for-good-for-that-person
ears: event
uses: []
cases: []
states: []
status: removed
decision: dec.2026-12-03.template-page-has-no-typing-hint
questions: []
examples: [legal-template.x.roger-hides-the-hint]
sources:
  - pm:request-2026-11-26-templates.md "Type [Field name] anywhere to add a placeholder."
  - pm:request-2026-11-26-templates.md "(hides it for good, for that person)."
  - pm:answers.md "on the server, per person, so they follow the person"
```

```example
id: legal-template.x.roger-hides-the-hint
rules: [legal-template.r.the-hint-hides-for-good-for-that-person]
case: n/a: an always-true rule, not a case
states: []
given:
  - Roger sees the hint on "Mutual NDA (UK)"
when: he presses ×, then opens "Vendor MSA" the next day
then:
  - no hint shows to Roger on either; Grace still sees it
proof: none
```

#### legal-template.r.activity-lines-newest-first · Activity: one line per event, newest first
**The system shall** show in the Activity tab one line per event of the template, newest first, each with the person's face, who ("You" for the person reading), what happened and when, and version numbers as small "vN" tags.

```rule
id: legal-template.r.activity-lines-newest-first
ears: ubiquitous
uses: []
cases: [figures]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.published-then-opened]
sources:
  - pm:request-2026-11-26-templates.md "One line per event, newest first: face, who ("
  - pm:request-2026-11-26-templates.md "for the person reading), what, when; version numbers as small"
```

```example
id: legal-template.x.published-then-opened
rules: [legal-template.r.activity-lines-newest-first]
case: figures
states: [legal-template.s.published]
given:
  - Roger published v4, then Matt commented on clause 4
when: Roger opens Activity
then:
  - the first line is Matt's "commented", the second reads "You published v4" with v4 as a tag
proof: none
```

#### legal-template.r.who-sees-activity · Who sees a template's Activity tab
**While** a person may see a template, **when** they open its side panel, **the system shall** show the Activity tab and its lines only when they may see the draft (the owner, a Legal Admin, or a person on its share list); a person who sees only the published version gets no Activity tab.

```rule
id: legal-template.r.who-sees-activity
ears: complex
uses: [legal-template.c.may-see, legal-template.c.may-see-the-draft, legal-template.f.shared-with, legal-template.r.activity-lines-newest-first]
cases: [who-may]
states: [legal-template.s.published]
status: decided
decision: dec.2026-11-27.only-who-sees-the-draft-sees-activity
questions: []
examples: [legal-template.x.priya-opens-a-published-template-side-panel]
sources:
  - pm:request-2026-11-26-templates.md "Events: created the template (and how"
  - pm:request-2026-11-26-templates.md "made a draft for <counterparty>; cloned this from <name>; commented."
  - pm:request-2026-11-26-templates.md "Published templates are visible to everyone whatever the sharing; sharing decides who sees and works on the **draft**."
  - pm:answers.md "only the owner, Legal Admins and the people on its share list, who see the draft"
```

The request lists every Activity event and says a Published template is seen by everyone, but not who
reads its Activity. Its lines named counterparties a draft was made for ("made a draft for
<counterparty>", a line taken out on 2026-11-28 by dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out) and name suggestions, which only those who see the draft see
(legal-template-suggestion.r.who-sees-the-marks), so who reads it was a privacy door. Hitansh Chandra
decided it on 2026-11-27 (dec.2026-11-27.only-who-sees-the-draft-sees-activity): only those who see the draft.

```example
id: legal-template.x.priya-opens-a-published-template-side-panel
rules: [legal-template.r.who-sees-activity]
case: who-may
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published, and Matt Rivera, an Editor, has a suggestion waiting
  - Priya, Non-legal, is not on its share list; Matt is
when: Priya and then Matt open the template's side panel
then:
  - Priya sees Fields and Details and no Activity tab, so Matt's "suggested a change" line is not shown to her
  - Matt sees the Activity tab with his own "suggested a change"
proof: none
```

### Intake, messages and Undo

#### legal-template.r.every-published-template-is-offered-in-intake · Every published template is offered in Intake
**The system shall** offer every Published template in Intake, in the New Request form's "Our templates", the Slack and Teams forms and Submit with AI, always from its last published version, and shall no longer offer an Archived or deleted one; until each of these readers moves to the status in slice.intake-template-readers-read-status, it also offers, as stored, each of the six templates stored before the library whose live switch is on, which the Templates list never shows.

```rule
id: legal-template.r.every-published-template-is-offered-in-intake
ears: ubiquitous
uses: [legal-template.c.is-offered]
cases: []
states: [legal-template.s.published, legal-template.s.archived]
status: decided
decision: dec.2026-11-30.legal-template-list-what-the-old-readers-offer-while-the-list-is-empty
questions: []
examples: [legal-template.x.archived-leaves-the-slack-form]
sources:
  - pm:request-2026-11-26-templates.md "is offered in Intake: the New Request form's"
  - pm:request-2026-11-26-templates.md "the Slack and Teams forms, and Submit with AI. Intake always uses the published version."
  - pm:request-2026-11-26-templates.md "Archived and deleted templates are no longer offered; a form where one was picked says it is no longer available (Intake's rule)."
  - pm:answers.md "the old readers keep offering the ones whose live is on"
```

```example
id: legal-template.x.archived-leaves-the-slack-form
rules: [legal-template.r.every-published-template-is-offered-in-intake]
case: n/a: an always-true rule, not a case
states: [legal-template.s.archived]
given:
  - "Vendor MSA" and "SaaS MSA" are Published
when: Roger archives "SaaS MSA", then Priya opens the Slack form
then:
  - the form offers "Vendor MSA" and not "SaaS MSA"
proof: none
```

#### legal-template.r.undo-messages-stay-ten-seconds · Messages with Undo stay 10 seconds
**When** a template action shows a message with Undo (archived, deleted, a placeholder or field deleted, a thread resolved, reopened or deleted), **the system shall** show it the way every message shows, in the one message area as in Intake (conv.messages.r.every-message-uses-the-one-message-area), and keep it on screen for 10 seconds.

```rule
id: legal-template.r.undo-messages-stay-ten-seconds
ears: event
uses: [conv.messages.r.every-message-uses-the-one-message-area]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.undo-for-ten-seconds]
sources:
  - pm:request-2026-11-26-templates.md "Messages appear the same way as in Intake (same component, position and timing). Messages with Undo stay 10 seconds."
```

```example
id: legal-template.x.undo-for-ten-seconds
rules: [legal-template.r.undo-messages-stay-ten-seconds]
case: time
states: [legal-template.s.archived]
given:
  - Roger archives "SaaS MSA"
when: he does nothing for 10 seconds
then:
  - "SaaS MSA is archived." with Undo shows where Intake's messages show, and goes after 10 seconds
proof: none
```

#### legal-template.r.what-undo-takes-back · What Undo takes back
**When** a person makes a change that shows a message with Undo (an archive, a delete, a placeholder or field deleted, a thread resolved, reopened or deleted), **the system shall** make the change on the server at once, and Undo, pressed while the message shows, sends a second call to the same action that puts back what the change took: Archive's Undo the status the template had, Delete's Undo the template where it was, highlighted, a deleted placeholder or field its places and field, a resolve or a reopen the thread's state before it, and a deleted thread the thread with its replies. A deleted template or thread is erased for good only when its message goes (legal-template.delete.r.what-a-delete-takes, legal-template-comment.keep.with-its-template).

```rule
id: legal-template.r.what-undo-takes-back
ears: event
uses: [legal-template.f.status, legal-template.delete.r.what-a-delete-takes]
cases: [time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.x.undo-an-archive]
sources:
  - pm:request-2026-11-26-templates.md "Undo puts it back where it was, highlighted."
  - pm:answers.md "made at once, and Undo is a second call that puts back what it took"
```

```example
id: legal-template.x.undo-an-archive
rules: [legal-template.r.what-undo-takes-back]
case: time
states: [legal-template.s.published]
given:
  - "SaaS MSA" is Published
when: Roger archives it and presses Undo 4 seconds later
then:
  - the archive reached the server at once, and Undo's second call makes "SaaS MSA" Published again, as before
proof: none
```

#### legal-template.r.what-an-undo-writes · An Undo logs nothing, and Last updated moves both times
**When** a person makes a change whose message offers Undo (an archive, a field or placeholder deleted, a thread resolved, reopened or deleted), **the system shall** write its Activity line only once the message has gone without Undo, so a change taken back by Undo never writes a line and its Undo writes none, as Playbooks logs nothing for an undone change; the line is never written first and removed after. A change that moves Last updated (an archive, a field or placeholder deleted: legal-template.f.last-updated) moves it again on its Undo, so it moves both times; a thread resolved, reopened or deleted moves no Last updated, and neither does its Undo (legal-template-comment.delete~legal-template-comment.l.template). A change whose message goes without Undo keeps its line, as its own rule says (legal-template.archive.r.archive-with-no-dialog-and-undo, legal-template.r.a-status-change-and-last-updated).

```rule
id: legal-template.r.what-an-undo-writes
ears: event
remembers: the change's Activity line, held unwritten on the server with the change, until its Undo message goes (then it is written) or Undo is pressed (then it is dropped)
uses: [legal-template.r.what-undo-takes-back, legal-template.f.last-updated, legal-template.r.activity-lines-newest-first]
cases: [time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-what-an-undo-writes]
examples: [legal-template.x.undo-an-archive-and-its-line]
sources:
  - pm:answers.md "As Playbooks: nothing logged (an Undo-able change and its Undo write no Activity line; Last updated moves both times, as a playbook's rename and clause delete do)"
  - pm:answers.md "yes, also logged in activity (Publish, Archive and Restore move Last updated, and each is logged in Activity)"
```

Hitansh Chandra answered on 2026-11-27 that an Undo-able change and its Undo write no Activity
line. His earlier answer that Publish, Archive and Restore are each logged stands: an archive that
is not undone gets its "archived" line once its Undo is gone. So only a change taken back by Undo
leaves no line, and it never had one; Publish and Restore show no Undo, so their lines are written at
once. Writing the line only once the Undo is gone is how a deleted thread's line is written too
(legal-template-comment.delete.r.the-commented-line-stays).

```example
id: legal-template.x.undo-an-archive-and-its-line
rules: [legal-template.r.what-an-undo-writes]
case: time
states: [legal-template.s.published]
given:
  - "SaaS MSA" is Published, last updated on 2 Mar
when: Roger archives it on 5 Nov at 10:00 and presses Undo 4 seconds later
then:
  - no "archived" line was ever written, since the Undo came before the message went, and the Undo writes no line
  - Last updated reads 5 Nov, moved by the archive and again by the Undo
  - read back: the template page's Activity tab and Details after a reload
proof: none
```

## 10. Actions
Every action is decided from the request and not built (`ours: no-code-yet`). The old
`legal-template.create` page is removed: three ways of making a template replace it. On 2026-11-29 Describe, Upload,
Extract, Edit with Chat and rework with chat were each split into the actions under their removed rows, so each fits one ticket.

| verb | action | source |
|---|---|---|
| create | legal-template.describe | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| create | legal-template.start-describing | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| run the steps of Describe | legal-template.describe-run-the-steps | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| read a Describe ask | legal-template.describe-read-the-ask | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| base and draft a described template | legal-template.describe-base-and-draft | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| ask the questions of Describe | legal-template.describe-ask-the-questions | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| use the question sets of Describe | legal-template.describe-use-the-question-sets | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| name and use files in Describe | legal-template.describe-name-and-use-files | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| create | legal-template.upload | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| start Upload | legal-template.start-uploading | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| group and name uploaded files | legal-template.upload-group-and-name | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| read uploaded template files | legal-template.upload-read-template-files | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| sort out other uploaded files | legal-template.upload-sort-out-other-files | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| build the uploaded templates | legal-template.upload-build-and-reply | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| create | legal-template.extract | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| start Extract | legal-template.start-extracting | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| check the signed contracts | legal-template.extract-check-the-contracts | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| group the contracts and ask | legal-template.extract-group-and-ask | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| build the extracted templates | legal-template.extract-build-and-reply | pm:request-2026-11-26-templates.md "Templates are made in three ways, each with Clavia:" |
| update | legal-template.update | pm:request-2026-11-26-templates.md "The **owner and Legal Admins** type straight into it." |
| update | legal-template.set-detail | pm:request-2026-11-26-templates.md "Each change saves at once and writes an Activity line." |
| update | legal-template.set-placeholder-style | pm:request-2026-11-26-templates.md "Five styles, chosen under the Fields list" |
| update | legal-template.restore-a-version | pm:request-2026-11-26-templates.md "**Restore this version** writes an old version's wording and fields back into the draft; it publishes nothing." |
| update | legal-template.share | pm:request-2026-11-26-templates.md "**Share** opens the Share dialog (from the list row's ⋯ and the template page header), same as Playbook's, with **Copy link**." |
| update | legal-template.reclaim-into-the-draft | pm:request-2026-11-26-templates.md "when the Word session closes, its changes come back into the **draft** (no version)." |
| update | legal-template.edit-with-chat | pm:request-2026-11-26-templates.md "Opens the template's conversation with the template beside it." |
| start Edit with Chat | legal-template.start-editing-with-chat | pm:request-2026-11-26-templates.md "Opens the template's conversation with the template beside it." |
| land a change asked in chat | legal-template.edit-with-chat-land-the-change | pm:request-2026-11-26-templates.md "Opens the template's conversation with the template beside it." |
| change wording and fields with chat | legal-template.edit-with-chat-change-wording-and-fields | pm:request-2026-11-26-templates.md "Opens the template's conversation with the template beside it." |
| answer the other asks with chat | legal-template.edit-with-chat-answer-other-asks | pm:request-2026-11-26-templates.md "Opens the template's conversation with the template beside it." |
| update | legal-template-version.publish | pm:request-2026-11-26-templates.md "Publishing makes the next version, sets Published, writes Activity, and says" |
| delete | legal-template.delete | pm:request-2026-11-26-templates.md "From the row ⋯ and Name ▾ (owner, Legal Admin), any status." |
| archive | legal-template.archive | pm:request-2026-11-26-templates.md "From the row ⋯, Name ▾, the Status cell or Details (owner, Legal Admin). No dialog; message" |
| restore | legal-template.restore | pm:request-2026-11-26-templates.md "It always comes back as a **Draft**." |
| move | n/a: a template belongs to the company's one library and moves nowhere | pm:request-2026-11-26-templates.md "Templates is where the legal team keeps the company's" |
| copy | legal-template.clone | pm:request-2026-11-26-templates.md "From the row ⋯ (Legal roles). A dialog" |
| merge | n/a: templates are never merged; merging near-duplicates is planned for later | pm:request-2026-11-26-templates.md "or merging near-duplicate templates into one." |
| open in Word (removed on 2026-12-03, dec.2026-12-03.templates-have-no-open-in-word) | legal-template.open-in-editor | pm:request-2026-11-26-templates.md "Works **as in Intake**: through the company's one SharePoint connection" |
| take a new version from a file | legal-template.take-a-new-version-from-a-file | pm:request-2026-11-26-templates.md "Upload and Extract can make several templates in one chat" |
| rework with chat | legal-template.rework-with-chat | pm:request-2026-11-26-templates.md "Everything Clavia makes or changes goes into the template's **draft**." |
| start a rework with chat | legal-template.start-reworking-with-chat | pm:request-2026-11-26-templates.md "Everything Clavia makes or changes goes into the template's **draft**." |
| rework what it says | legal-template.rework-change-what-it-says | pm:request-2026-11-26-templates.md "Everything Clavia makes or changes goes into the template's **draft**." |
| rework into variants and versions | legal-template.rework-make-variants-and-versions | pm:request-2026-11-26-templates.md "Everything Clavia makes or changes goes into the template's **draft**." |
| download | legal-template.download | pm:request-2026-11-26-templates.md "From the row ⋯ (and Open in Word's fallback). A **.docx** with placeholders in the template's style." |
| fill with Clavia | n/a: removed on 2026-11-27, Use Template (section 12 of the request) is the Intake part's | pm:request-2026-11-26-templates.md "From a sentence or an attached document, Clavia fills **only what is stated** — never a guess." |
| make a draft | n/a: removed on 2026-11-27, Use Template (section 12 of the request) is the Intake part's | pm:request-2026-11-26-templates.md "The template's **Drafts made** goes up by one" |
| download filled | n/a: removed on 2026-11-27, Use Template (section 12 of the request) is the Intake part's | pm:request-2026-11-26-templates.md "Downloads the filled document as a .docx; nothing is recorded." |

## 11. History rule
Each event the Activity tab shows is one history row of one kind of kind.legal-template-activity
(kinds-legal-template-activity.md). Every row holds the person's platform user id, the template, the
kind and the moment, plus only what each row below names. What they copy and how long they stay is
dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template: ids and the event only, plus the detail value and the field and style names, kept
as long as the template and erased with it (`pm:answers.md "ids and the event only, plus the detail value and the field and style names; kept as long as the template and erased with it"`). A face and name
are read from the platform when the line is shown, so a person who is gone shows the deleted state
(conv.deleted-link.r.a-deleted-link-reads-as-deleted).

| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-template.history.created | legal-template.start-describing, legal-template.upload-build-and-reply, legal-template.extract-build-and-reply | one template history row of kind kind.legal-template-activity.created: who, when, and how it was made (described, uploaded with the file's name, or built from N signed contracts) | n/a: ids, the way it was made and a count only; no field of the template is copied | no: the person's name is read live, and a person who is gone shows the deleted state | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "created the template (and how — described, uploaded <file>, built from N signed contracts)" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.published | legal-template-version.publish | one row of kind kind.legal-template-activity.published: who, when, and the version number | legal-template-version.f.number | no: the person's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "Publishing makes the next version, sets Published, writes Activity" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.clavia-saved-a-version | legal-template.start-describing, legal-template.upload-build-and-reply, legal-template.extract-build-and-reply, legal-template.edit-with-chat-land-the-change, legal-template.start-reworking-with-chat, legal-template.take-a-new-version-from-a-file | one row of kind kind.legal-template-activity.clavia-saved-a-version for each version Clavia saves: when, the version number, and the id of the person whose ask it was (legal-template-version.r.a-clavia-version-in-activity) | legal-template-version.f.number | no: the person's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:answers.md "naming the person whose ask it was, with a small v6 tag" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.archived | legal-template.archive | one row of kind kind.legal-template-activity.archived: who and when | n/a: ids only | no: the person's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "published vN; archived; restored;" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.restored | legal-template.restore | one row of kind kind.legal-template-activity.restored: who and when | n/a: ids only | no: the person's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "published vN; archived; restored;" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.version-restored | legal-template.restore-a-version | one row of kind kind.legal-template-activity.version-restored: who, when, and the version restored into the draft | legal-template-version.f.number | no: the person's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "restored vN into the draft" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.detail-changed | legal-template.set-detail | one row of kind kind.legal-template-activity.detail-changed: who, when, which detail and its new value | legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction | yes: the row keeps the value it copied | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "changed <detail> to <value>" · pm:request-2026-11-26-templates.md "Each change saves at once and writes an Activity line." · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.field-added | legal-template-field.add, legal-template-suggestion.accept | one row of kind kind.legal-template-activity.field-added: who, when, and the field's name | legal-template-field.f.name | yes: the row keeps the name it copied | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "added, renamed or deleted a field" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.field-renamed | legal-template-field.rename | one row of kind kind.legal-template-activity.field-renamed: who, when, the old and the new name | legal-template-field.f.name | yes: the row keeps the names it copied | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "added, renamed or deleted a field" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.field-deleted | legal-template-field.delete, legal-template-field.delete-placeholder | one row of kind kind.legal-template-activity.field-deleted: who, when, and the field's name | legal-template-field.f.name | yes: the row keeps the name it copied | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "added, renamed or deleted a field" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.placeholder-style-changed | legal-template.set-placeholder-style | one row of kind kind.legal-template-activity.placeholder-style-changed: who, when, and the new style | legal-template.f.placeholder-style | yes: the row keeps the style it copied | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "changed placeholders to <style>" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.change-suggested | legal-template-suggestion.create | one row of kind kind.legal-template-activity.change-suggested: the id of the person Word names as the tracked change's author, when, and the suggestion | n/a: ids only; the suggestion keeps its own words (legal-template-suggestion.f.change) | no: the person's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "suggested a change" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.change-accepted | legal-template-suggestion.accept | one row of kind kind.legal-template-activity.change-accepted: who accepted, when, the suggestion's author's id and where in the template it was ("to Liability") | n/a: ids and the clause's heading only | no: both names are read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "accepted or rejected <name>'s change" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.change-rejected | legal-template-suggestion.reject | one row of kind kind.legal-template-activity.change-rejected: who rejected, when, the author's id and where | n/a: ids and the clause's heading only | no: both names are read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "accepted or rejected <name>'s change" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.opened-in-word | legal-template.open-in-editor | **removed on 2026-12-03** (dec.2026-12-03.templates-have-no-open-in-word): no row of this kind is written; the id is kept for the record. As it stood before: one row of kind kind.legal-template-activity.opened-in-word: who and when | n/a: ids only | no: the person's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "opened in Word" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.draft-made | legal-template.make-a-draft | **removed on 2026-11-28** (dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out): no row of this kind is written; the id is kept for the record. As it stood before: one row of kind kind.legal-template-activity.draft-made, who, when and the counterparty the draft was made for | n/a: the counterparty is a value typed on Use Template, not a field of the template | no: the person's name is read live; the counterparty is kept as written | n/a: removed, nothing is written | pm:answers.md "C: remove both" · pm:request-2026-11-26-templates.md "made a draft for <counterparty>" |
| legal-template.history.cloned | legal-template.clone | one row on the copy, of kind kind.legal-template-activity.cloned: who and when, and the original's id. The original's name is read live, so a deleted original shows the deleted state | n/a: ids only | no: the original's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "cloned this from <name>" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.commented | legal-template-comment.add | one row of kind kind.legal-template-activity.commented: who and when, and the thread's id; never the comment's words. It stays when the thread is deleted, shown with a deleted mark (legal-template-comment.delete.r.the-commented-line-stays) | n/a: ids only | no: the person's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:request-2026-11-26-templates.md "made a draft for <counterparty>; cloned this from <name>; commented." · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.comment-deleted | legal-template-comment.delete | one row of kind kind.legal-template-activity.comment-deleted: who deleted it and when, and the thread's id; never the comment's words. The thread's commented line is shown with a deleted mark from then on, since its thread is gone | n/a: ids only | no: the person's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:answers.md "It stays, also delete comment activity should be logged. Basically in the original comment there can be a delete marker / tag /etc" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.comment-replied | legal-template-comment.reply | one row of kind kind.legal-template-activity.comment-replied: who replied and when, and the thread's id; never the reply's words | n/a: ids only | no: the person's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:answers.md "each logs its own line (a new thread, a reply, resolve, reopen and delete each write their own Activity line)" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.comment-resolved | legal-template-comment.resolve | one row of kind kind.legal-template-activity.comment-resolved: who resolved it and when, and the thread's id | n/a: ids only | no: the person's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:answers.md "each logs its own line (a new thread, a reply, resolve, reopen and delete each write their own Activity line)" · pm:answers.md "kept as long as the template and erased with it" |
| legal-template.history.comment-reopened | legal-template-comment.reopen | one row of kind kind.legal-template-activity.comment-reopened: who reopened it and when, and the thread's id | n/a: ids only | no: the person's name is read live | as long as the template, and erased with it (dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template) | pm:answers.md "each logs its own line (a new thread, a reply, resolve, reopen and delete each write their own Activity line)" · pm:answers.md "kept as long as the template and erased with it" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-template.keep.until-deleted | A template is kept until its owner or a Legal Admin deletes it (legal-template.delete): nothing sweeps one away on a timer, and Archive keeps it whole, with its versions, comments and activity. Its personal fields are its owner and its share list (who had its Word file open went with Open in Word, dec.2026-12-03.templates-have-no-open-in-word); a delete erases them with the template. What a delete takes and when is legal-template.delete.r.what-a-delete-takes (dec.2026-11-27.a-template-delete-is-for-good): once its message goes without Undo, its versions, fields, suggestions, comments, activity and Word file go for good; its conversation stays in History, keeping as its readers the people who had it at the delete, a list kept on the conversation until the conversation is deleted (dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people); drafted documents are untouched. A person who leaves the company stays named as owner by id only, shown in the deleted state; Legal Admins still do all an owner may | n/a: no duty on the goals page names a template | pm:request-2026-11-26-templates.md "keeps its versions, comments and activity. Documents already drafted from it are not touched." · pm:request-2026-11-26-templates.md "It is removed from Templates for everyone. Documents already drafted from it are not changed." · pm:answers.md "held while the message shows; then gone for good with its versions, fields, suggestions, comments, Activity and Word file; its conversation stays in History; drafted documents untouched; a request that named it says it is no longer available" |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| legal-template.conflict.screens-read-another-store | the request: one stored library of templates with Draft, Published and Archived, published by the owner or a Legal Admin, read by Intake and Use Template (dec.2026-11-26.owner-or-legal-admin-publishes) | the code today, partly moved (LB-1544, LB-1546, LB-1550): the Templates list and the template page read the stored object through the server, and Publish is the server's publish. The request form's template picker reads the Published templates through the server too (LB-1580). Still on the list built into the browser from a seed: the Use Template page, and the company's edit-mode setting | q.legal-template-who-writes-one, answered: the stored object is the library; now carried by dec.2026-11-26.owner-or-legal-admin-publishes. Decided, built for the Templates screens and the request form's picker; not built for Use Template and the edit-mode setting | fe:clavia/templates/list/listRead.ts "the Templates list's read (LB-1544)" · fe:clavia/templates/page/pageRead.ts "opening a template page (LB-1544)" · fe:clavia/templates/api/publish.ts "Publish vN is Manage publish" · fe:clavia/data/templateStore.ts "templates: structuredClone(SEED_TEMPLATES)," · fe:clavia/intake/requestFormTemplates.ts "LIST_TEMPLATES = 'LEGAL_INTAKE_LIST_TEMPLATES'" · fe:clavia/templates/use/UseTemplatePage.tsx "const live = useTemplateStore((s) => s.templates.find((x) => x.id === templateId))" · fe:clavia/templates/api/publish.ts "the edit-mode setting stays on the stand-in" · pm:request-2026-11-26-templates.md "Replace both (Recommended)" |
| legal-template.conflict.request-type-is-not-what-picks-one | the code today: the automation that picks a request's template turns the request's type and some words of its ask into a template key with a map written into it, and offers it only if that key is live; the `requestType` column is read by nothing | the request: Clavia works out a request's type, side, jurisdiction and language, whether it comes through Submit with AI or as an uploaded document, offers the Published template that fits, and asks with a card when more than one could fit; the map goes | q.legal-template-request-type-picks-nothing, answered again on 2026-11-27: the request wins and the map goes, carried by dec.2026-11-26.clavia-offers-the-template-that-fits. Decided, not built | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "if (pick && live.contains(pick)) { tplIds = [pick]; picked = pick }" · pm:request-2026-11-26-templates.md "Submit with AI, upload both should both be able to understand the type" |
| legal-template.conflict.editor-shape-reused-on-purpose | `legal-document.f.editor-file` and `legal-template.f.editor-file` are both `editorFile`, the same JSON shape: provider, file id, `openedBy`, opened and synced moments, connector status | the split rule says one JSON shape stored on 2 things is a thing of its own | n/a: settled on 2026-12-03, templates have no Open in Word and no Word file in SharePoint (dec.2026-12-03.templates-have-no-open-in-word). Before: not a collision: the template's Word session copies the document's on purpose, so Open in Word works as in Intake; no record stores the id of a session, and no screen reads one across both objects. The two `versions` no longer share a shape: a template's versions are its published versions (legal-template.f.versions). Kept: in Word mode the template's working copy opens in SharePoint as Intake's documents do (dec.2026-11-29.the-word-file-is-the-draft-wording) | pm:request-2026-11-26-templates.md "Works **as in Intake**: through the company's one SharePoint connection" · pm:answers.md "In Word mode a working copy opens in SharePoint, as Intake documents do, and goes back into the stored file when the session closes" |
| legal-template.conflict.open-in-word-is-a-download | the request: Open in Word opens the template's one Word file through the company's one SharePoint connection, in Word mode, for the owner, Legal Admins and Editors, and the page follows Word (legal-template.open-in-editor) | the code today: in Clavia mode the button downloads a file in the browser; in Word mode it records a made-up folder and session in browser memory and opens no real Word file (finding `f.template-open-in-word-is-a-download`) | n/a: settled on 2026-12-03, templates have no Open in Word and no Word file in SharePoint (dec.2026-12-03.templates-have-no-open-in-word). Before: n/a: the request decides it; not built | fe:clavia/templates/page/word/WordButton.tsx "no real file yet, so the session is only recorded and said." · fe:clavia/templates/api/word.ts "a real SharePoint site and folder id come from the company's one connection; these are made up." · pm:request-2026-11-26-templates.md "Works **as in Intake**: through the company's one SharePoint connection, the template's Word file is made once and reused" |
| legal-template.conflict.the-draft-made-line-keeps-a-counterparty | the request: the Activity line of a draft made reads "<person> made a draft for <counterparty>" | the book: a history row keeps ids only and no personal value in plain words; a counterparty may be a person (a sole trader) | n/a: settled on 2026-11-28, the line was taken out of Templates (dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out), so no row keeps a counterparty | pm:request-2026-11-26-templates.md "made a draft for <counterparty>" |
| legal-template.conflict.a-word-file-with-no-sharepoint | Vinay Khatri's answer of 2026-11-29: the Word file is the draft's wording and is always kept in the app's own file storage, edited in Clavia's own Word editor in Clavia mode; if SharePoint drops, editing falls back to Clavia's Word editor on the stored file; it needs Hitansh Chandra to agree that a Word file is kept when no SharePoint is connected | the decided rule legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download: with no SharePoint connection, Open in Word runs the download and makes no library folder and no Word file; and legal-template.r.in-word-mode-the-content-is-read-only-in-clavia (Hitansh Chandra, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia): in Word mode the content is read only in Clavia | n/a: settled on 2026-12-03, templates have no Open in Word and no Word file in SharePoint (dec.2026-12-03.templates-have-no-open-in-word). Before: q.legal-template-a-word-file-with-no-sharepoint, answered by Hitansh Chandra on 2026-11-30, neither as written: the Word file is always kept in Clavia, with or without SharePoint; editing always follows the edit mode; in Clavia mode there is no Open in Word button at all; in Word mode Open in Word always opens Word and nudges the person to sign in to SharePoint when it is not connected; if SharePoint drops in Word mode the content stays read only in Clavia with a nudge to reconnect, and never falls back to Clavia's editor. Carried by dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle; legal-template.open-in-editor.r.no-editor-connected-falls-back-to-download is now legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in | pm:answers.md "Neither as written. The Word file is always kept in Clavia" · pm:answers.md "This needs Hitansh to agree that a Word file is kept when no SharePoint is connected" · pm:answers.md "If SharePoint drops, editing falls back to Clavia Word editor on the stored file" · pm:request-2026-11-26-templates.md "With no editor connected, it falls back to a download." |

## 14. Open questions

```question
id: q.legal-template-where-the-share-list-lives
blocks: [legal-template.f.shared-with, legal-template.l.shared-with]
ask: A template's list Share and its conversation's chat share are one list. Where is that one list kept?
options: [the conversation's chat share is the list; a template with no conversation gets one at its first share, and the template row keeps nothing; a list on the template row, copied to the chat share on every change; both kept, with the template row as the one that wins]
recommended: the conversation's chat share is the list; a template with no conversation gets one at its first share, and the template row keeps nothing
default_if_no_answer: wait
door: one-way
level: edge
who: [engineering]
status: answered
answer: the recommended option (the PM's "A and B together" are the two halves of it), Vinay Khatri on 2026-11-29 - pm:answers.md "the conversation chat share is the one list; a template with no conversation gets one at its first share, and the template row keeps nothing". Carried by dec.2026-11-29.the-template-share-list-is-the-chat-share
```

```question
id: q.legal-template-activity-store-and-keep
blocks: [legal-template.history.created, legal-template.history.published, legal-template.history.archived, legal-template.history.restored, legal-template.history.version-restored, legal-template.history.detail-changed, legal-template.history.field-added, legal-template.history.field-renamed, legal-template.history.field-deleted, legal-template.history.placeholder-style-changed, legal-template.history.change-suggested, legal-template.history.change-accepted, legal-template.history.change-rejected, legal-template.history.opened-in-word, legal-template.history.cloned, legal-template.history.commented, legal-template.history.comment-deleted, legal-template.history.comment-replied, legal-template.history.comment-resolved, legal-template.history.comment-reopened]
ask: Where are a template's Activity lines kept, what may each copy, and how long do they stay?
options: [ids and the event only, plus the detail value and the field and style names; kept as long as the template and erased with it | ids and the event only, with every name and value read live, so a line of a deleted field reads deleted; kept as long as the template | the same as the first, but kept for a set time after the template is deleted]
recommended: ids and the event only, plus the detail value and the field and style names; kept as long as the template and erased with it
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "ids and the event only, plus the detail value and the field and style names; kept as long as the template and erased with it". Carried by dec.2026-11-29.template-activity-keeps-ids-and-goes-with-the-template on every legal-template.history row
```

```question
id: q.legal-template-what-undo-takes-back
blocks: [legal-template.r.what-undo-takes-back]
ask: A message with Undo stays 10 seconds (archive, delete, a placeholder or field deleted, a thread resolved, reopened or deleted). Is the change made at once and undone on Undo, or held until the message goes?
options: [held in the browser while the message shows and sent when it goes, as the Repository does; Undo then sends nothing, and Archive's Undo leaves the status it had | made at once, and Undo is a second call that puts back what it took (each Undo becomes an action page) | made at once for archive and comments, held for deletes]
recommended: held in the browser while the message shows and sent when it goes, as the Repository does; Undo then sends nothing, and Archive's Undo leaves the status it had
default_if_no_answer: held in the browser while the message shows and sent when it goes, as the Repository does; Undo then sends nothing, and Archive's Undo leaves the status it had
door: two-way
level: edge
who: [product, engineering]
status: answered
answer: not the recommended option: made at once, and Undo is a second call that puts back what it took. What an Undo does to Activity and Last updated is a new question, q.legal-template-what-an-undo-writes, Hitansh Chandra on 2026-11-27 - pm:answers.md "made at once, and Undo is a second call that puts back what it took"
```

```question
id: q.legal-template-what-an-undo-writes
blocks: [legal-template.r.what-an-undo-writes]
ask: An Undo-able change is now made at once, so an archive writes "archived" and moves Last updated, and a resolve, reopen or delete of a thread writes its own line. When Undo's second call puts the change back, what happens to that Activity line and to Last updated?
options: [the change's line is taken away with it and Last updated goes back, so the template reads as before the change | the change's line stays and Undo writes its own line ("undid archived"), and Last updated moves again | the change's line stays, Undo writes nothing, and Last updated stays where the change put it]
recommended: the change's line is taken away with it and Last updated goes back, so the template reads as before the change
default_if_no_answer: the change's line is taken away with it and Last updated goes back, so the template reads as before the change
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option: As Playbooks, nothing logged, Hitansh Chandra on 2026-11-27 - pm:answers.md "As Playbooks: nothing logged (an Undo-able change and its Undo write no Activity line; Last updated moves both times, as a playbook's rename and clause delete do)"
```

Recommended because Undo is offered for a slip of the hand within 10 seconds; a line for a change
that was taken back at once tells a reader nothing.

```question
id: q.legal-template-drafts-made-and-its-line-from-intake
blocks: [legal-template.history.draft-made, kind.legal-template-activity.draft-made]
ask: For the Intake owners. Drafts made counts the documents drafted from a template, and Activity has a "made a draft for <counterparty>" line, but Use Template left the Templates part on 2026-11-27, so nothing writes them now. Should Intake's draft from a template (Legal Document Add, on a request's first draft) add one to the template's Drafts made and write that Activity line?
options: [yes: Intake's draft-from-a-template action adds one to Drafts made and writes the line, naming the request's counterparty | it adds one to Drafts made and writes no line | neither: Drafts made and the line are taken out of Templates]
recommended: yes: Intake's draft-from-a-template action adds one to Drafts made and writes the line, naming the request's counterparty
default_if_no_answer: yes: Intake's draft-from-a-template action adds one to Drafts made and writes the line, naming the request's counterparty
door: one-way
level: edge
who: [product]
status: answered
answer: not the recommended option: neither, Drafts made and the line are taken out of Templates (dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out), Hitansh Chandra on 2026-11-28 - pm:answers.md "C: remove both (Drafts made and the made a draft for <counterparty> Activity line are taken out of Templates)"
```

Recommended because the request keeps both the Drafts made column and the line, and Intake's drafting
is the only place a document is drafted from a template now.

```question
id: q.legal-template-where-a-persons-choices-are-kept
blocks: [legal-template.r.the-column-choice-is-kept-for-the-person, legal-template.r.the-hint-hides-for-good-for-that-person]
ask: The column choice and the hidden hint are "kept for the person". Are they kept in the browser, or on the server so they follow the person to another device?
options: [on the server, per person, so they follow the person; in the browser, so another device shows the defaults]
recommended: on the server, per person, so they follow the person
default_if_no_answer: on the server, per person, so they follow the person
door: two-way
level: edge
who: [engineering]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "on the server, per person, so they follow the person"
```

```question
id: q.legal-template-the-conversation-is-deleted
blocks: [legal-template.l.conversation]
ask: A template's conversation is deleted from History. What happens to the template's link to it?
options: [the link clears; Edit with Chat starts a new conversation, as for a template with none, and the share list is kept on it | deleting a chat that is a template's conversation is refused while the template lives | the link stays, and Edit with Chat says the conversation is gone]
recommended: the link clears; Edit with Chat starts a new conversation, as for a template with none, and the share list is kept on it
default_if_no_answer: the link clears; Edit with Chat starts a new conversation, as for a template with none, and the share list is kept on it
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, written as legal-template.r.a-deleted-conversation-clears-the-link, Hitansh Chandra on 2026-11-27 - pm:answers.md "the link clears; Edit with Chat starts a new conversation, as for a template with none, and the share list is kept on it"
```

```question
id: q.legal-template-who-sees-an-archived-template
blocks: [legal-template.c.may-see]
ask: The request says who sees a draft (the owner, Legal Admins, the people it is shared with) and that everyone sees a published template. Who sees an archived one, in All Status and Archived?
options: [the same people as a draft: the owner, Legal Admins and the people it is shared with | every Legal role, and Non-legal people only when it is shared with them | everyone who could see it before it was archived]
recommended: the same people as a draft: the owner, Legal Admins and the people it is shared with
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the same people as a draft: the owner, Legal Admins and the people it is shared with". Carried by dec.2026-11-27.an-archived-template-is-seen-as-a-draft on legal-template.c.may-see
```

```question
id: q.legal-template-does-a-status-change-move-last-updated
blocks: [legal-template.r.a-status-change-and-last-updated]
ask: Last updated moves when the wording, fields or details change. Status is a row in Details. Does Publish, Archive or Restore move it?
options: [no: a status change is not a change to the wording, fields or details | yes: every row in Details counts, the status included]
recommended: no: a status change is not a change to the wording, fields or details
default_if_no_answer: no: a status change is not a change to the wording, fields or details
door: two-way
level: edge
who: [product]
status: answered
answer: not the recommended option: yes, a status change counts, and each is logged in Activity, Hitansh Chandra on 2026-11-27 - pm:answers.md "Publish, Archive and Restore move Last updated, and each is logged in Activity"
```

```question
id: q.legal-template-wording-is-kept-as
blocks: [legal-template.f.blocks, legal-template.conflict.editor-shape-reused-on-purpose]
ask: The wording is shown laid out as its Word file (numbering, headings, bold, tables). Today a template keeps its wording as plain paragraphs (`blocks`). Where is the draft's wording kept?
options: [the Word file in the shared library folder is the draft's wording, and `blocks` keeps its text paragraph by paragraph for search, placeholders and Clavia, written together | `blocks` grows to hold numbering, bold and tables, and the Word file is made from it when opened | the Word file only]
recommended: the Word file in the shared library folder is the draft's wording, and `blocks` keeps its text paragraph by paragraph for search, placeholders and Clavia, written together
default_if_no_answer: wait
door: one-way
level: main
who: [engineering]
status: answered
answer: not one of the options as written: the first option with the file kept in the app's own storage, Vinay Khatri on 2026-11-29 - pm:answers.md "The Word file is the draft wording and is always kept in the app own file storage" · pm:answers.md "blocks keeps its text paragraph by paragraph for search, placeholders and Clavia, written together with the file" · pm:answers.md "In Word mode a working copy opens in SharePoint, as Intake documents do, and goes back into the stored file when the session closes". Carried by dec.2026-11-29.the-word-file-is-the-draft-wording for a company with a SharePoint connection. That a Word file is kept, and edited in Clavia's own Word editor, when no SharePoint is connected, and that editing falls back to it when SharePoint drops, clashes with rules Hitansh Chandra decided; the answer itself asks for his say, so that part is q.legal-template-a-word-file-with-no-sharepoint
```

```question
id: q.legal-template-a-word-file-with-no-sharepoint
blocks: [legal-template.conflict.a-word-file-with-no-sharepoint, legal-template.f.blocks]
ask: Engineering (Vinay Khatri, 2026-11-29) wants the template's Word file always kept in the app's own file storage and edited in Clavia's own Word editor, even with no SharePoint connected, and, if SharePoint drops in Word mode, editing to fall back to that editor on the stored file. Your rules say that with no SharePoint, Open in Word only downloads and makes no library folder and no Word file, and that in Word mode the content is read only in Clavia. Is a Word file kept when no SharePoint is connected, and may editing fall back to Clavia's editor when SharePoint drops?
options: [yes, as the engineering answer says: the Word file is always kept in the app's own file storage and edited in Clavia's own Word editor; with no SharePoint, Open in Word still makes no library folder, and the "no Word file" part of the no-editor rule goes; if SharePoint drops in Word mode, editing falls back to Clavia's Word editor on the stored file | no: with no SharePoint no Word file is kept, the wording is only its paragraphs, Open in Word downloads and makes no library folder and no Word file as decided, and if SharePoint drops in Word mode the wording is read only until it is back]
recommended: yes, as the engineering answer says: the Word file is always kept in the app's own file storage and edited in Clavia's own Word editor; with no SharePoint, Open in Word still makes no library folder, and the "no Word file" part of the no-editor rule goes; if SharePoint drops in Word mode, editing falls back to Clavia's Word editor on the stored file
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: neither of the options as written, Hitansh Chandra on 2026-11-30 - pm:answers.md "Neither as written. The Word file is always kept in Clavia: every template starts from a Word file imported into Clavia, so Clavia always has its own copy, with or without SharePoint." · pm:answers.md "Edit in Clavia: edited in Clavia's own Word editor, and there is no Open in Word button at all." · pm:answers.md "Edit in Word: edited in Word; Open in Word always opens Word, and if SharePoint is not connected the person is nudged to sign in to SharePoint." · pm:answers.md "If SharePoint drops while the toggle is Edit in Word, editing does not move to Clavia's editor: the content stays read only in Clavia, with a nudge to reconnect SharePoint, until it is back." Carried by dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle
```

```question
id: q.legal-template-where-the-contract-types-live
blocks: [legal-template.r.the-type-is-one-of-the-contract-types, legal-template.f.type]
ask: The request says contract types are defined in Settings; today the list is part-6's kinds-legal-repository-type.md, held by the Repository document. Where does the list live?
options: [keep it in part-6, ids unchanged; legal-template.f.type uses it; it moves to part-9 when Settings manages types (a later row); move it now to part-9 as kinds-contract-type.md, renaming the eight kinds with old_ids]
recommended: keep it in part-6, ids unchanged; legal-template.f.type uses it; it moves to part-9 when Settings manages types (a later row)
default_if_no_answer: keep it in part-6, ids unchanged; legal-template.f.type uses it; it moves to part-9 when Settings manages types (a later row)
door: two-way
level: main
who: [product]
status: answered
answer: keep it in part-6, ids unchanged; legal-template.f.type uses it; it moves to part-9 when Settings manages types (a later row) — pm:request-2026-11-26-templates.md "Till the time we build settings, please take them from repository. But keep note for future please." Carried by dec.2026-11-26.contract-types-stay-in-part-6; the later row is feat.templates-library.scope.contract-types-in-settings
```

```question
id: q.legal-template-who-writes-one
blocks: [legal-template.conflict.screens-read-another-store, legal-template.s.live, legal-template.s.not-live, legal-template.f.live]
ask: Templates are maintained on screens that keep their own list inside the browser, and drafts are made from a stored object nothing writes. One of the two has to become the record. Which is the template library, and who may change it?
options: [the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes; the browser list stays the library and the stored object goes, with a draft made from whatever the screens hold at the time; both stay, with the stored object as the approved copy that drafts read and the screens as a place to draft a new template before it is approved]
recommended: the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit, with the senior lead, Abhishek Singh, asked to confirm the deferral
status: answered
answer: the recommended option, taken on 2026-10-31 — pm:answers.md "yes — the stored object is the library: the Templates screens read and write it, a legal admin approves a template by making it live, and the browser list goes". Its first half stands: the stored object is the library and the browser list goes. Its approval half is replaced by dec.2026-11-26.owner-or-legal-admin-publishes: the owner or a Legal Admin publishes, with no approval in this version, and Draft, Published and Archived replace the live switch — pm:request-2026-11-26-templates.md "Replace both (Recommended)". The deferral before 2026-10-31 is kept for the record: pm:answers.md "deferred to the Templates chapter (part-3-templates), to be settled there rather than from the Intake side", under dec.2026-10-30.the-senior-lead-is-the-final-word
```

```question
id: q.legal-template-storage-folder
blocks: [legal-intake-settings.f.template-library-folder, legal-template.f.editor-file]
ask: Documents already have this shape: one SharePoint or Drive folder per request, one file per document inside it. Templates have no request to group under — they are a flat library. How should a template's Word file and folder be organized?
options: [one shared workspace-level Templates folder, one file per template inside it (recommended); one folder per template, each holding that one template's file; no folder — one file per template, dropped at the root of the connected drive]
recommended: one shared workspace-level Templates folder, one file per template inside it
default_if_no_answer: one shared workspace-level Templates folder, one file per template inside it
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "one shared library folder, one file per template". It stands: dec.2026-11-26.word-edits-go-into-the-draft keeps the one shared library folder (legal-intake-settings.f.template-library-folder), now through the company's one SharePoint connection
```

```question
id: q.legal-template-storage-versions
blocks: [legal-template.f.version, legal-template.f.versions]
ask: Documents keep a real version history, an appended list, each version numbered. Templates today have just one version number on the row, overwritten each time, no history. Should opening a template in Word and saving create a new version, matching documents, or keep the single-overwrite model?
options: [real version history, like documents: an appended versions list, each Word save a new version, old ones kept (recommended); keep single-version overwrite: one version number on the row, a Word save just bumps it]
recommended: real version history, like documents: an appended versions list, each Word save a new version, old ones kept
default_if_no_answer: real version history, like documents: an appended versions list, each Word save a new version, old ones kept
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option, taken on 2026-10-31 — pm:answers.md "real version history, like documents". Its first half stands: every version is kept. Its Word half is replaced by dec.2026-11-26.word-edits-go-into-the-draft: a Word session's changes go into the draft, and only Publish makes a version — pm:request-2026-11-26-templates.md "Into the draft; Publish makes versions (Recommended)"
```

```question
id: q.legal-template-request-type-picks-nothing
blocks: [legal-template.conflict.request-type-is-not-what-picks-one, legal-template.f.request-type, legal-template.f.kind]
ask: A template says which request type it is for, and the code that picks a standard template for a request type ignores it and uses a map of types to template keys written into the automation. Which should decide?
options: [the column decides: the pick reads the live templates for the request's type and the map in the automation goes, so adding a template is enough to have it offered; the map decides and the column comes off the template, so what is offered for a type is set in one place and a template carries no claim about it; the column decides and the map stays as the tie-break, for a type with more than one live template]
recommended: the column decides: the pick reads the live templates for the request's type and the map in the automation goes, so adding a template is enough to have it offered
default_if_no_answer: the map decides, which is what happens today, and the column stays unread
door: two-way
who: the PM, Apoorva Ankit; then Hitansh Chandra, for the PM team
status: answered
answer: first answered "the map decides and the column comes off the template" (pm:answers.md "the map decides and the column comes off the template, so what is offered for a type is set in one place and a template carries no claim about it"). Answered again on 2026-11-27 by Hitansh Chandra at the Templates plan check, and that answer wins: the column stays off and the map goes too; whether a request comes through Submit with AI or as an uploaded document, Clavia works out its type, side, jurisdiction and language and offers the Published template that fits, asking with a card when more than one could fit — pm:request-2026-11-26-templates.md "Submit with AI, upload both should both be able to understand the type" · pm:request-2026-11-26-templates.md "Yes, that's it". Carried by dec.2026-11-26.clavia-offers-the-template-that-fits
```

```question
id: q.legal-template-who-sees-activity
blocks: [legal-template.r.who-sees-activity]
ask: A Published template is seen by everyone signed in, and its Activity lines name the counterparties drafts were made for and the suggestions people made. Who sees its Activity tab?
options: [only the owner, Legal Admins and the people on its share list, who see the draft (recommended) | everyone who can see the template, every line | everyone who can see the template, without the "made a draft for <counterparty>" and suggestion lines for those who see only the published version]
recommended: only the owner, Legal Admins and the people on its share list, who see the draft
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "only the owner, Legal Admins and the people on its share list, who see the draft". Carried by dec.2026-11-27.only-who-sees-the-draft-sees-activity
```

Recommended because the lines tell of deals (a counterparty's name) and of draft work, and sharing is
what decides who sees the draft; a person who may only use the published version needs neither.

```question
id: q.legal-template-list-counts-and-filters
blocks: [legal-template.r.the-list-counts-follow-the-other-narrowing]
ask: The Templates list shows counts in the status view, in the Status group headings and beside each filter value. While a filter or a search is on, do these counts follow it?
options: [yes: each count counts the templates that pass the search and every other narrowing, leaving out only its own control's choice (recommended) | no: every count counts all the templates the person may see, whatever is set | the status view and the headings follow the filters and search; the filter values always count all the templates the person may see]
recommended: yes: each count counts the templates that pass the search and every other narrowing, leaving out only its own control's choice
default_if_no_answer: yes: each count counts the templates that pass the search and every other narrowing, leaving out only its own control's choice
door: two-way
level: edge
who: [product]
status: answered
answer: follow the Intake list, which is the recommended option: each count follows the filters and search set now, as the Intake list counts (legal-request.r.the-intake-list-counts-what-the-server-counts), Hitansh Chandra on 2026-11-27 - pm:answers.md "follow intake"
```

Recommended because then a count always says how many rows a pick would show, and the three places
never disagree.

```question
id: q.legal-template-tracked-changes-in-the-clavia-editor
blocks: [legal-template.update.r.tracked-changes-in-the-clavia-editor]
ask: In Clavia mode the template is edited in Clavia's own .docx editor with Word's main features. Since 27 Nov a change waits as a suggestion only when Word's own tracked changes are on for it. Does Clavia's editor have Word's Track changes, so that a change made in Clavia mode can wait as a suggestion too?
options: [yes: Track changes is one of the editor's Word features; anyone who may change the draft may turn it on, as in Word, and a change made while it is on waits as a suggestion that the owner or a Legal Admin accepts or rejects in Clavia (recommended) | no: in Clavia mode every change goes straight into the draft, and suggestions come only from a Word file, in Word mode]
recommended: yes: Track changes is one of the editor's Word features; anyone who may change the draft may turn it on, as in Word, and a change made while it is on waits as a suggestion that the owner or a Legal Admin accepts or rejects in Clavia
default_if_no_answer: yes: Track changes is one of the editor's Word features; anyone who may change the draft may turn it on, as in Word, and a change made while it is on waits as a suggestion that the owner or a Legal Admin accepts or rejects in Clavia
door: two-way
level: edge
who: [product]
status: answered
answer: the second option, Hitansh Chandra on 2026-12-02, replacing his answer of 2026-11-27 (the recommended option, pm:answers.md "yes: Track changes is one of the editor's Word features; anyone who may change the draft may turn it on, as in Word, and a change made while it is on waits as a suggestion that the owner or a Legal Admin accepts or rejects in Clavia") - pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "Showing button is not the correct way, please update that in PRD, remove the button from there". dec.2026-12-02.no-track-changes-in-the-clavia-editor carries it, and legal-template.update.r.no-track-changes-in-the-clavia-editor replaces the rule it blocked
```

Recommended because the PM's editor has "all major functionalities from word", tracked changes among
them, and accept and reject are kept for the owner and Legal Admins, which only matters if suggestions
can be made where they settle them; with no, Accept and Reject in Clavia would only ever settle the
tracked changes left from a Word mode the company switched away from.

```question
id: q.legal-template-word-mode-rename
blocks: [legal-template.update.r.renaming-in-word-mode]
ask: In Word mode the template's content (wording, fields, placeholders, suggestions) is read only in Clavia, and Publish, Versions, Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work. The template's name is in neither list. Does Name ▾ → Rename still work in Clavia in Word mode?
options: [yes: the name is not content; Name ▾ → Rename still works in Clavia, while the title in the wording is read only like the rest of it (recommended) | no: the name is content; it is changed in Word, by changing the title, or by asking Clavia in the chat]
recommended: yes: the name is not content; Name ▾ → Rename still works in Clavia, while the title in the wording is read only like the rest of it
default_if_no_answer: yes: the name is not content; Name ▾ → Rename still works in Clavia, while the title in the wording is read only like the rest of it
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "yes: the name is not content; Name ▾ → Rename still works in Clavia, while the title in the wording is read only like the rest of it"
```

Recommended because the name, like the type and jurisdiction in Details, says what the template is
rather than what it says, and the earlier answer kept the title working in Clavia in Word mode.
