---
slice: slice.lb-901-a-press-in-the-preview-closes-the-menu
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-lb901
made_at: 2026-11-16T00:00:00Z
status: draft
slice_kind: bug
---

# Today: the document menu stays open on a press in the Word preview

The code was read on origin/main (app/src/clavia/intake/RequestPage.tsx, app/src/clavia/shared/Menus.tsx,
app/src/clavia/chat/PopMenu.tsx, app/src/clavia/shared/docxView/DocxView.tsx). No automation is involved.

## 1. The ask
> The dropdown closes, same as clicking any other outside element.

(Atlas LB-901, QA: open the document-name menu above the preview, e.g. "Mutual NDA ▾", then press inside the document text; the menu stays open, while a press on the details side closes it.)

| gap id | kind | book id | code does |
|---|---|---|---|
| sibling-differs:screen.request-page.doc-switcher.press-in-preview | sibling-differs | screen.request-page.doc-switcher | the menu closes on a press read on the page, which never hears a press inside the preview's iframe |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-page.doc-switcher | screens/part-4-requests.md | changes | "opens the document list menu"; silent on how it closes | t.01, t.02 |
| screen.request-page.version-switcher | screens/part-4-requests.md | changes | "opens the version list menu"; the same list shell, the same gap | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | the doc and version buttons open `ListFrom` with `setMenu({ anchor, kind: 'doc' \| 'ver' })` |
| fe:clavia/shared/Menus.tsx | n/a | n/a | yes | `usePopover` closes on a capture `mousedown` on the page outside the menu and its anchor, and on Escape |
| fe:clavia/chat/PopMenu.tsx | n/a | n/a | yes | the ⋯ menus close on a capture `pointerdown` on the document, with the same gap |
| fe:clavia/shared/docxView/DocxView.tsx | n/a | n/a | yes | the preview is an `<iframe srcDoc>` with `sandbox="allow-popups allow-popups-to-escape-sandbox"`: no scripts, an opaque origin |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The list menus close only on a mouse press the page itself hears, outside the menu and its button. | screen.request-page.doc-switcher | fe:clavia/shared/Menus.tsx "addEventListener('mousedown', out, true)" | silent |
| t.02 | A press inside the preview lands in the iframe's own document, which runs no script, so the page never hears it and the menu stays open. | screen.request-page.doc-switcher | fe:clavia/shared/docxView/DocxView.tsx "sandbox=\"allow-popups allow-popups-to-escape-sandbox\"" | silent |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep `usePopover(` and `<PopMenu` across app/src | every ListFrom, WaysMenu and PopMenu shares the two closers |
| shared-code | grep `addEventListener('mousedown'` and `'pointerdown'` across app/src | 7 other closers with the same gap (CompareDialog, RequestForm, LiveDocEditor, ShareChat, RepositoryShareDialog, playbookRowDialogs, tabGaps); most sit in dialogs over the preview; left as a follow-up |
| history | n/a: closing a menu writes nothing | 0 |

### Found
(none)

## 6. Book and code disagree
The book is silent on how the menus close. Two-way door, taken from QA's expected result: a press
anywhere outside, the preview included, closes the menu, as a press elsewhere already does.

## 7. Already true?
Answer: no. t.02 is the bug QA saw.

## 8. Open points for decide-cases
(none: a screen behaviour only; no stored data, no message, no access change.)
