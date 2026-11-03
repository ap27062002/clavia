---
id: chg.2026-11-03.obj-lb-playbook-create-on-the-server
kind: change
title: Only the Legal team may create a playbook, checked on the server
slice: slice.obj-lb-playbook-create
status: open
skill_version: git:none files:e3b0c442
---

# Only the Legal team may create a playbook, checked on the server

## 1. Why
Gap missing-action:obj-lb-playbook.create (ticket LB-300). The PM decided only the Legal team creates a
playbook, and every playbook write goes through an automation that checks the person. Today the
browser writes the row itself and nothing checks a role. The target text is kept; the code must follow it.

Reuse: open PR #258 (branch fix/playbooks-list-menu-and-roles, unmerged) already has the screen half.
`mayCreatePlaybook(me)` in its `app/src/data/playbookAccess.ts` is `isOnLegalTeam(me)`, and
`PlaybooksListScreen.tsx` draws New Playbook and mounts `NewPlaybookDialog` only when it is true
(`{mayCreate && <NewPlaybookDialog ...`). It can be reused as is for
obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook, once it is merged or rebased onto
main. Its own comment says "the server does not check it yet", so it does not cover the server half.
One thing to match: it tests the Legal **team**, and the server test must be the same one (o.01).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.create | changed | part-2-playbooks/obj-lb-playbook/create.md | target text kept; the code must follow it: a new automation makes the draft and its clause, and the browser calls it instead of the store create. Which server test is "a Legal role" is decided in decide-cases (o.01); closing the generic create for OBJ_lb_playbook is decided in decide-cases (o.02); why: missing-action:obj-lb-playbook.create, t.01, t.02, t.07, d.03 |
| obj-lb-playbook.create.r.only-the-legal-team-creates | changed | part-2-playbooks/obj-lb-playbook/create.md | target text kept; the code must follow it: the automation refuses a caller who fails the Legal test and writes nothing; why: missing-action:obj-lb-playbook.create, t.08, d.02 |
| obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | changed | part-2-playbooks/obj-lb-playbook/create.md | target text kept; the code must follow it: the server writes what the browser writes today; why: missing-action:obj-lb-playbook.create, t.03 |
| obj-lb-playbook.create.r.a-second-press-does-nothing | changed | part-2-playbooks/obj-lb-playbook/create.md | target text kept; the code must follow it: the browser guard stays in front of the automation call; why: missing-action:obj-lb-playbook.create, t.04 |
| obj-lb-playbook.create.r.a-create-that-stops-half-way | changed | part-2-playbooks/obj-lb-playbook/create.md | target text kept; the code must follow it: when the clause write fails in the automation, the draft stays with no clause and the screen says so; why: missing-action:obj-lb-playbook.create, t.05 |
| obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook | changed | part-2-playbooks/obj-lb-playbook/create.md | target text kept; the code must follow it: reuse PR #258's mayCreatePlaybook gate; why: missing-action:obj-lb-playbook.create, t.06, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.obj-lb-playbook-create-on-the-server
why: only the Legal team may create a playbook, and the server must check it
decisions: []
added: []
changed: [obj-lb-playbook.create, obj-lb-playbook.create.r.only-the-legal-team-creates, obj-lb-playbook.create.r.build-manually-makes-a-blank-draft, obj-lb-playbook.create.r.a-second-press-does-nothing, obj-lb-playbook.create.r.a-create-that-stops-half-way, obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook]
removed: []
```

### part-2-playbooks/obj-lb-playbook/create.md, 2. Rules

#### obj-lb-playbook.create.r.build-manually-makes-a-blank-draft · Build manually makes a blank draft with one empty clause under General
**When** a person on the Legal team chooses Build manually, **the system shall** make a draft at version 1 with a new key `playbook-` and six letters, no name and no description, and one empty clause in the section General, and open it with the cursor in its title.

#### obj-lb-playbook.create.r.only-the-legal-team-creates · Only someone on the Legal team may create a playbook
**If** the person who asks to create a playbook holds no Legal role (Admin, Senior or Junior), **then the system shall** refuse and write nothing; a Non-Legal person may only view the playbooks shared with them.

#### obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook · A Non-Legal person is not offered New Playbook
**While** the signed-in person holds no Legal role, **the system shall** not show New Playbook, nor its Build with AI and Build manually ways, on the Playbooks list; a direct call is still refused (obj-lb-playbook.create.r.only-the-legal-team-creates).

#### obj-lb-playbook.create.r.a-second-press-does-nothing · A second press while a create runs makes nothing more
**If** the person presses Build manually again while a create still runs, **then the system shall** make nothing more.

#### obj-lb-playbook.create.r.a-create-that-stops-half-way · A create that stops after the playbook row leaves the draft with no clause
**If** the playbook row is made and the clause is not, **then the system shall** leave the draft with no clause, say "This playbook could not be created.", and let its sheet offer Add Clause.

The action page obj-lb-playbook.create keeps its text. Only `ours:` moves from `no-code-yet` when the
automation is built (write-back, S9). Which server test counts as "a Legal role" is decided in
decide-cases (o.01), and whether the generic store create is closed for OBJ_lb_playbook (o.02).
