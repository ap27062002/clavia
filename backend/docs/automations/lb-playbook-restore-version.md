---
nebula: 3
slug: "lb-playbook-restore-version"
name: "LB | playbook.restore_version"
summary: "Callable automation that lets a playbook's owner restore its clauses in place from a saved version snapshot, keeping clauses a contract review cites, without republishing."
entities: [{"kind":"automation","name":"LB | playbook.restore_version"},{"kind":"object","name":"LB Playbook"},{"kind":"object","name":"LB Playbook Clause"},{"kind":"object","name":"LB Playbook Version"},{"kind":"object","name":"LB Contract Review Clause"}]
planIds: []
updatedAt: "2026-10-31T12:00:00.000Z"
---
Automation id `6ae185a8dd4a2e2af451e16b`, saved version 1, deployed (deployedVersion 2) on 2026-10-31. Wave 1 of the Clavia build scope: the playbook automations.

## What it does

From the Versions list, the playbook's owner restores an earlier version of a playbook. The clause rows go back to what that version held. Restored work is unpublished: the playbook's `version` and `published_version` do not move, so nothing a contract was graded against changes until someone publishes again.

## Contract

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `playbook_key` | string | required |
| in | `number` | integer | required; the version to restore from |
| out | `success` | boolean | |
| out | `message` | string | |
| out | `playbook_key` | string | |
| out | `restored_from_version` | integer | |
| out | `clauses_updated` | integer | |
| out | `clauses_created` | integer | |
| out | `clauses_deleted` | integer | |
| out | `kept_cited` | array | clause keys kept because a review cites them |

## Business rules

- Owner only (since version 1, 2026-10-31): the playbook's `ownerUserId` must equal the run's user. Anyone else gets "Only the owner of this playbook can restore one of its versions. Nothing was written."
- Clause rows are upserted by `clause_key` (`<playbook_key>-<id>`): those in the snapshot are updated, missing ones are created, with section, both order fields and every wording field.
- Clause rows of the playbook that the snapshot does not hold are deleted — except any clause referenced by `OBJ_lb_contract_review_clause.playbook_clause`. Those are kept and returned in `kept_cited`, and the message says so.
- `version` and `published_version` are never written. When `published_version` is empty the playbook goes to `status = draft`. `updated_at` is stamped.
- Older snapshots that predate `section_order` / `clause_order` are supported: order is derived from array position and section grouping.
- Writes typed fields only; `app_json` is never written.
- Guard rail: more than 500 clauses is refused with a message rather than a partial write.

## How it was proved

Version 1, test lane, caller user 51870:

- Run `6ae5b3156c50a7193c512fe5` on `playbook-v8i29n` (owned by another user) → owner refusal, nothing written.
- Run `6ae5b31a6db84f2d75f958bc` on the caller's test copy `playbook-v8i29n-copy`, from version 1 → 2 clauses updated. The copy was archived afterwards.

Version 0:

- Run `6ae186bb3a8c095f25c05eab` restored from an order-less legacy snapshot: 7 updated, 1 deleted, `kept_cited: []`; derived orders came out 1/1, 1/2, 2/3, 2/4, 3/5, 4/6, 4/7 and a changed title reverted. `version: 2, published_version: 2` were unchanged.
- Run `6ae186e00b29da15b96ff1d5` restored version 1: 7 updated, 1 created; the deleted clause `TEST-pbk-1-return` came back as a fresh row with its original wording.

## Known gaps

- A restore writes no history row, so nothing records who restored (the `by_member_key` input was removed in version 1). Logging a restore elsewhere is still undecided.
- `fallback_2` and `fallback_3` are written as `""` where the source snapshot omits them, which is how stale wording gets cleared. Rows therefore differ cosmetically from seeded rows, which omit the key entirely. Reads are unaffected.
