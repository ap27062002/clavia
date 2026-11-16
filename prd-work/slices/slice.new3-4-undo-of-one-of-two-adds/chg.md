---
id: chg.2026-11-16.new3-4-undo-of-one-of-two-adds
kind: change
title: Undoing one of two clauses added at one place glues nothing and leaves no empty line
slice: slice.new3-4-undo-of-one-of-two-adds
status: open
---

# Undoing one of two clauses added at one place glues nothing and leaves no empty line

## 1. Why
Sujal Aggarwal, QA in real Word on the web after #715 (16 Nov 2026): two missing clauses added at
the same place ("Add after 3 Compelled Disclosure") as 3.1 then 3.2. Undoing 3.1 alone glued 3.2
onto section 3's last paragraph (NEW 3); undoing 3.2 alone left an empty paragraph (NEW 4). The
book already says an insert puts a missing clause at the place the run named, "as a clause of its
own after that one" (legal-document.apply-suggestion.r.where-a-missing-clause-goes), and that
Undo of such an insert takes the whole clause back out and leaves the clauses before and after it
as they were (legal-document.undo-suggestion.r.undo-takes-an-insert-out) -- this is a **code**
bug, not a book bug: the book was right, the code did not keep each clause "a clause of its own"
through Undo when two of them shared one place. No book row changes: the one touched row below
keeps its text exactly as the book already has it, so decide-cases and the plan-tasks that follow
this slice can point at the fixed code against the same unchanged rule, the same book id LB-632
(the sibling end-of-document bug) also pointed its own fix at.
legal-document.undo-suggestion.r.undo-takes-an-insert-out and
legal-document.undo-suggestion.r.undo-takes-the-apply-back, the two rules this bug's fix most
directly follows, are also unchanged by this slice; their own sentences are unaffected, so no row
for either is needed here (both are `reads`, not `changes`, in today.md's touched table).

A second, person-reported bug of this same slice (QA, NDA copy C, 16 Nov 2026): a second missing
clause named the same place as one already inserted went in BEFORE it and took its number. Here the
book said nothing at all about two missing clauses sharing one place (not even "a clause of its own
after that one" settles which one goes first) -- this one is a **book** bug. Fixed through write-prd
first, as the owner's rules ask: the new rule
legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds is in the book already
(`chg.2026-11-16.second-add-order`, status `unknown`), with an open question for Apoorva Ankit
whose recommended option is Sujal Aggarwal's call, in chat, 16 Nov 2026: a later add goes after the
clauses already there, with the next number. The code (commit e184b9cb, `afterEarlierAdds` in
`app/src/review/logic/sectionNumbers.ts`) already does the recommended thing, ahead of the PM's
answer, because the bug was live; d.02 below is a `missing-in-book` disagreement, not a `wrong-fact`
one. The new rule's row is `changed` here, not `added`: by the time this chg.md is checked the real
book page already carries it (write-prd ran first, as a book bug must).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.apply-suggestion.r.where-a-missing-clause-goes | changed | part-4-requests/legal-document/apply-suggestion.md | target text kept; the code must keep a clause added at a place "a clause of its own", with its own place, through Undo of another clause added at that same place, in the middle of the document and at its end; why: d.01, gap row rule-differs:legal-document.undo-suggestion.r.undo-takes-an-insert-out.undo-of-one-of-two-adds-at-one-place |
| legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds | changed | part-4-requests/legal-document/apply-suggestion.md | added to the book first, through write-prd (chg.2026-11-16.second-add-order), as a book bug must; status unknown, with an open question (q.legal-document-missing-clause-second-add-order) for Apoorva Ankit; recommended option is Sujal Aggarwal's call; why: d.02, gap row rule-differs:legal-document.apply-suggestion.r.an-inserted-clause-takes-a-number.second-add-at-the-same-place |
| q.legal-document-missing-clause-second-add-order | changed | part-4-requests/legal-document/apply-suggestion.md | added to the book first, through write-prd (chg.2026-11-16.second-add-order); status open, for Apoorva Ankit, recommended option is Sujal Aggarwal's call; why: d.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.new3-4-undo-of-one-of-two-adds
why: two person-reported bugs (NEW 3, NEW 4), undoing one of two clauses added at the same place either glued the surviving clause onto the one before it or left an empty paragraph; the book was already right, the code was wrong. A third, person-reported bug (same slice, 16 Nov): a second missing clause named the same place as one already inserted went in before it and took its number; the book was silent, so it was fixed through write-prd first (chg.2026-11-16.second-add-order), as `legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds`, status unknown
decisions: []
added: []
changed: [legal-document.apply-suggestion.r.where-a-missing-clause-goes, legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds, q.legal-document-missing-clause-second-add-order]
removed: []
```

### part-4-requests/legal-document/apply-suggestion.md, 2. Rules

#### legal-document.apply-suggestion.r.where-a-missing-clause-goes · The card says where the missing clause goes
**When** a missing clause's card shows, **the system shall** show on it the place the run named for the clause (legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause), as "Add after <section number> <title>", and an insert **shall** put the clause there, as a clause of its own after that one; **if** the run named no place, **then** the card **shall** say "Add at the end of the document", and an insert **shall** put the clause at the end of the document, as a clause of its own after the last one.

#### legal-document.apply-suggestion.r.a-second-add-goes-after-earlier-adds · A second missing clause named the same place as one already inserted
**When** a run names the same place for two or more missing clauses (legal-document.run-playbook.r.a-run-names-a-place-for-each-missing-clause), **the system shall** read the card's place as the run named it; whether an insert at that place, when another missing clause from the same run was already inserted there, goes in after the clause or clauses already there, with the next number, or some other way, is not decided.
