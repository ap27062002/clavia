---
nebula: 3
slug: "lb-767-unique-live-names-publish-from-archived"
name: "Unique live playbook names and no publish from archived (LB-767)"
summary: "playbook.edit refuses renaming to another live playbook's name; playbook.publish refuses an archived playbook."
entities: [{"kind":"automation","name":"LB | playbook.edit"},{"kind":"automation","name":"LB | playbook.publish"}]
planIds: []
updatedAt: "2026-11-14T14:34:40.287Z"
---
# Live playbook names are unique; archived playbooks can't be published (LB-767)

Atlas LB-767. Book rules: `obj-lb-playbook.r.live-names-are-unique`, `obj-lb-playbook.r.publish-from-archived`. QA, 2026-11-14.

## What it does
- **`LB | playbook.edit` (6ae9162c9be7ac5b0797fb4b), v9, deployed.** A `rename` is refused when another **live** playbook (different `playbook_key`) already has the same name. The comparison is the one publish uses: trimmed, case-insensitive. Refusal: "Another published playbook is already called \"<name>\". Choose a different name. Nothing was written." Nothing is written. Every other op, the LB-637 owner/chat-role check and the contract are unchanged.
- **`LB | playbook.publish` (6ae185a10b29da15b96fce87), v10, deployed.** A playbook whose status is `archived` is refused before any write: "This playbook is archived. Restore it to a draft first, then publish. Nothing was written." No version row is made and the status is not changed. v10 also ships the live-name uniqueness check that sat undeployed in v9 (not LB-762 work).

## Proof
- Rename to a live name, before → after: allowed on v7 (run 6af870157740815173e65815); refused on the v9 draft (6af870467740815173e6678f) and on deployed v9 (6af870867740815173e68533). A normal rename still works (6af870537740815173e66ad9, deployed 6af870877740815173e6872f).
- Publish an archived playbook, before → after: went live on v8 (6af870277740815173e65e11); refused on the v10 draft (6af8704d7740815173e66981) and on deployed v10 (6af870876201ab116dd6dced), with no new version row. A normal draft publish still works (6af870577740815173e66bb8, deployed 6af870876201ab116dd6dd36).
- Test playbooks lb-767-test-a..e and their clause and version rows were deleted afterwards (playbook.archive keeps a published playbook, so the rows were deleted directly, with Sujal's OK).

## Notes
- Speed: the new name check reads OBJ_lb_playbook by status. There is no (status, playbook_key) index (61 rows); it was skipped for now at Sujal's choice.
- LB-764 (`LB | playbook.on_clause_change` stopping on an error when the playbook is gone) was closed as not reproducible. On QA a clause delete for a gone playbook ends without error, because the stamp update just returns `result:false` (runs 6af86e28f7c38869cd1cd670/671/672, 6af86ee46201ab116dd65dc3). No change was made; that automation is standard:true on QA.
