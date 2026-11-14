---
id: proof-review.intake-documents.round-1
kind: proof-review
slice: feat.intake-documents
reviewed_by: proof-reviewer-view-only-r1
round: 1
status: done
---

# Proof review: feat.intake-documents, round 1

## 1. Counts
| measure | count |
|---|---|
| proofs read | 8 |
| proofs with a wrong build tried | 8 |
| rules and journey steps checked against their row | 13 |
| findings, blocking | 7 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.v2-shows-bens-change-and-takes-no-typing | the pane draws v2 with Ben's tracked change silently accepted (or dropped), or is read only for Ana but typeable for Priya or Sam | Ben's file has one strike and insert and one Word comment, so the comment checks bite; but no expected part reads the strike or insert, and Priya is seeded yet never opens v2 | yes: it passes (pr1.01, pr1.02, pr1.03) | fix |
| proof.no-selection-or-highlight-on-v2 | a floating Ask Clavia button beside the selected words, gone again by the time the pane is compared with I0 | 'three years' is dragged on page 1 and Governing law starts on page 12, so a scroll to the clause shows against S0; but the pane is compared only after the answer, Run and the row presses, not right after the drag | yes: it passes (pr1.04) | fix |
| proof.clavias-change-is-settled-in-word | Accept and Reject kept in a hidden place the row never opens (the Word view's own toolbar); none found in the places named | the row looks in the pane, its toolbar and the document row's menu, and Word accepts one change and rejects the other, so a build that settles all or none fails; Clavia's change is retried up to 3 times until it matches | no: the stored counts of open changes (2, then 0) and the kept and lost words catch it | pass |
| proof.the-chat-panel-shows-the-nda-read-only | the panel offers Email with Outlook to Ben (not assignee, not admin), or lacks Open in Word for Mia; or shows v1 | Ana is assigned, Ben is a lawyer who is neither assignee nor admin, Mia is an admin who is not assignee, and the NDA has v2, so each header rule has a person who flips it; 'xyz' is typed into the panel | no: the per-person header lists, the version shown and the downloaded file's tracked change catch it | pass |
| proof.a-long-nda-in-the-view-and-the-panel | headers and version list drawn in a window tall enough that nothing is cut; or a build that stops drawing the file after a few pages | the 200-character title, 12 versions and the wide table are real, but the 700 px height is only in the expected, the 120-character version names have no stated way to be made, and nothing reads page 40 | yes: it passes (pr1.05, pr1.06, pr1.07) | fix |
| proof.clavias-answer-on-the-view-only-build | Clavia writes the change into v1, or writes plain words in v2, or edits the signed MSA | the NDA's v2 is newest of 2, P2 is read before, the MSA is out for signature by the hand-made call (said in the setup), and M0 is read before; the expected holds exactly 1 open tracked change and every other word as P2 | no: the stored counts and the MSA's M0 catch it | pass |
| proof.a-chat-proposes-into-v2-while-v1-is-on-show | the proposal lands in v1 because v1 is on show | v1 is on show while v2 is newest, and v1's revision R1 and P2 are read before | no: v1 still at R1 and v2's marks catch it | pass |
| proof.ana-edits-v3-twice-in-one-burst-and-once-after | one Activity line per save, or Ben merged into Ana's burst | saves at minute 0, 4, 5 and 11 make a 10-minute window cross exactly between 4 and 11, and Ben saves at minute 5 | no: the 3 exact lines and the last editor after each save catch it | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.v2-shows-bens-change-and-takes-no-typing | weak-expected | the row is named for Ben's change but no part says v2's Term shows 'two years' struck and 'three years' inserted, marked by Ben; a build that draws v2 with the change accepted or dropped passes (the rule says the view shows the version's tracked changes) | add a screen part: v2's Term shows 'two years' struck and 'three years' inserted, marked as Ben's, before and after the keys, Overview and back, and the reload; add the same to fail if | yes |
| pr1.02 | proof.v2-shows-bens-change-and-takes-no-typing | missing-person | only Ana opens and types; Priya (seeded) and a stakeholder never do, so a build that takes no typing from Ana but lets a requester or stakeholder type passes; journey step 3 (Sam sees the same Word file, read only, with no Open in Word) is shown by no row | add Priya and a stakeholder Sam: each opens v2, clicks in the Term clause, types 'xyz', and the pane matches I0; Sam's page has no Open in Word; stored: H2 unchanged | yes |
| pr1.03 | proof.v2-shows-bens-change-and-takes-no-typing | not-runnable | 'its pages and clauses in the file's own layout' has no oracle, so a read only editor drawn as plain HTML passes; journey step 8's line above v1 saying she is looking at v1 is not in expected | name a measure a prover reads, such as the pane's page count and the page 1 heading text as the file holds them, and add the v1 line above the pane after Ana picks v1 | yes |
| pr1.04 | proof.no-selection-or-highlight-on-v2 | wrong-build-passes | the pane is compared with I0 only after the answer, Run and the row presses; a floating Ask about this selection control that shows beside the dragged words and goes away passes | add a screen part read straight after the drag: no control, chip or menu appears near the selected words or in the pane, and the pane matches I0 apart from the browser's own selection; fail if the same | yes |
| pr1.05 | proof.a-long-nda-in-the-view-and-the-panel | seeded-wrong | the version list is read 'at a window 700 px high' only in the expected, the action sets no height, so the 12 rows may fit and the scroll never arises; and '120-character version name' has no way to be made, since a new version is named from the document's name (legal-document.add first-version name rule) | in the action, set the window to 1280 x 700 px and 390 x 700 px; in the setup, say how each version name reaches 120 characters (rename in the app, or a file name that makes it) | yes |
| pr1.06 | proof.a-long-nda-in-the-view-and-the-panel | wrong-answer | no step handles Clavia not making a change; every other row records not run after up to 3 asks, here a missed change means no panel and the row fails a right build | add the same retry clause: ask again up to 3 times, then record not run with Clavia's words | yes |
| pr1.07 | proof.a-long-nda-in-the-view-and-the-panel | weak-expected | 'scrolls page after page' reads no end of the file; a build that draws only the first pages of the 40 passes | add: scrolling the pane reaches page 40 and its last line, in the view and in the panel, at both widths | yes |
| pr1.08 | proof.clavias-change-is-settled-in-word | weak-expected | journey step 5 waits up to 10 minutes for Word's sync, the row looks only up to 5, so a right build syncing in 7 minutes fails | change the wait to look every 30 seconds, up to 10 minutes | no |
