---
id: book.answer-label-delete
kind: generated
title: What happens when someone does this: Delete a label
status: generated
---

# What happens when: Delete a label

Action `label.delete`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-labels/label/delete.md](../part-2-labels/label/delete.md).

## In short

- **Who may:** Member (`actor.member`).
- **Started from:** "Delete" on Label settings (each label row).
- **Where the code starts it:** `screen.label-admin.delete`.
- **Its own rules:** 1 (1 today).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** task.l.labels → clear; task.l.labels → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A member chooses Delete on a label in the label settings. The label goes, and every task loses it.

(from [part-2-labels/label/delete.md](../part-2-labels/label/delete.md))

## 2. Rules it follows

#### label.delete.r.untag · Deleting a label takes it off every task
**When** a label is deleted, **the system shall** remove it from the tags of every task that has it, then delete the label.
- Status: today.
- Example label.delete.x.untag: Given tasks T1 and T2 carry the label Urgent. When a member deletes Urgent. Then T1 and T2 have no Urgent tag; read back: the task board, opened again, shows T1 and T2 with no Urgent tag, and the label list no longer shows Urgent.

## 3. What happens to linked things

### Links this action changes

- **task.l.labels** (task → label): **clear**. Every task that held the label loses it.
  - Rule [label.delete.r.untag](../part-2-labels/label/delete.md) · Deleting a label takes it off every task (its words are above).

### Things that point at this label, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **task.l.labels** (task stores it at `tags[].label_id`): **clear**. Home: [task.l.labels](../part-1-work/task/00-about.md).
  - Rule [label.delete.r.untag](../part-2-labels/label/delete.md) · Deleting a label takes it off every task (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [label.history.log](../part-2-labels/label/00-about.md): one log row. Copies: label.f.name. Name readable after the target is deleted: yes: the row keeps the name it copied. Kept for: no limit.

## 7. Other cases

- **confirm-first**: n/a, Delete asks nothing first; it deletes at once (label.delete.t.no-warning).
- **copy**: n/a, labels cannot be copied.
- **deleted-link**: n/a, a task deleted before the label has no tag left to remove.
- **empty-input**: n/a, Delete takes no input; it acts on the label it sits on.
- **outside**: n/a, nothing leaves the app.
- **read-cap**: n/a, the delete clears the tag with one update by label id; no read returns rows.
- **same-time**: n/a, the tag removal and the delete run in one call.
- **server-check**: [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).
- **time**: n/a, the delete takes effect at once.
- **who-may**: [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).

## 8. Where the screen says something else

- screen.label-admin.delete shows: Delete. What really happens: the label also leaves every task, with no warning (rule [label.delete.r.untag](../part-2-labels/label/delete.md)).

## 9. Rules on other pages that decide part of this

- [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).

## 10. Open questions on the way

None.


See also: [the label page](../part-2-labels/label/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
