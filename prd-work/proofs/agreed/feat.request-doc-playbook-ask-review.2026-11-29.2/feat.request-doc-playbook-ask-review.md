---
id: proof-review.feat.request-doc-playbook-ask.round-1
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: coder-lb-1302-review-r2
round: 1
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 1

Only the rows this slice touches are reviewed here: the five rows that prove
legal-document.run-playbook.r.the-pane-shows-words-states, whose sentence this slice's decision
changes (chg.2026-11-29.playbook-tab-runs-from-the-row, section 3). The sentence's clause is now
scoped to "before a run", so it names the state the rows read and the screen draws.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 5 |
| proofs with a wrong build tried | 5 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.before-the-first-run | the pane still draws the step the old sentence asked for (the chosen playbook's clauses with the line and a Run beside it) before any run; or picking the row starts the run | Ana picks the NDA playbook's row and presses nothing for 30 seconds, so a pick that starts a run is read by the stored and run parts (0 contracts, 0 analyse_document runs); the expected reads that no clause list, no clause position and no step before Run shows, so the drawn step fails it | no: the stored and run parts catch the auto-run, and the expected's words catch the step | pass |
| proof.run-progress-and-risk-bar | the foot note counts a clock instead of the finished rows, so its count rises while nothing is scored, or the bar shows one part for the whole run | the pane is read every 2 seconds from the press until the list shows, at least 3 readings, and the run is run again from the start unless 2 positions show; every part must show 0 until the first clause is scored | no: the rising-behind-nothing case fails the 0-before-the-first-score part, and one part for the whole run fails the 2-parts part | pass |
| proof.a-run-that-fails | the pane shows an empty clause list as if the run had ended, with no reason, or Re-run playbook starts a different playbook | the analysis automation is turned off before the press, so the run cannot finish and the tester turns it on again before Re-run; the pane is read every 10 seconds up to 3 minutes | no: the "shows an empty list as if the run had ended" and "the reason is blank" parts catch each | pass |
| proof.a-search-with-nothing-says-so | a search with nothing in it leaves the list blank with no line and no way back, or the way back returns fewer rows | the test counts the rows the list shows before the search (N) and reads them again after the way back; 'zzqx' matches no clause | no: the blank-list and the fewer-than-N-rows parts catch both | pass |
| proof.request-doc-playbook-long-names-at-two-widths | before the run the pane draws the old step with Run pushed out of the pane at 390 px, or a long playbook name is cut with no full text | the pane is read at 1280 px and 390 px wide before Run and after the run, measuring each row's box and the pane's box; the playbook's name is 100 characters | no: Run whole and pressable at both widths, and the name's full text on hover, are read before the run | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| none found | | | the five rows read the before-the-run state the scoped sentence now names, where nothing is reviewed and every row carries Run; each row's expected reads the row's Run and the absence of a step, both still what the sentence asks | | no |
