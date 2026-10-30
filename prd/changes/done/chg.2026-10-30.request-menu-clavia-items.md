---
id: chg.2026-10-30.request-menu-clavia-items
kind: change
title: The request menu takes the PM's items, Mark as Completed and Share among them
status: open
---

# The request menu takes the PM's items, Mark as Completed and Share among them

## 1. Why

LB-175 asked the request page's top-bar ⋯ menu, and the Requester view it opens, to match the
prototype. The Requester view already matched it. The menu did not. The PM's request names its
items: Mark as Completed, Open Requester View, Share, Copy Link and Delete Request. The menu had
three of them.

- **Mark as Completed is built.** It is first, while the request is open, and it is the status
  control's own move to Done.
- **Share is built.** It copies the link and says anyone in legal can open it. It grants nothing.
- **Run the Routing Rules Again stays,** after the PM's items. The prototype has no re-route, and
  this is the only way to route a request again.
- **The prototype's Message <first name> is not built.** It writes to the requester in their own
  channel, a send to a real person that the book has not decided.

No decided rule changed, so no decision's `changes` list moves.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.more-share | added | screens/part-4-requests.md | Share copies the link |
| screen.request-page.more-mark-completed | changed | screens/part-4-requests.md | built, first in the menu |
| screen.request-page.more-reroute | changed | screens/part-4-requests.md | the menu's items today |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id.

```change
id: chg.2026-10-30.request-menu-clavia-items
why: LB-175 matched the request menu to the PM's list of items, which is the prototype's
decisions: [dec.2026-10-28.prototype-is-the-target]
added: [screen.request-page.more-share]
changed: [screen.request-page.more-mark-completed, screen.request-page.more-reroute]
removed: []
```
