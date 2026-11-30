---
id: proof-review.feat.intake-documents.round-3
kind: proof-review
slice: feat.intake-documents
reviewed_by: proof-reviewer-lb1178-r3
round: 3
status: done
---

# Proof review: feat.intake-documents, round 3

Scope: slice.lb-1178-document-delete-and-run-races, rule legal-document.open-in-editor.r.a-documents-file-is-made-once.
Rounds 1 and 2 are kept as feat.intake-documents-review-round-1.md and -round-2.md.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 0 |
| findings, not blocking | 2 |

Rules and journey steps checked: legal-document.open-in-editor.r.a-documents-file-is-made-once, journey.nora-asks-and-legal-delivers step 17.

Round 2 findings: pr2.01 fixed (Ana adds Ben to RQ-1750's deal team on its Deal Team tab in the setup, so legal-request.r.who-may-read-a-request lets him read the request and Open in Word, who_may actor.lawyer, is his; his team is still unnamed, which no longer matters since the deal team reaches him at every level). pr2.02 still open, not blocking (pr3.02).

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.the-first-open-in-word-makes-rq-1750s-folder-once | Ben's later open makes a renamed second NDA file and answers its link; the file is made from v1; the MSA's open makes a second folder; the open writes other request fields | RQ-1750 has no editor folder; F0 and Q0 read first; Ana opens first and keeps Word open, then Ben (now on the deal team), then the MSA; v1 and v2 differ in words and Notices; the folder is read after each press | no: "F1 holds exactly 2 files", the 'two years' and Notices check, "one folder more than F0" and Q0 catch each | pass |
| proof.two-opens-at-once-share-one-file | the second open finds the name taken and makes a renamed copy (the 3-second wait of F-2026-11-30-142222 running out); or it answers the first link but never adds Mia; or it leaves its own orphan file | v1 has no editor file; both calls start within 200 ms and before either answers, and an open takes seconds (folder, upload), so both read "no file" before either writes; then each opens again in turn | no: "both ok, same file", "exactly one NDA file" and "names both Ana and Mia" catch each; a stray second request folder elsewhere on the site is not looked for (pr3.02) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.the-first-open-in-word-makes-rq-1750s-folder-once | not-runnable | Ana's own way onto RQ-1750 is unsaid, and her add of Ben needs her to be the assignee or on the deal team (legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes); it runs if routing assigns RQ-1750 to her | say that RQ-1750 is assigned to Ana | no |
| pr3.02 | proof.two-opens-at-once-share-one-file | missing-state | carried from pr2.02: RQ-1750's editor folder start state is not fixed ("may not exist yet"), and a race that makes a second request folder with a stray NDA file elsewhere on the site is not looked for | open the Northwind MSA in Word first so only the file races, or list the site's folders first and add `stored: the site holds at most one folder more than F0` | no |
