---
slice: slice.repository-look-matches-prototype
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-look
made_at: 2026-11-15T15:05:00Z
status: draft
slice_kind: bug
book_change: chg.2026-11-15.repository-look-matches-prototype
---

# Today: the Repository's Upload menu, Group menu, switcher and divider look as the prototype

Read on origin/main 73fe53cc: the Repository list and details page drew some controls their own
way instead of the prototype's screens source, Clavia (prototype/src/repository.js).

## 1. The ask
Match the Repository's screen looks to the prototype, item by item:

1. Upload button icon: an upload-arrow glyph, where the prototype's own `mxCta('Upload', ...)`
   draws the "+" the other list pages' New button uses.
2. Upload menu: the connected drives sat under a plain rule line, with no heading and no brand
   logo, where the book already names a heading: `screen.repository-upload-menu.sharepoint` and
   `screen.repository-upload-menu.google-drive` are, by the screens inventory,
   "the Upload menu, under the label Add from" (prd/screens/part-6-vault.md), and
   `legal-repository-import.add-from-connection.t.sharepoint` / `.t.google-drive` give the same
   words (prd/part-6-vault/legal-repository-import/add-from-connection.md, section 7).
3. Group menu: opened left-aligned under the Group button; the prototype opens it right-aligned
   (`rpPop(groupBtn, pop, { align: 'right' })`).
4. Counterparty group header: the building picture was a 16-grid, hand-drawn icon; the prototype
   draws its own `RP_BUILDING` on a 24-grid.
5. Details page switcher: each row showed the document's name only; the prototype's row
   (`rpTile(d.ext)`) shows the file tile (pdf/doc) before the name.
6. The divider between the two panes: always drew a visible line; the prototype's `.rqp-split`
   (prototype/src/modules.css) is transparent until hover, focus or drag, with a 2px `#CFC9BF`
   line only then.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-import.add-from-connection.t.sharepoint.add-from-head | rule-differs | legal-repository-import.add-from-connection.t.sharepoint | the Upload menu put the connected drives under a plain rule separator, with no "Add from" heading and no brand logo, where the book's screen text and screens inventory both name the heading |

Items 1 and 3-6 are screen looks only: no book rule or screen text row pins the exact glyph,
alignment, icon drawing, row order or divider visibility, so the book and the code do not
disagree on any of them (CLAUDE.md "The prototype keeps changing... what it never says on its
own: how anything behaves"). They are matched to the prototype as a screens source and carry no
gap row; see "Already true?" below.

Seeds given to find_touched.py: legal-repository-import.add-from-connection.t.sharepoint,
legal-repository-import.add-from-connection.t.google-drive.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-import | part-6-vault/legal-repository-import/00-about.md | reads | the thing of the seed screen-text rows; nothing stored changes | n/a: a look on the screen changes no import |
| legal-repository-import.add-from-connection | part-6-vault/legal-repository-import/add-from-connection.md | reads | the home action of the seed rows (feature: feat.repository-add.scope.add-from-drive); not built yet (ours: no-code-yet), so no behaviour changes | n/a |
| legal-repository-import.add-from-connection.t.sharepoint | part-6-vault/legal-repository-import/add-from-connection.md | reads | seed; the screen text row this fix matches | t.01 |
| legal-repository-import.add-from-connection.t.google-drive | part-6-vault/legal-repository-import/add-from-connection.md | reads | seed; the same heading, for the other drive | t.01 |
| screen.repository-upload-menu.sharepoint | screens/part-6-vault.md | reads | the screens inventory's own words for the same control: "under the label Add from" | t.01 |
| screen.repository-upload-menu.google-drive | screens/part-6-vault.md | reads | the screens inventory's own words for the same control: "under the label Add from" | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | 5d6cf994 | e9441b77 (this slice's own commit) | yes | the Upload button, its menu's drives list, the Group popover and the counterparty group picture |
| fe:clavia/chat/PopMenu.tsx | 5d6cf994 | e9441b77 | yes | the menu entry types a `MenuEntry` can take; had no plain-label heading row |
| fe:clavia/repository/RepositoryDocumentPage.tsx | 5d6cf994 | e9441b77 | yes | the details page's switcher row |
| fe:clavia/repository/repository.css | 5d6cf994 | e9441b77 | yes | the pane divider's rule |
| proto:src/repository.js | n/a | n/a | yes | the screens source for all six items |
| proto:src/modules.css | n/a | n/a | yes | the screens source for the divider (`.rqp-split`) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Upload menu listed a connected drive under a plain `{ rule: true }` separator, with the label "SharePoint" or "Google Drive" alone, disabled, and no heading or logo. | legal-repository-import.add-from-connection.t.sharepoint | fe:clavia/repository/RepositoryListScreen.tsx "items.push({ rule: true })" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored changes shape; every item is a look on the screen | 0 |
| used-by | grep for `MenuEntry` and `'head' in it` in app/src: PopMenu.tsx is the one place menu entries are drawn; `grep -rln "PopMenu\|MenuEntry" app/src` | 14 other callers, listed in the PR's regression check |
| history | a look writes nothing | 0 |
| timer | none | 0 |
| shared-code | PopMenu.tsx's `MenuEntry` union is shared by every menu in the app (chat, playbooks, requests, repository); the new `{ head: string }` branch is additive, so every existing caller's own entries (`label`/`rule`) draw exactly as before | 0 breaking |
| copy | the prototype is the screens source for all six items; it changes with them, not after | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-import.add-from-connection.t.sharepoint | "SharePoint, under Add from" (and the screens inventory's own words, "under the label Add from") | the drive sat under a plain rule, no heading, no logo | rule-differs |

## 7. Already true?
Answer: no, for t.01 (the heading and logos were missing). Items 1 and 3-6 (the Upload icon, the
Group menu's side, the building drawing, the switcher's tile and the divider's visibility) are
not measured against any book rule or screen text row — the book is silent on their exact look —
so there is nothing for "already true" to answer for them; they are prototype-screen matches, not
book claims.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
