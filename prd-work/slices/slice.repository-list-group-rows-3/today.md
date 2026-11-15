---
slice: slice.repository-list-group-rows-3
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-group-rows-3
made_at: 2026-11-15T15:50:00Z
status: draft
slice_kind: bug
book_change: none
---

# Today: the group header rows and the rows under them, sent back by QA a third time

Read on origin/main 6c4484b8, after #654 (rows 24px in), #664 (pictures and semibold name) and #670 (the Group button and the fold tooltip), and measured in the browser against the design artifact "PRD - Repository", grouped by Counterparty and by Type, beside the local app on UAT data.

## 1. The ask
> LB-853 (QA, Hitansh Chandra, after #654 and #664): "Still not similar to design, please check and try to implement it in the same way (the indentation, the group header icons, the bolding, the dividers)".

(Atlas, a child of LB-843 "Repository QA | Identified Issues / Enhancements". Hitansh Chandra is QA and the PM for these looks; he answered the picture and weight question on the ticket with the recommended option.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.a-group-header-says-its-name-and-count.design-header-3 | rule-differs | legal-repository-document.r.a-group-header-says-its-name-and-count | the header was 42px tall with a faint chevron, a 14px darker picture and a 13.5px name; the design's is a 60px row with a dark chevron, a 20px light grey picture and a 14px semibold name |
| rule-differs:legal-repository-document.r.one-level-of-grouping.design-indent-and-dividers-3 | rule-differs | legal-repository-document.r.one-level-of-grouping | rows under a header were 24px in, with no line under the header and full-width lines between them; the design's are 46px in, with a full-width line under the header and lines starting 46px in |

Seeds given to find_touched.py: the gap rows' book ids (with --gaps).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of both seed rules; nothing kept on it changes | n/a: a look on the screen changes no document |
| legal-repository-document.r.a-group-header-says-its-name-and-count | part-6-vault/legal-repository-document/00-about.md | changes | seed and gap row; its text is kept, the code follows it | t.01, t.02 |
| legal-repository-document.r.one-level-of-grouping | part-6-vault/legal-repository-document/00-about.md | changes | seed and gap row; its text is kept, the code follows it | t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: draws the group header (chevron, picture, name, count, ⋯) and marks a row under a header is-in-grp |
| fe:clavia/repository/repository.css | n/a | n/a | yes | added by reader: the header's size, colours and weights, the indent and the dividers |
| fe:clavia/repository/marks.tsx | n/a | n/a | yes | added by reader: the Repository's small marks; now also the header pictures' paths |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the shared table rows, 60px tall, and the line between two rows, 12px in from the row's edge |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The header was 42px tall, its chevron 2px in and faint, its picture 14px in the darker grey; the design draws it as tall as a document row (60px), the chevron at the column's edge in the darker grey, and a 20px picture in a light grey. This PR makes it so. | legal-repository-document.r.a-group-header-says-its-name-and-count | fe:clavia/repository/repository.css "height: 60px; padding: 0; border-radius: 6px;" | no |
| t.02 | The name was 13.5px semibold and the count as big as the name; the design's name is 14px semibold and its count smaller (about 12.5px) and faint. This PR draws the building and layers on a 20px grid as the design does, and sets the name and count so. | legal-repository-document.r.a-group-header-says-its-name-and-count | fe:clavia/repository/RepositoryListScreen.tsx "<path d={GROUP_PICTURE_PATHS.building} />" | no |
| t.03 | A document under a header was 24px in; the design puts it 46px in, its icon under the start of the header's name. This PR indents it 46px. | legal-repository-document.r.one-level-of-grouping | fe:clavia/repository/repository.css ".pb-row.is-in-grp .pb-td-name { padding-left: 46px; }" | no |
| t.04 | No line ran between a header and its first document, the lines between two documents of one group ran the full width, and the first header's own top line doubled the column heads' line; the design draws a full-width line under each header and above each header but the first, and starts the line between two documents of one group where they do. This PR draws those lines. | legal-repository-document.r.one-level-of-grouping | fe:clavia/repository/repository.css ".pb-row.is-in-grp + .pb-row.is-in-grp::before { left: 58px; }" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing kept changes shape; the change is a look on the screen | 0 |
| used-by | grep for rp-grp, is-in-grp, GroupChev and GroupKindIc in app/src: RepositoryListScreen.tsx (live groups and the held groups of LB-850) and repository.css only | 0 |
| history | a look writes nothing | 0 |
| timer | none | 0 |
| shared-code | the line between rows is clavia.css's shared .pb-row + .pb-row rule; it is not changed, only outranked under a group by a longer selector in repository.css | 0 |
| copy | the prototype's rpList (prototype/src/repository.js, repository.css) draws the same old header; changed to match in this PR | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.r.a-group-header-says-its-name-and-count | a chevron and a picture for the kind of group, as the design draws them (the PM's answer on LB-853) | a short header, a faint chevron and a small dark picture | wrong-fact |
| d.02 | t.02 | legal-repository-document.r.a-group-header-says-its-name-and-count | the group's name in a heavier (semibold) weight, as the design draws it | a semibold name a size small, and a count as big as the name | wrong-fact |
| d.03 | t.03 | legal-repository-document.r.one-level-of-grouping | each header followed by its documents, indented under it, as the design draws them | rows 24px in | wrong-fact |
| d.04 | t.04 | legal-repository-document.r.one-level-of-grouping | the documents sit under their header, as the design draws them | no line under the header, full-width lines between rows of one group | wrong-fact |

## 7. Already true?
Answer: no
- t.01, t.02, t.03, t.04.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | none: QA's words on LB-853 and the PM's answer settle it; only the look changes, the book's text stands | no | t.01, t.02, t.03, t.04 |
