# gap-confirmer-playbooks-1 notes

List: prd-work/gaps/todo/part-2-playbooks-1.json (60 rows). Done: 23 confirmed, 38 dropped, 1 added.

## Book work (target pages that are out of date or wrong)

- `obj-lb-playbook.lb-playbook-archive-delete.t.confirm`: the shown text is old. Code now says
  "If it was ever published, or a contract uses it, it is archived instead." Update the row and set match to yes.
- `obj-lb-playbook.lb-playbook-archive-delete.t.archived-toast`: fixed by LB-238. With 0 open contracts the
  toast says "it was published, or a contract cites it". Update the row. The note under
  `r.the-screen-says-what-really-happened` still says the toast reads "0 open contracts".
- `obj-lb-playbook.lb-playbook-archive-delete.t.deleted-toast`: marked match no, but the decided rule
  `r.the-delete-waits-out-a-6-second-undo` asks for these exact words. The row and the rule disagree.
- `obj-lb-playbook.lb-playbook-duplicate.t.clone-failed`: marked match no, but rule `r.a-copy-that-fails-says-so`
  (today) gives these words. Either make that rule decided with new words (playbook, the reason) or set match yes.
- 20 `sibling-differs` rows (injection, rollback, shows-at-once on clause rename-section and reorder,
  change-owner, edit-description, import-from-eb, restore-version, rename, save-chat-id, set-audience,
  set-link-name): each page should say how it settles that case, or write n/a with why.
- The inventory has none of these screen controls, but the code has them: screen.confirm-delete-playbook.delete,
  screen.playbook-artifact.archived-banner-restore, screen.playbook-artifact.restore-to-drafts,
  screen.playbook-chat.reply-card, screen.playbook-chat.reply-done, screen.playbook-create-screen.ask,
  screen.playbook-artifact.clone, screen.playbook-details-page.clone. The inventory step misses them.
- The inventory says `stale-code` for import-from-eb (started in PlaybookAgentThread.tsx) and on-clause-change
  (a record trigger). The "nothing starts it" check misses a record trigger and this call path.

## Overlap with unplaced.json seeds (for the join, so one row per gap)

- `seed:obj-lb-playbook-create-rename-description` is the same gap as my 10 `access` rows
  (clause add, edit, remove, rename-section, reorder; playbook create, rename, edit-description,
  set-audience, set-link-name). Mine are split by action and slice.
- `seed:obj-lb-playbook-delete-clause-has` = my added `rule-differs:obj-lb-playbook-clause.remove.r.a-clause-delete-asks-first`.
- `seed:obj-lb-playbook-the-list-row` = `rule-differs:obj-lb-playbook.lb-playbook-archive-delete.t.list-item`
  and `rule-differs:obj-lb-playbook.lb-playbook-duplicate.t.list-item`.
- `seed:obj-lb-playbook-restore-sends-a` = `rule-differs:obj-lb-playbook.lb-playbook-archive-unarchive.t.toast`
  (the automation fix and the toast fix go together).
- `seed:obj-lb-playbook-the-list-s` overlaps `rule-differs:screen.playbooks-list-screen.not-ok-answer` (counts past 300).
- `seed:obj-lb-playbook-the-delete-question`: I dropped t.confirm as fixed; the seed should be dropped too.

## Gaps of other parts or shared code

- `app/src/data/callable.ts` `unwrap` takes an answer with no `success` field as success (on purpose, see its
  comment). Every screen's not-ok-answer "no status" answer is wrong because of it. This is shared code, used
  outside part-2. Someone should decide it once, not per screen.

## Ids I could not place

None.
