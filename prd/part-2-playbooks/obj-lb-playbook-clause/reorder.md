---
id: obj-lb-playbook-clause.reorder
kind: action
feature: feat.playbooks-build.scope.reorder
thing: obj-lb-playbook-clause
verb: domain
title: Move a clause or a section to a new place
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.playbook-view.drag]
started_by: []
touches: []
writes_fields: [obj-lb-playbook-clause.f.section, obj-lb-playbook-clause.f.section-order, obj-lb-playbook-clause.f.clause-order, obj-lb-playbook-clause.f.modified-time]
writes_history: []
edits_kinds: []
reads: [obj-lb-playbook]
ours: no-code-yet
status: draft
old_ids: []
---

# Move a clause or a section to a new place

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-playbook-clause-reorder.md](../../answers/obj-lb-playbook-clause-reorder.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
An editor carries a clause, or a whole section, to a new place: by its grip on the sheet, or by its
row or heading in the clause list on the left. A clause can move into another section. When it is
put down, the clauses are saved in their new order. Marked `ours:
no-code-yet`: the new order is to be written by an automation that checks the editor
(obj-lb-playbook.r.every-write-checks-the-editor). Today the browser writes it, unchecked
(obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself).
That automation is op `reorder` of the edit automation, deployed now; it refuses a list that does not
hold every clause once (be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json "The order must list every clause of this playbook exactly once."). The
sheet still writes the order itself, so this page stays `ours: no-code-yet`.

The order is not stored as its own record. Each clause's section order and clause order are numbered
again from the new list (obj-lb-playbook-clause.r.order-is-worked-out-on-each-save), so a move
writes every clause whose number changed. Each write starts
obj-lb-playbook.lb-playbook-on-clause-change.

## 2. Rules

#### obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down · A carried clause lands just before the clause it is put on, in that clause's section
**When** an editor puts a carried clause down, **the system shall** place it just before the clause under the pointer, in that clause's section; over a section's heading, at the end of the section before it, or at the start of the first section; past the last row, at the end of the last section. The clause takes the name of the section it lands in, and the clauses are numbered again and saved.

```rule
id: obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down
ears: event
uses: [obj-lb-playbook-clause.f.section, obj-lb-playbook-clause.f.clause-order]
cases: [order]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.reorder.x.late-fees-moves-to-risk]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/playbookOrder.ts "- a clause: just before it, in that clause's section;"
  - fe:clavia/playbooks/playbookOrder.ts "- nothing (past the last row): the end of the last section."
  - fe:clavia/playbooks/playbookOrder.ts "export const clausesOf = (order: Group[]): Clause[] => order.flatMap((g) => g.clauses.map((c) => ({ ...c, section: g.name })))"
  - be:entities/WORKFLOW_DEFINITION/6ae9162c9be7ac5b0797fb4b_3.json "if (seen.size() != onBook.size()) return"
```

A section whose last clause is carried out is gone once the order is saved
(fe:clavia/playbooks/playbookOrder.ts "it is gone once the order is saved.").

#### obj-lb-playbook-clause.reorder.r.a-carried-section-moves-whole · A carried section moves whole, before the section it is put on
**When** an editor puts a carried section down, **the system shall** move the section and all its clauses, in their order, just before the section heading under the pointer, or to the end when there is none, and number the clauses again and save them.

```rule
id: obj-lb-playbook-clause.reorder.r.a-carried-section-moves-whole
ears: event
uses: [obj-lb-playbook-clause.f.section-order]
cases: [order]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.reorder.x.payment-moves-to-the-top]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/playbookOrder.ts "/** A whole section goes just before the named one, or to the end when there is none. */"
```

#### obj-lb-playbook-clause.reorder.r.a-move-to-the-same-place-writes-nothing · A carry put back, or put down where it began, writes nothing
**If** a carry is ended by Escape, by the pointer being lost, or by putting the clause or section down where it began, **then the system shall** put it back where it was and write nothing.

```rule
id: obj-lb-playbook-clause.reorder.r.a-move-to-the-same-place-writes-nothing
ears: unwanted
uses: []
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.reorder.x.escape-puts-it-back]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PlaybookView.tsx "if (next.length !== pb.clauses.length || orderKey(next) === orderKey(pb.clauses)) return false"
  - fe:clavia/playbooks/PlaybookView.tsx "if (ev.key === 'Escape' && sdragRef.current) {"
```

This Escape belongs to the carry and is caught before the canvas sees it. The canvas itself answers
no Escape (canvas.r.escape-answers-nothing).

#### obj-lb-playbook-clause.reorder.r.nothing-is-carried-while-searching · Nothing can be carried while a search is typed, or on an older version
**While** a search is typed in the sheet's bar, or an older version is open, **the system shall** draw no grip and let nothing be carried, so a move is never made on a list that shows only some clauses.

```rule
id: obj-lb-playbook-clause.reorder.r.nothing-is-carried-while-searching
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-11-02.who-may-see-and-change-a-playbook
questions: [q.obj-lb-playbook-server-keeps-todays-details]
examples: [obj-lb-playbook-clause.reorder.x.no-grip-while-searching]
proofs: []
sources:
  - pm:answers.md "the server does the same small things the browser does today"
  - fe:clavia/playbooks/PlaybookView.tsx "if (!editable || e.button !== 0 || q || sdragRef.current || dragRef.current) return"
```

## 3. Examples

```example
id: obj-lb-playbook-clause.reorder.x.late-fees-moves-to-risk
rules: [obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down]
case: order
states: []
given:
  - "Vendor MSA" has the section "Risk" with "Liability" (1.1) and "Indemnity" (1.2), then "Payment" with "Late fees" (2.1) and "Invoices" (2.2)
when: Ana carries "Late fees" by its grip and puts it down on "Indemnity"
then:
  - "Risk" reads "Liability" 1.1, "Late fees" 1.2, "Indemnity" 1.3
  - "Payment" holds only "Invoices", now 2.1
  - read back: Ana reopens "Vendor MSA" from the Playbooks list and sees the same order, with "Late fees" in "Risk"
proof: none
```

```example
id: obj-lb-playbook-clause.reorder.x.payment-moves-to-the-top
rules: [obj-lb-playbook-clause.reorder.r.a-carried-section-moves-whole]
case: order
states: []
given:
  - "Vendor MSA" has the sections "Risk" (2 clauses) then "Payment" (2 clauses)
when: Ana carries the heading "Payment" in the clause list and puts it down on "Risk"
then:
  - "Payment" is section 1 with its 2 clauses in their order, and "Risk" is section 2
  - read back: the next reopen of "Vendor MSA" shows "Payment" first, and publishing it stores "Payment" first in the version
proof: none
```

```example
id: obj-lb-playbook-clause.reorder.x.escape-puts-it-back
rules: [obj-lb-playbook-clause.reorder.r.a-move-to-the-same-place-writes-nothing]
case: empty-input
states: []
given:
  - "Vendor MSA" has "Liability" at 1.1
when: Ana carries "Liability" halfway down the sheet and presses Escape
then:
  - "Liability" goes back to 1.1
  - no clause row is written, and the playbook's last updated time does not move
proof: none
```

```example
id: obj-lb-playbook-clause.reorder.x.no-grip-while-searching
rules: [obj-lb-playbook-clause.reorder.r.nothing-is-carried-while-searching]
case: state
states: []
given:
  - Ana has typed "fee" in Search clauses, so only "Late fees" shows
when: Ana looks for a grip on "Late fees"
then:
  - no grip is drawn, and pressing on the clause's heading carries nothing
  - read back: clearing the search shows every clause in its old order
proof: none
```

## 4. Ripple
None: a move changes only the order and the section name its clauses carry; it sets no link, and
every clause stays in its playbook.

## 5. People part way through
None: a clause has no part-way state, and nobody moves through a playbook over time
(obj-lb-playbook-clause/00-about.md, section 4).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-playbook-clause.reorder.k.same-time | same-time | obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself |
| obj-lb-playbook-clause.reorder.k.copy | copy | n/a: a move never copies a clause |
| obj-lb-playbook-clause.reorder.k.outside | outside | n/a: nothing leaves the app |
| obj-lb-playbook-clause.reorder.k.who-may | who-may | obj-lb-playbook.r.every-write-checks-the-editor |
| obj-lb-playbook-clause.reorder.k.time | time | obj-lb-playbook-clause.r.typing-saves-after-700-ms |
| obj-lb-playbook-clause.reorder.k.part-done | part-done | obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails |
| obj-lb-playbook-clause.reorder.k.call-fails | call-fails | obj-lb-playbook-clause.x.a-save-fails |
| obj-lb-playbook-clause.reorder.k.changed-while-open | changed-while-open | obj-lb-playbook-clause.r.another-writer-shows-once-nothing-is-unsaved |
| obj-lb-playbook-clause.reorder.k.input-while-busy | input-while-busy | obj-lb-playbook-clause.r.typing-saves-after-700-ms |
| obj-lb-playbook-clause.reorder.k.empty-input | empty-input | obj-lb-playbook-clause.reorder.r.a-move-to-the-same-place-writes-nothing |
| obj-lb-playbook-clause.reorder.k.deleted-link | deleted-link | obj-lb-playbook.lb-playbook-archive-delete.r.a-save-after-a-real-delete-is-refused |

Two people moving clauses of one playbook at once: each saves its own whole order, so the last save
wins for each clause it writes, and the two orders can mix
(obj-lb-playbook-clause.r.the-browser-writes-clause-rows-itself).

Nothing moves on an archived playbook (obj-lb-playbook-clause.r.an-archived-playbooks-clauses-are-read-only).

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| obj-lb-playbook-clause.reorder.t.grip | screen.playbook-view.drag | Drag to Reorder (the grip's tooltip) | the clause or section moves, and every clause whose number changed is saved | obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down | yes |

## 8. Open questions
None: nothing is open on this page. A save of many rows that fails half way is not undone:
obj-lb-playbook-clause.r.a-save-of-many-rows-stops-where-it-fails.
