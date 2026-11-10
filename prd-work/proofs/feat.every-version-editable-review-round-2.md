---
id: proof-review.every-version-editable.round-2
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-2
round: 2
status: done
---

# Proof review: feat.every-version-editable, round 2 (LB-561)

A fresh reviewer: wrote no row, no book page and not round 1. Read from the book only: `feature_proofs.py check` for the feature (P20 to P26 at 0), the 16 LB-561 rows in prd/proofs.md, the sentences of the rules they prove (edit-in-place, accept-reject-change whole page, apply-suggestion, delete, legal-document 00-about signing lock, propose-edits-by-chat.r.which-version-a-chat-proposes-into, status unknown) and round 1's review (now `feat.every-version-editable-review-round-1.md`). No code was read.

Round 1 findings: ev1.01 partly fixed (the accept path is now tried, on v1 with Accept all tracked edits; the apply and undo from a card path is still not tried, see ev2.02); ev1.02 still open in a new form (see ev2.01): the writer rightly did not follow round 1's fix, since the book's Show changes lists only the changes Clavia proposed and never people's tracked edits (legal-document.accept-reject-change.r.legal-accepts-or-rejects-one-change: "list only the open changes Clavia proposed"), so listing Ben's 'eighteen months' would have been a wrong expected; but with no change of Clavia's in any version the list half of the rule is still not shown; ev1.03 fixed (a `run:` part reads every editable doc erased before the row goes; the re-run half is ev2.03, not blocking); ev1.04 still open, not blocking; ev1.05 fixed (v1 holds a tracked change and an applied card before the send; Apply, Undo, Accept, Reject and the ⋯ items are read off, the straight calls refused, R1/P1 read after).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 16 |
| proofs with a wrong build tried | 16 |
| rules and journey steps checked against their row | 18 |
| findings, blocking | 2 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.ana-types-into-v1-in-place | the save on v1 writes the Activity line from the current version (v3), or a Save makes v4 | no: A0+1 pointing at v1, "naming v1" on screen, no v4, current still v3, R2 and R3 | pass |
| proof.two-versions-typed-at-once-meet-no-clash | clash check keyed by document, not version; or v2's edit lands in v3's store | no: first edits meet no clash, the second on v2 meets exactly one, v3's Liability read | pass |
| proof.an-edit-clears-v2s-approval | the approval is cleared by the typing save and by Accept all tracked edits, but an apply or undo from a playbook card on an approved version leaves it | yes: no part applies or undoes a card on an approved version (ev2.02) | fix |
| proof.editing-v1-waiting-for-approval-asks-to-restart | the edit treats a waiting approval as given and clears it; or Ben who only looked is asked | no: W1 read after Keep it, Ben shown no dialog | pass |
| proof.ana-marks-v1-and-v3-each-their-own | marks in one store per document, drawn by a version filter | no: each version's own doc is read for exactly 1 tracked change, v2 at R2 with 0 | pass |
| proof.accept-all-on-v1-leaves-v3s-marks | Show changes on v1 lists the open Clavia changes of every version, while Accept all settles v1 only | yes: no version holds a change of Clavia's, so v1's list is empty under the wrong build too (ev2.01) | fix |
| proof.v1-opens-as-its-own-word-file | Open in Word on v1 makes the file from the newest; a second open makes a second file | no: 'one year' and no Non-solicitation in Ana's file, Ben joins the same file, exactly 2 files | pass |
| proof.v2s-word-file-comes-back-after-v3-came | the session close writes into the newest version | no: v3 at R3, v2 reads 'three years', no v4 | pass |
| proof.a-delete-erases-every-versions-doc | (a) the run removes the row first and the docs after; (b) only the newest doc is erased; (c) the run erases docs first but a re-run after a stop part way fails on the doc already gone and never removes the row | (a), (b) no: the `run:` order part and the three handle reads; (c) yes, not tried (ev2.03, not blocking) | pass |
| proof.a-thread-on-v1-stays-when-v1-is-edited | the edit re-anchors the thread to the newest, or rewrites its quote | no: C1's version v1, quote 'one year', v2's comments without it | pass |
| proof.v1s-word-file-carries-v1s-threads | the sync writes to the document's newest working file | no: v3's file must hold neither comment; only the add is tried (ev1.04, not blocking) | pass |
| proof.a-signed-nda-locks-every-version | the lock is checked on typing only; Apply, Undo, Accept/Reject and the ⋯ menu on an older version skip it, server side too | no: Apply and Undo read off and their straight calls refused, Accept/Reject not offered, R1/R2/R3 and P1 read after every try, and the void unlocks v1 | pass |
| proof.a-comparison-takes-v1-as-it-stands | the comparison reads the newest as it stands and an older one as stored | no: 'one year' shows nowhere; v2's typed heading shows | pass |
| proof.a-new-version-while-v2-is-on-show-is-v4 | the upload with v2 on show numbers it v3 or builds it from v2's doc | no: 'Upload v4', list v4..v1, v4 reads 'four years' | pass |
| proof.v3-keeps-its-own-doc-when-v4-comes | v4's upload overwrites v3's doc text | no: v3 keeps 'three years' and takes ' (mutual)', handles all distinct | pass |
| proof.a-word-session-on-v1-refuses-sending-v3 | the send checks only a session on the version being sent | no: the first send of v3 is refused while Ana is in v1's file, naming her session | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| ev2.01 | proof.accept-all-on-v1-leaves-v3s-marks | weak-expected | the rule says Show changes shall "list and settle that version's own open changes"; Show changes lists only Clavia's changes (accept-reject-change.r.legal-accepts-or-rejects-one-change), and no version holds one, so a Show changes that lists every version's Clavia changes still shows nothing on v1 and passes; the row's own fail if "lists a change of v3" can never fire | in the setup write one open tracked change marked as Clavia's into v3's editable doc straight to the store, the way propose-edits-by-chat writes one into the newest (not through a chat, so the unknown propose-edits-by-chat.r.which-version-a-chat-proposes-into is not touched); then: Show changes on v1 says 'No changes to review.'; Show changes on v3 lists exactly that change of Clavia's; after Accept all tracked edits on v1, v3's Clavia change is still open and v3 still at R3; fail if: v1's list shows v3's Clavia change | yes |
| ev2.02 | proof.an-edit-clears-v2s-approval | weak-expected | the rule clears the approval on a save "typed in place, applied or undone from a card, or settled by accepting or rejecting a change"; the row now tries typing (v2) and an accept (v1) but no card apply or undo, a separate path (the apply call); a build whose apply leaves the approval passes | add v4 (uploaded and approved like the others, never touched, as the version that must keep its approval) and, on approved v3, Ana runs the NDA playbook and applies Fallback 1 on the Term card (screen.request-doc-playbook.apply); stored: v3 holds no approval, v4 still holds Priya's; fail if: v3 still holds the approval after the apply | yes |
| ev2.03 | proof.a-delete-erases-every-versions-doc | weak-expected | the "can be run again and finishes the rest" half is not tried; a re-run that fails on a doc already erased passes | optional: a part-way case where the run stops after H1 is erased, is run again, and then H2 and H3 read nothing and the row is gone | no |
| ev1.04 | proof.v1s-word-file-carries-v1s-threads | weak-expected | only an add is carried each way; reply, resolve, reopen and delete on v1 are not tried (round 1, still open) | add a resolve of 'Cap looks low' on v1 and check it reaches v1's file and not v3's | no |
