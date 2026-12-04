---
id: proof-review.review-table-chat-changes.round-2
kind: proof-review
slice: feat.review-table-chat-changes
reviewed_by: proof-reviewer-review-table-chat-changes-r2-2026-12-04
round: 2
status: done
---

# Proof review: feat.review-table-chat-changes, round 2

Scope: `--slice prd-work/slices/slice.legal-review-instruction-save-edge` (LB-1871), the last round of a risk slice.
Read from: `feature_proofs.py list prd --feature feat.review-table-chat-changes --slice ...` (3 rules, all with a row),
the 4 draft rows in `prd/data/proofs.json`, round 1's file (`feat.review-table-chat-changes-review-round-1.md`),
legal-review-instruction/00-about.md (f.number: numbered again after a remove; f.made-by: written once by save),
save.md (the "from now on", "going forward" or "for this table" trigger), legal-review-table/00-about.md
(c.is-legal-admin, c.may-see, c.may-use-the-chat) and legal-review-table/rename.md (rename by chat). I wrote no row
and build nothing.

Round 1 findings re-checked:
- pr1.01 fixed: messages (7) and (8) name access, a role, permission and verify in a reading sense and must be saved.
- pr1.02 fixed: messages (3), (4) and (5) refuse in other wordings (add documents, approved, only the owner may verify).
- pr1.03 fixed: a screen part reads the table for no instruction and the Renewal date cells; a stored part keeps the 9 answer values.
- pr1.04 fixed: 3 by-hand calls (save, change, remove) as L2 with Review, each refused, and the stored row unchanged.
- pr1.05 fixed: a new row, proof.rt-instruction-a-legal-admin-not-on-the-table-saves-changes-and-removes.
- pr1.06 fixed: L2 with Edit changes instruction 1 (made by actor.lawyer) and removes it.
- pr1.07 fixed: the list after the reload and the stored rule are read whole, every character in order.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 4 |
| proofs with a wrong build tried | 4 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 0 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.rt-instruction-who-may-and-verify-rules-are-refused-reading-rules-are-saved | (a) v1's word list (share, sharing, access, permission, role, verify) with only share and sharing taken out; (b) a refusal that catches only "verify answers" and "only ... may"; (c) a save that rewrites the 3 Renewal date answers to 30/06/2027 at once or shows the rules on the table; (d) a classifier that saves (5) "only the owner may verify answers" because it reads like a reading rule | T is made fresh with 3 columns, 9 not-yet-verified answers (Renewal dates 1 March, 1 June, 1 September 2027) and no instructions; 5 refused messages each in a different wording (verify, who may export, let Review add documents, mark approved, only the owner may verify) and 4 saved ones, two naming access, role, permission and verify as words in a reading rule; the list after leaving and coming back, the stored count of exactly 4 numbered 1 to 4, and the kept answer values and states make each wrong build show | no: (a) refuses (7) and (8), (b) saves (3) and (4), (c) breaks the Renewal date screen part and the kept values, (d) gives a fifth stored row and a fifth list item | pass |
| proof.rt-instruction-a-review-person-is-refused-and-the-same-person-with-edit-saves | (a) a server that checks the role on save only, while change and remove trust the chat; (b) a build that lets only the maker change or remove an instruction; (c) a remove that leaves the cap rule numbered 2; (d) a chat that reads the role once per chat and keeps Review after L2 is raised | actor.lawyer saves instruction 1 (the 30/06/2027 date rule); L2 with Review sends save, change and remove, then 3 by-hand calls; L2 is raised to Edit and reloads, saves the cap rule (instruction 2), changes instruction 1 made by actor.lawyer, removes it, so the list must be numbered again (00-about f.number) | no: (a) the by-hand change and remove are refused and the stored row still holds 30/06/2027; (b) the first list must show 2027-06-30 and the end row is the cap rule; (c) the last list and `instruction_number` 1; (d) the Edit save reply and card | pass |
| proof.rt-instruction-a-legal-admin-not-on-the-table-saves-changes-and-removes | (a) a role check that reads only the owner and the table's people list, so LA is refused; (b) a build that adds LA to T's people the first time LA opens it; (c) a change that rewrites `instruction_made_by` to the person who changed it; (d) a chat that lets LA save but refuses change or remove | LA is a Legal Admin and T is never shared with LA, so only c.is-legal-admin lets LA open T and act; actor.lawyer saved instruction 1; LA saves instruction 2, changes instruction 1, removes instruction 2, so exactly 1 row by actor.lawyer must remain | no: (a) the save reply and the stored end row; (b) `legal_review_table.people` still empty; (c) `instruction_made_by` still actor.lawyer (f.made-by: written once by save); (d) instruction 1 holds 2027-06-30 and only 1 row remains | pass |
| proof.rt-instruction-a-long-rule-typed-fast-is-saved-whole | a save that drops or doubles one key early in the rule ("mark Needs reviw any Cap amount"), while the first reply echoes what was sent; a list that reads a cached chat copy instead of the stored rule | the 96-character rule R is typed with no pause into the ask box on screen.composer; T has no instructions, so exactly 1 row is expected; the page is reloaded before the list is asked | no: the list after the reload and `instruction_rule` are each read whole, every character in order | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.rt-instruction-who-may-and-verify-rules-are-refused-reading-rules-are-saved | weak-expected | the stored part says no row's `instruction_rule` "speaks of verifying answers", while saved rule (8) holds 'must verify our insurance'; a prover may read rule (8) as a fault and fail a right build | name the refused rules by their words instead: no row's `instruction_rule` holds 'verify every answer', 'only people with Edit may export', 'add documents', 'every answer approved' or 'only the owner may verify' | no |
