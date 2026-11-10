---
slice: slice.legal-request-working-card-every-wait
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; it wrote no decision and no question of this slice)
---

# Decision review, round 1: slice.legal-request-working-card-every-wait

| measure | count |
|---|---|
| outcomes checked | 17 |
| reference quotes opened | 30 |
| two-way doors re-tested | 1 |
| pre-mortems written | 2 |

## Findings
| id | outcome | finding | severity (blocking/minor/none) | fix |
|---|---|---|---|---|
| dr.1 | one-way door | DocuSign can send the envelope and Signing then refuse it; Try again would send real people a second one | blocking | fixed: EnvelopeAlreadyOut, no Try again on that card; raised in findings.md and questions.md for the PM |
| dr.2 | Try again is the same send | the picks were worked out afresh, so a new version could go under the old card's words; an empty pick did nothing | blocking | fixed: the picks are kept at the first press; if they moved on, nothing is sent and the form comes back with a toast |
| dr.3 | no failure vanishes | after a refused Add and Close the file stayed in the uploader, so picking it again answered nothing and ticked an empty run; Try again after an upload failure dropped later files | blocking | fixed: Close removes what was not added; Try again clears the uploader first; an empty answer is a toast |
| dr.4 | nothing ticked that is not done | steps the app is told about were ticked by the timer | blocking | fixed: `hold` on WorkRun; Uploading and Creating the request stay until told; Try again now keeps the red step |
| dr.5 | Try again's target | Submit's Try again read the request from the current view | minor | fixed: the request id is kept in the run |
| dr.6 | files after a failure | Close dropped later files with no message; the upload-failure branch did not re-read | minor | fixed: a toast says how many; re-read added |
| dr.7 | scope of "4> yes" | it was asked about Compare; the slow line is on every wait | minor | not changed: raised in questions.md |
| dr.8 | scope of "3> dummy for all" | read as Compare's two counts | minor | not changed: raised in questions.md |
| dr.9 | rule against its parts | the general rule promised a hold, Close and a red step on every wait | minor | fixed in the book |
| dr.10 | first read's words | the card shows on each fresh open, and briefly before a refusal | minor | fixed in the book |
| dr.11 | proofs | the rows have no proofs.md row, as with every rule on the page | minor | not changed: vitest and the tester's steps are the check |

## Pre-mortems
- A long call times out at the gateway while the server finishes it. The card goes red, Try again makes a second comparison or version. The old toast did not invite it. Raised in questions.md.
- Paced ticks and dummy counts read as work done, in a legal product: Checking approval rules · none, 14 clauses. Raised in questions.md.

## Verdict
fix, then pass: round 1 said fix, on dr.1 to dr.4. All four are fixed in this PR, with tests for the step logic and the send's marker. The fixes were checked by the author with tsc and vitest; no second review round ran, and no browser check has run.
