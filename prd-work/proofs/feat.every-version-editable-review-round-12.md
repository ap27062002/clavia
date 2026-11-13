---
id: proof-review.every-version-editable.round-12
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-12
round: 12
status: done
---

# Proof review: feat.every-version-editable, round 12

Scope of this round: re-check round 11's finding ev11.01 on proof.ana-sends-edited-v1-from-the-send-dialog (prd/proofs.md:117), which now gives the Northwind MSA a v2 and a kept comparison and reads the header's Add document. Every other row was agreed in earlier rounds and is listed as agreed, not re-read. Book only.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 0 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.ana-sends-edited-v1-from-the-send-dialog | on the fix: (a) the header keeps today's "only each document's latest version that is not a comparison", so Add document offers the MSA's v2 only: no, expected needs v1 and v2 and fail if "offers only the MSA's v2"; (b) the header treats the MSA's comparison (its newest version) as the latest and preselects or offers it: no, "neither comparison is offered anywhere in the dialog or its Add document" and the fail if catch it; (c) the header hides comparisons of documents that are out but lists the MSA's: no, the MSA comparison is named in the fail if; (d) Add document offers v1 but drops v2: no, both must be offered; (e) sending never moves the request to Out for signature, so the header button never shows: no, expected "the header shows Select docs for signature" fails it; (f) the Cancel in the header dialog still writes an envelope for the MSA: no, stored check "the MSA's signing holds no envelope". Rows of round 11's tries (a) to (h) on the ⋯ path are unchanged and still caught. Consistency: the setup makes MSA v1, v2 and "Northwind MSA — v1 vs v2" with a wait, says nobody sends the MSA, and the when, expected and fail if all name the same MSA versions and both comparisons | no | pass |
| proof.a-chat-proposes-into-v2-while-v1-is-on-show | agreed, not re-read | not re-read | pass |
| proof.a-cleared-approval-writes-one-line-and-tells-nobody | agreed, not re-read | not re-read | pass |
| proof.a-closed-tab-after-editing-v1-asks-at-the-next-open | agreed, not re-read | not re-read | pass |
| proof.a-comparison-takes-v1-as-it-stands | agreed, not re-read | not re-read | pass |
| proof.a-delete-erases-every-versions-doc | agreed, not re-read | not re-read | pass |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | agreed, not re-read | not re-read | pass |
| proof.a-delete-removes-each-versions-word-file | agreed, not re-read | not re-read | pass |
| proof.a-file-becomes-the-northwind-nda-and-then-its-v2 | agreed, not re-read | not re-read | pass |
| proof.a-kept-comparison-is-made-again-when-opened | agreed, not re-read | not re-read | pass |
| proof.a-new-version-while-v2-is-on-show-is-v4 | agreed, not re-read | not re-read | pass |
| proof.a-signed-nda-locks-every-version | agreed, not re-read | not re-read | pass |
| proof.a-thread-on-v1-stays-when-v1-is-edited | agreed, not re-read | not re-read | pass |
| proof.a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync | agreed, not re-read | not re-read | pass |
| proof.a-word-edit-clears-v2s-approval | agreed, not re-read | not re-read | pass |
| proof.a-word-session-on-v1-refuses-sending-v3 | agreed, not re-read | not re-read | pass |
| proof.accept-all-on-v1-leaves-v3s-marks | agreed, not re-read | not re-read | pass |
| proof.an-edit-clears-v2s-approval | agreed, not re-read | not re-read | pass |
| proof.an-edited-v1-leaves-as-it-stands | agreed, not re-read | not re-read | pass |
| proof.an-empty-docx-adds-nothing-and-says-why | agreed, not re-read | not re-read | pass |
| proof.an-old-v1-opens-as-its-own-word-copy | agreed, not re-read | not re-read | pass |
| proof.an-untouched-word-session-on-v1-closes-with-no-version | agreed, not re-read | not re-read | pass |
| proof.ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2 | agreed, not re-read | not re-read | pass |
| proof.ana-edits-v1-and-v3-in-one-burst | agreed, not re-read | not re-read | pass |
| proof.ana-edits-v3-twice-in-one-burst-and-once-after | agreed, not re-read | not re-read | pass |
| proof.ana-marks-v1-and-v3-each-their-own | agreed, not re-read | not re-read | pass |
| proof.ana-types-into-v1-in-place | agreed, not re-read | not re-read | pass |
| proof.ben-edits-v2-and-v3-in-word-one-line-each | agreed, not re-read | not re-read | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | agreed, not re-read | not re-read | pass |
| proof.each-download-of-v1-is-a-fresh-copy-for-its-presser | agreed, not re-read | not re-read | pass |
| proof.editing-v1-waiting-for-approval-asks-to-restart | agreed, not re-read | not re-read | pass |
| proof.leaving-v2-after-edits-and-restarting-asks-priya-again | agreed, not re-read | not re-read | pass |
| proof.no-save-as-version-on-any-version | agreed, not re-read | not re-read | pass |
| proof.only-legal-and-priya-while-submitting-add | agreed, not re-read | not re-read | pass |
| proof.priya-reads-the-marks-and-cannot-type | agreed, not re-read | not re-read | pass |
| proof.reconnecting-v1s-word-file-catches-up-in-order | agreed, not re-read | not re-read | pass |
| proof.switching-to-v1-shows-v1s-own-run | agreed, not re-read | not re-read | pass |
| proof.the-first-open-in-word-makes-rq-1750s-folder-once | agreed, not re-read | not re-read | pass |
| proof.the-last-stored-version-keeps-its-live-doc | agreed, not re-read | not re-read | pass |
| proof.two-versions-typed-at-once-meet-no-clash | agreed, not re-read | not re-read | pass |
| proof.v1-opens-as-its-own-word-file | agreed, not re-read | not re-read | pass |
| proof.v1s-word-file-carries-v1s-threads | agreed, not re-read | not re-read | pass |
| proof.v2s-word-file-comes-back-after-v3-came | agreed, not re-read | not re-read | pass |
| proof.v3-keeps-its-own-doc-when-v4-comes | agreed, not re-read | not re-read | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| ev11.01 | proof.ana-sends-edited-v1-from-the-send-dialog | wrong-build-passes | round 11: the header path could not show a "latest only" or comparison-offering build. Now fixed: the MSA has v1, v2 and a kept comparison, and the expected and fail if read the header's Add document for v1 and v2 and no comparison; wrong builds (a) to (d) above fail the row | none | no (fixed) |
| ev12.01 | proof.ana-sends-edited-v1-from-the-send-dialog | weak-expected | the expected gives the wrong reason the header shows Select docs for signature: "since the MSA is neither out nor signed". legal-request.r.a-send-starts-two-places-on-any-open-request (with q.legal-request-signing-header-button-statuses, LB-487) says it shows only while the request is Out for signature, which RQ-1750 becomes when the NDA goes out. The check itself is right; only the stated reason is wrong, and a prover could read it as a rule | change the words to "since RQ-1750 is now Out for signature (the NDA went out)" | no |
