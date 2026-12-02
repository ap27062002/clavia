---
id: proof-review.feat.intake-work.round-3
kind: proof-review
slice: feat.intake-work
reviewed_by: proof-reviewer-lb1178-r3
round: 3
status: done
---

# Proof review: feat.intake-work, round 3

Scope: slice.lb-1178-document-delete-and-run-races, rules legal-document.delete.r.a-delete-erases-every-versions-editable-doc
and legal-document.delete.r.goes-ahead-while-a-copy-cannot-be-erased. Rounds 1 and 2 are kept as feat.intake-work-review-round-1.md and -round-2.md.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 0 |
| findings, not blocking | 4 |

Round 2 findings: pr2.01 fixed (api: a Doc API read of H2 as Ana and as Ben is each refused with no words of the NDA, a write of 'test' to H2 as Ben is refused and leaves its words; fail if names it). pr2.02 fixed (Ana adds Ben, a Legal Junior, to RQ-1750's deal team on its Deal Team tab before his upload and comment). pr2.03 still open, not blocking (pr3.02). pr2.04 still open, not blocking (pr3.03).

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-delete-erases-every-versions-doc | the delete empties each doc, or hides its handle from reads only, or erases the newest version's doc only, or removes the row before the erases | three versions each with its own doc, Ana saved words in v1 and v3, H1 to H3 read and seen before the delete; after it the run's step order, the e_artifact_doc count, Doc API reads as two people and a write to H3 are all read | no: "0 records", the 404 reads and the refused write with "still 0 records" catch an emptied doc or a read-only block; the run part catches the order and a newest-only erase | pass |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | the delete stops before the row on the failed v2 erase (QA today), or refuses with "cannot be deleted yet"; or it goes ahead but the Doc API still serves H2 by its handle because H2's record stays | Ben, put on RQ-1750 by Ana through the Deal Team tab, uploads v2, so its doc record is his and only its creator may delete it, so Ana's erase of it fails; a run whose v2 erase does not fail is blocked, not passed; the straight second call checks the row is gone; H2 is read and written through the Doc API as Ana and as Ben (its creator) after the delete | no: the screen, stored and run parts catch the stopping build; the new Doc API part catches a build that keeps serving H2 | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.a-delete-is-refused-while-a-copy-cannot-be-erased | not-runnable | Ana's own way onto RQ-1750 is unsaid, and her add of Ben needs her to be the assignee or on the deal team (legal-activity.legal-intake-change-deal-team.r.the-deal-team-adds-and-the-assignee-or-a-legal-requester-removes); it runs if routing assigns RQ-1750 to her. Same in proof.a-delete-erases-every-versions-doc for her uploads | say that RQ-1750 is assigned to Ana | no |
| pr3.02 | proof.a-delete-is-refused-while-a-copy-cannot-be-erased | weak-expected | carried from pr2.03: "the run ends with no failed step, its v2 erase having failed" reads as a contradiction; "leaves H2's words as they were" names no oracle once the Doc API read is refused; v2 has no saved edit, so "with its saved history" is only "record still there" | say "the v2 erase step answers an error the run catches, and the run's end status is not a failure"; read H2's words from its e_artifact_doc record before and after the write; optionally have Ben save one change in v2 | no |
| pr3.03 | proof.a-delete-is-refused-while-a-copy-cannot-be-erased | wrong-answer | carried from pr2.04: the action still lists RQ-1750's folder though no expected part reads it, and the id still says "refused" | drop the folder listing; rename the id when the slice tasks allow | no |
| pr3.04 | proof.a-delete-erases-every-versions-doc | weak-expected | Ben (Legal Juniors) is not on RQ-1750, so his 404 reads of H1 to H3 would pass for a build that refuses non-members whatever the record; Ana's 404 reads still catch a build that keeps the records, so nothing ships | none needed; optionally put Ben on the deal team so his read means what the rule's "for everyone" says | no |
