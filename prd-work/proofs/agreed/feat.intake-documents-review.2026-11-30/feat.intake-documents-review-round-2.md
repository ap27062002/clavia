---
id: proof-review.feat.intake-documents.round-2
kind: proof-review
slice: feat.intake-documents
reviewed_by: proof-reviewer-lb1178-r2
round: 2
status: done
---

# Proof review: feat.intake-documents, round 2

Scope: slice.lb-1178-document-delete-and-run-races, rule legal-document.open-in-editor.r.a-documents-file-is-made-once.
Round 1 is kept as feat.intake-documents-review-round-1.md.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 1 |
| findings, not blocking | 1 |

Rules and journey steps checked: legal-document.open-in-editor.r.a-documents-file-is-made-once, journey.nora-asks-and-legal-delivers step 17.

Round 1 findings: pr1.01 (two-opens setup says F0 "may not exist yet") still open, not blocking (pr2.02).

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.the-first-open-in-word-makes-rq-1750s-folder-once | Ben's later open makes a renamed second NDA file and answers its link; or the file is made from v1; or the MSA's open makes a second folder | RQ-1750 has no editor folder; F0 and Q0 read first; Ana opens first and keeps Word open, then Ben, then the MSA; v1 and v2 differ in words and Notices | no for those builds: "F1 holds exactly 2 files", the 'two years' and Notices check and the site folder count catch each. But Ben's step cannot be run under a right build (pr2.01) | fix |
| proof.two-opens-at-once-share-one-file | the second open finds the name taken and makes a renamed copy (the F-2026-11-30-142222 3-second wait running out); or it answers the first link but never adds Mia; or it leaves its own orphan file | v1 has no editor file; both calls start within 200 ms and before either answers, and an open takes seconds (folder, upload), so both read "no file" before either writes; Mia is put on RQ-1750 in the setup; then each opens again in turn | no: "both ok, same file", "exactly one NDA file" and "names both Ana and Mia" catch each; a second request folder elsewhere on the site is not looked for (pr2.02) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.the-first-open-in-word-makes-rq-1750s-folder-once | not-runnable | Ben (actor.lawyer, team not named) opens the NDA on RQ-1750, but the setup never puts him on RQ-1750; legal-request.r.who-may-read-a-request lets a Legal person who is not a Legal Admin read only requests shared with them, on whose Deal Team they are, assigned to them, or raised by them, so a right build refuses Ben and the "joins the same file" step cannot run (the sister row seeds "Mia is on RQ-1750"; the same habit leaves Ana's own access unsaid, not blocking since she may be the routed assignee) | name Ben's team and put him on RQ-1750 in the setup the way a user does, for example Ana adds Ben to RQ-1750's Deal Team | yes |
| pr2.02 | proof.two-opens-at-once-share-one-file | missing-state | carried from pr1.01: the start state of RQ-1750's editor folder is not fixed, and a race that makes a second request folder with a stray NDA file elsewhere on the site is not looked for | fix the start (open the Northwind MSA in Word first, so only the file races), or list the site's folders first and add `stored: the site holds at most one folder more than F0` | no |
