---
nebula: 3
specId: "e_6ae0deb1e5de100499f05d03"
mode: "sonic"
title: "Legal Brain playbook automations"
owner: {"clientId":"395af0c1-08d1-4387-bbc2-1b9aef8ef866","email":"vinay.khatri@unifyapps.com","userId":87133}
askBeforeDeploy: true
releaseYes: [{"action":"deploy","kind":"automation","name":"Clavia Playbook Publish"},{"action":"deploy","kind":"automation","name":"Clavia Playbook Restore Version"},{"action":"deploy","kind":"automation","name":"Clavia Playbook Duplicate"},{"action":"deploy","kind":"automation","name":"Clavia Playbook Archive"},{"action":"deploy","kind":"automation","name":"Clavia Playbook Import From EB"},{"action":"deploy","kind":"automation","name":"Clavia Playbook On Clause Change"}]
touches: [{"kind":"object","name":"LB Playbook","id":"OBJ_lb_playbook"},{"kind":"object","name":"LB Playbook Clause","id":"OBJ_lb_playbook_clause"},{"kind":"object","name":"LB Playbook Version","id":"OBJ_lb_playbook_version"},{"kind":"object","name":"LB Member","id":"OBJ_lb_member"},{"kind":"object","name":"LB Contract","id":"OBJ_lb_contract"},{"kind":"automation","name":"Clavia Playbook Publish"},{"kind":"automation","name":"Clavia Playbook Restore Version"},{"kind":"automation","name":"Clavia Playbook Duplicate"},{"kind":"automation","name":"Clavia Playbook Archive"},{"kind":"automation","name":"Clavia Playbook Import From EB"},{"kind":"automation","name":"Clavia Playbook On Clause Change"},{"kind":"code-app","name":"Clavia Legal App","id":"app-7d0745e1e831"}]
reviewEvidence: []
revision: 1
revisionHistory: []
creationId: "16624ec4-29c0-43d6-8f71-8b5ec1dda96d"
pageDesign: 2
createdAt: "2026-10-27T17:26:10.107Z"
runningAt: "2026-10-27T17:26:11.636Z"
runner: {"clientId":"395af0c1-08d1-4387-bbc2-1b9aef8ef866","email":"vinay.khatri@unifyapps.com","claudeSessionId":"04e39cd1-b43f-47c7-9093-033a703574e0"}
failureReason: "Abandoned mid-run on 27 Oct; its session never reported and nothing it planned reached the tenant. Superseded by the 28 Oct chat build, which deployed and tested the five playbook automations as LB | playbook.publish, .restore_version, .duplicate, .archive and .on_clause_change. import_from_eb returns in Wave 2 of the Clavia build scope."
endedAt: "2026-10-28T05:43:25.535Z"
---
## Plan

Goal: Legal Brain playbook automations

| id | kind | entity | dependsOn | status | attempts |
|---|---|---|---|---|---:|
| t1 | automation | Clavia Playbook Publish |  | failed | 1 |
| t2 | deploy | Clavia Playbook Publish | t1 | pending | 0 |
| t3 | automation | Clavia Playbook Restore Version |  | failed | 1 |
| t4 | deploy | Clavia Playbook Restore Version | t3 | pending | 0 |
| t5 | automation | Clavia Playbook Duplicate |  | failed | 1 |
| t6 | deploy | Clavia Playbook Duplicate | t5 | pending | 0 |
| t7 | automation | Clavia Playbook Archive |  | failed | 1 |
| t8 | deploy | Clavia Playbook Archive | t7 | pending | 0 |
| t9 | automation | Clavia Playbook Import From EB |  | failed | 1 |
| t10 | deploy | Clavia Playbook Import From EB | t9 | pending | 0 |
| t11 | automation | Clavia Playbook On Clause Change |  | failed | 1 |
| t12 | deploy | Clavia Playbook On Clause Change | t11 | pending | 0 |
| t13 | manual | Clavia Legal App | t1 | pending | 0 |

### t1 · Build Clavia Playbook Publish

Body:
Before writing, read OBJ_lb_playbook, OBJ_lb_playbook_clause, OBJ_lb_playbook_version and OBJ_lb_member with get_objects parts fieldDefinitions and picklists, and report back the stored type of OBJ_lb_playbook.owner: the brief assumes it is a lookup to OBJ_lb_member, and a second read described a sibling field as plain text holding a member key. Write what you actually find in your notes line.
Create a Callable automation named Clavia Playbook Publish with inputs playbook_key (string, required) and change_note (string, optional).
Read the playbook row by playbook_key and all its OBJ_lb_playbook_clause rows ordered by section_order then clause_order.
Validate before any write: there is at least one clause, and every clause has a non-empty title, a non-empty starting_position and a non-empty not_acceptable. Do NOT require fallback_1: the seeded DPA clauses Records of processing and Regulatory fines are deliberately binary and must stay publishable. On failure return { success: false, message, problems } where problems lists one entry per offending clause as { clause_key, title, missing } and write nothing at all.
Compute number as the playbook's current version plus 1, and version_key as the playbook_key, a hyphen, the letter v and that number, for example saas-v5.
Resolve the invoking user's email against OBJ_lb_member.email. On a match set by to that member and by_label to the member's full_name. On no match leave by empty and set by_label to the email itself, because by_label is required.
Build snapshot as JSON text holding { name, description, clauses } where every clause carries every stored field: clause_key, section, section_order, clause_order, title, covers, starting_position, starting_drafting, not_acceptable, not_acceptable_drafting, fallback_1, fallback_1_drafting, fallback_2, fallback_2_drafting, fallback_3 and fallback_3_drafting. A review must be able to offer the exact approved wording of the version it graded against, so no field may be dropped.
Create the OBJ_lb_playbook_version row with version_key, playbook, number, name set to the playbook name, by, by_label, created_at as epoch milliseconds, and snapshot. When change_note is given, append it to name as a space, an en dash and the note.
Then update the playbook row: status to the code live, version to number, published_version to number, updated_at to epoch milliseconds now.
Return { success: true, message, version_key, number }.

Proof: get_records on OBJ_lb_playbook_version filtered to playbook saas shows a row with version_key saas-v5 and number 5, whose snapshot JSON parses and contains 10 clauses each carrying starting_drafting and not_acceptable_drafting keys. get_records on OBJ_lb_playbook for saas shows version 5 and published_version 5. A second run against a playbook whose clause has an empty not_acceptable returns success false and names that clause, and get_records shows no new version row for it.
Error: Prior session stopped before proof.

### t2 · Deploy Clavia Playbook Publish

Body:
Deploy the automation Clavia Playbook Publish with deploy_workflow.
Confirm the deployment reports a deployedVersion and that savedAfterDeploy is false.
Record the workflowId and the deployed version number in your report.
Do not change the automation's definition in this task.
If the deploy fails, report the exact error text rather than retrying with a changed definition.

Proof: search_workflows nameContains Clavia Playbook Publish returns the workflow with a non-null deployment whose savedAfterDeploy is false.

### t3 · Build Clavia Playbook Restore Version

Body:
Create a Callable automation named Clavia Playbook Restore Version with inputs playbook_key (string, required) and number (integer, required).
Read the OBJ_lb_playbook_version row for that playbook and number. When none exists return { success: false, message } naming the numbers that do exist, and write nothing.
Parse its snapshot JSON into the clause list.
Upsert every clause in the snapshot into OBJ_lb_playbook_clause by clause_key, writing every field the snapshot carries including covers and all six drafting twins.
Find the clauses currently on the playbook whose clause_key is absent from the snapshot. For each one, read OBJ_lb_contract_review_clause for rows whose playbook_clause points at it. Delete the clause only when no review clause cites it. Keep the rest untouched and return them as kept_for_review, a list of { clause_key, title, cited_by }.
Do not change version and do not change published_version: a restore is not a publish.
When the playbook's published_version is empty, set status to the code draft. Otherwise leave status as it is.
Stamp updated_at on the playbook as epoch milliseconds now.
Return { success: true, message, restored, deleted, kept_for_review } where restored and deleted are counts.

Proof: After publishing saas as v5, calling this with playbook_key saas and number 4 returns success true, and get_records on OBJ_lb_playbook for saas still shows version 5 and published_version 5 while its clauses match the v4 snapshot. get_records on OBJ_lb_playbook_clause for saas returns the clause count the v4 snapshot holds.
Error: Prior session stopped before proof.

### t4 · Deploy Clavia Playbook Restore Version

Body:
Deploy the automation Clavia Playbook Restore Version with deploy_workflow.
Confirm the deployment reports a deployedVersion and that savedAfterDeploy is false.
Record the workflowId and the deployed version number in your report.
Do not change the automation's definition in this task.
If the deploy fails, report the exact error text rather than retrying with a changed definition.

Proof: search_workflows nameContains Clavia Playbook Restore Version returns the workflow with a non-null deployment whose savedAfterDeploy is false.

### t5 · Build Clavia Playbook Duplicate

Body:
Create a Callable automation named Clavia Playbook Duplicate with inputs playbook_key (string, required) and name (string, optional).
Read the source playbook and all its clauses.
Choose a new playbook_key of the source key, a hyphen, the word copy, and when that key already exists a hyphen and the lowest integer from 2 upward that makes it free. Check with get_records before writing.
Create the new playbook with that key, name set to the given name or the source name followed by a space and the word copy, description copied, status set to the code draft, version 1, published_version left empty, owner set to the invoking user resolved against OBJ_lb_member by email, applies_to copied from the source, and updated_at as epoch milliseconds now.
Copy every clause with a new clause_key made of the new playbook_key, a hyphen, and the part of the original clause_key after its first hyphen, keeping section, section_order, clause_order, title, covers and all ladder and drafting fields exactly.
Write one OBJ_lb_playbook_version row for the copy with number 1, version_key the new key with -v1, created_at epoch milliseconds, by and by_label from the caller as in the publish automation, and a snapshot built the same way.
Do not copy the source playbook's version history: the copy starts at v1.
Return { success: true, message, playbook_key, clauses } where clauses is the number copied.

Proof: Calling this with playbook_key nda returns success true. get_records on OBJ_lb_playbook shows a row keyed nda-copy with status draft, version 1 and no published_version. get_records on OBJ_lb_playbook_clause filtered to that playbook returns 8 rows, and OBJ_lb_playbook_version holds exactly one row for it with number 1.
Error: Prior session stopped before proof.

### t6 · Deploy Clavia Playbook Duplicate

Body:
Deploy the automation Clavia Playbook Duplicate with deploy_workflow.
Confirm the deployment reports a deployedVersion and that savedAfterDeploy is false.
Record the workflowId and the deployed version number in your report.
Do not change the automation's definition in this task.
If the deploy fails, report the exact error text rather than retrying with a changed definition.

Proof: search_workflows nameContains Clavia Playbook Duplicate returns the workflow with a non-null deployment whose savedAfterDeploy is false.

### t7 · Build Clavia Playbook Archive

Body:
Create a Callable automation named Clavia Playbook Archive with inputs playbook_key (string, required) and action (string, required) whose accepted values are the codes archive and delete.
Read the playbook row. When it does not exist return { success: false, message } and write nothing.
Count OBJ_lb_contract rows that reference this playbook, matching either the playbook lookup or the legacy playbook_key text field. Both must be checked, because the seeder's choice between them is not yet known.
When action is delete: delete the playbook and its clauses only when published_version is empty AND the reference count is zero. Otherwise do not delete. Set status to the code archived instead and return outcome archived_with_references together with the count.
When action is archive: set status to the code archived regardless of references, and return outcome archived.
Stamp updated_at as epoch milliseconds now in both branches.
Return { success: true, message, outcome, references } where outcome is one of deleted, archived or archived_with_references.

Proof: Calling this with playbook_key dpa and action archive returns outcome archived, and get_records on OBJ_lb_playbook shows dpa with status archived. Calling it with playbook_key saas and action delete returns outcome archived_with_references or archived without deleting, and get_records still returns the saas row with its clauses intact.
Error: Prior session stopped before proof.

### t8 · Deploy Clavia Playbook Archive

Body:
Deploy the automation Clavia Playbook Archive with deploy_workflow.
Confirm the deployment reports a deployedVersion and that savedAfterDeploy is false.
Record the workflowId and the deployed version number in your report.
Do not change the automation's definition in this task.
If the deploy fails, report the exact error text rather than retrying with a changed definition.

Proof: search_workflows nameContains Clavia Playbook Archive returns the workflow with a non-null deployment whose savedAfterDeploy is false.

### t9 · Build Clavia Playbook Import From EB

Body:
Create a Callable automation named Clavia Playbook Import From EB with input artifact_ids, an array of strings, required.
For each id: when it has the shape of an e_playbook record id, read that record directly; otherwise read e_artifact_detail of type PLAYBOOK, take pageInputs.data.entityId and read the e_playbook record it names. A read that returns nothing because the runner lacks a grant is recorded as skipped with reason not_visible, never as an error that stops the run.
Normalise three stored shapes: sectioned v2 with sections each holding clauses, flat v1 with a rules array which becomes one section named General, and an empty record which is recorded as skipped with reason empty_record.
Map each playbook: name and description straight across; playbook_key as the two letters eb, a hyphen, and a slug of the name, made unique by appending a hyphen and the lowest free integer; source_eb_playbook_id and source_eb_artifact_id recorded so a second import updates instead of duplicating; status set to the code draft; version 1.
Map each clause: section from the section title with section_order its one-based position, clause_order running across the whole playbook, title from the clause title, startingPosition to starting_position, notAcceptable joined with newline characters into not_acceptable, and fallbacks index 0, 1 and 2 into fallback_1, fallback_2 and fallback_3. A fourth or later fallback is appended to fallback_3 after a blank line and recorded in the per-playbook result as overflowed_fallbacks, never dropped.
Before creating, look for an existing OBJ_lb_playbook whose source_eb_playbook_id matches. When found, update that playbook and upsert its clauses by clause_key rather than creating a second one, and record it as imported with updated true.
Write one OBJ_lb_playbook_version row per imported playbook with number 1 and a snapshot built from the mapped clauses.
Return { success: true, message, imported, skipped } where imported lists { artifact_id, playbook_key, clauses, updated, overflowed_fallbacks } and skipped lists { artifact_id, reason } with reason one of not_visible, empty_record, already_imported or read_failed. The message states both counts so a partial import can never read as a complete one.

Proof: Calling this with one readable PLAYBOOK artifact id returns success true with one entry in imported. get_records on OBJ_lb_playbook shows a row whose playbook_key starts with eb- and whose source_eb_playbook_id is set, with status draft and version 1, and OBJ_lb_playbook_clause holds its clauses. Calling it a second time with the same id returns that entry with updated true and get_records still shows exactly one such playbook. Calling it with an unreadable or invented id returns it in skipped with a reason and leaves the row count unchanged.
Error: Prior session stopped before proof.

### t10 · Deploy Clavia Playbook Import From EB

Body:
Deploy the automation Clavia Playbook Import From EB with deploy_workflow.
Confirm the deployment reports a deployedVersion and that savedAfterDeploy is false.
Record the workflowId and the deployed version number in your report.
Do not change the automation's definition in this task.
If the deploy fails, report the exact error text rather than retrying with a changed definition.

Proof: search_workflows nameContains Clavia Playbook Import From EB returns the workflow with a non-null deployment whose savedAfterDeploy is false.

### t11 · Build Clavia Playbook On Clause Change

Body:
Create an automation named Clavia Playbook On Clause Change triggered by record events on OBJ_lb_playbook_clause: created, updated and deleted.
Read the playbook lookup from the triggering clause row. On a delete event, take the playbook from the row as the event delivers it.
Update that OBJ_lb_playbook row setting updated_at to epoch milliseconds now.
Write nothing else: no status change, no version change, no new rows. This automation exists only so the editor can show unpublished changes by comparing updated_at with the newest OBJ_lb_playbook_version created_at.
When the clause carries no playbook reference, end quietly without writing and record that in the run log rather than failing.

Proof: Editing the title of one OBJ_lb_playbook_clause row of saas with apply_record_edits, then reading OBJ_lb_playbook for saas, shows updated_at newer than it was before the edit, while version and published_version are unchanged. inspect_workflow_run shows the run completed.
Error: Prior session stopped before proof.

### t12 · Deploy Clavia Playbook On Clause Change

Body:
Deploy the automation Clavia Playbook On Clause Change with deploy_workflow.
Confirm the deployment reports a deployedVersion and that savedAfterDeploy is false.
Confirm the record trigger is registered on OBJ_lb_playbook_clause for created, updated and deleted.
Do not change the automation's definition in this task.
If the deploy fails, report the exact error text rather than retrying with a changed definition.

Proof: search_workflows nameContains Clavia Playbook On Clause Change returns the workflow with a non-null deployment whose savedAfterDeploy is false, and list_workflow_runs shows a run triggered by the clause edit in task 11.

### t13 · Freeze the published snapshot in the app store and open a pull request

Body:
This task is done by the main session in the git checkout at ~/Desktop/legal-brain, not by a builder agent and not against the tenant's Code Builder branch.
Branch from main as fix/playbook-publish-snapshot.
In app/src/clavia/data/playbookStore.ts, change publish so it pushes a new frozen version entry built from the current clauses and points published at that new entry, instead of pointing published at the last entry that touch keeps rewriting.
Change touch so it never writes into a version whose index equals pb.published: when the newest version is the published one, push a fresh draft version and write into that instead.
Change PlaybookVersion.when to hold an ISO timestamp string, replacing the literals Just now and Restored vN, and format it for display at the render site rather than at write time.
Run npm run build in app/ and confirm tsc, oxlint and vite all pass.
Show the diff to the person and wait for their yes before pushing the branch or opening the pull request.
Copy the accepted spec, the plan record and memory.md from this solution folder into the repository's backend/ folder in the same commit, because the repository designates backend/ as the Nebula solution folder for Legal Brain.

Proof: npm run build in app/ exits zero. In the app, publishing a playbook and then editing a clause leaves the published version's snapshot unchanged, read back from the store. git status in ~/Desktop/legal-brain shows the branch fix/playbook-publish-snapshot with playbookStore.ts and the copied backend/ files staged, and the pull request url is reported after the person says yes.

