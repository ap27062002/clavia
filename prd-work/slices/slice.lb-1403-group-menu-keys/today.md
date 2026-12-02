---
slice: slice.lb-1403-group-menu-keys
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1403-group-menu-keys
made_at: 2026-11-28T15:06:08Z
status: draft
slice_kind: bug
---

# Today: A group's menu on Repository cannot be moved through with the keys

The code was read on origin/main (7cf65fc85).

## 1. The ask
> A lawyer using only keys opens a group's menu but cannot move into it. Enter closes the menu, so Download ZIP never starts.

(Atlas LB-1403, from the automated QA run of 2026-11-28.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-keys-the-request-does-not-give.group-menu-keys | rule-differs | legal-repository-document.r.the-keys-the-request-does-not-give | the group's ⋯ menu never hears ↓; a pick leaves the focus on the page body |

Seeds: legal-repository-document.r.the-keys-the-request-does-not-give (the gap rows' book ids).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.r.the-keys-the-request-does-not-give | part-6-vault/legal-repository-document/00-about.md | reads | seed: menus use the standard keys, and focus goes back to the opener | t.01, t.03 |
| legal-repository-document.r.the-keyboard-way | part-6-vault/legal-repository-document/00-about.md | reads | the group header toggles with Enter or Space; its handler is not changed | t.02 |
| feat.repository-download-and-delete.scope.download-zip | part-6-vault | reads | the action's home feature | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | main | main | yes | GroupSection: the header row's keys and the ⋯ button's wrapper span |
| fe:clavia/chat/PopMenu.tsx | main | main | yes | the shared ⋯ menu: ↓ ↑ and Escape on the document; an item click closes it |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The wrapper span stops every key, so the menu's document listener never hears ↓ from the ⋯ button. | legal-repository-document.r.the-keys-the-request-does-not-give | fe:clavia/repository/RepositoryListScreen.tsx "onKeyDown={(e) => e.stopPropagation()}" | no |
| t.02 | The group header acts only on keys whose target is the header itself. | legal-repository-document.r.the-keyboard-way | fe:clavia/repository/RepositoryListScreen.tsx "if (e.target !== e.currentTarget) return" | yes |
| t.03 | A pick closes the menu and runs the item; the focused item goes away, so the focus falls to the page body. | legal-repository-document.r.the-keys-the-request-does-not-give | fe:clavia/chat/PopMenu.tsx "if (!it.stay) onClose()" | no |

## 5. Bug class
Code error: the book is right. The span's key stop is removed (the header already skips keys from inside it), and a pick made from inside the menu puts the focus back on the opener before the menu closes.
