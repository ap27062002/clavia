---
id: proof-review.feat.intake-work.round-2
kind: proof-review
slice: feat.intake-work
reviewed_by: proof-reviewer-lb1178-r2
round: 2
status: done
---

# Proof review: feat.intake-work, round 2

Scope: slice.lb-1178-document-delete-and-run-races, rules legal-document.delete.r.a-delete-erases-every-versions-editable-doc
and legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased. Round 1 is kept as feat.intake-work-review-round-1.md.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 2 |
| findings, not blocking | 2 |

Round 1 findings: pr1.01 fixed (stored: 0 e_artifact_doc records for H1 to H3; api: Doc API read as Ana and Ben answers 404, write of 'test' to H3 answers 404 and makes no record). pr1.02 fixed in its main point: the setup now forces an erase failure (Ben uploads v2, whose doc record only its creator may delete, per F-2026-11-30-927783) and marks the row blocked when that erase does not fail; the stale 405 setup sentence is gone; H2's record kept is checked. Its second half (no app call opens the copy that stays) is still not checked: pr2.01. pr1.03 fixed (the W1 part is gone).

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-delete-erases-every-versions-doc | the delete empties each doc, or hides its handle from reads only, or erases the newest version's doc only, or removes the row before the erases | three versions each with its own doc, Ana saved words in v1 and v3, H1 to H3 read and seen before the delete; after it the run's step order, the e_artifact_doc count, Doc API reads as two people and a write to H3 are all read | no: "0 records", the 404 reads and the refused write with "still 0 records" catch an emptied doc or a read-only block; the run part catches the order and a newest-only erase | pass |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | the delete stops before the row on the failed v2 erase (QA today), or refuses with "cannot be deleted yet"; or it goes ahead but the Doc API still serves H2 by its handle, since H2's record stays | Ben uploads v2 so its doc record is his and only its creator may delete it, so Ana's erase of it fails; a run whose v2 erase does not fail is blocked, not passed; the straight second call checks the row is gone | the stopping build: no, the screen, stored and run parts catch it. The build that keeps serving H2 through the app's Doc API: yes, nothing reads H2 through an app call after the delete (pr2.01). Ben's upload also cannot run under a right build (pr2.02) | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.a-delete-is-refused-while-a-copy-cannot-be-erased | weak-expected | the rule says after the delete "nobody can open its copies from the app", and its example "no screen or call of the app opens any of the three versions' editable docs"; H2's record is kept by design, and the row checks only that no legal_document row names H2, so a Doc API that answers any handle whose record exists still serves v2's words to Ben (its creator) or Ana, and the row passes | add `api: a Legal Document \| Doc API read of H2 as Ana and as Ben is refused and returns no words of the NDA; a Doc API write of 'test' to H2 as Ben is refused and H2's saved words are unchanged`; fail if: "the app's Doc API reads or writes H2 after the delete" | yes |
| pr2.02 | proof.a-delete-is-refused-while-a-copy-cannot-be-erased | not-runnable | the erase failure rests on Ben (Legal Juniors) uploading v2 and posting C1 on RQ-1750, but the setup never puts him on RQ-1750; a Junior reads only the requests he is on (legal-request.r.roles-widen-who-may-read), so a right build refuses his upload and the row is blocked forever | put Ben on RQ-1750 in the setup the way a user does, before his upload, for example Ana adds Ben to RQ-1750's Deal Team (Ana's own access is unsaid too, not blocking: she may be the routed assignee) | yes |
| pr2.03 | proof.a-delete-is-refused-while-a-copy-cannot-be-erased | weak-expected | "the run ends with no failed step, its v2 erase having failed" reads as a contradiction; and the rule keeps the copy "with its saved history", but v2 has no saved edit, so "record still there" is all that is checked | say "the v2 erase step answers an error the run catches, and the run's end status is not a failure"; optionally have Ben save one change in v2 and read H2's saved words back inside the platform | no |
| pr2.04 | proof.a-delete-is-refused-while-a-copy-cannot-be-erased | wrong-answer | the action still says "lists RQ-1750's folder" though no expected part reads it since pr1.03, and the id still says "refused" | drop the folder listing; rename the id when the slice tasks allow | no |
