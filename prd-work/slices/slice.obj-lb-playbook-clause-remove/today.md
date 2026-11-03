---
slice: slice.obj-lb-playbook-clause-remove
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-pb-batch
made_at: 2026-11-02T22:20:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: deleting a clause or a section asks first and is written by an automation that checks the editor (LB-297)

## 1. The ask

Ticket LB-297, from the gap rows of this slice. Shared rule: obj-lb-playbook.r.every-write-checks-the-editor with the condition obj-lb-playbook.c.may-edit.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:obj-lb-playbook-clause.remove | access | obj-lb-playbook-clause.remove | The browser deletes the clause row itself, straight on the store. No automation checks that the person may edit the playbook (obj-lb-playbook.r.every-write-checks-the-editor is decided). |
| rule-differs:obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first | rule-differs | obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first | The bin on a clause deletes it at once and offers Undo; only a section delete asks first. |

Seeds given to find_touched.py: the book ids of the gap rows, obj-lb-playbook.r.every-write-checks-the-editor, obj-lb-playbook.c.may-edit.

## 2. Rows it touches

| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-contract-review-clause.l.playbook-clause | part-7-contracts/obj-lb-contract-review-clause/00-about.md | reads | points at obj-lb-playbook-clause | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | thing of obj-lb-playbook.r.every-write-checks-the-editor | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | thing of a seed | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.history.none | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | history row written by obj-lb-playbook-clause.remove | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.keep.with-the-playbook | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | keep rule of obj-lb-playbook-clause | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.l.playbook | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | row of obj-lb-playbook-clause | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove | part-2-playbooks/obj-lb-playbook-clause/remove.md | changes | a row this slice builds or corrects | t.11, t.15 |
| obj-lb-playbook-clause.remove.k.call-fails | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.k.changed-while-open | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.k.copy | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.k.deleted-link | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.k.empty-input | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.k.input-while-busy | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.k.outside | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.k.part-done | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.k.same-time | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.k.time | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.k.who-may | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | points at the editor rule this slice builds | t.04 |
| obj-lb-playbook-clause.remove.r.a-clause-a-review-cites-is-removed-too | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first | part-2-playbooks/obj-lb-playbook-clause/remove.md | changes | a row this slice builds or corrects | t.13 |
| obj-lb-playbook-clause.remove.r.a-confirmed-delete-removes-the-rows | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | the code keeps doing what this row says; the write only moves | t.14 |
| obj-lb-playbook-clause.remove.r.a-section-delete-asks-first | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.r.versions-keep-a-removed-clause | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.t.deleted-message | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.t.section-question | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove.t.trash-deletes-at-once | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.remove~obj-lb-contract-review-clause.l.playbook-clause | part-2-playbooks/obj-lb-playbook-clause/remove.md | reads | the code keeps doing what this row says; the write only moves | t.16 |
| obj-lb-playbook-clause.remove~obj-lb-playbook-version.l.snapshot-clauses | part-2-playbooks/obj-lb-playbook-clause/remove.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook-version.l.snapshot-clauses | part-2-playbooks/obj-lb-playbook-version/00-about.md | reads | points at obj-lb-playbook-clause | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-version.lb-playbook-publish | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook-version.lb-playbook-publish~obj-lb-playbook-version.l.snapshot-clauses | part-2-playbooks/obj-lb-playbook-version/lb-playbook-publish.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.c.may-edit | part-2-playbooks/obj-lb-playbook/00-about.md | reads | the gate's test | t.04, t.08 |
| obj-lb-playbook.lb-playbook-archive-archive | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-archive~obj-lb-contract-review-clause.l.playbook-clause | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-archive.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-delete | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-archive-delete~obj-lb-contract-review-clause.l.playbook-clause | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-import-from-eb | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-import-from-eb~obj-lb-contract-review-clause.l.playbook-clause | part-2-playbooks/obj-lb-playbook/lb-playbook-import-from-eb.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-restore-version | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-contract-review-clause.l.playbook-clause | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.lb-playbook-restore-version~obj-lb-playbook-version.l.snapshot-clauses | part-2-playbooks/obj-lb-playbook/lb-playbook-restore-version.md | not touched | another action on a link to this thing | n/a: this slice writes no link and runs no other action |
| obj-lb-playbook.r.every-write-checks-the-editor | part-2-playbooks/obj-lb-playbook/00-about.md | changes | a row this slice builds or corrects | t.06 |
| screen.confirm-delete-clause.delete | screens/part-2-playbooks.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| screen.confirm-delete-section.delete | screens/part-2-playbooks.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| screen.playbook-view.delete-clause | screens/part-2-playbooks.md | reads | row of the seed action; kept as written | n/a: kept as written; the server write keeps today's details (q.obj-lb-playbook-server-keeps-todays-details) |
| obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself | part-2-playbooks/obj-lb-playbook-clause/00-about.md | changes | added by reader: a row this slice builds or corrects | t.02, t.09 |
| obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only | part-2-playbooks/obj-lb-playbook-clause/00-about.md | changes | added by reader: a row this slice builds or corrects | t.12 |
| obj-lb-playbook-clause.r.typing-saves-after-700-ms | part-2-playbooks/obj-lb-playbook-clause/00-about.md | reads | added by reader: a claim compares with it | t.01 |
| obj-lb-playbook.f.chat-id | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: a claim compares with it | t.07 |
| obj-lb-playbook.lb-playbook-on-clause-change | part-2-playbooks/obj-lb-playbook/lb-playbook-on-clause-change.md | reads | added by reader: a claim compares with it | t.10 |
| obj-lb-playbook.r.the-browser-writes-the-row-itself | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: a claim compares with it | t.03 |
| obj-lb-playbook.r.the-owner-is-who-created-it | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: a claim compares with it | t.05 |

## 3. Code read

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:.nebula/solution-map.md | n/a | n/a | yes | added by reader: every storage write node of every automation; none adds, edits, deletes, renames or moves for a person |
| be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json | 1 | 1 | yes | a review clause keeps `playbook_clause` as a lookup to the clause record |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json | 3 | 3 | yes | added by reader: the playbook object: an `owner` text field (not read) and no chat_id field |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json | 2 | 2 | yes | the clause object: `playbook` is a lookup to OBJ_lb_playbook by key; the saved export lacks fallback_4 (the live object has it) |
| be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json | 1 | 1 | no | skipped: another object that names a playbook or a request; it holds no write path for this action |
| be:entities/ENTITY_TYPE/legal_comment_4.json | 4 | 4 | no | skipped: another object that names a playbook or a request; it holds no write path for this action |
| be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_1.json | 1 | 1 | yes | LB / playbook.archive: owner-only archive, unarchive and delete; writes no name, description or clause wording |
| be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json | 2 | 2 | yes | LB / playbook.publish: passes the run's user in and refuses anyone but the playbook's ownerUserId |
| be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json | 1 | 1 | yes | LB / playbook.restore_version: owner-only; writes clause rows back from a version and keeps clauses a review cites |
| be:entities/WORKFLOW_DEFINITION/6ae185aef0959a6e5a716110_1.json | 1 | 1 | yes | LB / playbook.duplicate: writes a new playbook and copies clauses; never edits the source |
| be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json | 1 | 1 | yes | LB / playbook.on_clause_change: record trigger on every clause create, update or delete; stamps the playbook's updated_at |
| be:entities/WORKFLOW_DEFINITION/6ae1a21ce88be842a131aa2f_6.json | 6 | 6 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae1a26a0b29da15b9799184_2.json | 2 | 2 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_3.json | 3 | 3 | no | skipped: reached through a link to legal requests or contracts; the solution map lists no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it |
| be:entities/WORKFLOW_DEFINITION/6ae1a3d90b29da15b98ab40e_1.json | 1 | 1 | yes | LB / playbook.import_from_eb: writes the agent's copy into a playbook the caller owns; the only automation that writes name, description and clause wording into an existing playbook |
| be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json | 3 | 3 | yes | added by reader: Legal Intake / Get Request (gated): the caller check a new gate can reuse (RUN.userId, isAnonymousUser, fetch_users_roles) |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_2.json | 2 | 2 | yes | Legal Playbook / Comments: one callable with an op input, gated on RUN.userId and the playbook's ownerUserId; the shape a playbook write automation can copy |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the playbook panel; header rename, and `readOnly={archived}` on the sheet |
| fe:clavia/data/playbooks.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:clavia/playbooks/PlaybookAgentThread.tsx | n/a | n/a | yes | added by reader: the import path writes name and description from the browser; the chat id lives in local storage |
| fe:clavia/playbooks/PlaybookView.tsx | n/a | n/a | yes | the sheet: add, delete, section rename, move, title and description fields, all through change() |
| fe:clavia/playbooks/playbookModel.ts | n/a | n/a | yes | desiredClauseRows numbers section_order and clause_order from the list; editedSince picks the edited fields |
| fe:clavia/playbooks/usePlaybookEditor.ts | n/a | n/a | yes | the sheet's one save: persistOnce creates, updates and deletes clause rows, then writes the playbook row; the chat turn borrows it |
| fe:clavia/screens/ReviewScreen.tsx | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:data/bindings.ts | n/a | n/a | yes | toPayload drops id and the platform stamps, so every update sends the whole properties map |
| fe:data/contracts.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:data/playbookAccess.ts | n/a | n/a | yes | added by reader: canEdit is isOwner; the owner is ownerUserId |
| fe:data/playbookComments.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:data/playbooks.ts | n/a | n/a | yes | the store bindings the save calls (useUpdatePlaybook, useCreateClause, useUpdateClause, useDeleteClause); newClauseKey; MAX_FALLBACKS |
| fe:data/wordPlaybooks.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:word/review/logic/reviewClauseRows.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |
| fe:word/review/logic/reviewClauses.ts | n/a | n/a | no | skipped: grep finds no write to OBJ_lb_playbook or OBJ_lb_playbook_clause in it; it reads them, or legal requests, only |

## 4. What the code does now

| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Every edit on the sheet goes through one save, persistOnce, which runs 700 ms after typing stops and writes what the draft has that the stored rows do not. | obj-lb-playbook-clause.r.typing-saves-after-700-ms | fe:clavia/playbooks/usePlaybookEditor.ts "const SAVE_AFTER_MS = 700" · fe:clavia/playbooks/usePlaybookEditor.ts "const persistOnce = useCallback(async () => {" | yes |
| t.02 | The save creates, updates and deletes clause rows straight on the store through the record bindings; no automation sits between the browser and the row. | obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself | fe:data/playbooks.ts "useCreateRecord<PlaybookClauseRow>(ENTITY.playbookClause, { refresh: [ENTITY.playbook] })" · fe:data/playbooks.ts "useUpdateRecord<PlaybookClauseRow>(ENTITY.playbookClause, { refresh: [ENTITY.playbook] })" · fe:data/playbooks.ts "useDeleteRecord(ENTITY.playbookClause, { refresh: [ENTITY.playbook] })" | yes |
| t.03 | After any clause write the same save also rewrites the whole playbook row, from the row the screen last read, with a new updated_at; so every clause action is a playbook-row write too. | obj-lb-playbook.r.the-browser-writes-the-row-itself | fe:clavia/playbooks/usePlaybookEditor.ts "await updatePlaybook(current.id, {" · fe:clavia/playbooks/usePlaybookEditor.ts "updated_at: Date.now()," | yes |
| t.04 | The only check on who may edit is in the screens: canEdit is the owner alone, and nothing on the server checks the person before these writes. | obj-lb-playbook.c.may-edit | fe:data/playbookAccess.ts "export const canEdit = isOwner" | yes |
| t.05 | A playbook's owner is the platform's ownerUserId stamp on the row; the object's own `owner` text field is not read. | obj-lb-playbook.r.the-owner-is-who-created-it | fe:data/playbookAccess.ts "const owner = clean(row.ownerUserId)" · be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "\"owner\": {" | yes |
| t.06 | Publish already checks the caller on the server: it passes the run's user id in and refuses anyone whose id is not the playbook's ownerUserId; the comments automation gates the same way, and refuses an anonymous run. | obj-lb-playbook.r.every-write-checks-the-editor | be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json "{{ __RUN__.outputs.userId }}" · be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_2.json "Only the owner of this playbook can publish it." · be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_2.json "{{ __RUN__.outputs.isAnonymousUser }}" | yes |
| t.07 | The playbook keeps no id of its chat: the object has no chat_id field, and the id is kept only in one browser's local storage. | obj-lb-playbook.f.chat-id | fe:clavia/playbooks/PlaybookAgentThread.tsx "function rememberCase(playbookKey: string, caseId: string) {" | yes |
| t.08 | Joined: the server cannot tell today who may open a playbook's chat, because nothing it can read holds the chat's id; so a server gate can check the owner half of may-edit and not the chat half until the chat id is stored. No book row says the gate waits on the chat id. | none | fe:clavia/playbooks/PlaybookAgentThread.tsx "function rememberCase(playbookKey: string, caseId: string) {" · fe:data/playbookAccess.ts "keeps no id of its chat" | not-in-book |
| t.09 | The playbook's chat turn changes the playbook through the same save: the editor lends change and flush to the conversation, so moving the save to the server moves the chat's writes too. | obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself | fe:clavia/playbooks/usePlaybookEditor.ts "return registerPlaybookEditor(playbookKey, {" | yes |
| t.10 | A record trigger stamps the playbook's updated_at on every clause create, update or delete, whoever writes the row, so a server write keeps the list's Last updated right with no extra step. | obj-lb-playbook.lb-playbook-on-clause-change | be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json "\"resourceName\": \"storage_by_unifyapps_on_any_change\"" · be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json "Stamp the playbook's edit time" | yes |
| t.11 | Absence: no automation writes a clause for a person in place of the sheet. The solution map's clause writers are restore, duplicate, the import and archive's delete; grep of backend/entities for an add, edit, delete, section rename or move op finds none. | obj-lb-playbook-clause.remove | be:.nebula/solution-map.md "`node Copy the clauses under the new keys`" · be:.nebula/solution-map.md "`node Write the clause rows`" | yes |
| t.12 | The sheet draws no writing control on an archived playbook (the panel passes readOnly when the status is archived), but nothing on the server refuses a clause write to one. | obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const editable = latest && !archived" · fe:clavia/artifact/viewers/PlaybookArtifact.tsx "change={change} newClause={newClause} readOnly={archived}" | no |
| t.13 | On main the bin on a clause deletes it at once and offers Undo; only a section delete asks first. | obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first | fe:clavia/playbooks/PlaybookView.tsx "onClick={() => deleteClause(c)}>" · fe:clavia/playbooks/PlaybookView.tsx ": `This will delete “${confirmSec}” and the ${confirmN} clauses in it.`" | yes |
| t.14 | A clause the draft no longer has is deleted for real with removeClause. | obj-lb-playbook-clause.remove.r.a-confirmed-delete-removes-the-rows | fe:clavia/playbooks/usePlaybookEditor.ts "await removeClause(have.id)" | yes |
| t.15 | A clause the save holds no stored row for is skipped, so deleting one another editor already deleted fails nothing. | obj-lb-playbook-clause.remove | fe:clavia/playbooks/usePlaybookEditor.ts "if (!have) continue" | yes |
| t.16 | A review clause names the playbook clause by a lookup to its record; the sheet's delete reads no review clause, while restore checks which clauses a review cites. | obj-lb-playbook-clause.remove~obj-lb-contract-review-clause.l.playbook-clause | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook_clause\"" · be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_1.json "Find which of those clauses a contract review cites" | yes |

## 5. Hidden links

### Searched

| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no JSON path; grep of the playbook row for ids inside JSON: applies_to and shared_with are arrays of plain values, and the version snapshot is a version's own copy | 0 |
| used-by | grep backend/entities for lookups to OBJ_lb_playbook_clause and OBJ_lb_playbook; read the review clause and comment objects | 1 |
| history | read the book's history rule and grep app and backend for a playbook history write: none; these actions write no history row | 0 |
| timer | solution map: record triggers on OBJ_lb_playbook_clause and OBJ_lb_playbook; no schedule reads them | 1 |
| shared-code | read every caller of change() and flush (sheet, header, chat turn) and the automations that already check a caller | 2 |
| copy | read duplicate and the import: a copy takes the rows once and is not reached by later edits | 0 |

### Found

| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | playbook chat turn | this write | livePlaybookEditor registry (no store) | the chat's edits use the same save, so they move to the server with it; a chat path left on the old bindings would stay unchecked | obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself | fe:clavia/playbooks/usePlaybookEditor.ts "return registerPlaybookEditor(playbookKey, {" |
| h.02 | shared-code | gated automations | a new playbook write gate | RUN.userId, isAnonymousUser, fetch_users_roles | nothing breaks; the caller check exists twice already (publish's owner test, the gated request reads) and a new gate should reuse it, not write a third | obj-lb-playbook.r.every-write-checks-the-editor | be:entities/WORKFLOW_DEFINITION/6ae72c41bd879d1920d323be_3.json "\"resourceName\": \"standard_entities_fetch_users_roles\"" |
| h.03 | timer | LB / playbook.on_clause_change | OBJ_lb_playbook | record trigger on OBJ_lb_playbook_clause | nothing breaks: it stamps updated_at for any writer; the browser's own playbook-row stamp after a clause write can go | obj-lb-playbook.lb-playbook-on-clause-change | be:entities/WORKFLOW_DEFINITION/6ae1882cc683b83e439326f7_1.json "\"resourceName\": \"storage_by_unifyapps_on_any_change\"" |
| h.04 | used-by | OBJ_lb_contract_review_clause | OBJ_lb_playbook_clause | `playbook_clause` lookup | a server delete must let a cited clause go (the PM chose remove it, the review reads its pinned version); if the lookup refuses the delete, the op fails where the browser's delete did not | obj-lb-contract-review-clause.l.playbook-clause | be:entities/ENTITY_TYPE/OBJ_lb_contract_review_clause_1.json "\"reference\": \"ENTITY_ID:OBJ_lb_playbook_clause\"" |

## 6. Book and code disagree

| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.08 | none | nothing: no row says the server gate waits on the chat id | a gate can read the owner today, and no chat id | missing-in-book |
| d.02 | t.12 | obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only | today the sheet edits an archived playbook's clauses like a draft's | the sheet is read only on an archived playbook; only the server refusal is missing | wrong-fact |

## 7. Already true?

Answer: no
- The write is made by the browser straight on the store (t.02), and nothing on the server checks the person (t.04).
- No automation does this write for a person today (t.11); publish shows how the caller is checked (t.06).
- The chat half of may-edit cannot be checked until the chat id is stored (t.08).
- Open PR: PR #257 (fix/playbook-sheet-edit-safety, open) makes the bin open a Delete Clause question (setConfirmCl, clauseDeleteQuestion) and leaves the save path alone. It can be merged first and reused as is: the server write replaces only the store calls in persistOnce, which #257 does not touch. It also adds an open two-way question on the question's words (q.obj-lb-playbook-clause-delete-question-words), not on main yet.

## 8. Open points for decide-cases

| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Until the playbook keeps its chat id (obj-lb-playbook.save-chat-id, LB-311), the server can check only the owner half of may-edit. Should the gate ship owner-only now (the screens already treat only the owner as an editor), and widen to chat openers once the chat id is stored, or should these tickets wait for LB-311? | yes | t.08 |
| o.02 | One automation with an op per write (as Legal Playbook / Comments does), or one automation per action? Either way the editor check is written once. | no | t.02 |
| o.03 | The words of the new Delete Clause question are not decided; PR #257 opens q.obj-lb-playbook-clause-delete-question-words for them (two-way), and it is not on main yet. | no | t.15 |
