---
id: label.delete
kind: action
thing: label
verb: delete
title: Delete a label
feature: feat.labels.scope.delete
who_may: [actor.member]
started_from: [screen.label-admin.delete]
touches: [task.l.labels]
writes_fields: []
writes_history: []
edits_kinds: []
reads: [task]
status: draft
old_ids: []
---

# Delete a label

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/label-delete.md](../../answers/label-delete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A member chooses Delete on a label in the label settings. The label goes, and every task loses it.

## 2. Rules

#### label.delete.r.untag · Deleting a label takes it off every task
**When** a label is deleted, **the system shall** remove it from the tags of every task that has it, then delete the label.

```rule
id: label.delete.r.untag
ears: event
uses: [task.l.labels]
cases: [link]
states: []
status: today
decision: none
questions: []
examples: [label.delete.x.untag]
proofs: []
sources:
  - app:server/labels.py "tags.label_id"
  - app:server/labels.py "db.delete("
```

## 3. Examples

```example
id: label.delete.x.untag
rules: [label.delete.r.untag]
case: link
states: []
given:
  - tasks T1 and T2 carry the label Urgent
when: a member deletes Urgent
then:
  - T1 and T2 have no Urgent tag
  - read back: the task board, opened again, shows T1 and T2 with no Urgent tag, and the label list no longer shows Urgent
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| label.delete~task.l.labels | task.l.labels | clear | every task that held the label loses it | label.delete.r.untag | today | see label.delete.r.untag |

## 5. People part way through
None: no person waits on a label.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| label.delete.k.same-time | same-time | n/a: the tag removal and the delete run in one call |
| label.delete.k.copy | copy | n/a: labels cannot be copied |
| label.delete.k.outside | outside | n/a: nothing leaves the app |
| label.delete.k.who-may | who-may | project.r.who-may |
| label.delete.k.time | time | n/a: the delete takes effect at once |
| label.delete.k.empty-input | empty-input | n/a: Delete takes no input; it acts on the label it sits on |
| label.delete.k.deleted-link | deleted-link | n/a: a task deleted before the label has no tag left to remove |
| label.delete.k.read-cap | read-cap | n/a: the delete clears the tag with one update by label id; no read returns rows |
| label.delete.k.server-check | server-check | project.r.who-may |
| label.delete.k.confirm-first | confirm-first | n/a: Delete asks nothing first; it deletes at once (label.delete.t.no-warning) |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| label.delete.t.no-warning | screen.label-admin.delete | Delete | the label also leaves every task, with no warning | label.delete.r.untag | no |

## 8. Open questions
None: nothing is open.
