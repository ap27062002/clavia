# Plan: part-2-playbooks (run of 2026-11-02)

Way 3. The book exists. This run adds one whole part, `part-2-playbooks`, which is empty today.
It plans no other part. It moves, renames and re-owns no row of any other part.

Planner: playbooks-planner. This file and `prd-work/notes/playbooks-planner.md` are the only two
files it wrote.

**Inputs read in full:** `.claude/skills/write-prd/agents/planner.md`, `STRUCTURE.md`,
`CONTRACT.md`, `SKILL.md` (Way 1 step 2, Way 3, Way 4 on `ours: no-code-yet`),
`prd-work/plan-chat.md` (the example), `prd-work/spec/playbooks-scope-2026-11-02.md`, the six files
in `prd-work/spec/live-2026-11-02/`, `prd-work/pm/answers.md` (rows 65-66, 92-98, 192-213), the five
`prd-work/pm/request-2026-10-31-playbook-*.md` files, `request-2026-11-02-playbooks-book.md`,
`request-2026-11-02-infinite-scroll-lists.md`, the decisions `dec.2026-10-27.pm-is-the-reference`,
`dec.2026-10-31.playbook-owner-is-the-signed-in-user`,
`dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat`,
`dec.2026-11-01.teams-and-roles-decide-visibility`, `dec.2026-11-01.reads-go-through-gated-automations`,
and the boundary pages `prd/part-1-chat/chat-thread/playbook-thread.md`,
`prd/part-1-chat/canvas/open-playbook.md`, `prd/part-1-chat/canvas/00-about.md`,
`prd/screens/part-1-chat.md`, `prd/part-0-front/features.md`, `prd/part-0-front/actors.md`,
`prd-work/word-addin/scope.md`.

**Inventory:** `prd-work/inventory-2026-11-02/inventory.json`, made 2026-11-02T09:23:48Z, roots
`../../backend` and `../../app/src`. 31 things, 50 actions, 31 screen controls, 65 automations.

---

## 0. Five choices this plan makes, in plain words

1. **Truth.** This part has code. A rule the code runs is `today`, with a `be:`, `fe:` or `live:`
   source. When a PM answer changes it, the rule is `decided` under
   `dec.2026-10-27.pm-is-the-reference`, it quotes the `pm:` row, and the code becomes a gap: a
   `prd-work/findings.md` row, or an `ours: no-code-yet` page. Never the other way round.
2. **Writes from the browser become target action pages.** Most writes today are the browser
   writing the record itself (create, rename, description, clause edits, sections, audience, link
   name). The PM answered that every write must go through an automation that checks the editor
   (`pm:answers.md "every playbook write (clauses, name, audience, link) goes through an automation"`).
   So each one gets an action page marked `ours: no-code-yet`, started from a control that
   `prd/screens/part-2-playbooks.md` defines (§5).
3. **Today's browser checks are not lost.** A page with the mark may hold no `today` rule (K75).
   So what the browser does today lives once, on the thing page, as one `today` rule per thing
   (`obj-lb-playbook.r.the-browser-writes-the-row-itself`,
   `obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself`). Whether the automations keep
   today's checks is one two-way question per thing (§7), with today's way recommended.
4. **The live code wins over the saved JSON.** Six automations and one object are newer on the
   tenant than in `backend/entities` (§9). Pages quote the live file with a new alias `live`
   (`../prd-work/spec/live-2026-11-02`). The clause has four fallbacks, not three.
5. **Visibility rules live on the thing page, as part-4 does.** The book has no `verb: read`
   action page anywhere (`grep -rln "^verb: read" prd` finds none). Who may see a playbook, what the
   list returns and what the agent tools return are rules on `obj-lb-playbook/00-about.md`, the way
   `legal-request.r.who-may-read-a-request` sits on its thing page. No read action pages.

---

## 1. Parts

Part order and folder names do not change. Only part-2's feature ids are new.

| part folder | menu area | order | feature ids |
|---|---|---|---|
| part-0-front | (no menu area) | 0 | holds every feature row |
| part-1-chat | New Chat | 1 | written, untouched |
| **part-2-playbooks** | **Playbooks** (`fe:clavia/screens/PlaybooksScreen.tsx "<Route index element={<PlaybooksListScreen />} />"`) | **2** | **feat.playbooks-list, feat.playbooks-build, feat.playbooks-publish, feat.playbooks-archive-and-delete** |
| part-3-templates | Templates | 3 | written, untouched |
| part-4-requests | Intake | 4 | written, untouched |
| part-5-agents | Agents | 5 | not written |
| part-6-vault | Vault | 6 | not written |
| part-7-contracts | Contracts | 7 | written in part, untouched |
| part-8-projects | Projects | 8 | not written |
| part-9-settings | Settings | 9 | written in part, untouched |

### 1.1 Four features, because the part holds four jobs

`planner.md` rule 6 gives one `feat.<part slug>` unless a part holds 2 or more features.

| feature id | one-line job | depth |
|---|---|---|
| feat.playbooks-list | find a playbook and open it: tabs, status, search, sort, 25 rows at a time | full |
| feat.playbooks-build | make a playbook by hand or with the agent, and change its clauses and sections | full |
| feat.playbooks-publish | publish a version, choose who can view it, give it a link, open and restore older versions | full |
| feat.playbooks-archive-and-delete | copy, archive, restore to drafts, delete, and hand a playbook to a new owner | full |

Depth is answered: `pm:answers.md "full for all Playbooks features, so every action answers every case"`.
So every action page answers every case: not allowed, not found, bad input, two people at once, a
half-done step, and a deleted linked item. `front-pages` writes `dec.2026-11-02.playbooks-depth`
(two-way, like `dec.2026-10-28.intake-depth`) and the answered `q.playbook-depth` block on
`features.md`.

---

## 2. Things

| thing id | part folder | owner agent (wave 1 / from wave 2) | placed by rule | source |
|---|---|---|---|---|
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/ | playbooks-thing-writer / **playbooks-writer** | rule 1: 13 list, menu and canvas controls act on it. Split leg 1 and leg 2 (3 other records store its key) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_3.json "OBJ_lb_playbook" |
| obj-lb-playbook-clause | part-2-playbooks/obj-lb-playbook-clause/ | playbooks-thing-writer / **playbooks-clause-writer** | rule 1: 17 sheet controls act on it. Split leg 1 and leg 2 (`OBJ_lb_contract_review_clause.playbook_clause` stores its key) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json "OBJ_lb_playbook_clause" |
| obj-lb-playbook-version | part-2-playbooks/obj-lb-playbook-version/ | playbooks-thing-writer / **playbooks-clause-writer** | rule 1: the Publish button and the Versions menu act on it. Split leg 2 (`OBJ_lb_contract.review_playbook_version`) | be:entities/ENTITY_TYPE/OBJ_lb_playbook_version_1.json "OBJ_lb_playbook_version" |
| e-playbook | part-2-playbooks/e-playbook/ | playbooks-thing-writer / **playbooks-clause-writer** | rule 2: the import is its only reader in this app, and the import starts from the playbook chat. Split leg 2: `OBJ_lb_playbook.source_eb_playbook_id` stores its id. **No action pages**: the agent writes it, never this app (the `party` precedent in `planner.md` §4) | be:entities/WORKFLOW_DEFINITION/6a6748003e134e549715ae8c_170.json "e_playbook" |
| e-artifact-detail | not written (reason reworded, §6) | — | the platform's canvas record. This app only reads it inside the import, to find the agent's `e_playbook` id | be:entities/WORKFLOW_DEFINITION/6a6748003e134e549715ae8c_170.json "e_artifact_detail" |
| chargepoint-legal-playbook-final | not written (new row, §6) | — | no app code reads it; the PM decided to remove it (§6) | be:entities/ENTITY_TYPE/chargepoint_legal_playbook_final_3.json "chargepoint_legal_playbook_final" |
| ms-addin-contract-review | not written (new row, §6) | — | the Word add-in's review record, written only by the dead `playbookanalysis` page's automation | be:entities/ENTITY_TYPE/ms_addin_contract_review_0.json "ms_addin_contract_review" |

Four folders. Three not-written rows (one reworded, two new).

### 2.1 Why `e-playbook` gets a folder and `e-artifact-detail` does not

Both have their id stored on `OBJ_lb_playbook` (`source_eb_playbook_id`, `source_eb_artifact_id`),
so both pass split leg 2. They differ in what the book needs from them:
- `e_playbook` holds the playbook's content while the agent edits it. The import maps its
  sections and clauses onto our clause rows (`live:playbook.import_from_eb.v3.ts "object_type: \"e_playbook\","`).
  The PM answered a rule about it (`pm:answers.md "the agent's playbook is brought in only when its canvas is newer"`).
  Its fields are what the import's rules compare. They need one home.
- `e_artifact_detail` is only the envelope the reply card points at. The import reads it to reach
  the `e_playbook`. Part-1 already gave it a not-written reason, and nothing new needs a home there.

### 2.2 Ids the thing-page writer must use (so wave 2 can name them before it reads the pages)

The thing writer may add ids. It must not rename these.

| id | what |
|---|---|
| obj-lb-playbook.s.draft, .s.live, .s.archived | the three `status` values. `live` is labelled "Published" on screen (`fe:clavia/playbooks/PlaybooksListScreen.tsx "{ key: 'live', label: 'Published' },"`) |
| obj-lb-playbook.c.may-see | who may see this playbook (owner, audience, admins, server-checked) |
| obj-lb-playbook.c.may-edit | the owner, or anyone who may open its chat (`pm:answers.md:92`) |
| obj-lb-playbook.c.may-create | any Legal role (`pm:answers.md:202`) |
| obj-lb-playbook.c.sharing-is-on | the app's sharing setting (`fe:data/sharingConfig.ts "export const SHARING: SharingConfig = {"`) |
| obj-lb-playbook.c.delete-is-real | never published and no contract, open or closed, uses it (`pm:answers.md:193`) |
| obj-lb-playbook.l.owner | the platform user in `ownerUserId` |
| obj-lb-playbook.l.last-editor | the platform user in `lastModifiedBy` |
| obj-lb-playbook.l.shared-with | platform user ids inside `shared_with` (ids in an array, no link) |
| obj-lb-playbook.l.old-member-owner | `owner` → `OBJ_lb_member`, unused, to be dropped (`pm:answers.md:206`) |
| obj-lb-playbook.l.source-eb-playbook | `source_eb_playbook_id` → e-playbook |
| obj-lb-playbook.l.source-eb-artifact | `source_eb_artifact_id` → e-artifact-detail (not written) |
| obj-lb-playbook.l.chat | the playbook's chat id. No field today (localStorage); decided (`pm:answers.md:205`) |
| obj-lb-playbook-clause.l.playbook | `playbook` → obj-lb-playbook (holds the key) |
| obj-lb-playbook-version.l.playbook | `playbook` → obj-lb-playbook |
| obj-lb-playbook-version.l.by | `by` → `OBJ_lb_member`, no longer written, to be dropped |
| obj-lb-playbook-version.l.snapshot-clauses | clause ids inside the `snapshot` JSON → obj-lb-playbook-clause. Restore upserts clause rows by these ids |

### 2.3 Links from other parts into these things (ripple rows owed)

These link rows already exist on other parts' pages. Today each says `to: n/a` because part-2 had
no pages. **No part-2 agent edits them** (§10, request 1). But part-2's end-of-life actions write
their ripple rows by these ids now, so K54 passes once the targets are repointed.

| link id | page | points at | ripple rows owed on |
|---|---|---|---|
| legal-request.l.playbook | prd/part-4-requests/legal-request/00-about.md | obj-lb-playbook | archive-delete, archive-archive, change-owner (n/a with reason) |
| obj-lb-contract-review-clause.l.playbook-clause | prd/part-7-contracts/obj-lb-contract-review-clause/00-about.md | obj-lb-playbook-clause | archive-delete, restore-version, obj-lb-playbook-clause.remove |
| canvas.l.playbook | prd/part-1-chat/canvas/00-about.md | obj-lb-playbook | archive-delete, archive-archive |
| chat-thread.l.playbook | prd/part-1-chat/chat-thread/00-about.md | obj-lb-playbook | archive-delete |

`OBJ_lb_contract.playbook`, `.playbook_key`, `.review_playbook_key`, `.review_playbook_version`
and the project's playbook keys have no link row (their things are not written). The delete,
archive and restore pages name them in a rule's text, with the scope source
(`be:entities/WORKFLOW_DEFINITION/6ae1a13d557e6b6abcc046bf_1.json "\"subTitle\": \"Set the contract's playbook\","`).

---

## 3. Things that became fields

| name | held in | reason |
|---|---|---|
| section | obj-lb-playbook-clause.f.section | **A field, though split leg 1 holds** (a person renames and deletes a section). A section has no row, no id and no declared shape in the code: it is the `section` string its clauses share (`be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json "A section exists while it has clauses."`). Every section control writes clause rows, so its actions live on the clause by rule 4. The `chat-turn` precedent (part-1) gave a folder on leg 1 alone; here the folder would hold no field of its own. **Lead's call, §10 request 6.** Default: a field |
| section order, clause order | obj-lb-playbook-clause.f.section-order, .f.clause-order | worked out from order on each save (`fe:clavia/playbooks/playbookModel.ts "section_order: sections.indexOf(section) + 1,"`) |
| fallback (1 to 4, each with its drafting) | obj-lb-playbook-clause.f.fallback-1 … .f.fallback-4, .f.fallback-1-drafting … | fixed columns on the clause row, at most 4 (`fe:data/playbooks.ts "export const MAX_FALLBACKS = 4"`) |
| snapshot | obj-lb-playbook-version.f.snapshot | JSON text on one thing only. It uses the clause's field names, but a table row plus one JSON copy is not "stored inside 2 or more things". The ids inside get a link row (§2.2) |
| audience, shared_with | obj-lb-playbook.f.audience (choice: workspace, restricted), .f.shared-with | stored on the playbook row only |
| link name | obj-lb-playbook.f.unique-name | one string on the row; uniqueness is a rule (`pm:answers.md:96`) |
| applies_to | obj-lb-playbook.f.applies-to (choice: nda, contract_review, drafting, advice, termination, privacy, signature) | a multi-select on the row. **No editor anywhere**: open question `q.obj-lb-playbook-applies-to-has-no-editor` |
| covers, every `*_drafting` | obj-lb-playbook-clause.f.covers, .f.*-drafting | stored, not shown. Open question `q.obj-lb-playbook-clause-covers-and-drafting-hidden` |
| status values, audience values, applies_to values | choice fields (K73), not kinds pages | status values are states (each entered by an action). Audience and applies_to call no action of this part. So no `kinds-*.md` for them |
| the sharing settings (on, workspace offered, default audience) | obj-lb-playbook.c.sharing-is-on | a code constant, not a stored record (`fe:data/sharingConfig.ts:32`) |
| typing not yet saved (700 ms) | nothing: screen state | the sheet saves 700 ms after typing stops (`fe:clavia/playbooks/usePlaybookEditor.ts "const SAVE_AFTER_MS = 700"`). One `today` rule on obj-lb-playbook-clause/00-about.md |
| deletes waiting out Undo (6 s) | nothing: module memory | one `today` rule on lb-playbook-archive-delete.md, now `decided` too (`pm:answers.md "keep it: a 6-second Undo kept in the browser"`) |
| which chat a playbook was last worked in | obj-lb-playbook.f.chat-id (target field) | today in localStorage (`fe:clavia/playbooks/PlaybookAgentThread.tsx "const CASE_KEY = (playbookKey: string) => \`lb.playbookCase.${playbookKey}\`"`); the PM decided to store it on the playbook (`pm:answers.md:205`) |
| canvas `flash` and `idxHidden` | not part-2's, and not a thing | part-1 left both to part-2. `idxHidden` is view state (hide the clause list); its control is a `no action: view only` row on the screens page. `flash` is written only by the chat store's canned playbook turn, which looks unreachable (`fe:clavia/chat/ThreadScreen.tsx "if (pbId)"`; `f.playbook-thread-turns-never-shown`). No page for either |
| the chat store's playbook thread | part-1's `chat-thread.playbook-thread` | not part-2's; boundary §8 |

---

## 4. Actions per owner

**20 action pages.** 8 are inventory actions. 12 are new pages marked `ours: no-code-yet`. 20 is
not more than 20, so the size rule does not split the part. It still has two action writers,
because the split is by thing folder and one owner may hold whole folders only.

| owner agent | action ids |
|---|---|
| **playbooks-writer** (folder obj-lb-playbook/, 14 pages) | obj-lb-playbook.lb-playbook-archive-delete, obj-lb-playbook.lb-playbook-archive-archive, obj-lb-playbook.lb-playbook-archive-unarchive, obj-lb-playbook.lb-playbook-duplicate, obj-lb-playbook.lb-playbook-import-from-eb, obj-lb-playbook.lb-playbook-on-clause-change, obj-lb-playbook.lb-playbook-restore-version, obj-lb-playbook.create, obj-lb-playbook.rename, obj-lb-playbook.edit-description, obj-lb-playbook.set-audience, obj-lb-playbook.set-link-name, obj-lb-playbook.change-owner, obj-lb-playbook.save-chat-id |
| **playbooks-clause-writer** (folders obj-lb-playbook-clause/, obj-lb-playbook-version/, e-playbook/, 6 pages) | obj-lb-playbook-clause.add, obj-lb-playbook-clause.edit, obj-lb-playbook-clause.remove, obj-lb-playbook-clause.reorder, obj-lb-playbook-clause.rename-section, obj-lb-playbook-version.lb-playbook-publish |

`lb-playbook-publish` stays on obj-lb-playbook-version, where the inventory puts it
(`actions[].thing`). Rule 4: never move an action.

### 4.1 Every page, with its mark, its start and its reason

`inv` = the start is in the inventory. `hand` = a control the screens page defines in wave 3
(§5). Code version: the highest one, live file first (§9).

| action id | mark | started_from (or started_by) | what it writes | code | why this mark |
|---|---|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete | none | screen.playbooks-list-screen.delete (inv); screen.confirm-delete-playbook.delete (hand, the title menu's Delete goes through it) | after 6 s with no Undo: deletes playbook, clauses, versions, or sets `archived` | be:…/6ae182ccf0959a6e5a711f6f_1.json (job `delete`) | the code runs it. `decided`: when delete is real (`pm:answers.md:193`, same as today), the history row (`pm:answers.md:194`, **gap**: no row today), the Undo window (`pm:answers.md:204`). The list's Delete is a `today` start that the PM moved off the list (`pm:answers.md:93`) |
| obj-lb-playbook.lb-playbook-archive-archive | **ours: no-code-yet** | screen.playbook-artifact.archive (hand, not built) | `status` = archived | job `archive`; nothing calls it | the inventory row lists no start: the automation exists and nothing calls it. The PM asked for the control (`pm:answers.md "an Archive item in the playbook's title menu"`). Rules `decided`, quoting `pm` and the automation |
| obj-lb-playbook.lb-playbook-archive-unarchive | none | screen.playbook-artifact.restore-to-drafts (hand) | `status` = draft (decided) | job `unarchive` | the code runs it from the title menu (`fe:clavia/artifact/viewers/PlaybookArtifact.tsx "label: 'Restore to drafts'"`). **The reader missed this start**, so INV1 will list it (§11). `decided`: always draft (`pm:answers.md:199`); today it goes back to live when published (**gap**) |
| obj-lb-playbook.lb-playbook-duplicate | none | screen.playbooks-list-screen.duplicate (inv); screen.playbook-chat-gate.clone (inv); screen.playbook-artifact.clone (hand); screen.playbook-details-page.clone (hand) | a new draft, clauses copied, version 1 | live:playbook.duplicate.v2.ts | the code runs it. `decided`: one name "<name> copy" everywhere (`pm:answers.md:209`; Clone says "(Cloned)" today, **gap**); a version on duplicate (`pm:answers.md:195`) |
| obj-lb-playbook.lb-playbook-import-from-eb | none | screen.playbook-chat.reply-card (hand); screen.playbook-chat.reply-done (hand, `event: auto`) | playbook and clauses, upsert by `source_eb_playbook_id`; also the browser's own tag write before it | live:playbook.import_from_eb.v3.ts (saved only; deployed v2 not in the repo) | the code runs it from a hook (`fe:clavia/playbooks/PlaybookAgentThread.tsx "const result = await importFromEb({ artifactIds: [agent.artifactId] })"`). **The reader missed this start** (INV1, §11). `decided`: no version (`pm:answers.md:195`), newer wins with no warning (`pm:answers.md:207`). Who may create applies to it (`pm:answers.md:202`) |
| obj-lb-playbook.lb-playbook-on-clause-change | none | started_by: obj-lb-playbook-clause.add, .edit, .remove, .reorder, .rename-section; and each automation that writes clause rows, if the trigger fires on them (writer checks) | `updated_at` | be:…/6ae1882cc683b83e439326f7_1.json | a record trigger. INV1 passes on `started_by` |
| obj-lb-playbook.lb-playbook-restore-version | **ours: no-code-yet** | screen.playbook-artifact.restore-version (hand, not built) | clause rows from the snapshot; a history row (decided) | live:playbook.restore_version.v2.ts; nothing calls it (`fe:data/playbookActions.ts "export function useRestorePlaybookVersion() {"`) | the inventory row lists no start. The PM asked for the control, for an owner or an editor, with a history row, and publishing stays separate (`pm:answers.md:198`). Today the automation is owner-only and writes no history (**gap**) |
| obj-lb-playbook.create | **ours: no-code-yet** | screen.new-playbook-menu.build-manually (hand) | a draft playbook row and one blank clause under General | today a browser write (`fe:clavia/playbooks/NewPlaybookDialog.tsx "const created = await createPlaybook({"`) | §0 choice 2. `decided`: Legal team only (`pm:answers.md:202`). It writes two things, so `part-done` and `call-fails` are required (K26): today a row with no clause is left |
| obj-lb-playbook.rename | **ours: no-code-yet** | screen.rename-playbook-dialog.rename, screen.rename-playbook-dialog.name, screen.playbook-artifact.name, screen.playbook-artifact.rename, screen.playbook-view.title (all hand) | `name`, `updated_at` | today a browser write (`fe:clavia/playbooks/playbookRowDialogs.tsx "await updatePlaybook(now.id, { ...toPayload(now), name: to, updated_at: Date.now() })"`) | §0 choice 2. `decided`: two live playbooks may not share a name (`pm:answers.md:208`) |
| obj-lb-playbook.edit-description | **ours: no-code-yet** | screen.playbook-view.description (hand) | `description` | today a browser write after 700 ms (`fe:clavia/playbooks/usePlaybookEditor.ts "await updatePlaybook(current.id, {"`) | §0 choice 2 |
| obj-lb-playbook.set-audience | **ours: no-code-yet** | screen.publish-playbook-dialog.publish-changes-publish (inv); screen.share-playbook-dialog.invite, .remove-access, .general-access (hand, today's separate Share) | `audience`, `shared_with` | today a browser write (`fe:clavia/playbooks/playbookRowDialogs.tsx "await updatePlaybook(now.id, {"`) | §0 choice 2. `decided`: one Publish dialog decides who can view, no separate Share (`pm:answers.md:97`; the Share dialog is a **gap**); the app's settings decide the options (`pm:answers.md:95`) |
| obj-lb-playbook.set-link-name | **ours: no-code-yet** | screen.publish-playbook-dialog.publish-changes-publish (inv); screen.publish-playbook-dialog.link-name (hand) | `unique_name`, once, at the first publish | today a browser write (`fe:clavia/playbooks/PublishPlaybookDialog.tsx "await updatePlaybook(before.id, {"`) | §0 choice 2. `decided`: unique across every kind of artifact (`pm:answers.md:96`); today checked in the browser, playbooks only, no unique index (**gap**) |
| obj-lb-playbook.change-owner | **ours: no-code-yet** | screen.playbook-artifact.change-owner (hand, not built) | `ownerUserId` and a history row | none: no code at all | the PM asked for it (`pm:answers.md "the owner, or an Admin on the Legal team, may hand a playbook to a new owner"`). Where the control sits is a two-way question (§7) |
| obj-lb-playbook.save-chat-id | **ours: no-code-yet** | screen.playbook-chat.first-turn (hand, `event: auto`, not built) | `chat_id` (a new field) | none: today localStorage only | the PM decided to store it (`pm:answers.md:205`). A new stored field is a one-way door, and it is answered |
| obj-lb-playbook-clause.add | **ours: no-code-yet** | screen.playbook-view.add-clause-after, .section-add-clause, .add-section, .empty-add-clause, .empty-add-section, and the Undo of a clause or section delete (hand) | a clause row (a new section is just its name) | today a browser write (`fe:clavia/playbooks/usePlaybookEditor.ts "const created = await createClause(want)"`) | §0 choice 2 |
| obj-lb-playbook-clause.edit | **ours: no-code-yet** | screen.playbook-view.clause-title, .starting-position, .not-acceptable, .fallback, .add-fallback, .fallback-remove (hand) | the changed clause fields | today a browser write (`fe:clavia/playbooks/usePlaybookEditor.ts "const saved = await updateClause(have.id, row)"`) | §0 choice 2. Covers fallbacks 1-4 (live) |
| obj-lb-playbook-clause.remove | **ours: no-code-yet** | screen.confirm-delete-clause.delete (hand, not built), screen.confirm-delete-section.delete (hand); today also screen.playbook-view.delete-clause | deletes clause rows | today a browser delete (`fe:clavia/playbooks/usePlaybookEditor.ts "await removeClause(have.id)"`) | §0 choice 2. `decided`: a clause delete asks first (`pm:answers.md:210`; no confirm today, **gap**) |
| obj-lb-playbook-clause.reorder | **ours: no-code-yet** | screen.playbook-view.drag (hand) | `section_order`, `clause_order`, `section` | today a browser write | §0 choice 2 |
| obj-lb-playbook-clause.rename-section | **ours: no-code-yet** | screen.playbook-view.section-name (hand) | `section` on each clause in it | today a browser write; a clashing name refused (`fe:clavia/playbooks/PlaybookView.tsx "A section with that name already exists."`) | §0 choice 2 |
| obj-lb-playbook-version.lb-playbook-publish | none | screen.publish-playbook-dialog.publish-changes-publish (inv) | a version row; playbook `status` live, `version`, `published_version`, `updated_at` | live:playbook.publish.v3.ts | the code runs it. `decided`: version only on publish and duplicate (`pm:answers.md:195`), refuse a clause with no Starting Position (`pm:answers.md:197`, **gap**), one history row with ids only (`pm:answers.md:203`, **gap**), no Unpublish (`pm:answers.md:97`). It writes the version and the playbook, so `part-done` and `call-fails` are required |

### 4.2 What is not a separate action, and why

| scope row | where it goes | why |
|---|---|---|
| the publish history row | `writes_history` on lb-playbook-publish | a history row is written by the action that writes it. It is not an action of its own |
| C2 Build with AI page | screens row `no action: opens the playbook chat at /chat/pb-ses-new` | it writes nothing (`fe:clavia/playbooks/PlaybookCreateScreen.tsx:27`). A playbook made with AI is made by lb-playbook-import-from-eb |
| C13 chat with the agent | part-1 and the platform copilot | writes nothing by itself; changes land through the import |
| C14 canned chat turn | part-1's `chat-thread.ask` | looks unreachable; `f.playbook-thread-turns-never-shown` |
| C18 Copy link | screens rows `no action: puts the link on the clipboard` | browser only (inventory `browser_only_controls`) |
| C23 open an older version | part-1's `canvas.set-version` | it writes canvas state only |
| C24 match a contract | part-7's `obj-lb-contract.lb-playbook-match-contract` (not written) | it writes the contract |
| C25 the agent reads a playbook | rules on obj-lb-playbook/00-about.md (§0 choice 5) | a read |
| Download | screens row `screen.playbooks-list-screen.download`, `no action: builds a Word file in the browser and writes nothing` | built and never mounted (`fe:clavia/playbooks/downloadPlaybook.tsx:56`). The PM wants it in the list menu (`pm:answers.md:93`) |
| Unpublish | a `decided` rule on lb-playbook-publish: there is none | `pm:answers.md "and no Unpublish"` |

### 4.3 Rules each owner must carry (the answers, one home each)

Every answered question gets its block on one page, `status: answered`, naming its decision (§7.2)
or quoting its `pm:` row. Every rule it decides names it.

| question id | who, line | home page | owner |
|---|---|---|---|
| q.playbook-depth | Saumya, answers.md:192 | part-0-front/features.md | front-pages |
| q.obj-lb-playbook-when-delete-is-real | Saumya, :193 | obj-lb-playbook/lb-playbook-archive-delete.md | playbooks-writer |
| q.obj-lb-playbook-what-delete-erases | Saumya, :194 | obj-lb-playbook/lb-playbook-archive-delete.md | playbooks-writer |
| q.obj-lb-playbook-version-when-made | Saumya, :195 | obj-lb-playbook-version/00-about.md | thing writer, then clause-writer |
| q.obj-lb-playbook-version-who-opens-old | Saumya, :196 | obj-lb-playbook-version/00-about.md | thing writer, then clause-writer |
| q.obj-lb-playbook-version-publish-refuses-empty | Saumya, :197 | obj-lb-playbook-version/lb-playbook-publish.md | playbooks-clause-writer |
| q.obj-lb-playbook-restore-version-control | Saumya, :198 | obj-lb-playbook/lb-playbook-restore-version.md | playbooks-writer |
| q.obj-lb-playbook-unarchive-goes-to-draft | Saumya, :199 | obj-lb-playbook/lb-playbook-archive-unarchive.md | playbooks-writer |
| q.obj-lb-playbook-server-refuses-non-editor-writes | Saumya, :200 | obj-lb-playbook/00-about.md | thing writer, then playbooks-writer |
| q.obj-lb-playbook-owner-can-change | Saumya, :201 | obj-lb-playbook/change-owner.md | playbooks-writer |
| q.obj-lb-playbook-who-may-create | Saumya, :202 | obj-lb-playbook/create.md | playbooks-writer |
| q.obj-lb-playbook-version-publish-history-row | Saumya, :203 | obj-lb-playbook-version/lb-playbook-publish.md (the publish half); its whole-app half is `conv.deleted-link.r.a-deleted-link-reads-as-deleted` (§5.2) | playbooks-clause-writer |
| q.obj-lb-playbook-delete-undo-window | Saumya, :204 | obj-lb-playbook/lb-playbook-archive-delete.md | playbooks-writer |
| q.obj-lb-playbook-chat-id-stored | Saumya, :205 | obj-lb-playbook/save-chat-id.md | playbooks-writer |
| q.obj-lb-playbook-drop-old-member-fields | Saumya, :206 | obj-lb-playbook/00-about.md | thing writer, then playbooks-writer |
| q.e-playbook-import-wins-when-newer | Saumya, :207 | obj-lb-playbook/lb-playbook-import-from-eb.md | playbooks-writer |
| q.obj-lb-playbook-live-names-unique | Saumya, :208 | obj-lb-playbook/00-about.md | thing writer, then playbooks-writer |
| q.obj-lb-playbook-duplicate-name | Saumya, :209 | obj-lb-playbook/lb-playbook-duplicate.md | playbooks-writer |
| q.obj-lb-playbook-clause-delete-confirms | Saumya, :210 | obj-lb-playbook-clause/remove.md | playbooks-clause-writer |
| q.obj-lb-playbook-agent-obeys-sharing-off | Saumya, :211 | obj-lb-playbook/00-about.md | thing writer, then playbooks-writer |
| q.obj-lb-playbook-archive-control | Saumya, :212 | obj-lb-playbook/lb-playbook-archive-archive.md | playbooks-writer |
| q.chargepoint-legal-playbook-final-remove | Saumya, :213 | obj-lb-playbook/00-about.md (rule `obj-lb-playbook.r.the-old-chargepoint-store-goes-after-the-move`) | thing writer, then playbooks-writer |
| q.playbook-publish-who-edits | Harshal, :92 | obj-lb-playbook/00-about.md (`obj-lb-playbook.c.may-edit`) | thing writer, then playbooks-writer |
| q.playbook-list-row-menu | Harshal, :93 | obj-lb-playbook/00-about.md | thing writer, then playbooks-writer |
| q.playbook-admins-see-all | Harshal, :94 | obj-lb-playbook/00-about.md (`obj-lb-playbook.c.may-see`) | thing writer, then playbooks-writer |
| q.playbook-audience-options | Harshal, :95 | obj-lb-playbook/set-audience.md | playbooks-writer |
| q.playbook-link-name-scope | Harshal, :96 | obj-lb-playbook/set-link-name.md | playbooks-writer |
| q.playbook-publish-and-share | Harshal, :97 | obj-lb-playbook/set-audience.md | playbooks-writer |
| q.playbook-access-enforced-by-server | Harshal, :98 | obj-lb-playbook/00-about.md (`obj-lb-playbook.c.may-see`) | thing writer, then playbooks-writer |
| q.canvas-escape-is-playbook-only | Apoorva, :66 | **already on prd/part-1-chat/canvas/00-about.md**. Part-2 cites it and `canvas.r.escape-answers-nothing`; it does not redefine it | — |
| q.canvas-playbook-panel-and-the-chat-read-two-stores | Apoorva, :65 | already on part-1's canvas page; cited by the import page | — |

**Open, not answered, planned as `unknown` with today's way recommended:**

| question id | home page | rule | recommended (today's way) |
|---|---|---|---|
| q.obj-lb-playbook-applies-to-has-no-editor | obj-lb-playbook/00-about.md | `obj-lb-playbook.r.applies-to-has-no-editor` (unknown) | only seeds and duplicates carry it, and import never sets it, while `match_contract`'s auto mode reads it |
| q.obj-lb-playbook-clause-covers-and-drafting-hidden | obj-lb-playbook-clause/00-about.md | `obj-lb-playbook-clause.r.covers-and-drafting-are-stored-not-shown` (unknown) | keep them stored and hidden (`be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_2.json "What the clause covers. Stored, not shown."`) |

Both stay open for the PM team (`prd-work/findings.md` line 435). `applies_to` is a stored-data and
matching door, so the question block says `door: one-way`, with the recommended option, so K49
does not fire.

---

## 5. The screens page and its control ids

`prd/screens/part-2-playbooks.md`, owned by **playbooks-clause-writer** alone (wave 3). It is the one
home of every part-2 control id. An action page names the id and stops.

**Keep the 6 inventory ids verbatim:** `screen.playbooks-list-screen.delete`,
`screen.playbooks-list-screen.duplicate`, `screen.playbook-chat-gate.clone`,
`screen.publish-playbook-dialog.publish-changes-publish`, `screen.share-playbook-dialog.copy-link`,
`screen.url-field.copied-copy-link`.

**Do not redefine part-1's ids.** These live on `prd/screens/part-1-chat.md` and are cited only:
`screen.canvas.edit-with-chat`, `screen.canvas.version-history`, `screen.canvas.close`,
`screen.canvas.full-screen`, `screen.canvas.back`, `screen.canvas.escape`,
`screen.playbooks-list-screen.open-playbook` (marked there `other part: part-2-playbooks`).

### 5.1 The ids, by screen (the writer reports the exact count; the target is 68 controls)

| screen id | file | control ids (suffixes) | action cell notes |
|---|---|---|---|
| screen.playbooks-list-screen | fe:clavia/playbooks/PlaybooksListScreen.tsx | new-playbook, tab-all, tab-yours, tab-shared, status-filter, search, sort, row, view, edit-with-chat, rename, share, duplicate (inv), delete (inv), empty-new-playbook, **copy-link (not built)**, **download (not built)** | filters and sort: `no action: in the browser`. row and view open the playbook (part-1 `canvas.open-playbook`). copy-link and download are the PM's menu (`pm:answers.md:93`) |
| screen.new-playbook-menu | fe:clavia/playbooks/NewPlaybookDialog.tsx | build-with-ai, build-manually | build-manually → obj-lb-playbook.create |
| screen.playbook-create-screen | fe:clavia/playbooks/PlaybookCreateScreen.tsx | back, ask | `no action:` both |
| screen.playbook-artifact | fe:clavia/artifact/viewers/PlaybookArtifact.tsx | name, rename, versions, clone, restore-to-drafts, delete, publish, **archive (not built)**, **restore-version (not built)**, **change-owner (not built)** | versions → part-1 `canvas.set-version`; publish → `no action: opens screen.publish-playbook-dialog`; delete → `no action: opens screen.confirm-delete-playbook` |
| screen.playbook-view | fe:clavia/playbooks/PlaybookView.tsx | title, description, clause-title, starting-position, not-acceptable, fallback, fallback-remove, add-fallback, add-clause-after, delete-clause, section-name, section-add-clause, delete-section, add-section, empty-add-clause, empty-add-section, drag, search, fold, index-toggle, index-row, undo-delete | search, fold, index-toggle, index-row: `no action: view only` |
| screen.playbook-chat | fe:clavia/playbooks/PlaybookAgentThread.tsx | composer, reply-card, reply-done (`event: auto`), **first-turn (`event: auto`, not built)** | composer: `no action: a turn with the agent`; reply-card: `obj-lb-playbook.lb-playbook-import-from-eb or canvas.open-playbook` |
| screen.playbook-chat-gate | fe:clavia/playbooks/PlaybookChatGate.tsx | clone (inv) | |
| screen.playbook-details-page | fe:clavia/playbooks/PlaybookDetailsPage.tsx | home, clone | |
| screen.artifact-blocked | fe:clavia/playbooks/ArtifactBlocked.tsx | back | screen text "Back to artifacts" vs the PM's "Back to playbooks" (`pm:request-2026-10-31-playbook-publish-parity.md:45`): `match: no` |
| screen.rename-playbook-dialog | fe:clavia/playbooks/playbookRowDialogs.tsx | name, rename, cancel, undo | |
| screen.share-playbook-dialog | same file | invite, remove-access, general-access, copy-link (inv), publish, back, close | the PM decided there is no separate Share (`pm:answers.md:97`). Rows stay, as today's controls |
| screen.publish-playbook-dialog | fe:clavia/playbooks/PublishPlaybookDialog.tsx | link-name, who-can-view, add-people, publish-changes-publish (inv), back, close | publish-changes-publish → `obj-lb-playbook.set-link-name, obj-lb-playbook.set-audience, obj-lb-playbook-version.lb-playbook-publish` (it runs all three) |
| screen.url-field | same file | copied-copy-link (inv) | |
| screen.confirm-delete-playbook | fe:clavia/playbooks/ConfirmDeletePlaybook.tsx | delete, cancel | dialog words vs the rule: `match: no` (§8, finding) |
| screen.confirm-delete-section | fe:clavia/playbooks/PlaybookView.tsx | delete, cancel | |
| screen.confirm-delete-clause | **not built** | delete, cancel | the PM's confirm (`pm:answers.md:210`) |
| screen.playbooks-screen | fe:clavia/screens/PlaybooksScreen.tsx | gone-redirect (`event: auto`) | `no action: a key waiting out its Undo goes back to the list` |

A not-built row cites its PM answer and says `not built`. It is a control the book defines so an
`ours: no-code-yet` page has a start (Way 4 rule; K44 accepts it once defined).

**Screen cases (K72)** for each screen: `figures`, `before-first-answer`, `loads-in-pieces` (the
list: 25 rows at a time, read whole up to 200, `pm:request-2026-11-02-infinite-scroll-lists.md "For both intake as well as the playbook."`),
`direct-link`, `filter-cleared`. The rule each names lives on the thing page the screen reads.

### 5.2 One new conventions page

`prd/conventions/deleted-link.md`, id `conv.deleted-link`, owner **playbooks-clause-writer**.
Rule `conv.deleted-link.r.a-deleted-link-reads-as-deleted`, `decided`, quoting
`pm:answers.md "it must cope when that thing was deleted and show a plain deleted state, never a blank or a crash"`.

New concept, in one sentence: a rule that holds on every screen lives on a conventions page, and
no page for a deleted linked thing existed. Part-2 cites it from every screen text row that shows
a person, a playbook, a version or a clause. Parts 1, 4 and the rest still owe the same hunt
(`prd-work/findings.md` line 436); that is not this run's.

### 5.3 Kinds lists

| list | part folder | owner agent | held in field |
|---|---|---|---|
| kinds-playbook-history.md | part-2-playbooks | playbooks-writer (wave 3) | a playbook history row's kind. **Where the row is stored is the developers' call**, the way the PM left the store to the data layer before (`pm:answers.md "which store carries that is the data layer's part to play"`). Four kinds: `kind.playbook-history.published` → obj-lb-playbook-version.lb-playbook-publish; `.deleted` → obj-lb-playbook.lb-playbook-archive-delete; `.restored` → obj-lb-playbook.lb-playbook-restore-version; `.owner-changed` → obj-lb-playbook.change-owner. Each copies ids only (`pm:answers.md "copies no names or emails"`) |

No other kinds page: §3 row "status values".

---

## 6. Actors

No new actor id is required. `front-pages` may add the attacker row if it wants it.

| actor id | type | from |
|---|---|---|
| actor.lawyer | role | existing. A Senior or Junior on the Legal team: may create (`pm:answers.md:202`), edit what they own or may chat on |
| actor.legal-admin | role | existing. The Admin on the Legal team: sees every playbook (`pm:answers.md:94`), may hand one to a new owner (`pm:answers.md:201`) |
| actor.requester | person | existing. A Non-Legal person: may only view the playbooks shared with them (`pm:answers.md:202`). `front-pages` adds one sentence |
| actor.clavia | agent | existing. The playbook agent (`clavia_agent`) writes its own `e_playbook`; the agent tools read live playbooks (`live:clavia.read_playbooks.v7.ts "Our published negotiation playbooks for Clavia"`) |
| actor.direct-api-caller (optional, new) | attacker | reads or writes a playbook round the screens: `pm:answers.md "Today the screens only hide a restricted playbook and a direct API call reads it"` |

No timer. `on_clause_change` is a record trigger, started by the clause actions.
Admin, Senior and Junior are not mapped onto stored roles (`dec.2026-11-01.teams-and-roles-decide-visibility`).
No rule may assume a mapping.

---

## 7. Questions and decisions

### 7.1 New questions this plan adds (4, all two-way)

| id | home page | ask | recommended |
|---|---|---|---|
| q.obj-lb-playbook-writes-keep-todays-checks | obj-lb-playbook/00-about.md | When create, rename, description, audience and link name move into editor-checked automations, do they keep today's browser checks (blank or same name held back, last write wins, the link name re-checked after the write)? | keep today's checks, now inside the automation |
| q.obj-lb-playbook-clause-writes-keep-todays-checks | obj-lb-playbook-clause/00-about.md | Same for clause writes: at most 4 fallbacks, a clashing section name refused, the Undo of a delete re-creating new rows, last write wins | keep today's checks, now inside the automation |
| q.obj-lb-playbook-new-controls-place | obj-lb-playbook/00-about.md | Where do Change owner and Restore sit? The PM said what they do, not where | Change owner in the title menu beside Rename; Restore on an older version opened from Versions, where Restore this version sat until 2026-10-31 |
| q.obj-lb-playbook-history-row-store | — | **Not asked.** Where history rows are stored is the developers' call (§5.3). Written as a findings row, not a question | — |

The lead may drop the first two. Then each `ours: no-code-yet` page answers bad input and
same-time with `see obj-lb-playbook.r.the-browser-writes-the-row-itself` and the gap.

### 7.2 Decision pages (all written by front-pages in wave 3; ids fixed now)

Rules in waves 1 and 2 name these ids before the files exist. K03 passes once wave 3 lands.

| decision id | door | decided_by | answers |
|---|---|---|---|
| dec.2026-11-02.playbooks-depth | two-way | Saumya Pandey | q.playbook-depth |
| dec.2026-11-02.who-may-see-and-change-a-playbook | one-way (permissions, privacy) | Saumya Pandey | q.obj-lb-playbook-server-refuses-non-editor-writes, q.obj-lb-playbook-who-may-create, q.obj-lb-playbook-owner-can-change, q.obj-lb-playbook-agent-obeys-sharing-off |
| dec.2026-10-31.playbook-publish-follows-chargepoint | one-way (permissions, privacy, stored data) | Harshal Kotti | q.playbook-publish-who-edits, q.playbook-list-row-menu, q.playbook-admins-see-all, q.playbook-audience-options, q.playbook-link-name-scope, q.playbook-publish-and-share, q.playbook-access-enforced-by-server |
| dec.2026-11-02.playbook-delete-and-archive | one-way (deleting data, people part way through) | Saumya Pandey | q.obj-lb-playbook-when-delete-is-real, q.obj-lb-playbook-what-delete-erases, q.obj-lb-playbook-unarchive-goes-to-draft, q.obj-lb-playbook-archive-control, q.obj-lb-playbook-delete-undo-window |
| dec.2026-11-02.playbook-versions-and-history | one-way (stored data, history, privacy) | Saumya Pandey | q.obj-lb-playbook-version-when-made, q.obj-lb-playbook-version-who-opens-old, q.obj-lb-playbook-version-publish-refuses-empty, q.obj-lb-playbook-restore-version-control, q.obj-lb-playbook-version-publish-history-row |
| dec.2026-11-02.playbook-stored-shape | one-way (stored data, deleting data) | Saumya Pandey | q.obj-lb-playbook-chat-id-stored, q.obj-lb-playbook-drop-old-member-fields, q.obj-lb-playbook-live-names-unique, q.chargepoint-legal-playbook-final-remove |

Two-way answers with no decision page (the rule names `dec.2026-10-27.pm-is-the-reference` and
quotes the row): q.obj-lb-playbook-duplicate-name, q.obj-lb-playbook-clause-delete-confirms,
q.e-playbook-import-wins-when-newer.

**The two existing playbook decisions.** `front-pages` fills their `changes` with the rows that now
cite them, and edits nothing else in their choice:
- `dec.2026-10-31.playbook-owner-is-the-signed-in-user`: owner, last editor, version author,
  duplicate-goes-to-the-caller rows. Its `may_change_if` ("a hand-over") came true on 2026-11-02
  (`pm:answers.md:201`). Add one line pointing at `dec.2026-11-02.who-may-see-and-change-a-playbook`.
- `dec.2026-10-31.playbook-sharing-follows-the-enterprise-chat`: its text says the owner alone
  changes a playbook and the platform does not enforce it. Harshal's answers of the same day say
  chat-openers may edit and the server enforces (`pm:answers.md:92`, `:98`). Its `may_change_if`
  ("wants the platform, not the screens, to enforce") came true. Add one line pointing at
  `dec.2026-10-31.playbook-publish-follows-chargepoint`. Rules on what it still holds (private
  until published, Publish picks the audience, Clone for viewers) cite it.

---

## 8. Not written

| id | reason |
|---|---|
| e-artifact-detail | **reworded** (front-pages): the platform's canvas record, for a document editor and a playbook viewer. Part-4's `Legal Intake \| Show Request` writes it; the playbook import reads it only to reach the agent's `e_playbook`, and `OBJ_lb_playbook.source_eb_artifact_id` keeps its id. Neither part owns it |
| chargepoint-legal-playbook-final | **new**: an older playbook store with no link to Legal Brain's playbooks. No app code reads it; only the saved, not deployed, Ask Clavia v3 did (`be:entities/WORKFLOW_DEFINITION/6ae661adbd879d1920bebfd9_3.json "\"object_type\": \"chargepoint_legal_playbook_final\","`). The PM decided to remove it once the Word add-in's agent reads Legal Brain's playbooks (`pm:answers.md:213`); that rule is `obj-lb-playbook.r.the-old-chargepoint-store-goes-after-the-move` |
| ms-addin-contract-review | **new**: the Word add-in's review record. Its one writer is `Playbook \| Analyse document`, which belongs to the dead `playbookanalysis` page (`prd-work/word-addin/scope.md:18 "Nothing links to it. Dead."`) and reads Enterprise Brain's `e_playbook`, not ours |
| ms-addin-contract-review.playbook-analyse-document | **new**: same reason. No screen a customer can reach starts it |
| obj-lb-contract.lb-playbook-match-contract | **unchanged**: it writes a Contracts record (part-7). It reads `OBJ_lb_playbook` (`live` only, `applies_to` in auto mode) |

`front-pages` also **removes** the not-written rows that part-2's pages replace: obj-lb-playbook,
obj-lb-playbook-clause, obj-lb-playbook-version, e-playbook, and the 8 obj-lb-playbook* action rows.
And it updates `features.md`'s line 36, which still lists part-2 as empty.

None of the not-written actions is one a customer starts from a screen. So no `not-written` reason
needs the person's yes (`planner.md` §8).

---

## 9. Live vs saved: which code a source must quote

| automation | inventory version | quote this | note |
|---|---|---|---|
| LB \| playbook.publish | 2 | `live:playbook.publish.v3.ts` | snapshot holds fallback_4 |
| LB \| playbook.restore_version | 1 | `live:playbook.restore_version.v2.ts` | |
| LB \| playbook.duplicate | 1 | `live:playbook.duplicate.v2.ts` | also starts a playbook from a version |
| LB \| playbook.import_from_eb | 1 | `live:playbook.import_from_eb.v3.ts` | **v3 is saved, v2 is deployed, v2 is not in the repo.** So what runs is unknown. The PM's rule (no version) follows v3; the doubt is a findings row |
| Ask Clavia \| Get playbook by name | 3 | `live:ask-clavia.get_playbook_by_name.v6.ts` | v6 reads OBJ_lb_playbook with the visibility filter |
| Clavia \| Read playbooks | **not in the inventory** | `live:clavia.read_playbooks.v7.ts` | no saved file at all |
| LB \| playbook.archive, on_clause_change | 1 | `be:entities/WORKFLOW_DEFINITION/<id>_1.json` | no newer live file |
| OBJ_lb_playbook_clause | v2 | `fe:data/playbooks.ts:145` and the live files for fallback_4 | the saved schema stops at fallback_3 |

**`front-pages` adds the alias row** `| live | ../prd-work/spec/live-2026-11-02 |` to `prd/README.md`,
and one sentence: `live` is code read from the tenant on 2026-11-02, newer than `backend/`.
`work:` and `book:` (used inside the scope file) are never a source on a page.

---

## 10. What this plan asks of others (no part-2 agent does these on its own)

1. **Repoint 4 link rows** (§2.3) from `to: n/a` to the part-2 thing. Owners: part-4
   (legal-request), part-7 (obj-lb-contract-review-clause), part-1 (canvas, chat-thread). Default:
   the integrator does it inside this run's change note, after wave 2.
2. **Part-1's canvas page** says `flash` and `idxHidden` are "not written, part-2-playbooks". Part-2
   writes neither (§3). Reword to "view only, no record" (part-1's owner).
3. **Part-1's `chat-thread.playbook-thread`** still describes a chat-store thread nothing draws
   (`f.playbook-thread-turns-never-shown`). Part-1's to fix. Part-2 only links to it.
4. **The Word add-in.** `prd-work/word-addin/scope.md:143` asks which playbooks the add-in reads
   (`e_playbook` or ours). The PM's answer `pm:answers.md "point the Word add-in's agent at the Legal Brain playbook objects first"`
   settles it for the agent. Tell the Word add-in scope's owner.
5. **Backend saves owed** (CLAUDE.md "Save it in the same PR"): export the six live automations and
   the live clause object (with fallback_4) into `backend/entities/`. Then the reader's next run
   sees the right versions and the `live` alias can retire.
6. **Section: field or folder** (§3). Default field. The split rule's leg 1 says folder.
7. **The change note.** `prd/changes/open/chg.2026-11-02.playbooks-part.md`, written by the
   integrator in wave 0. `added`: the part's ids. `changed`: only the reworded e-artifact-detail
   row. **`removed:` empty**, because K65 self-blocks a non-empty `removed:` the moment an added row
   lands (`prd-work/plan-chat.md` §9.6).

### 10.1 Boundaries, in one place

| other part | what it holds that touches playbooks | what part-2 does |
|---|---|---|
| part-1-chat | `chat-thread.playbook-thread`; `canvas.open-playbook`, `.set-version`, `.close`, `.set-expanded`; the canvas header controls; `canvas.r.escape-answers-nothing` | cites them. The playbook chat's reply card and its import are part-2's, because they write playbook rows |
| part-4-requests | `legal-request.l.playbook`; "Find a playbook for me" on the request page | ripple rows by link id; nothing else |
| part-7-contracts | `match_contract`, `review.start`, `review.decide_clause`, `review.complete`; `obj-lb-contract-review-clause.l.playbook-clause` | thing pages say which version reviews use (`published_version`) and that archive stops reviews using it (`pm:answers.md:212`). Ripple rows by link id. No part-7 row is written |
| part-8-projects | a project holds playbook keys in the browser | a rule's text names it; no link row |
| Word add-in | reads live, visible playbooks (`fe:word/review/logic/livePlaybooks.ts:37`); writes no playbook rows | visibility rules on obj-lb-playbook/00-about.md name it as a reader |

---

## 11. Counts and the three numbers

### 11.1 Counts

| side | count |
|---|---|
| inventory things | 31 |
| … this plan gives a folder | 4 (obj-lb-playbook, obj-lb-playbook-clause, obj-lb-playbook-version, e-playbook) |
| … this plan gives a not-written row | 3 (e-artifact-detail reworded; chargepoint-legal-playbook-final, ms-addin-contract-review new) |
| … not this plan's | 24 |
| **4 + 3 + 24** | **31** ✓ |
| things that became fields | 15 rows in §3 (5 of them are not even fields: the sharing settings, unsaved typing, pending deletes, canvas flash and idxHidden, the chat store's thread) |
| inventory actions | 50 |
| … this plan gives a page | 8 |
| … this plan gives a not-written row | 1 new (ms-addin-contract-review.playbook-analyse-document); 1 unchanged boundary row (obj-lb-contract.lb-playbook-match-contract) is not counted as this plan's |
| … not this plan's | 41 |
| **8 + 1 + 41** | **50** ✓ |
| action pages not in the inventory, all `ours: no-code-yet` | 12 |
| action pages in total | 20 (14 with the mark: 12 new + archive-archive + restore-version) |
| thing pages | 4 |
| kinds pages | 1 (4 kinds) |
| conventions pages | 1 |
| feature pages | 4 |
| screens pages | 1, about 68 controls, 6 from the inventory |
| new decision pages | 6 (§7.2); 2 existing ones get `changes` filled |
| new questions | 3 (§7.1) |
| folders with two owners at one time | 0 |
| files with two owners | 0 |

The "9 playbook automation actions" in the brief: 7 on obj-lb-playbook, 1 on
obj-lb-playbook-version, and obj-lb-contract.lb-playbook-match-contract, which is part-7's. This
plan writes the first 8.

### 11.2 The three numbers SKILL.md Way 1 step 2 asks for

1. **Every inventory thing has one folder or one not-written reason.** For part-2's 7, yes. INV4
   today lists 4: chargepoint-document-text, chargepoint-legal-playbook-final, e-asset,
   ms-addin-contract-review. This plan clears 2. The other 2 are not playbook things.
2. **Every inventory action sits under its thing's folder.** Yes: all 8 under `actions[].thing`.
   Publish stays on obj-lb-playbook-version.
3. **No folder has two owners.** Yes. The thing writer owns each `00-about.md` in wave 1 and hands
   it to the folder's action writer before wave 2. From wave 2, one owner per folder.

### 11.3 What the inventory check will still show

- **INV1 will list 2 part-2 pages:** `lb-playbook-archive-unarchive` and
  `lb-playbook-import-from-eb`. The code starts both, but the reader missed both starts (a title
  menu `run:` handler and a hook). They must not carry `ours: no-code-yet`, which would be false.
  The fix is in the reader, in `unify-apps/product-book` (same root cause as
  `f.reader-missed-controls`). INV1 already lists 34 items book-wide today.
- 12 new pages pass INV1 through R23 (not in the inventory, marked).
- archive-archive and restore-version pass INV1 through R23 (inventory row lists no start, marked).

---

## 12. Owners and waves

### 12.1 Who owns what

| path | owner |
|---|---|
| prd/part-2-playbooks/*/00-about.md (4 files) | **playbooks-thing-writer** in wave 1, then handed to the folder's owner |
| prd/part-2-playbooks/obj-lb-playbook/ (00-about after wave 1, 14 action pages) | **playbooks-writer** |
| prd/part-2-playbooks/kinds-playbook-history.md | playbooks-writer |
| prd/part-2-playbooks/obj-lb-playbook-clause/, obj-lb-playbook-version/, e-playbook/ (00-about after wave 1, 6 action pages) | **playbooks-clause-writer** |
| prd/screens/part-2-playbooks.md, prd/conventions/deleted-link.md | playbooks-clause-writer |
| prd/part-2-playbooks/feature-playbooks-*.md (4) | **playbooks-front-pages** |
| prd/part-0-front/features.md, glossary.md, actors.md, prd/README.md (alias row) | playbooks-front-pages |
| the 6 new decision pages, and the `changes` lines of the 2 existing ones | playbooks-front-pages |
| prd/journeys.md (part-2's stories) | journey writer |
| prd/changes/open/chg.2026-11-02.playbooks-part.md, the 4 link repoints (§10.1) | integrator |
| prd/answers/, prd/generated/, prd/00-contents.md | build.py only |
| every other part's page | **not touched** by a part-2 writer |

Glossary rows for front-pages: playbook, clause, section, fallback, version, publish, link name,
audience, owner, editor, archive (not the same as delete), Clone and Duplicate (one action, one
name), the agent's playbook (`e_playbook`, not the same as ours).

### 12.2 Waves

| wave | agents together | why they cannot clash |
|---|---|---|
| 0 | integrator (the change note) | one file |
| 1 | playbooks-thing-writer (4 thing pages) | one writer. Wave 2 needs the field, state, link and condition ids |
| 2 | playbooks-writer (14 pages), playbooks-clause-writer (6 pages) | disjoint folders. Both take control ids from §5.1 and decision ids from §7.2, so neither waits |
| 3 | playbooks-clause-writer (screens + conventions), playbooks-writer (kinds page), playbooks-front-pages (feature pages, front pages, README, decisions) | disjoint files. Front-pages runs last so `changes` can name rule ids that exist |
| 4 | journey writer, then integrator (repoints, `build.py prd`, `check.py prd --inventory prd-work/inventory-2026-11-02/inventory.json`), then a fresh reviewer | the reviewer reads every new page, every row of `generated/recheck.md`, and checks every `live:` quote against the live file |

At most 4 writer agents, as asked. Plus one journey writer, one integrator, one reviewer.

---

## 13. Ids this plan needed and did not find

| what | where it should be | what the plan does |
|---|---|---|
| `q.playbook-list-row-menu-prototype` | `prd-work/pm/answers.md`. Commit 465a8ec7 cites it for today's six-item row menu | follows the answer that exists, `q.playbook-list-row-menu` (Copy Link and Download only). Today's menu is a gap |
| inventory starts for `lb-playbook-archive-unarchive` and `lb-playbook-import-from-eb` | `actions[].started_from` | hand-defined controls; INV1 lists them (§11.3) |
| inventory controls for about 62 of 68 playbook controls | `screen_controls` (it holds 6) | the screens page reads them from the frontend by hand, with a quote each |
| `Clavia \| Read playbooks` (6ae66c7b659a54485dfe7843) | `automations`, `backend/entities/` | cited as `live:` only |
| the deployed `import_from_eb` v2 | `backend/entities/` | the rule follows the PM; a findings row says the deployed code is unknown |
| `clavia_agent` export | `backend/entities/ai_agent/` | the agent's tools and instructions cannot be quoted. Rules about the agent quote the live tool files |
| `fallback_4`, `fallback_4_drafting` on the saved clause object | `OBJ_lb_playbook_clause_2.json` | quoted from `fe:data/playbooks.ts:145` and the live files |
| a stored shape for a section | the code | a field (§3) |
| a store for playbook history rows | the backend: none exists | a kinds page; the store is the developers' call (§5.3) |
| any `json_id_paths` row for playbooks | the inventory (none) | link rows from the object files (§2.2) |
| a `verb: read` action page anywhere in the book | the book | read rules on the thing page (§0 choice 5) |

---

## 14. New findings rows (for whoever owns `prd-work/findings.md`)

| id | kind | what |
|---|---|---|
| f.playbook-writes-skip-the-editor-check | code | create, rename, description, clause and section writes, audience and link name are written by the browser with no server check, while the PM asked for editor-checked automations (`pm:answers.md:200`) |
| f.playbook-unarchive-goes-live | code | Restore to drafts returns a published playbook to live; the PM decided always draft (`pm:answers.md:199`) |
| f.playbook-delete-writes-no-history | code | a real delete writes no history row; the PM asked for one with ids only (`pm:answers.md:194`) |
| f.playbook-publish-writes-no-history-and-allows-empty | code | publish writes no history row and publishes a clause with no Starting Position (`pm:answers.md:197`, `:203`) |
| f.playbook-clone-name-differs | code | Clone names the copy "(Cloned)"; the PM decided "<name> copy" everywhere (`pm:answers.md:209`) |
| f.playbook-clause-delete-has-no-confirm | code | Delete Clause has no confirm (`pm:answers.md:210`) |
| f.playbook-list-menu-is-not-the-pms | code | the list row menu has six items; the PM's menu is Copy Link and Download (`pm:answers.md:93`). Saumya's duplicate-name answer says "from the list and from Clone alike"; read together, every copy is "<name> copy" wherever a copy is made. Not a conflict, but the reviewer should check the reading |
| f.playbook-delete-words-differ | code | the dialog says "If an open contract still uses it"; the rule counts any contract, open or closed, and the toast can say "0 open contracts still use it" (scope E3) |
| f.playbook-import-deployed-version-unknown | doubt | v3 is saved, v2 is deployed and not in the repo |
| f.playbook-live-exports-not-saved | doubt | six automations and the clause object are newer on the tenant than in `backend/entities` |
| f.playbook-history-has-no-store | doubt | four history rows are decided, and no object holds them. The developers' call |
