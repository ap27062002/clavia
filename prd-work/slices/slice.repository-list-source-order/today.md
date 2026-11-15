---
slice: slice.repository-list-source-order
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-list-look
made_at: 2026-11-15T09:00:00Z
status: draft
slice_kind: bug
book_change: chg.2026-11-15.repository-source-chip-a-to-z
---

# Today: the source chip lists its sources a to z

Read on origin/main 250263ae: the Source chip listed the sources in the order the List automation sent them, Device upload before Clavia.

## 1. The ask
> LB-856: Source filter menu lists sources A–Z (Clavia, Device upload, Google Drive, SharePoint).

(Atlas, a child of LB-843 "Repository QA | Identified Issues / Enhancements". The ticket's other points, icons and weights, are not in the book or the prototype and are asked on the ticket.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.a-chip-offers-only-values-in-use.source-order | rule-differs | legal-repository-document.r.a-chip-offers-only-values-in-use | the Source chip listed the sources in the order the List automation sent them, Device upload before Clavia |

Seeds given to find_touched.py: legal-repository-document.r.a-chip-offers-only-values-in-use (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rule; nothing stored on it changes | n/a: a look or an order on the screen changes no document |
| legal-repository-document.r.a-chip-offers-only-values-in-use | part-6-vault/legal-repository-document/00-about.md | changes | seed and gap row; the PM request's words are added to the rule | t.01 |
| screen.repository-list.filter-source | screens/part-6-vault.md | reads | added by reader: the chip whose menu is ordered; text kept, each value keeps its icon | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/repository.ts | n/a | n/a | yes | added by reader: reads the List answer's facets |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: draws the chip menu in the facets' order |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Source chip's values came in the facets' order from the server, Device upload first; this PR sorts them A to Z by name when the answer is read. | legal-repository-document.r.a-chip-offers-only-values-in-use | fe:data/repository.ts "the Source chip lists its sources A to Z by name" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored changes shape; the change is a look or an order on the screen | 0 |
| used-by | grep for facets.source in app/src: the List answer reader and the chip menu only | 0 |
| history | a look and an order write nothing | 0 |
| timer | none | 0 |
| shared-code | none beyond the used-by line | 0 |
| copy | the prototype's rpList (prototype/src/repository.js) is the screens source, not app code | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.r.a-chip-offers-only-values-in-use | before this PR, Counterparty and Type A to Z and nothing of Source; the PM request lists the sources A to Z | the server's order | missing-in-book |

## 7. Already true?
Answer: no
- t.01.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The ticket's other look points (icons, weights, the design's other marks) are not in the book or the prototype; asked on the ticket | no | t.01 |
