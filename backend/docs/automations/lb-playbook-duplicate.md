---
nebula: 3
slug: "lb-playbook-duplicate"
name: "LB | playbook.duplicate"
summary: "Callable automation that copies a playbook and its clauses into a new draft at version 1, from the live rows or from a saved version snapshot."
entities: [{"kind":"automation","name":"LB | playbook.duplicate"},{"kind":"object","name":"LB Playbook"},{"kind":"object","name":"LB Playbook Clause"},{"kind":"object","name":"LB Playbook Version"},{"kind":"object","name":"LB Member"}]
planIds: []
updatedAt: "2026-10-28T05:40:27.950Z"
---
Automation id `6ae185aef0959a6e5a716110`, deployed. Wave 1 of the Clavia build scope: the playbook automations.

## What it does

Backs two screens: Duplicate on a playbook row, and New playbook from a template. It copies a playbook and its clauses into a new draft owned by the caller, and writes that draft's version 1 snapshot so the version history starts immediately.

## Contract

| Direction | Field | Type | Notes |
|---|---|---|---|
| in | `source_playbook_key` | string | required |
| in | `name` | string | optional; default `<source name> (Copy)` |
| in | `new_playbook_key` | string | optional; else a slug of `name`, else `<source>-copy` |
| in | `owner_member_key` | string | optional; defaults to the source's owner |
| in | `from_version` | integer | optional; copy that version's snapshot instead of the live clause rows |
| out | `success` | boolean | |
| out | `message` | string | |
| out | `playbook_key` | string | the new key |
| out | `name` | string | |
| out | `clauses_copied` | integer | |

## Business rules

- The new key is made unique by appending `-2`, `-3` and so on.
- The new playbook is `status = draft`, `version = 1`, no `published_version`, `applies_to` copied from the source, `updated_at = now`. `source_eb_playbook_id` and `source_eb_artifact_id` are deliberately not copied: the copy is not the imported Enterprise Brain record.
- Clauses are copied under `<new key>-<same clause id>`, keeping section, both order fields and every wording field.
- A version 1 snapshot row is written, named for example `Copied from <source name>`.
- Writes typed fields only; `app_json` is never written.
- Guard rail: more than 500 clauses is refused with a message rather than a partial write.

## How it was proved

- Run `6ae185bc0b29da15b96fcf13` copied `nda` into `TEST-pbk-1`: 8 clauses, read back as draft / version 1 / owner `grace-coleman` / `applies_to ["nda"]`, with no `source_eb_*`, and version row `TEST-pbk-1-v1` named for the source.
- Run `6ae186fc0b29da15b96ff373` copied from version 1 into `TEST-pbk-2` with an owner override: 8 clauses, `by_label: "Matt Rivera"` on the new version row.
- The stored snapshot of `TEST-pbk-2-v1` confirmed the agreed shape verbatim: clause `id` without the key prefix, both order fields carried, clauses in order, empty fields omitted.

## Known gaps

- `fallback_2` / `fallback_3` land as `""` where the source row omits them; seeded rows omit the key. Cosmetic only.
