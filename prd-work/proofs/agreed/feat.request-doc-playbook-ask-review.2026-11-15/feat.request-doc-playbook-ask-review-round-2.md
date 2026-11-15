---
id: proof-review.request-doc-playbook-ask.round-2
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: proof-reviewer-doc-playbook-ask-r2
round: 2
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 2

Read from the book only: the feature's 30 rules and their examples (`feature_proofs.py list`), the 38 draft rows in prd/proofs.md and the states table, round 1's review (feat.request-doc-playbook-ask-review-round-1.md), the actors page (actor.legal-admin) and edit-in-place's rule legal-document.edit-in-place.r.each-save-records-its-editor (the 10 minute burst). No app/, backend/ or build plan was read. `feature_proofs.py check` gives P20 to P26 all 0.

Round 1 findings, re-checked:
- pr1.01 fixed: v1 holds 'one year' and no Notices; the row needs Notices in the not-covered section, 'two years' on the Term card, and fails on any v1-only word.
- pr1.02 fixed: new row proof.one-contract-per-playbook runs the NDA short playbook and needs 2 contracts, with C1 unchanged.
- pr1.03 fixed: the Liability apply is checked on screen and in the stored paragraph; "the second apply is refused" is in fail if.
- pr1.04 fixed: fail if names a blank name, a raw id and 'not found' for Ana and the NDA.
- pr1.05 fixed: the 3 applies and N0 plus 1 threads are checked before any Undo.
- pr1.06 fixed: the row is now proof.apply-and-undo-claviass-clause-card, with Undo on screen.request-doc-ask.card-undo and T0 read back.
- pr1.07 fixed: new row proof.undo-after-an-accept-is-refused, with Ben's Accept all tracked edits.
- pr1.08 fixed: new row proof.a-double-press-applies-once (two presses within 200 ms, readings every 25 ms, exactly 1 tracked change); the Doc API off row keeps the failed-write reason.
- pr1.09 fixed: the lock is set after the run, on N counted cards, and the row also takes pr1.11 (signing.state and locked set together, as Legal Intake Signing makes them).
- pr1.10 fixed: the row needs N cards, N at least 1, and fails on an empty list. Whether a run can be made at all on such a document is now a book question (pr2.05).
- Not blocking in round 1: pr1.11, pr1.12 (setups written out in full), pr1.14 (on demand, within 1 hour), pr1.15 (the count must rise), pr1.16 (filter added), pr1.18 (Mia row added), pr1.22 (Ben applies first) are fixed. pr1.13 is fixed except its last part (pr2.03). pr1.17 is fixed for the empty Ask tab; its error and deleted-playbook parts stay (pr2.04, pr2.10). pr1.19 and pr1.21 stay book matters (pr2.08, pr2.09). pr1.20 needed no change.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 38 |
| proofs with a wrong build tried | 38 |
| rules and journey steps checked against their row | 39 |
| findings, blocking | 1 |
| findings, not blocking | 9 |

The 39 are 30 rules, 1 target and 8 journey steps.

## 2. Every proof
| proof | wrong build tried | does it still pass? | verdict |
|---|---|---|---|
| proof.run-lists-the-nda-worst-first | the run reads v1 and writes "v2" on the contract | no: Notices and 'two years' must show, and 'one year' fails it | pass |
| proof.run-progress-and-risk-bar | the foot note says "0 clauses done" the whole run | no: the count must rise once over a run of more than 2 readings | pass |
| proof.before-the-first-run | picking a playbook starts a run at once | no: 0 contracts and 0 analysis runs after 30 seconds | pass |
| proof.a-run-that-fails | a failed run shows an empty list as if it had ended | no: the fail if names it, and the automation must be on at the end | pass |
| proof.a-search-with-nothing-says-so | the filter with nothing in it leaves a blank list | no: the filter part checks the line, the way back and N rows | pass |
| proof.a-reload-starts-the-pane-clean | the pane reopens the stored contract after a reload | no: the reloaded pane must show the picker with no list | pass |
| proof.a-new-version-keeps-the-run-on-show | Re-run makes a second contract for v3 | no: the same record C1 must now name v3 | pass |
| proof.one-contract-per-playbook | contracts keyed on reader and document only, so the short playbook's run updates C1 | no: exactly 2 contracts, and C1 keeps its version and rows | pass |
| proof.a-legal-admin-runs-and-applies | the server refuses an apply by a legal admin, and the pane draws the tracked change before the server answers | yes: nothing stored is read for the apply, and the no-reload reopen may show the pane's own copy (pr2.01) | fix |
| proof.a-run-going-finishes-on-its-version | the run reads the document again at its end and sees v3 | no: Non-solicitation in the list or v3 on the contract fails it | pass |
| proof.one-run-at-a-time-in-a-pane | Re-run is on while the run goes and starts a second run | no: readings each second and 1 run for Ana | pass |
| proof.a-delete-takes-the-runs | the delete hides the document and leaves its contracts | no: 0 contracts and 0 review clause rows for the NDA; the MSA's kept | pass |
| proof.priya-sees-no-playbook-results | the tab is hidden but the server gives the clause rows to anyone | no: the direct read as Priya must be refused | pass |
| proof.priya-cannot-run-a-playbook | the screen hides Run and the server runs anything | no: the direct call and 0 analysis runs for Priya | pass |
| proof.priya-cannot-apply-undo-or-refine | the server checks apply but not undo or Edit with AI | no: each of the 3 calls, revision R1 and 0 refine runs | pass |
| proof.sam-sees-no-results-and-cannot-apply | a deal-team member is treated as legal | no: Sam's screen and direct call are both checked | pass |
| proof.priya-cannot-ask-clavia | the tab is turned off but the server answers a direct call | no: api refused, 0 clavia_agent runs, no chat kept | pass |
| proof.edit-with-ai-rewrites-the-card | the new wording is also written into the document | no: revision R0 and L0 on the page | pass |
| proof.edit-with-ai-that-gets-no-wording | an empty wording from Clavia blanks the card | not shown: the row tests a failed call, not an empty answer (pr2.03, not blocking) | pass |
| proof.apply-as-a-tracked-change | a whole-document guard refuses the Liability apply; the Activity line shows a raw id | no: the Liability paragraph is read and fail if names both | pass |
| proof.apply-without-tracking | the words go in as a tracked change | no: 0 tracked changes on the paragraph is read | pass |
| proof.apply-with-a-comment-starts-a-thread | the comment is kept on the card only, or Priya can read it | no: N0 plus 1 threads, the thread on the new words, Priya's tab | pass |
| proof.a-comment-that-cannot-be-saved | a failed comment takes the words back out | no: the Liability paragraph must hold Fallback 1 with N0 threads | pass |
| proof.clavia-proposes-a-clause-card | Clavia writes a tracked change and also shows a card | no: revision R0 and Show changes | pass |
| proof.apply-and-undo-claviass-clause-card | Undo on Clavia's card does nothing | no: the Term paragraph must hold T0 and the card be open again | pass |
| proof.clavia-answers-quoting-the-nda | Clavia's tools read every document on the request | no: the MSA decoy and the run's tool calls | pass |
| proof.a-document-chat-stays-out-of-history | the chat is listed in History, shared with Ben, or the MSA's empty tab is blank | no: H0, the MSA tab with its greeting and composer, Ben's tab | pass |
| proof.a-changed-clause-is-not-overwritten | the apply writes over Ben's typed words | no: 'three years' and revision R1 | pass |
| proof.a-clause-applied-to-first-is-not-overwritten | Ana's apply lands beside Ben's tracked change, or Ben's apply was itself refused | no: the Term clause must show Ben's change and equal P1 at R1 | pass |
| proof.a-failed-apply-write-leaves-the-card-open | the card shows applied though the write failed, or the menu stays off | no: the card must be open with a reason and its menu on again, at R0 | pass |
| proof.a-double-press-applies-once | the menu stays on during the write and the second press writes again | no: readings every 25 ms and exactly 1 tracked change | pass |
| proof.a-signed-nda-takes-no-apply | the pane checks the lock only when the run is made | no: the lock is set after the run and all N cards are checked | pass |
| proof.a-document-added-before-editing-takes-no-apply | no cards, so "Apply off on every card" holds for none | no: N at least 1 and fail if the list has no card | pass |
| proof.undo-takes-each-apply-back | the 2nd and 3rd applies never landed | no: each apply is checked before any Undo | pass |
| proof.undo-after-the-words-changed-is-refused | Undo takes out Ben's ' in full' with Ana's words | no: P2 at R2 | pass |
| proof.undo-after-an-accept-is-refused | after an accept, Undo finds no tracked change, does nothing and opens the card again | no: the card must say the clause changed since, and P3 at R3 | pass |
| proof.the-keyboard-is-the-word-add-ins | keys on the request page do not match the Word add-in | no, if the runner can drive the Word add-in (pr2.08, not blocking) | pass |
| proof.the-pane-carries-its-load | runs pile up in a queue but end within the hour | no: 0 queued or throttled is checked on every run and question | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.a-legal-admin-runs-and-applies | weak-expected | the apply is checked only on screen, after a reopen with no reload. A build whose server refuses a legal admin's apply while the pane draws the tracked change from its own copy passes. The row exists to catch a build that refuses legal admins | add stored: the live doc is at a revision above R0, and the Term paragraph holds Fallback 1's words as one tracked change of Mia's; fail if: the revision did not move | yes |
| pr2.02 | proof.a-legal-admin-runs-and-applies | seeded-wrong | the setup says Mia "holds the Admin app role". The actors page says a legal admin is on the Legal team and also holds the Admin role, both. The rules say "Legal or Admin app role", so a person with only the Admin role is not a written actor | write Mia's setup as on the Legal team and holding the Admin role. Book owner: say whether "Legal or Admin" in these rules means a legal admin, or also an Admin who is not on the Legal team | no |
| pr2.03 | proof.edit-with-ai-that-gets-no-wording | not-runnable | the last part of pr1.13. Turning Chargepoint Refine With AI off tests a failed call, not the example clavia-does-not-answer, where Clavia gives back no wording. The book leaves no other way to force an empty answer | keep the row; the book owner may say how an empty answer is made on the test tenant | no |
| pr2.04 | states table | missing-state | screen.request-doc-ask error names only a permission state. The book has no rule for the Ask tab when clavia_agent fails (writer's book question) | book owner: write what the Ask Clavia tab shows when clavia_agent fails; then add a row | no |
| pr2.05 | proof.a-document-added-before-editing-takes-no-apply | wrong-answer | book gap (writer's question): the book does not say a run can be made on a document with no live doc. If it cannot, a right build fails "the list has no card" | book owner: say whether a run can be made on such a document. If not, the row checks Run or the empty pane instead | no |
| pr2.06 | proof.a-signed-nda-takes-no-apply | weak-expected | book gap (writer's question): the book does not say how fast an open pane learns of a lock. The 1 minute window is the writer's choice | book owner: give the time; the row then uses it | no |
| pr2.07 | proof.run-progress-and-risk-bar | weak-expected | book gap (writer's question): the book does not say whether the risk bar counts the clauses missing from the document. The row checks the bar against "the rows the bar draws its parts from", which a right build passes either way | book owner: say whether missing clauses count; the row then names the rows | no |
| pr2.08 | proof.the-keyboard-is-the-word-add-ins | not-runnable | book gap (writer's question): the row runs only if the nightly runner can drive the Word add-in with the same keys. The book lists no keys | confirm with prove's owner; if not, the book owner writes the key map into the rule | no |
| pr2.09 | proof.undo-after-an-accept-is-refused | wrong-answer | book matter (writer's question, pr1.21): the example legal-document.undo-suggestion.x.ben-accepted-it-first says Ben accepted "in Show changes", which lists only Clavia's changes. The row uses Accept all tracked edits, which is right | book owner: reword the example to Accept all tracked edits | no |
| pr2.10 | states table | missing-state | carried from pr1.17: screen.request-doc-playbook deleted-item names only the document delete. A playbook archived after a run (legal-document.refine-suggestion.k.deleted-link) is not named | think about a row where Mia archives the NDA playbook after Ana's run, and the card's Edit with AI and Apply say so | no |
