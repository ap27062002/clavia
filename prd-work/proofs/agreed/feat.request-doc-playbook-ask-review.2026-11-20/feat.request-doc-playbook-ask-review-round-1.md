---
id: proof-review.feat.request-doc-playbook-ask.round-1
kind: proof-review
slice: feat.request-doc-playbook-ask
reviewed_by: proof-reviewer-r3
round: 1
status: done
---

# Proof review: feat.request-doc-playbook-ask, round 1

Reviewed against chg.2026-11-19.side-and-level-access and dec.2026-11-19.side-and-level-roles-given-by-six-teams, with `--slice`. `check` is 0 on every P check. The gates here read the side only (Legal access), not the level.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 9 |
| proofs with a wrong build tried | 9 |
| rules and journey steps checked against their row | 6 |
| findings, blocking | 3 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.ask-in-pane-who-can-and-who-cannot | (1) side = Legal access role OR old Legal team (today's split kept beside the new read); (2) when legalAccess is empty, fall back to the old Legal app role or old team ids coded in | Lena, Sara, Jay on the Legal side ask and get an answer; Nadia, Omar, Nick, Shay (share Admin) and Dev (old Legal app role only) are refused on screen and by hand call; legalAccess emptied and only Lena retried. Nobody is in the old Legal team only; Dev is not retried while legalAccess is empty; Lena holds neither old group | yes: builds (1) and (2) pass; see pr1.01 | fix |
| proof.priya-cannot-apply-undo-or-refine | the screen hides the buttons but the server lets a Non-Legal Admin's apply, undo or refine through because she holds the Admin level | Priya is in Non-Legal Admins; three hand calls go straight to the server; R1, G0 and W1 are read first so any write shows | no: api refusals, the revision R1, G0 and 0 refine runs catch it | pass |
| proof.priya-cannot-ask-clavia | the tab is hidden instead of turned off, or the server answers a Non-Legal Admin | Priya in Non-Legal Admins tries the tab and sends the ask call by hand | no: the drawn-off tab, api refusal and 0 clavia_agent runs catch it | pass |
| proof.priya-cannot-open-the-skill-library | a call carrying a skill id skips the side check | Priya in Non-Legal Admins types "/" and sends a call with a skill id by hand | no: the api refusal and 0 runs catch it | pass |
| proof.priya-cannot-run-a-playbook | the server refuses only after starting the analysis, or lets an Admin level through | Priya in Non-Legal Admins; 0 OBJ_lb_contract rows name the NDA before; the run call is sent by hand | no: 0 analyse_document runs and still 0 contract rows catch it | pass |
| proof.priya-sees-no-playbook-results | the Playbook tab is hidden but the read of Ana's contract C1 answers anyone | Ana (Legal Senior) runs first, so C1 exists; Priya in Non-Legal Admins opens the pane and sends the C1 read by hand | no: the screen has no tab and the api read is refused | pass |
| proof.run-playbook-who-can-and-who-cannot | (1) side = Legal access role OR old Legal team; (2) when legalAccess is empty, fall back to the old Legal app role or old team ids coded in | 3 Legal people run; Nadia, Omar, Nick, Shay and Dev get no tab and their run and read calls are refused; legalAccess emptied and only Lena retried. Nobody is in the old Legal team only; Dev is not retried while empty | yes: builds (1) and (2) pass; see pr1.02 | fix |
| proof.sam-sees-no-results-and-cannot-apply | a deal-team member is let through the apply because he is on the request | Sam is on RQ-1750's deal team and in Non-Legal Juniors; the apply call is sent by hand; R1 is read first | no: the api refusal and revision R1 catch it | pass |
| proof.undo-suggestion-who-can-and-who-cannot | (1) side = Legal access role OR old Legal team; (2) when legalAccess is empty, fall back to the old Legal app role or old team ids coded in | Sara and Jay undo Lena's apply; the 5 non-Legal people send the undo by hand and R1/T1 must hold; legalAccess emptied and only Lena retried. Nobody is in the old Legal team only; Dev is not retried while empty | yes: builds (1) and (2) pass; see pr1.03 | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.ask-in-pane-who-can-and-who-cannot | missing-person | today's code reads the old Legal team (6ae6e719) and the old Legal app role with coded ids; nobody in the row is in the old Legal team without a new team, and only Lena is retried while legalAccess is empty, so a build that keeps the old team beside legalAccess, or falls back to the old team or role ids when legalAccess is empty, passes | seed Otto in the old Legal team only (none of the six teams), as old data, on the deal team; expected: his Ask Clavia tab is off and his hand call is refused with 0 runs; and while legalAccess is empty also retry Otto and Dev, each refused | yes |
| pr1.02 | proof.run-playbook-who-can-and-who-cannot | missing-person | same fault as pr1.01: no old-Legal-team-only person, and Dev is not retried while legalAccess is empty, so a build reading the old team, or falling back to old ids, passes | add Otto as in pr1.01; expected: no Playbook tab, run and read calls refused, 0 contract rows for him; while legalAccess is empty retry Otto and Dev, each refused | yes |
| pr1.03 | proof.undo-suggestion-who-can-and-who-cannot | missing-person | same fault as pr1.01 for undo | add Otto as in pr1.01; expected: his undo call is refused and R1/T1 hold; while legalAccess is empty retry Otto and Dev, each refused | yes |
| pr1.04 | proof.priya-cannot-open-the-skill-library | seeded-wrong | the setup says only "the Northwind NDA is on its Documents tab", without saying who adds it or how, against the rule that a setup makes every record it names the way a user makes it | add: Ana (Legal Seniors) uploads northwind-nda.docx to RQ-1750 on its Documents tab | no |
