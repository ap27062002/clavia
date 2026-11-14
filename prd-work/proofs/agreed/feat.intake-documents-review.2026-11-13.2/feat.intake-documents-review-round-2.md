---
id: proof-review.intake-documents.round-2
kind: proof-review
slice: feat.intake-documents
reviewed_by: proof-reviewer-view-only-r2
round: 2
status: done
---

# Proof review: feat.intake-documents, round 2

## 1. Counts
| measure | count |
|---|---|
| proofs read | 8 |
| proofs with a wrong build tried | 8 |
| rules and journey steps checked against their row | 13 |
| findings, blocking | 1 |
| findings, not blocking | 10 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.v2-shows-bens-change-and-takes-no-typing | a requester or stakeholder pane that takes typing, or shows Open in Word, or draws v2 as plain HTML with fewer pages; and a right build whose requester pane draws Ben's change differently from Ana's | Ana, Priya and Sam each open v2 and type 'xyz'; v2's file has 6 pages and a first heading the test reads; H2, R0, the version count and A0 are read before and after; but Priya's and Sam's panes are compared with Ana's picture I0, which holds Ben's change drawn the way Ana sees it | no for the lazy builds (page count, heading, xyz, H2 and R0 catch them); but a right build fails it if who sees tracked changes (still undecided) differs per person (pr2.01) | fix |
| proof.no-selection-or-highlight-on-v2 | a floating Ask about this selection control that shows beside the dragged words and goes away before the later compare; a pane that scrolls to the clause or highlights it | the drag on 'three years' on page 1 is followed at once by picture I1; the Governing law clause starts on page 12 in a 30-page file, so a scroll to it moves S0; the Ask tab and each row press are read against S0 and I0 | no: I1 straight after the drag, the Ask tab check and S0 after Run and each row press catch them | pass |
| proof.clavias-change-is-settled-in-word | Accept and Reject kept in the pane, the toolbar or the row menu; all or none of the changes settled after Word | the row looks in all three places; Word accepts the Term change and rejects the Confidentiality one, so a build that settles all or none fails the two stored counts and the kept and lost words; the look is every 30 seconds up to 10 minutes, as the journey says; Clavia's change is retried up to 3 times | no: stored 2 open changes, then 0, and the words kept and lost catch it | pass |
| proof.the-chat-panel-shows-the-nda-read-only | Email with Outlook shown to Ben (not assignee, not admin) or missing for Mia or Ana; v1 shown; typing taken; Clavia's change as plain words in the download | Ana is assigned, Ben is neither assignee nor admin, Mia is an admin and not assignee, each gets their own Clavia change on v2, so each header rule has a person who flips it; 'xyz' is typed into Ana's panel; the downloaded file is opened in Word | no: the per-person header lists, the version shown, the tracked change in the file and the 2 versions count catch it | pass |
| proof.a-long-nda-in-the-view-and-the-panel | headers and the version list cut or pushed out at a narrow window, a version number cut, or a build that stops drawing after a few pages | the window is set to 1280 x 700 and 390 x 700 px; the 200-character title, 12 versions each with a 120-character name typed into Version name on the upload dialog, a 40-page file and a 12-column table are all made; page 40 and its last line must be reached; Clavia's change is retried up to 3 times | no: the version list scroll at 700 px, the ellipses and hover, and page 40 catch it; v1's name is not made by a dialog (pr2.02, wording only) | pass |
| proof.clavias-answer-on-the-view-only-build | Clavia writes into v1, writes plain words in v2, or edits the signed MSA; or a reply that holds an internal host or a tool name | v2 is newest of 2, P2 is read before, the MSA is out for signature by the hand-made call (said in the setup), M0 is read before; Priya's retries are not needed; the expected holds exactly 1 open tracked change and every other word equal to P2 | no: the stored counts, P2 and M0 catch it | pass |
| proof.a-chat-proposes-into-v2-while-v1-is-on-show | the proposal lands in v1 because v1 is on show; Priya's ask writes something | v1 is on show while v2 is newest (Ana picks v1), v1's editable doc revision R1 and P2 are read before, and Priya asks from her own browser | no: v1 still at R1, v2's 2 marks and 'Only the legal team edits this document.' catch it; the row runs on the kept-editor build (pr2.03, wording only) | pass |
| proof.ana-edits-v3-twice-in-one-burst-and-once-after | one Activity line per save, or Ben's save merged into Ana's burst | saves at minute 0, 4, 5 and 11: the 10-minute window from minute 0 holds minute 4 and ends before minute 11, and Ben's save at minute 5 is another person's, so exactly 3 lines | no: the 3 exact lines and the last editor after each save catch it; the row runs on the kept-editor build (pr2.03, wording only) | pass |

## 3. Findings
Status of each round 1 finding now is the first word of its "what is wrong" cell.
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.v2-shows-bens-change-and-takes-no-typing | weak-expected | fixed-as-not-applicable: round 1 asked the row to expect Ben's tracked change drawn on v2; who sees a version's tracked changes is legal-document.edit-in-place.r.tracked-changes-shown-to-everyone, status unknown with an open one-way PM question (q.legal-document-view-only-tracked-changes-for-everyone), so a row may not expect it. The row stays silent on it, as it must until the PM answers | nothing now; when the PM answers, a row for that rule is written then | no |
| pr1.02 | proof.v2-shows-bens-change-and-takes-no-typing | missing-person | fixed: Priya (requester) and Sam (stakeholder) each open v2 and type 'xyz'; neither page has Open in Word; H2 and R0 are read again after them (this still covers journey step 3) | nothing | no |
| pr1.03 | proof.v2-shows-bens-change-and-takes-no-typing | not-runnable | fixed: the pane holds 6 pages with the first heading 'Mutual Non-Disclosure Agreement', and a line above the pane says Ana is looking at v1 after she picks v1 | nothing | no |
| pr1.04 | proof.no-selection-or-highlight-on-v2 | wrong-build-passes | fixed: picture I1 is taken straight after the drag, with a screen part and a fail if on a control, chip or menu | nothing | no |
| pr1.05 | proof.a-long-nda-in-the-view-and-the-panel | seeded-wrong | fixed: the window is set to 1280 x 700 px and 390 x 700 px in the action, and v2 to v12 names are typed into Version name on the upload dialog (a real field, screen.request-page.version-upload-dialog). One part is left: see pr2.02 | see pr2.02 | no |
| pr1.06 | proof.a-long-nda-in-the-view-and-the-panel | wrong-answer | fixed: the retry clause (ask again up to 3 times, then not run with Clavia's words) is in the setup | nothing | no |
| pr1.07 | proof.a-long-nda-in-the-view-and-the-panel | weak-expected | fixed: scrolling reaches page 40 and its last line, in the view and in the panel, at both widths | nothing | no |
| pr1.08 | proof.clavias-change-is-settled-in-word | weak-expected | fixed: the look is every 30 seconds up to 10 minutes | nothing | no |
| pr2.01 | proof.v2-shows-bens-change-and-takes-no-typing | wrong-answer | Priya's and Sam's panes must match Ana's picture I0, which holds Ben's tracked change drawn the way Ana sees it. Who sees a version's tracked changes is undecided (a requester may see it drawn differently, on main only Clavia's are drawn), so a right build may fail the row whichever way the PM answers | compare Priya's and Sam's panes by what the row can settle: the 6 pages, the first heading, no 'xyz' and no Word comment mark; read each one's own picture before typing and compare it with the same one after; do not compare with I0 and name no tracked change | yes |
| pr2.02 | proof.a-long-nda-in-the-view-and-the-panel | seeded-wrong | v1's name 'is set the same way by her first upload's Version name', but the first upload on the Documents tab has no Version name field: v1 reads '<document name> v1' (legal-document.add.r.the-first-version-is-named-for-the-document). The step cannot be done; v1 still ends in an ellipsis, as it is longer than 120 characters | say v1 reads the 200-character title and v1, and drop the claim that its name is typed | no |
| pr2.03 | proof.a-chat-proposes-into-v2-while-v1-is-on-show; proof.ana-edits-v3-twice-in-one-burst-and-once-after | not-runnable | both rows type into the page and expect Show changes with Accept and Reject; the slice's tasks.md says they run on a build made with VITE_DOCUMENT_EDITING=1, but neither row says so, and the view-only build passes none of it. A prover who runs them on the default build records a false fail | name the build in each row's setup, as proof.clavias-answer-on-the-view-only-build names its own | no |
