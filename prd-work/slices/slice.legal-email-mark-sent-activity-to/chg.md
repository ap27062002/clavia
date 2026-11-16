---
id: chg.2026-11-16.legal-email-mark-sent-activity-to
kind: change
title: The Activity tab's emailed line says who it went to
slice: slice.legal-email-mark-sent-activity-to
status: open
---

# The Activity tab's emailed line says who it went to

## 1. Why
LB-630 (QA): after an Email with Outlook draft is sent, the Activity tab read only "emailed".
Legal Email | Check stores "emailed v1 of Mutual NDA to Apoorva Ankit" (t.01), but the line tidier
read " of Mutual NDA to Apoorva Ankit" as the document's title and dropped it (t.02). The book is
right; this is a code bug. `fe:clavia/intake/activityLine.ts` now keeps " to <names>" as `after`,
drawn after the version chip: "emailed [Outlook] v1 Mutual NDA to Apoorva Ankit". No automation
change, no book text change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed | changed | part-4-requests/legal-email/mark-sent.md | target text kept; the Activity tab must draw the recipient the line names; why: rule-differs:legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed.activity-drops-recipient, d.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.legal-email-mark-sent-activity-to
why: LB-630, the Activity tab's emailed line dropped the recipient; the book was already right, the code was wrong
decisions: []
added: []
changed: [legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed]
removed: []
```

### part-4-requests/legal-email/mark-sent.md, 2. Rules

#### legal-email.mark-sent.r.the-sent-item-is-what-writes-emailed · Nothing but Outlook's own Sent Items notification may write "Emailed"
**When** the sentitems webhook reports a new message whose `ClaviaEmailId` extended property matches a known `legal-email` row, **the system shall** move that row to `sent`, **shall** write one activity line per attachment naming the document, its version and the recipient, and **shall never** write such a line from the draft-creation step itself.
