---
id: chg.2026-11-30.lb-1233-two-copies-at-once
kind: change
title: Two copies with one name at once each get a key of their own
slice: slice.lb-1233-two-copies-at-once
status: open
---

# Two copies with one name at once each get a key of their own

## 1. Why
LB-1233: two copies of one playbook made at the same moment picked the same key, and the second
create failed, so the second copy was lost. The fix is in `LB | playbook.duplicate` on QA only
(version 29): a create that fails reads the keys again and takes the next free one, once, else it
answers in its own words with nothing written. The key reads now take only the keys that start with
the copy's key, so QA's 500+ playbooks no longer refuse every copy. The app is not changed. The book
rule is kept as written; its page now says what the code does.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once | n/a | part-2-playbooks/obj-lb-playbook/lb-playbook-duplicate.md | kept as written; the code now follows it; a source quote from version 29 added; why: rule-differs:obj-lb-playbook.lb-playbook-duplicate.r.two-copies-at-once.lb-1233, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1233-two-copies-at-once
why: two copies with one name made at once picked the same key and the second was lost; the automation now retries once under the next free key, and the book is kept
decisions: []
added: []
changed: []
removed: []
```
