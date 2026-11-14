---
id: proof-review.feat.repository-details.round-2
kind: proof-review
slice: feat.repository-details
reviewed_by: proof-reviewer-round-2
round: 2
status: done
---

# Proof review: feat.repository-details, round 2

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 1 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.repository-details-switcher-opens-another-document-in-place | (a) a hard full-page navigation to the DPA's details page that happens to render the same final fields, instead of an in-place pane swap; (b) a build that updates the left-side fields on pick but leaves the MSA's old file showing in the right-side viewer (a stale-file bug) | the setup now gives each of the 3 PDFs a one-page file that reads only its own document's name in large print, so the DPA's file and the MSA's file are two distinct, checkable strings; the setup also states the MSA's starting state ("the navigation rail shown and no list row on view") that the expected's after-pick state must still match | (a) no: the expected now carries the same positive in-place markers as the house-style sibling proof.repository-details-opens-in-place-and-gives-the-list-back ("the navigation rail still shown and no list row on view (not a new page, and not drawn over the MSA's page)"), and the fail-if explicitly names "opens a new page", "loses the rail" and "shows over the MSA's page"; a hard navigation that reloads the shell would have to fake every one of these signals to pass, closing pr1.01. (b) no: the expected now checks "its file on the right shows the DPA's own page, reading 'Alpen Bank AG DPA', not the MSA's page" against a file whose content is just that string, and the fail-if adds "leaves the MSA's file on the right"; a stale-file build shows the MSA's large-print name instead of the DPA's and is caught, closing pr1.02 | pass |
| proof.repository-details-switcher-reads-25-at-a-time | a client-side-only search: by the time Ana types "zephyr" she has already scrolled to the end twice, so all 52 documents are already loaded in the browser; a build could filter that already-loaded list locally and send no further network call | the setup seeds 52 documents so the client already holds the full set before the search step, which is exactly the condition that would let a client-side filter go undetected if the row only checked the resulting screen text | no, for the server-search clause: the expected's run part now reads "that keystroke sends a further call whose reply carries exactly 'Zephyr Doc' and whose request carries the search text 'zephyr'", and fail-if adds "the 'zephyr' search narrows the list with no further call sent, or that call's request carries no search text" — a client-side filter sends no further call at all and is caught, closing pr1.03. BUT: walking the row's own setup numbers against its "screen:" line for the second scroll turns up a fresh problem (see pr2.01 below): the setup's 52 documents are "Switch Doc 01" through "Switch Doc 52" with only "Switch Doc 52" renamed to "Zephyr Doc", so the full set is "Switch Doc 01".."Switch Doc 51" (51 names) plus "Zephyr Doc" (52 total). After 50 are loaded (first screen's 25 plus the first scroll's 25, i.e. "Switch Doc 01".."Switch Doc 50"), the 2 names left to reach 52 are "Switch Doc 51" and "Zephyr Doc" — which matches the third call's "exactly the 2 remaining documents". But the row's own "screen: after the second scroll to the end, all 52 show" line names only "'Switch Doc 01' through 'Switch Doc 50' and 'Zephyr Doc'" — 51 named items, not 52; "Switch Doc 51" is missing from the sentence. A build with a genuine boundary bug that silently drops "Switch Doc 51" from the final page (so only 51 of the 52 documents ever reach the screen) matches this line word for word and passes, while the rule's "25 at a time ... until all [are] listed" is violated | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.repository-details-switcher-reads-25-at-a-time | weak-expected | the setup's own documents (51 "Switch Doc" names plus "Zephyr Doc" = 52) do not match the names the "screen: after the second scroll to the end, all 52 show" line lists ("Switch Doc 01" through "Switch Doc 50" and "Zephyr Doc" — 51 named items); a build that drops "Switch Doc 51" from the final page passes this line literally while showing only 51 of the 52 documents, so the rule's "until all are listed" is not actually proved | change the line to name all 52: "'Switch Doc 01' through 'Switch Doc 51' and 'Zephyr Doc'" (or otherwise state the count so it matches the setup's 51 Switch Doc names plus Zephyr Doc) | yes |

## Round-1 findings, closed or open
| finding | closed? | why |
|---|---|---|
| pr1.01 (switcher-opens-another-document-in-place: nothing proved "in place") | closed | the row now carries the same positive in-place markers as its house-style sibling (rail still shown, no list row on view, not drawn over the old page) plus a matching fail-if naming "opens a new page", "loses the rail" and "shows over the MSA's page"; a hard-navigation build that fakes none of these would be caught |
| pr1.02 (switcher-opens-another-document-in-place: no distinguishable file content) | closed | each of the 3 PDFs now has a one-page file reading only its own document's name in large print, the expected checks "its file on the right ... reading 'Alpen Bank AG DPA', not the MSA's page", and the fail-if adds "leaves the MSA's file on the right"; a stale-file build is caught |
| pr1.03 (switcher-reads-25-at-a-time: search never typed or checked against a server call) | closed | the row now types "zephyr" and checks a further network call whose reply carries "Zephyr Doc" and whose request carries the search text "zephyr", with a matching fail-if for "no further call sent" or "no search text"; a client-side-only search (even with the full 52 already loaded, as this row's own timing guarantees) sends no such call and is caught |
