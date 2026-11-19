---
slice: slice.lb-923-repository-sharepoint-label
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-923
made_at: 2026-11-19T05:25:00Z
status: draft
slice_kind: bug
skill_version: git:746d10f0 files:882d9a07
---

# Today: the Repository's Upload menu read "Add from SharePoint" while its connection was read

Read on branch fix/lb-923-sharepoint-label (PR #801), and on origin/main with `git show origin/main:<path>`.
On main, while the organization's SharePoint connection is read (`sp.row` is `'loading'`), the Upload menu's
SharePoint row falls through to `SHAREPOINT_ROW_TEXT.loading`, which is the chat's "Add from SharePoint", greyed.
When the read ends it reads "SharePoint". Under the menu's "Add from" head, "Add from" showed twice and the label jumped.
On this branch the row reads "SharePoint" while it loads too, and stays greyed until the connection is known.

## 1. The ask
> Repository → Upload. Under the "Add from" heading, the item first reads "Add from SharePoint" (greyed out), then changes to "SharePoint" a moment later. "Add from" is repeated, and the label jumps. Expected: as in the design, the item always reads "SharePoint" under the "Add from" heading, from the moment the menu opens.

(Atlas LB-923, assigned to Vinay Khatri.) The book was right: `screen.repository-upload-menu.sharepoint` names the
control "SharePoint" under the label Add from. The code was wrong in one state, loading.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.repository-upload-menu.sharepoint.loading-label | rule-differs | screen.repository-upload-menu.sharepoint | On origin/main the loading row reads the chat's "Add from SharePoint", greyed, then "SharePoint" once the connection is read. |

Seeds given to find_touched.py: screen.repository-upload-menu.sharepoint (the gap row's own book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.repository-upload-menu.sharepoint | screens/part-6-vault.md | changes | seed | t.01, t.02, t.03, t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: draws the Upload menu and its SharePoint row under the "Add from" head |
| fe:data/sharePoint.ts | n/a | n/a | yes | added by reader: the chat's words for each SharePoint row state; unchanged |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: the chat's "+" menu, the other reader of SHAREPOINT_ROW_TEXT; unchanged |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Upload menu's SharePoint row reads "SharePoint" while the connection is read, when it picks, and when it opens Settings. | screen.repository-upload-menu.sharepoint | fe:clavia/repository/RepositoryListScreen.tsx "sp.row === 'add' \|\| sp.row === 'connect' \|\| sp.row === 'loading' ? 'SharePoint'" | yes |
| t.02 | While the connection is read the row stays greyed, and it is greyed too when SharePoint is unavailable or misconfigured. | screen.repository-upload-menu.sharepoint | fe:clavia/repository/RepositoryListScreen.tsx "disabled: sp.row === 'loading' \|\| sp.row === 'unavailable'" | yes |
| t.03 | The row sits under the "Add from" head. | screen.repository-upload-menu.sharepoint | fe:clavia/repository/RepositoryListScreen.tsx "items.push({ head: 'Add from' })" | yes |
| t.04 | The chat's own words for the loading row stay "Add from SharePoint"; the chat's "+" menu, which has no "Add from" head, still reads them. | screen.repository-upload-menu.sharepoint | fe:data/sharePoint.ts "loading: SHAREPOINT_TEXT.add," · fe:clavia/chat/Composer.tsx "import { SHAREPOINT_ROW_TEXT } from '@/data/sharePoint'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json has no JSON paths; the row's label is stored nowhere | 0 |
| used-by | grep for `SHAREPOINT_ROW_TEXT`: RepositoryListScreen.tsx and Composer.tsx; the fix changes only the Repository's use, so the chat's words are untouched | 0 |
| history | the label writes no history row | 0 |
| timer | none | 0 |
| shared-code | `SHAREPOINT_ROW_TEXT` in data/sharePoint.ts is shared, and is not changed | 0 |
| copy | grep for `head: '` under clavia: the Repository's "Add from" is the only menu head, so no other menu repeats its head in a row | 0 |

### Found
None: the label is local JSX.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the loading row read `SHAREPOINT_ROW_TEXT.loading`, "Add from SharePoint"; t.01 holds only on this branch, proven by RepositoryListScreen.sharepoint.dom.test.ts, which fails on main's code and passes on this branch.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
