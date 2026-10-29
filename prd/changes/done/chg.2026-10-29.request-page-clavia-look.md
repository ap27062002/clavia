---
id: chg.2026-10-29.request-page-clavia-look
kind: change
title: The request page takes the prototype's look, and three Deal Team and composer rows say what the code now does
status: open
---

# The request page takes the prototype's look, and three Deal Team and composer rows say what the code now does

## 1. Why

Two UI changes (the Deal Team pass, PR #48, and the request-page pass, PR #50) redrew the request
page in the prototype's markup. Most of what they changed is look only: icons, classes, layout. K24
fired on 25 quotes because the lines the book cited moved or were rewritten.

Most of those quotes needed only a new line and the same words. Three groups changed meaning, and
the rows now say so.

- **Add a stakeholder is one click.** The form (picker, title box, side choice, Add) became a
  searchable list. Picking a person adds them at once, and the title and side are copied from their
  own member row. Nothing on the screen asks for them any more. See f.deal-title-not-asked.
- **Remove sits behind a ⋯ on every Deal Team row.** On a deal-team member it removes them, as
  before. On the person who has the request it unassigns them, through the same write as the
  assignee menu. On the person who asked, or on a row kept with no id, it is shown and cannot be
  picked.
- **The composer's kind choice is a switch.** Reply to <first name> or Internal note, above a
  one-line box. The sentences that said who sees each kind are gone from the screen. The toast after
  posting still says it. The reply and the note stay apart, as feat.intake-work.scope.say requires.

**One control was taken back out.** PR #50 first added an @mention picker to the composer. That
puts a control on obj-lb-request-activity.lb-intake-post-activity.r.mentions, which is `unknown`
with q.obj-lb-request-activity-mentions still open. It was removed before merge, so the rule's text
stays true.

No decided rule changed, so no decision's `changes` list moves.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today | changed | part-4-requests/obj-lb-request/add-stakeholder.md | one-click searchable add, title and side copied from the member row; Remove behind a ⋯ on every row |
| screen.request-page.add-stakeholder | changed | screens/part-4-requests.md | a searchable list, one click to add |
| screen.request-page.remove-stakeholder | changed | screens/part-4-requests.md | Remove inside a ⋯: removes, unassigns, or shown and not pickable |
| screen.request-page.say-reply | changed | screens/part-4-requests.md | Reply to <first name>, on the switch |
| screen.request-page.say-note | changed | screens/part-4-requests.md | Internal note, on the switch |
| screen.request-page.say-box | changed | screens/part-4-requests.md | placeholders Write to <first name> and Add a comment |
| screen.request-page.say-send | changed | screens/part-4-requests.md | aria-label Send |
| screen.request-page.doc-version-badge | changed | screens/part-4-requests.md | opens the version list instead of doing nothing |
| screen.request-page.show-document | changed | screens/part-4-requests.md | aria-label Show document |
| screen.request-page.more | changed | screens/part-4-requests.md | aria-label More actions |
| screen.request-page.more-requester-view | changed | screens/part-4-requests.md | Open Requester View |
| screen.request-page.more-copy-link | changed | screens/part-4-requests.md | Copy Link |
| obj-lb-request-activity.lb-intake-post-activity.t.send-the-reply | changed | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | text shown is Send |
| obj-lb-request-activity.lb-intake-post-activity.t.never-shown-a-note | changed | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | the explainer sentence is gone; the switch label and the toast remain |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id.

```change
id: chg.2026-10-29.request-page-clavia-look
why: two UI passes redrew the request page in the prototype's markup; 25 quotes moved, and the Deal Team add and remove controls and the composer's kind choice changed shape
decisions: [dec.2026-10-27.pm-is-the-reference, dec.2026-10-28.prototype-is-the-target]
added: []
changed: [obj-lb-request.add-stakeholder.r.nowhere-to-write-it-today, screen.request-page.add-stakeholder, screen.request-page.remove-stakeholder, screen.request-page.say-reply, screen.request-page.say-note, screen.request-page.say-box, screen.request-page.say-send, screen.request-page.doc-version-badge, screen.request-page.show-document, screen.request-page.more, screen.request-page.more-requester-view, screen.request-page.more-copy-link, obj-lb-request-activity.lb-intake-post-activity.t.send-the-reply, obj-lb-request-activity.lb-intake-post-activity.t.never-shown-a-note]
removed: []
```
