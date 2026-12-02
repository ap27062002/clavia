---
id: chg.2026-11-28.lb-1354-back-lists-the-new-draft
kind: change
title: Going back after Build manually lists the new draft
slice: slice.lb-1354-back-lists-the-new-draft
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# Going back after Build manually lists the new draft

## 1. Why
LB-1354 (automated QA run, 2026-11-28): after Build manually, going back to the Playbooks list shows
the old list until a reload. The book is right (obj-lb-playbook.create.x.ana-builds-by-hand: the
list, read again, shows "Untitled playbook" under Yours as a Draft with 1 clause). The code makes the
draft but refreshes no cached playbook read (t.02, t.03, d.01). This is a code error: the book text is
kept, and the code follows it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | changed | part-2-playbooks/obj-lb-playbook/create.md | the book text is kept; the code follows it: after the draft is made, the cached playbook and clause reads are refreshed, so the list shows it; why: t.01, t.02, d.01 |
| obj-lb-playbook.create.x.ana-builds-by-hand | changed | part-2-playbooks/obj-lb-playbook/create.md | the book text is kept; the code follows it: the read back holds on going back with no reload; why: d.01, t.02, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1354-back-lists-the-new-draft
why: after Build manually the Playbooks list kept its cached rows until a reload; the book text is kept, and the code refreshes the playbook and clause reads after the create
decisions: []
added: []
changed: [obj-lb-playbook.create.r.build-manually-makes-a-blank-draft, obj-lb-playbook.create.x.ana-builds-by-hand]
removed: []
```

### part-2-playbooks/obj-lb-playbook/create.md, 2. Rules

#### obj-lb-playbook.create.r.build-manually-makes-a-blank-draft · Build manually makes a blank draft with one empty clause under General
**When** a person on the Legal side chooses Build manually, **the system shall** make a draft at version 1 with a new key `playbook-` and six letters, no name and no description, and one empty clause in the section General, and open it with the cursor in its title.

### part-2-playbooks/obj-lb-playbook/create.md, 3. Examples

```example
id: obj-lb-playbook.create.x.ana-builds-by-hand
rules: [obj-lb-playbook.create.r.build-manually-makes-a-blank-draft]
case: create
states: [obj-lb-playbook.s.draft]
given:
  - Ana is a Legal Senior
when: Ana presses New Playbook and chooses Build manually
then:
  - a draft owned by Ana exists, at version 1, with one empty clause under General
  - it opens with the cursor in its title, which reads "Untitled playbook"
  - read back: the Playbooks list, read again, shows "Untitled playbook" under Yours as a Draft with 1 clause
proof: none
```
