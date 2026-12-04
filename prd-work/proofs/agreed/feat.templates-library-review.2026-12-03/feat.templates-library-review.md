---
id: proof-review.feat.templates-library.round-2
kind: proof-review
slice: feat.templates-library
reviewed_by: lb-1654-proof-reviewer-2
round: 2
status: done
---

# Proof review: feat.templates-library, round 2

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 3 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.template-page-the-type-is-one-of-the-contract-types | (a) the Details picker keeps the short labels MSA, DPA, Mutual NDA, SoW; (b) the search matches only the stored value, so 'Non-Disclosure' leaves nothing; (c) the picker offers a ninth type or a list unlike the Repository's | the uploaded '<tag> POC Agreement' from poc.docx matches none of the seven types at 50%, so Type reads Other and the whole list is open; 'Non-Disclosure' is a word only the full names hold, so only a build that shows and searches the full name leaves the two NDA types | no: the screen part lists all eight full names and the fail if names each short label and an extra type; the list half of round 1's pr1.01 now lives in proof.templates-list-type-filter-and-column-show-full-names (see its findings) | pass |
| proof.templates-list-type-filter-and-column-show-full-names | (a) the filter menu shows full names but a tick compares the label 'Master Services Agreement' with the stored `msa`, so ticking narrows nothing (or empties the list); (b) the filter counts every Published template on the tenant; (c) the column keeps short labels | three Published '<tag>' templates of types msa, dpa and mutual_nda are made through Upload and Publish and their stored types read back at run time, so each full name has exactly one '<tag>' template behind it; walked with the rule legal-template.r.a-filter-offers-only-values-in-use-with-counts, the menu counts "the templates the person can see", not the search result, so on the shared tenant Master Services Agreement and other types already in use count more than 1 and show too | (a) yes: the Type column is read after the ticks with the filter still on, and expects all three rows, so a tick that filters nothing passes and a right build (2 rows) fails; (b) a right build fails "exactly ... 1" on a shared tenant; (c) no | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.templates-list-type-filter-and-column-show-full-names | wrong-build-passes | the action ticks Master Services Agreement and Data Processing Agreement, closes the menu and then reads the Type column, expecting all three rows; with the filter on (OR within a filter, legal-template.r.filters-tick-at-once-or-within-and-across) a right build shows only '<tag> Vendor MSA' and '<tag> Vendor DPA', so the row fails a right build and passes the very label-change bug where a tick on the full name matches no stored value and narrows nothing | after the two ticks expect: the list shows exactly '<tag> Vendor MSA' and '<tag> Vendor DPA', not '<tag> Mutual NDA'; fail if: the ticks leave 3 rows or 0 rows; read the Type column of all three rows only after clearing the filters | yes |
| pr2.02 | proof.templates-list-type-filter-and-column-show-full-names | wrong-answer | "the Type filter menu lists exactly Data Processing Agreement 1, Master Services Agreement 1 and Mutual Non-Disclosure Agreement 1": by legal-template.r.a-filter-offers-only-values-in-use-with-counts the menu counts every template the person can see, not the '<tag>' search result, so on the shared test tenant other Published templates add to the counts and add other types (Other, Order Form); a right build fails | expect each of the three full names with a count of at least 1 (or note each count before the setup and expect it 1 higher), and drop "exactly"; keep the fail if for any short label, a missing type and a type offered twice | yes |
| pr2.03 | proof.templates-list-type-filter-and-column-show-full-names | weak-expected | brother of pr2.02: nothing checks that a count moves with the seeded rows, so a build that shows a fixed or stale count next to the full name passes once "exactly 1" is loosened | with pr2.02's fix, note the three counts before the setup and expect each 1 higher after it | yes |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr2.01 | F-2026-12-03-165401: the rows after the ticks are now exactly the ticked types | fixed after the last round; no fresh reviewer has read the fix |
| pr2.02 | F-2026-12-03-165401: counts are now N+1 against counts noted before the setup | fixed after the last round; no fresh reviewer has read the fix |
| pr2.03 | F-2026-12-03-165401: each count must move up by 1 with its seeded template | fixed after the last round; no fresh reviewer has read the fix |
