---
id: chg.2026-11-01.email-with-outlook-built
kind: change
title: Email with Outlook is built, and hands a draft to Outlook
status: done
---

# Email with Outlook is built, and hands a draft to Outlook

## 1. Why
The Clavia Email with Outlook hand-off (1 Nov 2026) put three automations live on orbit for the
app to call: `Legal Email | What Changed` for the "What changed, for them" panel, `Legal Email |
Create` on Open in Outlook, and `Legal Email | Reply To Version` on a reply's "Add as new version".
The app's dialog sent nothing until now. It now follows legal-email.create, and its five modal
controls are built. A legal admin is told by the Admin app role, on the screen and in the
automation, never by a member record (Harshal Kotti, 2026-11-01).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-email.create.t.open-in-outlook | changed | part-4-requests/legal-email/create.md | the control now does what its label says |
| screen.request-page.email-outlook | changed | screens/part-4-requests.md | built; assignee or legal admin only |
| screen.request-page.email-compose-review | changed | screens/part-4-requests.md | built |
| screen.request-page.email-review-back | changed | screens/part-4-requests.md | built |
| screen.request-page.email-review-open-in-outlook | changed | screens/part-4-requests.md | built |
| screen.request-page.email-cancel | changed | screens/part-4-requests.md | built |
| screen.request-page.email-backdrop | changed | screens/part-4-requests.md | built |

## 3. New and changed rows in full

```change
id: chg.2026-11-01.email-with-outlook-built
why: Email with Outlook now hands a draft to Outlook
decisions: []
added: []
changed: [legal-email.create.t.open-in-outlook, screen.request-page.email-outlook, screen.request-page.email-compose-review, screen.request-page.email-review-back, screen.request-page.email-review-open-in-outlook, screen.request-page.email-cancel, screen.request-page.email-backdrop]
removed: []
```

See the pages named above.
