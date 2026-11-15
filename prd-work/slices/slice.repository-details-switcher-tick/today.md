---
slice: slice.repository-details-switcher-tick
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-switcher-tick
made_at: 2026-11-15T13:10:14Z
status: draft
slice_kind: bug
book_change: chg.2026-11-15.repository-switcher-tick
---

# Today: the switcher ticks the open document

Read on origin/main 9b17bdb4: the switcher listed the open document with no visible mark on its row.

## 1. The ask
> LB-858: List content: live lists the document that is already open. The design lists only the other documents.

(Atlas, a child of LB-843 "Repository QA | Identified Issues / Enhancements". The chevron and the load points were fixed by PR #653. Hitansh Chandra answered: keep the open document, with a tick at the end of its row.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.what-the-switcher-lists.open-document-tick | rule-differs | legal-repository-document.r.what-the-switcher-lists | the switcher listed the open document with no visible mark on its row |

Seeds given to find_touched.py: legal-repository-document.r.what-the-switcher-lists (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rule; nothing stored on it changes | n/a: a look on the screen changes no document |
| legal-repository-document.r.what-the-switcher-lists | part-6-vault/legal-repository-document/00-about.md | changes | seed and gap row; the PM's answer keeps the open document, ticked | t.01 |
| screen.repository-details.switcher-item | screens/part-6-vault.md | changes | added by reader: the switcher's row, whose text now names the tick | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | added by reader: DocumentSwitcher draws each row, the open one with is-on and no visible mark |
| fe:clavia/repository/repository.css | n/a | n/a | yes | added by reader: the switcher row's layout, a name over its sub line |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The switcher listed every added document, the open one with the is-on class but nothing drawn for it; this PR ends the open row with a tick, the app's own TICK. | legal-repository-document.r.what-the-switcher-lists | fe:clavia/repository/RepositoryDocumentPage.tsx "just a tick mark at the end of selected document would suffice" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored changes shape; the change is a look on the screen | 0 |
| used-by | grep for rp-switcher in app/src: RepositoryDocumentPage.tsx and repository.css only | 0 |
| history | a look writes nothing | 0 |
| timer | none | 0 |
| shared-code | TICK from shared/Menus.tsx is read, not changed | 0 |
| copy | the prototype's rpSwitcher (prototype/src/repository.js) already draws mx-tpk-tick on the open row | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.r.what-the-switcher-lists | before this PR, nothing of the open document; the PM answer keeps it, ticked | no visible mark | missing-in-book |

## 7. Already true?
Answer: no
- t.01.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
