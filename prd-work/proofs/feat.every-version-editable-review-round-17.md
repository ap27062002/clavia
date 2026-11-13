---
id: proof-review.every-version-editable.round-17
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-17
round: 17
status: done
---

# Proof review: feat.every-version-editable, round 17

Scope: the six draft-or-stale rows about the Word sync pause (dec.2026-11-11.word-sync-pause-shows-instructions):
proof.one-expired-sign-in-pauses-word-on-rq-1750-and-rq-1760, proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it,
proof.ben-is-told-to-ask-a-legal-admin-and-priya-sees-no-popup, proof.check-again-catches-up-the-nda-then-the-msa,
proof.check-again-keeps-the-popup-open-for-the-msa-it-cannot-read, and proof.reconnecting-v1s-word-file-catches-up-in-order
(rewritten; P24 reports it stale, as expected, until agree runs again), plus the screen.request-page lines of the states
table that name them. Judged against legal-document/reconnect-editor.md (all seven rules and six examples),
legal-document/open-in-editor.md (r.word-sync-signs-in-through-one-workspace-connection, r.an-expired-sign-in-pauses-every-session,
x.one-expired-sign-in-pauses-every-document), the decision, screens screen.request-page.reconnect-editor and
screen.request-page.word-paused-band, legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes, and
journey.ben-works-a-document-in-word steps 8 and 9. The other rows were agreed or passed in earlier rounds and were not
re-read. Book only; nothing was run. feature_proofs.py check: P20 to P23, P25, P26 at 0; P24 1 (the rewritten row).

States table: screen.request-page normal names all six rows except the keeps-open row; error names the reconnecting row,
the Mia row and the keeps-open row (the band and the "still paused" line with a reason); deleted-item names the keeps-open
row (the MSA v2's Word file is gone from SharePoint). All reach the state they are listed for. No finding.

Earlier findings: round 16 had none open. These rows are new or rewritten since, so no earlier finding applies to them.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 12 |
| findings, blocking | 4 |
| findings, not blocking | 3 |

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
| proof.an-edited-v1-leaves-as-it-stands | pass, not re-read (passed earlier rounds) | n/a | pass |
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
| proof.switching-to-v1-shows-v1s-own-run | agreed, not re-read | n/a | pass |
| proof.no-save-as-version-on-any-version | agreed, not re-read | n/a | pass |
| proof.an-empty-docx-adds-nothing-and-says-why | agreed, not re-read | n/a | pass |
| proof.only-legal-and-priya-while-submitting-add | pass, not re-read (passed earlier rounds) | n/a | pass |
| proof.a-delete-is-refused-while-a-copy-cannot-be-erased | agreed, not re-read | n/a | pass |
| proof.a-request-delete-is-refused-while-a-copy-cannot-be-erased | pass, not re-read (passed earlier rounds) | n/a | pass |
| proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | pass, not re-read (passed earlier rounds) | n/a | pass |
| proof.a-closed-tab-after-editing-v1-asks-at-the-next-open | pass, not re-read (passed earlier rounds) | n/a | pass |
| proof.ben-edits-v2-and-v3-in-word-one-line-each | agreed, not re-read | n/a | pass |
| proof.ana-sends-edited-v1-from-the-send-dialog | pass, not re-read (passed in round 16) | n/a | pass |
| proof.reconnecting-v1s-word-file-catches-up-in-order | (a) Check again that replays Word-side items first, then Clavia-side: no, the run must carry 'A first' (Word), 'B second' (Clavia), then the Term edit (Word); (b) Clavia side first: no, same run part; (c) catch-up that lands on the newest version v3: no, v3's doc must stay at R3 with no thread; (d) catch-up that clears the band in the store but not on screen, or the reverse: no, screen 'band is gone'; (e) catch-up that runs on page open with no Check again: not caught by an expected part, but the rule says Check again starts it and the row presses it, so a build that also catches up earlier still carries everything in order; no finding; (f) a catch-up that writes the request's own fields: no, Q0 | no | pass (one wording note, r17.07) |
| proof.one-expired-sign-in-pauses-word-on-rq-1750-and-rq-1760 | (a) sync through each person's own Microsoft sign-in: no, their sign-ins stay valid so nothing pauses, and the run part names the one test connection on every step; (b) a connection per request: no, revoking the one test connection would not pause both requests, and the request rows store none; (c) only the session that met the expiry pauses: no, all three must be paused; (d) pause marked as a clash or a failed sync: no, run part and fail if; (e) every version of the document marked paused, opened or not: no, the NDA's v2 and the MSA's v1 must hold none; (f) a band drawn only on a request someone has opened since the expiry: no, nobody opens RQ-1760 before Mia, and its row must show the band; (g) Word-side lines lost at the pause: no, the files must still hold them; (h) band text: v1 and v3 named (v1 not newest; v3 not the only one open), the MSA's v2 unnamed (only one open, newest), as the band rule says | no | pass |
| proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | (a) a Reconnect button that opens the platform's connect-a-new-connection popup: no, the label check catches 'Reconnect'; (b) the same control labelled 'Fix sync': passes, Mia never presses it and the label check does not match (r17.01); (c) one generic popup for everyone, 'a legal admin renews it in Connections; anyone else asks a legal admin': passes this row and the Ben row (r17.02); (d) a popup that opens only on page load and never for a document that pauses later in the same visit: passes, no row pauses a second document mid-visit (r17.03); (e) What to do that does nothing: no; (f) a popup that reopens by itself after Close: no, tab switch and 30 seconds; (g) Check again that closes the popup while v1 is still paused: no, it must stay open with 'still paused' and the NDA's reason; (h) a band not kept after reload: no | yes, (b), (c), (d) | fix |
| proof.ben-is-told-to-ask-a-legal-admin-and-priya-sees-no-popup | (a) the popup shown to the requester: no, Priya must see no popup in 30 seconds; (b) What to do drawn for Priya: no; (c) no band for Priya: no, she must see 'v1: Word sync paused' (the screen row draws it for whoever sees the row); (d) Ben told to renew in Connections himself: no, if worded as such; (e) the generic popup of r17.02, the same steps for every role: passes, see r17.02; (f) a visit that clears the pause: no, stored | yes, (e) | fix |
| proof.check-again-catches-up-the-nda-then-the-msa | (a) catch-up of only the first paused document: no, the MSA's v2 must read 'Catch up M2' and hold no pause; (b) the two documents caught up at once: no, run part; (c) a document's versions taken by version number, not oldest pause first: passes, Ana pauses v1 before v3, so version order and pause order are the same (r17.04); (d) Check again or Close pressable while it runs: no, 250 ms readings; (e) the popup stays open after all are caught up, or a band stays: no; (f) the rows not read again: no, RQ-1750 reopened from the Intake list with no reload shows no band; (g) a lawyer refused Check again: no, Ben presses it | yes, (c) | fix |
| proof.check-again-keeps-the-popup-open-for-the-msa-it-cannot-read | (a) Check again closes the popup when any version caught up: no, it must stay open; (b) the NDA's catch-up rolled back when the MSA fails: no, v1 reads 'Catch up v1', no band, no pause stored; (c) stop at the first failing document: no, whichever order, the NDA must be caught up; (d) the MSA's band dropped but its pause kept, or the reverse: no, screen and stored; (e) the result lost on the next read: no, RQ-1750 opened again; (f) a reason that is a raw error code: passes, 'not blank' only (r17.06, wording) | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| r17.01 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | wrong-build-passes | "no control opens the platform's popup for a new connection" cannot be seen by reading labels; Mia presses only Close, What to do and Check again. A control labelled 'Fix sync' or 'Open SharePoint' that opens the platform's connect-a-new-connection popup (Builder B's first build, renamed) passes, and C0 stays the same because Mia never finishes it | in the action, Mia presses every other control in the popup and on the NDA's band once, and closes anything it opens without finishing it; expected: none of them opens the platform's popup for a new connection, a Microsoft or SharePoint sign-in window, or a re-authorise prompt; read C0 after these presses | yes |
| r17.02 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it; proof.ben-is-told-to-ask-a-legal-admin-and-priya-sees-no-popup | wrong-build-passes | the rule tells a legal admin to renew and anyone else to ask a legal admin. One popup for every role, "A legal admin renews it in Connections; anyone else asks a legal admin", tells Mia to renew (her row passes) and tells Ben to ask (his row passes), and does not literally tell Ben to renew it himself | Mia's expected: her popup has no step telling her to ask a legal admin; Ben's expected: his popup has no step telling anyone to renew the connection in the UnifyApps platform's Connections, only to ask a legal admin; add both to the fail if ("the two popups give the same steps") | yes |
| r17.03 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | missing-state | legal-document.reconnect-editor.r.a-pause-shows-a-popup-with-instructions says the popup "opens by itself again when the page's next read of the documents finds another document paused". No row pauses a second document while the page is open, so a popup that opens only on page load passes every row | in the setup, put a second document on RQ-1750 (Ben uploads acme-msa.docx, Open in Word on its v1 before the expiry, nothing typed); after Mia's Close and before the tab switch, Ben types a line into the MSA's Word file and the test waits until the MSA's v1 holds a paused session; expected: after the tab switch back to Documents (the page's next read) the popup opens by itself again, once; the 30-second wait then sees it stay closed after a second Close | yes |
| r17.04 | proof.check-again-catches-up-the-nda-then-the-msa | seeded-wrong | Ana types into v1 before v3, so v1 pauses first; oldest-pause-first and version-number order give the same order, and a build that sorts by version number passes | Ana types 'Catch up v3' into v3 first and the test waits until v3 is paused, then she types 'Catch up v1' into v1; expected: inside the NDA's catch-up v3 is caught up before v1, the order of the stored pause times; fail if v1 is taken first | yes |
| r17.05 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | weak-expected | the banned label word 'Connect' matches 'Connections'; the popup must name the platform's Connections, and the rule does not forbid a link that only opens that page, so a right build with a control 'Open Connections' fails the row | ban the labels Reconnect, Renew, Sign in, Authorise, Connect and New connection as whole words, and say a control that only opens the platform's Connections list is allowed if it opens no new-connection popup (see r17.01) | no |
| r17.06 | proof.check-again-keeps-the-popup-open-for-the-msa-it-cannot-read | weak-expected | "a reason that is not blank" accepts a raw error code or an id; the rule asks for "the reason for each document" | add to the fail if: the MSA's reason is a raw code, an id or a stack line rather than words a person can read (for example that its Word file cannot be found) | no |
| r17.07 | proof.reconnecting-v1s-word-file-catches-up-in-order | weak-expected | at 10:02 Ben opens the request page while v1 is paused, so the "Word sync is paused" popup opens by itself over the page; the setup does not say he closes it before Comment | add "Ben closes the 'Word sync is paused' popup" before he selects 'one year' | no |

Not a finding, for the record: journey.ben-works-a-document-in-word steps 8 and 9 and
legal-comment.sync-comment.r.token-expiry-pauses-sync-and-queues-changes belong to feat.intake-documents.scope.open-in-word,
not this feature, and no row here names them. What they ask is shown here: step 8's band and "ask a legal admin" popup to a
lawyer (the Ben row), step 9's Check again after a renewal, the order and the band going (the reconnecting row; its 3-minute
wait is looser than the journey's 2 minutes, which is the journey's own row to hold), and the rule's band on every paused
version (the one-expired row).
