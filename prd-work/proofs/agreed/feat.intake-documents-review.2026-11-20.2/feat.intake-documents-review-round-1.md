---
id: proof-review.feat.intake-documents.round-1
kind: proof-review
slice: feat.intake-documents
reviewed_by: proof-reviewer-s1
round: 1
status: done
---

# Proof review: feat.intake-documents, round 1

Real-slice pass for slice.legal-request-side-and-level-access, `feature_proofs.py check --slice` at 0 on every P check
at the start. Read against PM answer 2026-11-20 (a Non-Legal Admin sees every request in the requester view and gets
no Legal-side power). 9 draft rows reviewed in full; 19 agreed rows with a matching hash re-read against their rules
(10 reviewed by proof-reviewer-r3-2 in prd-work/proofs/agreed/feat.intake-documents-review.2026-11-20/, 9 agreed
earlier). Known book gap, not blocking: no server call named for an editable-doc write.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 28 |
| proofs with a wrong build tried | 28 |
| rules and journey steps checked against their row | 27 |
| findings, blocking | 6 |
| findings, not blocking | 4 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-docx-reply-offers-a-new-version-and-asks-which-of-two | E2's control picks the first attached document; a reply's file is added as a version at once; the control is gone after a reload | E1 attaches one document and E2 two, both sent from Lena's own Outlook; each reply carries a .docx whose name names neither document; V0 counted before | no: E2 must ask, naming none as chosen, and V0 must hold | pass |
| proof.a-reply-on-a-known-thread-is-logged-and-a-stranger-is-not | match by sender address instead of conversationId; log the quoted copy as the reply's words | a reply on E1's thread and a new email from the same Kai address with another subject; A0 counted after E1 reads sent, so the Emailed line is already in A0 | no for the sender build; a build that matches by subject passes (pr1.08) | pass |
| proof.an-email-outlives-its-document-and-its-request | the document delete cascades to E1's row or rewrites its line; the request delete deletes E1 or clears its requestId | E1 sent and read field for field (E0), its line D0 and the inbox copy M0; then the document delete, then the request delete by Lena, a legal admin, with no contract on the request | no | pass |
| proof.ben-is-told-to-ask-a-legal-admin-and-priya-sees-no-popup | one popup with the admin's steps for everyone; the popup shown to a requester; the popup and its steps keyed off the Admin level alone | Ben in Legal Seniors, Priya in Non-Legal Juniors, the pause forced by a revoked token and an edit, waited for up to 10 minutes | no for the first two; the Admin-level build passes, since no Non-Legal Admin opens the page (pr1.06) | fix |
| proof.email-outlook-any-version-and-a-kept-pick | a pill that offers only the newest version; an approval check on tick | three NDA versions and two Schedule versions, no approval anywhere; but the draft is read from the test mailbox in legal_intake_settings.outlook, and Ana has no own Outlook connection | a right build fails: it refuses with Connect Outlook in Settings first (pr1.01); and two screen parts are not in the book (pr1.02) | fix |
| proof.email-outlook-draft-is-never-sent | a run step that calls sendMail; the row marked sent | one tick at v3, nothing touched in Outlook for 10 minutes; but D0 and S0 are read from the test mailbox, and Ana has no own Outlook connection | a right build fails (pr1.01) | fix |
| proof.email-outlook-two-documents-one-empty-draft | a second step, a summary or a typed To; a body with 'Hi,' | two documents, one pre-ticked at v3 as the example says; but the draft is looked for in the test mailbox, and Ana has no own Outlook connection | a right build fails (pr1.01) | fix |
| proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | a Reconnect button; the popup reopening on every read; the popup not reopening for a second document | Mia in Legal Admins; the NDA paused, then the MSA paused 2+ minutes later by a second revoke, with readings every 5 seconds; C0 and C1 counted | no | pass |
| proof.reconnecting-v1s-word-file-catches-up-in-order | the catch-up carries Clavia comments before Word changes, or drops the edit with no comment on it | three changes at 10:00, 10:02 and 10:04 on both sides; but nothing waits for the pause after the revoke, so at 10:02 there may be no popup to close and before Check again v1 may not be paused | a right build can fail (pr1.03) | fix |
| proof.a-chat-proposes-into-v2-while-v1-is-on-show | the chat proposes into the version on show | v1 on show, v2 the newest; two asks | no | pass |
| proof.a-file-becomes-the-northwind-nda-and-then-its-v2 | the second upload makes a second document | 0 documents first, then a file and a new version on the same document; Q0 and A0 read | no | pass |
| proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | keep comment replies, delete the email row, or delete RQ-1761 though it holds contract K | RQ-1760 with 2 documents, thread CA with a reply and draft email E; RQ-1761 with contract K | no | pass |
| proof.a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync | the Word comment lands on the newest version, or lands twice | v1 opened in Word with v3 the newest; one comment and one reply | no | pass |
| proof.ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2 | a requester gets Accept; a person's change is listed beside Clavia's | Clavia's two changes on v2 and Ben's own mark; Priya then Ana | no | pass |
| proof.ana-edits-v3-twice-in-one-burst-and-once-after | one line per save; typing makes a version | saves at minutes 0, 4 (one burst), 5 (Ben) and 11; A0 read | no | pass |
| proof.clavias-answer-on-the-view-only-build | Clavia proposes into a signed document, or the panel is editable | an NDA with no change and an MSA out for signature, on the default build | no | pass |
| proof.clavias-change-is-settled-in-word | Accept and Reject still drawn in the app | Clavia's two changes on v2, then settled in Word in rounds | no | pass |
| proof.comments-legal-reads-all-non-legal-reads-their-tags-eight-people | union with the old markers; the read returns every thread and the browser filters; reply gate reads the old role | Jay writes C1 to C4 for the eight people plus Dev, reads sent by hand, empty and absent legalAccess | no | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | leave C1 and C3, delete the MSA's thread, rewrite line D to a raw id | three threads on two documents, the NDA main, a draft email and its line D, A0 counted | no | pass |
| proof.download-copy-holds-every-thread-for-legal-and-their-own-for-others-eight-people | union with the old markers; legal read as the Admin level; a share Admin counted as legal; fallback to coded ids | Jay writes D1 to D3 (D2 names Nick, D3 Nadia); nobody names Lena or Dev | no | pass |
| proof.each-download-of-v1-is-a-fresh-copy-for-its-presser | both presses answer one stored link; the copy is kept on the row | two presses by Ana, then Ben uses L1; Q0 and N0 read | no | pass |
| proof.email-outlook-assignee-or-legal-admin-eight-people | union with the old Admin roles; legal admin read as the Admin level or as the Legal side alone | Jay assignee (Legal Junior), Lena not assignee; Sara, Nadia, Shay and Dev with old markers; empty and absent legalAccess | no | pass |
| proof.only-legal-and-priya-while-submitting-add | Add trusts the person named in the call; Add gated by the old Legal role | forged Sam call; the template ticked before the empty paper; Q0 before the submit | no | pass |
| proof.priya-reads-the-marks-and-cannot-type | read only in the browser while a hand-sent write still goes in | Priya (Non-Legal Junior) types into v1 and v3; R1, R3 read before | no | pass |
| proof.side-gate-add-a-document-eight-people | union with the old markers; Add gated on Admin; fallback to coded ids | three Legal levels upload; five hand Adds as Nadia, Omar, Nick, Shay, Dev; empty and absent as Lena and Dev | no | pass |
| proof.side-gate-open-in-word-and-typing-eight-people | union with the old markers; typing blocked only in the browser; any Admin role opens Word | eight read the toolbar and type; five hand Open in Word calls; S0, R0 read; empty and absent | no | pass |
| proof.the-first-open-in-word-makes-rq-1750s-folder-once | a folder per press, or a file per person | Ana's press, Ben's press, then the MSA's press; F0 read | no | pass |
| proof.word-tag-prompt-only-for-a-legal-admin-and-the-assignee-eight-people | prompt for any Admin level; union with old Admin roles | Jay (assignee) writes T1 naming Nick, Nadia, Shay, Dev and Tess; reads by hand as all | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.email-outlook-any-version-and-a-kept-pick | wrong-answer | legal-email.r.never-sends-only-drafts and legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox (decided, dec.2026-11-16.connector-levels) put the draft in the signed-in person's own mailbox through their own Outlook connection; the row says legal_intake_settings.outlook names a test mailbox and reads Drafts and the attachments there. Ana has no own connection, so a right build shows "Outlook isn't connected." and no modal | give Ana her own Outlook connection in Settings to a test mailbox the tester owns (as the log-reply rows do), and read D0, S0 and the draft in that mailbox | yes |
| pr1.04 | proof.email-outlook-draft-is-never-sent | wrong-answer | same as pr1.01 | same as pr1.01 | yes |
| pr1.05 | proof.email-outlook-two-documents-one-empty-draft | wrong-answer | same as pr1.01 | same as pr1.01 | yes |
| pr1.02 | proof.email-outlook-any-version-and-a-kept-pick | wrong-answer | two screen parts say what the book does not: Schedule 1 "ticks at once with v2, its newest version", and after an untick and a new tick the Mutual NDA's pill "shows v1 again, not v3". legal-email.create.r.any-version-may-be-attached and the-modal-picks-documents say only that a ticked row shows a version and that every version is offered; a right build that starts a fresh tick at v1, or resets the pick, fails | drop both parts (and their fail-if words), or write a question to the book for the default and the kept pick first | yes |
| pr1.03 | proof.reconnecting-v1s-word-file-catches-up-in-order | seeded-wrong | the setup revokes the token and at once has Ana comment at 10:00 and Ben close the "Word sync is paused" popup at 10:02; nothing waits for v1's sync to pause (the Ben and Mia rows wait up to 10 minutes). A right build that finds the pause only at its next sync shows no popup at 10:02 and may not show "v1: Word sync paused" before Check again | after the revoke and Ana's 10:00 comment, add "the test waits until v1 holds a paused Word session, up to 10 minutes" before Ben's and Ana's later changes, and time them from that | yes |
| pr1.06 | proof.ben-is-told-to-ask-a-legal-admin-and-priya-sees-no-popup | missing-person | the popup is for "a lawyer or legal admin" only, and the PM answer of 2026-11-20 gives a Non-Legal Admin no Legal-side power; nobody seeded is a Non-Legal Admin, so a build that shows the popup (with the admin's renew steps) to anyone holding the Admin level passes this row and the Mia row | add Nadia (actor.requester, Non-Legal Admins) opening RQ-1750 like Priya: no popup, no What to do | yes |
| pr1.07 | proof.email-outlook-any-version-and-a-kept-pick, proof.email-outlook-draft-is-never-sent, proof.email-outlook-two-documents-one-empty-draft, proof.reconnecting-v1s-word-file-catches-up-in-order | not-runnable | Priya, Mia, Ana (and Ben) act in the setup, but the setup does not say "needs a second test user", so dev-loop's test may try it on one user | add "needs a second test user" | no |
| pr1.09 | proof.email-outlook-any-version-and-a-kept-pick, proof.email-outlook-draft-is-never-sent, proof.email-outlook-two-documents-one-empty-draft, proof.reconnecting-v1s-word-file-catches-up-in-order; brothers in agreed rows a-chat-proposes-into-v2-while-v1-is-on-show, a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync, ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2, ana-edits-v3-twice-in-one-burst-and-once-after, clavias-answer-on-the-view-only-build, clavias-change-is-settled-in-word, each-download-of-v1-is-a-fresh-copy-for-its-presser, the-first-open-in-word-makes-rq-1750s-folder-once | weak-expected | "Ana (actor.lawyer, Legal app role)" names the old marker that legal-request.r.a-person-is-one-team-and-one-role says opens no gate; actor.lawyer already means the Legal access side role by team, so a careful prover is fine, but one who gives Ana only the old role fails a right build | write "Ana (actor.lawyer, in Legal Seniors)" and place Mia and Priya in their teams, as the new rows do | no |
| pr1.08 | proof.a-reply-on-a-known-thread-is-logged-and-a-stranger-is-not | wrong-build-passes | the stranger email has another subject, so a build that matches by subject instead of conversationId logs only the reply and passes | give the stranger email the subject '<tag> NDA' as a new conversation | no |
| pr1.10 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | weak-expected | the fail-if "the NDA's v1 stops being paused when the connection is renewed with no Check again" leans on check-again-catches-up being the only way out of a pause; the book implies it but no sentence says a renewal alone leaves a session paused | keep; book note for write-prd to say it in so many words | no |
