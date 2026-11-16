---
id: chg.2026-11-17.outlook-not-connected-snackbar
kind: change
title: Email with Outlook stays on without an Outlook connection, and a click offers Connect in a snackbar
status: open
---

# Email with Outlook stays on without an Outlook connection, and a click offers Connect in a snackbar

## 1. Why
Harshal Kotti, on the PM team, said on 2026-11-17 that Email with Outlook should stay clickable for a
person with no Outlook connection of their own, and a click should show a snackbar with Connect
(pm:request-2026-11-17-outlook-not-connected-snackbar.md), answering
q.legal-email-not-connected-offers-connect. dec.2026-11-17.outlook-not-connected-snackbar carries it
and replaces the "Disable + tooltip" half of dec.2026-11-16.connector-levels. The build reuses
slice.settings-connector-levels (Atlas LB-902).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-email.create.r.off-without-an-own-outlook-connection | changed | part-4-requests/legal-email/create.md | on, and a click shows the snackbar with Connect, instead of greyed with a tooltip; why: request |
| legal-email.create.t.connect-outlook-first | changed | part-4-requests/legal-email/create.md | the snackbar's words and Connect, instead of the greyed button's tooltip; why: request |
| screen.request-page.email-outlook | changed | screens/part-4-requests.md | on without an own Outlook, a click shows the snackbar; why: request |
| screen.request-document-artifact.email-outlook | changed | screens/part-4-requests.md | on without an own Outlook, a click shows the snackbar; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.outlook-not-connected-snackbar
why: Harshal Kotti said on 2026-11-17 that Email with Outlook stays clickable without an Outlook connection and a click offers Connect in a snackbar
decisions: [dec.2026-11-17.outlook-not-connected-snackbar]
added: []
changed: [legal-email.create.r.off-without-an-own-outlook-connection, legal-email.create.t.connect-outlook-first, screen.request-page.email-outlook, screen.request-document-artifact.email-outlook]
removed: []
```

The rows are written in the book as this change gives them.
