---
id: chg.2026-11-14.lb-629-company-name
kind: change
title: The company name comes from the intake settings row, set per environment (LB-629)
status: done
---

# The company name comes from the intake settings row, set per environment (LB-629)

## 1. Why
Atlas LB-629, raised by QA: "The Lumen Legal on top left is present by default in the requester view. Pick the company name from the tenant it is hosted on and reflect that". The requester view drew "Lumen Legal" written into the screen, and Settings › General drew a workspace name and a company from a seed in the browser, so every environment showed the same made-up names. The intake settings row already holds the company (`company`), and `Legal Intake | DocuSign actions` already names our side by it. Harshal Kotti answered q.intake-requester-view-company-name in chat on 2026-11-14: that row is the one home of the name, each environment sets it once, and no screen edits it. The build is slice.lb-629-company-name. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-requester-view-names-the-company | added | part-4-requests/legal-request/00-about.md | the header names the stored company, or shows the quill alone; why: request |
| legal-request.x.the-requester-view-names-northwind | added | part-4-requests/legal-request/00-about.md | its example; why: request |
| q.intake-requester-view-company-name | added | part-4-requests/feature-intake-requester-view.md | the question, answered for the ticket; why: request |
| feat.intake-requester-view.scope.branding | changed | part-4-requests/feature-intake-requester-view.md | out to in: the header shows the stored company name, and nothing when none is stored; why: request |
| legal-intake-settings.f.company | changed | part-9-settings/legal-intake-settings/00-about.md | read by the requester view and the DocuSign actions run, set per environment, edited on no screen; why: request |
| feat.settings-intake.scope.workspace-and-members | changed | part-9-settings/feature-settings-intake.md | General shows no workspace name and no company; why: request |
| feat.settings-intake.scope.nine-unread-columns | changed | part-9-settings/feature-settings-intake.md | the company name is read since LB-629; why: request |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.lb-629-company-name
why: LB-629, the company name from the tenant's own stored row, not written into a screen
decisions: []
added: [q.intake-requester-view-company-name, legal-request.r.the-requester-view-names-the-company, legal-request.x.the-requester-view-names-northwind]
changed: [feat.intake-requester-view.scope.branding, legal-intake-settings.f.company, feat.settings-intake.scope.workspace-and-members, feat.settings-intake.scope.nine-unread-columns]
removed: []
```

The rows are written in full on their pages.
