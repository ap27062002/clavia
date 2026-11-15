---
slice: slice.repository-list-status-marks
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-status-marks
made_at: 2026-11-15T13:10:14Z
status: draft
slice_kind: bug
book_change: chg.2026-11-15.repository-status-marks
---

# Today: the repository's status marks follow the design

Read on origin/main 9b17bdb4: the Repository's list cells, Status filter and details page drew the Intake list's status marks.

## 1. The ask
> LB-854: Active is a filled green circle with a white check. Expired is a grey circle with a dash. Terminated is a filled red circle with an ✕. Live: Active is an outlined green half-filled circle.

(Atlas, a child of LB-843 "Repository QA | Identified Issues / Enhancements". Hitansh Chandra answered the question on the ticket: the Repository only, and the prototype to match.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.status-and-source-show-their-icon.status-marks | rule-differs | legal-repository-document.r.status-and-source-show-their-icon | the list, the Status filter and the details page drew the Intake list's marks: Active an outlined, half filled green circle |

Seeds given to find_touched.py: legal-repository-document.r.status-and-source-show-their-icon (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rule; nothing stored on it changes | n/a: a look on the screen changes no document |
| legal-repository-document.r.status-and-source-show-their-icon | part-6-vault/legal-repository-document/00-about.md | changes | seed and gap row; the PM's answer names the marks | t.01 |
| screen.repository-list.filter-status | screens/part-6-vault.md | reads | added by reader: the chip whose menu shows each status's mark; text kept | t.01 |
| screen.repository-details.status | screens/part-6-vault.md | reads | added by reader: the details page's Status value shows the same mark; text kept | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/marks.tsx | n/a | n/a | yes | added by reader: the one table of status marks the list cell, the Status filter and the details page all draw |
| fe:clavia/requests/RequestsListScreen.tsx | n/a | n/a | yes | added by reader: the Intake list's own StatusCell, which does not read marks.tsx, so Intake keeps its marks |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Repository's status marks came from one table that drew the Intake marks (Active half filled); this PR draws the design's filled discs there, so the list, the Status filter and the details page all change and Intake does not. | legal-repository-document.r.status-and-source-show-their-icon | fe:clavia/repository/marks.tsx "Active green with a tick, Expired grey with a dash" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored changes shape; the change is a look on the screen | 0 |
| used-by | grep for STATUS_MARK, StatusIcon and StatusCell in app/src: RepositoryListScreen.tsx and RepositoryDocumentPage.tsx only; Intake has its own StatusCell | 0 |
| history | a look writes nothing | 0 |
| timer | none | 0 |
| shared-code | none beyond the used-by line | 0 |
| copy | the prototype's rpSt (prototype/src/repository.js) is the screens source; it changes to match, Intake's MX_HALF, MX_DONE and MX_CANCEL stay | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.r.status-and-source-show-their-icon | before this PR, each status shows its icon and not which one; the PM answer picks the design's marks | the Intake marks | missing-in-book |

## 7. Already true?
Answer: no
- t.01.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
