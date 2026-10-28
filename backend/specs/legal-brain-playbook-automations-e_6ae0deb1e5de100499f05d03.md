---
nebula: 3
mode: "sonic"
format: "spec"
title: "Legal Brain playbook automations"
touches: [{"kind":"object","name":"LB Playbook","id":"OBJ_lb_playbook"},{"kind":"object","name":"LB Playbook Clause","id":"OBJ_lb_playbook_clause"},{"kind":"object","name":"LB Playbook Version","id":"OBJ_lb_playbook_version"},{"kind":"object","name":"LB Member","id":"OBJ_lb_member"},{"kind":"object","name":"LB Contract","id":"OBJ_lb_contract"},{"kind":"automation","name":"Clavia Playbook Publish"},{"kind":"automation","name":"Clavia Playbook Restore Version"},{"kind":"automation","name":"Clavia Playbook Duplicate"},{"kind":"automation","name":"Clavia Playbook Archive"},{"kind":"automation","name":"Clavia Playbook Import From EB"},{"kind":"automation","name":"Clavia Playbook On Clause Change"},{"kind":"code-app","name":"Clavia Legal App","id":"app-7d0745e1e831"}]
askBeforeDeploy: true
releaseYes: [{"action":"deploy","kind":"automation","name":"Clavia Playbook Publish"},{"action":"deploy","kind":"automation","name":"Clavia Playbook Restore Version"},{"action":"deploy","kind":"automation","name":"Clavia Playbook Duplicate"},{"action":"deploy","kind":"automation","name":"Clavia Playbook Archive"},{"action":"deploy","kind":"automation","name":"Clavia Playbook Import From EB"},{"action":"deploy","kind":"automation","name":"Clavia Playbook On Clause Change"}]
acceptedAt: "2026-10-27T17:26:09.373Z"
acceptedBy: {"clientId":"395af0c1-08d1-4387-bbc2-1b9aef8ef866"}
planIds: ["e_6ae0deb2e5de100499f05d11"]
latestPlanId: "e_6ae0deb2e5de100499f05d11"
planId: "e_6ae0deb2e5de100499f05d11"
---
# Legal Brain playbook automations

## Requested outcome
A lawyer publishes a playbook and the version that was published stops moving. Today `publish` only points at the newest version entry, which the editor keeps overwriting on every keystroke, so the thing a contract is graded against changes under it. This builds the six playbook automations on the seeded `OBJ_lb_*` objects — publish, restore, duplicate, archive, import from Enterprise Brain, and an edit marker — and fixes the same bug in the app's store so the freeze holds on both sides. Follow-ups after this slice: wiring the app's data sources so the screens call these automations, the intake automations, and the contract and review automations.

## Touches
- object · LB Playbook · OBJ_lb_playbook
- object · LB Playbook Clause · OBJ_lb_playbook_clause
- object · LB Playbook Version · OBJ_lb_playbook_version
- object · LB Member · OBJ_lb_member
- object · LB Contract · OBJ_lb_contract
- automation · Clavia Playbook Publish · new
- automation · Clavia Playbook Restore Version · new
- automation · Clavia Playbook Duplicate · new
- automation · Clavia Playbook Archive · new
- automation · Clavia Playbook Import From EB · new
- automation · Clavia Playbook On Clause Change · new
- code-app · Clavia Legal App · app-7d0745e1e831

## Contract

### object · LB Playbook
Read and written: publish, restore, duplicate and archive set status, version, published_version and updated_at. No schema change.

### object · LB Playbook Clause
Read by publish and duplicate, written by restore and duplicate, watched by the record trigger. No schema change.

### object · LB Playbook Version
Written by publish, duplicate and import; read by restore. No schema change.

### object · LB Member
Read only, to resolve the caller's email to a member for `by` and `by_label`. No schema change.

### object · LB Contract
Read only, to count references before a delete. At 0 rows today. No schema change.

### automation · Clavia Playbook Publish
Callable, inputs `playbook_key, change_note?`.
- automation · create · Clavia Playbook Publish: callable, inputs `playbook_key, change_note?`; refuses with the offending clause titles unless the playbook has at least one clause and every clause carries a title, a `starting_position` and a `not_acceptable`; writes a `Clavia Playbook Version` row keyed `<playbook_key>-v<number>` with `number` = current + 1, `created_at` as epoch ms, `by` resolved from the caller's email against `OBJ_lb_member` and `by_label` falling back to that email, and a `snapshot` holding `{name, description, clauses[]}` with every clause field including `covers` and all six `_drafting` twins; then sets `status: live "Published"`, `version` and `published_version` to the new number and stamps `updated_at`; returns `{success, message, version_key, number}`

### automation · Clavia Playbook Restore Version
Callable, inputs `playbook_key, number`.
- automation · create · Clavia Playbook Restore Version: callable, inputs `playbook_key, number`; reads that version's snapshot, upserts clauses by `clause_key`, deletes clauses absent from the snapshot unless an `OBJ_lb_contract_review_clause` row points at them and returns those as `kept_for_review`; leaves `version` and `published_version` untouched and sets `status: draft "Draft"` when the playbook was never published; returns `{success, message, restored, deleted, kept_for_review}`

### automation · Clavia Playbook Duplicate
Callable, inputs `playbook_key, name?`.
- automation · create · Clavia Playbook Duplicate: callable, inputs `playbook_key, name?`; copies the playbook as `status: draft "Draft"`, `version` 1, `published_version` empty, owner = caller, key `<source>-copy-<n>` made unique, copies every clause with a new `clause_key`, writes one v1 version row, and does not copy version history; returns `{success, message, playbook_key}`

### automation · Clavia Playbook Archive
Callable, inputs `playbook_key, action` (`archive "Archive"`, `delete "Delete"`).
- automation · create · Clavia Playbook Archive: callable, inputs `playbook_key, action` (`archive "Archive"`, `delete "Delete"`); counts `OBJ_lb_contract` rows referencing the playbook by `playbook` or `playbook_key`; deletes only when `published_version` is empty and that count is zero, otherwise sets `status: archived "Archived"` and returns `archived_with_references` naming the count; returns `{success, message, outcome, references}`

### automation · Clavia Playbook Import From EB
Callable, inputs `artifact_ids[]`.
- automation · create · Clavia Playbook Import From EB: callable, inputs `artifact_ids[]`; per id resolves `e_artifact_detail` (type PLAYBOOK) to `pageInputs.data.entityId` to the `e_playbook` record, or accepts a raw record id by shape; normalises sectioned v2, flat v1 (one section, "General") and empty records; maps name and description, `sections[i].title` to `section` with `section_order` i+1, running `clause_order`, `startingPosition` to `starting_position`, `notAcceptable[]` joined by line breaks to `not_acceptable`, `fallbacks[0..2]` to `fallback_1..3` with a 4th or later appended to `fallback_3` after a blank line; upserts on `source_eb_playbook_id`; writes the playbook as `status: draft "Draft"` version 1 with a v1 snapshot; every requested id lands in `imported` or `skipped` with a reason of `not_visible`, `empty_record`, `already_imported` or `read_failed`, and the counts are in the message; returns `{success, message, imported, skipped}`

### automation · Clavia Playbook On Clause Change
Record trigger on `OBJ_lb_playbook_clause` create, update and delete.
- automation · create · Clavia Playbook On Clause Change: record trigger on `OBJ_lb_playbook_clause` create, update and delete; stamps `updated_at` on the parent playbook as epoch ms; writes nothing else

### code-app · Clavia Legal App
The React editor's own publish path, so the freeze holds in the app as well as on the tenant.
- code-app · update · Clavia Legal App: in `app/src/clavia/data/playbookStore.ts`, `publish` pushes a frozen version entry and points `published` at it, `touch()` skips any version whose index equals `published` and starts a fresh draft version instead, and `PlaybookVersion.when` becomes an ISO string formatted at render in place of `'Just now'` and `'Restored vN'`; nothing else changes
## Business rules
- A playbook is publishable with no fallback on a clause. Two seeded DPA clauses are deliberately binary; requiring `fallback_1` would make the seeded DPA unpublishable.
- A published snapshot is immutable. Nothing after a publish may write into the version row it created.
- `published_version` holds the version `number`, never an array index.
- A restore never publishes, and never deletes a clause a review cites.
- A playbook is deleted only when it was never published and no contract references it. Otherwise it is archived.
- An import reports every requested id as imported or skipped with a reason. A partial import never reads as a complete one.
- A fourth or later Enterprise Brain fallback is appended to `fallback_3`, never dropped.
- `by_label` is always filled: the member's name when the caller's email resolves, otherwise the email itself.
- Every callable returns `{success, message, …}` and reports a validation failure as `success: false` with the specific problems, never as an exception.

## Ready when
- Publishing the SaaS playbook creates version `saas-v5`, sets `published_version` to 5, and editing a clause afterwards leaves that snapshot byte-identical.
- Publishing a playbook with a clause missing its `not_acceptable` is refused and names that clause.
- Restoring SaaS v4 brings its clauses back and leaves `published_version` at 5.
- Duplicating the Mutual NDA produces a draft v1 owned by the caller with 8 clauses and a fresh key.
- Archiving the DPA succeeds; deleting the live SaaS playbook is refused.
- Importing one Enterprise Brain artifact creates a draft playbook with its clauses, and a second import of the same artifact updates it instead of creating a duplicate.
- Editing a clause stamps the parent playbook's `updated_at`.
- In the app, publishing then typing leaves the published version unchanged.
- deploy Clavia Playbook Publish
- deploy Clavia Playbook Restore Version
- deploy Clavia Playbook Duplicate
- deploy Clavia Playbook Archive
- deploy Clavia Playbook Import From EB
- deploy Clavia Playbook On Clause Change

## Assumptions
- Check this: `OBJ_lb_playbook.owner` is treated as a lookup to `OBJ_lb_member`, which is what its object read reports. A second read described the sibling field `routing_rule.assign_to` as plain text holding a member key, so the first task re-reads the field definition and the builder reports the real type back before writing.
- Check this: Nebula's plan, spec and memory files are written in `~/Desktop/clavia` and copied into the repo's `backend/` before the commit, because you chose to keep working in this folder. The repo designates `backend/` as the solution folder, so the two can drift until they are reconciled.
- Check this: the Enterprise Brain import runs as its invoker and `e_playbook` grants are owner-only, so a run only sees that person's playbooks. A bulk import under an admin connection is not built here.
- The app change is committed to a branch and opened as a pull request. Nothing is pushed to `main`, and the PR is opened only after you have seen the diff.
- No object is created or changed. The `review_playbook_version` lookup to `OBJ_lb_playbook_version` that a review will need stays a follow-up; `OBJ_lb_contract` is at 0 rows, so adding it later is still free.
- The automations are verified by direct invocation. The app's data sources are empty (`bindings.ts` ids are unset), so wiring the screens to call them is the next slice, not this one.
- Reference data is seeded (5 playbooks, 58 clauses, 14 versions, 20 members) and transactional objects are empty (request, contract, review clause, documents, activity all 0 rows), so the restore guard and the archive reference check are inert today and ship for later.
- The two other live bugs on `main` — the invented date in `TemplatePage.tsx:202` and the `repeat(0)` grid collapse in `VaultPage.tsx:115` — are out of this slice and get their own pull request.
