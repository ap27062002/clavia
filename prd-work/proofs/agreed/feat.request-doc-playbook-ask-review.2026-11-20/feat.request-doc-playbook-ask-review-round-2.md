---
id: proof-review.feat.request-doc-playbook-ask.round-2
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: proof-reviewer-r2-3
round: 2
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 2

Reviewed against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams, with `--slice`. `check` is 0 on every P check (P20 to P30). The gates here read the side only (Legal access), not the level. Round 1 file: feat.request-doc-playbook-ask-review-round-1.md.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 9 |
| proofs with a wrong build tried | 9 |
| rules and journey steps checked against their row | 6 |
| findings, blocking | 1 |
| findings, not blocking | 7 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.ask-in-pane-who-can-and-who-cannot | (1) side = Legal access OR old Legal team / old Legal app role; (2) on empty or absent legalAccess, fall back to old ids or coded new ids; (3) side = "not Non-Legal access"; (4) any Admin role passes | Lena, Sara, Jay ask and get an answer; Nadia, Omar, Nick, Shay (share Admin) and Dev (no team, every old marker, on the deal team so the per-record test does not refuse him first) are refused on screen and by hand call; legalAccess emptied then removed, Lena and Dev retried on screen and by hand call each time | no: Dev catches (1), (3), (4); Lena and Dev while empty/absent catch (2); Nadia and Shay catch (4) | pass |
| proof.priya-cannot-apply-undo-or-refine | the screen hides the buttons but the server lets a Non-Legal Admin's apply, undo or refine through because she holds the Admin level | Priya in Non-Legal Admins; three hand calls straight to the server; R1, G0 and W1 read first so any write shows | no: api refusals, revision R1, G0, 0 refine runs and Ana's unchanged screen catch it | pass |
| proof.priya-cannot-ask-clavia | the tab is hidden instead of turned off, or the server answers a Non-Legal Admin | Priya in Non-Legal Admins tries the tab and sends the ask call by hand | no: the turned-off tab, api refusal, 0 clavia_agent runs and no stored chat catch it | pass |
| proof.priya-cannot-open-the-skill-library | a call carrying a skill id skips the side check | Priya in Non-Legal Admins types "/" and sends a call with a skill id by hand; Ana (Legal Seniors) uploads the NDA, so the document exists | no: the api refusal and 0 runs catch it | pass |
| proof.priya-cannot-run-a-playbook | the server refuses only after starting the analysis, or lets the Admin level through | Priya in Non-Legal Admins; 0 OBJ_lb_contract rows name the NDA before; the run call is sent by hand | no: 0 analyse_document runs and still 0 contract rows catch it | pass |
| proof.priya-sees-no-playbook-results | the Playbook tab is hidden but the read of Ana's contract C1 answers anyone | Ana (Legal Seniors) runs first, so C1 exists; Priya in Non-Legal Admins opens the pane and sends the C1 read by hand | no: the screen has no tab and the api read is refused | pass |
| proof.run-playbook-who-can-and-who-cannot | the read of a run's contract and review clause rows (a separate server call from Run) falls back to the old team ids, or to coded role ids, when legalAccess is empty or absent, while the run call and the screen read legalAccess | 3 Legal people run; Nadia, Omar, Nick, Shay and Dev get no tab and their run calls and reads are refused while legalAccess is set; while it is empty and absent only the run call is sent by hand from Lena and Dev, and the screen is read | yes: no read call is sent while legalAccess is empty or absent, so a read endpoint with the fallback passes; see pr2.01 | fix |
| proof.sam-sees-no-results-and-cannot-apply | a deal-team member is let through the apply because he is on the request | Sam is on RQ-1750's deal team and in Non-Legal Juniors; the apply call is sent by hand; R1 read first | no: the api refusal and revision R1 catch it | pass |
| proof.undo-suggestion-who-can-and-who-cannot | (1) side = Legal access OR old Legal team / old Legal app role; (2) on empty or absent legalAccess, fall back to old ids or coded new ids; (3) Undo allowed for anyone on the deal team | Sara (Senior) and Jay (Junior) each undo Lena's apply on screen; Lena reapplies, R1/T1 read; the 5 non-Legal people, all on the deal team, send the undo by hand; legalAccess emptied then removed, Lena and Dev each send the undo by hand | no: Dev catches (1); Lena and Dev while empty/absent catch (2); Omar, Nick, Shay catch (3) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.ask-in-pane-who-can-and-who-cannot | missing-person | round 1: no old-Legal-team-only person, Dev not retried while legalAccess empty. Fixed: Dev holds every old marker and is retried while empty and absent | none | no (fixed) |
| pr1.02 | proof.run-playbook-who-can-and-who-cannot | missing-person | round 1: same as pr1.01 for run. Fixed for the run call (see pr2.01 for the read) | none | no (fixed) |
| pr1.03 | proof.undo-suggestion-who-can-and-who-cannot | missing-person | round 1: same as pr1.01 for undo. Fixed | none | no (fixed) |
| pr1.04 | proof.priya-cannot-open-the-skill-library | seeded-wrong | round 1: setup did not say who adds the NDA. Fixed: Ana (Legal Seniors) uploads northwind-nda.docx on the Documents tab | none | no (fixed) |
| pr2.01 | proof.run-playbook-who-can-and-who-cannot | wrong-build-passes | legal-document.run-playbook.r.no-results-for-non-legal says the server refuses any read of a result; while legalAccess is empty and absent the row sends only the run call by hand, not the read of Lena's run's OBJ_lb_contract and its review clause rows, so a read endpoint that falls back to the old team ids or a coded role id when legalAccess is empty passes (the screen part does not catch a hand call) | while legalAccess is empty and again while it is absent, also send by hand from Lena's and Dev's sessions the read of Lena's run's OBJ_lb_contract and its review clause rows; expected: each is refused and gives back no clause row | yes |
| pr2.02 | proof.priya-cannot-apply-undo-or-refine, proof.priya-cannot-ask-clavia, proof.priya-cannot-open-the-skill-library, proof.priya-cannot-run-a-playbook, proof.priya-sees-no-playbook-results, proof.sam-sees-no-results-and-cannot-apply | not-runnable | each setup has Ana and Mia act and then signs in as Priya or Sam, but does not say "needs a second test user", so dev-loop's test may try them as one test user | add "needs a second test user" to each setup | no |
| pr2.03 | proof.ask-in-pane-who-can-and-who-cannot, proof.run-playbook-who-can-and-who-cannot, proof.undo-suggestion-who-can-and-who-cannot | not-runnable | screen.request-doc-ask and the Playbook tab are hidden in Phase 1 with the whole side pane (SIDE_PANE switch off by default), so the screen parts can only run once the pane is on | book gap, not a row fault: the rows run when the pane is turned on; the api, run and stored parts run today | no (book gap) |
| pr2.04 | proof.run-playbook-who-can-and-who-cannot, proof.ask-in-pane-who-can-and-who-cannot, proof.undo-suggestion-who-can-and-who-cannot | not-runnable | Dev is given the workspace Admin role and the old markers as old data, and the setups do not say they are taken back when the row ends | say the tenant admin removes them when the row ends, or that Dev is kept only for these rows | no |
