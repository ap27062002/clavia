---
id: proof-review.every-version-editable.round-3
kind: proof-review
slice: feat.every-version-editable
reviewed_by: proof-reviewer-lb-561-round-3
round: 3
status: done
---

# Proof review: feat.every-version-editable, round 3 (LB-561)

A fresh reviewer: wrote no row, no book page and no earlier round. Read from the book only: `feature_proofs.py check` for the feature (P20 to P26 at 0), the 7 rows added since round 2 in prd/proofs.md, the rules they prove as they stand now (add.md, download.md, edit-in-place.md, delete.md and 00-about.md under prd/part-4-requests/legal-document/), their examples, and their decisions (dec.2026-11-11.the-last-stored-version-keeps-its-live-doc, an-edited-version-leaves-as-it-stands, a-cleared-approval-writes-one-line-and-tells-nobody, a-word-edit-clears-an-approval, one-edit-line-per-version, a-kept-comparison-is-made-again-as-its-next-version, a-delete-removes-each-versions-word-file). No code was read. The other 18 rows of the feature were read for anything that contradicts these 7 rules; none does (proof.an-edit-clears-v2s-approval, proof.ana-types-into-v1-in-place, proof.an-older-version-added-since-takes-an-apply and proof.a-delete-erases-every-versions-doc count Activity rows only where no approval is cleared, or do not count them; every other row's setup says its versions were added since every version became editable, so none meets the old-data rule).

Round 2 findings: ev2.01 and ev2.02 are on rows outside this round's scope and were re-read only for contradictions: proof.an-edit-clears-v2s-approval now tries the card apply on v3 with v4 untouched (ev2.02 fixed); ev2.03 and ev1.04 were not blocking and are not re-judged here.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 7 |
| proofs with a wrong build tried | 7 |
| rules and journey steps checked against their row | 7 |
| findings, blocking | 3 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.the-last-stored-version-keeps-its-live-doc | (a) the upload works as today: v3 takes the live doc D and v2 goes read only; (b) v2 gets a new doc made from a snapshot of D; (c) v3's doc is built from D, not from its file; (d) every old version gets an editable doc | no: v2 must be D with 'thirty months (mutual)', v3 must have its own handle and show 'two years' and Non-solicitation, v1 must have no doc and show the older-version line | pass |
| proof.an-edited-v1-leaves-as-it-stands | (a) download, email and signature all read v1's stored file; (b) download reads v1's doc but email and signature read the stored file; (c) the signing automation is handed a file, and the prover picks v1's stored file, or the edited text, for it | (a), (b) no: each of the three files is read for 'eighteen months'; (c) yes for the signature part: the row says only "sending v1", not that the call names the version and no file, so the prover can make that part pass or fail by what he passes (ev3.01) | fix |
| proof.a-cleared-approval-writes-one-line-and-tells-nobody | (a) no approval line; (b) the line names the newest version; (c) the clear sends the usual approval notice to the approvers; (d) the clear notifies the request's other people (Ana, Ben, the legal admin, the assignee), not the approver | (a), (b), (c) no: the Activity count, the v2 name and Priya's N0 and M0; (d) yes: only Priya's notices and mails are counted, so the rule's "no message to anybody" is shown for one person (ev3.02) | fix |
| proof.a-word-edit-clears-v2s-approval | (a) a Word edit leaves the approval; (b) a Word edit restarts or clears v1's waiting approval; (c) a Word edit coming back into any version clears the approval of the document's newest version, not of the version edited | (a), (b) no; (c) yes: v2 is both the version edited and the newest, and no other version holds an approval, so a build keyed to the newest passes (ev3.03) | fix |
| proof.ana-edits-v1-and-v3-in-one-burst | (a) the burst kept per person per document, as today; (b) per version but not per person; (c) a line on every save; (d) the last editor set only on a save into the newest | no: Ana's v3 line, Ben's v1 line, no fourth line at minute 8, and Ben as last editor after his minute 6 save into v1 | pass |
| proof.a-kept-comparison-is-made-again-when-opened | (a) the redline made again in place; (b) made again from v1 as stored; (c) made again on every open; (d) made again eagerly on every save into v1, not when opened | (a), (b), (c) no: Ben's note on the redline's v1, 'one year' nowhere on its v2, no third version on the second open; (d) mostly no: 'exactly 2 versions' catches it once v1's edit makes more than one save, but not if it makes one (ev3.04, not blocking) | pass |
| proof.a-delete-removes-each-versions-word-file | (a) only the newest version's file is deleted; (b) every file in the request's folder is deleted; (c) the files are deleted by a later clean-up run; (d) Ben's open session saves the file back | no: W1 and W3 gone, WM kept, both steps in the delete's own run, and the folder read again after Ben's 'x' | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| ev3.01 | proof.an-edited-v1-leaves-as-it-stands | seeded-wrong | the signature part is a hand call "sending v1", but the row does not say what the call is given; if the prover hands it a file or a handle, he, not the build, picks the words, so a send that takes v1 as stored passes when he passes v1's live words, and the row says nothing of which | say in the action that the call names only the Northwind NDA and its version v1 (the document and the version number), never a file, a handle or text; if the signing automation takes no version, mark the signature part not runnable until a screen reaches it and say so in the row | yes |
| ev3.02 | proof.a-cleared-approval-writes-one-line-and-tells-nobody | missing-person | the rule says the clear sends "no message to anybody, the approvers included", but only Priya's notices and mails are counted; the fail if's "or anybody" has no part that reads anybody else, so a build that tells Ana, Ben, Mia or the request's assignee passes | in the setup also count the app notices and test-inbox mails of Ana, Ben, Mia (actor.legal-admin) and RQ-1750's assignee; then: each still has the same count after 5 minutes | yes |
| ev3.03 | proof.a-word-edit-clears-v2s-approval | wrong-build-passes | v2 is the newest version and the only approved one, so a build that clears the newest version's approval whenever any Word session's edits come back passes; the feature's point is an older version | upload v3 (added since, through the app) and have Priya approve v3 the same way, untouched; then: v3 still holds Priya's approval after Ben's Word edits come back into v2 and v1; fail if: v3 loses its approval | yes |
| ev3.04 | proof.a-kept-comparison-is-made-again-when-opened | weak-expected | a build that remakes the redline when v1 is saved, not when it is opened, passes if v1's edit is one save; only the v1 side is edited, never v2 | optional: count the redline's versions before Ana opens it (still 1) and after (2); or add a second case where v2 is edited | no |
| ev3.05 | proof.a-cleared-approval-writes-one-line-and-tells-nobody | weak-expected | 'two approval lines' only fires if the edit makes more than one save; a build that writes the approval line on every save into v2 may pass with one save | optional: after Saved, Ana adds ' (mutual)' to v2's Term and waits for Saved; then still exactly 1 approval line | no |

## After round 3 (not a fresh review)
The writer fixed ev3.01, ev3.02 and ev3.03 (and ev3.04, ev3.05). The session that ran the line checked each fix against the finding's own words in prd/proofs.md: the signing call names only the document and v1; notices and mails of Priya, Ana, Ben, Mia and the assignee are counted; untouched approved v3 keeps Priya's approval. Round 3 was the last round the skill allows, so no fresh round 4 was run.
