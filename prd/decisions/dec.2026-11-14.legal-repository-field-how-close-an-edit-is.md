---
id: dec.2026-11-14.legal-repository-field-how-close-an-edit-is
kind: decision
title: How close an edit must stay to keep highlighting is a text similarity of 70% or more
status: agreed
---

# How close an edit must stay to keep highlighting is a text similarity of 70% or more

## 1. Question
`legal-repository-field.r.an-edited-value-highlights-only-while-close` says an edited custom
field keeps highlighting its source passage only while the value stays close to what was read.
`q.legal-repository-field-how-close-an-edit-is` asks how close is close. This is the book's own
question on that rule, not a new question this slice raised; `hp.closeto-vs-70-percent`
(`slice.legal-repository-field-highlight`'s own hard-parts.md) flagged that the server's shipped
`closeTo` formula (equal once normalised, or one value containing the other, or a bounded
Levenshtein distance) is not literally "a text similarity of 70% or more," and asked whether the
PM's recommended wording is still the right one to keep now that the formula is known.

## 2. Choice

```decision
id: dec.2026-11-14.legal-repository-field-how-close-an-edit-is
question: How close must an edited value stay to the value read for the passage to keep highlighting?
options: [a text similarity of 70% or more between the edited value and the value read; the same words in any order; any edit stops the highlight]
chosen: a text similarity of 70% or more between the edited value and the value read
reason: the PM team, the reference for this new app, already answered this exact question with this exact wording
door: two-way
decided_by: person: Sujal Aggarwal, 2026-11-14
date: 2026-11-14
answers: [q.legal-repository-field-how-close-an-edit-is]
cases: [hp.closeto-vs-70-percent]
changes: [legal-repository-field.r.an-edited-value-highlights-only-while-close]
keeps_today: the book's rule already reads this way (status: decided, this same answer); this page only records, for slice.legal-repository-field-highlight's own make-decisions step, that the question hp.closeto-vs-70-percent routes to is already settled by the person, so no new wording is picked and nothing in the book changes
reference: pm:answers.md "a text similarity of 70% or more between the edited value and the value read"
reference_option: a text similarity of 70% or more between the edited value and the value read
door_tests:
- stored data: no, nothing new is stored; this records an existing answer
- people part way: no, a custom field has no part-way state
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the one page open
- money: no, nothing is charged
- law or privacy: no, no personal data is newly shown
- permissions: no, the same people may view and edit a custom field
```

## 3. Why

This question was already answered by a person before this slice existed:
`legal-repository-field/00-about.md`'s own question block for
`q.legal-repository-field-how-close-an-edit-is` is already answered (Sujal Aggarwal, 14 Nov 2026),
and `prd-work/pm/answers.md` carries his row for it; the answer is quoted once, in section 2.

`slice.legal-repository-field-highlight`'s own `hard-parts.md` (`hp.closeto-vs-70-percent`, found
by the code finder) noticed that the server's shipped `closeTo` formula
(`be:backend/entities/WORKFLOW_DEFINITION/6af6f0d72b51f02afcc908f1_8.json`) does not literally
compute a percentage-similarity score, and routed that finding at this exact question rather than
inventing a new one, since the book already asks it. make-decisions (S3) must give every open
question one outcome; this page is that outcome, and it is a person's book decision reused, not a
fresh two-way pick by an agent. No agent re-decides the wording here: the person's answer stands,
unchanged, exactly as they gave it. The mismatch between that wording and the shipped formula is
real (see `hp.closeto-vs-70-percent`'s own evidence) and is left for the PM team to revisit on
their own schedule — an agent correcting the book's words to match the code, on its own authority,
would be overriding a person's already-recorded choice, which this skill never does.
