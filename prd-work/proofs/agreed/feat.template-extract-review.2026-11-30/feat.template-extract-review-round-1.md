---
id: proof-review.template-extract.round-1
kind: proof-review
slice: feat.template-extract
feature: feat.template-extract
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-tpl-batch-a-r1
round: 1
status: done
---

# Proof review: feat.template-extract, round 1

Scope: the rows `feature_proofs.py agree prd --feature feat.template-extract --slice prd-work/slices/slice.legal-template-list` asks a section 2 row for (`rows_of_feature` with the slice's ids from `prove.slice_ids`, run by this reviewer): 1 row, `draft`. The slice asks rows for 2 rules: legal-template.extract.r.makes-one-draft-per-group and legal-template.extract.r.the-person-owns-what-extract-builds. Extract is built by its own slice. `check --slice` still fails P30 for this feature (finding F-2026-11-29-505505: nobody types template fields in Extract; the book fix to the field meaning cells is pending); this review judges the row anyway, and agree stays refused until that check is 0. States: screen.extract-contracts-dialog names this row for normal and empty, n/a for deleted-item with a real reason (a picked contract deleted later shows on the grouping card, not the dialog), the long-content row proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths, and n/a for error with a reason that is not real (pr1.03).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 3 |
| findings, not blocking | 3 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | a build that saves one template whatever the grouping holds; only the first group saved; a template saved on Continue in Chat before Build these; placeholder style copied from the contract; empty wording and no version row; someone added to the share list | one signed contract on the company's paper, signed by every party (the run stops as blocked otherwise), so the grouping holds exactly one template and the reply has no 'differed' part. L0 is noted, so the new row is the one not in L0. Placeholder style must read square brackets. The share list must hold only actor.lawyer, who pressed Continue in Chat. But with one group, 'each template of the grouping' is never more than one, so a build that saves only the first group passes (pr1.01); the wording, fields and v1 version row are not read (pr1.02) | yes: a one-template-only build, and a template with no wording, both pass | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | wrong-build-passes | one contract makes one group, so 'save each template of the confirmed grouping' is seen for one template only; a build that saves only the first group passes | add a second signed contract the test brings, of another type on the company's paper (an NDA with '<tag> Harbor Retail Ltd'), so the grouping card shows 2 templates; expected: exactly 2 rows not in L0, each with that chat as its conversation, each with its own 'created the template' line built from 1 signed contract, two cards, the first open beside the chat; each group still has one contract, so the reply holds no 'differed' part | yes |
| pr1.02 | proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | weak-expected | the rule saves the template 'with ... its wording and fields', the wording kept; no part reads the wording, the fields or a legal-template-version row v1 | add stored: the wording is not empty and holds the contract's supplier wording; the deal values are fields; exactly 1 legal-template-version row, number 1, made by actor.lawyer, whose wording equals the draft's; fail if: the wording is empty or no v1 version row exists | yes |
| pr1.03 | proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | missing-state | screen.extract-contracts-dialog's error state says n/a because 'no row of these features adds a file the dialog refuses'; that is not a reason the dialog cannot reach it, since the dialog refuses a file of another type | in this row, add notes.txt with Choose Files before supply-signed.pdf; expected: the dialog shows its refusal words and lists no row for notes.txt; name this row in the error states row | yes |
| pr1.04 | proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | weak-expected | 'nothing is built before Build these' has no read before Build these; the fail if part cannot be judged | add stored: before she presses Build these, 0 legal-template rows not in L0 have that chat as their conversation | no |
| pr1.05 | proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | weak-expected | the Activity line is 'saying it was built from 1 signed contract', not exact words; the kind reads 'created the template (built from N signed contracts)' | write the exact line the screen shows, with N = 1 | no |
| pr1.06 | every row | not-runnable | the setup picks Edit in Clavia in Settings › Templates as actor.legal-admin when it is not picked, a second role, with no 'needs a second test user'; earlier reviews accepted these words (feat.templates-library, pr3.72) | say 'needs a second test user (actor.legal-admin) when the mode is not Edit in Clavia', or stop the run as blocked when M0 is not Edit in Clavia | no |
