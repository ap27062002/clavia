---
id: obj-lb-playbook
kind: thing
title: Playbook
part: part-2-playbooks
features: [feat.playbooks-list, feat.playbooks-build, feat.playbooks-publish, feat.playbooks-archive-and-delete]
stored_as: OBJ_lb_playbook
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Playbook

## 1. What it is
A playbook is the set of positions legal holds when it negotiates one kind of contract. It is one
row in `OBJ_lb_playbook`: be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "A negotiation playbook: the positions Clavia checks a contract against."
Its clauses are rows of their own (obj-lb-playbook-clause), and each published version is a row of
its own (obj-lb-playbook-version).

Every read and every automation finds a playbook by its `playbook_key`, not by its record id. A
playbook made in this app gets a new record id and keeps the key it was given, so the two are not
the same string: fe:data/playbooks.ts "THE HANDLE FOR A PLAYBOOK IS ITS `playbook_key`, NOT ITS RECORD ID."

A playbook is a draft, published or archived. A draft is private to its owner, its editors and anyone its chat is shared with, though a Legal Admin may read it. Publishing makes a
version, sets who can view it, and gives it a link. Reviews of contracts use the published version.

Who may see it and who may change it are rules on this page (obj-lb-playbook.r.who-may-see-a-playbook,
obj-lb-playbook.r.editors-are-the-owner-and-chat-openers). Today only the screens check them. The PM
decided the server must check every read and every write. That is the biggest gap on this page.

On these pages "on the Legal side" means the person holds the Legal access side role; "a Legal
Admin" means the Legal access side role and the Admin level role; "a Legal Senior" and "a Legal
Junior" mean the Legal access side role and that level role. Both roles come from the one of six
teams the person is in, and every gate reads the two roles from the settings row's `legalAccess`
(`legalSideRoleIds`, `adminRoleIds`, `seniorRoleIds`, `juniorRoleIds`), never a team id, a role
name or an id written into the code, and an empty setting refuses
(dec.2026-11-19.side-and-level-roles-given-by-six-teams). The Admin, Contributor and Commenter
roles on a playbook's chat are share roles on that one chat: they make a person an editor or a
commenter of that playbook and never put them on the Legal side or make them a Legal Admin.

## 2. Fields
The store declares 14 fields: be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "columnCounts". The
platform adds its own stamps (`ownerUserId`, `lastModifiedBy`, `createdTime`, `modifiedTime`). Only
three fields are required by the store.

| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook.f.record-id | record id | `id` | text | yes | no | n/a: the row's own record id, not a link to another record | the id the platform gives the row. Every update and delete addresses the row by it. It is never the handle a reader or an automation uses | fe:data/playbooks.ts "The record id — what an update or a delete takes. Not the handle." |
| obj-lb-playbook.f.playbook-key | playbook key | `playbook_key` | text | yes | no | n/a: the row's own key, not a link to another record | the handle every read, link and automation uses. A playbook built by hand gets `playbook-` and six letters. An import gets `eb-` and its name. Seeded ones kept their old short keys | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "new ones playbook-xxxxx." · fe:data/playbooks.ts "export const newPlaybookKey = () => `playbook-${token()}`" |
| obj-lb-playbook.f.name | name | `name` | text | no | no | n/a: words, not an id | the playbook's name. An empty name shows as "Untitled playbook". Two live playbooks may not share a name (obj-lb-playbook.r.live-names-are-unique) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "Shown as Untitled playbook when empty." |
| obj-lb-playbook.f.description | description | `description` | text | no | no | n/a: words, not an id | when the playbook should be used. The agent reads it to pick a playbook for a contract | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "Clavia reads this to pick it for a contract." |
| obj-lb-playbook.f.status | status | `status` | choice: live, draft, archived | yes | no | n/a: a choice, not an id | where the playbook stands. `live` is labelled "Published" on screen. A new row starts as `draft`. See section 3 | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "default" · fe:clavia/playbooks/PlaybooksListScreen.tsx "{ key: 'live', label: 'Published' }," |
| obj-lb-playbook.f.version | version | `version` | number | yes | no | n/a: a number, not an id | the number of the newest version. A new playbook starts at 1 before any version row exists. Publish sets it to the number it writes | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "Current version number (= number of versions), shown as v4." |
| obj-lb-playbook.f.published-version | published version | `published_version` | number | no | no | n/a: a version number, not a record id | the version reviews use. Empty while nothing is published. Publish sets it. Nothing clears it, so an archived playbook keeps it | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "The version number reviews use; empty when nothing is published." |
| obj-lb-playbook.f.updated-at | last updated | `updated_at` | date | no | no | n/a: a time, not an id | when the playbook or one of its clauses last changed, in epoch milliseconds. The list sorts by it. obj-lb-playbook.lb-playbook-on-clause-change stamps it on every clause change. Publish, the sheet's save, Rename and the import stamp it too. Share does not | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "epoch" · be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json "Stamps a playbook's updated_at whenever one of its clause rows is created, updated or deleted" |
| obj-lb-playbook.f.applies-to | applies to | `applies_to` | choice: nda, contract_review, drafting, advice, termination, privacy, signature | no | no | n/a: a list of choices, not ids | the kinds of legal work the playbook is for, any number of them. The contract match picks a playbook by it in its automatic mode. No screen edits it (obj-lb-playbook.r.applies-to-has-no-editor) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "Applies to" · be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json "Auto: finds the live playbooks whose applies_to holds the request type code" |
| obj-lb-playbook.f.source-eb-playbook-id | the agent's playbook | `source_eb_playbook_id` | id | no | no | obj-lb-playbook.l.source-eb-playbook | the id of the agent's own playbook record that this one was brought in from. The import finds our row by it, so a second import updates instead of making a copy | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "set when imported from Enterprise Brain e_playbook / e_artifact_detail" |
| obj-lb-playbook.f.source-eb-artifact-id | the agent's canvas | `source_eb_artifact_id` | id | no | no | obj-lb-playbook.l.source-eb-artifact | the id of the agent's canvas record the import was given. The Word add-in carries it on each playbook it lists | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "set when imported from Enterprise Brain e_playbook / e_artifact_detail" · fe:review/logic/livePlaybooks.ts "const sourceArtifactId = text(row.source_eb_artifact_id)" |
| obj-lb-playbook.f.audience | who can view | `audience` | choice: workspace, restricted | no | no | n/a: a choice, not an id | who may see the playbook once it is published. Empty until the first publish. A published row with no value reads as `workspace`. The owner always sees it | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "Empty until the first publish; a published row with none reads as workspace." · fe:data/playbookAccess.ts "return row.audience === 'restricted' ? 'restricted' : 'workspace'" |
| obj-lb-playbook.f.shared-with | shared with | `shared_with` | id | no | no | obj-lb-playbook.l.shared-with | a list of platform user ids. They may see the playbook when `audience` is `restricted`. The owner is not listed | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "Platform user ids the owner chose when audience is restricted. The owner is not listed." |
| obj-lb-playbook.f.unique-name | link name | `unique_name` | text | no | no | n/a: words, not an id | the name in the playbook's link, `/playbooks/<name>/details`. It is set at the first publish and never changed after. Lower case, dashes, at most 40 letters | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "Set at the first publish and never changed after" · fe:data/playbookAccess.ts "export const LINK_NAME_MAX = 40" |
| obj-lb-playbook.f.owner-user-id | owner | `ownerUserId` | id | yes | no | obj-lb-playbook.l.owner | the platform user who owns the playbook. The platform stamps whoever was signed in when the row was made. A copy belongs to whoever made the copy | fe:data/playbooks.ts "The platform user who created the row — the playbook's owner. Stamped by the platform." |
| obj-lb-playbook.f.last-modified-by | last edited by | `lastModifiedBy` | id | no | no | obj-lb-playbook.l.last-editor | the platform user who saved the row last. The platform stamps it. An automation's write stamps the user it ran as | fe:data/playbooks.ts "The platform user who saved the row last. Stamped by the platform." |
| obj-lb-playbook.f.old-member-owner | old owner | `owner` | id | no | yes | obj-lb-playbook.l.old-member-owner | a member key from before the owner became the platform user. Nothing reads it and nothing writes it now. Old rows still hold values. It is to be dropped (obj-lb-playbook.r.old-member-fields-go-after-the-move) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "Not used. The owner is the platform ownerUserId" · fe:data/playbooks.ts "NOT READ." |
| obj-lb-playbook.f.chat-id | chat | `chat_id` | id | no | no | obj-lb-playbook.l.chat | the id of the chat the playbook is worked on in, stored by obj-lb-playbook.save-chat-id (the owner's first chat; the first id stored stays). Edit with chat reads it from the row first, then from the browser's own local storage, which still remembers the last chat | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "The id of the playbook's chat (Edit with chat)" · fe:data/playbooks.ts "chat_id?: string" · fe:clavia/playbooks/PlaybookAgentThread.tsx "the playbook's own chat id, read from its row (null once read with none)" · fe:clavia/playbooks/PlaybookAgentThread.tsx "const CASE_KEY = (memory: string) => `lb.playbookCase.${memory}`" · pm:answers.md "the playbook keeps the id of its chat, so any editor on any device opens the same chat" |
| obj-lb-playbook.f.created-time | created | `createdTime` | date | no | no | n/a: a time, not an id | when the row was made. The platform stamps it | fe:data/playbooks.ts "createdTime?: number" |
| obj-lb-playbook.f.modified-time | modified | `modifiedTime` | date | no | no | n/a: a time, not an id | when the row was last saved. The platform stamps it. The list does not show it; it shows `updated_at` | fe:data/playbooks.ts "modifiedTime?: number" |

**Every update replaces the whole row.** A write that leaves a field out blanks it. Since LB-765,
Rename, Publish, Share and the import's tag write no longer read the row and write it back
themselves: every one of them is an op on `LB | playbook.edit`, which writes only the fields the
op lists on top of the row as it is stored on the server, field by field
(obj-lb-playbook.r.every-write-checks-the-editor). A read-then-write of the whole row by the
browser is now history (obj-lb-playbook.r.the-browser-writes-the-row-itself, removed).

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| obj-lb-playbook.s.draft | Draft | not published yet, or brought back from the archive. Only the owner and its editors see it, and a Legal Admin sees and edits it (obj-lb-playbook.r.who-may-see-a-playbook, obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, under dec.2026-11-02.who-may-see-and-change-a-playbook; a Legal Admin as dec.2026-11-19.side-and-level-roles-given-by-six-teams reads one) | `status = draft` | obj-lb-playbook.create, obj-lb-playbook.lb-playbook-duplicate, obj-lb-playbook.lb-playbook-import-from-eb; obj-lb-playbook.lb-playbook-archive-unarchive, from Archived, always (decided) | obj-lb-playbook-version.lb-playbook-publish; obj-lb-playbook.lb-playbook-archive-archive; obj-lb-playbook.lb-playbook-archive-delete | no | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "default" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Put the playbook back to draft" |
| obj-lb-playbook.s.live | Published | published at least once. Reviews use its published version. Its audience may see it | `status = live` | obj-lb-playbook-version.lb-playbook-publish, from Draft | obj-lb-playbook.lb-playbook-archive-archive; obj-lb-playbook.lb-playbook-archive-delete, which since 2026-11-09 deletes a published playbook completely too | no | live:playbook.publish.v3.ts "sets the playbook live at that version number." |
| obj-lb-playbook.s.archived | Archived | put away. New reviews cannot pick it. Only the owner and its editors see it, and a Legal Admin sees and edits it (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, under dec.2026-11-02.who-may-see-and-change-a-playbook; a Legal Admin as dec.2026-11-19.side-and-level-roles-given-by-six-teams reads one). Its clauses are read only (obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only, under dec.2026-11-02.playbook-delete-and-archive) | `status = archived` | obj-lb-playbook.lb-playbook-archive-archive (until 2026-11-09 a delete that could not be real archived too; the PM removed that guard, obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional) | obj-lb-playbook.lb-playbook-archive-unarchive | no | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Archive the playbook" |

A real delete removes the row, so "deleted" is not a state. See obj-lb-playbook.c.delete-is-real.

Restore to drafts now always brings a playbook back as a draft, as decided
(obj-lb-playbook.lb-playbook-archive-unarchive.r.a-restored-playbook-comes-back-as-a-draft). One move is decided and differs from the code: a direct call
to the publish automation still puts an archived playbook straight back to Published, because it
does not look at the status (obj-lb-playbook.r.publish-from-archived). The screen no longer offers
Publish on an archived playbook. That is the gap f.playbook-publish-ignores-status.

## 4. Part-way states
None: nobody moves through a playbook over time, and nothing about it runs on a clock. Contracts
under review use a playbook's published version, but where a review stands is stored on the contract
and its review clauses, which are part-7-contracts' records
(be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Count the open contracts among them").

## 5. Part-way things that reach it
None: this thing has no part-way state, and the contract review states are not written as part-way
states in this book.

## 6. Links it stores
Every link here is checked by nothing. The only declared reference is `owner`, to the member record:
be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "properties.owner". The person links name platform
users, who are not records of this app. A platform user the users lookup gives no name shows as "Unknown
user" (fe:data/users.ts "export const UNKNOWN_USER = 'Unknown user'"), as
conv.deleted-link.r.a-person-with-no-name-reads-unknown-user says. The PM decided every screen shows a plain
deleted state for a linked thing that is gone (conv.deleted-link.r.a-deleted-link-reads-as-deleted).

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| obj-lb-playbook.l.owner | n/a: a platform user of the tenant, which is not a record of this app and has no page | `ownerUserId` | one | nothing | id only | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted | n/a: a platform user has no archived state in this app | n/a: platform users are never merged by this app | clear obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | fe:data/playbooks.ts "Stamped by the platform." · fe:data/users.ts "export function personLabel(" |
| obj-lb-playbook.l.last-editor | n/a: a platform user of the tenant, which is not a record of this app and has no page | `lastModifiedBy` | one | nothing | id only | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted | n/a: a platform user has no archived state in this app | n/a: platform users are never merged by this app | clear obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | fe:data/playbooks.ts "The platform user who saved the row last." · fe:clavia/playbooks/playbookModel.ts "updatedBy: person(row.lastModifiedBy)" |
| obj-lb-playbook.l.shared-with | n/a: platform users of the tenant, which are not records of this app and have no page | `shared_with[]` | many | nothing | id only | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted | n/a: a platform user has no archived state in this app | n/a: platform users are never merged by this app | clear obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "Platform user ids the owner chose" · live:playbook.duplicate.v2.ts "record: {" |
| obj-lb-playbook.l.old-member-owner | n/a: a member row, stored in `OBJ_lb_member`, whose thing page belongs to Settings and is not written | `owner` | one | nothing | id only | n/a: no action in this book deletes a member, and nothing reads this field | n/a: no action in this book archives a member | n/a: members are never merged | clear obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "ENTITY_ID:OBJ_lb_member" · be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "Not used." |
| obj-lb-playbook.l.source-eb-playbook | e-playbook | `source_eb_playbook_id` | one | nothing | id only | keep e-playbook.r.a-gone-agent-playbook-is-skipped | n/a: the agent's playbook has no archived state this app knows of | n/a: the agent's playbooks are never merged by this app | clear obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "set when imported from Enterprise Brain e_playbook / e_artifact_detail" · be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "source_eb_playbook_id: entityId.toString()" |
| obj-lb-playbook.l.source-eb-artifact | n/a: the platform's canvas record `e_artifact_detail`, with no page; see the Not written table on part-0-front/features.md | `source_eb_artifact_id` | one | nothing | id only | n/a: no action in this book deletes a canvas record, and the import is given its canvas ids by the chat, never from this field | n/a: a canvas record has no archived state in this app | n/a: canvas records are never merged | clear obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "set when imported from Enterprise Brain e_playbook / e_artifact_detail" · fe:clavia/playbooks/ImportAgentPlaybook.tsx "const result = await importFromEb({ artifactIds: [agent.artifactId] })" |
| obj-lb-playbook.l.chat | n/a: the platform's own chat case `service_hub_case`, with no page; see the Not written table on part-0-front/features.md | `chat_id` (stored by obj-lb-playbook.save-chat-id; no screen sends it yet, so today each browser's local storage) | one | nothing | id only | clear obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | n/a: a chat case has no archived state in this app | n/a: chat cases are never merged | clear obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat | fe:clavia/playbooks/PlaybookAgentThread.tsx "The conversation a playbook was last worked in, kept per browser and per person so a reopen reads none." · fe:data/chatCase.ts "const CASE_OBJECT = 'service_hub_case'" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Hand a playbook to a new owner](../../answers/obj-lb-playbook-change-owner.md), [Build a playbook by hand](../../answers/obj-lb-playbook-create.md), [Write when a playbook should be used (its description)](../../answers/obj-lb-playbook-edit-description.md), [Archive a playbook on purpose, so reviews stop using it](../../answers/obj-lb-playbook-lb-playbook-archive-archive.md), [Delete a playbook, completely and without condition](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md), [Restore an archived playbook to drafts](../../answers/obj-lb-playbook-lb-playbook-archive-unarchive.md), [Copy a playbook (Duplicate, or Clone)](../../answers/obj-lb-playbook-lb-playbook-duplicate.md), [Bring the agent's playbook into ours, after a chat reply](../../answers/obj-lb-playbook-lb-playbook-import-from-eb.md), [Stamp a playbook's last change whenever one of its clauses changes](../../answers/obj-lb-playbook-lb-playbook-on-clause-change.md), [Restore an older version's clauses into the draft](../../answers/obj-lb-playbook-lb-playbook-restore-version.md), [Rename a playbook](../../answers/obj-lb-playbook-rename.md), [Keep the id of a playbook's chat on the playbook](../../answers/obj-lb-playbook-save-chat-id.md), [Choose who can view a published playbook](../../answers/obj-lb-playbook-set-audience.md), [Give a playbook its link name at the first publish](../../answers/obj-lb-playbook-set-link-name.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| canvas.l.playbook | [canvas](../../part-1-chat/canvas/00-about.md) | id only | keep canvas.r.the-frame-never-checks-what-it-points-at | keep obj-lb-playbook.r.who-may-see-a-playbook | n/a: playbooks are never merged; the inventory has nine playbook actions and not one of them merges |
| chat-thread.l.playbook | [chat-thread](../../part-1-chat/chat-thread/00-about.md) | id only | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted | keep obj-lb-playbook.r.editors-are-the-owner-and-chat-openers | n/a: playbooks are never merged; no action merges one |
| legal-request.l.playbook | [legal-request](../../part-4-requests/legal-request/00-about.md) | id only | keep conv.deleted-link.r.a-deleted-link-reads-as-deleted | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | n/a: playbooks are never merged by Intake |
| obj-lb-playbook-clause.l.playbook | [obj-lb-playbook-clause](../obj-lb-playbook-clause/00-about.md) | id only | cascade obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | n/a: playbooks are never merged; no automation folds two into one |
| obj-lb-playbook-version.l.playbook | [obj-lb-playbook-version](../obj-lb-playbook-version/00-about.md) | id only | cascade obj-lb-playbook.lb-playbook-archive-delete.r.a-real-delete-takes-clauses-and-versions | keep obj-lb-playbook.lb-playbook-archive-archive.r.archive-keeps-clauses-and-versions | n/a: playbooks are never merged; no automation folds two into one |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (legal-request). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| canvas.close (Close the canvas) | canvas.l.playbook | clear | the handle is dropped: the canvas no longer points at the playbook. Nothing happens to the playbook itself, which is a record on the server and is not read, written or marked by the close | canvas.close.r.closing-records-nothing-and-asks-nothing | [open](../../answers/canvas-close.md) |
| canvas.open-playbook (Open a playbook in the canvas) | canvas.l.playbook | keep | nothing happens to the playbook: opening it in the canvas writes a handle into the browser's memory and touches no record. The panel then reads the playbook live, which is a read and is part-2-playbooks', and if nothing reads back the canvas keeps the handle and the panel says the playbook is gone | canvas.r.the-frame-never-checks-what-it-points-at | [open](../../answers/canvas-open-playbook.md) |
| canvas.set-version (Read an older version in the canvas) | canvas.l.playbook | keep | nothing happens to the playbook: the canvas records a position in its version list and the panel reads that version, read-only. Since 2026-10-31 the canvas has no restore, so no start of this action changes the playbook | canvas.set-version.r.an-older-version-is-read-only | [open](../../answers/canvas-set-version.md) |
| chat-thread.playbook-thread (Open the conversation a playbook is changed in) | chat-thread.l.playbook | new-for-all | the playbook's key is put in the address when Edit with chat is pressed. The address names the playbook only; which chat opens is chosen apart from it | chat-thread.playbook-thread.r.the-address-names-the-playbook | [open](../../answers/chat-thread-playbook-thread.md) |
| chat-thread.playbook-thread (Open the conversation a playbook is changed in) | obj-lb-playbook.l.chat | keep | the chat id the playbook keeps is read and left as it is; a playbook with none gets one from the first message of the new chat (obj-lb-playbook.save-chat-id) | chat-thread.playbook-thread.r.the-playbooks-chat-id-picks-the-chat | [open](../../answers/chat-thread-playbook-thread.md) |
| chat-thread.remove (Delete a conversation) | obj-lb-playbook.l.chat | clear | when the deleted chat is the one a playbook keeps the id of, the playbook's chat id is cleared, so the next Edit with chat on it starts a new chat. This holds for every Delete of that chat: the one in its title menu and the one in a History row's menu (chat-thread.r.a-row-menu-pins-renames-and-deletes). Not built yet: the playbook keeps no chat id today (obj-lb-playbook.f.chat-id) | obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id | [open](../../answers/chat-thread-remove.md) |
| obj-lb-playbook-clause.add (Add a clause or a section to a playbook) | obj-lb-playbook-clause.l.playbook | keep | the new row names its playbook by the playbook's key, and the playbook row itself is not changed by the add; its last updated time is stamped by obj-lb-playbook.lb-playbook-on-clause-change | obj-lb-playbook-clause.add.r.a-new-clause-lands-where-asked | [open](../../answers/obj-lb-playbook-clause-add.md) |
| obj-lb-playbook-version.lb-playbook-publish (Publish a playbook as a new version) | obj-lb-playbook-version.l.playbook | keep | the new version names its playbook by key; the playbook stays, and its published version now points at the new number | obj-lb-playbook-version.lb-playbook-publish.r.publish-writes-a-version-and-sets-it-live | [open](../../answers/obj-lb-playbook-version-lb-playbook-publish.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-counterparty | clear | a wait on the other side is cleared when the status leaves Waiting, and a second line says the other side is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-legal | clear | a wait on legal is cleared when the status leaves Waiting, and a second line says legal is no longer being waited on | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |
| legal-activity.legal-intake-update-field (Change one field of a request) | legal-request.s.waiting-on-requester | clear | the person who asked is put into the wait when the status becomes Waiting from another status, and taken out of it when the status leaves Waiting, with a second line saying so | legal-activity.legal-intake-update-field.r.leaving-waiting-writes-two-entries | [open](../../answers/legal-activity-legal-intake-update-field.md) |

**Its own actions that other things start:**

| started by | runs | full answer |
|---|---|---|
| the Owner changed kind on Playbook history rows (`kind.playbook-history.owner-changed`) | obj-lb-playbook.change-owner | [open](../../answers/obj-lb-playbook-change-owner.md) |
| the Deleted kind on Playbook history rows (`kind.playbook-history.deleted`) | obj-lb-playbook.lb-playbook-archive-delete | [open](../../answers/obj-lb-playbook-lb-playbook-archive-delete.md) |
| the action Add a clause or a section to a playbook (`obj-lb-playbook-clause.add`) | obj-lb-playbook.lb-playbook-on-clause-change | [open](../../answers/obj-lb-playbook-lb-playbook-on-clause-change.md) |
| the action Change a clause's title, positions and fallbacks (`obj-lb-playbook-clause.edit`) | obj-lb-playbook.lb-playbook-on-clause-change | [open](../../answers/obj-lb-playbook-lb-playbook-on-clause-change.md) |
| the action Delete a clause or a whole section (`obj-lb-playbook-clause.remove`) | obj-lb-playbook.lb-playbook-on-clause-change | [open](../../answers/obj-lb-playbook-lb-playbook-on-clause-change.md) |
| the action Move a clause or a section to a new place (`obj-lb-playbook-clause.reorder`) | obj-lb-playbook.lb-playbook-on-clause-change | [open](../../answers/obj-lb-playbook-lb-playbook-on-clause-change.md) |
| the action Rename a section of a playbook (`obj-lb-playbook-clause.rename-section`) | obj-lb-playbook.lb-playbook-on-clause-change | [open](../../answers/obj-lb-playbook-lb-playbook-on-clause-change.md) |
| the action Copy a playbook (Duplicate, or Clone) (`obj-lb-playbook.lb-playbook-duplicate`) | obj-lb-playbook.lb-playbook-on-clause-change | [open](../../answers/obj-lb-playbook-lb-playbook-on-clause-change.md) |
| the action Bring the agent's playbook into ours, after a chat reply (`obj-lb-playbook.lb-playbook-import-from-eb`) | obj-lb-playbook.lb-playbook-on-clause-change | [open](../../answers/obj-lb-playbook-lb-playbook-on-clause-change.md) |
| the action Restore an older version's clauses into the draft (`obj-lb-playbook.lb-playbook-restore-version`) | obj-lb-playbook.lb-playbook-on-clause-change | [open](../../answers/obj-lb-playbook-lb-playbook-on-clause-change.md) |
| the action Delete a playbook, completely and without condition (`obj-lb-playbook.lb-playbook-archive-delete`) | obj-lb-playbook.lb-playbook-on-clause-change | [open](../../answers/obj-lb-playbook-lb-playbook-on-clause-change.md) |
| the Version restored kind on Playbook history rows (`kind.playbook-history.restored`) | obj-lb-playbook.lb-playbook-restore-version | [open](../../answers/obj-lb-playbook-lb-playbook-restore-version.md) |

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| obj-lb-playbook.c.may-see | may see this playbook | the person is signed in, and one of these holds: they own it; they may edit it (obj-lb-playbook.c.may-edit), in every state; the chat kept on the playbook (`chat_id`) is shared with them in any role, a Commenter included, in every state (dec.2026-11-13.a-chat-commenter-reads-the-playbook-only); they are a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams); or the playbook is published and its audience takes them in (`workspace` takes in everyone signed in, `restricted` takes in the people in `shared_with`). A draft and an archived playbook are seen by the owner, by anyone who may edit it, by anyone the playbook's chat is shared with, and by an Admin. The audience only adds viewers and never takes an editor away. A Legal Admin may edit every playbook too, so the Admin case adds an editor and never a reader (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). The server checks it (decided). Today the screens check it with the Admin case, and the server checks nothing | fe:data/playbookAccess.ts "export function canSee(row: Access, viewer: PlaybookViewer)" · fe:data/playbookAccess.ts "a Legal Admin sees every playbook, whoever it is shared with" · fe:data/playbookAccess.ts "if (viewer.chat && (viewer.chat.canSend \|\| viewer.chat.canComment)) return true" · pm:answers.md "they should be able to view the playbook" · pm:answers.md "so an admin sees every playbook whoever it is shared with" · pm:answers.md "an admin sees every playbook, draft or live, read only unless they are also an editor" · pm:answers.md "anyone who may edit a playbook also sees it while it is a draft and while it is archived" · pm:answers.md "anyone who may edit a playbook sees it in every state, draft, published and archived" · pm:answers.md "the server enforces who may see a playbook" |
| obj-lb-playbook.c.may-edit | may edit this playbook | the person owns it, or holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), read from their own role row on that chat, else the link's row (decided: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only). Those are share roles on that one chat: the chat's Admin is not the Admin level role and never makes a person a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams). A Legal Admin may edit every playbook, their own and anybody else's, without being an editor of it (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, decided 2026-11-17). A Commenter on that chat may not edit; they see it (obj-lb-playbook.c.may-see) and comment. A chat named in an address never counts. The screens check it; the server checks it in the edit, import and restore automations on QA only, and UAT's copies still let the owner alone (Atlas LB-637) | fe:data/playbookAccess.ts "export type PlaybookChatRights = { canSend: boolean; canComment: boolean }" · fe:data/chatShare.ts "return { canSend: works, canComment: works" · pm:answers.md "besides its owner, anyone who can open the chat behind a playbook may edit it" · pm:answers.md "commentor should not be able to edit the playbook" |
| obj-lb-playbook.c.may-create | may create a playbook | the person is on the Legal side, at any level — a Legal Admin, a Legal Senior or a Legal Junior: they hold the Legal access side role, read from the settings row's `legalAccess.legalSideRoleIds` (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Nobody on the Non-Legal side may, at any level, a Non-Legal Admin included, and a share role (Admin, Contributor or Commenter) on some chat or playbook never counts. The PM's 2026-11-17 correction that Legal and Non-Legal are not levels (q.obj-lb-playbook-legal-and-non-legal-are-teams-not-roles) still holds: the side is given, with the level, by the one of six teams a person is in, and the gate reads the side role. Today the app creates through the create automation, which refuses anyone else; a direct write of the row is still open to anyone signed in. The automation and the Playbooks list (`mayCreatePlaybook`, which draws New Playbook) both read three role ids written into the code: the old Legal app role and two workspace Admin roles, so a Non-Legal person who holds a workspace Admin role is let in. Reading the ids from the code instead of the Legal access role in `legalAccess` is a gap | pm:answers.md "any Legal role (Admin, Senior, Junior) may create a playbook" · pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role" · be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_2.json "var isLegal = LEGAL_ROLE_IDS.some(" |
| obj-lb-playbook.c.sharing-is-on | sharing is on | the app's sharing setting is not turned off. It is read live from Settings, `legal_intake_settings.playbookSharing` (the row's one `default` key), by the screens and, since Atlas LB-768 (Pranshu Lakhotia, QA, 15 Nov), by the agent's own tools too (`Clavia \| Read playbooks`, `Ask Clavia \| Get playbook by name`), so one switch governs both. A key the stored row does not hold counts as on, the same defaults `sharingConfig.ts` names (`SHARING`); those same defaults stand in while the Settings read is loading or has failed, so sharing never flickers off for a read that has not landed. While it is off, nobody publishes, the list shows only your own, and "Everyone at …" is offered only when a workspace group is set | fe:data/intakeRecords.ts "export function mergeSharingConfig(" · fe:data/intakeRecords.ts "playbookSharing?: SharingConfig" · fe:data/sharingConfig.ts "export const sharingOn = (config: SharingConfig = SHARING) => config.enableArtifactSharing !== false" · fe:data/sharingConfig.ts "export const SHARING: SharingConfig = {" |
| obj-lb-playbook.c.delete-is-real | a delete may really delete | always: on 2026-11-09 the PM removed every condition, so every delete is complete — published or not, named by contracts or by none — and none archives instead (obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional). Nothing is kept for the contracts and reviews that name it (obj-lb-playbook.lb-playbook-archive-delete.r.a-pinned-reviews-reference-after-a-delete). Automation version 4 deleted only a never-published playbook no contract references, and archived any other, the gap `f.playbook-delete-still-conditioned-and-owner-only`, closed by Atlas LB-642 | pm:answers.md "completely and without any condition" · pm:answers.md "there is no contract playbook relation to be established" |

## 9. Always-true rules

#### obj-lb-playbook.r.the-browser-writes-the-row-itself · Until LB-765, the browser wrote who can view a playbook, its link name and its agent link itself
**The system shall not** let the browser change a playbook's audience, people, link name or its link to the agent's own playbook by writing the row itself. Until LB-765 it did, with no automation in between and no check on the server, because no automation had an op for them; a new playbook, its name and its description already went through automations that check the person (obj-lb-playbook.r.every-write-checks-the-editor). LB-765 added `set_audience`, `set_link_name` and `set_source_eb` to `LB | playbook.edit`, so these three writes now go through it too, under obj-lb-playbook.r.every-write-checks-the-editor, like every other playbook write.

```rule
id: obj-lb-playbook.r.the-browser-writes-the-row-itself
ears: ubiquitous
uses: [obj-lb-playbook.c.may-edit]
cases: [who-may, same-time]
states: []
status: removed
decision: none
questions: []
examples: [obj-lb-playbook.x.a-direct-call-renames-a-playbook, obj-lb-playbook.x.two-renames-the-last-one-stands]
proofs: []
sources:
  - fe:data/playbooks.ts "const stored = await reread()"
  - fe:data/playbooks.ts "return update(stored.id, playbookWriteOf(stored, edits))"
  - fe:data/playbooks.ts "export const useUpdatePlaybook = () => useUpdateRecord<PlaybookRow>(ENTITY.playbook)"
  - fe:data/playbooks.ts "The row as it is stored NOW, read again rather than taken from the last render."
  - fe:data/playbookAccess.ts "The screens apply `canSee` and `canEdit`; a caller who goes round the screens is not"
  - fe:clavia/playbooks/playbookRowDialogs.tsx "audience: next.audience,"
  - fe:clavia/playbooks/ImportAgentPlaybook.tsx "await editPlaybook({ source_eb_playbook_id: agent.entityId })"
  - fe:clavia/playbooks/PublishPlaybookDialog.tsx "await updatePlaybook(before.id, {"
```

#### obj-lb-playbook.r.a-write-changes-only-what-was-edited · A playbook write changes only the fields the person edited, on the row as stored now
**When** a playbook is written for a person, **the system shall** change only the fields that person edited, on top of the row as it is stored at that moment, so a stale screen never puts back a status, a version, an audience or a link name.

```rule
id: obj-lb-playbook.r.a-write-changes-only-what-was-edited
ears: event
uses: [obj-lb-playbook.f.status, obj-lb-playbook.f.published-version, obj-lb-playbook.f.audience, obj-lb-playbook.f.unique-name]
cases: [same-time, changed-while-open]
states: [obj-lb-playbook.s.live]
status: today
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-stale-write]
examples: [obj-lb-playbook.x.the-stale-tab-keeps-the-publish]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - fe:data/playbooks.ts "return { ...toPayload(stored), ...edits }"
  - fe:clavia/playbooks/usePlaybookEditor.ts "const result = await edit(editOpInput(key, op))"
  - fe:clavia/playbooks/ImportAgentPlaybook.tsx "await edit(setSourceEbInput(playbookKey, agent.entityId))"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "read for nothing, never written from here"
```

```example
id: obj-lb-playbook.x.the-stale-tab-keeps-the-publish
rules: [obj-lb-playbook.r.a-write-changes-only-what-was-edited]
case: same-time
states: [obj-lb-playbook.s.live]
given:
  - Ana has the draft "NDA" open in two tabs
when: Ana publishes it as v1 in the first tab, then types a word in a clause in the second tab
then:
  - only that clause changes
  - read back: the Playbooks list, read again, shows "NDA" as Published at v1, with its audience and link name
proof: none
```

These are the checks the browser makes before it writes. Under
obj-lb-playbook.r.every-write-checks-the-editor they move into the automations, or (LB-765) have
already moved.
- Rename is held back while the name is blank or unchanged (fe:clavia/playbooks/playbookRowDialogs.tsx "const can = !!typed && typed !== was && !busy").
- The sheet sends only what was edited since its last save, as `LB | playbook.edit` ops that write field by field, so an agent's edit to another field is kept (fe:clavia/playbooks/playbookEdits.ts "sends the differences as the automation's ops, ONE AT A TIME").
- The link name is checked for playbooks only, once, on the server; since LB-765 the
  browser no longer re-checks it after the write, and since LB-1299 the owner's first publish
  carries it, so the publish itself checks it before any version is written (obj-lb-playbook.set-link-name).

```example
id: obj-lb-playbook.x.a-direct-call-renames-a-playbook
rules: [obj-lb-playbook.r.the-browser-writes-the-row-itself]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft playbook "Vendor MSA"
  - Sam is signed in, does not own it, and calls the server directly
when: Sam sends an update to the row with the name "Old MSA", going round the screens
then:
  - today the row is renamed "Old MSA"
  - nothing on the server stops it
proof: none
```

```example
id: obj-lb-playbook.x.two-renames-the-last-one-stands
rules: [obj-lb-playbook.r.the-browser-writes-the-row-itself]
case: same-time
states: [obj-lb-playbook.s.draft]
given:
  - the playbook "NDA" is open in two tabs of the owner
when: one tab renames it "NDA mutual" and, a moment later, the other renames it "NDA one-way"
then:
  - the row is named "NDA one-way"
  - nothing tells the first tab its name was lost
proof: none
```

#### obj-lb-playbook.r.every-write-checks-the-editor · Every playbook write goes through an automation that checks the person may edit
**The system shall** make every write to a playbook and its clauses go through an automation that refuses a person who may not edit it (obj-lb-playbook.c.may-edit, which takes in a Legal Admin on every playbook): the name, the description, the clauses and sections, who can view it and the link name. Publishing is the owner's or a Legal Admin's (obj-lb-playbook-version.lb-playbook-publish.r.the-owner-or-a-legal-admin-publishes); who can view it and the link name, which ride on Publish, stay the owner's until q.obj-lb-playbook-who-sets-the-audience says whether a Legal Admin who is not the owner may change them. Today's browser checks move into those automations, and the browser no longer writes these rows itself.

```rule
id: obj-lb-playbook.r.every-write-checks-the-editor
ears: ubiquitous
uses: [obj-lb-playbook.c.may-edit]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-refuses-non-editor-writes]
examples: [obj-lb-playbook.x.a-direct-call-is-refused]
proofs: [proof.playbook-write-by-a-non-editor-is-refused-and-a-contributor-is-let-in, proof.playbook-a-contributor-edit-goes-through-the-edit-automation, proof.playbook-restore-and-import-check-the-editor]
sources:
  - pm:answers.md "every playbook write (clauses, name, audience, link) goes through an automation that checks the person may edit, as publish already does"
  - live:playbook.publish.v3.ts "Only the owner of this playbook can publish it. Nothing was written."
  - pm:answers.md "owner only: editors change the draft, and only the owner presses Publish"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "PM 17 Nov: a Legal Admin also counts as an editor on every playbook"
  - be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json "Only the Legal team can create a playbook. Nothing was written."
```

**Today's automations still refuse a Legal Admin (a gap).** Publish and `LB | playbook.edit` answer
anyone but the owner with "Only the owner of this playbook can publish it." and "Only the owner of this
playbook can edit it.", a Legal Admin included, where this rule and
obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook let a Legal Admin in
(dec.2026-11-19.side-and-level-roles-given-by-six-teams). The refusal words for someone who may not
edit or publish are owed with the gate.

Each write has its own action page, marked `ours: no-code-yet`: obj-lb-playbook.create,
obj-lb-playbook.rename, obj-lb-playbook.edit-description, obj-lb-playbook.set-audience,
obj-lb-playbook.set-link-name, and the clause and section actions on obj-lb-playbook-clause. The gap
is f.playbook-writes-skip-the-editor-check in prd-work/findings.md.

Two of these automations are deployed now (LB-295 to LB-299, LB-302, LB-310 and LB-300).
`LB | playbook.edit` does rename, set_description, add_clause, edit_clause, remove_clauses,
rename_section and reorder, and (LB-765, v11 on QA) set_audience, set_link_name and
set_source_eb. It refuses an anonymous caller, then anyone but the owner, then an
archived playbook, and writes nothing then
(be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "idOf(hit.ownerUserId) != me").
It writes only the fields it lists, and never the status, the version or the published version
(be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_44.json "never written from here"); it writes no history row. `LB | playbook.create` still checks role ids kept in its own code
(be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_2.json "var isLegal = LEGAL_ROLE_IDS.some(");
how that differs from the decided Legal-side gate is told once, on obj-lb-playbook.create.r.only-the-legal-team-creates.
The app now calls `set_audience`, `set_link_name` and `set_source_eb` too (LB-765): the Publish
dialog, the list's Share dialog and the chat's import no longer write these fields on the row
themselves (obj-lb-playbook.r.the-browser-writes-the-row-itself, removed), and the two action
pages that were `ours: no-code-yet` for them (obj-lb-playbook.set-audience,
obj-lb-playbook.set-link-name) now have code. The edit automation's `set_audience` and
`set_link_name` still let only the owner in, matching the PM's decision for those two ops
(q.playbook-sharing-who-publishes); `set_source_eb` lets an Admin or a Contributor on the
playbook's own chat edit too, same as the rest of the edit automation
(obj-lb-playbook.r.editors-are-the-owner-and-chat-openers). On QA, Atlas LB-637 changed the edit,
import and restore automations to let an Admin or a Contributor on the playbook's own chat edit too,
and to refuse anyone else; UAT's copies still let the owner alone, so that part of the gap stays
until they move.

```example
id: obj-lb-playbook.x.a-direct-call-is-refused
rules: [obj-lb-playbook.r.every-write-checks-the-editor]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft playbook "Vendor MSA"
  - Sam is signed in, may not edit it, and calls the server directly
when: Sam calls the rename automation for "Vendor MSA" with the name "Old MSA"
then:
  - the call is refused, with the reason that Sam may not edit this playbook
  - the playbook is still named "Vendor MSA"
proof: proof.playbook-write-by-a-non-editor-is-refused-and-a-contributor-is-let-in
```

#### obj-lb-playbook.r.who-may-see-a-playbook · The server shows a playbook only to those who may see it, and an Admin sees every one
**The system shall** show a playbook, in the list, on its page, on its link page and to any direct call, only to a person who may see it (obj-lb-playbook.c.may-see), and shall check this on the server: publishing grants the viewers on the platform, the list returns only what this person may see, anyone who may edit it sees it in every state whoever the audience is, and a Legal Admin sees every playbook whoever it is shared with.

```rule
id: obj-lb-playbook.r.who-may-see-a-playbook
ears: ubiquitous
uses: [obj-lb-playbook.c.may-see]
cases: [who-may]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live, obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-14.playbook-sharing-who-else-sees
questions: [q.playbook-sharing-who-else-sees]
examples: [obj-lb-playbook.x.a-restricted-playbook-is-not-listed, obj-lb-playbook.x.an-admin-sees-a-restricted-playbook, obj-lb-playbook.x.an-admin-opens-a-restricted-playbooks-link, obj-lb-playbook.x.a-chat-sharer-sees-a-draft-on-the-list-and-its-link]
proofs: [proof.playbook-admin-opens-a-restricted-playbooks-link, proof.playbook-outsider-is-refused-the-same-link, proof.playbook-chat-sharer-sees-a-draft-on-list-and-link]
sources:
  - pm:answers.md "publishing grants a viewer permission on the platform, the list returns only what this person may see, and the app's role stops letting every user read every playbook"
  - pm:answers.md "every playbook also grants the admin group access, so an admin sees every playbook whoever it is shared with"
  - pm:answers.md "anyone who may edit a playbook also sees it while it is a draft and while it is archived, besides its owner and an Admin"
  - pm:answers.md "the audience only adds viewers and never takes an editor away"
  - pm:answers.md "as decided: editors see it in every state, and a Legal Admin sees every playbook"
  - fe:data/playbookAccess.ts "May this person see the playbook? The owner always; a Legal Admin always, draft"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
  - pm:answers.md "a legal admin can edit all the playbooks so edit via chat should be visible to a legal admin for all the playbooks"
```

**The chat half was written in on 2026-11-23.** Until then this rule granted the edit and said nothing about the chat behind the playbook, which is the way an edit is actually made. That mattered because this book keeps the two apart on purpose, obj-lb-playbook.c.may-edit saying in as many words that a chat's Admin share role is not the Admin level role. An Admin's edit rights have therefore never carried any claim on the playbook's chat, so an Admin not shared on it held the right with no door to use it. The PM closed that on 2026-11-23 — `pm:answers.md "a legal admin can edit all the playbooks so edit via chat should be visible to a legal admin for all the playbooks"` — reasoning from the grant she had already made rather than making a new one, which is why it is written here rather than as a decision of its own. What it is not is a share: the Admin is let in to edit, and nothing is added to the chat's own share rows.

A draft stays private to its owner, its editors and an Admin until it is published, as
dec.2026-10-31.playbook-publish-follows-chargepoint and the answer to q.obj-lb-playbook-editor-sees-the-draft say. The Admin, Senior and Junior roles are not yet mapped onto stored roles
(dec.2026-11-01.teams-and-roles-decide-visibility), so no rule here assumes how the server knows
who is an Admin.

```example
id: obj-lb-playbook.x.a-restricted-playbook-is-not-listed
rules: [obj-lb-playbook.r.who-may-see-a-playbook]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana published "Vendor MSA" to Restricted, shared with Ben only
  - Sam is a Legal Junior, not Ana, not Ben, not an Admin
when: Sam opens the Playbooks list, and then calls the playbook read directly
then:
  - the list Sam gets back has no "Vendor MSA" row
  - the direct read returns nothing for "Vendor MSA"
proof: none
```

```example
id: obj-lb-playbook.x.an-admin-sees-a-restricted-playbook
rules: [obj-lb-playbook.r.who-may-see-a-playbook]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana published "Vendor MSA" to Restricted, shared with Ben only
  - Priya is a Legal Admin
when: Priya opens the Playbooks list
then:
  - "Vendor MSA" is in Priya's list
proof: none
```

```example
id: obj-lb-playbook.x.an-admin-opens-a-restricted-playbooks-link
rules: [obj-lb-playbook.r.who-may-see-a-playbook, obj-lb-playbook.r.an-admin-reads-drafts-too]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana published "Vendor MSA" to Restricted, shared with Ben only, at the link vendor-msa-r1
  - Priya is a Legal Admin, named on neither its chat nor its shared_with list
when: Priya opens Vendor MSA's link page at /playbooks/vendor-msa-r1/details
then:
  - the link page shows Vendor MSA, read-only
proof: none
```

```example
id: obj-lb-playbook.x.a-chat-sharer-sees-a-draft-on-the-list-and-its-link
rules: [obj-lb-playbook.r.who-may-see-a-playbook]
case: who-may
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
given:
  - Ana owns the draft "Vendor MSA" and shares its chat with Cal as a Commenter
  - Cal is not an Admin, not Ana, and not on any shared_with list for Vendor MSA
when: Cal opens the Playbooks list, then opens Vendor MSA from it
then:
  - Vendor MSA is in Cal's list, under Shared with you
  - Cal's own open of it shows the playbook, read and comment only
proof: none
```

#### obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything · Today the screens hide what a person may not see, and the server returns every playbook
**The system shall**, today, return every playbook row to anyone signed in, because the app's role grants every user every record, and shall leave it to the list, the playbook page, the link page and the Word add-in to hide a row that fails the screens' own test. Since LB-766 the list, the playbook page and the chat gate carry the Admin case (obj-lb-playbook.r.an-admin-reads-drafts-too); a bug found 17 Nov on QA left the link page (`linkPageState`) and the list's row filter checking neither the Admin flag nor a shared chat (two of `canSee`'s five callers had been left with the caller's third and fourth arguments out since LB-766, PR #638), so an Admin or a chat sharer still read "you need access" there even though the page and the chat gate already let them in. Fixed the same day: `canSee` now takes one required viewer object instead of two optional trailing arguments, so a caller leaving a right out fails to compile; the link page reads the Admin flag and the playbook's chat rights the same way the page does, and the list reads chat rights for the rows its own owner/admin/audience checks cannot already decide. The Word add-in's review picker (`livePlaybooks.ts`) still checks neither the Admin flag nor a shared chat, left as it stood on purpose: whether a review may pick a PUBLISHED playbook the person can only see because they are an Admin or a chat sharer is unchanged behaviour, not part of this fix. The Admin flag the screens pass is `isLegalAdmin`, which asks for the Legal team's id and one Admin role id, both written into the code; dec.2026-11-19.side-and-level-roles-given-by-six-teams has it read the Legal access and Admin level roles from `legalAccess` instead, so that read is a gap.

```rule
id: obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything
ears: ubiquitous
uses: [obj-lb-playbook.c.may-see]
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [obj-lb-playbook.x.a-direct-read-gets-a-restricted-playbook]
proofs: [proof.playbook-today-a-direct-read-returns-a-restricted-playbook]
sources:
  - fe:data/playbookAccess.ts "THIS IS THE APP'S RULE, NOT THE PLATFORM'S. The app's role grants every user every"
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "canSee(p, { userId: me.userId, admin, chat: hasChat(p.chat_id) ? SOME_CHAT_RIGHTS : undefined })"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "!canSee(row, { userId: me.userId, admin: isLegalAdmin(me), chat: chat.rights })"
  - fe:review/logic/livePlaybooks.ts "return rows.filter((row) => row.status === 'live' && (sharing ? canSee(row, viewer(me)) : isOwner(row, me)))"
```

This is the gap pm:answers.md:98 names: "Today the screens only hide a restricted playbook and a direct
API call reads it". The decided rule is obj-lb-playbook.r.who-may-see-a-playbook.

```example
id: obj-lb-playbook.x.a-direct-read-gets-a-restricted-playbook
rules: [obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana published "Vendor MSA" to Restricted, shared with Ben only
  - Sam is signed in to the app and calls the server directly
when: Sam reads `OBJ_lb_playbook` directly
then:
  - today "Vendor MSA" comes back, with every clause readable the same way
  - Sam's own Playbooks list does not show it
proof: proof.playbook-today-a-direct-read-returns-a-restricted-playbook
```

#### obj-lb-playbook.r.editors-are-the-owner-and-chat-openers · The owner, and an Admin or a Contributor on the playbook's chat, may edit it
**The system shall** let a playbook's owner, and anyone who holds the Admin or the Contributor role on the chat kept on the playbook (`chat_id`), edit the playbook: its clauses, sections, name and description, and work on it in that chat; shall let a Commenter on that chat see the playbook and the chat, read only, and comment, with no composer and no edits; and shall let anyone else who may see it only read it, and clone it only when they hold the Legal access side role (obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy). Only the chat kept on the playbook counts, never a chat named in an address.

```rule
id: obj-lb-playbook.r.editors-are-the-owner-and-chat-openers
ears: ubiquitous
uses: [obj-lb-playbook.c.may-edit, obj-lb-playbook.c.may-see]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-13.a-chat-commenter-reads-the-playbook-only
questions: [q.playbook-publish-who-edits, q.obj-lb-playbook-chat-commenter-edits]
examples: [obj-lb-playbook.x.a-viewer-clones-instead, obj-lb-playbook.x.a-chat-commenter-reads-only, obj-lb-playbook.x.a-chat-contributor-edits-with-chat-from-the-list]
proofs: [proof.playbook-chat-contributor-edits-commenter-reads, proof.playbook-chat-commenter-edit-is-refused-by-the-server, proof.playbook-chat-admin-and-link-roles-decide-who-edits, proof.playbook-a-chat-named-in-the-address-gives-no-edit, proof.playbook-list-row-menu-chat-contributor-edits, proof.playbook-chat-commenter-reads-the-live-draft, proof.playbook-never-published-empty-draft-wording]
sources:
  - pm:answers.md "besides its owner, anyone who can open the chat behind a playbook may edit it, as its useCanEditArtifact does"
  - pm:answers.md "commentor should not be able to edit the playbook, but they should be able to view the playbook"
  - fe:data/playbookAccess.ts "export type PlaybookChatRights = { canSend: boolean; canComment: boolean }"
  - fe:data/chatShare.ts "return { canSend: works, canComment: works"
  - fe:clavia/playbooks/PlaybookChatGate.tsx "const chat = usePlaybookChatAccess(row, playbookKey, me.userId)"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

The screens read the person's own role row on the chat kept on the playbook, else the link's row
(fe:data/chatShare.ts "mappings.find((m) => m.principalType === 'g')"), and never the chat record's
merged rights: those add the app-wide role every user holds, so a Commenter would read as a
Contributor. Who may publish, restore a version, delete or hand a playbook over is a rule on each of
those action pages. On the screens, Publish and the title menu's Rename, Versions and Archive stay
the owner's (fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const mine = !!row && isOwner(row, me.userId) && !open.published");
an editor who is not the owner gets only Restore version there, on an older version
(fe:clavia/playbooks/playbookTitleMenu.ts "const restoreVersion = s.editor && s.viewingOld"), and changes the
name in the playbook's own title, as an editor of its name. A legal admin who is not the owner
gets Archive or Restore beside Delete even without editing it
(obj-lb-playbook.r.an-admin-reads-drafts-too).

```example
id: obj-lb-playbook.x.a-viewer-clones-instead
rules: [obj-lb-playbook.r.editors-are-the-owner-and-chat-openers]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "Vendor MSA", published to the workspace
  - Ben is a Legal Junior, may see it, and may not open its chat
when: Ben opens "Vendor MSA"
then:
  - Ben reads the published version, with no field he can type in
  - Ben may copy it with Duplicate on its row in the Playbooks list
proof: none
```

```example
id: obj-lb-playbook.x.a-chat-commenter-reads-only
rules: [obj-lb-playbook.r.editors-are-the-owner-and-chat-openers]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA", built in a chat
  - Ana shares that chat with Ben as a Commenter, and with Cara as a Contributor
when: Ben and Cara each open "Vendor MSA" in its chat
then:
  - Cara changes a clause, and the change is still there after a reload
  - Ben sees the playbook and the chat, with no composer, no Add Clause and no field he can type in
  - Ben may comment
  - neither sees Publish
proof: proof.playbook-chat-contributor-edits-commenter-reads
```

```example
id: obj-lb-playbook.x.a-chat-contributor-edits-with-chat-from-the-list
rules: [obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA" and shares its chat with Ben as a Contributor and Cara as a Commenter
when: Ben and Cara each open the Playbooks list and its row menu for "Vendor MSA", without opening the playbook
then:
  - Ben's row menu offers Edit with Chat
  - Cara's row menu has no Edit with Chat; only View, Copy Link and Download
proof: proof.playbook-list-row-menu-chat-contributor-edits
```

#### obj-lb-playbook.r.the-owner-is-who-created-it · The owner is the platform user who made the row
**The system shall** make the platform user who was signed in when a playbook row was made its owner, stamped by the platform and not chosen by the caller; a copy belongs to the person who made the copy.

```rule
id: obj-lb-playbook.r.the-owner-is-who-created-it
ears: ubiquitous
uses: []
cases: []
states: []
status: today
decision: dec.2026-10-31.playbook-owner-is-the-signed-in-user
questions: []
examples: [obj-lb-playbook.x.the-maker-owns-it]
proofs: []
sources:
  - fe:data/playbooks.ts "The platform user who created the row — the playbook's owner. Stamped by the platform."
  - fe:data/playbookAccess.ts "THE OWNER IS THE PLATFORM USER WHO CREATED THE ROW (`ownerUserId`)"
```

Today nothing changes the owner after that. The PM decided an owner or an Admin may hand a playbook
to someone else: obj-lb-playbook.change-owner.

```example
id: obj-lb-playbook.x.the-maker-owns-it
rules: [obj-lb-playbook.r.the-owner-is-who-created-it]
case: create
states: [obj-lb-playbook.s.draft]
given:
  - Ana is signed in
when: Ana builds a playbook by hand
then:
  - the new row's owner is Ana's platform user id
  - the Owner column shows Ana's name
proof: none
```

#### obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download · A list row's menu holds every option, with Copy Link and Download
**The system shall** give a row of the Playbooks list a menu of View, Edit with Chat, Rename, Share, Duplicate, Archive (or Restore), Copy Link, Download and, below a rule, Delete, and shall show each item only to whoever the same action lets in where the playbook itself offers it: View, Copy Link and Download to everyone who sees the row; Edit with Chat to an editor — the owner, or an Admin/Contributor on the playbook's chat (obj-lb-playbook.c.may-edit) — Rename to the owner and to a Legal Admin on any row (obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook), and Share to the owner, none of them on an archived playbook, and Share only while sharing is on; Duplicate where a copy can run (obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy); Archive to a Legal Admin alone, on any row not already archived, and never to the owner as such (obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives); Restore on an archived row to the owner and to a Legal Admin (obj-lb-playbook.lb-playbook-archive-unarchive.r.the-owner-or-a-legal-admin-restores); and Delete to a Legal Admin alone (obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes).

```rule
id: obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download
ears: ubiquitous
uses: [obj-lb-playbook.f.owner-user-id, obj-lb-playbook.f.status, obj-lb-playbook.c.sharing-is-on]
cases: [menu, who-may]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live, obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-04.playbook-row-menu-all-options
questions: [q.playbook-list-row-menu]
examples: [obj-lb-playbook.x.the-row-menu, obj-lb-playbook.x.the-row-menu-on-anothers-playbook, obj-lb-playbook.x.an-admin-archives-from-the-list, obj-lb-playbook.x.a-chat-contributor-edits-with-chat-from-the-list]
proofs: [proof.playbook-list-row-menu-admin-archive-restore, proof.playbook-list-row-menu-chat-contributor-edits, proof.playbook-list-row-menu-owner-archive-restore]
sources:
  - pm:answers.md "view , edit with chat , rename , duplicate , share and delete"
  - pm:request-2026-11-04-playbook-row-menu-all-options.md "we want all options"
  - pm:request-2026-11-17-playbook-roles-and-teams.md "archive or delete only a legal admin can do"
  - fe:clavia/playbooks/playbookListRules.ts "export function rowMenuItems(s: RowMenuState): RowMenuItem[] {"
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "rowMenuItems({ row, me, sharing, chat: isOwner(row, me.userId) ? undefined : rightsFor(row.chat_id, row.ownerUserId) })"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

Built for LB-212, which reverses LB-309: the prototype's six items are back on the row
(proto:src/playbooks.js "{ label: 'Edit with Chat', icon: 'rename', run: () => openPlaybook(pb.id, 'edit') },"),
and Copy Link and Download, which LB-309 added, stay between Duplicate and the rule. Delete to an
Admin is the PM's 2026-11-09 ruling (q.obj-lb-playbook-a-legal-admin-deletes-and-archives-completely);
since 2026-11-17 Delete sits on a row only for a Legal Admin, and a playbook's owner who is not one
does not get it (obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes)
(fe:clavia/playbooks/playbookListRules.ts "...(archiverOrDeleter ? (['delete'] as const) : []),"),
which closes the gap `f.playbook-row-menu-delete-owner-only` for Delete (Atlas LB-642). An item a person
may not run is not shown, as in the title menu, rather than shown greyed. The row itself still opens
the playbook, as View does (fe:clavia/playbooks/PlaybooksListScreen.tsx "onOpen={openRow}"). What Copy
Link copies is obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published; which version
Download gives is obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version; what Share
writes is obj-lb-playbook.set-audience.

Found missing on QA on 17 Nov, and fixed the same day (LB-912): the row menu for a playbook the
viewer does not own carried no Archive (or Restore), even for a Legal Admin, and carried no Edit
with Chat for anyone the playbook's chat is shared with as an Admin or a Contributor — both already
decided, on obj-lb-playbook.r.an-admin-reads-drafts-too and obj-lb-playbook.c.may-edit respectively,
and already offered on the playbook's own page and title menu; the list's own row menu alone had
not caught up. A code error, not a book error: the row menu simply never read either right.

Found again the same day on Sujal Aggarwal's review of that fix (LB-912, second pass): the row menu
still carried no Archive (or Restore) on the viewer's OWN row, though the title menu already offers
it there (screen.playbook-artifact.archive, screen.playbook-artifact.restore-to-drafts) and the rule
above already says "whoever the same action lets in where the playbook itself offers it". A second
code error, the same shape as the first: the row menu's `rowMenuItems` kept Archive/Restore behind an
explicit "not the owner" check instead of the owner-or-admin test every other owner item in this menu
uses. Fixed the same day: the row menu now offers Archive (or Restore) to the owner on their own row
too, the same `mayDeletePlaybook` test Delete already uses on this menu.

Since overruled by the PM on 17 Nov (pm:request-2026-11-17-playbook-roles-and-teams.md "archive or
delete only a legal admin can do"): Archive and Delete on the row are now a Legal Admin's alone, the
owner included in the refusal, and the owner keeps only Restore. The owner-and-admin wording above is
what the row did on 17 Nov, kept for anyone reading back.

```example
id: obj-lb-playbook.x.the-row-menu
rules: [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download]
case: menu
states: [obj-lb-playbook.s.live]
given:
  - Ana holds the Legal access side role and the Senior level role, and owns the published playbook "Vendor MSA"; sharing is on
when: Ana opens the menu on its row in the Playbooks list
then:
  - the menu shows View, Edit with Chat, Rename, Share, Duplicate, Copy Link and Download
  - it shows no Archive and no Delete, because Ana is not a Legal Admin
proof: none
```

```example
id: obj-lb-playbook.x.the-row-menu-on-anothers-playbook
rules: [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download]
case: who-may
states: [obj-lb-playbook.s.live, obj-lb-playbook.s.archived]
given:
  - Ben holds the Legal access side role; Ana owns "Vendor MSA", published to the workspace
  - Ana also owns "Old NDA", archived
when: Ben opens the menu on the row of "Vendor MSA", and Ana opens the menu on the row of "Old NDA"
then:
  - Ben's menu shows View, Duplicate, Copy Link and Download, and nothing else
  - Ana's menu on "Old NDA" has no Edit with Chat, Rename or Share; Restore is there, and Delete is not, because Ana is not a Legal Admin
proof: none
```

#### obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published · A row's Copy Link copies the link page once published, else the playbook's own page
**The system shall** put on the clipboard, for Copy Link on a Playbooks list row, the playbook's link page (`/playbooks/<link name>/details`) when it is published and has a link name, and otherwise the playbook's own page (`/playbooks/<key>`), and say "Link copied." or that the clipboard could not be reached; it writes nothing.

```rule
id: obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published
ears: ubiquitous
uses: [obj-lb-playbook.c.may-see]
cases: [menu]
states: [obj-lb-playbook.s.live, obj-lb-playbook.s.draft, obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-03.playbooks-list-honest-and-row-menu
questions: []
examples: [obj-lb-playbook.x.a-draft-row-copies-its-own-page]
proofs: []
sources:
  - pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md "Copy Link: the link page once published, else the playbook's own page"
  - fe:clavia/playbooks/playbookListRules.ts "return row.status === 'live' && row.unique_name ? copyPlaybookLink(row.unique_name, say) : copyPlaybookPageLink(row.playbook_key, say)"
```

A draft and an archived playbook have no working link page (obj-lb-playbook.r.a-link-opens-one-playbook),
so their own page is copied. It opens for whoever may see the playbook, and says why not to anyone else.

```example
id: obj-lb-playbook.x.a-draft-row-copies-its-own-page
rules: [obj-lb-playbook.r.a-row-copy-link-copies-the-link-page-once-published]
case: menu
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA", key vendor-msa, never published
when: Ana picks Copy Link on its row
then:
  - the clipboard holds the address of /playbooks/vendor-msa
  - a message says Link copied.
proof: none
```

#### obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version · A row's Download gives the owner the current draft and anyone else the published version
**The system shall** build, for Download on a Playbooks list row, a Word `.docx` file of the playbook as it reads now when the person is its owner, and of its published version for anyone else; when there is no published version to give, it says "Couldn't download this playbook. Try again." and saves nothing.

```rule
id: obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version
ears: ubiquitous
uses: [obj-lb-playbook.c.may-see]
cases: [menu, who-may]
states: [obj-lb-playbook.s.live, obj-lb-playbook.s.draft, obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-29.a-playbook-download-is-a-docx
questions: []
examples: [obj-lb-playbook.x.a-reader-downloads-the-published-text]
proofs: []
sources:
  - pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md "Download: a non-owner gets the published version, the owner the current draft"
  - fe:clavia/playbooks/playbookListRules.ts "return isOwner(row, me)"
  - fe:clavia/playbooks/downloadPlaybook.tsx "usePlaybookVersions(mine ? undefined : row.playbook_key)"
  - fe:clavia/playbooks/downloadPlaybook.tsx "zip.file('word/document.xml', document)"
```

```example
id: obj-lb-playbook.x.a-reader-downloads-the-published-text
rules: [obj-lb-playbook.r.a-row-download-gives-a-non-owner-the-published-version]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana owns "Vendor MSA", published as v3, and has changed a clause since
  - Ben may see it
when: Ben picks Download on its row
then:
  - Ben's file holds v3 as published, without Ana's later change
  - when Ana picks Download, her file holds the change
proof: none
```

#### obj-lb-playbook.r.the-list-says-what-went-wrong · The Playbooks list says what it could not show
**The system shall** show, when the playbook read is refused with a reason, "These playbooks could not be loaded." followed by that reason, and "These playbooks could not be loaded. Check your connection and try again." for any other failure; show a dash, never 0, in every Clauses cell while the clause-count read is out, when it fails and when it was cut; and say under the table "Only the first <n> playbooks could be read." when the playbook read was cut (past 10000 playbooks, or when its first page states no total), "Clause counts could not be loaded." (with a refusal's reason) when the count read failed, and "Clause counts are not shown: there are more than 6000 clauses to count." when it was cut; read the clause rows page by page, 300 at a time, to the total the first page states, so the Clauses cells show a count for every playbook however many clause rows the playbooks hold together, and cut the count only past 6000 clause rows or when the first page states no total; an answer with no records list counts as a failure.

```rule
id: obj-lb-playbook.r.the-list-says-what-went-wrong
ears: ubiquitous
uses: []
cases: [piece-fails, partly-loaded]
states: []
status: decided
decision: dec.2026-11-03.playbooks-list-honest-and-row-menu
questions: [q.playbooks-list-clause-count-cut]
examples: [obj-lb-playbook.x.a-refused-read-says-why, obj-lb-playbook.x.many-clauses-are-all-counted, obj-lb-playbook.x.a-cut-count-shows-dashes]
proofs: []
sources:
  - pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md "a refused answer shows its reason in the error line"
  - pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md "A failed clause count shows a dash, not 0"
  - pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md "A list cut at 300 says so, and pages the rest if the data layer allows"
  - pm:request-2026-11-03-playbooks-list-honest-and-row-menu.md "An answer with no status counts as a failure"
  - pm:answers.md "Please remove this filter"
  - fe:clavia/playbooks/playbookListRules.ts "return `${LIST_FAILED} ${reason ?? LIST_TRY_AGAIN}`"
  - fe:clavia/playbooks/playbookListRules.ts "if (read.loading || read.error || !read.complete) return '—'"
  - fe:clavia/playbooks/playbookListRules.ts "if (args.playbooksCut) notes.push(`Only the first ${args.playbooksLimit} playbooks could be read.`)"
  - fe:data/bindings.ts "throw new Error('unexpected fetch response: no response.objects')"
```

A reason is shown only when the failure carries one the platform or an automation answered
(fe:clavia/playbooks/playbookListRules.ts "if (!(failure as { payload?: unknown } | null)?.payload) return undefined");
any other error's text is internal and is never shown. The playbook read does not page the rest yet
(dec.2026-11-03.playbooks-list-honest-and-row-menu). The clause-count read does since LB-568: the
note "more than 300 clauses" showed for everyone who could see more than 300 clause rows, so the
Clauses column was empty for them, and the PM asked for the cut to go (pm:answers.md "Please remove this filter"). The list
calls no automation once its row menu holds only Copy Link and Download, so no automation answer
with a missing `success` reaches it.

```example
id: obj-lb-playbook.x.a-refused-read-says-why
rules: [obj-lb-playbook.r.the-list-says-what-went-wrong]
case: piece-fails
states: []
given:
  - Ben's role may not read OBJ_lb_playbook, and the platform refuses the read with "Access denied"
when: Ben opens the Playbooks list
then:
  - the list says These playbooks could not be loaded. Access denied
proof: none
```

```example
id: obj-lb-playbook.x.many-clauses-are-all-counted
rules: [obj-lb-playbook.r.the-list-says-what-went-wrong]
case: partly-loaded
states: []
given:
  - Ana may see 30 playbooks with 996 clause rows between them, 25 of them in "MSA Playbook"
when: Ana opens the Playbooks list
then:
  - the Clauses cell of "MSA Playbook" shows 25, and every other row shows its own count
  - no note about clause counts under the table
proof: none
```

```example
id: obj-lb-playbook.x.a-cut-count-shows-dashes
rules: [obj-lb-playbook.r.the-list-says-what-went-wrong]
case: partly-loaded
states: []
given:
  - Ana may see 200 playbooks with 6100 clause rows between them
when: Ana opens the Playbooks list
then:
  - every Clauses cell shows a dash
  - under the table: Clause counts are not shown: there are more than 6000 clauses to count.
proof: none
```

#### obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it · An empty view of the Playbooks list says, under its title, what would fill it
**While** no playbook is drawn, **the system shall** show, under the view's title, "Define playbooks with baselines, fallbacks, and negotiation guidelines for contract reviews" when no status is chosen, "Nothing is published yet. Publish a draft and reviews will start using it." under Published, "No drafts. New Playbook starts one." under Draft, and "Nothing is archived." under Archived.

```rule
id: obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it
ears: state
uses: [obj-lb-playbook.c.may-see]
cases: []
states: []
status: decided
decision: dec.2026-11-30.playbooks-list-empty-state-second-lines
questions: []
examples: [obj-lb-playbook.x.an-archived-view-with-nothing-in-it]
proofs: []
sources:
  - pm:request-2026-10-31-composer-plus-menu.md "Define playbooks with baselines, fallbacks, and negotiation guidelines"
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "Define playbooks with baselines, fallbacks, and negotiation guidelines for contract reviews"
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "Nothing is published yet. Publish a draft and reviews will start using it."
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "No drafts. New Playbook starts one."
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "Nothing is archived."
```

The enterprise chat's Playbooks page says the first line when it has none, and the status views are
this app's own; engineering decided on Atlas LB-1282 (2026-11-30) that the four stand word for word
(dec.2026-11-30.playbooks-list-empty-state-second-lines). The titles are in the Playbooks list's own
Empty bullet on screens/part-2-playbooks.md.

```example
id: obj-lb-playbook.x.an-archived-view-with-nothing-in-it
rules: [obj-lb-playbook.r.an-empty-playbooks-view-says-what-would-fill-it]
case: n/a: an always-true rule, not a case
states: []
given:
  - Ana may see 4 playbooks, none of them archived
when: Ana opens the Playbooks list and picks Archived
then:
  - it reads "Nothing archived" with "Nothing is archived." under it
  - it does not read the line it shows with no status chosen
proof: none
```

#### obj-lb-playbook.r.live-names-are-unique · Two published playbooks may not share a name
**The system shall** refuse to publish or rename a playbook when another published playbook already has the same name, so the agent's lookup by name always finds the right one.

```rule
id: obj-lb-playbook.r.live-names-are-unique
ears: ubiquitous
uses: []
cases: [bad-input]
states: [obj-lb-playbook.s.live]
status: decided
decision: dec.2026-11-02.playbook-stored-shape
questions: [q.obj-lb-playbook-live-names-unique]
examples: [obj-lb-playbook.x.a-second-live-nda-is-refused]
proofs: []
sources:
  - pm:answers.md "two live playbooks may not share a name, so the agent's lookup by name always finds the right one"
```

Today nothing stops two. The agent's tool reads every live playbook it may and picks the one whose
name matches (live:ask-clavia.get_playbook_by_name.v6.ts "by exact name"). How names are compared
(case, spaces) is the rename and publish pages' rule.

```example
id: obj-lb-playbook.x.a-second-live-nda-is-refused
rules: [obj-lb-playbook.r.live-names-are-unique]
case: bad-input
states: [obj-lb-playbook.s.live]
given:
  - the published playbook "NDA" exists
  - Ana's draft is also named "NDA"
when: Ana publishes her draft
then:
  - the publish is refused, with the reason that a published playbook is already named "NDA"
  - Ana's draft stays a draft
proof: none
```

#### obj-lb-playbook.r.the-agent-tools-read-live-playbooks · Today the agent's tools read published playbooks the person may see, and ignore the sharing setting
**The system shall**, today, let the agent's playbook tools read only published playbooks, each at its published version, and only those whose audience is not Restricted, or that the running user owns, or whose people list holds the running user; the tools do not look at whether sharing is off.

```rule
id: obj-lb-playbook.r.the-agent-tools-read-live-playbooks
ears: ubiquitous
uses: [obj-lb-playbook.c.may-see, obj-lb-playbook.c.sharing-is-on]
cases: [who-may]
states: [obj-lb-playbook.s.live]
status: today
decision: none
questions: []
examples: [obj-lb-playbook.x.the-agent-reads-a-workspace-playbook]
proofs: []
sources:
  - live:clavia.read_playbooks.v7.ts "properties_status"
  - live:clavia.read_playbooks.v7.ts "properties_audience"
  - live:ask-clavia.get_playbook_by_name.v6.ts "Reads one live playbook the running user may see"
```

Two tools do this: `Clavia | Read playbooks` and `Ask Clavia | Get playbook by name`. Neither has a
saved copy in `backend/entities` that matches what runs (f.playbook-live-exports-not-saved). The
Admin case is missing here too.

```example
id: obj-lb-playbook.x.the-agent-reads-a-workspace-playbook
rules: [obj-lb-playbook.r.the-agent-tools-read-live-playbooks]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - "Vendor MSA" is published to the workspace
  - the app's sharing setting is turned off
when: Ben asks the agent for the vendor playbook
then:
  - today the agent's tool returns "Vendor MSA" at its published version
proof: none
```

#### obj-lb-playbook.r.the-agent-reads-only-what-the-person-could-open · The agent's tools read only what the person could open on screen
**When** the agent reads playbooks for a person, **the system shall** return only the playbooks that person could open on screen, so while sharing is off the agent reads only that person's own.

```rule
id: obj-lb-playbook.r.the-agent-reads-only-what-the-person-could-open
ears: event
uses: [obj-lb-playbook.c.may-see, obj-lb-playbook.c.sharing-is-on]
cases: [who-may]
states: [obj-lb-playbook.s.live]
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-agent-obeys-sharing-off]
examples: [obj-lb-playbook.x.sharing-off-the-agent-reads-your-own]
proofs: []
sources:
  - pm:answers.md "when sharing is off, the agent's tools read only what the person could open on screen"
```

The gap is the tools in obj-lb-playbook.r.the-agent-tools-read-live-playbooks.

```example
id: obj-lb-playbook.x.sharing-off-the-agent-reads-your-own
rules: [obj-lb-playbook.r.the-agent-reads-only-what-the-person-could-open]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - "Vendor MSA" is Ana's, published to the workspace
  - the app's sharing setting is turned off
when: Ben asks the agent for the vendor playbook
then:
  - the agent's tool returns no "Vendor MSA"
  - the agent says it found no playbook Ben may use
proof: none
```

#### obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time · The list reads every playbook, 200 at a time, and draws 25 more as you scroll
**The system shall** read every playbook for the Playbooks list, 200 to a page, newest change first, to the total the first page states, show "Loading playbooks…" until every page answers, and draw 25 rows at a time as the person scrolls, with no line under the table that says how many, as Intake has none; the tabs, the status filter, the search and the sort all work in the browser on the whole read, so clearing them shows every playbook in it again. The chosen tab **shall** be drawn as a filled pill, with no line drawn under it, and **when** a tab is chosen **the system shall** start the list again at its first row, since the new tab shows other rows (dec.2026-11-29.playbooks-tabs-fill-and-start-at-the-top).

```rule
id: obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time
ears: ubiquitous
uses: [obj-lb-playbook.c.may-see, obj-lb-playbook.c.sharing-is-on]
cases: [loads-in-pieces, before-first-answer, filter-cleared]
states: []
status: decided
decision: dec.2026-11-29.playbooks-tabs-fill-and-start-at-the-top
questions: []
examples: [obj-lb-playbook.x.sixty-playbooks-scroll-in, obj-lb-playbook.x.a-tab-switch-starts-at-the-top]
proofs: []
sources:
  - fe:data/playbooks.ts "export const PLAYBOOKS_LIMIT = 200"
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "revealBy={25}"
  - fe:data/playbooks.ts "export const PLAYBOOK_READ_LIMIT = PLAYBOOKS_LIMIT * 50"
  - pm:request-2026-11-11-lb-568-569-playbook-list.md "Keep the behavior same as this intake page. And maybe keep pagination size 25."
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "Loading playbooks…"
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "defaultSort={{ key: 'updated', dir: -1 }}"
  - pm:request-2026-11-02-infinite-scroll-lists.md "For both intake as well as the playbook."
  - fe:clavia/clavia.css ".pb-tab-bar { display: none; }"
  - fe:clavia/playbooks/PlaybooksListScreen.tsx "rootRef.current?.closest('.view')?.scrollTo({ top: 0 })"
```

Past 200 playbooks the list reads on to the end; only a read past 10000 playbooks, or one whose
first page states no total, says under the table that it could not read them all
(obj-lb-playbook.r.the-list-says-what-went-wrong). The tab, status and search
are not in the page's address, so a reload or a shared link starts on All, Any status, no search
(fe:clavia/playbooks/PlaybooksListScreen.tsx "const [status, setStatus] = useState<PlaybookStatus"). A
load failure says so, with a refusal's reason (obj-lb-playbook.r.the-list-says-what-went-wrong).

```example
id: obj-lb-playbook.x.sixty-playbooks-scroll-in
rules: [obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time]
case: loads-in-pieces
states: []
given:
  - Ana may see 60 playbooks
when: Ana opens the Playbooks list and scrolls to the bottom twice
then:
  - "Loading playbooks…" shows until the read answers
  - 25 rows show first, then 50, then all 60
  - no line under the table says how many are shown
  - the All tab counts 60 from the start
proof: none
```

```example
id: obj-lb-playbook.x.a-tab-switch-starts-at-the-top
rules: [obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time]
case: filter-cleared
states: []
given:
  - Ana owns 60 playbooks and may see 40 of Priya's, so the All tab lists 100
when: Ana opens the Playbooks list, scrolls past the first 50 rows, then presses the tab "Yours"
then:
  - the "Yours" tab is drawn as a filled pill, and no line is drawn under it
  - the list shows Ana's own playbooks, at its first row, not where the All list was scrolled to
proof: none
```

#### obj-lb-playbook.r.the-list-figures · The list's Clauses and Version columns are worked out in the browser
**The system shall** show, on each list row, the number of its clauses, counted from one read of the clause rows of every listed playbook, 0 for a playbook that read found no clause for, a dash when the count is not known for sure (obj-lb-playbook.r.the-list-says-what-went-wrong), and the version reviews use for a published playbook or the playbook's own version number otherwise. For a row that is not the reader's own, **the system shall** count the clauses of the version that reader may open — the published version the Version column names — and **shall** show a dash while that version's clauses are not known, so the Clauses figure and the Version cell on one row are always about the same version.

```rule
id: obj-lb-playbook.r.the-list-figures
ears: ubiquitous
uses: []
cases: [figures]
states: [obj-lb-playbook.s.live, obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-11-29.a-read-only-playbook-shows-its-version
questions: []
examples: [obj-lb-playbook.x.a-published-playbook-shows-its-published-number]
proofs: []
sources:
  - fe:data/playbooks.ts "export const CLAUSES_LIMIT = 300"
  - fe:clavia/playbooks/playbookListRules.ts "return count ?? 0"
  - fe:clavia/playbooks/playbookModel.ts "return row.status === 'live' && row.published_version != null ? row.published_version : (row.version ?? 1)"
  - fe:clavia/playbooks/playbookListRules.ts "if (args.owner) return args.counts.get(args.row.playbook_key) ?? 0"
```

The count read takes 300 rows a page and reads every page to the total the first page states,
up to 6000 rows, and says whether it was cut
(fe:data/playbooks.ts "const cut = first.hasMore === true && (first.total === undefined || first.total > CLAUSE_COUNT_LIMIT)").
Since LB-308 the list shows a dash in every cell when it was cut, never a short count as true
(obj-lb-playbook.r.the-list-says-what-went-wrong). Before LB-568 the cut was at 300 rows, which
hid every count from anyone who could see more than 300 clauses.

```example
id: obj-lb-playbook.x.a-published-playbook-shows-its-published-number
rules: [obj-lb-playbook.r.the-list-figures]
case: figures
states: [obj-lb-playbook.s.live]
given:
  - "Vendor MSA" has 12 clauses, was published as v3, and `version` is 3
when: Ana opens the Playbooks list
then:
  - the row shows a dash in Clauses, then 12
  - the row shows v3 in Version
proof: none
```

#### obj-lb-playbook.r.a-link-opens-one-playbook · A playbook's own address and its link page open it, or say why not
**The system shall** open a playbook full screen over the list at `/playbooks/<key>`, and the published version at `/playbooks/<link name>/details`; a key waiting out its Undo goes back to the list, a link name no published playbook holds shows the broken link page, a person who may not see it gets the no-access page, and a key that names no playbook says the playbook no longer exists when its reads have answered with no row; until the page knows which, it shows the playbook's own frame — the bar, the clause index and the sheet — in grey, with "Opening the playbook…" on the sheet, drawn the same at every one of those waits so the whole open reads as one, with no fade-in of the frame or of the playbook drawn over it once it answers.

```rule
id: obj-lb-playbook.r.a-link-opens-one-playbook
ears: ubiquitous
uses: [obj-lb-playbook.c.may-see]
cases: [direct-link, link]
states: [obj-lb-playbook.s.live]
status: today
decision: none
questions: []
examples: [obj-lb-playbook.x.a-link-to-a-draft-is-broken]
proofs: []
sources:
  - fe:clavia/screens/PlaybooksScreen.tsx "if (gone) return <Navigate to="
  - fe:data/playbookAccess.ts "if (!args.row || args.row.status !== 'live') return 'broken'"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "This playbook no longer exists."
  - fe:clavia/playbooks/PlaybookDetailsPage.tsx "Opening the playbook…"
  - fe:clavia/playbooks/playbookModel.ts "!read.loading && !read.row"
  - fe:clavia/playbooks/PlaybookOpening.tsx "A playbook while it opens: its own frame — the bar, the clause index and the sheet — drawn"
  - fe:clavia/playbooks/PlaybookOpening.tsx "The same in the docked canvas and on the link page, at each of the waits the page goes"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "drawn over its opening frame: no fade-in of its own, or it blinks out and back (PlaybookOpening)"
```

A read the browser has paused because it is offline has no answer and is not told apart today: the
page takes it as no row and says gone or broken (f.2026-11-11-a-paused-read-reads-as-gone).

The words on the blocked pages are the screens page's. The deleted state for a playbook that is gone
is conv.deleted-link.r.a-deleted-link-reads-as-deleted.

```example
id: obj-lb-playbook.x.a-link-to-a-draft-is-broken
rules: [obj-lb-playbook.r.a-link-opens-one-playbook]
case: direct-link
states: [obj-lb-playbook.s.archived]
given:
  - "Vendor MSA" was published with the link name "vendor-msa-a1b2c3", then archived
when: Ben opens `/playbooks/vendor-msa-a1b2c3/details`
then:
  - Ben sees the page that says the link is broken
  - no clause of "Vendor MSA" is shown
proof: none
```

#### obj-lb-playbook.r.publish-from-archived · Publish refuses an archived playbook
**If** the owner publishes a playbook that is archived, **then the system shall** refuse, write nothing, and say to restore it to a draft first, so a playbook comes back from the archive only as a draft.

```rule
id: obj-lb-playbook.r.publish-from-archived
ears: unwanted
uses: [obj-lb-playbook.f.status]
cases: [locked]
states: [obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-publish-from-archived]
examples: [obj-lb-playbook.x.publish-an-archived-playbook]
proofs: []
sources:
  - pm:answers.md "refuse: publish refuses an archived playbook and says to restore it to a draft first"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "{publisher && sharingOn(sharing) && !archived && !viewingOld && ("
  - live:playbook.publish.v3.ts "sets the playbook live at that version number."
```

Today the Publish button shows on an archived playbook, and the publish automation does not look at
the status, so it puts it live again and reviews use it at once (f.playbook-publish-ignores-status).
The publish page cites this rule and does not repeat it.

```example
id: obj-lb-playbook.x.publish-an-archived-playbook
rules: [obj-lb-playbook.r.publish-from-archived]
case: locked
states: [obj-lb-playbook.s.archived]
given:
  - Ana archived "Vendor MSA" so reviews would stop using it
when: Ana opens it and presses Publish, which runs obj-lb-playbook-version.lb-playbook-publish
then:
  - the publish is refused with words that say to restore it to a draft first
  - "Vendor MSA" stays archived, and no version is written
proof: none
```

#### obj-lb-playbook.r.an-admin-reads-drafts-too · An Admin sees every playbook, drafts too, and only reads it unless also an editor
**While** a person is an Admin on the Legal team, **the system shall** let them see every playbook, draft, published or archived, and shall let them only read it, with no field to type in and, beyond Delete, Archive, Restore and Change owner, no owner's control, unless they may also edit it.

```rule
id: obj-lb-playbook.r.an-admin-reads-drafts-too
ears: state
uses: [obj-lb-playbook.c.may-see, obj-lb-playbook.c.may-edit]
cases: [who-may]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live, obj-lb-playbook.s.archived]
status: removed
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.playbook-admins-see-all-drafts-too]
examples: [obj-lb-playbook.x.priya-reads-a-draft, obj-lb-playbook.x.an-admin-opens-a-restricted-playbooks-link]
proofs: [proof.playbook-admin-opens-a-restricted-playbooks-link, proof.playbook-list-row-menu-admin-archive-restore]
sources:
  - pm:answers.md "yes, drafts too: an admin sees every playbook, draft or live, read only unless they are also an editor"
```

Since 2026-11-17 the archive and the delete are an Admin's **alone** and no longer the owner's
(q.obj-lb-playbook-archive-and-delete-are-an-admins-alone), and handing a playbook over was already
theirs (obj-lb-playbook.change-owner.r.the-owner-or-an-admin-hands-it-over). Since LB-766, `canSee`
and the title menu carry the Admin case on the list and the playbook page
(obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything); the link page carries it too
since the 17 Nov fix (same rule). Change owner is not built yet (`ours: no-code-yet`).

**Withdrawn on 2026-11-17.** The PM read this back and ruled the other way on the half that made the
Admin a reader: "Legal admin can do all the ctions see edit create a playbook or see edit a playbook
of anyone else all playbooks are shown to legal admins can publish as well"
(pm:request-2026-11-17-playbook-roles-and-teams.md). The Admin still sees every playbook, which is
obj-lb-playbook.r.who-may-see-a-playbook and stands; the reading-only part is replaced by
obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, which makes an Admin an editor of
every playbook. The rule is kept here as the record of what was decided on 2026-11-02.

#### obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook · A Legal Admin does every action on every playbook
**While** a person is a Legal Admin, **the system shall** let them see, edit, publish, archive and delete every playbook in the workspace, their own and anybody else's, in every state, and **shall** draw each of those controls for them, so an Admin never has to be made an editor of a playbook to work on it. **The system shall** count editing through the playbook's chat as one of those controls: an Admin **shall** be offered it on every playbook and **shall** be let into the chat kept on it (`chat_id`) to edit there, without being shared on that chat and whatever share role the chat holds for them. A Legal Admin holds the Legal access and Admin roles. Neither a Non-Legal Admin nor a chat's Admin share role counts. **One thing is outside this**, settled by the PM on 2026-11-23 as dec.2026-11-23.who-sets-a-playbooks-audience-stays-the-owners: who can view a playbook, and its link name, stay the owner's alone, so an Admin may publish a playbook they do not own and still **shall** be refused a change to who it reaches (obj-lb-playbook.set-audience.r.only-the-owner-sets-who-can-view). The heading above says every action; this is the exception to read it against.

```rule
id: obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook
ears: state
uses: [obj-lb-playbook.c.may-see, obj-lb-playbook.c.may-edit, obj-lb-playbook.c.may-create]
cases: [who-may]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live, obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.obj-lb-playbook-a-legal-admin-does-everything, q.obj-lb-playbook-edit-via-chat-shows-to-a-legal-admin]
examples: [obj-lb-playbook.x.an-admin-works-on-anothers-playbook]
proofs: []
sources:
  - pm:answers.md "an Admin on the Legal team may do every action on every playbook, their own and anybody else's"
  - pm:request-2026-11-17-playbook-roles-and-teams.md "Legal admin can do all the ctions see edit create a playbook or see edit a playbook of anyone else all playbooks are shown to legal admins can publish as well"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

**The screens carry it; the server does not yet.** The screens now let a Legal Admin see, edit in
place, publish, restore, archive and delete every playbook, and keep archive and delete from an owner
who is not one (fe:data/playbookAccess.ts "return isOwner(row, viewer.userId) || viewer.admin || !!viewer.chat?.canSend"),
and they ask `isLegalAdmin`, which reads the Legal access and Admin level roles in `legalAccess`
(dec.2026-11-19.side-and-level-roles-given-by-six-teams). The deployed automations still check
editing against the owner and the playbook's chat (obj-lb-playbook.c.may-edit), publishing against
the owner alone, and the archive and the delete against the owner alone as well. Those places have to
learn the Admin case, and the archive and the delete have to unlearn the owner
(obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives).

```example
id: obj-lb-playbook.x.an-admin-works-on-anothers-playbook
rules: [obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana, a Legal Senior, owns the draft "Vendor MSA" and has never published it
  - Priya is a Legal Admin, is not an editor of it and may not open its chat
when: Priya opens "Vendor MSA" from the Playbooks list, changes a clause, publishes it, and then deletes it
then:
  - every one of those is allowed, because she is an Admin: the clause saves, the publish writes a version and sets it live, and the delete goes through
  - no step asks whether she owns it or whether the playbook's chat is shared with her
  - read back: reopening the playbook shows Priya's clause wording and the playbook reading Published at the new version, and after the delete the Playbooks list no longer holds it for Ana either
proof: none
```
```example
id: obj-lb-playbook.x.priya-reads-a-draft
rules: [obj-lb-playbook.r.an-admin-reads-drafts-too]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA", never published
  - Priya is a Legal Admin and may not open its chat
when: Priya opens the Playbooks list, then "Vendor MSA"
then:
  - "Vendor MSA" is in Priya's list
  - Priya reads it, with no field to type in, and its title menu offers no Publish, Rename or Share
  - Delete and Archive are hers even so (decided 2026-11-09), fixed LB-766
proof: none
```

```example
id: obj-lb-playbook.x.an-admin-archives-from-the-list
rules: [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download]
case: who-may
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.archived]
given:
  - Ana owns the draft "Vendor MSA", never published
  - Priya is a Legal Admin and may not open its chat
when: Priya opens the Playbooks list and opens Vendor MSA's row menu, without opening the playbook itself
then:
  - the row menu offers View, Rename, Archive, Copy Link, Download and Delete: Rename because a Legal Admin renames on any row, Archive and Delete because they are a Legal Admin's
  - it offers no Edit with Chat, because she may not open its chat; no Share, which is the owner's; and no Duplicate, because Vendor MSA was never published and she is not its owner
  - picking Archive runs the same archive automation the title menu's Archive does, and the row then offers Restore in its place
proof: none
```

#### obj-lb-playbook.r.the-agent-reads-the-current-name-and-description · Today the agent finds a published playbook by its current name and reads its current description
**The system shall**, today, let the agent's lookup match a published playbook by the name its row holds now, and return the description its row holds now, while the clauses come from the published version; so a rename or a description edit reaches the agent at once, before any publish.

```rule
id: obj-lb-playbook.r.the-agent-reads-the-current-name-and-description
ears: ubiquitous
uses: [obj-lb-playbook.f.name, obj-lb-playbook.f.description]
cases: []
states: [obj-lb-playbook.s.live]
status: today
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-agent-reads-unpublished-name]
examples: [obj-lb-playbook.x.a-rename-reaches-the-agent-at-once]
proofs: []
sources:
  - live:ask-clavia.get_playbook_by_name.v6.ts "Fetch the playbook with this exact name"
  - live:ask-clavia.get_playbook_by_name.v6.ts "takes the clauses of its published OBJ_lb_playbook_version snapshot"
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
```

The PM kept it as it is (q.obj-lb-playbook-agent-reads-unpublished-name), so this is the rule, not a gap.

```example
id: obj-lb-playbook.x.a-rename-reaches-the-agent-at-once
rules: [obj-lb-playbook.r.the-agent-reads-the-current-name-and-description]
case: rename
states: [obj-lb-playbook.s.live]
given:
  - "NDA" is published as v2 to the workspace
when: Ana renames it "Mutual NDA" and does not publish, and Ben asks the agent for "NDA"
then:
  - today the agent finds no playbook named "NDA"
  - asked for "Mutual NDA", it returns the v2 clauses under the new name
proof: none
```

#### obj-lb-playbook.r.applies-to-has-no-editor · Nobody can set what a playbook applies to, and the contract match reads it
**The system shall** do with `applies_to` what q.obj-lb-playbook-applies-to-has-no-editor decides. Today no screen sets it, only seeded playbooks and their copies carry a value, the import never sets it, and the contract match's automatic mode picks a playbook by it.

```rule
id: obj-lb-playbook.r.applies-to-has-no-editor
ears: ubiquitous
uses: []
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-playbook-applies-to-has-no-editor]
examples: [obj-lb-playbook.x.a-new-playbook-is-never-matched-by-type]
proofs: []
sources:
  - fe:data/playbooks.ts "applies_to?: string[]"
  - be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_13.json "Auto: finds the live playbooks whose applies_to holds the request type code"
  - live:playbook.duplicate.v2.ts "applies_to: planTheDuplicate.result.applies_to.map((v) => v),"
```

```example
id: obj-lb-playbook.x.a-new-playbook-is-never-matched-by-type
rules: [obj-lb-playbook.r.applies-to-has-no-editor]
case: empty-input
states: [obj-lb-playbook.s.live]
given:
  - Ana built "Vendor MSA" by hand and published it
when: a contract review request asks the match to pick a playbook by type
then:
  - today "Vendor MSA" is never picked, because its `applies_to` is empty
proof: none
```

#### obj-lb-playbook.r.old-member-fields-go-after-the-move · The old member fields are dropped once any needed value is moved
**The system shall** copy any value still needed from the old member fields onto the platform user id, and then remove `owner` from the playbook and `by` and `by_label` from the version.

```rule
id: obj-lb-playbook.r.old-member-fields-go-after-the-move
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-02.playbook-stored-shape
questions: [q.obj-lb-playbook-drop-old-member-fields]
examples: [obj-lb-playbook.x.an-old-author-name-is-kept-by-id]
proofs: []
sources:
  - pm:answers.md "copy any value still needed onto the platform user id, then remove owner, by and by_label"
  - fe:clavia/playbooks/playbookModel.ts "person(row.ownerUserId, row.by_label)"
```

One reader still needs a value: the Versions list falls back to `by_label` when the platform cannot
name the version's author. Every value written now is "Unknown user"
(live:playbook.publish.v3.ts "Unknown user"), so only old rows hold a name.

```example
id: obj-lb-playbook.x.an-old-author-name-is-kept-by-id
rules: [obj-lb-playbook.r.old-member-fields-go-after-the-move]
case: stored-shape
states: []
given:
  - an old version row has `by_label` "Ana Ruiz" and an author id the platform cannot name
when: the old member fields are moved and dropped
then:
  - the version row has no `by` and no `by_label`
  - its author is a platform user id, and the Versions list names it, or shows the plain deleted state
proof: none
```

#### obj-lb-playbook.r.the-old-chargepoint-store-goes-after-the-move · The old ChargePoint playbook store is removed once the Word add-in reads ours
**The system shall** first point the Word add-in's agent at this app's playbooks, and then delete the old `chargepoint_legal_playbook_final` object and its rows.

```rule
id: obj-lb-playbook.r.the-old-chargepoint-store-goes-after-the-move
ears: ubiquitous
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-02.playbook-stored-shape
questions: [q.chargepoint-legal-playbook-final-remove]
examples: [obj-lb-playbook.x.the-word-agent-reads-ours-first]
proofs: []
sources:
  - pm:answers.md "point the Word add-in's agent at the Legal Brain playbook objects first, then delete the old object and its rows"
  - be:entities/ai_agent/e_6ad3251c4557fe49f9837b64_70.json "Get ChargePoint playbook"
```

The old store has no link to this one, and no app code reads it. The saved, not deployed, Ask Clavia
v3 read it (be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_3.json "chargepoint_legal_playbook_final").

```example
id: obj-lb-playbook.x.the-word-agent-reads-ours-first
rules: [obj-lb-playbook.r.the-old-chargepoint-store-goes-after-the-move]
case: stored-shape
states: []
given:
  - the Word add-in's agent still calls a tool shaped for the old store
when: the old store is to be removed
then:
  - the agent is changed to read Legal Brain's playbooks first
  - only then is `chargepoint_legal_playbook_final` deleted, with its rows
proof: none
```

#### obj-lb-playbook.r.the-comments-panel-says-a-read-failed · The comments panel says a read failed, and shows no old thread as current
**The system shall** show, in a playbook's comments panel, only the threads of the newest read of Legal Playbook | Comments that answered `success: true`; when a read fails, is refused, or answers with no `success: true`, show "The comments could not be loaded:" with the reason, and no thread from an earlier read, so no old thread's Reply, Resolve, Edit or Delete can be pressed; and take a write (comment, reply, edit, delete, resolve) whose answer has no `success: true` as a failure: a toast says so, the box keeps its words and Delete does not say Thread deleted.

```rule
id: obj-lb-playbook.r.the-comments-panel-says-a-read-failed
ears: ubiquitous
uses: []
cases: [piece-fails]
states: []
status: decided
decision: dec.2026-11-03.playbook-comments-say-a-read-failed
questions: []
examples: [obj-lb-playbook.x.a-failed-comments-read-hides-old-threads, obj-lb-playbook.x.a-comment-answer-with-no-status-is-not-saved]
proofs: []
sources:
  - pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md "when a read of the comments fails, the panel says so and stops showing old threads as current"
  - pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md "An answer with no status is not taken as success"
  - pm:request-2026-11-03-lb-341-playbook-comments-failed-read.md "The panel shows an error, not the old threads with live buttons"
  - fe:data/playbookComments.ts "if (error) return { ...NO_THREADS, error }"
  - fe:data/playbookComments.ts "if (out?.success !== true) {"
  - fe:data/playbookComments.ts "if (result.success !== true) throw new Error(fallback)"
  - fe:clavia/playbooks/PlaybookComments.tsx "The comments could not be loaded: {commentsReadReason(error)}"
```

#### obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view · The comments panel holds only the threads of the version on view
**While** a playbook is open on one of its versions, **the system shall** show in its comments panel only the threads left on that version, with no other version's threads shown or listed under another heading, and the Comment button's count **shall** count only that version's unresolved threads; a thread that names no version belongs to the newest version.

```rule
id: obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-11.playbook-comments-show-the-version-on-view
questions: [q.obj-lb-playbook-comments-version-on-view]
examples: [obj-lb-playbook.x.comments-on-version-two-only]
proofs: []
sources:
  - pm:answers.md "option A: the Comments panel and the Comment button's count hold only the version on view"
  - fe:clavia/playbooks/PlaybookComments.tsx "version == null ? true : t.version == null ? newest : t.version === version"
```

```example
id: obj-lb-playbook.x.comments-on-version-two-only
rules: [obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view]
given: QA-TEST Full Walkthrough copy copy has 1 thread left on version 5, 3 on version 4 and 2 on version 2
when: Nishtha opens version 2 and the comments panel
then:
  - the panel shows the 2 threads on Term left on version 2, and nothing headed On other versions
  - the Comment button's count is 2
  - read back: on version 4 the panel shows its 3 threads and the count is 3
proof: none
```

Comments on a playbook are `legal_comment` rows (dec.2026-11-02.playbook-comments-are-legal-comments),
and they behave as ChargePoint UAT's do (dec.2026-11-02.playbook-comments-follow-chargepoint). This
rule says only what the panel shows when an answer is not a plain success. The panel reads again
every 30 seconds; the next read that answers brings the threads back. The Comment button above the
list stays: a new comment is a write of its own, and a failed write says so.

```example
id: obj-lb-playbook.x.a-failed-comments-read-hides-old-threads
rules: [obj-lb-playbook.r.the-comments-panel-says-a-read-failed]
case: piece-fails
states: []
given:
  - Ana has a playbook's comments panel open, showing two open threads
when: the next read of the comments fails
then:
  - the panel says The comments could not be loaded, with the reason
  - neither thread is shown, so neither thread's Reply or Resolve can be pressed
proof: none
```

```example
id: obj-lb-playbook.x.a-comment-answer-with-no-status-is-not-saved
rules: [obj-lb-playbook.r.the-comments-panel-says-a-read-failed]
case: piece-fails
states: []
given:
  - Ana types a new comment on a playbook
when: she presses Comment and the answer comes back with no success field
then:
  - a toast says The comment was not saved.
  - the box keeps her words
proof: none
```

#### obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat · Send to Clavia sends a comment thread into the playbook's own chat, as the person, once per click
**When** the owner, or anyone who may send in the playbook's own chat (an Admin or a Contributor share role), picks Send to Clavia on a comment thread while they may comment on the version they are reading, **the system shall** open the playbook's own chat — the one already open on this route and page, if any, else a new one — and send the thread there as a message, as the person who pressed it; the thread goes in once for that click, and a reload of the same navigation never sends it again, but opens the playbook's chat as usual (LB-267, round 2, 20 Nov). Send to Clavia is never offered on the playbook's published link page.

```rule
id: obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat
ears: event
uses: []
cases: [who-may, same-time]
states: []
status: today
decision: none
questions: [q.obj-lb-playbook-send-to-clavia-commenter, q.obj-lb-playbook-send-to-clavia-from-link-page]
examples: [obj-lb-playbook.x.send-to-clavia-lands-in-the-open-chat, obj-lb-playbook.x.a-reload-does-not-resend-the-brief]
proofs: []
sources:
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const canOpenChat = !!row && (isOwner(row, me.userId) || !!chat.rights?.canSend || admin) && !open.published"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "// Send to Clavia: the owner's chat on this playbook, started with the thread as its brief —"
  - fe:clavia/artifact/viewers/PlaybookArtifact.tsx "canComment={onLatest}"
  - fe:clavia/playbooks/PlaybookComments.tsx "onSend={canComment && isOwner ? () => onSendToClavia(brief(t)) : undefined}"
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "Build with AI's brief starts a new chat; a comment thread's Send to Clavia lands on the"
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "(a reload keeps the route's state) is no brief: the page opens the playbook's chat as usual"
  - fe:clavia/playbooks/PlaybookAgentThread.tsx "whether this navigation's brief has gone already (this tab's session; a reload keeps it)"
```

This is the bug LB-267's round 2 fixed: before it, Send to Clavia navigated to the chat route the
page was already on, so the thread stayed mounted on its existing chat and the brief was dropped
(`brief={chatId ? undefined : brief}`). Now the brief goes into the chat already open there, and
`PlaybookAgentThread` remembers, in this tab's `sessionStorage`, that this navigation's brief was
sent, so a reload with the same route state opens the playbook's chat as any other open does,
never sending the thread again.

```example
id: obj-lb-playbook.x.send-to-clavia-lands-in-the-open-chat
rules: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat]
case: who-may
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA"; its chat is already open beside it, with turns already in it
  - Cal left a comment thread on one of its clauses
when: Ana picks Send to Clavia on Cal's thread
then:
  - the thread's words are sent, as Ana, into the chat already open beside the playbook
  - no new chat is started
proof: none
```

```example
id: obj-lb-playbook.x.a-reload-does-not-resend-the-brief
rules: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat]
case: same-time
states: [obj-lb-playbook.s.draft]
given: Ana just sent Cal's thread with Send to Clavia, and it shows in the chat
when: Ana reloads the page
then:
  - the playbook's chat opens as it is, with the sent message already in it
  - the thread is not sent a second time
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | obj-lb-playbook.create | fe:clavia/playbooks/NewPlaybookDialog.tsx "const created = await create({ playbookKey: newPlaybookKey() })" |
| create | obj-lb-playbook.lb-playbook-import-from-eb | be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_25.json "LB \| playbook.import_from_eb" |
| update | obj-lb-playbook.lb-playbook-on-clause-change | be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_14.json "LB \| playbook.on_clause_change" |
| delete | obj-lb-playbook.lb-playbook-archive-delete | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "delete" |
| archive | obj-lb-playbook.lb-playbook-archive-archive | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "archive" |
| restore | obj-lb-playbook.lb-playbook-archive-unarchive | be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "unarchive" |
| restore | obj-lb-playbook.lb-playbook-restore-version | be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "LB \| playbook.restore_version" |
| move | n/a: a playbook has no field naming a folder, a team or a workspace, so there is nowhere to move it | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "A negotiation playbook: the positions Clavia checks a contract against." |
| copy | obj-lb-playbook.lb-playbook-duplicate | live:playbook.duplicate.v2.ts "LB \| playbook.duplicate" |
| merge | n/a: playbooks are never merged; no automation folds two into one | be:entities/ENTITY_TYPE/OBJ_lb_playbook_12.json "A negotiation playbook: the positions Clavia checks a contract against." |
| rename | obj-lb-playbook.rename | fe:clavia/playbooks/playbookRowDialogs.tsx "await edit({ playbook_key: row.playbook_key, op: 'rename', name: to })" |
| edit the description | obj-lb-playbook.edit-description | fe:clavia/playbooks/playbookEdits.ts "if (draft.description !== saved.description) return { op: 'set_description', description: draft.description }" |
| choose who can view | obj-lb-playbook.set-audience | fe:clavia/playbooks/playbookRowDialogs.tsx "await edit(setAudienceInput(playbookKey, next.audience, next.people))" |
| set the link name | obj-lb-playbook.set-link-name | fe:clavia/playbooks/PublishPlaybookDialog.tsx "await publish({ playbookKey: pb.id, linkName: linkWrites.withPublish })" |
| hand to a new owner | obj-lb-playbook.change-owner | pm:answers.md "the owner, or an Admin on the Legal team, may hand a playbook to a new owner" |
| keep the chat id | obj-lb-playbook.save-chat-id | pm:answers.md "the playbook keeps the id of its chat, so any editor on any device opens the same chat" |

Publishing writes a version row and this row's status. Its page sits on obj-lb-playbook-version,
where the inventory puts it: obj-lb-playbook-version.lb-playbook-publish.

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| obj-lb-playbook.history.playbook-events | obj-lb-playbook.lb-playbook-archive-delete, obj-lb-playbook.lb-playbook-restore-version, obj-lb-playbook.change-owner | one playbook history row each (decided), of a kind from kinds-playbook-history.md: kind.playbook-history.deleted, kind.playbook-history.restored, kind.playbook-history.owner-changed. Each carries who acted, as a platform user id, and when. They are kept in OBJ_lb_playbook_history (dec.2026-11-30.playbook-history-rows-live-in-their-own-object): a real delete and a restore write theirs; a change of owner is not built, so none of that kind is written yet | obj-lb-playbook.f.playbook-key · obj-lb-playbook.f.owner-user-id · obj-lb-playbook-version.f.number | no: the row keeps ids only, never a name or an email, so after a delete the screen shows the plain deleted state (conv.deleted-link.r.a-deleted-link-reads-as-deleted) | for ever, ids only; a person who is erased keeps their id and the screen shows Deleted user (q.obj-lb-playbook-history-kept-for) | pm:answers.md "writes one history row of who deleted which playbook and when, keeping ids and not personal values" · pm:answers.md "a history row records who restored which version and when" · pm:answers.md "a history row records it" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Write one deleted history row of ids (LB-1358)" · be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "Write one restored history row of ids (LB-1362)" · pm:answers.md "playbook history rows are kept as long as the app runs" |

The other playbook actions write no history row: create, rename, the description, who can view, the
link name, archive, restore to drafts, duplicate, the import and the clause stamp. A publish writes
one, on obj-lb-playbook-version (obj-lb-playbook-version.history.published). The one personal field,
the old `owner` member key, is copied by no history row. Since 2026-11-30 the rows are kept in
OBJ_lb_playbook_history (dec.2026-11-30.playbook-history-rows-live-in-their-own-object); the
owner-changed kind waits for obj-lb-playbook.change-owner to be built.

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| obj-lb-playbook.keep.until-deleted | A playbook is kept until a real delete takes it. Nothing removes one on a timer. Since 2026-11-09 every delete is real, without any condition (obj-lb-playbook.c.delete-is-real, obj-lb-playbook.lb-playbook-archive-delete.r.a-delete-is-unconditional). It erases the playbook row, all its clause rows and all its version rows at once, and keeps one history row of ids. An archived playbook is kept as it is until someone deletes it. The people in a playbook are platform user ids, not names. The one personal field is the old `owner` member key: nothing writes it now, it goes with obj-lb-playbook.r.old-member-fields-go-after-the-move, and a real delete erases it with the row | n/a: no duty in part-0-front/goals-duties-cost.md names playbooks | pm:answers.md "a real delete erases the playbook, its clause rows and its version rows" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Remove a page of its clause rows" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Remove a page of its version rows" |

## 13. Conflicts
None: where the code and a PM answer differ, the PM answer is the rule and the code is a gap
(dec.2026-10-27.pm-is-the-reference), so no two sources are left to settle. The gaps are the
`today` rules above and their findings rows.

## 14. Open questions

```question
id: q.obj-lb-playbook-a-legal-admin-does-everything
blocks: [obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, obj-lb-playbook.c.may-edit]
ask: What may an Admin on the Legal team do with a playbook that is not theirs? Until 2026-11-17 the book had them seeing every playbook and only reading it unless they were also an editor.
options: [everything, on every playbook: see, edit, create, publish, archive and delete, their own and anybody else's; see every playbook and read it, and edit only the ones they own or whose chat they may open, as decided on 2026-11-02; see and edit every playbook, but leave publishing to its owner]
recommended: everything, on every playbook: see, edit, create, publish, archive and delete, their own and anybody else's
default_if_no_answer: everything, on every playbook: see, edit, create, publish, archive and delete, their own and anybody else's
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option — pm:answers.md "an Admin on the Legal team may do every action on every playbook, their own and anybody else's". Her words, reading the book's access table back, were pm:request-2026-11-17-playbook-roles-and-teams.md "Legal admin can do all the ctions see edit create a playbook or see edit a playbook of anyone else all playbooks are shown to legal admins can publish as well". This overrules the reading-only half of her 2026-11-02 answer; the Admin seeing every playbook is unchanged. The publishing half of it also settles q.playbook-sharing-who-publishes
```

```question
id: q.obj-lb-playbook-archive-and-delete-are-an-admins-alone
blocks: [obj-lb-playbook.lb-playbook-archive-archive.r.only-a-legal-admin-archives, obj-lb-playbook.lb-playbook-archive-delete.r.only-a-legal-admin-deletes]
ask: Who may archive a playbook and who may delete it? On 2026-11-09 the answer was the owner on their own and an Admin on the Legal team on every playbook.
options: [an Admin on the Legal team alone, and never the owner unless they are an Admin; the owner on their own and an Admin on every playbook, as answered on 2026-11-09; the owner alone, which is what the deployed automation still does]
recommended: an Admin on the Legal team alone, and never the owner unless they are an Admin
default_if_no_answer: an Admin on the Legal team alone, and never the owner unless they are an Admin
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option — pm:answers.md "archiving and deleting a playbook belong to an Admin on the Legal team alone, and not to the owner". Her words: pm:request-2026-11-17-playbook-roles-and-teams.md "archive or delete only a legal admin can do". This takes the owner's half of her 2026-11-09 answer back and keeps the Admin's half, so a Senior or a Junior who owns a playbook now asks an Admin to put it away. It is the second turn-over in eight days and the first has not been built yet, so what is owed is now the opposite of what is deployed
```

```question
id: q.obj-lb-playbook-legal-and-non-legal-are-teams-not-roles
blocks: [obj-lb-playbook.c.may-create]
ask: Is "Legal" a role a person holds, or a team they are on? The book said a person "holds a Legal role: Admin, Senior or Junior", which puts Legal and the three roles on the same footing.
options: [a team: a person is on the Legal or the Non-Legal team and holds Admin, Senior or Junior inside it, so a feature is open by team and then by role; a role: Legal is one of the roles a person may hold, as the book had it]
recommended: a team: a person is on the Legal or the Non-Legal team and holds Admin, Senior or Junior inside it, so a feature is open by team and then by role
default_if_no_answer: a team: a person is on the Legal or the Non-Legal team and holds Admin, Senior or Junior inside it, so a feature is open by team and then by role
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: a team — pm:answers.md "Legal and Non-Legal are teams, not roles". Her words: pm:request-2026-11-17-playbook-roles-and-teams.md "there is no legal role some features hsve legal role as well as some have non leal role there legal and non legal teams". The wording is corrected on the Playbooks pages here; proofs.md, journeys.md, CHANGES.md and the name of dec.2026-11-14.repository-access-follows-source-and-share-not-every-legal-role still say "Legal role" and are left for a sweep of their own
```

```question
id: q.obj-lb-playbook-whether-a-junior-matches-a-senior
blocks: [obj-lb-playbook.c.may-create]
ask: Does a Legal Junior have exactly a Senior's rights over playbooks — create one, edit the ones they own and the ones whose chat they may open, publish their own, and see what is shared with them? The book has treated the two identically throughout, and on 2026-11-17 the Senior row was confirmed by name while the Junior was not mentioned.
options: [yes, a Junior matches a Senior exactly, as the book already has it; no, a Junior may create and edit but not publish, so a Senior or an Admin signs off what reviews use; no, a Junior may not create a playbook at all and only works on ones shared with them]
recommended: yes, a Junior matches a Senior exactly, as the book already has it
default_if_no_answer: yes, a Junior matches a Senior exactly, as the book already has it
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: yes, identical — pm:answers.md "yes, a legal junior has exactly a legal senior's rights over playbooks: create one, edit the ones they own and the ones whose chat they may open, publish their own, and see what is shared with them". Apoorva Ankit on 2026-11-23, confirming by name what every page here had assumed since the start, so the assumption is now a stated answer and the level is read for one thing only on a playbook: whether the person is an Admin. It sits with obj-lb-playbook.c.may-create, which she answered as any Legal role creating a playbook; publishing one's own follows from creating it
```

```question
id: q.playbook-sharing-who-else-sees
blocks: [obj-lb-playbook.r.who-may-see-a-playbook]
ask: Besides the people the owner picks to view a playbook, who else may see it? Today's decision: anyone who may edit it sees it in every state (draft, published, archived), and an Admin on the Legal team sees every playbook, whoever it is shared with. The check runs on the server.
options: [as decided: editors see it in every state, and a Legal Admin sees every playbook (recommended); editors see it in every state, and a Legal Admin sees only what is shared with them; only the owner and the picked viewers see it, and a Legal Admin sees only published playbooks]
recommended: as decided: editors see it in every state, and a Legal Admin sees every playbook (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: answered
answer: as decided — pm:answers.md "as decided: editors see it in every state, and a Legal Admin sees every playbook". dec.2026-11-14.playbook-sharing-who-else-sees carries it.
```


```question
id: q.obj-lb-playbook-server-refuses-non-editor-writes
blocks: [obj-lb-playbook.r.every-write-checks-the-editor]
ask: Should the server refuse a change to a playbook's clauses, name, audience or link from someone who may not edit it, or is it enough that the screens hide the controls?
options: [the server refuses: every playbook write goes through an automation that checks the person may edit, as publish already does (recommended); the screens alone stop it, as today]
recommended: the server refuses: every playbook write goes through an automation that checks the person may edit, as publish already does (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "the server refuses: every playbook write (clauses, name, audience, link) goes through an automation that checks the person may edit, as publish already does". dec.2026-11-02.who-may-see-and-change-a-playbook carries it. The lead added on 2026-11-02 that this also answers whether today's browser checks move into the automations: they do
```

```question
id: q.playbook-publish-who-edits
blocks: [obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit]
ask: Who besides the owner may edit a playbook?
options: [as the enterprise chat: anyone who can open the chat behind it; Viewer and Editor roles; the owner only]
recommended: as the enterprise chat: anyone who can open the chat behind it
default_if_no_answer: wait
door: one-way
who: the PM, Harshal Kotti
status: answered
answer: the first option — pm:answers.md "besides its owner, anyone who can open the chat behind a playbook may edit it, as its useCanEditArtifact does". dec.2026-10-31.playbook-publish-follows-chargepoint carries it
```

```question
id: q.obj-lb-playbook-chat-commenter-edits
blocks: [obj-lb-playbook.r.editors-are-the-owner-and-chat-openers, obj-lb-playbook.c.may-edit]
ask: A playbook's chat can be shared as Admin, Contributor or Commenter. Does a Commenter count as an editor of the playbook?
options: [no: a Commenter sees the playbook and the chat, read only, and can comment; no composer, no edits (recommended) | yes: anyone the chat is shared with, any role, edits the playbook]
recommended: no: a Commenter sees the playbook and the chat, read only, and can comment; no composer, no edits (recommended)
default_if_no_answer: wait
door: one-way
level: main
who: Nishtha Sharma
status: answered
answer: the first option — pm:answers.md "commentor should not be able to edit the playbook, but they should be able to view the playbook". dec.2026-11-13.a-chat-commenter-reads-the-playbook-only carries it
```

```question
id: q.playbook-list-row-menu
blocks: [obj-lb-playbook.r.the-list-row-menu-holds-copy-link-and-download]
ask: What does the menu on a Playbooks list row hold?
options: [as the enterprise chat: Copy Link and Download only; the prototype's six items]
recommended: as the enterprise chat: Copy Link and Download only
default_if_no_answer: as the enterprise chat: Copy Link and Download only
door: two-way
who: the PM, Harshal Kotti, then Vinay Khatri
status: answered
answer: the second option, with Copy Link and Download kept — pm:answers.md "view , edit with chat , rename , duplicate , share and delete" (Vinay Khatri, 2026-11-04). dec.2026-11-04.playbook-row-menu-all-options carries it. It reverses the first answer of 2026-10-31, pm:answers.md "a Playbooks list row's menu holds Copy Link and Download only", carried by dec.2026-10-31.playbook-publish-follows-chargepoint
```

```question
id: q.playbook-admins-see-all
blocks: [obj-lb-playbook.r.who-may-see-a-playbook, obj-lb-playbook.c.may-see]
ask: Does an Admin see every playbook, whoever it is shared with?
options: [yes: every playbook also grants the admin group; no: an Admin sees only what is shared with them]
recommended: yes: every playbook also grants the admin group
default_if_no_answer: wait
door: one-way
who: the PM, Harshal Kotti
status: answered
answer: the first option — pm:answers.md "every playbook also grants the admin group access, so an admin sees every playbook whoever it is shared with". dec.2026-10-31.playbook-publish-follows-chargepoint carries it
```

```question
id: q.playbook-access-enforced-by-server
blocks: [obj-lb-playbook.r.who-may-see-a-playbook, obj-lb-playbook.r.the-screens-hide-and-the-server-returns-everything]
ask: Who stops a person from reading a playbook they may not see: the screens, or the server?
options: [the server: publishing grants viewers on the platform and the list returns only what this person may see; the screens alone, as today]
recommended: the server: publishing grants viewers on the platform and the list returns only what this person may see
default_if_no_answer: wait
door: one-way
who: the PM, Harshal Kotti
status: answered
answer: the first option — pm:answers.md "the server enforces who may see a playbook". dec.2026-10-31.playbook-publish-follows-chargepoint carries it
```

```question
id: q.obj-lb-playbook-agent-obeys-sharing-off
blocks: [obj-lb-playbook.r.the-agent-reads-only-what-the-person-could-open]
ask: When the app's sharing setting is off, should the agent's tools still read playbooks other people published?
options: [yes, the agent obeys: it reads only what the person could open on screen; no, the tools keep the audience rules alone, as today]
recommended: yes, the agent obeys: it reads only what the person could open on screen
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "yes, the agent obeys: when sharing is off, the agent's tools read only what the person could open on screen". dec.2026-11-02.who-may-see-and-change-a-playbook carries it
```

```question
id: q.obj-lb-playbook-live-names-unique
blocks: [obj-lb-playbook.r.live-names-are-unique]
ask: May two published playbooks share a name? The agent's tool finds a playbook by its name.
options: [names unique: two live playbooks may not share a name; as today: nothing stops it and the tool picks the first]
recommended: names unique: two live playbooks may not share a name
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "names unique: two live playbooks may not share a name, so the agent's lookup by name always finds the right one". dec.2026-11-02.playbook-stored-shape carries it
```

```question
id: q.obj-lb-playbook-drop-old-member-fields
blocks: [obj-lb-playbook.r.old-member-fields-go-after-the-move, obj-lb-playbook.f.old-member-owner]
ask: Should the unused member fields (`owner` on the playbook, `by` and `by_label` on the version) be dropped?
options: [drop after move: copy any value still needed onto the platform user id, then remove them; keep them unused, as today]
recommended: drop after move: copy any value still needed onto the platform user id, then remove them
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "drop after move: copy any value still needed onto the platform user id, then remove owner, by and by_label". dec.2026-11-02.playbook-stored-shape carries it
```

```question
id: q.chargepoint-legal-playbook-final-remove
blocks: [obj-lb-playbook.r.the-old-chargepoint-store-goes-after-the-move]
ask: Should the old `chargepoint_legal_playbook_final` object be removed?
options: [remove after move: point the Word add-in's agent at this app's playbooks first, then delete the old object and its rows; keep it, as today]
recommended: remove after move: point the Word add-in's agent at this app's playbooks first, then delete the old object and its rows
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "remove after move: point the Word add-in's agent at the Legal Brain playbook objects first, then delete the old object and its rows". dec.2026-11-02.playbook-stored-shape carries it
```

```question
id: q.obj-lb-playbook-new-controls-place
blocks: [obj-lb-playbook.change-owner.r.change-owner-sits-in-the-title-menu, obj-lb-playbook.lb-playbook-restore-version.r.restore-version-sits-in-the-title-menu]
ask: Where do the new Change owner and Restore version controls sit? The PM said what they do, not where.
options: [both in the playbook's title menu (recommended); Change owner in the title menu, and Restore on an older version opened from Versions]
recommended: both in the playbook's title menu (recommended)
default_if_no_answer: both in the playbook's title menu (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — Change owner and Restore version sit in the playbook's title menu, the recommended way, decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-11-02.playbook-new-controls-place carries it
```

```question
id: q.obj-lb-playbook-applies-to-has-no-editor
blocks: [obj-lb-playbook.r.applies-to-has-no-editor, obj-lb-playbook.f.applies-to]
ask: No screen sets what a playbook applies to, the import never sets it, and the contract match's automatic mode picks a playbook by it. What should happen?
options: [as today: only seeded playbooks and their copies carry it (recommended); add a field on the sheet to set it; drop the automatic match by type]
recommended: as today: only seeded playbooks and their copies carry it (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: open
answer: none
```

```question
id: q.obj-lb-playbook-publish-from-archived
blocks: [obj-lb-playbook.r.publish-from-archived]
ask: The owner can press Publish on an archived playbook, and it goes live again at once, so reviews use it. Should publish refuse an archived playbook until it is restored to drafts?
options: [as today: publishing an archived playbook puts it live again; refuse: restore it to drafts first, then publish (recommended)]
recommended: refuse: restore it to drafts first, then publish (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the second option — pm:answers.md "refuse: publish refuses an archived playbook and says to restore it to a draft first". dec.2026-11-02.playbook-delete-and-archive carries it
```

```question
id: q.obj-lb-playbook-chat-id-when-copied-or-gone
blocks: [obj-lb-playbook.l.chat, obj-lb-playbook.lb-playbook-duplicate.r.a-copy-starts-with-no-chat, obj-lb-playbook.save-chat-id.r.a-deleted-chat-clears-the-id]
ask: Once a playbook keeps the id of its chat, what does a copy get, and what happens when that chat is deleted?
options: [a copy starts with no chat id; a deleted chat clears the id, and the next Edit with chat starts a new one (recommended); a copy keeps the same chat id]
recommended: a copy starts with no chat id; a deleted chat clears the id, and the next Edit with chat starts a new one (recommended)
default_if_no_answer: a copy starts with no chat id; a deleted chat clears the id, and the next Edit with chat starts a new one (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "a copy starts fresh with no chat id and starts a new chat; when the chat is deleted the id is cleared". dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-history-kept-for
blocks: [obj-lb-playbook.history.playbook-events]
ask: How long are the playbook history rows kept (deleted, restored, owner changed, published)? They hold ids only.
options: [for ever, as a request's activity thread is (recommended); for a fixed number of years; until the person they name is erased]
recommended: for ever, as a request's activity thread is (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "forever, ids only: playbook history rows are kept as long as the app runs; when a person is erased their id stays and the screen shows Deleted user". dec.2026-11-02.playbook-versions-and-history carries it
```

```question
id: q.playbook-admins-see-all-drafts-too
blocks: [obj-lb-playbook.r.an-admin-reads-drafts-too, obj-lb-playbook.c.may-see]
ask: An Admin sees every playbook whoever it is shared with. Drafts too, and may an Admin change them?
options: [yes, drafts too, read only unless the Admin is also an editor (recommended); published ones only]
recommended: yes, drafts too, read only unless the Admin is also an editor (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "yes, drafts too: an admin sees every playbook, draft or live, read only unless they are also an editor". dec.2026-11-02.who-may-see-and-change-a-playbook carries it
```

```question
id: q.obj-lb-playbook-agent-reads-unpublished-name
blocks: [obj-lb-playbook.r.the-agent-reads-the-current-name-and-description]
ask: The agent finds a published playbook by the name its row holds now, and reads the description its row holds now, while its clauses come from the published version. So a rename or a description edit reaches the agent before anyone publishes. Is that wanted?
options: [as today: the agent reads the current name and description (recommended); the agent reads the name and description of the published version, so only a publish changes what it sees]
recommended: as today: the agent reads the current name and description (recommended)
default_if_no_answer: as today: the agent reads the current name and description (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.playbook-two-way-delegated
blocks: [obj-lb-playbook.r.the-agent-reads-the-current-name-and-description, obj-lb-playbook.r.a-write-changes-only-what-was-edited, obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused, obj-lb-playbook.lb-playbook-duplicate.r.clone-is-offered-only-where-it-can-run, obj-lb-playbook.lb-playbook-on-clause-change.r.a-gone-playbook-is-not-stamped, obj-lb-playbook.lb-playbook-restore-version.r.an-edit-to-a-removed-clause-is-refused, obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook, obj-lb-playbook.lb-playbook-import-from-eb.r.a-taken-live-name-is-not-brought-in, obj-lb-playbook.lb-playbook-restore-version.r.two-restores-at-once, obj-lb-playbook.lb-playbook-archive-archive.r.archiving-an-archived-playbook, obj-lb-playbook.lb-playbook-restore-version.r.which-version-is-restored, obj-lb-playbook.lb-playbook-restore-version.r.the-restore-keeps-the-automations-checks, obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once, obj-lb-playbook.create.r.a-create-that-stops-half-way, obj-lb-playbook.rename.r.a-blank-name, obj-lb-playbook.rename.r.how-a-live-name-is-compared, obj-lb-playbook.save-chat-id.r.two-first-chats-at-once]
ask: May the small two-way questions of part-2-playbooks opened on 2026-11-02 each take their recommended option?
options: [yes, each takes its recommended option, decided by the PM by delegation (recommended); answer each one by one]
recommended: yes, each takes its recommended option, decided by the PM by delegation (recommended)
default_if_no_answer: yes, each takes its recommended option, decided by the PM by delegation (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-stale-write
blocks: [obj-lb-playbook.r.a-write-changes-only-what-was-edited]
ask: A screen open since before a publish writes the whole row it read, and so puts back the old status, version, audience and link name. When the writes go through an automation, what should it do with such a write?
options: [merge: change only the fields the person edited, on the row as stored now (recommended); refuse it, and ask the person to reload]
recommended: merge: change only the fields the person edited, on the row as stored now (recommended)
default_if_no_answer: merge: change only the fields the person edited, on the row as stored now (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-editor-sees-the-draft
blocks: [obj-lb-playbook.c.may-see]
ask: Anyone who may open a playbook's chat may edit it. May such an editor, who is not the owner, also see it while it is a draft or archived?
options: [yes, editors see it, besides the owner and an Admin (recommended); no, a draft and an archived playbook stay the owner's and an Admin's]
recommended: yes, editors see it, besides the owner and an Admin (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "yes, editors see it: anyone who may edit a playbook also sees it while it is a draft and while it is archived". dec.2026-11-02.who-may-see-and-change-a-playbook carries it
```

```question
id: q.obj-lb-playbook-server-keeps-todays-details
blocks: [obj-lb-playbook.create.r.build-manually-makes-a-blank-draft, obj-lb-playbook.rename.r.rename-writes-the-name, obj-lb-playbook.rename.r.an-unchanged-name-writes-nothing, obj-lb-playbook.rename.r.the-dialog-offers-undo, obj-lb-playbook.rename.r.a-failed-rename-says-so, obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops, obj-lb-playbook.set-audience.r.restricted-keeps-people-and-workspace-drops-them, obj-lb-playbook.set-audience.r.an-audience-change-alone-takes-no-version, obj-lb-playbook.set-audience.r.a-failed-publish-takes-the-audience-back, obj-lb-playbook.set-link-name.r.the-link-name-is-set-once, obj-lb-playbook.set-link-name.r.the-link-name-shape, obj-lb-playbook.set-link-name.r.a-failed-publish-keeps-no-link, obj-lb-playbook.create.r.a-second-press-does-nothing]
ask: When the playbook and clause writes move into checked automations, does the server do the same small things the browser does today (names, cuts, Undo, what is kept), or only the checks?
options: [keep today's details: only the checks are new (recommended); write each detail again from scratch]
recommended: keep today's details: only the checks are new (recommended)
default_if_no_answer: keep today's details: only the checks are new (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "keep today's details: when the playbook and clause writes move into checked automations, the server does the same small things the browser does today". dec.2026-11-02.who-may-see-and-change-a-playbook carries it
```

```question
id: q.obj-lb-playbook-editor-sees-it-in-every-state
blocks: [obj-lb-playbook.c.may-see]
ask: An editor sees a draft and an archived playbook. May an editor who is not in a Restricted audience still see the published playbook he may edit?
options: [yes, always: an editor sees it in every state, and the audience only adds viewers (recommended); no, a published playbook follows its audience alone]
recommended: yes, always: an editor sees it in every state, and the audience only adds viewers (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "yes, always: anyone who may edit a playbook sees it in every state, draft, published and archived". dec.2026-11-02.who-may-see-and-change-a-playbook carries it
```

```question
id: q.obj-lb-playbook-archived-name-is-read-only
blocks: [obj-lb-playbook.rename.r.an-archived-playbook-is-not-renamed, obj-lb-playbook.edit-description.r.an-archived-description-is-read-only]
ask: The clauses of an archived playbook are read only. Are its title and description read only too?
options: [read only too: restore it to a draft to change anything (recommended); the title and description stay editable]
recommended: read only too: restore it to a draft to change anything (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "read only too: while a playbook is archived its title and description cannot be changed either". dec.2026-11-02.playbook-delete-and-archive carries it
```

```question
id: q.playbooks-list-clause-count-cut
blocks: [obj-lb-playbook.r.the-list-says-what-went-wrong]
ask: The Clauses column shows a dash for everyone, with "Clause counts are not shown: there are more than 300 clauses to count.", once the listed playbooks hold more than 300 clauses. Keep the cut?
options: [no: read the clause rows page by page so every playbook shows its count (recommended); keep the cut at 300]
recommended: no: read the clause rows page by page so every playbook shows its count (recommended)
default_if_no_answer: no: read the clause rows page by page so every playbook shows its count (recommended)
door: two-way
who: the PM team, Nishtha Sharma
status: answered
answer: the first option — pm:answers.md "Please remove this filter". dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-comments-version-on-view
blocks: [obj-lb-playbook.r.the-comments-panel-shows-the-version-on-view]
ask: A playbook's comments panel showed the version on view first, then every other version's threads under On other versions, and its count took every version's threads (LB-602). Which threads should it show?
options: [only the version on view, the count that version's only (recommended, as a request document's pane does); only the version on view, with a small Show other versions link; keep it as it is]
recommended: only the version on view, the count that version's only
default_if_no_answer: only the version on view, the count that version's only
door: two-way
level: edge
who: the PM, Apoorva Ankit
status: answered
answer: the first option — pm:answers.md "option A: the Comments panel and the Comment button's count hold only the version on view". Apoorva Ankit, Atlas LB-602, 2026-11-11 (comment e_6af483c0fca19c09b4d159e8). Recorded as dec.2026-11-11.playbook-comments-show-the-version-on-view.
```

```question
id: q.obj-lb-playbook-send-to-clavia-commenter
blocks: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat]
ask: Send to Clavia (LB-267) opens the playbook's own chat today for its owner, or for anyone who may send in that chat (an Admin or a Contributor share role); a Commenter on the chat, who may read the chat and comment on the playbook but not send, is not offered it. Should a Commenter be offered Send to Clavia too?
options: [no, as today: Send to Clavia stays with the owner and anyone who may send in the chat (recommended); yes, a Commenter may send a thread into the chat too, though they cannot write in it themselves]
recommended: no, as today: Send to Clavia stays with the owner and anyone who may send in the chat (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: answered
answer: the first option — pm:answers.md "only where the person can chat then only he can send to clavia". Sujal Aggarwal, 2026-11-20.
```

```question
id: q.obj-lb-playbook-send-to-clavia-from-link-page
blocks: [obj-lb-playbook.r.send-to-clavia-sends-the-thread-into-the-open-chat]
ask: On the playbook's published link page `canOpenChat` is always false, so Send to Clavia is not offered there today, to the owner included. Is that right, or should the owner be able to send a thread to their own chat from the link page too, and if so does it open their existing chat or start a new one?
options: [no change: Send to Clavia stays off the link page, which is the published, read-only view (recommended); the owner may use it from the link page too, opening their own chat as it does beside the editable playbook]
recommended: no change: Send to Clavia stays off the link page, which is the published, read-only view (recommended)
default_if_no_answer: wait
door: one-way
who: the PM team
status: answered
answer: the first option, no change — pm:answers.md "no change: Send to Clavia stays off the published link page". Sujal Aggarwal, 2026-11-20.
```

```question
id: q.obj-lb-playbook-edit-via-chat-shows-to-a-legal-admin
blocks: [obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook, obj-lb-playbook.c.may-edit]
ask: A Legal Admin may edit every playbook (decided 2026-11-17), but editing is done through the chat kept on the playbook, and this book keeps a chat's share roles apart from the Admin level role on purpose. Is edit-via-chat offered to an Admin on a playbook whose chat is not shared with them?
options: [yes, on every playbook, and the Admin is let into the chat to edit there; yes, but the Admin has to be shared on the chat first, by its owner; no, an Admin edits only through the playbook's own screens and not through its chat]
recommended: yes, on every playbook, and the Admin is let into the chat to edit there
default_if_no_answer: yes, on every playbook, and the Admin is let into the chat to edit there
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the recommended option — pm:answers.md "a legal admin can edit all the playbooks so edit via chat should be visible to a legal admin for all the playbooks". Apoorva Ankit on 2026-11-23, reading it off the grant of 2026-11-17 rather than as a new one. Being let in to edit is not being shared: nothing is written to the chat's share rows. Carried by obj-lb-playbook.r.a-legal-admin-does-everything-on-every-playbook
```
