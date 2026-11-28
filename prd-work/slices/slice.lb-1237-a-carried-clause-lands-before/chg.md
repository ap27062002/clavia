---
id: chg.2026-11-28.lb-1237-a-carried-clause-lands-before
kind: change
title: A carried clause lands just before the clause under the pointer
slice: slice.lb-1237-a-carried-clause-lands-before
status: open
skill_version: git:37cdd11a5 files:882d9a07
---

# A carried clause lands just before the clause under the pointer

## 1. Why
LB-1237 (automated QA run, 2026-11-28): a clause carried in the sheet and put down on a clause landed
after it when the pointer was on that clause's lower half, or after the sheet moved under the hand.
The book is right (obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down: just
before the clause under the pointer, in that clause's section). The sheet picks the slot by each row's
middle (t.01, t.03, t.04, t.07, d.01). This is a code error: the book text is kept, and the code
follows it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down | changed | part-2-playbooks/obj-lb-playbook-clause/reorder.md | the book text is kept; the code follows it: the row under the pointer (the first whose bottom is still below it) is the stop, so the clause lands just before it; why: t.01, t.03, d.01 |
| obj-lb-playbook-clause.reorder.x.late-fees-moves-to-risk | changed | part-2-playbooks/obj-lb-playbook-clause/reorder.md | the book text is kept; the code follows it: "Late fees" put down anywhere on "Indemnity" reads 1.2, before "Indemnity" 1.3, and a reload keeps it; why: t.03, t.06, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-28.lb-1237-a-carried-clause-lands-before
why: a carried clause put down on the lower half of a clause landed after it; the book text is kept, and the sheet now takes the row under the pointer as the stop
decisions: []
added: []
changed: [obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down, obj-lb-playbook-clause.reorder.x.late-fees-moves-to-risk]
removed: []
```

### part-2-playbooks/obj-lb-playbook-clause/reorder.md, 2. Rules

#### obj-lb-playbook-clause.reorder.r.a-carried-clause-lands-where-it-is-put-down · A carried clause lands just before the clause it is put on, in that clause's section
**When** an editor puts a carried clause down, **the system shall** place it just before the clause under the pointer, in that clause's section; over a section's heading, at the end of the section before it, or at the start of the first section; past the last row, at the end of the last section. The clause takes the name of the section it lands in, and the clauses are numbered again and saved.

### part-2-playbooks/obj-lb-playbook-clause/reorder.md, 3. Examples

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
