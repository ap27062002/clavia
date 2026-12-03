---
id: proof-review.feat.templates-library.round-1
kind: proof-review
slice: feat.templates-library
reviewed_by: lb-1654-proof-reviewer
round: 1
status: done
---

# Proof review: feat.templates-library, round 1

## 1. Counts
| measure | count |
|---|---|
| proofs read | 1 |
| proofs with a wrong build tried | 1 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 1 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.template-page-the-type-is-one-of-the-contract-types | (a) Details' Type picker gets the full names, but the Templates list's Type filter and Type column still map the stored value to the short label (MSA, DPA, Mutual NDA), the very LB-1654 bug; (b) a search that matches only the stored value | the uploaded poc.docx matches none of the seven types, so Type reads Other and the full list is open; the search 'Non-Disclosure' only finds the two NDA types when the shown label is the full name, so (b) fails | (a) yes: the row opens only Details on screen.template-page and never reads the Type filter or Type column of screen.templates-list, which the rule ("wherever a type is shown") and its example legal-template.x.the-type-filter-shows-full-names name; (b) no | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.template-page-the-type-is-one-of-the-contract-types | weak-expected | the rule now says each type shows by its full name wherever a type is shown, and its new example legal-template.x.the-type-filter-shows-full-names opens the Templates list's Type filter; no row of the feature (nor any row in prd/data/proofs.json) reads the Type filter or the Type column with full names, so a build that fixes only Details and leaves the list on MSA, DPA, Mutual NDA passes | add a row (or parts to this one) that seeds three <tag> Published templates of types msa, dpa and mutual_nda, opens the Type filter on screen.templates-list (screen.templates-list.filter-type), and expects Data Processing Agreement, Master Services Agreement and Mutual Non-Disclosure Agreement each with its count, the Type column and Details reading the same; fail if: MSA, DPA or Mutual NDA shows | yes |
