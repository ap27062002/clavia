---
id: proof-review.request-doc-playbook-ask.round-3
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: proof-reviewer-doc-playbook-ask-r3
round: 3
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 3

Read from the book only: the feature's 31 rules, 1 target and 8 journey steps with their examples (`feature_proofs.py list`), the 40 draft rows in prd/proofs.md and the states table, round 2's review (feat.request-doc-playbook-ask-review-round-2.md), the refine-suggestion page's ripple rows (legal-document.refine-suggestion.k.deleted-link), the apply-suggestion page's older-version rule and questions, and the playbook archive rules (obj-lb-playbook.lb-playbook-archive-archive, who may archive). No app/, backend/ or build plan was read. `feature_proofs.py check` gives P20 to P26 all 0.

Since round 2, 3 rows changed or are new (the only rows `git diff prd/proofs.md` shows): proof.a-legal-admin-runs-and-applies (changed), proof.an-older-version-takes-no-apply (new: the rule legal-document.apply-suggestion.r.an-older-version-takes-an-apply now says Apply is off on an older version), and proof.edit-with-ai-after-the-playbook-is-archived (new). These 3 were reviewed in full. Of the 37 unchanged rows, 9 were spot-checked again in full (1 in 4); the other 28 carry round 2's wrong build, re-read against the rules as they stand.

Round 2 findings, re-checked:
- pr2.01 fixed: the row now has `stored: the live doc is at a revision above R0, and the Term paragraph holds Fallback 1's words as exactly 1 tracked change, made by Mia`, and fail if names "the revision did not move" and "the tracked change names someone else". A server that refuses Mia's apply while the pane draws it from its own copy now fails.
- pr2.02 the setup half is fixed: Mia is on the app's Legal team and also holds the Admin role. The book half stays open (pr3.03).
- pr2.10 fixed: proof.edit-with-ai-after-the-playbook-is-archived is new and is named in screen.request-doc-playbook deleted-item. It matches legal-document.refine-suggestion.k.deleted-link ("a playbook changed or archived since does not stop it").
- pr2.03 to pr2.09 are book-owner questions the writer listed, not blocking; carried as pr3.03 to pr3.09.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 40 |
| proofs with a wrong build tried | 40 |
| rules and journey steps checked against their row | 40 |
| findings, blocking | 0 |
| findings, not blocking | 9 |

The 40 are 31 rules, 1 target and 8 journey steps.

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.run-lists-the-nda-worst-first | (spot-check) the run reads v1, lists in document order, and writes an Activity line | no: 'one year', document order, a v1 contract and an Activity line each fail it; A0 Activity rows read | pass |
| proof.run-progress-and-risk-bar | the foot note says "0 clauses done" the whole run | no: the count must rise once over a run of more than 2 readings (unchanged since round 2) | pass |
| proof.before-the-first-run | picking a playbook starts a run at once | no: 0 contracts and 0 analysis runs after 30 seconds (unchanged) | pass |
| proof.a-run-that-fails | a failed run shows an empty list as if it had ended | no: the fail if names it (unchanged) | pass |
| proof.a-search-with-nothing-says-so | the filter with nothing in it leaves a blank list | no: the line, the way back and N rows are checked (unchanged) | pass |
| proof.a-reload-starts-the-pane-clean | the pane reopens the stored contract after a reload | no: the reloaded pane must show the picker with no list (unchanged) | pass |
| proof.a-new-version-keeps-the-run-on-show | Re-run makes a second contract for v3 | no: the same record C1 must now name v3 (unchanged) | pass |
| proof.one-contract-per-playbook | contracts keyed on reader and document only | no: exactly 2 contracts, C1 unchanged (unchanged) | pass |
| proof.a-legal-admin-runs-and-applies | (changed) the server refuses a legal admin's apply and the pane draws the tracked change from its own copy; or the apply is written in the name of the person who ran the automation | no: the live doc revision must rise above R0 and the Term paragraph hold exactly 1 tracked change made by Mia | pass |
| proof.a-run-going-finishes-on-its-version | the run reads the document again at its end and sees v3 | no: Non-solicitation or v3 on the contract fails it (unchanged) | pass |
| proof.one-run-at-a-time-in-a-pane | Re-run is on while the run goes | no: readings each second and 1 run for Ana (unchanged) | pass |
| proof.a-delete-takes-the-runs | (spot-check) the delete takes every contract the deleter can see, the MSA's too, or leaves Ben's contract | no: both C-ana-nda and C-ben-nda must be gone and C-ana-msa with all its rows kept | pass |
| proof.priya-sees-no-playbook-results | the tab is hidden but the server gives the clause rows to anyone | no: the direct read as Priya must be refused (unchanged) | pass |
| proof.priya-cannot-run-a-playbook | the screen hides Run and the server runs anything | no: the direct call and 0 analysis runs (unchanged) | pass |
| proof.priya-cannot-apply-undo-or-refine | (spot-check) the server checks apply and undo but Edit with AI only on the screen | no: each of the 3 api calls must be refused, and 0 refine runs started by Priya | pass |
| proof.sam-sees-no-results-and-cannot-apply | a deal-team member is treated as legal | no: Sam's screen and direct call are both checked (unchanged) | pass |
| proof.priya-cannot-ask-clavia | the tab is turned off but the server answers a direct call | no: api refused, 0 clavia_agent runs (unchanged) | pass |
| proof.edit-with-ai-rewrites-the-card | the new wording is also written into the document | no: revision R0 and L0 on the page (unchanged) | pass |
| proof.edit-with-ai-that-gets-no-wording | an empty wording from Clavia blanks the card | not shown: the row tests a failed call, not an empty answer (pr3.04, book question) | pass |
| proof.apply-as-a-tracked-change | a whole-document guard refuses the Liability apply; Activity shows a raw id | no: the paragraph is read and fail if names both (unchanged) | pass |
| proof.apply-without-tracking | the words go in as a tracked change | no: 0 tracked changes on the paragraph (unchanged) | pass |
| proof.apply-with-a-comment-starts-a-thread | (spot-check) the comment is kept on the card only, sits on the old words, or Priya reads it; the confirm is on with an empty box | no: N0 plus 1 threads, the thread on the inserted words, Priya's tab, and 3 readings of the off button at R0 | pass |
| proof.a-comment-that-cannot-be-saved | a failed comment takes the words back out | no: the paragraph must hold Fallback 1 with N0 threads (unchanged) | pass |
| proof.clavia-proposes-a-clause-card | Clavia writes a tracked change and also shows a card | no: revision R0 and Show changes (unchanged) | pass |
| proof.apply-and-undo-claviass-clause-card | Undo on Clavia's card does nothing | no: Term must hold T0 and the card be open again (unchanged) | pass |
| proof.clavia-answers-quoting-the-nda | (spot-check) Clavia's tools read every document on the request, or v1 | no: the run's tool calls must read v2 only, and 'one year' fails it | pass |
| proof.a-document-chat-stays-out-of-history | the chat is listed in History or shared with Ben | no: H0, the MSA tab, Ben's tab (unchanged) | pass |
| proof.a-changed-clause-is-not-overwritten | the apply writes over Ben's typed words | no: 'three years' and revision R1 (unchanged) | pass |
| proof.a-clause-applied-to-first-is-not-overwritten | Ana's apply lands beside Ben's tracked change | no: Term must equal P1 at R1 (unchanged) | pass |
| proof.a-failed-apply-write-leaves-the-card-open | the card shows applied though the write failed | no: open card with a reason, menu on again, R0 (unchanged) | pass |
| proof.a-double-press-applies-once | (spot-check) the menu stays on during the write and the second press writes again | no: readings every 25 ms and exactly 1 tracked change, Fallback 1 once | pass |
| proof.an-older-version-takes-no-apply | (new) Apply stays on with v1 on show and writes into the newest live doc; Apply turns off but stays off after going back to v2; the run's cards are cleared on the version switch so "off on every card" holds for none; the line is the signed one | no: all N cards are read with v1 on show, with the exact older-version line; R0, T2 and F1 are read back; Apply on the Term card must be on and its menu open after going back to v2 | pass |
| proof.edit-with-ai-after-the-playbook-is-archived | (new) Edit with AI looks up the playbook clause on the server and refuses because the playbook is archived; the card goes blank on the archive; the new wording is also written into the document | no: the card must keep its clause and positions, its Fallback 1 must change from W1 to a twelve-month cap, and the live doc stay at R0 | pass |
| proof.a-signed-nda-takes-no-apply | (spot-check) the pane checks the lock only when the run is made, and the server takes a direct call | no: the lock is set after the run, all N cards and the direct call are checked | pass |
| proof.a-document-added-before-editing-takes-no-apply | no cards, so "Apply off on every card" holds for none | no: N at least 1 (unchanged; pr3.05 book question) | pass |
| proof.undo-takes-each-apply-back | the 2nd and 3rd applies never landed | no: each apply checked before Undo (unchanged) | pass |
| proof.undo-after-the-words-changed-is-refused | Undo takes out Ben's ' in full' with Ana's words | no: P2 at R2 (unchanged) | pass |
| proof.undo-after-an-accept-is-refused | (spot-check) after the accept, Undo finds no tracked change, does nothing and opens the card again | no: the card must say the clause changed since with Re-run, and P3 at R3 | pass |
| proof.the-keyboard-is-the-word-add-ins | keys on the request page do not match the Word add-in | no, if the runner can drive the Word add-in (pr3.08) | pass |
| proof.the-pane-carries-its-load | (spot-check) runs pile up in a queue but end within the hour; or one contract per document, not per reader | no: 0 queued or throttled is read on every run and question, and exactly 200 contracts, one per reader and document | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.edit-with-ai-after-the-playbook-is-archived | weak-expected | the row settles legal-document.refine-suggestion.k.deleted-link but does not name it in proves. That ripple also says a playbook changed since does not stop the card; the row only archives, so a build that re-reads the playbook clause's current wording is not tried. The rule it proves (edit-with-ai-rewrites-the-card) is shown | add legal-document.refine-suggestion.k.deleted-link to proves; may also have Mia change Liability's Fallback 1 before the archive and check the card still shows W1 before the send | no |
| pr3.02 | proof.an-older-version-takes-no-apply | weak-expected | after going back to v2 only the Term card's Apply is checked. The rule says going back turns Apply on again, on every card. A build whose cards each read the version on show cannot leave one off, so this is wording | check Apply is on for all N cards once v2 is on show | no |
| pr3.03 | proof.a-legal-admin-runs-and-applies | wrong-answer | book question carried from pr2.02: the rules say "Legal or Admin app role"; the book does not say whether a person with the Admin role who is not on the Legal team may run and apply. Mia, on the Legal team, passes a build that checks the Legal role only | book owner: say whether "Legal or Admin" includes an Admin who is not on the Legal team; if yes, add a row for one | no |
| pr3.04 | proof.edit-with-ai-that-gets-no-wording | not-runnable | carried from pr2.03: the row tests a failed call, not the example clavia-does-not-answer (no wording given back) | book owner: say how an empty answer is made on the test tenant | no |
| pr3.05 | proof.a-document-added-before-editing-takes-no-apply | wrong-answer | carried from pr2.05: the book does not say whether a run can be made on a document with no live doc | book owner: say so; the row then checks Run or the empty pane if not | no |
| pr3.06 | proof.a-signed-nda-takes-no-apply | weak-expected | carried from pr2.06: the book gives no time for an open pane to learn of a lock; 1 minute is the writer's | book owner: give the time | no |
| pr3.07 | proof.run-progress-and-risk-bar | weak-expected | carried from pr2.07: the book does not say whether the risk bar counts missing clauses | book owner: say so; the row then names the rows | no |
| pr3.08 | proof.the-keyboard-is-the-word-add-ins | not-runnable | carried from pr2.08: runs only if the nightly runner can drive the Word add-in with the same keys; the book lists no keys | prove's owner confirms; else the book owner writes the key map into the rule | no |
| pr3.09 | proof.undo-after-an-accept-is-refused | wrong-answer | carried from pr2.09 (also pr2.04, the Ask tab when clavia_agent fails, has no rule and so no error row for screen.request-doc-ask): the example ben-accepted-it-first says "in Show changes", which lists only Clavia's changes; the row's Accept all tracked edits is right | book owner: reword the example; write what the Ask Clavia tab shows when clavia_agent fails, then add a row | no |
