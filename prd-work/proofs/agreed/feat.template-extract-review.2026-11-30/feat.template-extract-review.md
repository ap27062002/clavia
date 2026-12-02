---
id: proof-review.template-extract.round-3
kind: proof-review
slice: feat.template-extract
feature: feat.template-extract
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-template-extract-a3-r3
round: 3
status: done
---

# Proof review: feat.template-extract, round 3

Scope: the 4 rows `feature_proofs.py agree prd --feature feat.template-extract --slice prd-work/slices/slice.legal-template-list` asks a line for. proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns is `draft` and was changed after round 2; the other 3 are `agreed` from their own feature review and get a line here. `check --slice` is 0 blocking (P20 to P30 all 0).

Round 2 findings, re-checked:
- pr2.01 fixed: the action now reads the store "when the blanks card shows ... once more before she presses anything on it", and the expected holds "stored: while the blanks card shows and before Apply, 0 legal-template rows not in L0 have that chat as their conversation"; fail if names "a template made before Build these or before Apply". A build that saves at Build these now fails. The blanks card is one card with one group per template (legal-template.extract-group-and-ask "show one group per template"; screen.template-blanks-card), so a single Apply saves both and the one read is enough.
- pr2.02 partly fixed: stored now asks "both with language English". The supply template's type is still only "of another type", and jurisdiction is still not read on this row; both are read by proof.extract-two-laws-two-templates and proof.extract-msas-draft-read-back, so the rule is shown in the feature. Carried as pr3.01, not blocking.
- pr2.03 fixed: "she presses Apply N Placeholders (screen.template-blanks-card.apply) with the ticks as they are".
- pr2.04 still open: prd/proofs.md holds two states-table sets for screen.extract-contracts-dialog (lines with proof.extract-a-picked-contract-deleted; proof.journey-ben-extracts-an-msa for deleted-item, and a second set with deleted-item "n/a: the dialog reads nothing ..."). Left as it is by the writer; carried as pr3.02, not blocking.
- pr2.05 fixed: the meaning cells of legal-template.f.key, f.title, f.language, f.jurisdiction and f.description in prd/part-3-templates/legal-template/00-about.md now cite legal-template.extract-build-and-reply.r.makes-one-draft-per-group; the old id legal-template.extract.r.makes-one-draft-per-group no longer appears in that file.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 4 |
| proofs with a wrong build tried | 4 |
| rules and journey steps checked against their row | 7 |
| findings, blocking | 0 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.extract-msas-draft-read-back | owner set to the chat's first participant or left blank; a second 'Clavia saved v2' at the build; the customer names or the envelope id left in the wording; Activity naming 'uploaded' or a count of 5 | the earlier rows leave Kestrel (other side's paper) and Acme (not signed by all) out, so 3 contracts are used: Northwind (cap 18, replaced to 12 by Amendment No. 1), Harbor Retail (24), Brightwell (12); skipping the wording card keeps what most agreed, 12 months (2 of 3) and Notice 30 days (2 of 3, Brightwell 60); Grace is the only person who pressed Continue in Chat, so owner Grace and a Share list of Grace only follow from legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds; the reload of the list catches a list that lags | no: the stored owner, share list, 1 version, blocks without '24 months', '7C1E-<run>' or customer names, and exactly 1 created row naming 3 contracts catch each | pass |
| proof.extract-two-laws-two-templates | Del and Eng merged since both are English MSAs on the company's paper; Fr-1 or Buy-1 folded into the Eng template; the Delaware tie kept by the last added file instead of the most recently signed; one name shared by two templates; jurisdiction left blank | six files split by law (Delaware, England and Wales), language (Fr-1 French) and side (Buy-1, the company as customer), so 'same type, language, jurisdiction and side' makes 4 groups; Del-1 12 months (2024) and Del-2 24 months (2025) tie 1 to 1, and Del-2 is added first, not last, so only 'the most recently signed' gives 24 months; Eng-1 and Eng-2 agree, so no wording card for them | no: exactly 4 stored templates beyond G0, the jurisdiction and language per template, 4 created rows naming 2, 2, 1, 1, the Delaware cap 24 and 4 different names catch each | pass |
| proof.journey-ben-extracts-an-msa | Alpen (deleted by Lena after it was picked) still read and counted; Orion's 18 months counted instead of its amendment's 12; Kestrel left out after Use it; the template owned by Ana, owner of Services MSA <run>; Services MSA <run> given a v2 | Lena deletes Alpen in the Repository after Ben picked it, so the grouping card must show it under Left out; Kestrel is on its own paper, so it starts left out and Use it brings it in; Northwind 12, Orion 12 (by Amendment No. 1) and Kestrel 24 give 12 from 2 of 3, Kestrel's 24 named as journey step 8 says; Kestrel has no Service levels, so 'In 2 of 3'; Ben picks 'A new template, alongside it', so Services MSA <run> stays v1; Ana and Ben differ, so an owner taken from the shared template's owner is caught | no: the fail if part names each, and the stored owner Ben, 1 version, 1 created row and Services MSA <run> still at v1 catch the rest | pass |
| proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | a build that stores both drafts on Build these (pr2.01's build); only the first group saved; a template saved on Continue in Chat; the customer's name left in the wording; empty wording or field list; no v1 version row or two; someone else on the share list; a list that lags; a 'differed' part with one contract each; the note cut by a debounce; a .txt file listed; language left blank; the first card not opened beside the chat | supply-signed.pdf and nda-signed.pdf differ in type, so 2 groups of 1 contract each, so 'Built 2 templates as drafts.' with no 'differed' part (legal-template.extract-build-and-reply.r.one-contract-has-no-differed-part) and no wording card; notes.txt is added first, so the refusal shows before any good file; the 70-character note (6-character tag plus 64) is typed without a pause; L0 and the chat's id keep other runs out; the store is read twice before any save may happen, once while the grouping card shows and once while the one blanks card shows, so only 'When the person applies the blanks card' lets rows appear; the reads after Apply then ask exactly 2 | no: the two before-reads catch an early save; exactly 2 rows, mutual_nda plus another type, both English, Draft, owner, square brackets, one-line description, wording without '<tag> Harbor Retail Ltd', 1 version row each and the Share dialog catch the rest; only the supply row's exact type and both jurisdictions are left to other rows (pr3.01) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | weak-expected | remainder of pr2.02: 'one of another type' passes the supply template stored as msa, and jurisdiction is not read, so a build that leaves jurisdiction blank passes this row; proof.extract-two-laws-two-templates reads jurisdiction and language per template and proof.extract-msas-draft-read-back reads the wording, so the rule is shown in the feature | optional: in stored, name the supply template's type (the supply agreement type the book lists) and add 'jurisdiction England and Wales on both' | no |
| pr3.02 | every row | missing-state | pr2.04 still open: prd/proofs.md's states table holds two sets for screen.extract-contracts-dialog; the first names proof.extract-a-picked-contract-deleted and proof.journey-ben-extracts-an-msa for deleted-item, the second says n/a for it ('the dialog reads nothing'); the two disagree. Both sets name real rows for normal, empty, error and long-content, so no state is unproved | keep one set of rows per screen: drop the n/a deleted-item row of the second set (or merge the two sets) so the table says one thing | no |
