---
id: chg.2026-11-16.g6-an-added-clause-takes-its-number
kind: change
title: an added clause after a section with no numbered clauses is the next section, with a heading (G6)
slice: slice.g6-an-added-clause-takes-its-number
status: open
skill_version: git:c887d863 files:882d9a07
---

# An added clause after a section with no numbered clauses is the next section, with a heading (G6)

## 1. Why
Sujal Aggarwal, QA, real Word on the web, 16 Nov 2026 (case G6, no Atlas ticket). On the Mutual NDA
(typed numbers), "Add after 3 Compelled Disclosure" (no numbered sub-clause of its own) inserted
"3.1 This Agreement…", a part of section 3 with no heading; the book
(legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number) wants a heading with the next
number at that clause's level, in that clause's style ("4. Term and Survival"). On the MSA, "Add
after 5 Payment Terms" inserted right under the heading as a second "5.1": a typed "8.1" paragraph
inside section 5 was read as the section's own end, so the add landed before 5.1 instead of after
5.2. The book already says an inserted clause "shall give it a heading with the next number at that
clause's level, in that clause's style" — this is a **code** bug, not a book bug: the book was
right, the code did not follow it for a section with no numbered clause of its own, or where a
deeper number sits inside the section but outside the reach the old code used to find the section's
end. No book row changes: the one touched row below keeps its text exactly as the book already has
it, so decide-cases and the plan-tasks that follow this slice can point at the fixed code against
the same unchanged rule.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it for a section with no numbered clause of its own (the next section, with a heading), and where a deeper number sits inside the section but outside the old section-end test's reach; why: d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.g6-an-added-clause-takes-its-number
why: G6, an added clause after a section with no numbered clauses of its own did not get the next section's number with a heading, and a deeper number typed inside a section ended it early; the book was already right, the code was wrong
decisions: []
added: []
changed: [legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number]
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number · What number an inserted clause takes
**When** a missing clause is inserted after a numbered clause, **the system shall** give it a heading with the next number at that clause's level, in that clause's style; where Word numbers the clauses itself, the later numbers **shall** move up by one as Word moves them; where the numbers are typed, the clauses after it **shall** keep their typed numbers, and nothing else in the document **shall** change.
