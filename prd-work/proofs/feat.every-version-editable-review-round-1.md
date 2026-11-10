---
id: proof-review.every-version-editable.round-1
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561
round: 1
status: done
---

# Proof review: feat.every-version-editable, round 1 (LB-561)

Read from the book only: `feature_proofs.py list` and `check` for the feature (P20 to P26 at 0), the 16 LB-561 rows in prd/proofs.md, the states table, and the sentences of every rule the rows prove (edit-in-place, track-changes, accept-reject-change, open-in-editor, reclaim-as-version, delete, add, legal-comment, sync-comment, legal-document 00-about), plus edit-in-place.r.leaving-after-edits-asks-to-restart-an-approval and the unknown edit-in-place.r.a-word-edit-and-an-approved-version. No code was read.

legal-document.edit-in-place.r.an-edit-clears-the-versions-approval now covers only saves made on the request page; no row asserts that a Word edit clears or keeps an approval (the two Word rows seed no approval), and no row relies on an unknown rule.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 16 |
| proofs with a wrong build tried | 16 |
| rules and journey steps checked against their row | 18 |
| findings, blocking | 4 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.ana-types-into-v1-in-place | the save on v1 writes the Activity line from the current version (v3), or a Save makes v4 | no: A0+1 pointing at v1, "naming v1" on screen, no v4, current still v3, R2 and R3 | pass |
| proof.two-versions-typed-at-once-meet-no-clash | clash check keyed by document, not version; or the two docs share one store so v2's edit lands in v3 | no: first edits must meet no clash, second (both on v2) must meet exactly one, v3's Liability read | pass |
| proof.an-edit-clears-v2s-approval | only the typing save clears an approval; an apply, an undo or an accept on an approved version leaves it | yes: the row only types; the sentence names "applied or undone from a card, or settled by accepting or rejecting a change" (ev1.01) | fix |
| proof.editing-v1-waiting-for-approval-asks-to-restart | the edit treats a waiting approval as given and clears it; or the dialog asks Ben who only looked | no: W1 read after Keep it, Ben shown no dialog | pass |
| proof.ana-marks-v1-and-v3-each-their-own | marks kept in one store per document and drawn by version filter | no: each version's own editable doc is read for exactly 1 tracked change, v2 at R2 with 0 | pass |
| proof.accept-all-on-v1-leaves-v3s-marks | Show changes on v1 lists every version's open changes while Accept all settles v1 only | yes: no part reads the Show changes list; the sentence says "list and settle that version's own open changes" (ev1.02) | fix |
| proof.v1-opens-as-its-own-word-file | Open in Word on v1 makes the file from the newest; a second open makes a second file | no: 'one year' and no Non-solicitation in Ana's file, Ben joins the same file, exactly 2 files | pass |
| proof.v2s-word-file-comes-back-after-v3-came | the session close writes into the newest version | no: v3 at R3, v2 reads 'three years', no v4 | pass |
| proof.a-delete-erases-every-versions-doc | the delete run removes the document row first and the editable docs after it, so a run that stops part way leaves docs no one can find | yes: the row only reads the end state; the sentence says "in the same run and before the document row goes, so a run that stops part way can be run again and finishes the rest" (ev1.03) | fix |
| proof.a-thread-on-v1-stays-when-v1-is-edited | the edit re-anchors the thread to the newest, or rewrites its quote | no: C1's version v1, quote 'one year', v2's comments without it | pass |
| proof.v1s-word-file-carries-v1s-threads | the sync writes to the document's newest working file | no: v3's file must hold neither comment; only the add is tried (ev1.04, not blocking) | pass |
| proof.a-signed-nda-locks-every-version | the lock is checked on typing and apply, but Accept, Reject, the ⋯ menu and Undo on an older version skip it | yes: the sentence says no version shall "take an apply or an undo, settle a tracked change"; the row has no open tracked change or applied card on v1 (ev1.05) | fix |
| proof.a-comparison-takes-v1-as-it-stands | the comparison reads the newest as it stands and an older one as stored, as today | no: 'one year' must show nowhere; v2's typed heading must show | pass |
| proof.a-new-version-while-v2-is-on-show-is-v4 | the upload with v2 on show numbers it v3 or builds it from v2's doc | no: 'Upload v4', list v4..v1, v4 reads 'four years' | pass |
| proof.v3-keeps-its-own-doc-when-v4-comes | v4's upload overwrites v3's doc text, as today | no: v3 keeps 'three years' and takes ' (mutual)', handles all distinct | pass |
| proof.a-word-session-on-v1-refuses-sending-v3 | the send checks only a session on the version being sent | no: the first send of v3 must be refused while Ana is in v1's file, naming her session | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| ev1.01 | proof.an-edit-clears-v2s-approval | weak-expected | only a typed save is tried; the rule's sentence also clears the approval on a save from an apply or undo from a card and from accepting or rejecting a change, which a build is likely to route through another path; a build that clears only on typing passes | also approve v1 by hand in the setup, with one open tracked change on v1 made before the approval; with v1 on show Ana presses Accept on that change (screen.request-page.live-doc-show-changes); stored: v1 holds no approval, v3 still holds Priya's; fail if: v1 still holds the approval | yes |
| ev1.02 | proof.accept-all-on-v1-leaves-v3s-marks | weak-expected | the Show changes list is never read, so a list that shows every version's changes passes | before Accept all, Ana presses Show changes on v1; screen: it lists exactly 1 change, Ben's 'eighteen months', and not Ana's 'three years'; fail if: the list on v1 shows v3's change | yes |
| ev1.03 | proof.a-delete-erases-every-versions-doc | weak-expected | the order and re-run half of the sentence is not shown; a delete that removes the row before the docs, and leaves orphans when it stops part way, passes | add a `run:` part: the delete run erases H1, H2 and H3 before its step that removes the legal_document row; or a part-way case where the run stops after H1 is erased, is run again, and then H2 and H3 read nothing and the row is gone; add `run` to the oracle | yes |
| ev1.05 | proof.a-signed-nda-locks-every-version | weak-expected | the lock is shown for typing, apply and Open in Word only; the sentence also forbids an undo and settling a tracked change on every version, and no row tries them on an older version while out | before the send, Ana makes one tracked change in v1 and applies Fallback 1 to Liability on v1 (then read R1); while out, screen: Accept, Reject and the ⋯ items are off on v1 and Undo is off on the Liability card; stored: v1 still at R1; fail if: v1's change can be settled or the apply undone while out | yes |
| ev1.04 | proof.v1s-word-file-carries-v1s-threads | weak-expected | only an add is carried each way; reply, resolve, reopen and delete on v1 are not tried | add a resolve of 'Cap looks low' on v1 and check it reaches v1's file and not v3's | no |
