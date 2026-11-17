---
slice: slice.repository-list-group-header-pinned
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-group-header-pinned
made_at: 2026-11-17T09:17:15Z
status: draft
slice_kind: bug
book_change: chg.2026-11-17.repository-group-header-pinned
skill_version: git:746d10f0 files:882d9a07
---

# Today: a group header stays pinned under the column titles and has no hover fill

Read on origin/main 4a43217f: grouped by Type or Counterparty, a group header scrolled away with its documents and filled grey under the pointer.

## 1. The ask
> LB-909: Group headers scroll away and turn grey on hover (Repository, grouped list). Expected: group headers stay pinned under the column titles while scrolling, and have no hover fill, as in the design.

(Atlas, a child of LB-843 "Repository QA | Identified Issues / Enhancements", filed by Hitansh Chandra.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.a-group-header-says-its-name-and-count.pinned-no-hover | rule-differs | legal-repository-document.r.a-group-header-says-its-name-and-count | the group header scrolled away with its documents and filled light grey under the pointer |

Seeds given to find_touched.py: legal-repository-document.r.a-group-header-says-its-name-and-count (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rule; nothing stored on it changes | n/a: a look on the screen changes no document |
| legal-repository-document.r.a-group-header-says-its-name-and-count | part-6-vault/legal-repository-document/00-about.md | changes | seed and gap row; the PM's ticket names the pinned header and no hover fill | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/repository.css | n/a | n/a | yes | added by reader: the group header's look, its hover fill and, after this PR, its pinned place |
| fe:clavia/shared/ListPage.tsx | n/a | n/a | yes | added by reader: the fit pass that measures where the page title, the bar and the column titles stop, for the sticky offsets |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: draws each group header and its rows as siblings in one table body, so a pinned header holds until the next one slides over it |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The group header filled light grey under the pointer; this PR removes that fill, so only document rows fill on hover and the keyboard focus ring stays. | legal-repository-document.r.a-group-header-says-its-name-and-count | fe:clavia/repository/repository.css "no hover fill on a header, only on document rows" | no |
| t.02 | The group header scrolled away with its documents; this PR pins it at the column titles' bottom edge, which the list's fit pass now measures, and leaves it unpinned while the table scrolls sideways in its own box, as the column titles are. | legal-repository-document.r.a-group-header-says-its-name-and-count | fe:clavia/repository/repository.css "position: sticky; top: var(--stk3, 0px); z-index: 2" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored changes shape; the change is a look on the screen | 0 |
| used-by | grep for rp-grp and --stk3 in app/src: repository.css and RepositoryListScreen.tsx only; ListPage sets --stk3 on every list page, and only the Repository reads it | 0 |
| history | a look writes nothing | 0 |
| timer | none | 0 |
| shared-code | ListPage.tsx's fit pass is shared by every list page; it gains one more measured value and changes nothing it set before | 0 |
| copy | the prototype has no grouped list of its own to change | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | legal-repository-document.r.a-group-header-says-its-name-and-count | before this PR, what a group header shows and says, not how it behaves while scrolling or under the pointer; the PM's ticket asks for the design's pinned header with no hover fill | a header that scrolled away and filled grey on hover | missing-in-book |

## 7. Already true?
Answer: no
- t.01, t.02.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
