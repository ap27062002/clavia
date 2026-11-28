---
slice: slice.repository-end-date-menu-keys
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1404
made_at: 2026-11-28T13:50:00Z
status: draft
slice_kind: bug
---

# Today: the End date filter menu cannot be moved through with keys

The code was read on origin/main, and checked on a local dev server pointed at QA, signed in as hk (the lawyer).

## 1. The ask
> Enter opens the End date menu, but six presses of the Down key leave focus on the chip. Tab moves on to Source.

(Atlas LB-1404, from the automated QA run of 2026-11-28, case qa.ui.repository-list.calendar-arrow-keys-move-days-enter-picks.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.the-keys-the-request-does-not-give.end-date-menu-arrows | rule-differs | legal-repository-document.r.the-keys-the-request-does-not-give | the menu takes no arrow keys from its chip |

Seeds: legal-repository-document.r.the-keys-the-request-does-not-give (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document.r.the-keys-the-request-does-not-give | part-6-vault/legal-repository-document/00-about.md | reads | seed: "the arrow keys move between items (days, in a calendar), Enter picks the focused one, Escape closes without a change, and focus goes back to the control that opened it" | t.01, t.02, t.03 |
| screen.repository-list.filter-end-date | screens/part-6-vault.md | reads | the End date chip that opens the menu | t.01 |
| screen.repository-list.filter-end-date-custom | screens/part-6-vault.md | reads | Custom range..., the row the keys could not reach | t.01 |
| screen.repository-end-date-calendar | screens/part-6-vault.md | reads | the days view, whose arrow keys already work once a day has the focus | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/Menus.tsx | main | main | yes | usePopover places a card and closes it on Escape; Popover draws a plain card with no keys; FilterPop and the other menus move with arrows only once the focus is inside |
| fe:clavia/repository/RepositoryListScreen.tsx | main | main | yes | EndDateMenu and the Group menu are drawn in Popover; RangeCalendar moves between days with arrows once a day has the focus |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | With the focus on a chip, the Down key does nothing: the card's arrow keys are on the card itself, so they fire only once the focus is inside, and nothing puts it there. | legal-repository-document.r.the-keys-the-request-does-not-give | fe:clavia/shared/Menus.tsx "onKeyDown={(e) => arrowKeys(e, '.mx-fpop-opt')}" | no |
| t.02 | Escape closes the card; when the focus was inside it, the focus falls to the page body. | legal-repository-document.r.the-keys-the-request-does-not-give | fe:clavia/shared/Menus.tsx "onClose('escape')" | no |
| t.03 | Custom range... swaps the list for the days, and the button that had the focus is gone, so no day has the focus. | legal-repository-document.r.the-keys-the-request-does-not-give | fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => setView('calendar')}" | no |

## 5. Bug class
Code error: the book is right. The fix is made once in the shared usePopover and Popover, so every chip menu on Repository and Intake gets it:
Down or Up on the button that opened a card goes to its first or last row; inside a Popover the arrows move between rows; Escape from inside gives the focus back to the button;
the days view puts the focus on a day when it opens, and Back puts it on Custom range... again.
