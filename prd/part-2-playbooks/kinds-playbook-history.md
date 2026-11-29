---
id: kind.playbook-history
kind: kinds
title: Playbook history rows
of: the kind of a playbook history row, stored in OBJ_lb_playbook_history
closed: yes
status: draft
---

# Playbook history rows

## 1. What the list is
The PM decided four playbook events write one history row each, with ids only and no name or email.
Each row holds who acted, as a platform user id, the playbook's key, the time, and what the kind
needs besides (a version number, the old and new owner). The PM left the store to
the developers (pm:answers.md "which store carries that is the data layer's part to play"), and on
2026-11-30 engineering put the rows in their own object, OBJ_lb_playbook_history
(dec.2026-11-30.playbook-history-rows-live-in-their-own-object). It holds `kind`, `user_id` (the
platform user id, never a name or email), `playbook_key` (plain text, not a link, so a row outlives a
deleted playbook), `version` (empty for a delete) and `time`
(be:entities/ENTITY_TYPE/OBJ_lb_playbook_history_0.json "Ids only: no name or email."). This replaces the finding
f.playbook-history-has-no-store. Rows are kept for ever (obj-lb-playbook.history.playbook-events).
No other playbook action writes a row of this list. Three kinds are written today (published,
deleted, restored); owner-changed waits for obj-lb-playbook.change-owner to be built.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.playbook-history.published | `published` | Published | built | n/a: a history row calls nothing; obj-lb-playbook-version.lb-playbook-publish writes it | the person, the playbook and the version number, as ids | no | n/a: a history row is not a trigger | pm:answers.md "each publish writes one history row with the person's id, the version and the time" · be:entities/WORKFLOW_DEFINITION/6ae185a10b29da15b96fce87_33.json "Write one published history row of ids (LB-1361)" |
| kind.playbook-history.deleted | `deleted` | Deleted | built | n/a: a history row calls nothing; obj-lb-playbook.lb-playbook-archive-delete writes it on a real delete | the person and the playbook's key, as ids; the playbook itself is gone | no | n/a: a history row is not a trigger | pm:answers.md "writes one history row of who deleted which playbook and when" · be:entities/WORKFLOW_DEFINITION/6ae182ccf0959a6e5a711f6f_29.json "Write one deleted history row of ids (LB-1358)" |
| kind.playbook-history.restored | `restored` | Version restored | built | n/a: a history row calls nothing; obj-lb-playbook.lb-playbook-restore-version writes it | the person, the playbook and the version number, as ids | no | n/a: a history row is not a trigger | pm:answers.md "a history row records who restored which version and when" · be:entities/WORKFLOW_DEFINITION/6ae185a8dd4a2e2af451e16b_31.json "Write one restored history row of ids (LB-1362)" |
| kind.playbook-history.owner-changed | `owner-changed` | Owner changed | planned | n/a: a history row calls nothing; obj-lb-playbook.change-owner writes it | the person who did it, the old owner, the new owner and the playbook, as ids | no | n/a: a history row is not a trigger | pm:answers.md "a history row records it" |

## 3. Open questions
None: the list is closed and decided, and its store is decided (dec.2026-11-30.playbook-history-rows-live-in-their-own-object).
