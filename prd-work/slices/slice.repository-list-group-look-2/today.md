---
slice: slice.repository-list-group-look-2
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-group-look-2
made_at: 2026-11-15T15:20:00Z
status: draft
slice_kind: bug
book_change: chg.2026-11-15.repository-group-look-2
skill_version: git:629e0ae1 files:a44bee62
---

# Today: the Group button's picture and the Collapse all hover text, sent back by QA

Read on origin/main 73fe53cc, after #664: the Group button drew a pile of three sheets, and Collapse all / Expand all named itself only with a title attribute.

## 1. The ask
> LB-851 (QA, after #664): "Wrong icon, please make it similar to design".
> LB-852 (QA, after #664): "Icon part is sorted but on hover it takes time to show expand / collapse all, and hover text UI is not same as design".

(Atlas, children of LB-843 "Repository QA | Identified Issues / Enhancements". Hitansh Chandra is QA and the PM for these looks. The design is the claude.ai artifact "PRD - Repository" linked on LB-851: its Group button draws two rounded boxes, one over the other.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.group-picture-two-boxes | rule-differs | legal-repository-document.r.the-group-button-shows-it-is-on | the Group button drew a pile of three sheets, the type group header's layers |
| rule-differs:legal-repository-document.r.the-group-button-shows-it-is-on.fold-tooltip | rule-differs | legal-repository-document.r.the-group-button-shows-it-is-on | Collapse all / Expand all named itself only with a title attribute, the browser's slow plain label |

Seeds given to find_touched.py: the gap rows' book ids (with --gaps).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rule; nothing kept on it changes | n/a: a look on the screen changes no document |
| legal-repository-document.r.the-group-button-shows-it-is-on | part-6-vault/legal-repository-document/00-about.md | changes | seed and gap rows; sharpened from the PM's QA words | t.01, t.02 |
| screen.repository-list.group | screens/part-6-vault.md | changes | added by reader: the button whose picture changes | t.01 |
| screen.repository-list.collapse-all | screens/part-6-vault.md | changes | added by reader: the button whose hover text changes | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Group button and the fold button |
| fe:clavia/repository/marks.tsx | n/a | n/a | yes | added by reader: the Repository's small marks; now also the Group picture and the fold button |
| fe:clavia/shared/Tip.tsx | n/a | n/a | yes | added by reader: the app's own tooltip, the dark bubble after 240 ms, used by the details page's icon buttons |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Group button drew a diamond over two V lines, a pile of three sheets, the same picture a type group's header shows; the design draws two rounded boxes one over the other. This PR draws the two boxes. | legal-repository-document.r.the-group-button-shows-it-is-on | fe:clavia/repository/RepositoryListScreen.tsx "<GroupButtonIcon />" | no |
| t.02 | The fold button named itself with title={anyShut ? 'Expand all' : 'Collapse all'}, the browser's own label, which shows after about a second in the system's grey style. This PR wraps it in Tip, the app's tooltip, shown after 240 ms in the dark bubble the other icon buttons use, and drops the title. | legal-repository-document.r.the-group-button-shows-it-is-on | fe:clavia/repository/marks.tsx "<Tip label={say}>" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing kept changes shape; the change is a look on the screen | 0 |
| used-by | grep for StackIc, FoldIc, rp-fold, rp-group-ic in app/src: RepositoryListScreen.tsx and repository.css only | 0 |
| history | a look writes nothing | 0 |
| timer | none | 0 |
| shared-code | Tip is shared; it is used as is, not changed | 0 |
| copy | the prototype's rpList (prototype/src/repository.js) draws the same three-sheet pile on the Group button and is changed to match in this PR; its fold button already uses data-tip, the prototype's own dark tooltip | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.r.the-group-button-shows-it-is-on | before this PR, "a small stack picture", which a three-sheet pile also fits; the design draws two boxes | a three-sheet pile | missing-in-book |
| d.02 | t.02 | legal-repository-document.r.the-group-button-shows-it-is-on | before this PR, nothing of the hover text | a browser title | missing-in-book |

## 7. Already true?
Answer: no
- t.01, t.02.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | none: both are answered by the PM's QA words; only the look changes | no | t.01, t.02 |
