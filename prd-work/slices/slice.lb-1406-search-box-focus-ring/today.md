---
slice: slice.lb-1406-search-box-focus-ring
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1406-search-box-focus-ring
made_at: 2026-11-28T15:11:00Z
status: draft
slice_kind: bug
---

# Today: The Repository search box shows no focus mark

The code was read on origin/main (5457933a3).

## 1. The ask
> A lawyer using only keys on Repository cannot see when the search box has focus.

(Atlas LB-1406, from the automated QA run of 2026-11-28.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-keyboard-way.search-box-focus-ring | rule-differs | legal-repository-document.r.the-keyboard-way | the search box draws no mark when it has the focus |

Seeds: legal-repository-document.r.the-keyboard-way (the gap rows' book ids).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.r.the-keyboard-way | part-6-vault/legal-repository-document/00-about.md | reads | seed: the list works from the keyboard | t.01, t.02 |
| feat.repository-list.scope.same-as-intake | part-6-vault | reads | the list's home feature; the search box is shared with Intake | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/clavia.css | main | main | yes | the list search box: .pb-find, .pb-list-find and its focus-within rule |
| fe:clavia/repository/RepositoryListScreen.tsx | main | main | yes | the Repository bar: Group, then the search box (.pb-find.pb-list-find) |
| fe:clavia/shared/ListPage.tsx | main | main | yes | Intake's bar uses the same search box classes |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The search box's focus-within border is overridden back to --line, so focus shows no change. | legal-repository-document.r.the-keyboard-way | fe:clavia/clavia.css ".pb-card .pb-bar-list .pb-find.pb-list-find, .pb-card .pb-bar-list .pb-find.pb-list-find.is-open { order: 2; margin: 0 0 0 auto; width: 280px; height: 36px; border-color: var(--line); background: var(--surface); }" | no |
| t.02 | The input inside draws no outline of its own. | legal-repository-document.r.the-keyboard-way | fe:clavia/clavia.css "flex: 1; min-width: 0; border: 0; outline: 0; background: none;" | no |

## 5. Bug class
Code error: the book is right. CSS only: the focus-within rule is made as specific as the rule that overrode it, and it draws the same focus ring the bar's chips show (outline auto, the app's outline colour) with the stronger border. Intake's search box shares the classes and gains the same ring. Show progress on the upload card (also named on LB-1406) is fixed by open PR #907 (LB-1400).
