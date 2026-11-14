# pb-confirmer-1 notes (2026-11-13)

Lists: todo/part-2-playbooks-1.json (17 rows), todo/part-2-playbooks-3.json (17 rows).

## Fixed since 2 Nov (confirmed in gaps.json, dropped now)

- missing-action:obj-lb-playbook-clause.add
- missing-action:obj-lb-playbook-clause.edit
- missing-action:obj-lb-playbook-clause.remove
- missing-action:obj-lb-playbook-clause.rename-section
- missing-action:obj-lb-playbook-clause.reorder

All 5 now go through `LB | playbook.edit` v3: fe:clavia/playbooks/usePlaybookEditor.ts
"const result = await edit(editOpInput(key, op))". The automation refuses a non-owner and an
archived playbook.

## Book work

1. **Marks are out of date.** remove.md, rename-section.md and reorder.md still say `ours: no-code-yet`
   and "the browser does not use it yet". The sheet now uses the edit automation for every clause
   write. add.md and edit.md still cite obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself,
   and feature-playbooks-build `scope.server-checks-the-editor` still says "Today the browser writes
   most rows itself". Fix the marks and the prose.
2. **Inventory ids do not match book ids.** The inventory names the edit ops
   `obj-lb-playbook-clause.lb-playbook-<op>` and gives them no `started_from`, because the sheet
   picks the op at run time. So find.py raised 8 stale-code rows and 5 missing-action rows for
   one action set. The book pages could list these ids in `old_ids`, or the inventory could map them.
   The same goes for restore-version (filed under the clause thing), create and save-chat-id.
3. **Crossing.** archive-delete, import-from-eb and on-clause-change say nothing on "crossing between
   two areas". Add one line to each: a playbook sits in no area, so it does not apply. The clause
   add, edit and remove pages need the same line (their missing-action rows carried it).
4. **List paging.** obj-lb-playbook.r.the-list-says-what-went-wrong prose says "The playbook read does
   not page the rest yet". The code now pages it to 10000 (fe:data/playbooks.ts
   "export const PLAYBOOK_READ_LIMIT = PLAYBOOKS_LIMIT * 50").
5. **Old store is `out` but its rule is decided.** feat.playbooks-archive-and-delete.scope.old-store is
   `out`, yet obj-lb-playbook.r.the-old-chargepoint-store-goes-after-the-move is decided. I gave the
   confirmed row the nearest `in` row, feat.playbooks-publish.scope.server-enforces. A person should
   pick its real home. The fix deletes an object and its rows: a one-way door for whoever builds it.
6. **Fallback cap fix changes stored shape.** Fixing obj-lb-playbook-clause.r.any-number-of-fallbacks
   needs fields past fallback_4 (or a new shape). That is a stored-shape one-way door for a person.
7. obj-lb-playbook.r.who-may-see-a-playbook and obj-lb-playbook-clause.r.covers-and-drafting-are-stored-not-shown
   are `unknown`; dropped as book questions.

## Doubts

- The saved Word add-in agent (ai_agent e_6ad3251c4557fe49f9837b64_70, cached 2026-10-31) may be
  older than what runs. `Clavia | Read playbooks` v9 already has a Word shape (LB-450), so the move
  may be part done on the tenant. The old object is still saved, so the row stays confirmed.
- `Ask Clavia | Get playbook by name` has no saved copy, so only `Clavia | Read playbooks` was read
  for the agent-reads row.

## Other parts

None found.

## Could not place

None.
