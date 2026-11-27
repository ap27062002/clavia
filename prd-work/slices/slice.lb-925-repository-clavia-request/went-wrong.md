---
slice: slice.lb-925-repository-clavia-request
---

# What went wrong in each skill's run

| skill | step | todo |
|---|---|---|
| check-today | C10 | todo.837309 |
| decide-cases | - | none |
| make-decisions | - | none |
| plan-tasks | - | none |
| write-prd | Way 2 step 4 (carry-in), reviewer: the LB-925 book error below | todo.638417 |

## Book error found by the PM's answer (2026-11-19)

Hitansh Chandra answered q.legal-repository-document-who-may-not-open-its-request on Atlas LB-925
(comment e_6afeeccb98a13c0e2a78f408): pm:answers.md "only a legal admin can see every request". The
book said the opposite: legal-request.r.who-may-read-a-request let every lawyer and legal admin read
every request. Class: book error (the book was wrong, not the code). Fixed through write-prd under
dec.2026-11-19.only-a-legal-admin-reads-every-request.

| what | step that should have caught it | why it did not |
|---|---|---|
| "a person who is the attorney" (pm:answers.md, 2026-10-31) was written as "legal, a lawyer or a legal admin, reads every request, not only whoever it is assigned to" | write-prd Way 2 step 4, the carry-in of a PM answer: the rule must say the answer, no more | the carry-in widened "the attorney" to every lawyer, a permission (one-way door), and wrote the widening as decided instead of asking |
| the same widening survived review | write-prd Way 2 step 5, the fresh reviewer: "rules that say more than their PM quote" | no reviewer compared the rule's "every request" with its quote, which names one attorney per request |
| on 2026-11-01 the role matrix said a Junior views "only their requests", on either team, and the rule kept "every lawyer reads every request" beside it | write-prd "Carrying a decision into the rows": search the whole page for the old value | dec.2026-11-01.teams-and-roles-decide-visibility called itself a widening that "reverses nothing", so nobody checked that a Legal Junior seeing every request contradicted "Junior > view only their requests" |
| make-decisions (this slice) asked the PM with "nobody today" as the recommended option | make-decisions, its question's premise check | the question took the rule as true and did not flag the conflict with the role matrix as a likely book error |

Brothers hunted in the book: finding F-2026-11-19-925102 (prd-work/findings/part-4-requests.md)
lists what was fixed (actors, the legal-comment read rule, the example
legal-request.x.the-three-groups-who-may-read, the notes on the two 2026-11-01 decisions) and the
five places still resting on "legal reads every request". The open question left on
prd/part-4-requests/legal-request/00-about.md is q.legal-request-what-sharing-a-request-with-a-lawyer-means.
The reportee question of the old branch is not asked: Apoorva Ankit settled it on 2026-11-23
(dec.2026-11-23.a-level-narrows-which-requests-a-person-reads, a Senior adds their reportees').

| write-prd | Way 2 step 4 (carry-in), reviewer | todo.638417 |
| write-prd | Way 2 step 4 (carry-in) | todo.230739 |
| write-prd | Way 3 step 2, sibling slice on the same rules | todo.931567 |

## Rebase onto main (2026-11-25)

The branch's book work was cut on an older main and was re-applied by hand after a bad conflict
merge. Main had, in the meantime, answered the same question for LB-926
(q.legal-repository-document-may-a-junior-read-every-request, F-2026-11-19-726404) and agreed its own
three Request proof rows. Kept main's rule ids, question and rows; the branch's duplicate question
(q.legal-request-does-every-legal-role-read-every-request) and rows were not re-added. Two slices
working the same rules on one day, each with its own question and rows, is the miss: no step
looked for a sibling slice on the same rules before asking the PM or writing rows (todo.931567).
| write-prd | Way 3 step 2 (change note) and make-decisions question | todo.931567 |
