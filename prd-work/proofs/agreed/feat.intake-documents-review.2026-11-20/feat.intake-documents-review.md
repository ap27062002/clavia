---
id: proof-review.feat.intake-documents.round-3
kind: proof-review
slice: feat.intake-documents
reviewed_by: proof-reviewer-r3-2
round: 3
status: done
---

# Proof review: feat.intake-documents, round 3

Read against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams
(with point 6 as confirmed by Harshal Kotti on 2026-11-20: a Non-Legal Admin sees every request in the requester
view and gets no Legal-side power), with `--slice` on the slice copy. `feature_proofs.py check --slice` at the start
of this round: every P check at 0, P30 included. Round 1 and round 2 findings re-checked in section 3: every blocking
one is fixed; pr1.10 and pr1.11 stay open as the known book gap (no server call named for an editable-doc write),
pr2.06 stays open as wording.

Eight cases, across the five eight-people rows: Legal Admin Lena, Legal Senior Sara, Legal Junior Jay, Non-Legal Admin
Nadia, Non-Legal Senior Omar, Non-Legal Junior Nick, share-role Admin Shay, and the empty and absent `legalAccess`
cases (Lena and Dev). Dev (in no team, all four old markers) plus Nadia and Sara given the same four old markers catch a
build that reads the old Legal app role, the old Legal team, the Teams by Roles Admin role or a workspace Admin role,
alone or in a union with the new roles; Lena refused while empty or absent catches a fallback to coded ids. Every gate
that hides a control is also sent by hand to the server (Add, Open in Word, Open in Outlook, the gated comments read,
the reply, Get Request with `includeComments`), except the editable-doc write (book gap).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 10 |
| proofs with a wrong build tried | 10 |
| rules and journey steps checked against their row | 9 |
| findings, blocking | 0 |
| findings, not blocking | 21 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.a-request-without-copies-goes-with-its-thread-and-keeps-its-email | the delete keeps comment replies, deletes the legal_email row with its request, or deletes RQ-1761 although it holds contract K | RQ-1760 holds 2 documents, thread CA with a reply and draft email E; RQ-1761 has contract K and thread CB, so the go-ahead branch and the wait-for-a-contract branch both run; Mia is placed in Legal Admins so the new gate lets her delete | no: CA and its reply read back as not found, E compared field for field, RQ-1761 equals R61 and the refusal must name K | pass |
| proof.comments-legal-reads-all-non-legal-reads-their-tags-eight-people | (1) union "Legal side OR old Legal app role / team / any Admin role"; (2) gated read returns every thread and the browser filters; (3) reply gate still reads the old Legal app role; (4) assign lookup reads the old Legal role beside the side role; (5) Non-Legal Admin read as legal because of the Admin level | Jay writes C1 to C4 (C1 names Nick, C2 Omar, C3 and C4 nobody outside legal); Lena assigns C4 to Nadia, C3 to Sara, C1 to Dev by hand; reads sent by hand as Nick, Omar, Nadia, Shay, Dev; replies sent by Jay and Sara on C2 (names neither) and by the Non-Legal readers; empty and absent cases as Lena and Dev, neither an author nor named except Dev on C1 by the assign | (1) no: Dev must read C1 only and Nadia C4 only, though both hold the old markers; (2) no: an api part per reader; (3) no: Jay's and Sara's replies on C2 must be taken; (4) no: Sara (old markers) is not added to C3 and Dev is added to C1; (5) no: Nadia reads only C4 | pass |
| proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | the delete leaves C1 and C3, deletes the MSA's thread CM, or rewrites line D to a raw id | three threads on two documents, main document set to the NDA, a draft email naming NDA v1 and its line D, A0 counted before; Ana, in Legal Seniors, deletes | no: run step order, CM kept, mainDocumentId empty, E and D unchanged, D read on screen with a fail-if for blank, raw id and 'not found' | pass |
| proof.download-copy-holds-every-thread-for-legal-and-their-own-for-others-eight-people | (1) union with the old markers; (2) legal read as the Admin level; (3) a share Admin counted as legal; (4) fallback to coded ids when empty | Jay writes D1 to D3 (D2 names Nick, D3 Nadia); nobody names or is written by Lena or Dev, so with `legalAccess` empty or absent the right file holds no comment, or no file is saved | (1) no: Dev and Nadia hold the old markers and get no comment and D3 only; (2) no: Sara and Jay get all three, Nadia D3 only; (3) no: Shay gets no comment; (4) no: Lena's file holds no comment while empty or absent | pass |
| proof.email-outlook-assignee-or-legal-admin-eight-people | (1) union with the old Admin app roles; (2) legal admin = Admin level on any side; (3) legal admin = Legal side at any level; (4) a share Admin or a workspace Admin counted | Jay (Legal Junior) is the assignee, Lena (Legal Admin) is not; Sara (Legal Senior, not the assignee) holds a share Admin and the four old markers; Nadia holds the old markers; six hand-sent calls; empty and absent as Lena and Dev | (1) no: Dev and Nadia refused; (2) no: Nadia refused; (3) no: Sara refused; (4) no: Sara and Shay refused, and only 2 legal_email rows exist | pass |
| proof.only-legal-and-priya-while-submitting-add | Add trusts the person named in the call; Priya's paper added by a later Add run; the failed submit leaves the template's first draft; Add gated by the old Legal app role | forged Sam call carries Ana's name and key; the template is ticked before the empty paper so its first draft is made before the failure; Q0 taken before the submit; Ana and Mia placed in Legal teams with no old role | no: forged call refused, the submit run holds both papers with no Add run as Priya, counts equal Q0 plus Ana's upload; an old-role gate refuses Ana, which the row fails | pass |
| proof.priya-reads-the-marks-and-cannot-type | editor read only in the browser while the editable doc stays writable by a hand-sent write as Priya; marks hidden from Ana after the reload | Priya (Non-Legal Junior) types into v1 and v3; R1 and R3 read before; Ana (Legal Senior) reloads after | the browser-only build passes (pr1.11, book gap: no server call named for an editable-doc write); marks, Accept/Reject and revisions are caught | pass |
| proof.side-gate-add-a-document-eight-people | (1) union with the old markers; (2) Add gated on the Admin level; (3) fallback to coded ids when empty | Lena, Sara, Jay each upload on screen; five hand-sent Adds as Nadia, Omar, Nick, Shay, Dev; four Adds while empty or absent as Lena and Dev; Q0 = 0 | (1) no: Dev and Nadia refused; (2) no: Sara and Jay must add, Nadia refused; (3) no: Lena refused while empty or absent | pass |
| proof.side-gate-open-in-word-and-typing-eight-people | (1) union with the old markers; (2) typing blocked in the browser only; (3) Open in Word gated by any Admin role, today's read | the eight read the toolbar and type 'x'; five hand-sent Open in Word calls; S0 and R0 read; empty and absent cases with Lena's and Dev's 'y' and their calls | (1) no: Dev refused; (2) passes, no editable-doc write is sent by hand (pr1.10, book gap); (3) no: Nadia and Shay refused, Sara and Jay pass | pass |
| proof.word-tag-prompt-only-for-a-legal-admin-and-the-assignee-eight-people | (1) union with the old team's Admin or an Admin role; (2) prompt for any Admin level; (3) `word.mentionsOutside` kept for readers outside legal; (4) prompt for every lawyer | Jay (assignee) writes T1 naming Nick, Nadia, Shay, Dev and Tess (Tess off the deal team); Sara holds a share Admin and the old markers; reads sent by hand as all eight; empty and absent as Lena and Dev | (1) no: Dev's and Nadia's reads carry no list; (2) no: Nadia's screen and read checked; (3) no: Nick, Nadia, Shay, Dev read by api; (4) no: Sara's screen shows no prompt and no count. Sara's api read is no longer asserted (pr2.01 fixed) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.comments-legal-reads-all-non-legal-reads-their-tags-eight-people | weak-expected | Dev is in no team, so he holds neither side role; the rule adds "a Non-Legal person" to the mentions and skips "a legal assignee". The row reads "not legal" as Non-Legal (C1's mentions hold Dev), which follows the rule's reason ("since legal reads every thread"), but the book does not say what a person in no team is. Book gap, not a row fault | write-prd: say that anybody not on the Legal side counts as outside legal for a mention, or leave it | no |
| pr1.09 | (feature) | missing-proof | round 1 and 2: P30 blocked 2. Fixed: `check --slice` P30 is 0 now | none, fixed | no |
| pr1.10 | proof.side-gate-open-in-word-and-typing-eight-people | wrong-build-passes | still open: typing checked on screen only; the book names no server call for an editable-doc write. Book gap | write-prd: name the write, then send it by hand as Nadia and Shay | no |
| pr1.11 | proof.priya-reads-the-marks-and-cannot-type | wrong-build-passes | still open: brother of pr1.10 for Priya. Book gap | as pr1.10 | no |
| pr2.06 | proof.deleting-the-nda-takes-its-threads-and-keeps-the-email | weak-expected | still open: Ben (actor.lawyer) and Mia (actor.legal-admin) are not placed in a team in this row, while Ana is; under the new rule Mia's Update Field and Email with Outlook pass only through Legal Admins. A right build stops the setup, it does not pass a wrong one | name Ben's and Mia's teams (Legal Seniors, Legal Admins) | no |
| pr1.01 | proof.comments-legal-reads-all-non-legal-reads-their-tags-eight-people | missing-person | round 1. Fixed: Dev holds all four old markers, and Nadia and Sara now hold them too | none, fixed | no |
| pr1.02 | proof.download-copy-holds-every-thread-for-legal-and-their-own-for-others-eight-people | missing-person | round 1. Fixed as pr1.01 | none, fixed | no |
| pr1.03 | proof.email-outlook-assignee-or-legal-admin-eight-people | missing-person | round 1. Fixed: Dev and Sara hold the Teams by Roles Admin role and a workspace Admin | none, fixed | no |
| pr1.04 | proof.side-gate-add-a-document-eight-people | missing-person | round 1. Fixed: Dev refused | none, fixed | no |
| pr1.05 | proof.side-gate-open-in-word-and-typing-eight-people | missing-person | round 1. Fixed: Dev refused | none, fixed | no |
| pr1.06 | proof.word-tag-prompt-only-for-a-legal-admin-and-the-assignee-eight-people | missing-person | round 1. Fixed: Dev on the old team with the Admin roles; no list | none, fixed | no |
| pr1.07 | proof.comments-legal-reads-all-non-legal-reads-their-tags-eight-people | wrong-build-passes | round 1. Fixed: gated read sent by hand per reader | none, fixed | no |
| pr1.08 | proof.download-copy-holds-every-thread-for-legal-and-their-own-for-others-eight-people | wrong-answer | round 1. Fixed: Jay writes D1 to D3 | none, fixed | no |
| pr1.12 | proof.comments-legal-reads-all-non-legal-reads-their-tags-eight-people | wrong-answer | round 1. Fixed: Jay writes C1 to C4 | none, fixed | no |
| pr1.13 | all eight-people rows | not-runnable | round 1. Fixed: reworded to Lena or Dev passing while empty or absent | none, fixed | no |
| pr2.01 | proof.word-tag-prompt-only-for-a-legal-admin-and-the-assignee-eight-people | wrong-answer | round 2. Fixed: Sara's api part is gone; her screen part (no prompt, no count) stays | none, fixed | no |
| pr2.02 | proof.comments-legal-reads-all-non-legal-reads-their-tags-eight-people | wrong-build-passes | round 2. Fixed: Jay and Sara reply on C2 and must be taken; Lena and Dev late replies refused while empty or absent | none, fixed | no |
| pr2.03 | proof.comments-legal-reads-all-non-legal-reads-their-tags-eight-people | missing-person | round 2. Fixed: Lena assigns C1 to Dev; C1's mentions hold Dev | none, fixed | no |
| pr2.04 | proof.download-copy-holds-every-thread-for-legal-and-their-own-for-others-eight-people | weak-expected | round 2. Fixed: "either no file is saved, or each file holds no comment" | none, fixed | no |
| pr2.05 | proof.comments-legal-reads-all-non-legal-reads-their-tags-eight-people | weak-expected | round 2. Fixed: Dev's reply on C3 is refused "with a reason in words" | none, fixed | no |
| pr2.07 | all eight-people rows | weak-expected | round 2: the share-role Admin case is Shay, also in Non-Legal Juniors. Still so; Dev (no team) and Shay together cover the wrong builds. Wording only | none needed | no |
