---
id: obj-lb-playbook-clause.edit
kind: action
feature: feat.playbooks-build.scope.edit
thing: obj-lb-playbook-clause
verb: update
title: Change a clause's title, positions and fallbacks
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.playbook-view.clause-title, screen.playbook-view.starting-position, screen.playbook-view.not-acceptable, screen.playbook-view.fallback, screen.playbook-view.add-fallback, screen.playbook-view.fallback-remove]
started_by: []
touches: []
writes_fields: [obj-lb-playbook-clause.f.title, obj-lb-playbook-clause.f.starting-position, obj-lb-playbook-clause.f.not-acceptable, obj-lb-playbook-clause.f.fallback-1, obj-lb-playbook-clause.f.fallback-1-drafting, obj-lb-playbook-clause.f.fallback-2, obj-lb-playbook-clause.f.fallback-2-drafting, obj-lb-playbook-clause.f.fallback-3, obj-lb-playbook-clause.f.fallback-3-drafting, obj-lb-playbook-clause.f.fallback-4, obj-lb-playbook-clause.f.fallback-4-drafting, obj-lb-playbook-clause.f.modified-time]
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
status: draft
old_ids: []
---

# Change a clause's title, positions and fallbacks

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-clause-edit.md](../../answers/obj-lb-playbook-clause-edit.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
An editor types into a clause on the playbook sheet: its title, its Starting Position, what is Not
acceptable, and its fallbacks — any number, in order
(obj-lb-playbook-clause.r.any-number-of-fallbacks); today's screen and store stop at four, the
store's cap, not the product's. They can also add an empty fallback card or delete one. The
words are saved a moment after typing stops, by `LB | playbook.edit` (op `edit_clause`), which
refuses anyone but the owner and an archived playbook
(obj-lb-playbook.r.every-write-checks-the-editor; obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself).
It also refuses a field it does not know
(be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json "Unknown clause field: "). Which fields an edit writes stays as written here.

Each edit starts obj-lb-playbook.lb-playbook-on-clause-change, which stamps the playbook's last
updated time. That is what turns the Publish dialog's button into Publish Changes.

## 2. Rules

#### obj-lb-playbook-clause.edit.r.only-the-edited-fields-are-written · An edit writes only the fields typed into, on top of the stored row
**When** an editor changes a clause's title, Starting Position, Not acceptable or a fallback, **the system shall** write only the fields changed on this screen since the last save, on top of the clause row as it is stored, so a change another writer made to the clause's other fields stays.

```rule
id: obj-lb-playbook-clause.edit.r.only-the-edited-fields-are-written
ears: event
uses: [obj-lb-playbook-clause.f.title, obj-lb-playbook-clause.f.starting-position, obj-lb-playbook-clause.f.not-acceptable]
cases: [same-time]
states: []
status: today
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.edit.x.ana-softens-liability]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/playbookEdits.ts "if (Object.keys(fields).length) return { op: 'edit_clause', clauseKey: c.id, fields }"
  - fe:clavia/playbooks/playbookEdits.ts "a clause's changed words only, a section renamed once rather than each of"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json "List fs = WORDING.findAll { f2.containsKey(it) }"
```

When the same field is changed in two places at once, the last write wins
(obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself).

#### obj-lb-playbook-clause.edit.r.words-are-kept-as-typed · The words are stored as typed, with no length limit and nothing cut
**When** an editor types into a clause, **the system shall** store the words exactly as typed, spaces and line breaks included, with no length limit; an empty title shows as "Untitled clause", and an empty position on an older version shows as "Not set".

```rule
id: obj-lb-playbook-clause.edit.r.words-are-kept-as-typed
ears: event
uses: [obj-lb-playbook-clause.f.title, obj-lb-playbook-clause.f.starting-position]
cases: [bad-input, empty-input]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.edit.x.only-spaces-in-the-starting-position]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PlaybookView.tsx "onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onChange(e.target.value),"
  - fe:clavia/playbooks/PlaybookView.tsx "{c.topic || 'Untitled clause'}"
  - fe:clavia/playbooks/PlaybookView.tsx "{value?.trim() || 'Not set'}"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_29.json "kept[k] = val == null ? '' : val.toString()"
```

Publish reads a Starting Position of spaces only as empty, because it trims the words first
(obj-lb-playbook-version.lb-playbook-publish.r.a-clause-with-no-starting-position-is-refused).

#### obj-lb-playbook-clause.edit.r.add-fallback-adds-an-empty-card · Add Fallback adds an empty card, and an empty card is not saved
**When** an editor presses Add Fallback, **the system shall** add an empty fallback card below the others, write nothing until words are typed into it, and drop a card that is still empty when the clause is read again.

```rule
id: obj-lb-playbook-clause.edit.r.add-fallback-adds-an-empty-card
ears: event
uses: [obj-lb-playbook-clause.f.fallback-1, obj-lb-playbook-clause.f.fallback-4]
cases: [empty-input, too-many]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.edit.x.an-empty-fallback-goes-on-reopen]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PlaybookView.tsx "onClause(c.id, (x) => void x.fallbacks.push({ text: '', language: '' }))"
  - fe:clavia/playbooks/playbookEdits.ts "if (Object.keys(fields).length) return { op: 'edit_clause', clauseKey: c.id, fields }"
  - fe:clavia/playbooks/playbookModel.ts "fallbacks: fallbacks.slice(0, last + 1),"
```

The product puts no ceiling on fallbacks, so Add Fallback stays offered past the fourth
(obj-lb-playbook-clause.r.any-number-of-fallbacks); its design there is the developers' and
designers'. Today the sheet stops offering it at four, the store's cap showing through, a gap
(f.clause-store-has-four-fallback-columns). An
empty Fallback 3 under a filled Fallback 4 is kept in its place, so Fallback 4 is not numbered
again (fe:clavia/playbooks/playbookModel.ts "place, because dropping it would renumber the one below it on save.").

#### obj-lb-playbook-clause.edit.r.deleting-a-fallback-moves-the-later-ones-up · Deleting a fallback moves the ones below it up one place
**When** an editor deletes a fallback card, **the system shall** take that fallback and its drafting wording off the clause, move each later fallback up one place with its own drafting wording, and leave the last place blank; it asks nothing first.

```rule
id: obj-lb-playbook-clause.edit.r.deleting-a-fallback-moves-the-later-ones-up
ears: event
uses: [obj-lb-playbook-clause.f.fallback-2, obj-lb-playbook-clause.f.fallback-3]
cases: []
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.edit.x.fallback-2-is-deleted]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PlaybookView.tsx "() => onClause(c.id, (x) => void x.fallbacks.splice(p.index, 1)),"
  - fe:clavia/playbooks/playbookModel.ts "const fb = (n: number) => c.fallbacks[n] ?? { text: '', language: '' }"
```

There is no Undo for a deleted fallback. Only a version restore, or typing it again, brings it back.

#### obj-lb-playbook-clause.edit.r.an-edit-leaves-the-hidden-wording-alone · An edit leaves what a clause covers and its drafting wording as stored
**When** an editor changes a clause, **the system shall** do with what the clause covers and with its drafting wording what q.obj-lb-playbook-clause-covers-and-drafting-hidden decides. Today an edit never writes `covers`, the Starting Position's drafting or Not acceptable's drafting, because no screen shows them; only a fallback's drafting moves, with its fallback.

```rule
id: obj-lb-playbook-clause.edit.r.an-edit-leaves-the-hidden-wording-alone
ears: event
uses: [obj-lb-playbook-clause.f.covers, obj-lb-playbook-clause.f.starting-drafting, obj-lb-playbook-clause.f.not-acceptable-drafting]
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-playbook-clause-covers-and-drafting-hidden]
examples: [obj-lb-playbook-clause.edit.x.drafting-stays-after-an-edit]
proofs: []
sources:
  - be:entities/ENTITY_TYPE/OBJ_lb_playbook_clause_13.json "What the clause covers. Stored, not shown."
  - fe:clavia/playbooks/playbookEdits.ts "if (Object.keys(fields).length) return { op: 'edit_clause', clauseKey: c.id, fields }"
```

## 3. Examples

```example
id: obj-lb-playbook-clause.edit.x.ana-softens-liability
rules: [obj-lb-playbook-clause.edit.r.only-the-edited-fields-are-written]
case: happy path
states: []
given:
  - Ana owns the draft "Vendor MSA"; its clause "Liability" starts from "capped at fees paid"
  - the agent has just changed its Not acceptable line from the chat to "no cap at all"
when: Ana changes the Starting Position to "capped at twice the fees paid" and stops typing
then:
  - the clause starts from "capped at twice the fees paid"
  - its Not acceptable line still reads "no cap at all"
  - read back: Ana reopens "Vendor MSA" from the Playbooks list and sees both lines as above
proof: none
```

```example
id: obj-lb-playbook-clause.edit.x.only-spaces-in-the-starting-position
rules: [obj-lb-playbook-clause.edit.r.words-are-kept-as-typed]
case: bad-input
states: []
given:
  - the clause "Audit" of "Vendor MSA" has an empty Starting Position
when: Ana types three spaces into its Starting Position and stops typing
then:
  - the three spaces are stored as typed
  - read back: reopening "Vendor MSA" shows the box empty-looking, and Publish later lists "Audit" as a clause to finish
proof: none
```

```example
id: obj-lb-playbook-clause.edit.x.an-empty-fallback-goes-on-reopen
rules: [obj-lb-playbook-clause.edit.r.add-fallback-adds-an-empty-card]
case: empty-input
states: []
given:
  - the clause "Liability" has one fallback
when: Ana presses Add Fallback, types nothing, and closes the playbook
then:
  - nothing is written for the empty card
  - read back: Ana opens "Vendor MSA" again, and "Liability" shows one fallback card and Add Fallback
proof: none
```

```example
id: obj-lb-playbook-clause.edit.x.fallback-2-is-deleted
rules: [obj-lb-playbook-clause.edit.r.deleting-a-fallback-moves-the-later-ones-up]
case: happy path
states: []
given:
  - the clause "Liability" has Fallback 1 "F1", Fallback 2 "F2" and Fallback 3 "F3"
when: Ana deletes the Fallback 2 card
then:
  - the clause shows Fallback 1 "F1" and Fallback 2 "F3"
  - the stored third fallback is blank
  - read back: reopening "Vendor MSA" shows two fallback cards, "F1" then "F3"
proof: none
```

```example
id: obj-lb-playbook-clause.edit.x.drafting-stays-after-an-edit
rules: [obj-lb-playbook-clause.edit.r.an-edit-leaves-the-hidden-wording-alone]
case: hidden
states: []
given:
  - the seeded clause "Liability" has drafting wording under its Starting Position
when: Ana changes the clause's title to "Limitation of liability"
then:
  - the title is "Limitation of liability"
  - read back: the stored row for "Liability" still holds the same drafting wording
proof: none
```

## 4. Ripple
None: an edit changes only the clause's own words; it sets no link, and the playbook it names stays
the same.

## 5. People part way through
None: a clause has no part-way state, and nobody moves through a playbook over time
(obj-lb-playbook-clause/00-about.md, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook-clause.edit.k.same-time | same-time | obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself |
| obj-lb-playbook-clause.edit.k.copy | copy | n/a: an edit never copies a clause |
| obj-lb-playbook-clause.edit.k.outside | outside | n/a: nothing leaves the app; the agent reads the new words only on the next turn of the chat |
| obj-lb-playbook-clause.edit.k.who-may | who-may | obj-lb-playbook.r.every-write-checks-the-editor |
| obj-lb-playbook-clause.edit.k.time | time | obj-lb-playbook-clause.r.typing-saves-after-700-ms |
| obj-lb-playbook-clause.edit.k.changed-while-open | changed-while-open | obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved |
| obj-lb-playbook-clause.edit.k.input-while-busy | input-while-busy | obj-lb-playbook-clause.r.typing-saves-after-700-ms |
| obj-lb-playbook-clause.edit.k.empty-input | empty-input | obj-lb-playbook-clause.edit.r.words-are-kept-as-typed |
| obj-lb-playbook-clause.edit.k.deleted-link | deleted-link | obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused |

The clause may be gone when the edit is saved: another editor deleted it. The save addresses the row
it knew, which is not there any more, so the save fails and the banner says so
(obj-lb-playbook-clause.x.a-save-fails). Nothing creates it again.

On an older version nothing can be typed (canvas.set-version.r.an-older-version-is-read-only).

An archived playbook takes no edit (obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only).

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook-clause.edit.t.add-fallback | screen.playbook-view.add-fallback | Add Fallback | an empty card is added and nothing is saved until words are typed in it | obj-lb-playbook-clause.edit.r.add-fallback-adds-an-empty-card | yes |
| obj-lb-playbook-clause.edit.t.delete-fallback | screen.playbook-view.fallback-remove | Delete Fallback 2 (the tooltip, with the card's own name) | the fallback is taken off at once, with no question and no Undo, and the ones below move up | obj-lb-playbook-clause.edit.r.deleting-a-fallback-moves-the-later-ones-up | yes |
| obj-lb-playbook-clause.edit.t.save-failed | screen.playbook-view.starting-position | This change could not be saved. Your changes are still on screen — edit again to retry. | the words stay on screen only; the next edit tries the save again | obj-lb-playbook-clause.r.typing-saves-after-700-ms | yes |

## 8. Open questions
None: nothing new is open here. This page waits on
q.obj-lb-playbook-clause-covers-and-drafting-hidden, on [00-about.md](00-about.md).
