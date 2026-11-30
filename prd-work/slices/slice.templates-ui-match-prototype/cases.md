---
id: cases.templates-ui-match-prototype
kind: cases
slice: slice.templates-ui-match-prototype
change: chg.2026-12-01.templates-ui-match-prototype
status: draft
---

# Cases: slice.templates-ui-match-prototype

## 1. What changes
How the Templates screens look: the list, the template page (frame, header, side tabs, sheet, placeholders,
details, activity, versions, publish box), comments, share, suggestion marks, Use Template, the create page,
the describe cards, the upload and extract dialogs and Edit with Chat. No action, rule, link or stored field changes.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| none | n/a | n/a | look only; every action keeps its api call and its rules | n/a |

## 3. Ripple rows
None: no link is written, cleared or kept differently.

## 4. People part way through
None: no stored state changes shape. A page open before the release redraws on its next load.

## 5. History and privacy
None: no history row is written or removed by this change.

## 6. What the screen shows
| screen | normal | empty | error | deleted linked item |
|---|---|---|---|---|
| screen.templates-list | redrawn | redrawn (headings stay, one plain line) | unchanged words | n/a |
| screen.template-page | redrawn (card frame, header, tabs, Letter sheet) | unchanged words | same card with ‹ and × | same card with ‹ and × |
| screen.template-page.create-draft (Use Template) | redrawn (Letter sheet, brackets) | unchanged | "could not be read." from the book | same empty page as the template page |
