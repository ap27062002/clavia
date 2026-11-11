---
id: chg.2026-11-05.mentions-is-a-list-of-people
kind: change
title: A tagged person is stored as an id and a name
slice: slice.legal-activity-mentions
status: done
---

# A tagged person is stored as an id and a name

## 1. Why
Apoorva Ankit answered on LB-325 on 2026-11-05: pm:answers.md "becomes a list of `{userId, name}` and is added to `piiFields`" and "Old rows hold the tag as text. Convert them (recommended)".

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.f.mentions | changed | part-4-requests/legal-activity/00-about.md | a list of `{userId, name}` |
| legal-activity.f.who | changed | part-4-requests/legal-activity/00-about.md | `who.onBehalfOf` is declared as `{userId, name}` |
| legal-activity.conflict.mentions-is-a-list-of-people | changed | part-4-requests/legal-activity/00-about.md | the shape half is met; the personal mark is still open |

## 3. New and changed rows in full

```change
id: chg.2026-11-05.mentions-is-a-list-of-people
why: the PM's LB-325 answers move the store to the decided shape and convert old rows
decisions: [dec.2026-11-05.mentions-is-stored-as-a-list-of-people, dec.2026-11-05.old-mention-rows-are-converted, dec.2026-11-05.who-on-behalf-of-is-declared]
added: []
changed: [legal-activity.f.mentions, legal-activity.f.who, legal-activity.conflict.mentions-is-a-list-of-people]
removed: []
```
