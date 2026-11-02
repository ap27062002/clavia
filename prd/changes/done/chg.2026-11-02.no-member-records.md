---
id: chg.2026-11-02.no-member-records
kind: change
title: Member records are no longer read anywhere; people are platform users
status: done
---

# Member records are no longer read anywhere; people are platform users

## 1. Why
Harshal Kotti asked on 2026-11-02 (`prd-work/pm/request-2026-11-02-no-member-records.md`) to take every remaining use of `OBJ_lb_member` out of the automations and the app, and to use the app's platform users. Stored member keys are migrated to platform user ids; "is legal" is the app Legal role. The book had already decided this for intake (dec.2026-10-31.intake-people-are-platform-users). `Refresh Summary` breaking it was a **code error**. Contracts, reviews, routing rules and playbooks are the decision's new scope.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| dec.2026-11-02.no-member-records | added | decisions/dec.2026-11-02.no-member-records.md | no member records anywhere; stored keys migrated; legal is the app Legal role |
| legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked | changed | part-4-requests/legal-activity/legal-intake-add-note.md | rewritten: was legal (admin or lawyer) on any request and a requester on their own, by member row; now any signed-in user may post, only a caller not signed in or a request that cannot be read is refused (Add Note v5, dec.2026-10-31.intake-people-are-platform-users) |
| legal-document.download.r.the-copy-holds-only-threads-the-person-may-read | changed | part-4-requests/legal-document/download.md | rewritten: legal was a member whose role is admin or lawyer; now a caller holding an app Legal role, and the assignee or delegate also gets every thread |
| obj-lb-contract-review-clause.r.who-may-redline | changed | part-7-contracts/obj-lb-contract-review-clause/00-about.md | rewritten: was unknown, with every review write needing a member row; now today: only a signed-in Legal role holder may start, decide or complete a review, on the server and the screen (question still open) |
| obj-lb-contract-review-clause.f.decided-by | changed | part-7-contracts/obj-lb-contract-review-clause/00-about.md | holds a platform user id, not a member key |
| obj-lb-contract-review-clause.l.decided-by | changed | part-7-contracts/obj-lb-contract-review-clause/00-about.md | points at a platform user; the stored field still declares a key into OBJ_lb_member |
| obj-lb-document-version.f.by | changed | part-7-contracts/obj-lb-document-version/00-about.md | holds a platform user id, not a member key |
| obj-lb-document-version.l.by | changed | part-7-contracts/obj-lb-document-version/00-about.md | points at a platform user; the stored field still declares a key into OBJ_lb_member |
| legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name | changed | part-4-requests/legal-comment/sync-comment.md | a Word author is matched against the app's platform users, not member records; source re-pointed to Word Comments v23 |
| legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side | changed | part-4-requests/legal-activity/legal-intake-change-deal-team.md | today no title or side is sent (side defaults to business): the member row the title was copied from is no longer read; f.2026-11-02-deal-team-title-has-no-source |
| obj-lb-request.r.who-may | changed | part-4-requests/obj-lb-request/00-about.md | removed rule: source re-pointed; the retired resolver now refuses only a caller who is not signed in |
| obj-lb-request.c.may-touch | changed | part-4-requests/obj-lb-request/00-about.md | the retired resolver no longer tests member rows; Add Note lost LB-84's gate in v5 |
| obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own | changed | part-4-requests/obj-lb-request/add-stakeholder.md | removed rule: source re-pointed to the resolver's mayAct |
| obj-lb-request.assign.r.only-the-legal-side-may-be-picked | changed | part-4-requests/obj-lb-request/assign.md | side now comes from the app Legal role, not the member row; source re-pointed |
| obj-lb-request.delete.r.only-an-admin-deletes | changed | part-4-requests/obj-lb-request/delete.md | the resolver reports only legal or requester, from the app Legal role; source re-pointed |
| obj-lb-request.lb-intake-create-request~obj-lb-request.l.submitter | changed | part-4-requests/obj-lb-request/lb-intake-create-request.md | no member row is read for the submitter |
| obj-lb-request.history.routed | changed | part-4-requests/obj-lb-request/00-about.md | source re-pointed: the owner's name comes from the platform user read (labelOf) |
| obj-lb-request-activity.f.rule-text | changed | part-4-requests/obj-lb-request-activity/00-about.md | the owner's name in the sentence comes from the platform user, or 'user <id>' |
| obj-lb-request-activity.f.first-pass | changed | part-4-requests/obj-lb-request-activity/00-about.md | source re-pointed to review.complete's legal_activity write |
| obj-lb-request-activity.r.key-is-built-three-ways | changed | part-4-requests/obj-lb-request-activity/00-about.md | removed rule: source re-pointed to review.start's legal_activity write |
| obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one | changed | part-4-requests/obj-lb-request-activity/lb-intake-post-activity.md | removed rule: source re-pointed to review.start's legal_activity write |
| obj-lb-contract-review-clause.history.redline-line | changed | part-7-contracts/obj-lb-contract-review-clause/00-about.md | source re-pointed to decide_clause's legal_activity write |
| legal-intake-settings.legal-intake-create-request.r.a-draft-must-be-ready | changed | part-9-settings/legal-intake-settings/legal-intake-create-request.md | source re-pointed: Create Request v7 stores what is still missing at submit instead of an empty list |
| legal-request.f.missing | changed | part-4-requests/legal-request/00-about.md | submitting stores the list again instead of emptying it |

## 3. New and changed rows in full

```change
id: chg.2026-11-02.no-member-records
why: the PM asked for every use of member records to go, people being the app's platform users
decisions: [dec.2026-11-02.no-member-records]
added: [dec.2026-11-02.no-member-records]
changed: [legal-activity.legal-intake-add-note.r.legal-or-the-person-who-asked, legal-document.download.r.the-copy-holds-only-threads-the-person-may-read, obj-lb-contract-review-clause.r.who-may-redline, obj-lb-contract-review-clause.f.decided-by, obj-lb-contract-review-clause.l.decided-by, obj-lb-document-version.f.by, obj-lb-document-version.l.by, legal-comment.sync-comment.r.a-word-author-may-also-match-by-exact-unique-name, legal-activity.legal-intake-change-deal-team.r.records-the-person-their-title-and-side, obj-lb-request.r.who-may, obj-lb-request.c.may-touch, obj-lb-request.add-stakeholder.r.a-stakeholder-takes-part-and-does-not-own, obj-lb-request.assign.r.only-the-legal-side-may-be-picked, obj-lb-request.delete.r.only-an-admin-deletes, obj-lb-request.lb-intake-create-request~obj-lb-request.l.submitter, obj-lb-request.history.routed, obj-lb-request-activity.f.rule-text, obj-lb-request-activity.f.first-pass, obj-lb-request-activity.r.key-is-built-three-ways, obj-lb-request-activity.lb-intake-post-activity.r.seq-is-max-plus-one, obj-lb-contract-review-clause.history.redline-line, legal-intake-settings.legal-intake-create-request.r.a-draft-must-be-ready, legal-request.f.missing]
removed: []
```

The rows are on their pages.
