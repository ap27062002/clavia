---
id: chg.2026-11-03.lb-337-one-follower-list
kind: change
title: Update Field refuses followers, so a request keeps one list of the people who follow it (LB-337)
status: done
---

# Update Field refuses followers, so a request keeps one list of the people who follow it (LB-337)

## 1. Why
legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both (decided by the PM: followers
are the deal team, one list) left one way to write a second list: `Legal Intake | Update Field` still
had a `followers` case that replaced the stored list whole. Gap `seed:legal-request-legal-request-keeps-the`
named it. LB-337 (PR #291) took that case out in version 12 of the automation, so `field: followers`
now gets the refusal any unknown field gets, and the app's field type no longer offers it. This note
records what the code does now. It adds no new behaviour.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.legal-intake-update-field.r.followers-is-the-whole-list | changed | part-4-requests/legal-activity/legal-intake-update-field.md | status removed: the run no longer takes `followers`; kept for its history, pointing to legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both |
| legal-activity.legal-intake-update-field.x.follow-adds-tom | changed | part-4-requests/legal-activity/legal-intake-update-field.md | a caller that sends `followers` is refused and nothing is stored |
| legal-activity.legal-intake-update-field~legal-request.l.followers | removed | part-4-requests/legal-activity/legal-intake-update-field.md | the run no longer touches the followers link; the link is gone from `touches` and the field from `writes_fields`; kept in old_ids |
| legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other | changed | part-4-requests/legal-activity/legal-intake-update-field.md | the run knows twenty field names, not twenty-one: the nineteen its input description lists, and `contact`, which the description leaves out and the book had not counted (found by slice.legal-request-followers) |
| legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line | changed | part-4-requests/legal-activity/legal-intake-update-field.md | two of twenty fields write no line |
| q.legal-activity-update-field-silent-changes | changed | part-4-requests/legal-activity/legal-intake-update-field.md | eighteen of the twenty fields write a line |
| legal-request.f.followers | changed | part-4-requests/legal-request/00-about.md | still stored; Update Field refuses it, so nothing writes it |
| legal-request.f.pipe | changed | part-4-requests/legal-request/00-about.md | twenty fields; quotes the v12 field list |
| legal-request.f.main-document-id | changed | part-4-requests/legal-request/00-about.md | one of twenty fields |
| legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both | changed | part-4-requests/legal-request/00-about.md | the note under the rule says the last write path is gone (the rule's own words are unchanged) |
| kind.legal-activity-ev.field | changed | part-4-requests/kinds-legal-activity-ev.md | source quotes a v12 field line |

## 3. New and changed rows in full

```change
id: chg.2026-11-03.lb-337-one-follower-list
why: Update Field v12 refuses followers (LB-337, PR #291), so the deal team is the one list of the people on a request, as the PM decided
decisions: []
added: []
changed: [legal-activity.legal-intake-update-field.r.followers-is-the-whole-list, legal-activity.legal-intake-update-field.x.follow-adds-tom, legal-activity.legal-intake-update-field.r.changes-one-named-field-and-refuses-any-other, legal-activity.legal-intake-update-field.r.most-changes-write-their-own-activity-line, q.legal-activity-update-field-silent-changes, legal-request.f.followers, legal-request.f.pipe, legal-request.f.main-document-id, legal-request.r.a-follower-is-a-stakeholder-and-one-list-carries-both, kind.legal-activity-ev.field]
removed: [legal-activity.legal-intake-update-field~legal-request.l.followers]
```

The rows are on their pages. The removed rule keeps its id and its block with `status: removed`.
