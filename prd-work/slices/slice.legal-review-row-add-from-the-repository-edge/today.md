---
slice: slice.legal-review-row-add-from-the-repository-edge
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: loop-LB-1825
made_at: 2026-12-03T23:20:00Z
status: draft
slice_kind: bug
---

# Today: the Add from Repository picker's empty words and the left-out count do not follow the book

The code was read on origin/main (e8ee59898, PR #1293 for LB-1988) — the Add from Repository picker and the
sample store exist; this ticket closes the two rules of that picker the code does not follow. Atlas LB-1825,
parent LB-1985. The ticket's four asks: the picker's search matches name or counterparty, the header tick
takes every match, the empty list says "No documents match these filters. Clear a filter to see more.", and a
document gone before Add N rows is left out with a count. The first two already hold in the picker; the last
two do not.

## 1. The ask
> Review table documents | Pickers | Add from Repository picker › Add N rows | Repository picker search, select all and empty message work as agreed

(Atlas LB-1825.) A document gone before the add is left out and the person is told how many; while nothing
matches, the picker says "No documents match these filters. Clear a filter to see more." with Add N rows off;
the search matches name or counterparty within the filters; the header tick ticks every match of the current
filters and search.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match.lb-1825 | rule-differs | legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match | the picker's empty list draws 'No documents match.' instead of the rule's "No documents match these filters. Clear a filter to see more." |
| rule-differs:legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out.lb-1825 | rule-differs | legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out | addRowsFromRepository skips a ticked document it cannot find and returns only the count added, so no left-out number is ever said |

Seeds given to find_touched.py: legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match,
legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out,
legal-review-row.add-from-the-repository.r.picker-search-matches-name-or-counterparty,
legal-review-row.add-from-the-repository.r.the-header-tick-selects-every-match.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision the four rules are decided by; nothing here changes it | n/a: a decision this change reads and does not change |
| legal-repository-document.r.access-by-source-and-share | part-6-vault/legal-repository-document/00-about.md | reads | the gone-before-the-add rule reads it; the code must keep it | n/a: a rule of another thing this change reads; the code must keep it |
| legal-repository-document.r.chips-or-within-and-and-across | part-6-vault/legal-repository-document/00-about.md | reads | the search, the header tick and the empty state all filter within it; the code must keep it | n/a: a rule of another thing this change reads; the code must keep it |
| legal-review-row | part-10-review-tables/legal-review-row/00-about.md | reads | the thing every seed rule acts on; nothing of its shape changes | n/a: the thing every seed rule acts on; nothing of its shape changes |
| legal-review-row.add-as-rows.k.deleted-link | part-10-review-tables/legal-review-row/add-as-rows.md | reads | names the gone-before-the-add rule; the code must keep it | n/a: a case row that names the rule; the claim sits on the rule's own row |
| legal-review-row.add-as-rows.k.empty-input | part-10-review-tables/legal-review-row/add-as-rows.md | reads | names the empty-picker rule; the code must keep it | n/a: a case row that names the rule; the claim sits on the rule's own row |
| legal-review-row.add-from-chat.k.deleted-link | part-10-review-tables/legal-review-row/add-from-chat.md | reads | names the gone-before-the-add rule; the code must keep it | n/a: a case row that names the rule; the claim sits on the rule's own row |
| legal-review-row.add-from-the-repository | part-10-review-tables/legal-review-row/add-from-the-repository.md | reads | the action page the four seed rules live on; the code must keep its words | n/a: the action page this change reads; its claims sit on the seed rules' own rows |
| legal-review-row.add-from-the-repository.k.deleted-link | part-10-review-tables/legal-review-row/add-from-the-repository.md | reads | the case row that names the gone-before-the-add rule; the code must keep it | n/a: a case row that names the rule; the claim sits on the rule's own row |
| legal-review-row.add-from-the-repository.k.empty-input | part-10-review-tables/legal-review-row/add-from-the-repository.md | reads | the case row that names the empty-picker rule; the code must keep it | n/a: a case row that names the rule; the claim sits on the rule's own row |
| legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out | part-10-review-tables/legal-review-row/add-from-the-repository.md | changes | the code must follow it: a ticked document gone before the add is left out and the person is told how many (target text kept) | t.05, t.06 |
| legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match | part-10-review-tables/legal-review-row/add-from-the-repository.md | changes | the code must follow it: the empty list's own words with Add N rows off (target text kept) | t.03, t.04 |
| legal-review-row.add-from-the-repository.r.picker-search-matches-name-or-counterparty | part-10-review-tables/legal-review-row/add-from-the-repository.md | reads | the picker's search already matches name or counterparty within the filters; the code must keep it | t.01 |
| legal-review-row.add-from-the-repository.r.the-header-tick-selects-every-match | part-10-review-tables/legal-review-row/add-from-the-repository.md | reads | the header tick already takes every match of the current filters and search; the code must keep it | t.02 |
| legal-review-row.add-from-the-repository.t.picker-empty | part-10-review-tables/legal-review-row/add-from-the-repository.md | reads | the screen-text row whose words the empty list must draw; the code must keep them | t.03 |
| legal-review-row.add-from-the-repository.x.matt-adds-two-ndas | part-10-review-tables/legal-review-row/add-from-the-repository.md | reads | the example the search and the header tick stand on; the code must keep it | t.01, t.02 |
| legal-review-row.add-from-the-repository.x.no-match-in-the-picker | part-10-review-tables/legal-review-row/add-from-the-repository.md | reads | the example the empty-picker rule stands on; the code must keep it | t.03, t.04 |
| legal-review-row.add-from-the-repository.x.one-nda-was-deleted | part-10-review-tables/legal-review-row/add-from-the-repository.md | reads | the example the gone-before-the-add rule stands on; the code must keep it | t.05, t.06 |
| legal-review-row.f.repository-document | part-10-review-tables/legal-review-row/00-about.md | reads | the field a row's Repository document is kept in; the code must keep it | n/a: a field this change reads and does not change |
| screen.review-repository-picker.k.dialogs | screens/part-10-review-tables.md | reads | the screen case that names the empty-picker rule; the code must keep it | n/a: a screen case that names the rule; the claim sits on the rule's own row |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| pm:request-2026-11-30-review-tables.md | n/a | n/a | yes | from touched.json: the PM request the four seed rules quote; it is a source line of the book, not code, and no claim of this slice cites it |
| fe:clavia/reviewTables/ReviewTableScreen.tsx | n/a | n/a | yes | added by reader: the Add from Repository picker — its Search documents, its header tick, its empty list and its Add N rows |
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: addRowsFromRepository, the store's add-from-the-Repository path the picker calls |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The picker's Search documents lists the documents whose name or counterparty holds the typed words, within the Type, Counterparty, Status and Created at filters. | legal-review-row.add-from-the-repository.r.picker-search-matches-name-or-counterparty | fe:clavia/reviewTables/ReviewTableScreen.tsx ".filter((d) => !words \|\| `${d.name} ${d.counterparty}`.toLowerCase().includes(words))" | yes |
| t.02 | The picker's header tick adds every id the current filters and search match, and unticking it removes only those. | legal-review-row.add-from-the-repository.r.the-header-tick-selects-every-match | fe:clavia/reviewTables/ReviewTableScreen.tsx "else for (const id of matched) n.add(id)" | yes |
| t.03 | When nothing matches the filters, the picker's list draws 'No documents match.' when the Repository holds documents, and 'The Repository holds no documents yet.' when it holds none — not the rule's words. | legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match | fe:clavia/reviewTables/ReviewTableScreen.tsx "docs.length ? 'No documents match.' : 'The Repository holds no documents yet.'" | no |
| t.04 | Add N rows is off when nothing is ticked, and also when the ticked count would take the table over what it may still take. | legal-review-table.r.at-most-10000-documents | fe:clavia/reviewTables/ReviewTableScreen.tsx "const overLimit = count > left" | yes |
| t.05 | Adding the ticked Repository documents skips a ticked id the Repository no longer holds and returns only the number added, so nothing counts what was left out. | legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out | fe:data/reviewTables.ts "if (!doc) continue" | no |
| t.06 | The add's message says only how many documents were added and that Clavia is reading every column; it never says how many ticked documents were left out. | legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out | fe:clavia/reviewTables/ReviewTableScreen.tsx "added. Clavia is reading every column." | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | `grep -rn reviewTable app/src backend/entities`: the store is a TypeScript module and no JSON field, filter or object holds a review table or its ticked ids | 0 |
| used-by | `grep -rn reviewTables app/src`: the list screen, the table screen, their DOM tests, the store's tests and the store itself import it; nothing else keeps an id of a review table | 0 |
| history | `grep -n history app/src/data/reviewTables.ts`: `touch()` pushes one history row per write, and nothing outside the table reads it back | 0 |
| timer | `grep -rn setTimeout app/src/data/reviewTables.ts app/src/clavia/reviewTables`: the store's own latency and the Undo's 10 seconds; no scheduled job reads a table or a ticked document | 0 |
| shared-code | `grep -rn reviewTables app/src`: one module serves the list screen and the table screen, so both must read one store | 1 |
| copy | `grep -n duplicateReviewTable app/src/data/reviewTables.ts`: a duplicate copies the table's own record, so this picker's rows must not be assumed on the copy | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the sample store | the list screen and the table screen | `store` in `app/src/data/reviewTables.ts` | a second copy, or a screen holding its own arrays, would make two screens disagree about one table | feat.review-table-screen | fe:data/reviewTables.ts "let store: SampleStore = createSampleStore()" |
| h.02 | copy | a duplicated table | its rows and their documents | `duplicateReviewTable` in `app/src/data/reviewTables.ts` | a duplicate copies the table's own record only, so the picker's rows must not be assumed on the copy | feat.review-table-screen | fe:data/reviewTables.ts "const copy: ReviewTableRecord = {" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03 | legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match | the empty list says "No documents match these filters. Clear a filter to see more." | the empty list says 'No documents match.' when the Repository holds documents | wrong-fact |
| d.02 | t.05 | legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out | a ticked document gone before the add is left out, the others are added, and the person is told how many were left out | a ticked id the Repository no longer holds is skipped silently and only the added count comes back | wrong-fact |
| d.03 | t.06 | legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out | the person is told how many ticked documents were left out | the message says only how many were added | wrong-fact |

## 7. Already true?
Answer: part
- t.01 and t.02 already hold: the search matches name or counterparty within the filters, and the header tick takes every id the current filters and search match (all the picker's rows are in memory, so "not only those on screen" holds too). t.04 also holds.
- t.03, t.05 and t.06 do not: the empty list draws 'No documents match.' rather than the rule's words, and the add skips a ticked document it cannot find and reports only what it added, so no left-out number is ever said. The code must follow the book.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The add must say how many ticked documents were left out. The sample store stands in for the server, so the store returns what it added and what it left out, and the screen says the left-out number; no stored shape and no backend change is involved. | no | t.05, t.06 |
| o.02 | The empty list's words are the book's own screen-text row (legal-review-row.add-from-the-repository.t.picker-empty); the picker draws them and Add N rows stays off, as the rule says. | no | t.03, t.04 |
