---
nebula: 3
slug: "lb-playbook-import-from-eb"
name: "LB | playbook.import_from_eb"
summary: "Callable automation that imports Enterprise Brain playbook artifacts as Clavia playbook drafts, upserting by source_eb_playbook_id; only a playbook's owner may re-import into it."
entities: [{"kind":"automation","name":"LB | playbook.import_from_eb"},{"kind":"object","name":"LB Playbook"},{"kind":"object","name":"LB Playbook Clause"},{"kind":"object","name":"LB Playbook Version"}]
planIds: []
updatedAt: "2026-10-31T12:00:00.000Z"
---
Automation id `6ae1a3d90b29da15b98ab40e`, saved version 1, deployed (deployedVersion 2) on 2026-10-31.

## What it does

Takes Enterprise Brain artifact ids (`e_artifact_detail`), reads the playbook each one carries (`e_playbook`), and writes it as a Clavia playbook draft with its clause rows and a version snapshot. A second import of the same Enterprise Brain playbook updates the Clavia playbook it made before instead of making a duplicate.

## Contract

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `artifact_ids` | string[] | required; a blank list is refused |
| in | `key_prefix` | string | optional; default `eb-` (tests pass `TEST-eb-`) |
| out | `success` | boolean | |
| out | `message` | string | |
| out | `imported` | array | `{artifact_id, playbook_key, name, clauses, updated}` |
| out | `skipped` | array | `{artifact_id, reason}` |

## Business rules

- Upsert by `source_eb_playbook_id`: an existing Clavia playbook from the same source is updated, its clause rows rewritten and the ones the source no longer holds removed; otherwise a new draft is created.
- Owner only for a re-import (since version 1, 2026-10-31): updating an existing playbook needs its `ownerUserId` to equal the run's user. Otherwise that artifact is skipped with "Only the owner of playbook <key> can import into it. Nothing was written for it." and the rest of the batch goes on.
- A new playbook belongs to the caller: the platform stamps `ownerUserId` as the run's user.
- No member logic (since version 1): no LB Member is read, `owner_member_key` is gone, and `owner` / `by` are not written. A missing member no longer skips the import. Version rows carry `by_label: "Unknown user"` (a required field).
- Bad artifacts are skipped with a reason rather than failing the call.

## How it was proved

Version 1, test lane, caller user 51870:

- Run `6ae5b3643687116aeda8bda8`: re-import of artifact `e_6ae5b01333185c43abaa78e8`, whose playbook is owned by another user → skipped with the owner reason; no write node ran.
- Run `6ae5b393662b51356ca66477`: new import of artifact `e_6ae4751433185c43ab9372d1` with prefix `TEST-eb-` → created `TEST-eb-p1-response-p8l32l47awaa`, `ownerUserId` 51870, no `owner`.
- Run `6ae5b39e662b51356ca664b1`: the same import again by its owner → updated, not duplicated.
- The test playbook was archived with `LB | playbook.archive` (run `6ae5b3cc3687116aeda8d19a`).
