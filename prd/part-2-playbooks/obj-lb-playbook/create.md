---
id: obj-lb-playbook.create
kind: action
thing: obj-lb-playbook
verb: create
title: Build a playbook by hand
feature: feat.playbooks-build.scope.create
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.new-playbook-menu.build-manually]
started_by: []
touches: []
writes_fields: [obj-lb-playbook.f.playbook-key, obj-lb-playbook.f.name, obj-lb-playbook.f.description, obj-lb-playbook.f.status, obj-lb-playbook.f.version, obj-lb-playbook.f.updated-at, obj-lb-playbook-clause.f.clause-key, obj-lb-playbook-clause.f.playbook, obj-lb-playbook-clause.f.section, obj-lb-playbook-clause.f.section-order, obj-lb-playbook-clause.f.clause-order]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Build a playbook by hand

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-create.md](../../answers/obj-lb-playbook-create.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### obj-lb-playbook.create.r.build-manually-makes-a-blank-draft · Build manually makes a blank draft with one empty clause under General
**When** a person on the Legal side chooses Build manually, **the system shall** make a draft at version 1 with a new key `playbook-` and six letters, no name and no description, and one empty clause in the section General, and open it with the cursor in its title.

```rule
id: obj-lb-playbook.create.r.build-manually-makes-a-blank-draft
ears: event
uses: [obj-lb-playbook.f.playbook-key, obj-lb-playbook.f.status]
cases: [create]
states: [obj-lb-playbook.s.draft]
status: today
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook.create.x.ana-builds-by-hand]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/NewPlaybookDialog.tsx "const created = await create({ playbookKey: newPlaybookKey() })"
  - fe:data/playbooks.ts "export const newPlaybookKey = () => `playbook-${token()}`"
  - be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json "('playbook-' + token())"
```

A playbook with no name shows as "Untitled playbook" (obj-lb-playbook.f.name).

#### obj-lb-playbook.create.r.only-the-legal-team-creates · Only someone on the Legal side may create a playbook
**If** the person who asks to create a playbook does not hold the Legal access side role, at any level (Admin, Senior or Junior), **then the system shall** refuse and write nothing; a Non-Legal person may only view the playbooks shared with them. The gate reads the Legal access role in `legalAccess`. A share role on a chat never counts.

```rule
id: obj-lb-playbook.create.r.only-the-legal-team-creates
ears: unwanted
uses: [obj-lb-playbook.c.may-create]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.obj-lb-playbook-who-may-create]
examples: [obj-lb-playbook.create.x.a-requester-is-refused]
proofs: []
sources:
  - pm:answers.md "any Legal role (Admin, Senior, Junior) may create a playbook; Non-Legal people may only view the playbooks shared with them"
  - be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json "Only the Legal team can create a playbook. Nothing was written."
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

How the server knows the Legal side is settled: it reads the Legal access side role, which one of
the three Legal teams gives with the level, from `legalAccess`
(dec.2026-11-19.side-and-level-roles-given-by-six-teams). The same rule holds for a
playbook the agent import makes. Whether New Playbook is hidden from a Non-Legal person is the
screens page's row.

#### obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook · A Non-Legal person is not offered New Playbook
**While** the signed-in person does not hold the Legal access side role, **the system shall** not show New Playbook, nor its Build with AI and Build manually ways, on the Playbooks list; a direct call is still refused (obj-lb-playbook.create.r.only-the-legal-team-creates). The list asks the same Legal access role the server asks.

```rule
id: obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook
ears: state
uses: [obj-lb-playbook.c.may-create]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-19.side-and-level-roles-given-by-six-teams
questions: [q.obj-lb-playbook-new-playbook-hidden-for-non-legal]
examples: [obj-lb-playbook.create.x.nora-sees-no-new-playbook]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - pm:answers.md "Non-Legal people may only view the playbooks shared with them"
  - pm:request-2026-11-19-side-and-level-access.md "I can have a person with legal, I can have a non-legal role, I can have an admin role"
```

#### obj-lb-playbook.create.r.a-second-press-does-nothing · A second press while a create runs makes nothing more
**If** the person presses Build manually again while a create still runs, **then the system shall** make nothing more.

```rule
id: obj-lb-playbook.create.r.a-second-press-does-nothing
ears: unwanted
uses: []
cases: [same-time]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook.create.x.a-double-click]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/NewPlaybookDialog.tsx "if (busy) return"
```

#### obj-lb-playbook.create.r.a-create-that-stops-half-way · A create that stops after the playbook row leaves the draft with no clause
**If** the playbook row is made and the clause is not, **then the system shall** leave the draft with no clause, say "This playbook could not be created.", and let its sheet offer Add Clause.

```rule
id: obj-lb-playbook.create.r.a-create-that-stops-half-way
ears: unwanted
uses: []
cases: [part-done, call-fails]
states: [obj-lb-playbook.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.obj-lb-playbook-create-half-done]
examples: [obj-lb-playbook.create.x.the-clause-fails]
proofs: []
sources:
  - pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks"
  - fe:clavia/playbooks/NewPlaybookDialog.tsx "This playbook could not be created."
  - be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_19.json "This playbook could not be created."
```

## 3. Examples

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

```example
id: obj-lb-playbook.create.x.a-requester-is-refused
rules: [obj-lb-playbook.create.r.only-the-legal-team-creates]
case: who-may
states: []
given:
  - Raj works in Sales and does not hold the Legal access side role
when: Raj calls the create automation directly
then:
  - the call is refused, and no playbook is made
proof: none
```

```example
id: obj-lb-playbook.create.x.nora-sees-no-new-playbook
rules: [obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook]
case: who-may
states: []
given:
  - Nora works in Sales and does not hold the Legal access side role
when: Nora opens the Playbooks list
then:
  - there is no New Playbook button, and the empty list offers none
proof: none
```

```example
id: obj-lb-playbook.create.x.a-double-click
rules: [obj-lb-playbook.create.r.a-second-press-does-nothing]
case: same-time
states: []
given:
  - Ana's network is slow
when: Ana presses Build manually twice in one second
then:
  - one draft is made
  - read back: the Playbooks list, read again, shows one new "Untitled playbook"
proof: none
```

```example
id: obj-lb-playbook.create.x.the-clause-fails
rules: [obj-lb-playbook.create.r.a-create-that-stops-half-way]
case: part-done
states: [obj-lb-playbook.s.draft]
given:
  - Ana chooses Build manually, and the network drops after the playbook row is made
when: the clause write fails
then:
  - a draft with no clause is left, and the screen says "This playbook could not be created."
  - read back: the draft, opened from the list, shows its empty state with Add Clause
proof: none
```

## 4. Ripple
None: a new playbook has no link into it yet, and the one clause it gets names it as any clause does.

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.create.k.same-time | same-time | obj-lb-playbook.create.r.a-second-press-does-nothing |
| obj-lb-playbook.create.k.copy | copy | n/a: a blank playbook is not copied from anything; copying is obj-lb-playbook.lb-playbook-duplicate |
| obj-lb-playbook.create.k.outside | outside | n/a: nothing leaves Legal Brain |
| obj-lb-playbook.create.k.who-may | who-may | obj-lb-playbook.create.r.only-the-legal-team-creates |
| obj-lb-playbook.create.k.time | time | n/a: the draft is made at once |
| obj-lb-playbook.create.k.part-done | part-done | obj-lb-playbook.create.r.a-create-that-stops-half-way |
| obj-lb-playbook.create.k.call-fails | call-fails | obj-lb-playbook.create.x.the-clause-fails |
| obj-lb-playbook.create.k.empty-input | empty-input | obj-lb-playbook.create.r.build-manually-makes-a-blank-draft |
| obj-lb-playbook.create.k.deleted-link | deleted-link | n/a: a new playbook links to nothing yet, and its one clause is made with it |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.create.t.way | screen.new-playbook-menu.build-manually | An empty playbook. Add sections and clauses yourself. | the playbook starts with one empty clause under General, not empty | obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | no |

## 8. Open questions

```question
id: q.obj-lb-playbook-who-may-create
blocks: [obj-lb-playbook.create.r.only-the-legal-team-creates, obj-lb-playbook.c.may-create]
ask: Who may create a playbook?
options: [the Legal team only: any Legal role (Admin, Senior, Junior); Non-Legal people only view what is shared with them (recommended); anyone signed in, as today]
recommended: the Legal team only: any Legal role (Admin, Senior, Junior); Non-Legal people only view what is shared with them (recommended)
default_if_no_answer: wait
door: one-way
who: the PM, Saumya Pandey
status: answered
answer: the first option — pm:answers.md "the Legal team only: any Legal role (Admin, Senior, Junior) may create a playbook". dec.2026-11-02.who-may-see-and-change-a-playbook carries it
```

```question
id: q.obj-lb-playbook-create-half-done
blocks: [obj-lb-playbook.create.r.a-create-that-stops-half-way]
ask: Build manually writes the playbook row and then one empty clause. If the clause write fails, what is left?
options: [as today: the draft stays with no clause, and its sheet offers Add Clause (recommended); remove the draft again, so nothing is left]
recommended: as today: the draft stays with no clause, and its sheet offers Add Clause (recommended)
default_if_no_answer: as today: the draft stays with no clause, and its sheet offers Add Clause (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```

```question
id: q.obj-lb-playbook-new-playbook-hidden-for-non-legal
blocks: [obj-lb-playbook.create.r.non-legal-people-see-no-new-playbook]
ask: Only the Legal team may create a playbook. Does a Non-Legal person still see New Playbook, and get refused when they press it?
options: [hide New Playbook from a Non-Legal person; a direct call is still refused (recommended); show it, and refuse with a reason when pressed]
recommended: hide New Playbook from a Non-Legal person; a direct call is still refused (recommended)
default_if_no_answer: hide New Playbook from a Non-Legal person; a direct call is still refused (recommended)
door: two-way
who: the PM, Saumya Pandey
status: answered
answer: the recommended option — pm:answers.md "yes, use the recommended option for each of the small two-way questions of part-2-playbooks". Decided by Saumya Pandey (delegated in chat 2026-11-02); step: recommended. dec.2026-10-27.pm-is-the-reference carries it
```
