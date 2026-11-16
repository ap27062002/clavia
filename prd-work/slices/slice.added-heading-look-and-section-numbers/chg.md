---
id: chg.2026-11-16.added-heading-look-and-section-numbers
kind: change
title: a clause's own number shown once, a bulleted clause's number found, an added clause's number shown, an added heading's look copied
slice: slice.added-heading-look-and-section-numbers
status: open
---

# A clause's own number shown once, a bulleted clause's number found, an added clause's number shown, an added heading's look copied

## 1. Why
Sujal Aggarwal, QA, real Word on the web, 16 Nov 2026 (Mutual NDA; no Atlas ticket). Four places
where the review list and an insert did not follow the book's own rules:
1. A clause's title already opening with its own number ("6. No Warranty") got the number put in
   front again, so the row read "6 6. No Warranty" / "7 7. Remedies" — against
   `legal-document.run-playbook.r.a-clause-shows-its-section-number`, which wants the document's
   number shown before the title, not a second copy of a number the title already carries.
2. An added section's heading ("8. Indemnification and Liability") went in styled like the body
   wording it followed, not like the heading it is the next of — against
   `legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number`, which wants the new
   heading "in that clause's style".
3. An added missing clause's card showed no section number at all once it was inserted, because a
   missing clause's own wording was never looked up — against
   `legal-document.run-playbook.r.a-clause-shows-its-section-number` again: a clause no longer
   missing from the document should show the number the document now gives it.
4. A clause starting at the 4th or later bullet under a numbered clause showed no number, because
   the look-back of 3 paragraphs counted bullets as steps and ran out before reaching the list's
   own number line — the same rule, for the same reason: the document does show a number for that
   clause (the list's own), and the code did not find it.
Both book rules were already right; the code did not follow them. No book row changes: both rows
below keep their text exactly as the book already has it, so decide-cases and the plan-tasks that
follow this slice can point at the fixed code against the same unchanged rules.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.a-clause-shows-its-section-number | changed | part-4-requests/legal-document/run-playbook.md | target text kept; the code must follow it for a title that already opens with its number (show it once), for a clause several bullets into a list (the look-back must skip bullets), and for an added clause once it is in the document (look up its own number); why: d.01, d.03 |
| legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must follow it for the heading's style ("in that clause's style" means the look of the heading paragraph it follows, not the look of the wording paragraph it follows); why: d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.added-heading-look-and-section-numbers
why: a clause's number shown twice when its title already carried it, an added heading styled like body text, an added clause's own number never looked up, and a clause several bullets deep never found its section's number; the book was already right in both rules, the code was wrong
decisions: []
added: []
changed: [legal-document.run-playbook.r.a-clause-shows-its-section-number, legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number]
removed: []
```

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.a-clause-shows-its-section-number · Each clause in the review list shows its section number
**While** a run's list is on show, **the system shall** show before each clause's title the section number the document shows for that clause (for example 9.2), as Word numbers it or as it is typed at the start of the clause or of its heading; a clause missing from the document, or one whose place is not found, **shall** show no number. In a request document's side pane no number shows until the live doc carries Word's numbering (f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes). For now only the review list shows it, not Clavia's chat replies.

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number · What number an inserted clause takes
**When** a missing clause is inserted after a numbered clause, **the system shall** give it a heading with the next number at that clause's level, in that clause's style; where Word numbers the clauses itself, the later numbers **shall** move up by one as Word moves them; where the numbers are typed, the clauses after it **shall** keep their typed numbers, and nothing else in the document **shall** change.
