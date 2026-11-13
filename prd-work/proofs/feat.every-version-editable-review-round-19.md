---
id: proof-review.every-version-editable.round-19
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-19
round: 19
status: done
---

# Proof review: feat.every-version-editable, round 19

Scope: the six Word-sync-pause rows only (dec.2026-11-11.word-sync-pause-shows-instructions). Judged against
legal-document/reconnect-editor.md (seven rules and their examples), legal-document/open-in-editor.md
(r.word-sync-signs-in-through-one-workspace-connection, r.an-expired-sign-in-pauses-every-session,
r.the-page-re-reads-while-word-has-the-file, x.one-expired-sign-in-pauses-every-document), the decision, the screen
rows screen.request-page.reconnect-editor and screen.request-page.word-paused-band, and, for the comment anchor,
legal-comment/sync-comment.md r.commented-text-removed-in-the-editor-keeps-the-thread. Book only; nothing was run.
`feature_proofs.py check` shows P24 stale for proof.reconnecting-v1s-word-file-catches-up-in-order (a rule it proves
changed since it was agreed), so that row was re-read in full.

Round 18 findings, re-checked:
- r18.01 (Mia's setup needs the MSA unpaused while the NDA is paused, unreachable): fixed. The MSA's v1 is not open
  in Word at the first expiry, so it holds no session; the tester renews, Ben opens it, the tester revokes again,
  and only then does it pause. Every step is reachable on a right build. The page's own reads now rest on
  open-in-editor.r.the-page-re-reads-while-word-has-the-file (once a minute and on focus), which is still `unknown`
  with q.legal-document-open-in-editor-re-read-while-open open; its default is the reading the row uses (r19.04,
  not blocking).
- r18.02 (a popup that reopens on every read passes): fixed for that build. Mia now stays 2 minutes after the first
  Close and 2 minutes after the second, and the fail if catches an opening on a read with nothing newly paused.
  A close cousin still passes: see r19.01.
- r18.03 (two pauses always equal version order or its reverse): fixed. Three NDA versions pause v2, v3, v1, one
  expiry each; the fail if names v1, v2, v3 and v3, v2, v1. A build that orders by Word-session open time cannot be
  told apart, but on this book open order and pause order cannot differ (every open session pauses at the next
  expiry), so it is not a wrong build.
- r18.04 (reason only 'not blank'): fixed. The MSA's line must name it and give a reason in words; a raw code, an
  id or a stack line fails.
- r18.05 (a document order the rule does not give): fixed. Renamed row; "one after the other in either order".
- r18.06 (Ben's step naming Connections): fixed. Only a step telling Ben himself to renew fails.
- r18.07 (a renewing control elsewhere with a harmless label): not changed. Still not blocking, r19.05.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 12 |
| findings, blocking | 2 |
| findings, not blocking | 3 |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.one-expired-sign-in-pauses-word-on-rq-1750-and-rq-1760 | (a) sync through each person's own Microsoft sign-in: no, run part needs the one connection id and Ana's and Ben's own sign-ins stay valid; (b) a connection per request: no, none stored and both requests pause; (c) only the session that met the expiry pauses: no, all three; (d) pause stored as a clash or failed sync: no; (e) every version marked paused, opened or not: no, NDA v2 and MSA v1 must hold none; (f) band only on a request opened since the expiry: no, RQ-1760 untouched until Mia; (g) Word-side words dropped at the pause: no, stored file check | no | pass |
| proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | (a) a renamed 'Fix sync' that opens the new-connection popup: no, pressed; (b) one generic popup for every role: no; (c) popup only on page load: no, it must open within 2 minutes of the MSA's pause (r18.01 fixed); (d) reopen on every read while anything is paused: no, the two 2-minute windows (r18.02 fixed); (e) a popup whose "closed" memory resets whenever the documents read back change, so it reopens when Ben opens the MSA in Word (a newly live session, nothing newly paused): passes, nothing watches the popup between the end of the first 2 minutes and the MSA's pause, and an already-open popup reads as "opened again, once" (r19.01); (f) renewal with no Check again clears the NDA's pause: no, stored; (g) band lost on reload: no; (h) renewing control elsewhere with a harmless label: passes, labels only (r19.05, not blocking) | yes, (e) | fix |
| proof.ben-is-told-to-ask-a-legal-admin-and-priya-sees-no-popup | (a) popup shown to the requester: no, 30 seconds watched; (b) What to do drawn for Priya: no; (c) no band for Priya: no; (d) Ben told to renew himself: no (r18.06 fixed); (e) one generic popup for all roles: no, "same steps as Mia's"; (f) a visit clears the pause: no, stored | no | pass |
| proof.check-again-catches-up-each-version-oldest-pause-first | (a) only the first paused document caught up: no; (b) both documents at once: no, run part; (c) ascending version order: no; (d) newest version first: no, v2, v3, v1 is neither (r18.03 fixed); (e) by Word-session open time: indistinguishable on this book, not a wrong build; (f) Check again or Close live while it runs: no, 250 ms readings; (g) popup stays open or a band stays: no; (h) rows not read again: no, reopened from the Intake list | no | pass (wording note r19.03) |
| proof.check-again-keeps-the-popup-open-for-the-msa-it-cannot-read | (a) closes once any version caught up: no; (b) NDA's catch-up rolled back when the MSA fails: no, stored and screen; (c) stop at the first failing document, MSA taken first: no, the NDA must be caught up; (d) MSA band dropped but pause kept, or the reverse: no; (e) result lost on the next open: no; (f) a raw error code as the reason: no (r18.04 fixed) | no | pass |
| proof.reconnecting-v1s-word-file-catches-up-in-order | (a) Word side first, then Clavia side: no, run order; (b) Clavia side first: no; (c) catch-up landing on v3: no, R3; (d) band cleared in store only: no, screen; (e) request fields written: no, Q0; tried a right build instead: Ben's 'B second' is on 'one year', which Ana's 10:04 Word edit already replaced with 'eighteen months' before the catch-up runs, so a right build cannot leave a Word comment on 'one year' in v1's file (r19.02) | right build fails | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| r19.01 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | wrong-build-passes | the popup is watched in the first 2 minutes after the first Close and from the MSA's pause on, but not in between, while the tester renews, Ben opens the MSA's v1 in Word (the documents read back change: a new live session) and the tester revokes. A build that forgets "closed" whenever the documents read back change reopens the popup at Ben's Open in Word, with nothing newly paused; at the MSA's pause it is already open, so "opens by itself again, once" reads true. The rule says it stays closed for the rest of the visit and reopens only when a read finds another document paused | read the popup every 5 seconds from the first Close until the MSA's v1 holds a paused session, not only in the first 2 minutes; expected: it stays closed through the renewal, Ben's Open in Word and the second revoke; fail if it is open at any reading before the MSA's pause is stored, and fail if it is already open at the first reading after that pause | yes |
| r19.02 | proof.reconnecting-v1s-word-file-catches-up-in-order | wrong-answer | the row expects "v1's Word file holds the Word comment 'B second' by Ben on 'one year'", but Ana replaced 'one year' with 'eighteen months' in that file at 10:04, before Check again. On a right in-order catch-up 'one year' is no longer in the file, and legal-comment.sync-comment.r.commented-text-removed-in-the-editor-keeps-the-thread says a thread whose words are deleted is kept and marked "text removed", "not silently reattached to different words". A right build fails the stored part; the row also says nothing of the "text removed" mark the Clavia thread should get. (check P24 also shows this agreed row stale) | have Ana's 10:04 Word edit change words Ben's comment is not on (for example 'Governing law' text), keeping the three-step order, so 'B second' can land on 'one year' in the Word file; or ask the PM what a queued comment does when its words were changed on the other side during the pause, and write that as the expected | yes |
| r19.03 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it, proof.check-again-catches-up-each-version-oldest-pause-first | not-runnable (wording) | Ben (Mia's row) and Ana (step 2 and 3 of the check-again row) open the request page while a document is already paused, so the popup opens by itself for them before they can press Open in Word; the rows do not say they close it. A prover can work it out, as r17.07 did for Ben's Comment | add "closes the 'Word sync is paused' popup" before each such Open in Word | no |
| r19.04 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | weak-expected | "at least 2 of the page's own reads" rests on open-in-editor.r.the-page-re-reads-while-word-has-the-file, still `unknown` with q.legal-document-open-in-editor-re-read-while-open open. Its default (focus and once a minute) is what the row uses, but if the PM picks "only on focus" a right build makes no read in the 2 minutes and the MSA popup never opens by itself | after the PM answers, re-read the row; if focus only, Mia leaves the window and comes back instead of waiting | no |
| r19.05 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | wrong-build-passes | still open from r18.07: controls elsewhere on the page are read by label only, so a renewing control with a harmless label there passes. Not blocking: the pause's own controls are pressed | optionally press the Documents tab's and the row menu's controls once and read C1 after | no |
