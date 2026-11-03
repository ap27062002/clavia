---
slice: slice.obj-lb-playbook-lb-playbook-archive-archive
kind: evidence
run: 2026-11-03, local dev server (branch fix/lb-303-304-307-playbook-menu-follows-backend) against orbit UAT, archive automation v4 live
---

# Evidence: Archive in the title menu

Test data: a new draft made for this run, "QA LB-303 archive" (playbook-j5xtk1), never published,
left archived at the end (owner-only, nothing deleted).

| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| sr.archive-item-owner | /playbooks/playbook-j5xtk1 | the menu holds Archive, above the rule and Delete | menu: Rename, Clone, Archive, Delete | pass | |
| sr.archive-press | /playbooks/playbook-j5xtk1 | “<name>” was archived. | toast “QA LB-303 archive” was archived.; band Archived · read-only. Restore it to edit or publish it.; a fresh tab read the clause with the word typed just before Archive (zebra) | pass | |
| sr.archive-once | /playbooks/playbook-j5xtk1 | Archiving… | menu opened while the call was out: Rename, Clone, Archiving… [disabled], Delete | pass | |
| sr.archive-hidden-archived | /playbooks/playbook-j5xtk1 | no Archive item; Restore is there instead | menu on the archived playbook: Clone, Restore, Delete | pass | |
| sr.archive-hidden-not-owner | /playbooks/qa-wt-manual-nda-cqof3q/details | no Archive item | menu: Clone | pass | |
| sr.archive-refused | /playbooks/playbook-j5xtk1 | is already archived. Nothing was written. | archived in a second tab, then Archive in the stale tab: toast Playbook playbook-j5xtk1 is already archived. Nothing was written.; the tab then read it as archived | pass | |
