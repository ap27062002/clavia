---
id: chg.2026-11-01.teams-roles-visibility
kind: change
title: Teams × Roles decide what each person sees of requests, messages and comments
status: done
---

# Teams × Roles decide what each person sees of requests, messages and comments

## 1. Why

The PM gave the access model whole on 2026-11-01
(`prd-work/pm/request-2026-11-01-teams-roles-visibility.md`): two teams (Legal, Non-Legal) crossed
with three roles (Admin, Senior, Junior), a reporting line from each junior to one named senior
(answered explicitly, build deferred — "but will come later in the flow"), request visibility by
role, the team overlays, the comment and message layer, and the mention boundary at the deal team.
It extends the 2026-10-31 who-may-read answer (`pm:answers.md:110`) in two named directions — Admin
sees all, Senior adds reportees — and reverses none of it. The matrix is stated once, on
dec.2026-11-01.teams-and-roles-decide-visibility; every per-thing rule points at it. Nothing here
maps the roles onto the platform's stored roles or the spec's §14.4 teams — that stays the
developers'. Senior Legal's comment visibility is inferred, not stated, and the inference is marked
on its row.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.roles-widen-who-may-read | added | part-4-requests/legal-request/00-about.md | the role layer: Admin all, Senior adds reportees, Junior own only, all three may raise |
| legal-request.r.a-junior-reports-to-one-named-senior | added | part-4-requests/legal-request/00-about.md | the reporting line, build deferred |
| legal-request.x.a-senior-sees-a-reportees-request | added | part-4-requests/legal-request/00-about.md | example of the role layer |
| q.legal-request-role-visibility | added | part-4-requests/legal-request/00-about.md | answered: the matrix |
| q.legal-request-reporting-line | added | part-4-requests/legal-request/00-about.md | answered: one named senior, later in the flow |
| legal-request.r.who-may-read-a-request | changed | part-4-requests/legal-request/00-about.md | second source and the two widenings named; the 2026-10-31 answer stands beneath |
| legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags | added | part-4-requests/legal-comment/00-about.md | per-role comment visibility, Senior Legal inference marked |
| legal-comment.x.a-junior-non-legal-reads-only-their-own | added | part-4-requests/legal-comment/00-about.md | example |
| q.legal-comment-role-visibility | added | part-4-requests/legal-comment/00-about.md | answered |
| legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | added | part-4-requests/legal-activity/00-about.md | the requester view's messages column by role |
| legal-activity.x.a-senior-non-legal-reads-the-messages-they-are-tagged-in | added | part-4-requests/legal-activity/00-about.md | example |
| q.legal-activity-messages-column-by-role | added | part-4-requests/legal-activity/00-about.md | answered |
| q.legal-activity-mention-outside-the-deal-team | added | part-4-requests/legal-activity/00-about.md | answered |
| legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them | added | part-4-requests/legal-activity/legal-intake-add-note.md | the mention boundary: deal team, refusal for Non-Legal, alert-and-add for Legal |
| legal-activity.legal-intake-add-note.x.a-tag-outside-the-deal-team | added | part-4-requests/legal-activity/legal-intake-add-note.md | example |
| q.legal-document-download-assignee-reads-all | changed | part-4-requests/legal-document/download.md | answered no by the model; the shipped carve-out is a findings row |
| legal-document.download.r.the-copy-holds-only-threads-the-person-may-read | changed | part-4-requests/legal-document/download.md | prose notes the settled target; the rule stays today |

## 3. New and changed rows in full

The rows are written in full on their pages; this note lists them by id.

```change
id: chg.2026-11-01.teams-roles-visibility
why: the PM gave the Teams × Roles access model whole on 2026-11-01 — requests, messages, comments and mentions
decisions: [dec.2026-11-01.teams-and-roles-decide-visibility]
added: [legal-request.r.roles-widen-who-may-read, legal-request.r.a-junior-reports-to-one-named-senior, legal-request.x.a-senior-sees-a-reportees-request, legal-request.x.the-reporting-line-is-one-named-senior, q.legal-request-role-visibility, q.legal-request-reporting-line, legal-comment.r.legal-reads-every-comment-and-non-legal-reads-their-tags, legal-comment.x.a-junior-non-legal-reads-only-their-own, q.legal-comment-role-visibility, legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags, legal-activity.x.a-senior-non-legal-reads-the-messages-they-are-tagged-in, q.legal-activity-messages-column-by-role, q.legal-activity-mention-outside-the-deal-team, legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them, legal-activity.legal-intake-add-note.x.a-tag-outside-the-deal-team]
changed: [legal-request.r.who-may-read-a-request, q.legal-document-download-assignee-reads-all, legal-document.download.r.the-copy-holds-only-threads-the-person-may-read]
removed: []
```
