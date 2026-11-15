---
slice: slice.repository-list-group-indent
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-list-look
made_at: 2026-11-15T09:00:00Z
status: draft
slice_kind: bug
book_change: chg.2026-11-15.repository-group-rows-indented
---

# Today: grouped rows sit indented under their header

Read on origin/main 250263ae: a grouped list drew each document row flush left, its document icon under the group header's chevron, not indented under the group.

## 1. The ask
> LB-853: document rows indented under their group (icon lines up after the chevron).

(Atlas, a child of LB-843 "Repository QA | Identified Issues / Enhancements". The ticket's other points, icons and weights, are not in the book or the prototype and are asked on the ticket.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.one-level-of-grouping.indent | rule-differs | legal-repository-document.r.one-level-of-grouping | a grouped list drew each document row flush left, its document icon under the group header's chevron, not indented under the group |

Seeds given to find_touched.py: legal-repository-document.r.one-level-of-grouping (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rule; nothing stored on it changes | n/a: a look or an order on the screen changes no document |
| legal-repository-document.r.one-level-of-grouping | part-6-vault/legal-repository-document/00-about.md | changes | seed and gap row; the PM request's words are added to the rule | t.01 |
| screen.repository-list.group-header | screens/part-6-vault.md | reads | added by reader: the header the rows sit under; text kept | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the group header and the rows drawn under it |
| fe:clavia/repository/repository.css | n/a | n/a | yes | added by reader: the header's pad, chevron and gap, so the indent lines up after it |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Grouped, each document row was drawn by the same row as an ungrouped list, flush left, while the header's name starts 24px in, after its chevron. This PR marks a row under a group and indents its name cell 24px. | legal-repository-document.r.one-level-of-grouping | fe:clavia/repository/RepositoryListScreen.tsx "inGroup = false," | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored changes shape; the change is a look or an order on the screen | 0 |
| used-by | grep for RowLine in app/src: RepositoryListScreen.tsx only; ungrouped rows keep no indent (inGroup off) | 0 |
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
| d.01 | t.01 | legal-repository-document.r.one-level-of-grouping | before this PR, nothing of where the rows sit; the PM request says indented under the header | rows flush left | missing-in-book |

## 7. Already true?
Answer: no
- t.01.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The ticket's other look points (icons, weights, the design's other marks) are not in the book or the prototype; asked on the ticket | no | t.01 |
