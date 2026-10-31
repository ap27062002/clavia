---
nebula: 3
slug: "lb-playbook-duplicate"
name: "LB | playbook.duplicate"
summary: "Callable automation that copies a playbook and its clauses into a new draft at version 1, from the live rows or from a saved version snapshot."
entities: [{"kind":"automation","name":"LB | playbook.duplicate"},{"kind":"object","name":"LB Playbook"},{"kind":"object","name":"LB Playbook Clause"},{"kind":"object","name":"LB Playbook Version"}]
planIds: []
updatedAt: "2026-10-31T12:00:00.000Z"
---
Automation id `6ae185aef0959a6e5a716110`, saved version 1, deployed (deployedVersion 2) on 2026-10-31. Wave 1 of the Clavia build scope: the playbook automations.

## What it does

Backs two screens: Duplicate on a playbook row, and New playbook from a template. It copies a playbook and its clauses into a new draft owned by the caller, and writes that draft's version 1 snapshot so the version history starts immediately.

## Contract

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `source_playbook_key` | string | required |
| in | `name` | string | optional; default `<source name> (Cloned)` |
| in | `new_playbook_key` | string | optional; else a slug of `name`, else `<source>-copy` |
| in | `from_version` | integer | optional; copy that version's snapshot instead of the live clause rows |
| out | `success` | boolean | |
| out | `message` | string | |
| out | `playbook_key` | string | the new key |
| out | `name` | string | |
| out | `clauses_copied` | integer | |

## Business rules

- Anyone may clone (since version 1, 2026-10-31). The playbook's owner (`ownerUserId` equal to the run's user) may copy the live rows or any version. Someone else may copy only the published version: with no `from_version`, or a `from_version` other than `published_version`, the run is refused and nothing is written ("Only the owner of playbook X can copy its draft or an older version. Copy its published version (version N) instead."). A source never published is refused for a non-owner ("…has not been published, and only its owner can copy an unpublished playbook.").
- The copy belongs to the caller: the platform stamps `ownerUserId` as the run's user. No LB Member is read and `owner` is not written; `owner_member_key` is gone. The version row writes no `by`; `by_label` is the constant `"Unknown user"`.
- Default name `<source name> (Cloned)`.
- A source with no clauses is copied too, as an empty draft; the clause bulk-create is skipped.
- The copy clears the link name (`unique_name`), `audience` and `shared_with`: none of them is copied.
- The new key is made unique by appending `-2`, `-3` and so on.
- The new playbook is `status = draft`, `version = 1`, no `published_version`, `applies_to` copied from the source, `updated_at = now`. `source_eb_playbook_id` and `source_eb_artifact_id` are deliberately not copied: the copy is not the imported Enterprise Brain record.
- Clauses are copied under `<new key>-<same clause id>`, keeping section, both order fields and every wording field.
- A version 1 snapshot row is written, named for example `Copied from <source name>`.
- Writes typed fields only; `app_json` is never written.
- Guard rail: more than 500 clauses is refused with a message rather than a partial write.

## How it was proved

Version 1, test lane, caller user 51870, source `playbook-v8i29n` (Parity Test NDA, owned by another user, published at version 3):

- Run `6ae5b2c6662b51356ca64a3d`, non-owner with no `from_version` → refused, nothing written.
- Run `6ae5b2cc659a54485dae1b6d`, non-owner with `from_version 2` → refused, nothing written.
- Run `6ae5b2dc6db84f2d75f9518d`, non-owner with `from_version 3` (the published one) → `playbook-v8i29n-copy` named "Parity Test NDA (Cloned)", 2 clauses, `ownerUserId` 51870, no `owner`, `unique_name`, `audience` or `shared_with`.
- Run `6ae5b3b9bd879d192019894a` on `TEST-empty-playbook-dup` (no clauses, made with record edits for the test) → success, 0 clauses, bulk-create skipped.
- Test copies archived with `LB | playbook.archive`: runs `6ae5b3c66c50a7193c51474a`, `6ae5b3d12d67f044dbfabb3d`, `6ae5b3d2bd879d1920198b87`.

Version 0:

- Run `6ae185bc0b29da15b96fcf13` copied `nda` into `TEST-pbk-1`: 8 clauses, read back as draft / version 1 / owner `grace-coleman` / `applies_to ["nda"]`, with no `source_eb_*`, and version row `TEST-pbk-1-v1` named for the source.
- Run `6ae186fc0b29da15b96ff373` copied from version 1 into `TEST-pbk-2` with an owner override (an input removed in version 1): 8 clauses.
- The stored snapshot of `TEST-pbk-2-v1` confirmed the agreed shape verbatim: clause `id` without the key prefix, both order fields carried, clauses in order, empty fields omitted.

## Known gaps

- `fallback_2` / `fallback_3` land as `""` where the source row omits them; seeded rows omit the key. Cosmetic only.
