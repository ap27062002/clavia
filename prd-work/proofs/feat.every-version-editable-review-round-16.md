---
id: proof-review.every-version-editable.round-16
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-16
round: 16
status: done
---

# Proof review: feat.every-version-editable, round 16

Scope (closing round): re-check of round 15's r15.01 (prd-work/proofs/feat.every-version-editable-review-round-15.md)
on proof.ana-sends-edited-v1-from-the-send-dialog, and a wrong-build pass on its fix, judged against
legal-document/00-about.md (r.the-signing-lock-covers-every-version, f.locked, f.kind,
r.a-comparison-is-born-as-tracked-changes). The five other draft rows passed round 15 and were not re-read. The other
rows are agreed and were not re-read. Book only; nothing was run.

Status of earlier findings:
- r15.01 (blocking): fixed. After the NDA's send and before the MSA's send the row now checks stored "the MSA's locked
  is still false and its signing holds no envelope", and screen "the MSA redline shows no read-only line above its page,
  takes 'Ana: agreed with Northwind' and reads Saved"; fail if names "the NDA's send locks the MSA, or the MSA redline
  shows a read-only line or refuses the typed note". A lock taken from the request's status now fails the row.
- r15.02 (not blocking, book drift outside the row): not re-checked; it asked for no change to the row.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.ana-types-into-v1-in-place | agreed, not re-read | n/a | pass |
| proof.two-versions-typed-at-once-meet-no-clash | agreed, not re-read | n/a | pass |
| proof.an-edit-clears-v2s-approval | agreed, not re-read | n/a | pass |
| proof.editing-v1-waiting-for-approval-asks-to-restart | agreed, not re-read | n/a | pass |
| proof.ana-marks-v1-and-v3-each-their-own | agreed, not re-read | n/a | pass |
| proof.accept-all-on-v1-leaves-v3s-marks | agreed, not re-read | n/a | pass |
| proof.v1-opens-as-its-own-word-file | agreed, not re-read | n/a | pass |
| proof.v2s-word-file-comes-back-after-v3-came | agreed, not re-read | n/a | pass |
| proof.a-delete-erases-every-versions-doc | agreed, not re-read | n/a | pass |
| proof.a-thread-on-v1-stays-when-v1-is-edited | agreed, not re-read | n/a | pass |
| proof.v1s-word-file-carries-v1s-threads | agreed, not re-read | n/a | pass |
| proof.a-signed-nda-locks-every-version | agreed, not re-read | n/a | pass |
| proof.a-comparison-takes-v1-as-it-stands | agreed, not re-read | n/a | pass |
| proof.a-new-version-while-v2-is-on-show-is-v4 | agreed, not re-read | n/a | pass |
| proof.v3-keeps-its-own-doc-when-v4-comes | agreed, not re-read | n/a | pass |
| proof.a-word-session-on-v1-refuses-sending-v3 | agreed, not re-read | n/a | pass |
| proof.the-last-stored-version-keeps-its-live-doc | agreed, not re-read | n/a | pass |
| proof.an-edited-v1-leaves-as-it-stands | pass, not re-read (passed in round 15) | n/a | pass |
| proof.a-cleared-approval-writes-one-line-and-tells-nobody | agreed, not re-read | n/a | pass |
| proof.a-word-edit-clears-v2s-approval | agreed, not re-read | n/a | pass |
| proof.ana-edits-v1-and-v3-in-one-burst | agreed, not re-read | n/a | pass |
| proof.a-kept-comparison-is-made-again-when-opened | agreed, not re-read | n/a | pass |
| proof.a-delete-removes-each-versions-word-file | agreed, not re-read | n/a | pass |
| proof.a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync | agreed, not re-read | n/a | pass |
| proof.a-chat-proposes-into-v2-while-v1-is-on-show | agreed, not re-read | n/a | pass |
| proof.ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2 | agreed, not re-read | n/a | pass |
| proof.a-file-becomes-the-northwind-nda-and-then-its-v2 | agreed, not re-read | n/a | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | agreed, not re-read | n/a | pass |
| proof.each-download-of-v1-is-a-fresh-copy-for-its-presser | agreed, not re-read | n/a | pass |
| proof.ana-edits-v3-twice-in-one-burst-and-once-after | agreed, not re-read | n/a | pass |
| proof.leaving-v2-after-edits-and-restarting-asks-priya-again | agreed, not re-read | n/a | pass |
| proof.priya-reads-the-marks-and-cannot-type | agreed, not re-read | n/a | pass |
| proof.the-first-open-in-word-makes-rq-1750s-folder-once | agreed, not re-read | n/a | pass |
| proof.an-old-v1-opens-as-its-own-word-copy | agreed, not re-read | n/a | pass |
| proof.an-untouched-word-session-on-v1-closes-with-no-version | agreed, not re-read | n/a | pass |
| proof.reconnecting-v1s-word-file-catches-up-in-order | agreed, not re-read | n/a | pass |
| proof.switching-to-v1-shows-v1s-own-run | agreed, not re-read | n/a | pass |
| proof.no-save-as-version-on-any-version | agreed, not re-read | n/a | pass |
| proof.an-empty-docx-adds-nothing-and-says-why | agreed, not re-read | n/a | pass |
| proof.only-legal-and-priya-while-submitting-add | pass, not re-read (passed in round 15) | n/a | pass |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | agreed, not re-read | n/a | pass |
| proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased | pass, not re-read (passed in round 15) | n/a | pass |
| proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | pass, not re-read (passed in round 15) | n/a | pass |
| proof.a-closed-tab-after-editing-v1-asks-at-the-next-open | pass, not re-read (passed in round 15) | n/a | pass |
| proof.ben-edits-v2-and-v3-in-word-one-line-each | agreed, not re-read | n/a | pass |
| proof.ana-sends-edited-v1-from-the-send-dialog | (a) r15.01's build: every document on RQ-1750 read only while RQ-1750 is Out for signature, instead of the document's own locked flag: no, after the NDA's send Ana types 'Ana: agreed with Northwind' into the MSA redline, and the expected needs no read-only line, the note taken and Saved; the fail if names "the MSA redline shows a read-only line or refuses the typed note"; (b) the NDA's send writes locked true on every document of the request: no, stored 'the MSA's locked is still false' after the NDA's send catches it; (c) the note typed but the MSA send takes the redline as first made: no, the envelope's document must hold 'Ana: agreed with Northwind'; (d) the request-status lock on every document except comparisons, so the MSA's v1 and v2 lock but the redline stays open: passes, but only for a build that singles out comparisons for no reason the book gives (a comparison is edited like any document, legal-document.r.a-comparison-is-born-as-tracked-changes); r15.01's request-status build locks the redline too, so this is not a clear wrong build and no finding; (e) consistency: the note goes into the redline, not the MSA's v1 or v2, so 'nobody edits the MSA's v1 or v2 after the redline is made' and the '30 days' to '45 days' mark still hold; the typing comes after the reload and before Select docs for signature, so the header check and the MSA send still follow; round 15's checks (a) to (e) are unchanged | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
