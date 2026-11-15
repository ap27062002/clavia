---
slice: slice.repository-list-group-look
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-list-look
made_at: 2026-11-15T13:05:00Z
status: draft
slice_kind: bug
book_change: chg.2026-11-15.repository-group-look
---

# Today: the Group button, Collapse all and group headers look as designed

Read on origin/main 9b17bdb4: the Group button had no picture and only a heavier word while grouped, its menu drew a check box before each choice, Collapse all drew two V marks pointing up, and a group header had no picture and a medium-weight name.

## 1. The ask
> LB-851: a stack icon before "Group", a filled light-grey chip while grouping is on, and a plain menu with the selected option highlighted and its ✕.
> LB-852: Collapse all as inward chevrons, with no background at rest.
> LB-853: a building icon before each counterparty group and a layers icon before each type group; the group name bold.

(Atlas, children of LB-843 "Repository QA | Identified Issues / Enhancements". The book was silent on these looks; each ticket asked the PM and Hitansh Chandra answered "match the design" or "recommended option" on 2026-11-15. LB-853's indent point was fixed earlier in its own slice.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.group-button | rule-differs | legal-repository-document.r.the-group-button-shows-it-is-on | the Group button had no picture and only a heavier word while grouped; the Group menu drew a check box before each choice |
| rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.collapse-icon | rule-differs | legal-repository-document.r.the-group-button-shows-it-is-on | Collapse all drew two V marks pointing up, and Expand all two pointing down |
| rule-differs:legal-repository-document.r.a-group-header-says-its-name-and-count.picture-and-weight | rule-differs | legal-repository-document.r.a-group-header-says-its-name-and-count | a group header showed the chevron, then the name at the row's medium weight, with no picture |

Seeds given to find_touched.py: the gap rows' book ids (with --gaps).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rules; nothing kept on it changes | n/a: a look on the screen changes no document |
| legal-repository-document.r.the-group-button-shows-it-is-on | part-6-vault/legal-repository-document/00-about.md | changes | seed and gap rows; added from the PM's answers | t.01, t.02 |
| legal-repository-document.r.a-group-header-says-its-name-and-count | part-6-vault/legal-repository-document/00-about.md | changes | seed and gap row; the PM's answer is added to the rule | t.03 |
| screen.repository-list.group | screens/part-6-vault.md | changes | added by reader: the button whose look changes | t.01 |
| screen.repository-list.collapse-all | screens/part-6-vault.md | changes | added by reader: the button whose picture changes | t.02 |
| screen.repository-list.group-header | screens/part-6-vault.md | changes | added by reader: the header whose picture and weight change | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Group button, its menu, the fold button, the group header and the held group header |
| fe:clavia/repository/repository.css | n/a | n/a | yes | added by reader: the toolbar's right side, the Group menu and the group header |
| fe:clavia/repository/repositoryView.ts | n/a | n/a | yes | added by reader: the pure choices the list makes, now also the fold marks and the header picture |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Group button showed only its word and a chevron, and while grouped only its word turned heavier; the Group menu drew a check box before Counterparty and Type. This PR adds a stack picture, a filled light background while grouped, and drops the check boxes: the current choice is marked by a light background and keeps its ×. | legal-repository-document.r.the-group-button-shows-it-is-on | fe:clavia/repository/RepositoryListScreen.tsx "<div key={k} className={`rp-gopt${on ? ' is-on' : ''}`}>" | no |
| t.02 | Collapse all drew two V marks pointing up and Expand all two pointing down. This PR draws two V marks pointing in to the middle for Collapse all and two pointing out for Expand all, with no background until the pointer is on it. | legal-repository-document.r.the-group-button-shows-it-is-on | fe:clavia/repository/RepositoryListScreen.tsx "<path d={foldMarks(open)} />" | no |
| t.03 | A group header drew the chevron, the name at medium weight, the count and ⋯. This PR adds a building (by Counterparty) or layers (by Type) after the chevron, and draws the name semibold; the rows under it keep their indent, so their document icon lines up with the header's picture. | legal-repository-document.r.a-group-header-says-its-name-and-count | fe:clavia/repository/RepositoryListScreen.tsx "<GroupKindIc by={state.group} />" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing kept changes shape; the change is a look on the screen | 0 |
| used-by | grep for rp-group, rp-fold, rp-gopt, rp-grp in app/src: RepositoryListScreen.tsx and repository.css only | 0 |
| history | a look writes nothing | 0 |
| timer | none | 0 |
| shared-code | the Group menu reuses the shared filter menu's option class; only the Repository's own rp-gopt rows change, the shared check box style is untouched | 0 |
| copy | the prototype's rpList (prototype/src/repository.js) is the screens source and is changed to match in this PR | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.r.the-group-button-shows-it-is-on | before this PR, nothing of the Group button's look; the PM answered to match the design | no picture, check boxes | missing-in-book |
| d.02 | t.02 | legal-repository-document.r.the-group-button-shows-it-is-on | before this PR, only an icon button; the PM answered inward and outward V marks | two up V marks | missing-in-book |
| d.03 | t.03 | legal-repository-document.r.a-group-header-says-its-name-and-count | before this PR, a chevron, name, count and ⋯; the PM answered a picture and a semibold name | no picture, medium name | missing-in-book |

## 7. Already true?
Answer: no
- t.01, t.02, t.03.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | none: all three looks are answered by the PM; only the look changes | no | t.01, t.02, t.03 |
