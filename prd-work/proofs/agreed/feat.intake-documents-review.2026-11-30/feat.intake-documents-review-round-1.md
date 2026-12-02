---
id: proof-review.feat.intake-documents.round-1
kind: proof-review
slice: feat.intake-documents
reviewed_by: proof-reviewer-lb1178
round: 1
status: done
---

# Proof review: feat.intake-documents, round 1

Scope: slice.lb-1178-document-delete-and-run-races, rule legal-document.open-in-editor.r.a-documents-file-is-made-once.
No earlier round file exists outside `agreed/`, so this is round 1.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 0 |
| findings, not blocking | 1 |

Rules and journey steps checked: legal-document.open-in-editor.r.a-documents-file-is-made-once, journey.nora-asks-and-legal-delivers step 17.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.the-first-open-in-word-makes-rq-1750s-folder-once | Ben's later open makes a second NDA file (a renamed copy) and answers its link; or the file is made from v1; or the MSA's open makes a second folder | RQ-1750 has no editor folder and F0 and Q0 are read first; Ana opens first and keeps Word open, then Ben opens the same document, then the MSA is opened; v1 and v2 differ in words and Notices | no: "F1 holds exactly 2 files", same file by name and place, the 'two years' and Notices check and the site folder count catch each | pass |
| proof.two-opens-at-once-share-one-file | the second open finds the name taken and makes a renamed copy (or is refused, as QA found); or it answers the first file's link but never adds Mia to the people on it; or it answers the first link and leaves its own orphan file in the folder | v1 has no editor file; Ana's and Mia's calls start within 200 ms and before either answers, and an open takes seconds (folder, upload), so both read "no file" before either writes; then each opens once more in turn to show reuse | no: "both ok with the same file", "exactly one NDA file in the folder" and "names both Ana and Mia" catch each. A folder race (each open making its own request folder) is not fixed by the setup (finding pr1.01) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.two-opens-at-once-share-one-file | missing-state | the setup says RQ-1750's editor folder "may not exist yet", so the row's start state is not fixed, and the expected reads only the folder RQ-1750 points at; a race that leaves a second request folder with a stray NDA file elsewhere on the site is not looked for | say in the setup whether RQ-1750 already has its editor folder (for example, the Northwind MSA was opened in Word first, so the folder exists and only the file races); or, if it has none, list the site's folders first (F0) and add `stored: the site holds at most one folder more than F0` | no |
