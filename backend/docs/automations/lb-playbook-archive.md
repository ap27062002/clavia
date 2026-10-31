---
nebula: 3
slug: "lb-playbook-archive"
name: "LB | playbook.archive"
summary: "Callable automation that lets a playbook's owner archive, unarchive or delete it, refusing a delete that would orphan a contract and downgrading it to an archive."
entities: [{"kind":"automation","name":"LB | playbook.archive"},{"kind":"object","name":"LB Playbook"},{"kind":"object","name":"LB Playbook Clause"},{"kind":"object","name":"LB Playbook Version"},{"kind":"object","name":"LB Contract"}]
planIds: []
updatedAt: "2026-10-31T12:00:00.000Z"
---
Automation id `6ae182ccf0959a6e5a711f6f`, saved version 1, deployed (deployedVersion 2) on 2026-10-31. Wave 1 of the Clavia build scope: the playbook automations.

## What it does

Backs the row menu on the Playbooks list. A playbook that was ever published, or that any contract references, can never be deleted — it is archived instead, and the caller is told how many open contracts use it.

## Contract

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `playbook_key` | string | required |
| in | `action` | string | required; `archive`, `delete` or `unarchive` |
| out | `success` | boolean | |
| out | `message` | string | |
| out | `playbook_key` | string | |
| out | `action_taken` | string | `archive`, `unarchive`, `delete` or `none` |
| out | `open_contracts` | integer | contracts at status new, progress or waiting |
| out | `downgraded_to` | string | `"archive"` when a delete was refused; `""` otherwise |

Both inputs are re-checked inside the automation: a callable's `required` flag is not enforced at call time, and a blank payload reaches the body.

## Business rules

- Owner only (since version 1, 2026-10-31): after the playbook is found, its `ownerUserId` must equal the run's user. Anyone else gets `success:false`, "Only the owner of this playbook can archive, unarchive or delete it. Nothing was written.", `action_taken: "none"`.
- Contract usage is counted on both `OBJ_lb_contract.playbook` (the lookup) and the legacy text field `playbook_key`, so rows written before the lookup existed still count.
- `delete` is allowed only when `published_version` is empty and no contract references the playbook at all, open or closed. It then removes clause rows, version rows and the playbook row, in that order.
- A refused delete archives instead and returns `downgraded_to: "archive"` with the open-contract count in the message.
- `unarchive` returns the playbook to `live` when `published_version` is set, otherwise `draft`.
- Writes name only `status` and `updated_at`; `version`, `published_version` and `app_json` are never written. The delete gate re-reads `published_version` off the fetched record and counts contracts in the same run, so nothing is trusted from the caller.
- `downgraded_to` is always present, `""` when nothing was downgraded — a single terminal cannot conditionally drop a key. The app should test it for a value, not for presence.

## How it was proved

Version 1, test lane, caller user 51870:

- `6ae5b3302d67f044dbfaa0cb` archive on `playbook-v8i29n` (owned by another user) → owner refusal, nothing written.
- `6ae5b3c66c50a7193c51474a`, `6ae5b3cc3687116aeda8d19a`, `6ae5b3d12d67f044dbfabb3d`, `6ae5b3d2bd879d1920198b87` archive on the caller's own test playbooks → each read back archived.

Version 0, seven runs, all completed:

- `6ae1834df0959a6e5a712dec` blank payload → `"playbook_key is required"`, `action_taken: "none"`.
- `6ae18353e88be842a1047d16` bad action → `"action must be one of archive, delete, unarchive"`.
- `6ae18358c683b83e4392cc3d` unknown key → `"No playbook found with key TEST-does-not-exist"`.
- `6ae1835ff0959a6e5a71380f` archive → `TEST-arch-1` read back `status archived`, `open_contracts 0`, `version` untouched.
- `6ae18375dd4a2e2af451a508` unarchive → back to `draft`, since it was never published.
- `6ae1839d3a8c095f25c024c1` delete (deployed lane) → playbook, both clause rows and the version row all read back gone.
- `6ae183cfee6a624e0ed1e12a` delete on `TEST-arch-2`, which has one contract at `progress` → `downgraded_to: "archive"`, `open_contracts: 1`, and `version 1 / published_version 1` untouched.

## Not yet proved

- Run `6ae1839d3a8c095f25c024c1`'s record could not be read: `inspect_workflow_run` and `list_workflow_runs` cannot see deployed runs on this tenant. It is verified by effect — the rows are gone, and only that run can have removed them.
- The downgrade path ran on the saved draft lane, which is bit-for-bit the deployed version.
