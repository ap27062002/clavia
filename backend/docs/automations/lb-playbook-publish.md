---
nebula: 3
slug: "lb-playbook-publish"
name: "LB | playbook.publish"
summary: "Callable automation that lets a playbook's owner publish it: snapshots its clauses into a new LB Playbook Version and sets the playbook live at that version."
entities: [{"kind":"automation","name":"LB | playbook.publish"},{"kind":"object","name":"LB Playbook"},{"kind":"object","name":"LB Playbook Clause"},{"kind":"object","name":"LB Playbook Version"}]
planIds: []
updatedAt: "2026-10-31T12:00:00.000Z"
---
Automation id `6ae185a10b29da15b96fce87`, saved version 2, deployed (deployedVersion 3) on 2026-10-31. Wave 1 of the Clavia build scope: the playbook automations.

## What it does

The playbook's owner presses Publish. The automation refuses anyone else; for the owner it freezes the playbook's clauses as a numbered version and marks the playbook live at that number. The version row is the text of record a contract review is later graded against.

## Contract

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `playbook_key` | string | required |
| in | `change_note` | string | optional; becomes the version's name, default `Version <n>` |
| out | `success` | boolean | |
| out | `message` | string | |
| out | `playbook_key` | string | |
| out | `version_number` | integer | |
| out | `version_key` | string | `<playbook_key>-v<number>` |
| out | `problems` | array | always empty (kept for the callers' shape) |

Inputs are re-checked inside the automation: a callable's `required` flag is not enforced at call time, and a blank payload reaches the body.

## Business rules

- Owner only (since version 2, 2026-10-31): the playbook's `ownerUserId` must equal the run's user (`RUN.userId`), as the enterprise chat allows. Anyone else gets `success:false`, "Only the owner of this playbook can publish it. Nothing was written." and no row is written.
- No member logic (since version 2): no LB Member is read and `by_member_key` is gone. The version row writes no `by`; `by_label` (a required field) is the constant `"Unknown user"`. The app shows the author from the version row's `ownerUserId`, which the platform stamps as the run's user, and falls back to `by_label`.
- Validation: only that the playbook exists and has at most 500 clauses. Since version 1 (deployed 2026-10-31) clause wording is not checked and a playbook with no clauses publishes too, as the enterprise chat's publish does: an empty field is published as it reads. `problems` is always empty.
- The snapshot holds `{name, description, clauses[]}` with clauses in `section_order`, `clause_order`. Each snapshot clause carries `id` (the `clause_key` with the `<playbook_key>-` prefix stripped), `section`, `section_order`, `clause_order` and its wording fields; empty fields are omitted.
- Version number is the playbook's highest existing number plus one, read immediately before the write. The unique index `playbook_number_unique(playbook, number)` is the backstop; on `E11000` the automation re-reads and retries once.
- On success the playbook moves to `status = live`, `version = n`, `published_version = n`, `updated_at = now`.
- Writes typed fields only; `app_json` is never written. Timestamps are epoch milliseconds.
- Guard rail: more than 500 clauses is refused with a message rather than a partial write.

## How it was proved

Version 2 (owner check, member logic removed), test lane, caller user 51870:

- Run `6ae5b2743687116aeda87c1f` on playbook `saas` (not owned by the caller) returned the owner refusal; no version row was written and the playbook did not change.
- Run `6ae5b2f2bd879d192019424b` on the caller's own test copy `playbook-v8i29n-copy` published version 2; the version row read back with `by_label: "Unknown user"` and no `by`. The snapshot logic is unchanged from version 1.
- The test copy was then archived with `LB | playbook.archive` (run `6ae5b3c66c50a7193c51474a`).

Earlier versions:

- Run `6ae185fb0b29da15b96fdcbc` published `TEST-pbk-1` at version 2; read-back showed `TEST-pbk-1-v2` and the playbook at live / version 2 / published_version 2.
- (Version 0, no longer applies: wording is not checked since version 1.) Run `6ae186473a8c095f25c0596b`, with one clause's `not_acceptable` blanked, returned `success:false` with `problems:[{clause_key:"TEST-pbk-1-use", missing:["not_acceptable"]}]`; the version count stayed at 2 and the playbook's `modifiedTime` did not move.
- Blank-payload run `6ae185c03a8c095f25c0484f` returned `success:false, "playbook_key is required"` and wrote nothing.

## Not yet proved

- The duplicate-number retry arm has never executed: no collision happened in testing. The constraint it guards is real — a hand-made duplicate `number` was refused by `playbook_number_unique`. Two concurrent publishes on one playbook would settle it.
- Every test ran on the test lane against the saved draft, which was then deployed unchanged (`definitionVersion 2`). Deployed-lane run records are not readable on this tenant.
