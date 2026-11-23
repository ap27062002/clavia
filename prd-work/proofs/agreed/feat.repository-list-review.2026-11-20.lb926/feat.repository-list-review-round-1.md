---
id: proof-review.repository-list.round-1
kind: proof-review
slice: feat.repository-list
reviewed_by: proof-reviewer-lb926-r1
round: 1
status: done
---

# Proof review: feat.repository-list, round 1

Slice-scoped run (`--slice prd-work/slices/slice.legal-repository-document-certificate`). `feature_proofs.py check`
was at 0 on every P check (P20 to P30) before this review. The 6 draft Share rows and the 5 states rows of
screen.repository-share-dialog were read against share.md, 00-about.md, delete.md, screens/part-6-vault.md and
journeys.md steps 20 and 21.

The writer's two readings:
1. "a person who already has access is not offered" read as the people listed (owner and Viewers), even while
   General access is Everyone. Accepted: the same rule says Invite while Everyone sets General access back to
   Restricted, which could never happen if every Legal user counted as having access while Everyone. Left open
   by the book: whether Legal Admins (who always see a document) are offered (pr1.06, not blocking).
2. What the Share dialog shows for a document deleted meanwhile. Not accepted as written: the rule's "the page
   shows it as deleted, with the way back to the list" has no meaning the prover can check for a dialog that sits
   over the list itself (pr1.05, blocking).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 6 |
| proofs with a wrong build tried | 6 |
| rules and journey steps checked against their row | 8 |
| findings, blocking | 5 |
| findings, not blocking | 6 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-share-invite-adds-a-viewer | (a) Invite writes sharedWith as the picked people only, dropping Viewers already there; (b) Invite on an Everyone document adds J1 but leaves Everyone; (c) the picker filters nobody; (d) Invite with no one picked writes or says nothing | Birch starts Restricted with sharedWith empty (run-time read, stops if not); Cedar is set to Everyone by the owner in Share and J2 is seen to see it before the invite, so the rule's "set to Restricted if it was Everyone" is reached; the reopen with no reload types J1's name, so "already has access" is read on a J1 who is on the list | (a) yes: both documents start with no Viewer, so overwrite and append give the same sharedWith; (b) no: the stored and screen General access checks catch it; (c) no: the reopened picker check catches it; (d) yes: no step presses Invite with no one picked | fix |
| proof.repository-share-remove-access-takes-a-viewer-off | (a) Remove access takes off the first Viewer in the list, not the one whose button was opened; (b) Remove access also hides the document from the person while General access is Everyone, or sets it to Restricted; (c) Remove access empties the whole list | Acme MSA is Restricted with J1 then J2 as Viewers, made in one Invite and checked by a run-time read; J1 and J2 are seen to see it before; the owner opens J1's own Viewer button | (a) yes: J1 is the first Viewer, so a build that removes index 0 takes the right person; (b) yes: no row removes a Viewer while General access is Everyone; (c) no: J2 is still listed, stored and seen | fix |
| proof.repository-share-remove-access-write-fails-puts-the-viewer-back | (a) the dialog leaves J1 off after the failed write; (b) the build retries the write by itself and it lands; (c) no optimistic removal at all, only the error | Birch has J1 as its one Viewer by a run-time read; the test fails exactly the next write for this document, which is the Remove access the action presses | (a) no: fail if J1 stays off; (b) no: stored sharedWith still holds J1 and the screen would show J1 off; (c) yes, but only the example's "takes her off at once" is lost, which is not the rule's sentence (pr1.07) | pass |
| proof.repository-share-general-access-everyone-then-restricted | (a) Everyone is saved only on Close; (b) Everyone empties sharedWith; (c) Restricted drops the Viewers; (d) Everyone shows the document to J2 as an Editor | Birch is Restricted with J1 as its one Viewer (run-time read) and J2 is seen not to see it; the stored reads happen right after each pick with no other press; the dialog is reopened with no reload | no: stored parts right after each pick catch (a) to (c); J2's row menu with no Share and no Delete catches (d) | pass |
| proof.repository-share-invite-on-a-document-deleted-meanwhile | (a) the invite goes through to a dead id and the dialog reads (2); (b) the refusal is a generic "Something went wrong"; (c) the error toast shows and the dialog stays as it was, nothing showing the document as deleted | tab A holds the invite step with J1 picked before tab B deletes; tab B lets "Orbit SOW <tag> deleted." leave with no Undo, so the document is gone for good (delete.r.gone-for-good-once-the-message-goes) before tab A presses Invite, the order the rule needs | (a) and (b) no: the fail if words catch them; (c) cannot be judged: what "shows as deleted with a way back to the list" means for a dialog over the list is not in the book (pr1.05) | fix |
| proof.repository-share-dialog-long-name-and-many-people-at-two-widths | (a) the level word is pushed out of the row by V1's 60-character name and email; (b) the list grows past the viewport with no inner scroll; (c) the title has no ellipsis and no hover text | 11 Viewers are made in one Invite and checked by a run-time read, then V1 is invited, so 13 rows reach the dialog at 390 px; the name is long (85 characters, not the 90 the row says, pr1.08) and V1's name and email are 60 characters each; the window is set to 1280 and 390 px wide and each box measured | no: the level, Close, ×, Copy Link, reach and hover checks catch each one | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.repository-share-invite-adds-a-viewer | wrong-build-passes | Both Birch and Cedar start with no Viewer, so an Invite that writes sharedWith as only the picked people (dropping who was there) passes; the rule says "add each to the document's Viewers list". The long-content row reads (13) on screen only, so it does not catch it either | In the setup, give Birch one Viewer before the invite, added through Share by actor.lawyer and checked by a run-time read (a third Legal Junior, or J2 on Birch only); expected: before the invite "People with access (2)", after it "(3)", and stored sharedWith holds exactly the old Viewer's id and J1's; do the same on Cedar so Invite on Everyone also keeps the old Viewer | yes |
| pr1.02 | proof.repository-share-invite-adds-a-viewer | missing-proof | The rule's empty-input case (cases: [empty-input]; the page says Invite with no one picked adds nobody and says "Please select at least one user") has no row; a build that writes an empty change or says nothing passes | Add a step or a row: actor.lawyer picks J1, presses the × on J1's chip (screen.repository-share-dialog.chip-remove), presses Invite; screen: "Please select at least one user" shows; stored: sharedWith and generalAccess unchanged; fail if: anyone is added or nothing shows | yes |
| pr1.03 | proof.repository-share-remove-access-takes-a-viewer-off | wrong-build-passes | J1 is the first Viewer in the list, so a build that removes the first Viewer whatever button was opened passes | Remove J2 (the second Viewer) instead; expected: J1 stays listed, stored and sees the document; J2 is gone from the list, sharedWith and J2's list | yes |
| pr1.04 | proof.repository-share-remove-access-takes-a-viewer-off | wrong-build-passes | The rule says the removed person stops seeing the document "unless General access is Everyone". No row removes a Viewer while it is Everyone, so a build that also hides it from them, or sets General access to Restricted on Remove access, passes | Add a step or a row: a document on Everyone with J1 as a Viewer (both made in Share, checked by a run-time read); remove J1; stored: sharedWith empty and generalAccess still everyone; screen: after J1 reloads, J1 still sees it, with no Share and no Delete; fail if: J1 loses it or General access changes | yes |
| pr1.05 | proof.repository-share-invite-on-a-document-deleted-meanwhile | not-runnable | "the page shows Orbit SOW <tag> as deleted with a way back to the list" copies the rule's words, but the Share dialog sits over the list itself; the book does not say what the dialog or the list behind it shows when Invite is refused as deleted (the rule's examples are the details page and the list's own delete). A prover cannot tell a right build from one that only toasts and leaves the dialog open | Write the gap to prd-work/findings for write-prd as a question (what the Share dialog and the list behind it show when an Invite, a Remove access or a General access change is refused as deleted); until it is answered, keep the refusal words, the stored part and the fail if words, and do not claim a screen state the book does not name | yes |
| pr1.06 | proof.repository-share-invite-adds-a-viewer | weak-expected | Reading (1) is accepted, but Legal Admins always see a document and are not listed; the book does not say whether Invite people offers them. Both builds pass | Write a book finding for write-prd: are Legal Admins offered in Invite people; no row change until it is answered | no |
| pr1.07 | proof.repository-share-remove-access-write-fails-puts-the-viewer-back | weak-expected | If the failed write answers at once, "takes J1 off at once, then puts J1 back" cannot be seen; a build with no optimistic removal passes | Make the failed answer arrive after 2 seconds and read, during that wait, that J1 is off the list | no |
| pr1.08 | proof.repository-share-dialog-long-name-and-many-people-at-two-widths | weak-expected | The setup calls the name 90 characters; "Framework Agreement for the Continued Supply of Industrial Packaging Materials <tag>" is 85 | Say 85, or lengthen the file name to reach 90 | no |
| pr1.09 | proof.repository-share-dialog-long-name-and-many-people-at-two-widths | missing-state | The error states row names only write failures; the dialog's own read failure ("Couldn’t load who has access") and "Loading…" (legal-repository-document.share.r.the-dialog-lists-who-has-access) have no row. That rule is not among the rules this slice asks a row for, so it does not block here | Add a row that fails the dialog's read and reads "Couldn’t load who has access" when the feature's full proofs run | no |
| pr1.10 | proof.repository-share-invite-adds-a-viewer | weak-expected | share.md says sharing writes no history row and does not move Last updated; no row reads either, so a build that moves Last updated on Invite passes (prose, not a rule sentence) | Add stored: Birch Labs NDA <tag>'s Last updated is the same as before the invite | no |
| pr1.11 | proof.repository-share-dialog-long-name-and-many-people-at-two-widths | weak-expected | V1's 60-character name and email are read in the chip and in the list, but not in the picker list (screen.repository-share-dialog.person-option) at 390 px | Add a screen part: at 390 px, V1's option shows name and email inside the option, whole or with an ellipsis and hover text | no |
