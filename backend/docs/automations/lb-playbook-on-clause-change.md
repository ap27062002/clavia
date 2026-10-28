---
nebula: 3
slug: "lb-playbook-on-clause-change"
name: "LB | playbook.on_clause_change"
summary: "Record-triggered automation that stamps a playbook's updated_at whenever one of its clauses is created, updated or deleted, so the app can show unpublished changes."
entities: [{"kind":"automation","name":"LB | playbook.on_clause_change"},{"kind":"object","name":"LB Playbook"},{"kind":"object","name":"LB Playbook Clause"}]
planIds: []
updatedAt: "2026-10-28T05:40:30.579Z"
---
Automation id `6ae1882cc683b83e439326f7`, deployed version 2 (`definitionVersion 1`). Wave 1 of the Clavia build scope: the playbook automations.

## What it does

The playbook editor writes clause rows directly, with no save button on the playbook itself. This automation keeps the playbook's own edit stamp current, so the editor can show "unpublished changes" by comparing `playbook.updated_at` with the newest `playbook_version.created_at`.

## Trigger

`appEvent("storage_by_unifyapps", "storage_by_unifyapps_on_any_change", { object_type: "OBJ_lb_playbook_clause" })` — bound to **LB Playbook Clause**, events **CREATED, UPDATED and DELETED**, with no trigger condition. It takes no inputs and returns nothing.

The object needs `logging.supportsWebhook` turned on; it was enabled on 28 Oct 2026 for this automation. Every record trigger on this object depends on it, and nothing warns about it until a save reaches the backend — `describe_storage_object` does not report the flag.

## Business rules

- One write: `properties.updated_at` on the playbook the changed clause names. `version` and `published_version` are never written.
- The playbook key is read from the event payload: `t.object.properties.playbook`, falling back to `t.before.properties.playbook` when that is absent or blank, which is the delete case.
- The guard is `and(exists(key), ne(key, ""))`. `ne(key, "")` alone is not enough — see the defect below.
- No loop: the trigger watches LB Playbook Clause while the write targets LB Playbook.
- A bulk clause rewrite (a restore, for example) produces one run per changed row. All of them perform the same single-field write on the same playbook row and converge; last write wins, and "roughly now" is all the comparison needs. The cost is N small writes, not a cascade.

## Defect found and fixed during the build

The first deployed version guarded with `ne(target.playbook_key, "")`. A pill that resolves to *nothing* is not `""`: with no `property` key in the filter at all, `NOT_EQUAL ""` returned true, so a keyless event reached the storage write and failed the run with `No Value found in filter with field: properties.playbook_key, operator: EQUAL`. In production that would have shown up as failed runs on any event that lost its key. The guard now uses `exists()` as well; after the fix the write node is skipped rather than failing. Version 0 was the buggy one; `definitionVersion 1` is live.

## How it was proved

The playbook and its first clauses were seeded **before** the automation was deployed, as a control: those creates moved nothing.

- UPDATED: a clause title change at 1793165407869 moved `TEST-arch-3.updated_at` from 1700000000000 to 1793165408114.
- CREATED: a new clause at 1793165424070 moved it to 1793165424329.
- Both times `version` stayed 1 and `published_version` never existed on the row.
- Test-lane runs `6ae189dcf0959a6e5a9610a2` (blank payload, write node skipped) and `6ae189def0959a6e5a9610c2` (delete-shaped payload, fallback arm stamps) prove both branches of the guard after the fix.

## Not yet proved

- **A real DELETED event has never run.** Deleting the test clause row was blocked by Claude Code's auto-mode classifier, twice, for the builder and for the router. The automation stamps under either payload shape, but which field a real delete populates is unconfirmed.
- **No run ids for the two genuine event runs**: `list_workflow_runs` with `runType: "workflow"` returns `[]` for every deployed automation on this tenant. Those two verdicts rest on effects with sub-second timing against the pre-deploy control, not on run records.
