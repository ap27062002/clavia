---
id: bugs.legal-request-rules
slice: slice.legal-request-rules
skill_version: git:746d10f0 files:882d9a07
---

# Bugs found during slice.legal-request-rules

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.legal-side-reads-every-request | S1 | every gated read let anyone on the Legal side read every request, its thread and its documents, whether or not they were on it; the base test for everyone else never counted the assignee (gap rule-differs:legal-request.r.who-may-read-a-request) | gaps | code | book is right: legal-request.r.who-may-read-a-request | n/a | n/a |
| bug.level-ignored-on-the-legal-side | S1 | a Legal Senior or Legal Junior read every request; only a Non-Legal Admin was widened by level, and no read widens a Senior by their reportees (gap rule-differs:legal-request.r.roles-widen-who-may-read) | gaps | code | book is right: legal-request.r.roles-widen-who-may-read | n/a | n/a |
