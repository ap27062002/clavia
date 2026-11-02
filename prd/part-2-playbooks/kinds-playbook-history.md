---
id: kind.playbook-history
kind: kinds
title: Playbook history rows
of: the kind of a playbook history row (where the row is stored is the developers' call)
closed: yes
status: draft
---

# Playbook history rows

## 1. What the list is
The PM decided four playbook events write one history row each, with ids only and no name or email.
Each row holds who acted, as a platform user id, the playbook's key, the time, and what the kind
needs besides (a version number, the old and new owner). No object holds these rows yet, and where
they are stored is the developers' call (f.playbook-history-has-no-store), the way the PM left a store
to the data layer before (pm:answers.md "which store carries that is the data layer's part to play").
Rows are kept for ever (obj-lb-playbook.history.playbook-events). The list is closed: the other
playbook actions write no history row. **Today none of the four is written.**

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.playbook-history.published | `published` | Published | planned | n/a: a history row calls nothing; obj-lb-playbook-version.lb-playbook-publish writes it | the person, the playbook and the version number, as ids | no | n/a: a history row is not a trigger | pm:answers.md "each publish writes one history row with the person's id, the version and the time" |
| kind.playbook-history.deleted | `deleted` | Deleted | planned | n/a: a history row calls nothing; obj-lb-playbook.lb-playbook-archive-delete writes it on a real delete | the person and the playbook's key, as ids; the playbook itself is gone | no | n/a: a history row is not a trigger | pm:answers.md "writes one history row of who deleted which playbook and when" |
| kind.playbook-history.restored | `restored` | Version restored | planned | n/a: a history row calls nothing; obj-lb-playbook.lb-playbook-restore-version writes it | the person, the playbook and the version number, as ids | no | n/a: a history row is not a trigger | pm:answers.md "a history row records who restored which version and when" |
| kind.playbook-history.owner-changed | `owner-changed` | Owner changed | planned | n/a: a history row calls nothing; obj-lb-playbook.change-owner writes it | the person who did it, the old owner, the new owner and the playbook, as ids | no | n/a: a history row is not a trigger | pm:answers.md "a history row records it" |

## 3. Open questions
None: the list is closed and decided. Where it is stored is the developers' call, not a question.
