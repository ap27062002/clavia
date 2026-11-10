---
id: bugs.legal-activity-messages-column
slice: slice.legal-activity-messages-column
---

# Bugs found during slice.legal-activity-messages-column

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.internal-note-never-reaches-a-named-reader | S1 | a Non-Legal reader named in an internal note was never sent it; fixed on main by LB-318 (t.01, t.02) | seed:legal-activity-an-internal-note-is | code | book is right: legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | n/a | n/a |
| bug.messages-list-ignores-mentions | S1 | the Messages list kept only lines marked for the requester and read no mention; fixed on main by LB-318 (t.01) | seed:legal-activity-the-requester-view-s-dec-2026-11 | code | book is right: legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | n/a | n/a |
| bug.no-reply-under-a-named-line | S1 | a named reader had no Reply under the line; fixed on main by LB-318 and LB-523 (t.04, t.05) | seed:legal-activity-no-reply-path-exists-legal-activity-legal | code | book is right: legal-activity.r.a-tagged-reply-moves-nothing | n/a | n/a |
