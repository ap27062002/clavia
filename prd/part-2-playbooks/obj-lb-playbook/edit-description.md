---
id: obj-lb-playbook.edit-description
kind: action
thing: obj-lb-playbook
verb: domain
title: Write when a playbook should be used (its description)
feature: feat.playbooks-build.scope.edit-description
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.playbook-view.description]
started_by: []
touches: []
writes_fields: [obj-lb-playbook.f.description, obj-lb-playbook.f.updated-at]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Write when a playbook should be used (its description)

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-edit-description.md](../../answers/obj-lb-playbook-edit-description.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
An editor types in the description box under the playbook's title on its sheet. It says when the
playbook should be used, and the agent reads it to pick a playbook for a contract. The sheet saves
it shortly after typing stops, with the playbook's last change.

**Today the browser writes the row itself**
(fe:clavia/playbooks/usePlaybookEditor.ts "await editPlaybook({ ...playbookTextEdits(base, next), updated_at: Date.now() })"; the today
rule is obj-lb-playbook.r.the-browser-writes-the-row-itself). The PM decided the write goes through an
automation that checks the editor (obj-lb-playbook.r.every-write-checks-the-editor). So this page is
the target.
On the server, op `set_description` of the edit automation writes the description only when it
differs from the stored one (be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json "case 'set_description':"). No screen calls it yet, which is why
the mark `ours: no-code-yet` stays.

## 2. Rules

#### obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops · The description is saved after typing stops, only when it was edited here
**When** an editor stops typing in the description, **the system shall** save it with the playbook's last change, and shall write the description only when it was edited on this sheet, so an agent's change to it in the meantime stands; an empty description is saved empty and shows the box's hint.

```rule
id: obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops
ears: event
uses: [obj-lb-playbook.f.description, obj-lb-playbook.c.may-edit]
cases: [empty-input]
states: [obj-lb-playbook.s.draft, obj-lb-playbook.s.live]
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook.edit-description.x.ana-writes-when-to-use-it, obj-lb-playbook.edit-description.x.the-agent-wrote-it-meanwhile]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:data/playbooks.ts "...(now.description !== was.description ? { description: now.description } : {}),"
  - fe:clavia/playbooks/PlaybookView.tsx "Clavia reads this to pick it for a contract."
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json "if (d != cur) pbUpdates << set('description', d)"
```

When the save waits and how a failed save is shown is obj-lb-playbook-clause.r.typing-saves-after-700-ms.
On a published playbook the change is not published, yet the agent reads it at once
(obj-lb-playbook.r.the-agent-reads-the-current-name-and-description).

#### obj-lb-playbook.edit-description.r.only-the-newest-is-edited · The description is typed only on the newest, by an editor
**While** the person may not edit the playbook, or reads an older version, **the system shall** show the description as text with no box to type in.

```rule
id: obj-lb-playbook.edit-description.r.only-the-newest-is-edited
ears: state
uses: [obj-lb-playbook.c.may-edit]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-31.playbook-publish-follows-chargepoint
questions: [q.playbook-publish-who-edits]
examples: [obj-lb-playbook.edit-description.x.ben-reads-it]
proofs: []
sources:
  - pm:answers.md "besides its owner, anyone who can open the chat behind a playbook may edit it"
  - fe:clavia/playbooks/PlaybookView.tsx "{src.description}"
```

#### obj-lb-playbook.edit-description.r.an-archived-description-is-read-only · An archived playbook's description cannot be changed
**If** a person asks to change the description of a playbook that is archived, **then the system shall** refuse, write nothing, and show the description as text, to be changed only after it is restored to a draft.

```rule
id: obj-lb-playbook.edit-description.r.an-archived-description-is-read-only
ears: unwanted
uses: [obj-lb-playbook.f.status]
cases: [locked]
states: [obj-lb-playbook.s.archived]
status: decided
decision: dec.2026-11-02.playbook-delete-and-archive
questions: [q.obj-lb-playbook-archived-name-is-read-only]
examples: [obj-lb-playbook.edit-description.x.an-archived-one]
proofs: []
sources:
  - pm:answers.md "while a playbook is archived its title and description cannot be changed either; restore it to a draft to change anything"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json "This playbook is archived. Restore it to drafts first to change it. Nothing was written."
```

## 3. Examples

```example
id: obj-lb-playbook.edit-description.x.ana-writes-when-to-use-it
rules: [obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops]
case: edit
states: [obj-lb-playbook.s.draft]
given:
  - Ana owns the draft "Vendor MSA" with no description
when: Ana types "Use for SaaS vendors over 50k a year" and stops typing
then:
  - the description is saved, with the playbook's last change
  - read back: the playbook, opened again, shows the description, and the list's search finds "Vendor MSA" by "SaaS vendors"
proof: none
```

```example
id: obj-lb-playbook.edit-description.x.the-agent-wrote-it-meanwhile
rules: [obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops]
case: changed-while-open
states: [obj-lb-playbook.s.draft]
given:
  - Ana has "Vendor MSA" open on its sheet and is typing in a clause
when: the agent changes the description from the chat, and then Ana's clause edit saves
then:
  - the agent's description stands, because Ana did not edit the description here
  - read back: the playbook, opened again, has the agent's description and Ana's clause edit
proof: none
```

```example
id: obj-lb-playbook.edit-description.x.an-archived-one
rules: [obj-lb-playbook.edit-description.r.an-archived-description-is-read-only]
case: locked
states: [obj-lb-playbook.s.archived]
given:
  - Ana's "Vendor MSA" is archived
when: Ana opens it, and then her direct call runs obj-lb-playbook.edit-description
then:
  - the description shows as text, with no box to type in
  - the call is refused, and nothing is written
proof: none
```

```example
id: obj-lb-playbook.edit-description.x.ben-reads-it
rules: [obj-lb-playbook.edit-description.r.only-the-newest-is-edited]
case: who-may
states: [obj-lb-playbook.s.live]
given:
  - Ana's "Vendor MSA" is published to the workspace, with a description
  - Ben may see it and may not open its chat
when: Ben opens "Vendor MSA"
then:
  - Ben reads the description as text, with no box to type in
proof: none
```

## 4. Ripple
None: the description is not a link.

## 5. People part way through
None: a playbook has no part-way state (obj-lb-playbook, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook.edit-description.k.same-time | same-time | obj-lb-playbook.r.the-browser-writes-the-row-itself |
| obj-lb-playbook.edit-description.k.copy | copy | n/a: a copy takes the source's description once (obj-lb-playbook.lb-playbook-duplicate.r.what-the-copy-carries); later edits do not reach it |
| obj-lb-playbook.edit-description.k.outside | outside | n/a: nothing leaves Legal Brain |
| obj-lb-playbook.edit-description.k.who-may | who-may | obj-lb-playbook.r.every-write-checks-the-editor |
| obj-lb-playbook.edit-description.k.time | time | obj-lb-playbook-clause.r.typing-saves-after-700-ms |
| obj-lb-playbook.edit-description.k.changed-while-open | changed-while-open | obj-lb-playbook.edit-description.x.the-agent-wrote-it-meanwhile |
| obj-lb-playbook.edit-description.k.empty-input | empty-input | obj-lb-playbook.edit-description.r.the-description-is-saved-when-typing-stops |
| obj-lb-playbook.edit-description.k.deleted-link | deleted-link | obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook.edit-description.t.hint | screen.playbook-view.description | When should this playbook be used? Clavia reads this to pick it for a contract. | the agent reads the description of the row as it is now, published or not | obj-lb-playbook.r.the-agent-reads-the-current-name-and-description | yes |

## 8. Open questions
None: the open question about what the agent reads is on the thing page
(q.obj-lb-playbook-agent-reads-unpublished-name).
