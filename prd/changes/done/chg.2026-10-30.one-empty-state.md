---
id: chg.2026-10-30.one-empty-state
kind: change
title: Intake and Playbooks say "nothing here" one way, and say it everywhere
status: open
---

# Intake and Playbooks say "nothing here" one way, and say it everywhere

## 1. Why

LB-185 asked for an empty state on a playbook with no clauses. Looking for every other place
an Intake or Playbooks screen can be empty found the same miss more than once: each screen
drew its own grey sentence in its own class, and some drew nothing at all. A playbook with no
clauses showed a bare "Clauses" heading in its index, an index search that matched nothing
went blank, and an Overview tab with no documents and no activity simply stopped. A filtered
Intake list that matched nothing said "Everything the business asked for is done", which
reported the filter as the state of the work.

There is now one empty state (`shared/EmptyState`), drawn the way the reference's comments
pane draws its own: a soft round tile with a line glyph, a short title, one sentence and the
action that fills the space. A failed read uses the same shape with its own mark, so a failure
never reads as "none". The sentences the book quotes are kept word for word; quotes whose
lines moved are re-pointed.

No rule, decision or stored data changed. Screens only.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| n/a | changed | screens/part-4-requests.md | quote line numbers re-pointed; no row's meaning changed |

## 3. New and changed rows in full

No row is added, changed in meaning or removed; the quotes re-pointed say the same words.

```change
id: chg.2026-10-30.one-empty-state
why: LB-185 and every other empty Intake or Playbooks screen share one empty state; quotes re-pointed
decisions: []
added: []
changed: []
removed: []
```
