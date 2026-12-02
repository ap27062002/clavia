---
slice: slice.repository-row-menu-keys
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1405
made_at: 2026-11-28T12:20:00Z
status: draft
slice_kind: bug
---

# Today: a Repository row's ⋯ menu cannot be moved through with keys

The code was read on origin/main (d9e2fd008), and checked on a local dev server pointed at QA, signed in as hk (the lawyer).

## 1. The ask
> Enter opens the row menu with four items. The Down key does not move into it. Escape closes it with focus kept.

(Atlas LB-1405, from the automated QA run of 2026-11-28, case qa.ui.repository-list.keyboard-row-menu-view-details.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-keys-the-request-does-not-give.row-menu-arrows | rule-differs | legal-repository-document.r.the-keys-the-request-does-not-give | the menu takes no arrow keys |

Seeds: legal-repository-document.r.the-keys-the-request-does-not-give (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.r.the-keys-the-request-does-not-give | part-6-vault/legal-repository-document/00-about.md | reads | seed: "the arrow keys move between items ... Enter picks the focused one, Escape closes without a change, and focus goes back to the control that opened it" | t.01, t.02 |
| screen.repository-list.row-more | screens/part-6-vault.md | reads | the ⋯ button that opens the menu | t.01 |
| feat.repository-list.scope.table | part-6-vault/feature-repository-list.md | reads | the gap row's home feature: the row menu with View details, Share, Download and Delete | n/a: the feature row is not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/PopMenu.tsx | main | main | yes | the shared menu: drawn in a portal at the end of the page, closes on Escape, has no arrow keys and never moves focus |
| fe:clavia/repository/RepositoryListScreen.tsx | main | main | yes | RowMore opens PopMenu from the row's ⋯; the Upload menu uses PopMenu too |
| fe:clavia/repository/repositoryRowMenu.ts | main | main | yes | the row menu's items: View details, Share, Download, Delete |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | PopMenu listens only for Escape; ArrowDown with the focus on ⋯ does nothing, and Tab leaves for the next row, so no item can be reached by keys. | legal-repository-document.r.the-keys-the-request-does-not-give | fe:clavia/chat/PopMenu.tsx "const esc = (e: KeyboardEvent) => e.key === 'Escape' && onClose()" | no |
| t.02 | Escape closes the menu; with the focus on ⋯ it stays there. | legal-repository-document.r.the-keys-the-request-does-not-give | fe:clavia/chat/PopMenu.tsx "document.addEventListener('keydown', esc)" | yes |

## 5. Bug class
Code error: the book is right. PopMenu is shared by 16 screens; none of them had arrow keys, so the fix is made once in PopMenu:
↓/↑ from the opener or inside the menu move between the items that can be picked (wrapping round, skipping turned-off ones),
Enter presses the focused button, and Escape from inside the menu gives the focus back to the opener.
