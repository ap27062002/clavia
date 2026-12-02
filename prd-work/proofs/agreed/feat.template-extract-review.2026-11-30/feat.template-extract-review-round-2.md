---
id: proof-review.template-extract.round-2
kind: proof-review
slice: feat.template-extract
feature: feat.template-extract
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-template-extract-a3-r2
round: 2
status: done
---

# Proof review: feat.template-extract, round 2

Scope: the 4 rows `feature_proofs.py agree prd --feature feat.template-extract --slice prd-work/slices/slice.legal-template-list` asks a line for. proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns is `draft` and was changed after round 1; the other 3 are `agreed` from their own feature review and get a line here. `check --slice` is 0 blocking (P30 now 0: the meaning cells of legal-template.f.key, f.title, f.language, f.jurisdiction and f.description say Extract fills them itself; those cells cite the old id legal-template.extract.r.makes-one-draft-per-group, which resolves through old_ids).

Round 1 findings, re-checked:
- pr1.01 fixed: the row now brings supply-signed.pdf and nda-signed.pdf, of two types, so the grouping card shows 2 templates and the stored part asks exactly 2 rows not in L0 with that chat as conversation, one mutual_nda; a build that saves only the first group fails.
- pr1.02 fixed for what this row must show: wording not empty and free of '<tag> Harbor Retail Ltd', field list not empty, exactly 1 version row, number 1, made by clavia, wording equal to the draft's. The wording's content clause by clause is read by proof.extract-msas-draft-read-back (pr2.02, not blocking).
- pr1.03 fixed: notes.txt is added first; expected 'Only PDF, DOC or DOCX files can be added' (legal-template.start-uploading.t.wrong-file-type, the words legal-template.start-extracting.r.only-pdf-doc-docx-scans-included names) and no row for notes.txt; the states row for screen.extract-contracts-dialog error names this row.
- pr1.04 fixed: the store is read once while the grouping card shows, before Build these: 0 rows.
- pr1.05 fixed: the exact line '<her name> created the template (built from 1 signed contracts)' is given, with 'contract' also passing; kind.legal-template-activity.created gives 'built from N signed contracts'.
- pr1.06 fixed: the setup says 'needs a second test user: actor.legal-admin, only when M0 is not Edit in Clavia'.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 4 |
| proofs with a wrong build tried | 4 |
| rules and journey steps checked against their row | 7 |
| findings, blocking | 1 |
| findings, not blocking | 4 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.extract-msas-draft-read-back | owner set to the chat's first participant or left blank; a second 'Clavia saved v2' at the build; the customer names or the envelope id left in the wording; Activity naming 'uploaded' or a count of 5 | the earlier rows leave Kestrel (other side's paper) and Acme (not signed by all) out, so 3 contracts are used: Northwind (cap 18, replaced to 12 by Amendment No. 1), Harbor Retail (24), Brightwell (12); skipping the wording card keeps what most agreed, 12 months (2 of 3) and Notice 30 days (Northwind, Harbor: 2 of 3, Brightwell 60); Grace is the only person who pressed Continue in Chat, so owner Grace and a Share list of Grace only follow from legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds; the reload of the list catches a list that lags | no: the stored owner, share list, 1 version, blocks without '24 months', '7C1E-<run>' or customer names, and exactly 1 created row naming 3 contracts catch each | pass |
| proof.extract-two-laws-two-templates | Del and Eng merged into one template since both are English MSAs on the company's paper; Fr-1 or Buy-1 folded into the Eng template; the Delaware tie kept by the last added file instead of the most recently signed; one name shared by two templates | six files split by law (Delaware, England and Wales), language (Fr-1 French) and side (Buy-1, the company as customer), so the rule's 'same type, language, jurisdiction and side' makes 4 groups; Del-1 12 months (signed 2024) and Del-2 24 months (signed 2025) tie 1 to 1, and Del-2 is added first, not last, so only 'the most recently signed' gives 24 months; Eng-1 and Eng-2 agree, so no wording card for them | no: exactly 4 stored templates beyond G0, the jurisdiction and language per template, 4 created rows naming 2, 2, 1, 1, the Delaware cap 24 and 4 different names catch each | pass |
| proof.journey-ben-extracts-an-msa | Alpen (deleted by Lena after it was picked) still read and counted; Orion's 18 months counted instead of its amendment's 12; Kestrel left out after Use it; the template owned by Ana, the owner of Services MSA <run>; Services MSA <run> given a v2 | Lena deletes Alpen in the Repository after Ben picked it, so the grouping card must show it under Left out with 'it is no longer in the Repository'; Kestrel is on its own paper, so it starts left out and Use it brings it in; with Northwind 12, Orion 12 (by Amendment No. 1) and Kestrel 24 the cap is 12 from 2 of 3; Kestrel has no Service levels, so 'In 2 of 3'; Ben picks 'A new template, alongside it', so Services MSA <run> stays v1 | no: the fail if part names each, and the stored owner Ben, 1 version, 1 created row and Services MSA <run> still at v1 catch the rest | pass |
| proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | only the first group saved; a template saved on Continue in Chat or on Build these; the customer's name left in the wording; empty wording or field list; no v1 version row; someone else on the share list; a list that lags; a 'differed' part with one contract each; the note cut by a debounce; a .txt file listed; and a build that stores both drafts when Build these is pressed, before the blanks card is applied | supply-signed.pdf and nda-signed.pdf differ in type, so 2 groups of 1 contract each, so 'Built 2 templates as drafts.' with no 'differed' part (legal-template.extract-build-and-reply.r.one-contract-has-no-differed-part); notes.txt is added first, so the refusal shows before any good file; the 70-character note is typed without a pause; L0 and the chat's id keep other runs out; the store is read before Build these; but nothing reads the store between Build these and Apply, where the rule's 'When the person applies the blanks card' puts the save (pr2.01) | yes: a build that saves at Build these passes every part, since the reads come before Build these and after Apply | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | wrong-build-passes | legal-template.extract-build-and-reply.r.makes-one-draft-per-group saves 'When the person applies the blanks card'; the store is read before Build these and after Apply only, so a build that stores both drafts on Build these passes; no other row of this feature reads the store between Build these and Apply, so one read here catches it feature-wide (no brother finding needed) | in action: when the blanks card shows, the test reads the store once before she presses Apply; in expected: stored: while the blanks card shows and before Apply, 0 legal-template rows not in L0 have that chat as their conversation; add 'a template made before Apply' to fail if | yes |
| pr2.02 | proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | weak-expected | 'a wording that is not empty' passes a stub wording not taken from the contract, and 'one of another type' passes the supply template stored as msa; language and jurisdiction are not read. proof.extract-msas-draft-read-back and proof.extract-two-laws-two-templates read the wording's clauses, the type, the language and the jurisdiction, so the rule is shown in the feature | optional: add stored: the supply template's wording holds the supply agreement's clause headings, its language English and jurisdiction England and Wales on both | no |
| pr2.03 | proof.tpl-extract-one-signed-contract-makes-one-draft-the-person-owns | weak-expected | 'on the blanks card she presses Apply as it stands' names no control; the control is screen.template-blanks-card.apply, 'Apply N Placeholders' | write 'presses Apply N Placeholders (screen.template-blanks-card.apply) with the ticks as they are' | no |
| pr2.04 | every row | missing-state | the states table holds two sets of rows for screen.extract-contracts-dialog: the first names proof.extract-a-picked-contract-deleted and proof.journey-ben-extracts-an-msa for deleted-item, the second says n/a for it ('the dialog reads nothing'); the two disagree | keep one set of rows per screen; drop the n/a deleted-item row, or the first one, so the table says one thing | no |
| pr2.05 | every row | weak-expected | the new meaning cells of legal-template.f.key, f.title, f.language, f.jurisdiction and f.description in prd/part-3-templates/legal-template/00-about.md cite the old id legal-template.extract.r.makes-one-draft-per-group; it resolves through old_ids, but a reader searching the new id misses them | a book edit (write-prd): cite legal-template.extract-build-and-reply.r.makes-one-draft-per-group | no |
