---
id: chg.2026-11-14.obj-lb-playbook-lb-playbook-create
kind: change
title: New Playbook opens a playbook only after the server says it made it
slice: slice.obj-lb-playbook-lb-playbook-create
status: open
---

# New Playbook opens a playbook only after the server says it made it

## 1. Why
LB-763 (gap row `rule-differs:obj-lb-playbook.create.r.build-manually-makes-a-blank-draft.unconfirmed-key`):
Build manually used to navigate to `created.playbook_key || key`, the browser's own guessed key,
whenever the automation's answer carried no `playbook_key` — including an answer with no `success`
field at all. `fe:data/playbookActions.ts` now adds `confirmCreated`, which throws unless the
answer's `success` is `true` and it names a `playbook_key`; `NewPlaybookDialog.tsx` navigates only
to `created.playbook_key` (t.01, t.02). The book's own rule for `obj-lb-playbook.create` already
said the system makes the draft and opens it, nothing about reading an unconfirmed answer as a
success — the row is right and keeps its text. The one thing the fix moved is the quote: the code
no longer holds a local `key` variable (`playbookKey: key` is now `playbookKey: newPlaybookKey()`),
so the three places that cited the old line (`check.py prd`'s K24) are refreshed to the current line
(d.01).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook.create.r.build-manually-makes-a-blank-draft | changed | part-2-playbooks/obj-lb-playbook/create.md | target text kept; only the source quote is refreshed to the current line; why: rule-differs:obj-lb-playbook.create.r.build-manually-makes-a-blank-draft.unconfirmed-key, d.01, t.01 |
| feat.playbooks-build.scope.create | changed | part-2-playbooks/feature-playbooks-build.md | target text kept; only the source quote is refreshed to the current line; why: rule-differs:obj-lb-playbook.create.r.build-manually-makes-a-blank-draft.unconfirmed-key, d.01, t.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.obj-lb-playbook-lb-playbook-create
why: the quoted source of obj-lb-playbook.create's own rule, and of its feature's in-and-out row, went stale when LB-763 removed the local `key` variable
decisions: []
added: []
changed: [obj-lb-playbook.create.r.build-manually-makes-a-blank-draft, feat.playbooks-build.scope.create]
removed: []
```

### part-2-playbooks/obj-lb-playbook/create.md, 2. Rules

#### obj-lb-playbook.create.r.build-manually-makes-a-blank-draft · Build manually makes a blank draft with one empty clause under General
**When** a person on the Legal team chooses Build manually, **the system shall** make a draft at version 1 with a new key `playbook-` and six letters, no name and no description, and one empty clause in the section General, and open it with the cursor in its title.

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
  - be:entities/WORKFLOW_DEFINITION/6ae9156156566c7449e7fec5_2.json "('playbook-' + token())"
```

### part-2-playbooks/feature-playbooks-build.md, 2. In and out

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.playbooks-build.scope.create | in | Build manually: a new draft playbook with one blank clause, ready to type into | some lawyers know the clauses and want to write them straight away | fe:clavia/playbooks/NewPlaybookDialog.tsx "const created = await create({ playbookKey: newPlaybookKey() })" |
