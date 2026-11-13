---
id: proof-review.every-version-editable.round-15
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-15
round: 15
status: done
---

# Proof review: feat.every-version-editable, round 15

Scope: the draft rows the feature check reaches (6 rows with status draft in prd/proofs.md). Re-check of round 14's
r14.01 and r13.02 (prd-work/proofs/feat.every-version-editable-review-round-14.md) on the two rows they name, and a
wrong-build pass on the two signing rows rewritten for LB-595, judged against legal-document/download.md
(r.an-edited-older-version-leaves-as-it-stands), legal-document/00-about.md (r.the-signing-lock-covers-every-version,
f.locked), legal-document/reclaim-as-version.md (r.a-session-on-any-version-refuses-the-send),
legal-request/00-about.md (r.a-send-starts-two-places-on-any-open-request) and screens/part-4-requests.md. The two
request-delete rows passed in round 13 and were not re-read. The other rows are agreed and were not re-read. Book only;
nothing was run.

Status of earlier findings:
- r14.01 (blocking): fixed. Ben edits v1 and closes his tab before Priya approves v3; after the approval v1 must still
  hold Ben's mark and Ben's last open must show the dialog naming v1; fail if names "Priya's approval of v3 clears Ben's
  mark on v1".
- r13.02 (not blocking): fixed. The expected now drops "file" and says the pick-time file is inside Q0.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 4 |
| proofs with a wrong build tried | 4 |
| rules and journey steps checked against their row | 6 |
| findings, blocking | 1 |
| findings, not blocking | 1 |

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
| proof.an-edited-v1-leaves-as-it-stands | (a) the send takes v1's file as uploaded: no, the envelope's document must read 'eighteen months' and fail if names 'one year'; (b) the dropdown pick ignored and the newest sent: no, the envelope must name v1 only and must not read 'thirty months'; (c) only the sent version locked: no, v2 must show the read-only line after the reload and take no 'x'; (d) download and Outlook attach the uploaded file: no, both must read 'eighteen months'; (e) a lock taken from the request's status rather than the document: passes here (one document only), but see r15.01 on the sibling row | no | pass |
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
| proof.only-legal-and-priya-while-submitting-add | (a) r13.02: a right build keeps the file the form stored when Priya picked Empty Paper.docx (feature-intake-submit.md:29): no longer fails, the expected now says "no row or doc names Empty Paper.docx (the file the form stored when Priya picked it is inside Q0 and is not counted against the submit)"; (b) the failing submit leaves the Mutual NDA first draft's editable doc or stored file: no, the counts against Q0 catch it; (c) Add called per paper as Priya after the request is made: no, the run part and the refused Priya call catch it; (d) the forged call with Ana's name taken: no, api and stored parts catch it | no | pass |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | agreed, not re-read | n/a | pass |
| proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased | pass, not re-read (passed in round 13) | n/a | pass |
| proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | pass, not re-read (passed in round 13) | n/a | pass |
| proof.a-closed-tab-after-editing-v1-asks-at-the-next-open | (a) r14.01's build: the answer path of Legal Document \| Approval writes the version list back with every mark cleared when Priya approves v3: no, Ben now edits v1 and closes his tab before Priya approves v3, and the expected needs v1's entry to still hold Ben's mark after the approval and Ben's last open to show the dialog naming v1; (b) the answer clears no mark at all: no, v3's entry must hold no mark after the approval (Ana's mark from her v3 edit was standing) and Ana's last open shows no dialog; (c) r13.03/r13.04 builds (one slot per version, a new mark per close, Keep it clears everyone's mark, Restart approval clears v3's mark): no, unchanged checks still catch each; (d) the mark kept in the browser only: no, B2 never opened the app and still shows the dialog | no | pass |
| proof.ben-edits-v2-and-v3-in-word-one-line-each | agreed, not re-read | n/a | pass |
| proof.ana-sends-edited-v1-from-the-send-dialog | (a) the dropdown offers only the newest or leaves out comparisons: no, both dropdowns must offer v1, v2 and the comparison; (b) the Word refusal looks only at the picked version: no, Ben is on v2 and Ana picks v1, and the send must be refused; (c) the refused send still writes the envelope or the lock: no, stored after the refusal catches it; (d) the comparison sent as first made: no, its document must hold 'Ana: agreed with Northwind'; (e) only v1 locked: no, v2 must show the read-only line and take no 'x'; (f) the lock taken from the request's status (read only on every document while RQ-1750 is Out for signature) instead of from the NDA's own locked flag: yes, the MSA is never checked for being editable after the NDA goes out, and the MSA's send does not need it to be editable, so a build that locks the MSA's versions too passes | yes for (f) | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| r15.01 | proof.ana-sends-edited-v1-from-the-send-dialog | wrong-build-passes | the rule locks "every version of that document" (legal-document.r.the-signing-lock-covers-every-version; f.locked is "one flag for the whole document"). A build that makes every document read only while the request is Out for signature, instead of reading the document's own locked flag, passes: after the NDA goes out RQ-1750 is Out for signature, the MSA's v1 and v2 are then never checked for being editable, and the MSA comparison's send does not need them editable. proof.an-edited-v1-leaves-as-it-stands has one document, so it cannot catch it either | after the NDA's send (before the MSA send, so the MSA redline is unchanged), add: stored: the MSA's locked is still false; screen: after the reload Ana picks the MSA's v2 and its page shows no 'Out for signature or signed, so it is read only.' line (or have her type into the MSA's v1 and check it takes the text, and say the redline is read as it stands after that); fail if: the NDA's send locks the MSA or shows the MSA read only | yes |
| r15.02 | proof.ana-sends-edited-v1-from-the-send-dialog | wrong-answer | book drift, not the row: legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send refuses the send while a session is open on "any version ... the one being sent or another", but legal-document.download.r.an-edited-older-version-leaves-as-it-stands says refused "while that version is open in Word" and legal-request.r.a-send-starts-two-places-on-any-open-request says "while the picked version is open in Word". The row (Ben on v2, Ana sends v1, refused) follows the reclaim rule; a build following the other two sentences fails the row | no change to the row; fix the two sentences through write-prd to say "while any version of that document is open in Word", matching the reclaim rule (or log it in prd-work/findings.md) | no |
