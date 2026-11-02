# gap-confirmer-playbooks-seeded

List: prd-work/gaps/todo/unplaced.json (27 seeded rows from prd-work/findings.md, "2026-11-02 Playbooks scope").
Rows: prd-work/gaps/done/unplaced.json. 23 confirmed, 4 dropped, 2 added. Every row is placed in part-2-playbooks.

Code read: the archive automation is saved only as version 1 (`6ae182ccf0959a6e5a711f6f_1.json`; its own
deploy notes say deployed version 2). Publish, import, duplicate and restore were read from the `live` alias
(prd-work/spec/live-2026-11-02), as the book quotes them.

## Overlaps with the other confirmers' lists

- seed:obj-lb-playbook-an-archived-playbook is kept, though rule-differs:obj-lb-playbook-version.lb-playbook-publish.t.archived
  cites the same rule (obj-lb-playbook.r.publish-from-archived). That row is about the screen word "Publish" on an archived
  playbook, which PR #241 already hid. If its confirmer drops it as fixed, the automation half lives on here. If both end up
  confirmed, merge them.
- seed:obj-lb-playbook-publish-writes-no is kept for the history row only. Its second half (a clause with no Starting
  Position is published) is the same gap as rule-differs:obj-lb-playbook-version.lb-playbook-publish.t.finish-clauses.
- seed:obj-lb-playbook-the-list-row is kept for the whole row menu. rule-differs:obj-lb-playbook.lb-playbook-archive-delete.t.list-item
  and rule-differs:obj-lb-playbook.lb-playbook-duplicate.t.list-item cover only the Delete and Duplicate items; this row
  also covers View, Edit with Chat, Rename and Share, and the missing Copy Link and Download. Merge them when sliced.
- seed:obj-lb-playbook-today-s-share overlaps the Share item of the row menu row above.
- Dropped as same: seed:obj-lb-playbook-create-rename-description (the missing-action rows of the no-code-yet write pages),
  seed:obj-lb-playbook-the-delete-question (rule-differs:obj-lb-playbook.lb-playbook-archive-delete.t.confirm).

## Book work (the book is not wrong about the code, but has no decided target)

- obj-lb-playbook.r.the-list-figures and obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time are `today` rules.
  Each says in its own note that the silent cut is a gap, but no `decided` rule says what the screen must show past
  200 playbooks, 300 clause rows (list count and sheet) or 100 versions. Both rows are kept, because a short count shown
  as true is clearly wrong. A PM question is owed: what the list, the sheet and the version menu show when a read is cut.
- screen.artifact-blocked.back: the screens page writes the label as "Back to artifacts" (today), and only its note says
  the request asked for "Back to playbooks". No decided row holds the target words.
- Seed rows 3 and 4 (no history row for delete and publish) also hit f.playbook-history-has-no-store: four history kinds
  are decided and no object holds them. The developers must pick the store first; that is a stored-shape door.
- seed:obj-lb-playbook-obj-lb-contract (the review clause foreign key) is marked `normal`, because the code today loses
  nothing. Its fix is a stored-shape change, which is a one-way door for a person to decide. It blocks
  seed:obj-lb-playbook-restore-v2-keeps and the cited-clause part of obj-lb-playbook-clause.remove.
- The import (and restore v2) delete clause rows by `delete_record_by_id` with the clause key, and update the playbook
  with `recordId: <playbook_key>`. That works only where the record id equals the key. Same doubt as
  f.playbook-publish-sets-live-by-key; not added as a row here.
- seed:obj-lb-playbook-a-second-tab: the screen may re-read the row when the tab gets focus (TanStack Query's default),
  which hides the gap most times. The code still writes the whole row from the last read, so the row is kept.

## Added rows

- access:obj-lb-playbook.lb-playbook-restore-version.r.owners-and-editors-restore (split from seed:obj-lb-playbook-import-archive-and,
  which is placed on the import; archive owner-only matches its decided rule, so it is no gap).
- access:obj-lb-playbook.lb-playbook-duplicate.r.only-legal-may-copy: duplicate v2 checks no Legal role.

## Gaps of other parts

- conv.deleted-link.r.a-gone-person-reads-deleted-user is a whole-app rule. "Unknown user" comes from fe:data/users.ts,
  so the same gap is on every part that shows a person (parts 1, 4 and the rest), as findings.md already says.

## Ids not placed

None.
