---
id: proof-review.every-version-editable.round-11
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-11
round: 11
status: done
---

# Proof review: feat.every-version-editable, round 11

Scope of this round: one new draft row, proof.ana-sends-edited-v1-from-the-send-dialog (PM answer 8B, pm:answers.md:383 "8B"). Every other row of the feature was agreed in earlier rounds and is listed as agreed, not re-read.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 1 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.ana-sends-edited-v1-from-the-send-dialog | (a) the ⋯ dialog offers only the newest: no, "offers v1 and v2" and fail if "offers only v2"; (b) the comparison is offered in the ⋯ dialog: no, checked; (c) v1's file as uploaded is sent: no, the envelope must read "eighteen months" and not "one year"; (d) v2 sent under v1's label: no, "thirty months" and Notices fail it; (e) the send refused only for a session on the version sent: no, Ben's session is on v2 and v1 is sent; (f) the send taken while the session is open: no, screen and stored checks after the refusal; (g) a refusal cached in the open page: no, the second send is made with no reload; (h) only the sent version locked: no, v2 is typed into after the reload and must refuse; (i) the header's Select docs for signature keeps today's "only each document's latest version" (and offers comparisons of documents not out): YES, it passes, see ev11.01 | yes (header path) | fix |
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
| ev11.01 | proof.ana-sends-edited-v1-from-the-send-dialog | wrong-build-passes | 8B and legal-request.r.a-send-starts-two-places-on-any-open-request say that for a document whose versions are all editable any version that is not a comparison may be sent, from both start places. The row reaches the header's Select docs for signature only after the NDA is out, so the only document it can offer there is the Northwind MSA, which has one version (v1) and no comparison. A build whose header dialog keeps today's "only each document's latest version that is not a comparison", or one that lists comparisons of documents that are not out while hiding documents that are out, passes: the MSA has no older version and no comparison to show the miss, and the NDA (whose comparison the row looks for) is out, so its absence from the dialog proves nothing. The fail if "the comparison can be picked in the header's dialog" can never fire against such a build | give the MSA a v2 (Upload a New Version) and a kept comparison "Northwind MSA — v1 vs v2" in the setup; in the header's dialog, Add document must offer the MSA's v1 and v2 and not its comparison; fail if: Add document offers only the MSA's v2, or offers the MSA comparison. (Or, if the PM meant 8B for the ⋯ menu only, say so in the book and drop the header claim from the row) | yes |
