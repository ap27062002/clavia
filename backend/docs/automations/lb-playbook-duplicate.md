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

## LB-1233: two copies at once (QA version 29, deployed 2026-11-30)

Book rule `obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once`. Built on the live QA
version 26 (same code as deployed definition 25). Version 28 (deployment 15) was followed the same day by
version 29 (deployment 16) after review: only a create whose key the re-read shows taken is retried.
The standard flag was cleared first with helper `6afb30065d7fcf776683ccb1` (action clear), as for
the earlier QA edits.

- The create of the playbook row (`n_jp0zf`) is in a try. When it fails (two runs picked the same
  key: the platform's duplicate key error 11000), the run reads the keys again, counts the lost key
  as taken, picks the next free key (`-2`, `-3` …), rewrites the planned clause keys and the version
  key to it, and creates the playbook, its clauses and its version 1 row under it, once.
- If the re-read does not show the planned key taken (the create failed for another reason), the
  run writes nothing and answers "Refused: the copy could not be saved. Nothing was written. Try
  again." If no free key is left, or the second create fails too, it writes nothing and answers
  `success: false` with a message that starts "Refused: another copy took …".
- Both key reads now take only the keys that start with the copy's key (`key_base`, worked out by
  the input check the same way the plan does). Before, the read took every playbook, and QA has more
  than 500, so every copy on QA was refused with "There are more than 500 playbooks …".

Proved on QA, test lane, on a temporary copy of the same code with the Legal check forced on
(`6b0dacc6c7327230106769bf`, "QA test only - LB-1233 duplicate race harness", never deployed,
because the bridge user is not on the Legal side), source `qa-lbc-a-85928` version 1:

- Run `6b0dad49c7327230106c4935`: one copy → `qa-test-only-lb-1233-single`, 1 clause, version 1.
- Runs `6b0dad53c7327230106c99e1` and `6b0dad53c7327230106c99f6` started together with the same
  name: the first made `qa-test-only-lb-1233-race`; the second's create failed (error 11000), it
  read again and made `qa-test-only-lb-1233-race-2`. Both answered `success: true`.
- Run `6b0dad82c7327230106e65cb`: one more copy with the same name → `qa-test-only-lb-1233-race-3`.
- Read back: each of the four copies has its own clause row (`<key>-c1`) and version row
  (`<key>-v1`).
- After the review fix (harness v3 = version 29 code): runs `6b0db022c732723010899ff9` and
  `6b0db022c732723010899f6a` together → `qa-test-only-lb-1233-race-b` and `-race-b-2`; runs
  `6b0db02dc7327230108a1b09`, `6b0db030c7327230108a2ca2` with the caller's key
  `qa-test-only-lb-1233-(odd).key+` → that key, then `…+-2` (the starts-with read takes
  brackets, dots and plus signs as plain letters).
- The real automation's versions 28 and 29, test lane, as the bridge user: runs
  `6b0dad9ac7327230106f7f9a` and `6b0db042c7327230108af069` still refuse a non-Legal caller with
  nothing written.
