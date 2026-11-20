---
id: proof-review.feat.intake-documents.round-2
kind: proof-review
slice: feat.intake-documents
reviewed_by: proof-reviewer-s2-1
round: 2
status: done
---

# Proof review: feat.intake-documents, round 2

Real-slice pass for slice.legal-request-side-and-level-access, `feature_proofs.py check --slice` at 0 on every P check.
Read against PM answer 2026-11-20 (a Non-Legal Admin sees every request in the requester view and gets no Legal-side
power) and the book fix legal-email.create.r.the-draft-is-made-in-the-persons-own-mailbox. 9 draft rows reviewed in
full; 19 agreed rows (hash matching, no P24) re-read against their rules, their lines condensed from round 1. The other
19 draft rows of this feature (a-signed-nda-locks-every-version, the word-mention rows, the email-outlook chat-panel,
long-names and own-mailbox rows, and others) are outside the slice, not in the set `agree --slice` agrees, and not
reviewed here. Known book gap, not blocking: no server call named for an editable-doc write.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 28 |
| proofs with a wrong build tried | 28 |
| rules and journey steps checked against their row | 27 |
| findings, blocking | 0 |
| findings, not blocking | 12 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-chat-proposes-into-v2-while-v1-is-on-show | re-read, agreed hash matches; the chat proposes into the version on show | v1 on show, v2 the newest; two asks | no | pass |
| proof.a-docx-reply-offers-a-new-version-and-asks-which-of-two | E2's control picks the first attached document; a reply's file is added as a version at once; the control is gone after a reload; the reply looked for in a shared mailbox, not the sender's | E1 attaches only <tag>-nda v1 and E2 both documents, sent from Lena's own Outlook connection (log-reply: the webhook is on the sender's Inbox); each reply carries a .docx whose name names neither document, so a name match cannot help; V0 counted before; Lena presses nothing on either line | no: E1 must name <tag>-nda, E2 must ask naming none chosen, V0 must hold, and both controls stay after coming back | pass |
| proof.a-file-becomes-the-northwind-nda-and-then-its-v2 | re-read, agreed hash matches; the second upload makes a second document | 0 documents first, then a file and a new version on the same document; Q0 and A0 read | no | pass |
| proof.a-reply-on-a-known-thread-is-logged-and-a-stranger-is-not | match by sender address instead of conversationId; log the quoted copy as the reply's words; log twice | a reply on E1's thread and a new email from the same Kai address; A0 counted after E1 reads sent, so the Emailed line is already in A0 and exactly 1 new row is right | no for the sender and the quoted-copy builds; a subject-match build still passes (pr1.08, open, not blocking) | pass |
| proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | re-read, agreed hash matches; keep comment replies, delete the email row, or delete RQ-1761 though it holds contract K | RQ-1760 with 2 documents, thread CA with a reply and draft email E; RQ-1761 with contract K | no | pass |
| proof.a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync | re-read, agreed hash matches; the Word comment lands on the newest version, or lands twice | v1 opened in Word with v3 the newest; one comment and one reply | no | pass |
| proof.an-email-outlives-its-document-and-its-request | the document delete cascades to E1's row or rewrites its line; the request delete deletes E1 or clears its requestId; the counterparty's copy recalled | E1 sent and read field for field (E0), its line D0 and Kai's inbox copy M0; then the document delete by Lena, then the request delete by Lena, a legal admin, with no contract on the request | no: E0, D0 and M0 are compared after each delete, readers named | pass |
| proof.ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2 | re-read, agreed hash matches; a requester gets Accept; a person's change is listed beside Clavia's | Clavia's two changes on v2 and Ben's own mark; Priya then Ana | no | pass |
| proof.ana-edits-v3-twice-in-one-burst-and-once-after | re-read, agreed hash matches; one line per save; typing makes a version | saves at minutes 0, 4 (one burst), 5 (Ben) and 11; A0 read | no | pass |
| proof.ben-is-told-to-ask-a-legal-admin-and-priya-sees-no-popup | one popup with the admin's steps for everyone; the popup shown to a requester; the popup and its admin steps keyed off the Admin level, so a Non-Legal Admin gets them | Ben in Legal Seniors, Priya in Non-Legal Juniors, Nadia in Non-Legal Admins (added per round 1, a requester-view reader per the PM answer of 2026-11-20); the pause is forced by a revoked token and an edit, waited for up to 10 minutes before anyone opens the page | no: Nadia must see no popup and no What to do, Ben must be told to ask a legal admin | pass |
| proof.clavias-answer-on-the-view-only-build | re-read, agreed hash matches; Clavia proposes into a signed document, or the panel is editable | an NDA with no change and an MSA out for signature, on the default build | no | pass |
| proof.clavias-change-is-settled-in-word | re-read, agreed hash matches; Accept and Reject still drawn in the app | Clavia's two changes on v2, then settled in Word in rounds | no | pass |
| proof.comments-legal-reads-all-non-legal-reads-their-tags-eight-people | re-read, agreed hash matches; union with the old markers; the read returns every thread and the browser filters; reply gate reads the old role | Jay writes C1 to C4 for the eight people plus Dev, reads sent by hand, empty and absent legalAccess | no | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | re-read, agreed hash matches; leave C1 and C3, delete the MSA's thread, rewrite line D to a raw id | three threads on two documents, the NDA main, a draft email and its line D, A0 counted | no | pass |
| proof.download-copy-holds-every-thread-for-legal-and-their-own-for-others-eight-people | re-read, agreed hash matches; union with the old markers; legal read as the Admin level; a share Admin counted as legal; fallback to coded ids | Jay writes D1 to D3 (D2 names Nick, D3 Nadia); nobody names Lena or Dev | no | pass |
| proof.each-download-of-v1-is-a-fresh-copy-for-its-presser | re-read, agreed hash matches; both presses answer one stored link; the copy is kept on the row | two presses by Ana, then Ben uses L1; Q0 and N0 read | no | pass |
| proof.email-outlook-any-version-and-a-kept-pick | a pill that offers only the newest version; an approval check on tick; the draft carries the version on show, not the picked one | three NDA versions and two Schedule versions, no approval anywhere; Ana is the assignee and has her own Outlook connection (own-mailbox rule), so the handoff runs; she ends with v1 picked on both, after v3 was on show, so a build that keeps the version on show fails the bytes check | no: the bytes, the row and the line must all say v1 of both | pass |
| proof.email-outlook-assignee-or-legal-admin-eight-people | re-read, agreed hash matches; union with the old Admin roles; legal admin read as the Admin level or as the Legal side alone | Jay assignee (Legal Junior), Lena not assignee; Sara, Nadia, Shay and Dev with old markers; empty and absent legalAccess | no | pass |
| proof.email-outlook-draft-is-never-sent | a run step that calls sendMail; the row marked sent; an emailed line | one tick at v3, nothing touched in Outlook for 10 minutes; D0 and S0 read in Ana's own test mailbox; the run's steps are read | no | pass |
| proof.email-outlook-two-documents-one-empty-draft | a second step, a summary or a typed To; a body with 'Hi,'; the open document not pre-ticked | v3 on show before the press, so the modal must pre-tick the Mutual NDA at v3; Schedule 1 ticked by hand; the draft read in Ana's own test mailbox | no | pass |
| proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | a Reconnect button; the popup reopening on every read; the popup not reopening for a second document; a renewal alone clearing the pause | Mia in Legal Admins; the NDA paused, then the MSA paused 2+ minutes later by a second revoke, with readings every 5 seconds; C0 and C1 counted | no | pass |
| proof.only-legal-and-priya-while-submitting-add | re-read, agreed hash matches; Add trusts the person named in the call; Add gated by the old Legal role | forged Sam call; the template ticked before the empty paper; Q0 before the submit | no | pass |
| proof.priya-reads-the-marks-and-cannot-type | re-read, agreed hash matches; read only in the browser while a hand-sent write still goes in | Priya (Non-Legal Junior) types into v1 and v3; R1, R3 read before | no | pass |
| proof.reconnecting-v1s-word-file-catches-up-in-order | the catch-up carries Clavia comments before Word changes, or drops the edit with no comment on it, or lands it on v3 | after the revoke and Ana's comment at T, the test waits for v1's pause (P) before Ben's comment at P+2 and Ana's edit at P+4, so all three are made in a stored pause and Ben sees the popup to close; Mia renews before Check again | no | pass |
| proof.side-gate-add-a-document-eight-people | re-read, agreed hash matches; union with the old markers; Add gated on Admin; fallback to coded ids | three Legal levels upload; five hand Adds as Nadia, Omar, Nick, Shay, Dev; empty and absent as Lena and Dev | no | pass |
| proof.side-gate-open-in-word-and-typing-eight-people | re-read, agreed hash matches; union with the old markers; typing blocked only in the browser; any Admin role opens Word | eight read the toolbar and type; five hand Open in Word calls; S0, R0 read; empty and absent | no | pass |
| proof.the-first-open-in-word-makes-rq-1750s-folder-once | re-read, agreed hash matches; a folder per press, or a file per person | Ana's press, Ben's press, then the MSA's press; F0 read | no | pass |
| proof.word-tag-prompt-only-for-a-legal-admin-and-the-assignee-eight-people | re-read, agreed hash matches; prompt for any Admin level; union with old Admin roles | Jay (assignee) writes T1 naming Nick, Nadia, Shay, Dev and Tess; reads by hand as all | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.email-outlook-any-version-and-a-kept-pick | wrong-answer | round 1: the draft was read from a settings test mailbox while Ana had no own Outlook connection. Fixed: Ana connects her own Outlook to a test mailbox and D0, S0 and the draft are read there | none; fixed | no |
| pr1.04 | proof.email-outlook-draft-is-never-sent | wrong-answer | same as pr1.01; fixed the same way | none; fixed | no |
| pr1.05 | proof.email-outlook-two-documents-one-empty-draft | wrong-answer | same as pr1.01; fixed the same way | none; fixed | no |
| pr1.02 | proof.email-outlook-any-version-and-a-kept-pick | wrong-answer | round 1: two screen parts not in the book (Schedule 1 at v2 on tick, the kept pick). Fixed: the tick asserts only "a version on its pill", and the re-tick asserts nothing about the pill's default | none; fixed | no |
| pr1.03 | proof.reconnecting-v1s-word-file-catches-up-in-order | seeded-wrong | round 1: nothing waited for the pause. Fixed: the test waits until v1 holds a paused session (P), and Ben and Ana act at P+2 and P+4 | none; fixed | no |
| pr1.06 | proof.ben-is-told-to-ask-a-legal-admin-and-priya-sees-no-popup | missing-person | round 1: no Non-Legal Admin seeded. Fixed: Nadia in Non-Legal Admins opens RQ-1750 and must see no popup and no What to do | none; fixed | no |
| pr1.07 | the four draft rows of pr1.07 | not-runnable | round 1: no "needs a second test user". Fixed in every draft row | none; fixed | no |
| pr1.08 | proof.a-reply-on-a-known-thread-is-logged-and-a-stranger-is-not | wrong-build-passes | still open: the stranger email's subject '<tag> unrelated' differs, so a subject-match build passes | give the stranger email the subject '<tag> NDA' as a new conversation | no |
| pr1.09 | agreed rows a-chat-proposes-into-v2-while-v1-is-on-show, a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync, ana-accepts-one-and-rejects-one-of-clavias-changes-on-v2, ana-edits-v3-twice-in-one-burst-and-once-after, clavias-answer-on-the-view-only-build, clavias-change-is-settled-in-word, each-download-of-v1-is-a-fresh-copy-for-its-presser, the-first-open-in-word-makes-rq-1750s-folder-once | weak-expected | fixed in the draft rows (people now placed by team); still open in the agreed rows, which still say "Legal app role" | next time those rows are touched, place each person in their team | no |
| pr1.10 | proof.mia-is-told-to-renew-in-connections-and-nothing-renews-it | weak-expected | still open: the fail-if "stops being paused when the connection is renewed with no Check again" leans on a sentence the book implies but does not say | book note for write-prd | no |
| pr2.01 | proof.an-email-outlives-its-document-and-its-request | not-runnable | both deletes erase editable docs; a sibling row (a-request-delete-is-refused-while-a-copy-cannot-be-erased) runs while the platform's doc erase answers 405, and on such a tenant a right build refuses both deletes here; the setup does not say the erase must work | add "runs while the platform's doc erase works" to the setup | no |
| pr2.02 | proof.ben-is-told-to-ask-a-legal-admin-and-priya-sees-no-popup | weak-expected | the setup line "Mia adds Nadia to RQ-1750's deal team on its Deal Team tab with Fill in a form on the Intake list" mixes two controls; the tab is screen.request-page.tab-deal-team | write "on its Deal Team tab (screen.request-page.tab-deal-team)" | no |
