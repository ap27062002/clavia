---
id: chg.2026-11-28.lb-1236-a-save-after-a-delete-says-so
kind: change
title: A save after a delete says so in the book's words
slice: slice.lb-1236-a-save-after-a-delete-says-so
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# A save after a delete says so in the book's words

## 1. Why
LB-1236, LB-1272 and LB-1270 (automated QA run, 2026-11-28): a save from a sheet still open on a
playbook removed in another tab, or on a clause removed in another tab, is refused and nothing is
written, as the book says, but the banner shows the automation's own sentence with its inside key
("Refused: No playbook found with key playbook-47w46j. Nothing was written.") and asks for a retry
that can never land (t.03, t.04, t.06, d.01, d.02). The book is right
(obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused: "say the
playbook was deleted"; obj-lb-playbook-clause.edit.t.save-failed). This is a code error: the book
text is kept, and the code follows it. Only the words on screen change; the refusal itself is decided
(dec.2026-10-27.pm-is-the-reference) and already built (t.01, t.02, t.05).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | the book text is kept; the code follows it: the banner says "This playbook was deleted, so this change could not be saved. Nothing was written." with no inside key and no retry line; why: t.03, t.04, d.01 |
| obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete | changed | part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md | the book text is kept; the code follows it: the second tab says the playbook was deleted; why: d.01, t.04 |
| obj-lb-playbook-clause.edit.t.save-failed | changed | part-2-playbooks/obj-lb-playbook-clause/edit.md | the book text is kept; the code follows it: a save to a clause removed in another tab shows these words, with no inside key; why: t.06, d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1236-a-save-after-a-delete-says-so
why: a refused save showed the automation's sentence with its inside key; the book text is kept, and the sheet shows the book's words
decisions: []
added: []
changed: [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused, obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete, obj-lb-playbook-clause.edit.t.save-failed]
removed: []
```

### part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md, 2. Rules

#### obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused · A save from a screen still open on a really deleted playbook is refused
**If** an editor's sheet, or the owner's second tab, saves typing after the playbook was really deleted, **then the system shall** refuse the save, write no clause row and no playbook row, keep the typing on that screen, and say the playbook was deleted.

### part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md, 3. Examples

```example
id: obj-lb-playbook.lb-playbook-archive-delete.x.a-second-tab-types-after-the-delete
rules: [obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused]
case: changed-while-open
states: [obj-lb-playbook.s.draft]
given:
  - Ana has the never-used draft "Old NDA" open in two tabs
when: Ana deletes it in the first tab, and 10 seconds later types a new clause in the second tab
then:
  - the save is refused, the typing stays on the second tab, and it says the playbook was deleted
  - read back: no clause row names "Old NDA", and the Playbooks list has no "Old NDA"
proof: none
```

### part-2-playbooks/obj-lb-playbook-clause/edit.md, 7. Screen text that must match

| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook-clause.edit.t.save-failed | screen.playbook-view.starting-position | This change could not be saved. Your changes are still on screen — edit again to retry. | the words stay on screen only; the next edit tries the save again | obj-lb-playbook-clause.r.typing-saves-after-700-ms | yes |
