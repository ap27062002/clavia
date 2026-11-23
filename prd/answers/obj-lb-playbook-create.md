---
id: book.answer-obj-lb-playbook-create
kind: generated
title: What happens when someone does this: Build a playbook by hand
status: generated
---

# What happens when: Build a playbook by hand

Action `obj-lb-playbook.create`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-2-playbooks/obj-lb-playbook/create.md](../part-2-playbooks/obj-lb-playbook/create.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Build manually, with the line An empty playbook. Add sections and clauses yourself." on New Playbook menu (the menu's second row).
- **Where the code starts it:** `screen.new-playbook-menu.build-manually`.
- **Its own rules:** 5 (4 decided, 1 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

A person on the Legal side presses New Playbook and chooses Build manually. A blank draft is made,
with one empty clause under General, and it opens with the cursor in its title. Build with AI is not
this action: it opens a chat, and the playbook it makes is made by
obj-lb-playbook.lb-playbook-import-from-eb.

Build manually asks `LB | playbook.create` for the draft, which makes the playbook row and its clause
row and refuses a person the automation does not count as Legal (below)
(fe:clavia/playbooks/NewPlaybookDialog.tsx "const created = await create({ playbookKey: newPlaybookKey() })"; obj-lb-playbook.r.every-write-checks-the-editor). The owner is whoever made it
(obj-lb-playbook.r.the-owner-is-who-created-it).

On the server (LB-300), `LB | playbook.create` refuses an anonymous caller, then
anyone who holds none of three role ids written into its code (the old Legal app role and two
workspace Admin roles), and writes nothing
(be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json "Only the Legal team can create a playbook. Nothing was written."). A key the caller gives must
be `playbook-` and 1 to 40 lower-case letters or digits; with no key, the server makes one. A key
already in use is refused (be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json "A playbook with this key already exists. Nothing was written.").
It makes a draft at version 1 with one empty clause under General. The decided gate is the Legal
access side role read from `legalAccess.legalSideRoleIds`, at any level, with no id in the code and
no fallback (dec.2026-11-19.side-and-level-roles-given-by-six-teams). The ids in the code, and the
two workspace Admin roles that let a Non-Legal Admin create, are a gap
(obj-lb-playbook.create.r.only-the-legal-team-creates).

(from [part-2-playbooks/obj-lb-playbook/create.md](../part-2-playbooks/obj-lb-playbook/create.md))

## 2. Rules it follows

#### obj-lb-playbook.create.r.build-manually-makes-a-blank-draft · Build manually makes a blank draft with one empty clause under General
**When** a person on the Legal side chooses Build manually, **the system shall** make a draft at version 1 with a new key `playbook-` and six letters, no name and no description, and one empty clause in the section General, and open it with the cursor in its title.
- Status: today; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook.create.x.ana-builds-by-hand: Given Ana is a Legal Senior. When Ana presses New Playbook and chooses Build manually. Then a draft owned by Ana exists, at version 1, with one empty clause under General; it opens with the cursor in its title, which reads "Untitled playbook"; read back: the Playbooks list, read again, shows "Untitled playbook" under Yours as a Draft with 1 clause.

#### obj-lb-playbook.create.r.only-the-legal-team-creates · Only someone on the Legal side may create a playbook
**If** the person who asks to create a playbook does not hold the Legal access side role, at any level (Admin, Senior or Junior), **then the system shall** refuse and write nothing; a Non-Legal person may only view the playbooks shared with them. The gate reads the Legal access role in `legalAccess`. A share role on a chat never counts.
- Status: decided; answered: q.obj-lb-playbook-who-may-create.
- Uses the test [obj-lb-playbook.c.may-create](../part-2-playbooks/obj-lb-playbook/00-about.md) (may create a playbook): the person is on the Legal side, at any level — a Legal Admin, a Legal Senior or a Legal Junior: they hold the Legal access side role, read from the settings row's `legalAccess.legalSideRoleIds` (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Nobody on the Non-Legal side may, at any level, a Non-Legal Admin included, and a share role (Admin, Contributor or Commenter) on some chat or playbook never counts. The PM's 2026-11-17 correction that Legal and Non-Legal are not levels (q.obj-lb-playbook-legal-and-non-legal-are-teams-not-roles) still holds: the side is given, with the level, by the one of six teams a person is in, and the gate reads the side role. Today the app creates through the create automation, which refuses anyone else; a direct write of the row is still open to anyone signed in. The automation and the Playbooks list (`mayCreatePlaybook`, which draws New Playbook) both read three role ids written into the code: the old Legal app role and two workspace Admin roles, so a Non-Legal person who holds a workspace Admin role is let in. Reading the ids from the code instead of the Legal access role in `legalAccess` is a gap
- Example obj-lb-playbook.create.x.a-requester-is-refused: Given Raj works in Sales and does not hold the Legal access side role. When Raj calls the create automation directly. Then the call is refused, and no playbook is made.

#### obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook · A Non-Legal person is not offered New Playbook
**While** the signed-in person does not hold the Legal access side role, **the system shall** not show New Playbook, nor its Build with AI and Build manually ways, on the Playbooks list; a direct call is still refused (obj-lb-playbook.create.r.only-the-legal-team-creates). The list asks the same Legal access role the server asks.
- Status: decided; answered: q.obj-lb-playbook-new-playbook-hidden-for-non-legal.
- Uses the test [obj-lb-playbook.c.may-create](../part-2-playbooks/obj-lb-playbook/00-about.md) (may create a playbook): the person is on the Legal side, at any level — a Legal Admin, a Legal Senior or a Legal Junior: they hold the Legal access side role, read from the settings row's `legalAccess.legalSideRoleIds` (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Nobody on the Non-Legal side may, at any level, a Non-Legal Admin included, and a share role (Admin, Contributor or Commenter) on some chat or playbook never counts. The PM's 2026-11-17 correction that Legal and Non-Legal are not levels (q.obj-lb-playbook-legal-and-non-legal-are-teams-not-roles) still holds: the side is given, with the level, by the one of six teams a person is in, and the gate reads the side role. Today the app creates through the create automation, which refuses anyone else; a direct write of the row is still open to anyone signed in. The automation and the Playbooks list (`mayCreatePlaybook`, which draws New Playbook) both read three role ids written into the code: the old Legal app role and two workspace Admin roles, so a Non-Legal person who holds a workspace Admin role is let in. Reading the ids from the code instead of the Legal access role in `legalAccess` is a gap
- Example obj-lb-playbook.create.x.nora-sees-no-new-playbook: Given Nora works in Sales and does not hold the Legal access side role. When Nora opens the Playbooks list. Then there is no New Playbook button, and the empty list offers none.

#### obj-lb-playbook.create.r.a-second-press-does-nothing · A second press while a create runs makes nothing more
**If** the person presses Build manually again while a create still runs, **then the system shall** make nothing more.
- Status: decided; answered: q.obj-lb-playbook-server-keeps-todays-details.
- Example obj-lb-playbook.create.x.a-double-click: Given Ana's network is slow. When Ana presses Build manually twice in one second. Then one draft is made; read back: the Playbooks list, read again, shows one new "Untitled playbook".

#### obj-lb-playbook.create.r.a-create-that-stops-half-way · A create that stops after the playbook row leaves the draft with no clause
**If** the playbook row is made and the clause is not, **then the system shall** leave the draft with no clause, say "This playbook could not be created.", and let its sheet offer Add Clause.
- Status: decided; answered: q.obj-lb-playbook-create-half-done.
- Example obj-lb-playbook.create.x.the-clause-fails: Given Ana chooses Build manually, and the network drops after the playbook row is made. When the clause write fails. Then a draft with no clause is left, and the screen says "This playbook could not be created."; read back: the draft, opened from the list, shows its empty state with Add Clause.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [obj-lb-playbook.create.x.the-clause-fails](../part-2-playbooks/obj-lb-playbook/create.md). Given Ana chooses Build manually, and the network drops after the playbook row is made. When the clause write fails. Then a draft with no clause is left, and the screen says "This playbook could not be created."; read back: the draft, opened from the list, shows its empty state with Add Clause.
- **copy**: n/a, a blank playbook is not copied from anything; copying is obj-lb-playbook.lb-playbook-duplicate.
- **deleted-link**: n/a, a new playbook links to nothing yet, and its one clause is made with it.
- **empty-input**: [obj-lb-playbook.create.r.build-manually-makes-a-blank-draft](../part-2-playbooks/obj-lb-playbook/create.md) · Build manually makes a blank draft with one empty clause under General (today; answered: q.obj-lb-playbook-server-keeps-todays-details).
- **outside**: n/a, nothing leaves Legal Brain.
- **part-done**: [obj-lb-playbook.create.r.a-create-that-stops-half-way](../part-2-playbooks/obj-lb-playbook/create.md) · A create that stops after the playbook row leaves the draft with no clause (decided; answered: q.obj-lb-playbook-create-half-done).
- **same-time**: [obj-lb-playbook.create.r.a-second-press-does-nothing](../part-2-playbooks/obj-lb-playbook/create.md) · A second press while a create runs makes nothing more (decided; answered: q.obj-lb-playbook-server-keeps-todays-details).
- **time**: n/a, the draft is made at once.
- **who-may**: [obj-lb-playbook.create.r.only-the-legal-team-creates](../part-2-playbooks/obj-lb-playbook/create.md) · Only someone on the Legal side may create a playbook (decided; answered: q.obj-lb-playbook-who-may-create).

## 8. Where the screen says something else

- screen.new-playbook-menu.build-manually shows: An empty playbook. Add sections and clauses yourself.. What really happens: the playbook starts with one empty clause under General, not empty (rule [obj-lb-playbook.create.r.build-manually-makes-a-blank-draft](../part-2-playbooks/obj-lb-playbook/create.md)).

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.obj-lb-playbook-who-may-create](../part-2-playbooks/obj-lb-playbook/create.md) (one-way door, answered): Who may create a playbook? If no answer: wait.
- [q.obj-lb-playbook-create-half-done](../part-2-playbooks/obj-lb-playbook/create.md) (two-way door, answered): Build manually writes the playbook row and then one empty clause. If the clause write fails, what is left? If no answer: as today: the draft stays with no clause, and its sheet offers Add Clause (recommended).
- [q.obj-lb-playbook-new-playbook-hidden-for-non-legal](../part-2-playbooks/obj-lb-playbook/create.md) (two-way door, answered): Only the Legal team may create a playbook. Does a Non-Legal person still see New Playbook, and get refused when they press it? If no answer: hide New Playbook from a Non-Legal person; a direct call is still refused (recommended).
- [q.obj-lb-playbook-server-keeps-todays-details](../part-2-playbooks/obj-lb-playbook/00-about.md) (two-way door, answered): When the playbook and clause writes move into checked automations, does the server do the same small things the browser does today (names, cuts, Undo, what is kept), or only the checks? If no answer: keep today's details: only the checks are new (recommended).

See also: [the obj-lb-playbook page](../part-2-playbooks/obj-lb-playbook/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
